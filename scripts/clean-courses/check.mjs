// Uso: node scripts/clean-courses/check.mjs 45 46     → comprueba los mundos 45 y 46 (de cualquier curso).
// Comprueba las reglas que exige la app (validateCourse), las del formato limpio y que las
// explicaciones revisadas de Acciones (lecciones 450–509) cumplen su margen propio.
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
// Explicaciones revisadas por la persona responsable: su texto no se toca.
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
      if(protectedBody(l,k)){
        // Explicaciones revisadas por la persona responsable (diciembre de 2026): se pueden aclarar y
        // resumir sin perder ningún concepto; algo más de margen que el resto y como mucho una negrita.
        const words=s.body.trim().split(/\s+/).length,bold=(s.body.match(/\*\*/g)||[]).length/2;
        if(words>70)problems.push(`lección ${l.id} · paso ${k+1}: explicación de ${words} palabras (máx. 70 en las lecciones 450–509)`);
        if((s.body.match(/\n\n/g)||[]).length>1)problems.push(`lección ${l.id} · paso ${k+1}: más de 2 párrafos`);
        if(bold>1)problems.push(`lección ${l.id} · paso ${k+1}: ${bold} negritas (máx. 1, como en el resto del curso)`);
      }
    });
    const kinds=new Set(l.steps.filter(s=>s.type!=='learn').map(s=>s.activity?.kind||s.type));
    if(kinds.size<3)problems.push(`lección ${l.id}: necesita al menos 3 tipos de ejercicio distintos (tiene ${[...kinds].join(', ')})`);
  }
  if(!problems.length){
    // Lo que comprueba la app al construir el curso, con este mundo ya en formato limpio.
    try{
      const lessons=fresh();applyExerciseVariety(lessons,variety);applyCleanCourses(lessons,[src]);
      const tracks=TRACKS.map(t=>({...t}));
      validateCourse({lessons,exams:parts.flatMap(p=>p.exams),course:{blockSize:10,examPassCount:8,courseComplete:false,tracks,legacyTracks:LEGACY_TRACKS,groups:parts.flatMap(p=>p.groups),sources:[]}});
    }catch(e){problems.push('Validación de la app: '+e.message.split('\n').filter(x=>/Lesson (\d+)/.exec(x)&&Math.floor(+/Lesson (\d+)/.exec(x)[1]/10)===n||!/Lesson \d+/.test(x)).slice(0,30).join('\n   '));}
  }
  if(problems.length){bad++;console.log(`✗ Mundo ${n}: ${problems.length} problemas`);for(const p of problems)console.log('   - '+p);}
  else console.log(`✓ Mundo ${n} (${src.track}): ${src.lessons.length} lecciones correctas.`);
}
process.exit(bad?1:0);
