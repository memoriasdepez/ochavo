import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const root=new URL('../',import.meta.url);
const text=path=>readFileSync(new URL(path,root),'utf8');
const slot=(html,id)=>JSON.parse(html.match(new RegExp('<script[^>]*id="'+id+'"[^>]*>([\\s\\S]*?)</script>'))[1]);
const reference='referencias/ochavo-app-2026-10-21/';
const continuity='referencias/continuidad-2026-10-30/';
const revision=JSON.parse(text(continuity+'revision.json'));
// Worlds 45–49 were rewritten as a unit, including the exam keys. The new
// version and its continuity with 0.36.8 are checked in stocks-foundations.
const rewritten=id=>id>=45&&id<=49;
const earlierLessons=list=>list.filter((_,i)=>!rewritten(Math.floor(i/10)));
const earlierWorlds=list=>list.filter((_,i)=>!rewritten(i));
function expectedSlot(html,id){
 const data=slot(html,id);
 if(id==='br-invest-lessons')for(const [lesson,metadata] of Object.entries(revision.lessonMetadata))data[lesson]=metadata;
 if(id==='br-course')data.worldFiles=data.worldFiles.map(w=>revision.worldFiles[w.id]||w);
 return data;
}

test('the rebuilt curriculum and all 175 world payloads reproduce the published reference',()=>{
  const expected=text(reference+'index.html'),actual=text('index.html');
  // December 2026: the Cripto course moved to lessons 1750–2049 and worlds 175–204. Everything
  // published before is still compared exactly; additions are only allowed after it.
  assert.deepEqual(slot(actual,'br-reading-support'),expectedSlot(expected,'br-reading-support'),'Published metadata: br-reading-support');
  // December 2026: Acciones, ETFs and Análisis técnico moved to the clean format. Only their steps
  // and revision change; ids, titles, order and prerequisites stay as published.
  const cleanLesson=l=>/\+limpio-2026-12(?:\+texto-0364)?$/.test(l?.editorialRevision||'');
  const withoutClean=list=>list.map(l=>{if(!cleanLesson(l))return l;const {steps,editorialRevision,...rest}=l,before=editorialRevision.replace(/\+?limpio-2026-12(?:\+texto-0364)?$/,'');return before?{...rest,editorialRevision:before}:rest;});
  const cleanIds=new Set(slot(actual,'br-invest-lessons').filter(cleanLesson).map(l=>l.id));
  assert.deepEqual(earlierLessons(withoutClean(slot(actual,'br-invest-lessons').slice(0,1750))),earlierLessons(expectedSlot(expected,'br-invest-lessons').map(l=>{if(!cleanIds.has(l?.id))return l;const {steps,...rest}=l;return rest;})),'Published metadata: br-invest-lessons');
  assert.deepEqual(earlierWorlds(slot(actual,'br-exams').slice(0,175)),earlierWorlds(expectedSlot(expected,'br-exams')),'Published metadata: br-exams');
  const oldCourse=expectedSlot(expected,'br-course'),newCourse=slot(actual,'br-course');
  for(const key of ['blockSize','examPassCount','courseComplete','continuation'])assert.deepEqual(newCourse[key],oldCourse[key],'course.'+key);
  assert.deepEqual(earlierWorlds(newCourse.groups.slice(0,175)),earlierWorlds(oldCourse.groups),'course.groups');
  const cleanWorld=w=>rewritten(w.id)||w.lessonIds.some(id=>cleanIds.has(id));
  assert.deepEqual(newCourse.worldFiles.filter(w=>w.id<175&&!cleanWorld(w)),oldCourse.worldFiles.filter(w=>!cleanWorld(w)),'course.worldFiles');
  assert.deepEqual(newCourse.worldFiles.filter(w=>w.id<175).map(w=>[w.id,w.lessonIds]),oldCourse.worldFiles.map(w=>[w.id,w.lessonIds]),'course.worldFiles ids');
  const stocks=oldCourse.tracks.find(t=>t.id==='stocks');
  stocks.groupIds.splice(0,3,47,45,46);stocks.lessonIds=[...stocks.lessonIds.slice(20,30),...stocks.lessonIds.slice(0,20),...stocks.lessonIds.slice(30)];stocks.start=470;stocks.groupStart=47;
  assert.deepEqual(newCourse.tracks.filter(t=>t.id!=='crypto'),oldCourse.tracks.filter(t=>t.id!=='crypto'),'course.tracks');
  assert.deepEqual(newCourse.legacyTracks.filter(t=>t.lessonIds[0]!==1150),oldCourse.legacyTracks,'course.legacyTracks');
  assert.deepEqual(newCourse.legacyTracks.find(t=>t.lessonIds[0]===1150).lessonIds,oldCourse.tracks.find(t=>t.id==='crypto').lessonIds,'Cripto 2025 kept as history');
  for(const key of ['sources','glossary'])assert.deepEqual(newCourse[key].slice(0,oldCourse[key].length),oldCourse[key],'course.'+key);
  const oldCases=expectedSlot(expected,'br-cases'),newCases=slot(actual,'br-cases');
  const strip=({id,revision,lessonIds,learningGoals,...rest})=>rest;
  for(const item of oldCases){const now=newCases.find(c=>c.world===item.world);if(item.world>=115&&item.world<145)assert.deepEqual(strip(now),strip(item),'Archived case '+item.world);else assert.deepEqual(now,item,'Case '+item.world);}
  const worlds=expectedSlot(expected,'br-course').worldFiles;
  assert.equal(worlds.length,175);
  for(const world of worlds){
    const path=world.url.slice(1);
    assert.equal(text('public/'+path),text((revision.worldFiles[world.id]?continuity:reference)+path),'Published world '+world.id);
  }
});

