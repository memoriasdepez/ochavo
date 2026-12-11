// Cripto · curso de diciembre de 2026. Compiles the authored worlds in this folder
// into the course format, and enforces the pedagogical rules of the rewrite.
import {validateActivity,FORMAT_LABELS} from '../../src/exercise-formats.js';
import {isCryptoFigure,validateCryptoFigure} from '../../src/crypto-visuals.js';

export const START=1750, WORLD_START=175, REVISION='crypto-v3-2026-12';
const ROW=['classify','truth','repair','table','diagram'],ORDER=['sort','build'],LIST=['all','grid','differences'],CHOICE=['intruder','hotspot','sequence','audio','reverse','clues'];
const PLAIN=['choice','multi','match','order','numeric'];
const BANNED=[/busca qué dato/i,/justifica tu respuesta/i,/lorem/i,/\bTODO\b/,/situación inventada para aprender/i,/\bXXX\b/];
const words=s=>String(s).trim().split(/\s+/u).filter(Boolean).length;
const text=v=>typeof v==='string'&&v.trim().length>0;

function figureCheck(f,where,fail){
 if(!f)return 0;
 try{
  if(isCryptoFigure(f))validateCryptoFigure(f,where);
  else if(f.kind==='table'){if(!(Array.isArray(f.headers)&&f.headers.length>=2&&f.headers.every(text)&&Array.isArray(f.rows)&&f.rows.length&&f.rows.every(r=>r.length===f.headers.length&&r.every(v=>typeof v==='number'||text(v)))))throw Error(where+' table (headers and cells must all be non-empty)');}
  else if(f.kind==='flow'){if(!(Array.isArray(f.items)&&f.items.length&&f.items.every(text)))throw Error(where+' flow');}
  else if(!(Array.isArray(f.labels)&&Array.isArray(f.values)&&f.labels.length===f.values.length&&f.values.every(Number.isFinite)))throw Error(where+' bar chart (labels/values)');
 }catch(e){fail(e.message);}
 return 1;
}

/** Fills the fallback fields every exercise needs so the engine can always grade it. */
function compileExercise(raw,where,fail){
 const s={...raw};
 if(!s.activity){
  if(!PLAIN.includes(s.type))fail(where+' type must be one of '+PLAIN.join(', ')+' or carry an activity');
  return s;
 }
 const a={...s.activity,title:s.activity.title||s.title,prompt:s.activity.prompt||s.body};
 if(!text(a.instruction))fail(where+' activity needs an instruction');
 if(ROW.includes(a.kind)){Object.assign(s,{type:'choice',options:a.rows?.[0]?.options,answer:a.rows?.[0]?.answer});}
 else if(ORDER.includes(a.kind)){Object.assign(s,{type:'order',items:a.items,answer:a.answer});}
 else if(LIST.includes(a.kind)){Object.assign(s,{type:'multi',options:a.options,answers:a.answers});}
 else if(CHOICE.includes(a.kind)){Object.assign(s,{type:'choice',options:a.options,answer:a.answer});}
 else if(a.kind==='slider'){Object.assign(s,{type:'numeric',answer:a.answer,tolerance:a.tolerance??a.step/2,unit:a.unit||''});}
 else if(a.kind==='short'){if(typeof a.answer!=='number')fail(where+' short answers must be numeric in this course');Object.assign(s,{type:'numeric',answer:a.answer,tolerance:a.tolerance??0.01,unit:a.unit||''});}
 else if(a.kind==='interval'){Object.assign(s,{type:'choice',options:a.options,answer:a.answer?.[0]});}
 else if(a.kind==='allocate'){const best=a.answer.indexOf(Math.max(...a.answer));Object.assign(s,{type:'choice',options:a.labels,answer:best});if(!text(a.tokenUnit))fail(where+' allocate needs tokenUnit');}
 else fail(where+' unknown activity kind '+a.kind);
 try{validateActivity(a,where);}catch(e){fail(e.message);}
 s.activity=a;
 return s;
}

