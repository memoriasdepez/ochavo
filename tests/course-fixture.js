import {readFileSync} from 'node:fs';
import {TRACKS,LEGACY_TRACKS} from '../src/tracks.js';
import {COURSE_PARTS} from '../src/content-files.js';
import {applyExerciseVariety} from '../src/exercise-variety.js';
const app=new URL('../',import.meta.url);
// The clean edition now replaces the first five group labels as well as steps.
// Only historical checksum tests should use the original labels here.
export function groupsBeforeFoundations(groups){
 const stocks=JSON.parse(readFileSync(new URL('src/content/stocks-curriculum-v2.json',app),'utf8'));
 return groups.map((group,i)=>i>=45&&i<=49?stocks.groups[i-45]:group);
}
/** Existing engine tests use real complete content; the production HTML stays metadata-only. */
// Lessons as they were before the clean format (December 2026) of Acciones, ETFs and Análisis
// técnico: the historical editorial tests keep checking that content and its draft migrations.
let preClean=null;
export function lessonsBeforeClean(){
 if(preClean)return preClean;
 const read=name=>JSON.parse(readFileSync(new URL('src/content/'+name+'.json',app),'utf8'));
 const lessons=COURSE_PARTS.flatMap(name=>read(name).lessons);
 applyExerciseVariety(lessons,['exercise-variety','stocks-variety-v2','etfs-variety-v2','crypto-variety-v2'].flatMap(read));
 return preClean=lessons;
}
export function fullCourseTestData({previousRevision=false,beforeClean=false}={}){
 const html=readFileSync(new URL('index.html',app),'utf8'),data={};
 for(const id of ['br-invest-lessons','br-reading-support','br-course','br-exams','br-cases']){
   const match=html.match(new RegExp('<script[^>]*id="'+id+'"[^>]*>([\\s\\S]*?)</script>'));
   if(!match)throw Error('Missing course slot: '+id);data[id]=JSON.parse(match[1]);
 }
 for(const file of data['br-course'].worldFiles||[]){
   const payload=JSON.parse(readFileSync(new URL('public'+file.url,app),'utf8'));
   for(const lesson of payload.lessons)data['br-invest-lessons'][lesson.id]=lesson;
   data['br-exams'][payload.exam.id]=payload.exam;
 }
 if(beforeClean){
   const t=data['br-course'].tracks[0];
   t.groupIds.sort((a,b)=>a-b);t.lessonIds.sort((a,b)=>a-b);t.groupStart=45;t.start=450;
   // The pre-clean fixtures also predate the second-person wording of the exams.
   const originalExams=COURSE_PARTS.flatMap(name=>JSON.parse(readFileSync(new URL('src/content/'+name+'.json',app),'utf8')).exams);
   for(const exam of originalExams)if(exam.id<175)data['br-exams'][exam.id]=exam;
   const before=lessonsBeforeClean(),all=data['br-invest-lessons'];
   for(const [i,lesson] of all.entries())if(lesson?.clean&&lesson.id<1750)all[i]=before[lesson.id];
 }
 // Explicit compatibility fixture for clients with the previous immutable course cached.
 // New-course tests use the default, complete production fixture.
 if(previousRevision){
   data['br-invest-lessons']=data['br-invest-lessons'].slice(0,450);
   data['br-exams']=data['br-exams'].slice(0,45);
   data['br-course'].groups=data['br-course'].groups.slice(0,45);
   data['br-course'].worldFiles=data['br-course'].worldFiles.filter(f=>f.id<45);
   data['br-course'].tracks=[{...LEGACY_TRACKS[0],name:'Acciones',archived:false,revision:TRACKS[0].revision},{...LEGACY_TRACKS[1],name:'ETFs',archived:false},{...LEGACY_TRACKS[2],name:'Cripto',archived:false}];
   data['br-course'].legacyTracks=[];
 }
 return Object.fromEntries(Object.entries(data).map(([id,value])=>[id,JSON.stringify(value)]));
}
