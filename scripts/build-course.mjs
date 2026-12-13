import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {TRACKS,LEGACY_TRACKS,ALL_TRACKS} from '../src/tracks.js';
import {COURSE_PARTS,CASE_PARTS,PARTS_BY_TRACK} from '../src/content-files.js';
import {validateCourse} from '../src/content-validation.js';
import {validateCases} from '../src/cases-validation.js';
import {applyExerciseVariety} from '../src/exercise-variety.js';
import {buildDictionary} from './dictionary-authoring.mjs';
import {applyCleanCourses,loadCleanWorlds} from './clean-courses/apply.mjs';

const root=new URL('../',import.meta.url);
const read=async name=>JSON.parse(await readFile(new URL('src/content/'+name+'.json',root),'utf8'));
const parts=await Promise.all(COURSE_PARTS.map(read));
const base=parts[0],byName=Object.fromEntries(COURSE_PARTS.map((name,i)=>[name,parts[i]]));
const lessons=parts.flatMap(p=>p.lessons),exams=parts.flatMap(p=>p.exams),groups=parts.flatMap(p=>p.groups);
applyExerciseVariety(lessons,[...await read('exercise-variety'),...await read('stocks-variety-v2'),...await read('etfs-variety-v2'),...await read('crypto-variety-v2')]);
// Formato limpio (diciembre de 2026): última etapa de Acciones, ETFs y Análisis técnico.
applyCleanCourses(lessons,await loadCleanWorlds(),exams,groups);
// Only lessons edited since 0.36.3 invalidate an unfinished attempt. IDs and rewards stay stable.
const revisedLessons0364=[
  450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,
  468,469,470,471,472,473,474,475,476,477,478,479,480,481,482,483,484,485,
  486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,
  504,505,506,507,508,509,511,514,521,523,524,526,533,542,547,558,575,579,
  583,591,592,618,621,623,627,628,631,637,641,663,664,667,671,672,677,683,
  697,732,737,744,747,758,762,807,816,826,831,833,834,841,842,843,847,848,
  864,866,867,880,896,899,926,931,932,943,953,956,958,959,960,964,965,978,
  988,992,998,999,1014,1015,1025,1027,1042,1045,1052,1058,1059,1065,1066,1071,1085,1094,
  1122,1136,1144,1450,1451,1467,1482,1483,1484,1485,1496,1500,1510,1520,1523,1531,1534,1544,
  1545,1551,1563,1565,1567,1572,1581,1584,1590,1593,1595,1597,1600,1603,1604,1620,1632,1636,
  1637,1651,1660,1665,1672,1676,1677,1680,1683,1687,1691,1699,1701,1706,1713,1714,1733,1734,
  1735,1744,1751,1753,1755,1756,1764,1773,1774,1800,1803,1816,1819,1826,1833,1835,1842,1857,
  1862,1865,1895,1915,1924,1931,1944,1956,1963,1965,1967,1973,2007,2014,2035,
];
for(const id of revisedLessons0364)if(id<450||id>499)lessons[id].editorialRevision+='+texto-0364';
const caseParts=await Promise.all(CASE_PARTS.map(read));
const cases=caseParts.flatMap(part=>part.cases);
// Only the catalogue is public. Full explanations and answer keys live in protected Firestore documents.
const caseCatalogue=cases.map(({id,world,track,company,title,summary,period,minutes,cover,revision,lessonIds,learningGoals})=>({id,world,track,company,title,summary,period,minutes,cover,...(revision?{revision,lessonIds,learningGoals}:{})}));
const tracks=TRACKS.map(t=>({...t,sources:PARTS_BY_TRACK[t.id].flatMap(name=>byName[name].sources||[]),glossary:PARTS_BY_TRACK[t.id].flatMap(name=>byName[name].glossary||byName[name].readingSupport?.glossary||[])}));
const course={blockSize:10,examPassCount:8,courseComplete:false,tracks,legacyTracks:LEGACY_TRACKS,groups,sources:parts.flatMap(p=>p.sources||[]),continuation:'Cuatro caminos que seguirán creciendo. Cada ampliación desarrolla nuevos conceptos sin cerrar el curso.'};
validateCourse({lessons,exams,course});
validateCases(cases,{lessons});
const contentDirectory=new URL('public/course/',root);
await mkdir(contentDirectory,{recursive:true});
course.worldFiles=[];
for(const track of ALL_TRACKS)for(const id of track.groupIds){
  const lessonIds=track.lessonIds.filter(lessonId=>Math.floor(lessonId/course.blockSize)===id);
  const payload=JSON.stringify({schemaVersion:1,worldId:id,lessons:lessonIds.map(lessonId=>lessons[lessonId]),exam:exams[id]}).replace(/</g,'\\u003c');
  const hash=createHash('sha256').update(payload).digest('hex').slice(0,16),name=`world-${id}-${hash}.json`;
  // Keep earlier hashed files usable by clients already running a previous release.
  await writeFile(new URL(name,contentDirectory),payload);
  course.worldFiles.push({id,lessonIds,url:'/course/'+name});
}
course.worldFiles.sort((a,b)=>a.id-b.id);
const termsOf=list=>list.flatMap(l=>l.steps.flatMap(s=>(s.terms||[]).map(t=>[t.word,t.meaning])));
const glossaryMap=new Map([...base.readingSupport.glossary,...termsOf(lessons.filter(l=>l.id<1750))].map(([word,meaning])=>[word.toLocaleLowerCase('es'),[word,meaning]]));
// The 2026 Cripto course only adds words that were not defined before; it never redefines them.
for(const [word,meaning] of termsOf(lessons.filter(l=>l.id>=1750))){const key=word.toLocaleLowerCase('es');if(!glossaryMap.has(key))glossaryMap.set(key,[word,meaning]);}
course.glossary=[...glossaryMap.values()];
await buildDictionary({course,lessons});
// Most short labels equal the title; avoid shipping the same string twice.
// The course runtime restores that alias before using the initial metadata.
const lessonMetadata=lessons.map(({id,title,short,prerequisites,takeaway,steps,editorialRevision})=>({id,title,...(short!==title?{short}:{}),prerequisites,takeaway,...(editorialRevision?{editorialRevision}:{}),steps:steps.map(({type,visual})=>({type,...(visual?{visual}:{})}))}));
const examMetadata=exams.map(({id,title,summary,steps,editorialRevision})=>({id,title,summary,...(editorialRevision?{editorialRevision}:{}),steps:steps.map(({type})=>({type}))}));
const index=new URL('index.html',root);
let html=await readFile(index,'utf8');
if(!/<script[^>]*id="br-cases"[^>]*>/.test(html)){
  if(!html.includes('</body>'))throw Error('Missing body close for study case slot');
  html=html.replace('</body>','<script type="application/json" id="br-cases"></script>\n</body>');
}
for(const [id,value] of Object.entries({'br-invest-lessons':lessonMetadata,'br-exams':examMetadata,'br-course':course,'br-reading-support':base.readingSupport,'br-cases':caseCatalogue})){
  const regex=new RegExp('(<script[^>]*id="'+id+'"[^>]*>)[\\s\\S]*?(</script>)');
  if(!regex.test(html))throw Error('Missing embedded course slot '+id);
  const json=JSON.stringify(value).replace(/</g,'\\u003c');
  html=html.replace(regex,(_,open,close)=>open+json+close);
}
await writeFile(index,html);
console.log(`Ochavo: ${TRACKS.map(t=>t.name+' '+t.count).join(' + ')}; ${exams.length} exámenes y ${cases.length} casos validados.`);