const asOptions=o=>Array.isArray(o)?o.map(v=>typeof v==='string'?{text:v}:v):o;
function plainCheck(s,where,fail,exam){
 if(Array.isArray(s.options))s.options=asOptions(s.options);
 if(!text(s.title)||!text(s.body))fail(where+' title/body');
 if(!text(s.explanation)||s.explanation.length<40)fail(where+' explanation (≥40 characters, say why)');
 if(!exam&&(!text(s.hint)||s.hint.length<20))fail(where+' hint (≥20 characters, specific)');
 if(['choice','multi'].includes(s.type)){
  const answers=s.type==='choice'?[s.answer]:s.answers;
  if(!(Array.isArray(s.options)&&s.options.length>=2&&s.options.length<=4&&s.options.every(o=>text(o?.text))))fail(where+' 2–4 options');
  if(!(Array.isArray(answers)&&answers.length&&answers.every(a=>Number.isInteger(a)&&a>=0&&a<(s.options?.length??0))&&new Set(answers).size===answers.length))fail(where+' answers');
 }else if(s.type==='numeric'){if(!Number.isFinite(s.answer))fail(where+' numeric answer');}
 else if(s.type==='match'){if(!(Array.isArray(s.pairs)&&s.pairs.length>=2&&s.pairs.length<=4&&s.pairs.every(p=>text(p.left)&&text(p.right))))fail(where+' 2–4 pairs');}
 else if(s.type==='order'){if(!(Array.isArray(s.items)&&s.items.length>=2&&s.items.length<=4&&Array.isArray(s.answer)&&s.answer.length===s.items.length&&new Set(s.answer).size===s.items.length))fail(where+' order permutation');}
 else fail(where+' unsupported type '+s.type);
}

