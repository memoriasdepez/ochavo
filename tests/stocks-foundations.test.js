import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {applyCleanCourses,TIME_REVISION,FOUNDATIONS_REVISION,BUSINESS_REVISION,MARKET_REVISION,VOLUME_REVISION,LUMBRE_REVISION} from '../scripts/clean-courses/apply.mjs';
import {emptySnapshot,makeEnvelope,mergeProgress} from '../src/progress.js';
import {editorialDrafts} from './editorial-drafts.js';
import {mount,openExam,openLesson,useCleanCourses} from './current-course-harness.js';

// Keep real 0.36.8 payloads as input. Rebuilding the old drafts from today's
// questions would miss changes to answer formats and to the exam revision.
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const hashes=['0d2796935c957b9d','c5321e29489db87f','856c5598d66c32b0','443bb0987683e052','f8c279d7ba3ddcaf'];
const previous=hashes.map((hash,i)=>JSON.parse(read('public/course/world-'+(45+i)+'-'+hash+'.json')));
const worlds=await Promise.all(previous.map(async w=>(await import('../scripts/clean-courses/stocks/world-'+w.worldId+'.mjs')).default));
const lessons=[],exams=[],groups=[];
for(const {worldId,lessons:list,exam} of previous){
 for(const l of list)lessons[l.id]=structuredClone(l);
 exams[worldId]=structuredClone(exam);
}
applyCleanCourses(lessons,worlds,exams,groups);
useCleanCourses();
const completed=Object.fromEntries(previous.flatMap(w=>w.lessons.map(l=>[l.id,{firstTry:3}])));
const passedExams=Object.fromEntries(previous.map(w=>[w.worldId,{best:9,attempts:2,passed:true}]));
const account={...emptySnapshot(),completed,passedExams};
const order=Array.from({length:10},(_,i)=>i);
const pending=(exam,step=0)=>({id:exam.id,step,order,drafts:editorialDrafts(exam),submitted:false});
const withExam=exam=>({...account,group:exam.id,exam,examSessions:{stocks:exam}});
// A change of numbers or emphasis alone does not make a new challenge.
const normalized=s=>s.toLocaleLowerCase('es').replaceAll('*','').replace(/\d+([.,]\d+)*/g,'#').replace(/\s+/g,' ').trim();
const plain=data=>JSON.parse(JSON.stringify(data));

test('the first five shipped stock worlds contain nine lessons and a case, each assessed once',()=>{
 const course=JSON.parse(read('index.html').match(/id="br-course"[^>]*>([\s\S]*?)<\/script>/)[1]);
 const bodies=new Set(),titles=new Set(),reasons=new Set();
 for(const old of previous){
  const id=old.worldId,ids=old.lessons.map(l=>l.id);
  const manifest=course.worldFiles.find(w=>w.id===id);
  assert.deepEqual(manifest.lessonIds,ids);
  assert.deepEqual(course.groups[id],groups[id]);
  const published=JSON.parse(read('public'+manifest.url));
  assert.deepEqual(published.lessons,plain(ids.map(i=>lessons[i])));
  assert.deepEqual(published.exam,plain(exams[id]));
  assert.equal(published.lessons.length,10);
  const kinds=new Set();
  for(const [index,l] of published.lessons.entries()){
   assert.equal(/^Caso práctico\b/i.test(l.title),index===9,l.title);
   assert.equal(titles.has(normalized(l.title)),false,l.title);
   titles.add(normalized(l.title));
   assert.equal(l.editorialRevision,id===48?TIME_REVISION:id===46?BUSINESS_REVISION:l.id===479?LUMBRE_REVISION:l.id===476?VOLUME_REVISION:[473,474,475].includes(l.id)?MARKET_REVISION:FOUNDATIONS_REVISION);
   assert.deepEqual(l.prerequisites,({450:[479],470:[],480:[469]})[l.id]??old.lessons[index].prerequisites);
   // Odd slots are the existing reward IDs. New formats cannot mint extra claims.
   assert.deepEqual(l.steps.map(s=>s.type==='learn'),old.lessons[index].steps.map(s=>s.type==='learn'));
   const formats=new Set(l.steps.filter(s=>s.type!=='learn').map(s=>s.activity?.kind||s.type));
   assert.ok(formats.size>=3,l.title);
   for(const kind of formats)kinds.add(kind);
  }
  assert.ok(kinds.size>=10,groups[id].title);
  assert.equal(published.exam.editorialRevision,id===48?TIME_REVISION:id===46?BUSINESS_REVISION:id===47?LUMBRE_REVISION:FOUNDATIONS_REVISION);
  assert.deepEqual(published.exam.steps.map(s=>s.reviewLesson).sort((a,b)=>a-b),ids);
  assert.deepEqual([...new Set(published.exam.steps.map(s=>s.type))].sort(),['choice','match','multi','numeric','order']);
  for(const step of [...published.lessons.flatMap(l=>l.steps),...published.exam.steps]){
   const body=normalized(step.body);
   assert.ok(body&&!bodies.has(body),'Repeated or empty text: '+step.body);
   bodies.add(body);
   if(step.type!=='learn'){
    const reason=normalized(step.explanation);
    assert.ok(reason&&!reasons.has(reason),'Repeated or empty correction: '+step.explanation);
    reasons.add(reason);
   }
   if(step.activity?.kind==='reverse')assert.ok(step.activity.response?.trim(),step.title);
  }
 }
});