test('current lesson and exam copy addresses the learner without named characters and preserves grading',()=>{
  const course=slot(text('index.html'),'br-course');
  const current=new Set(course.tracks.flatMap(track=>track.groupIds));
  const names=/\b(?:Luc[ií]a|Clara|Marcos|Pablo|Raúl|Nora|Óscar|Marta|Dani|Paula|Ana|Sara|Alejandro|Eva|Javier|Carla)\b/u;
  // Test decoded strings separately so a name after an escaped newline is still detected.
  function checkText(data,where){
    if(typeof data==='string')assert.doesNotMatch(data,names,where);
    else if(data&&typeof data==='object')for(const v of Object.values(data))checkText(v,where);
  }
  const keys=step=>[step.type,step.answer,step.answers,step.tolerance,step.reviewLesson];
  const originals=expectedSlot(text(reference+'index.html'),'br-course').worldFiles;
  for(const file of course.worldFiles.filter(w=>current.has(w.id))){
    const world=JSON.parse(text('public'+file.url));
    checkText(world,'Character in world '+file.id);
    for(const step of world.exam.steps)assert.doesNotMatch(step.body??'',/\b(?:el alumno|una persona quiere|alguien cambia|un fundador vende)\b/i,'Third-person premise in exam '+file.id);
    if(file.id<175&&!rewritten(file.id)){
      const exam=JSON.parse(text('public'+originals[file.id].url)).exam;
      assert.deepEqual(world.exam.steps.map(keys),exam.steps.map(keys),'Exam scoring '+file.id);
    }
  }
  for(const track of course.tracks)assert.doesNotMatch(track.story,names);
  for(const name of ['stocks-v2','etfs-v2','crypto-v3','technical-v1']){
    checkText(JSON.parse(text('src/content/cases-'+name+'.json')),'Character in cases '+name);
  }
});

test('0.36.4 retains its revision on the 181 untouched lessons outside the 50 rewritten points',()=>{
  const html=text('index.html');
  const lessons=slot(html,'br-invest-lessons');
  const revised=lessons.filter(l=>l.editorialRevision?.endsWith('+texto-0364'));
  assert.equal(revised.length,231-50);
  assert.ok(revised.every(l=>!rewritten(Math.floor(l.id/10))));
  assert.ok(!slot(html,'br-exams').some(e=>e.editorialRevision?.endsWith('+texto-0364')));
  for(const w of slot(html,'br-course').worldFiles){
    for(const lesson of JSON.parse(text('public'+w.url)).lessons)
      assert.equal(lesson.editorialRevision,lessons[lesson.id].editorialRevision);
  }
});