/** Compiles one authored world (1-based number) and returns {group,lessons,exam,problems}. */
export function compileWorld(number,src){
 const problems=[],fail=m=>problems.push(m);
 const W='Mundo '+number;
 const base=START+(number-1)*10,worldId=WORLD_START+number-1;
 if(!src?.world||!text(src.world.title)||!text(src.world.sub))fail(W+' needs world.title and world.sub');
 if(!Array.isArray(src?.lessons)||src.lessons.length!==10)fail(W+' needs exactly 10 lessons');
 const bodies=new Set(),hints=new Set(),kindsInWorld=new Set(),answerSlots=[];
 const lessons=(src?.lessons||[]).map((l,i)=>{
  const id=base+i,where=`${W} · lección ${i+1} (${l?.title||'sin título'})`;
  for(const key of ['title','summary','takeaway'])if(!text(l[key]))fail(where+' needs '+key);
  if(!Array.isArray(l.steps)||l.steps.length!==8){fail(where+' needs exactly 8 steps (learn, exercise × 4)');return null;}
  let figures=0,interactive=0,plainChoice=0;const kinds=new Set();
  const steps=l.steps.map((raw,k)=>{
   const sw=where+' · paso '+(k+1);
   if((raw.type==='learn')!==(k%2===0))fail(sw+' must alternate: learn at steps 1,3,5,7 and an exercise at 2,4,6,8');
   figures+=figureCheck(raw.figure,sw,fail);
   if(raw.type==='learn'){
    if(!text(raw.title)||!text(raw.body)||!text(raw.takeaway))fail(sw+' learn needs title, body, takeaway');
    const n=words(raw.body);if(n<25||n>120)fail(sw+` learn body has ${n} words (25–120)`);
    if(bodies.has(raw.body))fail(sw+' repeats another explanation');bodies.add(raw.body);
    if(raw.terms&&!(Array.isArray(raw.terms)&&raw.terms.every(t=>text(t.word)&&text(t.meaning))))fail(sw+' terms');
    if(raw.explore){const x=raw.explore;if(!(text(x.prompt)&&Array.isArray(x.options)&&x.options.length>=2&&x.options.length<=3&&x.options.every(o=>text(o.label)&&text(o.title)&&text(o.body))))fail(sw+' explore needs prompt and 2–3 options with label/title/body');else{interactive++;x.options.forEach(o=>figures+=figureCheck(o.figure,sw+' explore',fail));}}
    for(const re of BANNED)if(re.test(raw.body))fail(sw+' contains banned filler: '+re);
    return {...raw};
   }
   const s=compileExercise(raw,sw,fail);plainCheck(s,sw,fail,false);
   const kind=s.activity?.kind||s.type;kinds.add(kind);kindsInWorld.add(kind);
   if(s.activity||['match','order','numeric'].includes(s.type))interactive++;
   if(!s.activity&&s.type==='choice'){plainChoice++;answerSlots.push(s.answer);}
   if(s.activity&&CHOICE.includes(s.activity.kind))answerSlots.push(s.activity.answer);
   if(hints.has(s.hint))fail(sw+' repeats a hint used elsewhere in this world');hints.add(s.hint);
   for(const re of BANNED)if(re.test([s.body,s.hint,s.explanation].join(' ')))fail(sw+' contains banned filler: '+re);
   return s;
  });
  if(kinds.size<3)fail(where+` uses ${kinds.size} exercise kinds; needs at least 3 different`);
  if(interactive<2)fail(where+' needs at least 2 interactive exercises (activities, match, order or numeric)');
  if(plainChoice>1)fail(where+' has more than one plain multiple-choice question');
  if(figures<2)fail(where+` has ${figures} visuals; needs at least 2 (figures in steps or explore options)`);
  return {id,title:l.title,short:l.short||l.title,subtitle:l.subtitle||src.world.title,summary:l.summary,takeaway:l.takeaway,minutes:l.minutes||5,
   prerequisites:id===START?[]:[id-1],story:{scene:l.scene||l.title,text:l.hook||l.takeaway},editorialRevision:l.revision||REVISION,...(l.clean?{clean:true}:{}),steps};
 });
 if(kindsInWorld.size<10)fail(`${W} uses ${kindsInWorld.size} exercise kinds overall; needs at least 10 of: ${[...PLAIN,...Object.keys(FORMAT_LABELS)].join(', ')}`);
 if(answerSlots.length>=6){const counts=answerSlots.reduce((m,a)=>(m[a]=(m[a]||0)+1,m),{});const top=Math.max(...Object.values(counts));if(top/answerSlots.length>0.5)fail(`${W}: correct answers are too predictable (${top} of ${answerSlots.length} in the same position)`);}
 const questions=src?.exam||[];
 if(questions.length!==10)fail(W+' exam needs exactly 10 questions');
 const reviews=new Set();
 const examSteps=questions.map((q,k)=>{
  const ew=`${W} · examen pregunta ${k+1}`;
  if(q.activity)fail(ew+' exams cannot use activities (choice, multi, match, order, numeric only)');
  plainCheck(q,ew,fail,true);figureCheck(q.figure,ew,fail);
  const review=Number.isInteger(q.review)?q.review:k;
  if(review<0||review>9)fail(ew+' review must be a lesson index 0–9');reviews.add(review);
  const {review:_,hint:__,...rest}=q;return {...rest,reviewLesson:base+review};
 });
 if(reviews.size!==10)fail(W+' exam must review each of the 10 lessons exactly once');
 const group={title:src?.world?.title,short:src?.world?.short||src?.world?.title,sub:src?.world?.sub};
 const exam={id:worldId,title:`Examen ${number} · ${group.title}`,summary:src?.examSummary||'Diez situaciones nuevas para comprobar lo que has aprendido en este mundo. Necesitas ocho aciertos para continuar.',editorialRevision:REVISION,steps:examSteps};
 return {group,lessons,exam,problems,sources:src?.sources||[]};
}