test('course navigation stays inside Ochavo, including references and case results',()=>{
 for(const path of ['src/course.js','scripts/clean-courses/review-foundations.mjs']){
  const code=read(path);
  assert.doesNotMatch(code,/<a\b[^>]*\bhref\s*=\s*(?!["']#)|window\.open\s*\(|target=["']_blank/i,path);
 }
});

test('real companies illustrate every idea in 2.3 and each remaining foundation lesson',()=>{
 const examples=lessons[462].steps.filter(s=>s.type==='learn');
 assert.equal(examples.length,5);
 for(const [i,name] of ['Apple','Netflix','Airbnb','Google','LEGO'].entries()){
  assert.ok(examples[i].body.includes(name));
  assert.ok(examples[i].sources.some(s=>s.title.includes(name)&&s.url.startsWith('https://')));
 }
 for(let id=463;id<=499;id++){
  const annotated=lessons[id].steps.filter(s=>s.companyExample);
  assert.equal(annotated.length,1,String(id));
  assert.equal(annotated[0].type,'learn');
  assert.ok(annotated[0].sources.every(s=>s.title&&s.url.startsWith('https://')));
 }
});

test('the live lesson engine restores and grades all 203 new challenges, including the five cases',()=>{
 let answered=0;
 for(const {worldId:group,lessons:list} of previous){
  const sessions=list.map(l=>[l.id,0,editorialDrafts(lessons[l.id])]);
  const app=mount(makeEnvelope({...account,group,sessions}).snapshot);
  for(const {id} of list){
   openLesson(app,id);
   for(const [i,s] of lessons[id].steps.entries()){
    const where='Lesson '+id+', step '+(i+1);
    assert.equal(app.main.dataset.view,'lesson',where);
    assert.equal(app.course.reportContext().stepIndex,i,where);
    const html=app.main.querySelector('#br-activity').innerHTML;
    assert.doesNotMatch(html,/undefined|NaN/,where);
    if(s.companyExample)assert.ok(html.includes(s.companyExample.replaceAll('&','&amp;')),where);
    if(s.companyExample||id===462&&s.type==='learn'){
     assert.doesNotMatch(html,/<a\b|https?:\/\/|target="_blank"/i,where);
     assert.doesNotMatch(html,/br-source-list|Consultar la fuente|Ver fuentes/i,where);
    }
    if(s.type!=='learn'){
     if(s.activity)assert.ok(html.includes('data-exercise-kind="'+s.activity.kind+'"'),where);
     app.setNumber(s.type==='numeric'&&!s.activity?String(s.answer).replace('.',','):null);
     app.click({check:''});
     assert.equal(app.saved.sessions.find(x=>x[0]===id)[2][i].p,1,where);
     answered++;
    }
    app.click({next:''});
   }
   assert.equal(app.main.dataset.view,'success',String(id));
   assert.equal(app.saved.sessions.some(x=>x[0]===id),false);
  }
 }
 assert.equal(answered,203);
});

test('every revised exam accepts all ten authored answers after a save and reload',()=>{
 for(const {worldId:id} of previous){
  const exam=exams[id];
  let app=mount(makeEnvelope(withExam(pending(exam))).snapshot);
  openExam(app,id);
  for(const [i,step] of exam.steps.entries()){
   if(i===4){
    const synced=mergeProgress(makeEnvelope(account,null,100),makeEnvelope(app.saved,null,200)).snapshot;
    app=mount(synced);
    openExam(app,id);
    assert.equal(app.saved.exam.step,i);
    assert.deepEqual(app.saved.exam.order,order);
   }
   app.setNumber(step.type==='numeric'?String(step.answer).replace('.',','):null);
   app.click({examNext:''});
  }
  assert.equal(app.main.dataset.view,'exam-result');
  assert.equal(app.saved.exam.score,10,'Exam '+id);
 }
});

test('0.36.8 answers never carry into new lessons or exams, but completed records survive sync',()=>{
 const {lessons:oldLessons,exam:oldExam}=previous[0];
 const old=oldLessons[0];
 const incompatible=editorialDrafts(old);
 incompatible[1].p=1;
 const input={...withExam(pending(oldExam,4)),activeId:old.id,activeByTrack:{stocks:old.id},
  sessions:[[old.id,3,incompatible]]};
 const device=mergeProgress(makeEnvelope(account,null,100),makeEnvelope(input,null,200)).snapshot;
 assert.equal(device.sessions[0][1],3);
 assert.equal(device.exam.step,4);
 const app=mount(device);
 openLesson(app,old.id);
 const restarted=app.saved.sessions.find(s=>s[0]===old.id);
 assert.equal(restarted[1],0);
 assert.deepEqual(restarted[2],[{v:{contentRevision:FOUNDATIONS_REVISION}},...old.steps.slice(1).map(()=>({}))]);
 assert.equal(app.saved.exam,null);
 assert.equal(app.saved.examSessions.stocks,undefined);
 assert.deepEqual(app.saved.completed,completed);
 assert.deepEqual(app.saved.passedExams,passedExams);
 app.window.virutaAttemptId=()=> '10000000-0000-4000-8000-000000000001';
 openExam(app,oldExam.id);
 assert.equal(app.saved.exam.step,0);
 assert.equal(app.saved.exam.drafts[0].v.contentRevision,FOUNDATIONS_REVISION);
 assert.ok(app.saved.exam.drafts.every(d=>d.c===undefined&&!d.s&&!d.n&&!d.m&&!d.p));
 assert.deepEqual(app.saved.completed,completed);
 assert.deepEqual(app.saved.passedExams,passedExams);
});

test('a current lesson resumes the same exercise with the prior answer, partial input and claim ID',()=>{
 const lesson=lessons[461],id=lesson.id;
 const drafts=editorialDrafts(lesson);
 drafts[1].p=1;
 drafts[3]={n:'12,',q:'10000000-0000-4000-8000-000000000002'};
 const snapshot={...account,group:46,activeId:id,activeByTrack:{stocks:id},sessions:[[id,3,drafts]]};
 const device=mergeProgress(makeEnvelope(account,null,100),makeEnvelope(snapshot,null,200)).snapshot;
 const app=mount(device);
 openLesson(app,id);
 assert.equal(app.course.reportContext().stepIndex,3);
 assert.deepEqual(app.saved.sessions.find(s=>s[0]===id)[2],drafts);
});

test('market lessons focus on reasoning and preserve compatible sessions and completed records',()=>{
 const old=JSON.parse(read('public/course/world-47-2164c553792b428b.json'));
 for(const l of lessons.slice(473,476)){
  assert.equal(l.steps.filter(s=>s.type!=='learn').length,4);
  for(const s of l.steps)assert.ok(!s.calculator&&s.type!=='numeric'&&s.figure?.kind!=='table');
 }
 assert.deepEqual(plain(lessons[471]),old.lessons[1]);
 const sessions=old.lessons.map(l=>[l.id,3,editorialDrafts(l)]);
 const app=mount(makeEnvelope({...withExam(pending(old.exam,3)),activeId:473,activeByTrack:{stocks:473},sessions}).snapshot);
 openLesson(app,473);
 assert.equal(app.saved.exam,null);
 assert.equal(app.saved.sessions.find(s=>s[0]===473)[1],0);
 assert.equal(app.saved.sessions.find(s=>s[0]===473)[2][0].v.contentRevision,MARKET_REVISION);
 assert.equal(app.saved.sessions.find(s=>s[0]===470)[1],3);
 assert.deepEqual(app.saved.completed,completed);
 assert.deepEqual(app.saved.passedExams,passedExams);
});

test('volume replaces turnover without resetting other market lessons or past scores',()=>{
 const old=JSON.parse(read('public/course/world-47-966b11bec06f473f.json'));
 const volume=lessons[476];
 assert.doesNotMatch(JSON.stringify(volume.steps),/rotación|efectivo negociado/i);
 assert.ok(volume.steps.filter(s=>s.type==='learn').every(s=>/volumen/i.test(s.body)));
 assert.equal(volume.steps.filter(s=>s.type!=='learn').length,4);
 for(const l of old.lessons.filter(l=>![476,479].includes(l.id)))assert.equal(lessons[l.id].editorialRevision,l.editorialRevision);
 const sessions=old.lessons.map(l=>[l.id,3,editorialDrafts(l)]);
 const app=mount(makeEnvelope({...withExam(pending(old.exam,6)),activeId:476,activeByTrack:{stocks:476},sessions}).snapshot);
 openLesson(app,476);
 assert.equal(app.saved.exam,null);
 assert.equal(app.saved.sessions.find(s=>s[0]===476)[1],0);
 assert.equal(app.saved.sessions.find(s=>s[0]===475)[1],3);
 assert.deepEqual(app.saved.completed,completed);
 assert.deepEqual(app.saved.passedExams,passedExams);
});

test('Lumbre changes only the case and exam attempts and keeps market lesson progress',()=>{
 const old=JSON.parse(read('public/course/world-47-dee2290af8d705d3.json'));
 const before=old.lessons;
 for(let i=0;i<9;i++){
  const lesson=lessons[470+i];
  assert.equal(lesson.editorialRevision,before[i].editorialRevision);
  if(i<7)assert.deepEqual(plain(lesson),i===0?{...before[i],prerequisites:[]}:before[i]);
  else assert.deepEqual(plain(lesson.steps.filter(s=>s.type!=='learn')),before[i].steps.filter(s=>s.type!=='learn'));
 }
 const sessions=before.map(l=>[l.id,3,editorialDrafts(l)]);
 const app=mount(makeEnvelope({...withExam(pending(old.exam,9)),activeId:479,activeByTrack:{stocks:479},sessions}).snapshot);
 openLesson(app,479);
 assert.equal(app.saved.exam,null);
 assert.equal(app.saved.sessions.find(s=>s[0]===479)[1],0);
 for(const id of [476,477,478])assert.equal(app.saved.sessions.find(s=>s[0]===id)[1],3);
 assert.deepEqual(app.saved.completed,completed);
 assert.deepEqual(app.saved.passedExams,passedExams);
});

test('the business world discards only incompatible old drafts and preserves passes',()=>{
 const old=JSON.parse(read('public/course/world-46-3c8ad9ae2ca6fb10.json'));
 const prior=old.lessons[1];
 const drafts=editorialDrafts(prior);
 drafts[1].p=1;
 const app=mount(makeEnvelope({...withExam(pending(old.exam,3)),activeId:461,activeByTrack:{stocks:461},sessions:[[461,3,drafts]]}).snapshot);
 openLesson(app,461);
 const current=app.saved.sessions.find(s=>s[0]===461);
 assert.equal(current[1],0);
 assert.equal(current[2][0].v.contentRevision,BUSINESS_REVISION);
 assert.equal(current[2][1].p,undefined);
 assert.equal(app.saved.exam,null);
 assert.deepEqual(app.saved.completed,completed);
 assert.deepEqual(app.saved.passedExams,passedExams);
 assert.ok(lessons.slice(460,470).every(l=>l.editorialRevision===BUSINESS_REVISION));
 assert.ok(lessons[461].steps[6].businessChart);
});

test('business chart compares the same final price for two different purchase prices',async()=>{
 const {renderBusinessChart}=await import('../src/business-chart.js');
 const html=renderBusinessChart();
 assert.equal(html.match(/<summary>/g).length,4);
 assert.equal(html.match(/Beneficio por acción <b>\+220 %/g).length,2);
 assert.match(html,/Precio <b>\+216 %/);
 assert.match(html,/Precio <b>\+58 %/);
});

test('stock exams open ownership, business and returns in sequence after the market',()=>{
 const progress=emptySnapshot();
 assert.equal(progress.group,47);
 for(const id of [47,45,46,48]){
  const app=mount({...progress,group:id});
  openLesson(app,id*10);
  progress.passedExams[id]={best:9,attempts:1,passed:true};
 }
});

test('the time world replaces old drafts without erasing passed exams or touching the business world',()=>{
 const old=JSON.parse(read('public/course/world-48-202bafd4f60774ec.json'));
 const sessions=[lessons[469],...old.lessons].map(l=>[l.id,3,editorialDrafts(l)]);
 const app=mount(makeEnvelope({...withExam(pending(old.exam,5)),activeId:480,activeByTrack:{stocks:480},sessions}).snapshot);
 openLesson(app,480);
 const restarted=app.saved.sessions.find(s=>s[0]===480);
 assert.equal(restarted[1],0);
 assert.equal(restarted[2][0].v.contentRevision,TIME_REVISION);
 assert.equal(app.saved.sessions.find(s=>s[0]===469)[1],3);
 assert.equal(app.saved.exam,null);
 assert.deepEqual(app.saved.completed,completed);
 assert.deepEqual(app.saved.passedExams,passedExams);
 const contributions=(first,last)=>Array.from({length:last-first+1},(_,i)=>1000*1.08**(65-first-i)).reduce((a,b)=>a+b);
 assert.equal(Math.round(contributions(25,34)/1000),157);
 assert.equal(Math.round(contributions(35,64)/1000),122);
});
