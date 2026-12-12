// Uso: node scripts/clean-cases/check.mjs 45 46        → comprueba los casos de esos mundos (de cualquier curso).
//      node scripts/clean-cases/check.mjs stocks        → todos los casos de un curso; sin argumentos, los 129.
// Comprueba las reglas del formato limpio y lo que exige la app (validateCases) con estos casos ya aplicados.
import {readFile} from 'node:fs/promises';
import {CASE_PARTS,COURSE_PARTS} from '../../src/content-files.js';
import {validateCase} from '../../src/cases-validation.js';
import {cleanStyleProblems} from '../crypto-v3/clean-style.mjs';
import {loadCleanCases,applyCleanCases} from './apply.mjs';
const root=new URL('../../',import.meta.url);
const read=async name=>JSON.parse(await readFile(new URL('src/content/'+name+'.json',root),'utf8'));
const types=JSON.parse(await readFile(new URL('scripts/clean-cases/step-types.json',root),'utf8'));
const args=process.argv.slice(2),all=await loadCleanCases();
const chosen=all.filter(s=>!args.length||args.includes(s.track)||args.includes(String(s.world)));
const words=t=>String(t||'').trim().split(/\s+/u).filter(Boolean).length;
const NAMES=/\b(?:Luc[ií]a|Marcos|Pablo|Raúl|Nora|Óscar|Marta|Dani|Paula|Ana|Sara|Alejandro|Eva|Javier|Carla|Laura|Diego|Rosa|Iván)\b/u;
const lessons=(await Promise.all(COURSE_PARTS.map(read))).flatMap(p=>p.lessons);
const cases=(await Promise.all(CASE_PARTS.map(read))).flatMap(p=>p.cases);
const fresh=structuredClone(cases);
const applyProblems=applyCleanCases(fresh,all);
let bad=0;
for(const src of chosen.sort((a,b)=>a.world-b.world)){
  const problems=applyProblems.filter(p=>p.startsWith(src.id+':'));
  const expected=types[src.id];
  if(!expected)problems.push('caso desconocido');
  else if(src.steps.length!==6||src.steps.some((s,i)=>s.type!==expected[i]))problems.push(`los pasos deben conservar sus tipos: ${expected.join(', ')}`);
  problems.push(...cleanStyleProblems({lessons:[{steps:src.steps}]},{label:()=>'caso'}));
  src.steps.forEach((s,k)=>{
    const w=`caso · paso ${k+1}`;
    if(s.type==='learn'){
      if(words(s.body)<25)problems.push(`${w}: explicación de ${words(s.body)} palabras (mín. 25)`);
      if((s.body.match(/\*\*/g)||[]).length/2>1)problems.push(`${w}: más de una negrita`);
      if(!s.takeaway?.trim())problems.push(`${w}: falta takeaway`);
    }else{
      if(String(s.hint||'').length<20)problems.push(`${w}: pista demasiado corta`);
      if(String(s.explanation||'').length<40)problems.push(`${w}: explicación demasiado corta`);
      if((s.type==='choice'||s.type==='multi')&&s.options.length>3)problems.push(`${w}: más de 3 opciones`);
      if(s.type==='order'&&s.items.length>4)problems.push(`${w}: más de 4 elementos`);
    }
    if(NAMES.test(JSON.stringify(s)))problems.push(`${w}: personaje con nombre; habla a la persona en segunda persona`);
  });
  // Lo que comprueba la app al construir el curso, con todos los casos limpios aplicados.
  const item=fresh.find(c=>c.id===src.id),bodies=new Set(fresh.filter(c=>c!==item&&c.revision).flatMap(c=>c.steps.filter(s=>s.type==='learn').map(s=>s.body)));
  try{validateCase(item,{lessons,bodies});}catch(e){problems.push('Validación de la app: '+e.message);}
  if(problems.length){bad++;console.log(`✗ Caso ${src.id} (mundo ${src.world}): ${problems.length} problemas`);for(const p of problems)console.log('   - '+p);}
  else console.log(`✓ Caso ${src.id} (mundo ${src.world}).`);
}
if(bad)process.exitCode=1;
