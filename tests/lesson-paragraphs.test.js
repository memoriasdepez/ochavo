import test from 'node:test';
import assert from 'node:assert/strict';
import {mount, useCleanCourses, lessons} from './current-course-harness.js';
import {TRACKS} from '../src/tracks.js';
import {emptySnapshot} from '../src/progress.js';

useCleanCourses();
const completed=Object.fromEntries(TRACKS.flatMap(t=>t.lessonIds.map(id=>[id,{firstTry:4}])));
const passedExams=Object.fromEntries(TRACKS.flatMap(t=>t.groupIds.map(id=>[id,{best:10,attempts:1,passed:true}])));
function explanation(id,step=0){
 const track=TRACKS.find(t=>t.lessonIds.includes(id)).id;
 const lesson=lessons[id];
 const drafts=lesson.steps.map((_,i)=>i===0?{v:{contentRevision:lesson.editorialRevision}}:{});
 const app=mount({...emptySnapshot(),track,completed,passedExams,
  sessions:[[id,step,drafts]],activeId:id,activeByTrack:{[track]:id}});
 app.click({detail:String(id)});
 if(app.main.dataset.view==='detail')app.click({start:String(id)});
 assert.equal(app.main.dataset.view,'lesson');
 const html=app.main.innerHTML.match(/<div class="br-body">([\s\S]*?)<\/div>/)[1];
 const text=html.replace(/<\/p><p>|<br>/g,' ').replace(/<[^>]+>/g,'');
 assert.equal(text,lesson.steps[step].body.replace(/\*/g,'').replace(/\s+/g,' '));
 return html;
}

test('lesson explanations separate sentences without losing words or breaking abbreviations',()=>{
 assert.match(explanation(450),/llamadas <strong>acciones<\/strong>\.<\/p><p>Cuando adquieres/);
 assert.match(explanation(1032,2),/igual\.<\/p><p>En muchos índices globales de acciones, EE\. UU\. pesa/);
 assert.match(explanation(1733),/el precio\.<\/p><p>Una medida habitual/);
});

test('existing short paragraphs, line breaks, emphasis and numbers stay together',()=>{
 const etf=explanation(950);
 assert.equal(etf.match(/<p>/g).length,2);
 assert.match(etf,/<strong>cartera<\/strong>: un conjunto de inversiones\.<\/p><p>Al entrar/);
 assert.match(explanation(1893,6),/<strong>Devolver 200 USDC<\/strong>: 600 ÷ 1\.600 = 37,5 %\.<br>Añadir 0,6 ETH/);
});

test('a locked introduction shows formatted paragraphs without opening or saving the lesson',()=>{
 const app=mount();
 app.click({detail:'504'});
 assert.match(app.main.innerHTML,/<p>También existe el <strong>stop limitado<\/strong>/);
 assert.match(app.main.innerHTML,/<\/p><p><strong>Por ejemplo:<\/strong>/);
 assert.doesNotMatch(app.main.innerHTML,/data-start="504"/);
 assert.equal(app.saved,null);
});
