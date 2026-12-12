// Uso: node scripts/clean-courses/check.mjs 45 46     → comprueba los mundos 45 y 46 (de cualquier curso).
// Comprueba las reglas que exige la app (validateCourse), las del formato limpio y que las
// explicaciones aprobadas de Acciones (lecciones 450–509) siguen con el mismo texto.
import {createHash} from 'node:crypto';
import {readFile,readdir} from 'node:fs/promises';
import {COURSE_PARTS} from '../../src/content-files.js';
import {TRACKS,LEGACY_TRACKS} from '../../src/tracks.js';
import {validateCourse} from '../../src/content-validation.js';
import {applyExerciseVariety} from '../../src/exercise-variety.js';
import {applyCleanCourses,compileCleanWorld,CLEAN_TRACKS} from './apply.mjs';
import {cleanStyleProblems} from '../crypto-v3/clean-style.mjs';

const root=new URL('../../',import.meta.url);
const numbers=process.argv.slice(2).map(Number).filter(Number.isInteger);
if(!numbers.length){console.error('Indica uno o varios números de mundo (p. ej. 45 46).');process.exit(2);}
const read=async name=>JSON.parse(await readFile(new URL('src/content/'+name+'.json',root),'utf8'));
const parts=await Promise.all(COURSE_PARTS.map(read));
const fresh=()=>{const lessons=parts.flatMap(p=>structuredClone(p.lessons));return lessons;};
const original=fresh();
const variety=[...await read('exercise-variety'),...await read('stocks-variety-v2'),...await read('etfs-variety-v2'),...await read('crypto-variety-v2')];
applyExerciseVariety(original,variety);
// La edición en segunda persona sustituye solo estos párrafos (lección.paso).
// Se fija el texto exacto de cada uno. Los demás se cotejan con la edición original.
const directText={
  "450.5": "92e9da1dbb9587bf636ac78373b31046fe7ec269d62181f4bf9ed54482897992",
  "452.3": "44c7626cadd742d908275cccf05e13c9493d68b6b22e1daaca79f7214b0e11a1",
  "452.5": "874954f0bab22848ba19fecec0c86a56d2fb4c8c80db09224693a7349bd30260",
  "452.7": "0546a3ef35b3986d5ca9992430d978f2e38064c24fa4b1f203bb4aa228d17c3e",
  "453.5": "8bdfbe3d09b7133994cc4960a10b8ee813759ef4049b0159f9407126b11e610a",
  "455.3": "6d4e33ae06a0faae391485e6b43b4e16721cdb0ba1ac8d52824cf3b68ffcf65b",
  "464.3": "8b39b62b6ca7ab1590f2cdc4c94818cbb9157239edc0c6e95761b9d0dcb90eda",
  "470.1": "c453f4dfa70833aaad0138e3aeda508890fdc195d9374916898e1f76923eef74",
  "470.5": "0de8521e884b77792085a778084b3d29d8330c5a4879720ffe866d071fd1f4a0",
  "470.7": "f93938b5539c06186ca216f0f362f50c00d33cd0b81723d4aea753a902dfa0e5",
  "472.3": "a41786c8d41ec4d408f7a6248a622be00132af548b53dfead889441c5c1b3d6e",
  "474.5": "a1dae628712581907294836e9155474cb1330e97e8c05114ca4acf4ed0633c49",
  "480.1": "4b1fb698e8bc444b60eed158c7b0eeb933a9bb89a12f9af4c212ff1e55d98944",
  "484.7": "f844cc602d10f3d397a2f6666a027e1b86c17981fc0d603d995035c9e211442c",
  "490.7": "fe891df7cc0f83277d6e27c54d601586da8462441c334f0b8bec44c3a2f7822f",
  "502.3": "5b825287ddec8bb6c00f1decd788fcb3aecdf49f799925865307038c838d549e"
};
function matchesReference(l,k,original){
  const digest=directText[l.id+'.'+(k+1)];
  const text=l.steps[k].body;
  return digest?createHash('sha256').update(text).digest('hex')===digest:text===original.body;
}
export const PROTECTED=id=>id>=450&&id<=509;
const protectedBody=(l,k)=>PROTECTED(l.id)&&l.steps[k]?.type==='learn';

let bad=0;
for(const n of numbers){
  let file=null;
  for(const t of CLEAN_TRACKS){const names=await readdir(new URL(`scripts/clean-courses/${t}/`,root)).catch(()=>[]);if(names.includes(`world-${n}.mjs`))file=new URL(`scripts/clean-courses/${t}/world-${n}.mjs`,root);}
  if(!file){console.log(`✗ Mundo ${n}: no existe scripts/clean-courses/<curso>/world-${n}.mjs`);bad++;continue;}
  let src;try{src=(await import(file.href+'?t='+Date.now())).default;}catch(e){console.log(`✗ Mundo ${n}: no se puede cargar (${e.message})`);bad++;continue;}
  const problems=[];
  const {problems:strict}=compileCleanWorld(src,{strict:true});problems.push(...strict);
  problems.push(...cleanStyleProblems(src,{label:l=>`lección ${l.id}`,protectedBody}).map(p=>'Formato limpio · '+p));
  const expectedIds=original.filter(l=>Math.floor(l.id/10)===n).map(l=>l.id),ids=src.lessons.map(l=>l.id);
  if(JSON.stringify(ids)!==JSON.stringify(expectedIds))problems.push(`las lecciones deben ser ${expectedIds.join(', ')} en ese orden`);
  for(const l of src.lessons){
    const before=original[l.id];if(!before)continue;
    if(l.steps.length!==before.steps.length)problems.push(`lección ${l.id}: debe tener ${before.steps.length} pasos`);
    l.steps.forEach((s,k)=>{
      if((s.type==='learn')!==(k%2===0))problems.push(`lección ${l.id} · paso ${k+1}: los pasos alternan explicación (learn) y ejercicio`);
      if(protectedBody(l,k)&&before.steps[k]&&!matchesReference(l,k,before.steps[k]))problems.push(`lección ${l.id} · paso ${k+1}: explicación aprobada, su texto (body) debe quedar exactamente igual`);
    });
    const kinds=new Set(l.steps.filter(s=>s.type!=='learn').map(s=>s.activity?.kind||s.type));
    if(kinds.size<3)problems.push(`lección ${l.id}: necesita al menos 3 tipos de ejercicio distintos (tiene ${[...kinds].join(', ')})`);
  }
  if(!problems.length){
    // Lo que comprueba la app al construir el curso, con este mundo ya en formato limpio.
    try{
      const lessons=fresh(),exams=structuredClone(parts.flatMap(p=>p.exams));applyExerciseVariety(lessons,variety);applyCleanCourses(lessons,[src],exams);
      const tracks=TRACKS.map(t=>({...t}));
      validateCourse({lessons,exams,course:{blockSize:10,examPassCount:8,courseComplete:false,tracks,legacyTracks:LEGACY_TRACKS,groups:parts.flatMap(p=>p.groups),sources:[]}});
    }catch(e){problems.push('Validación de la app: '+e.message.split('\n').filter(x=>/Lesson (\d+)/.exec(x)&&Math.floor(+/Lesson (\d+)/.exec(x)[1]/10)===n||!/Lesson \d+/.test(x)).slice(0,30).join('\n   '));}
  }
  if(problems.length){bad++;console.log(`✗ Mundo ${n}: ${problems.length} problemas`);for(const p of problems)console.log('   - '+p);}
  else console.log(`✓ Mundo ${n} (${src.track}): ${src.lessons.length} lecciones correctas.`);
}
process.exit(bad?1:0);
