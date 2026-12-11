// Usage: node scripts/crypto-v3/check.mjs 7      → checks world-07.mjs and prints every problem.
import {pathToFileURL} from 'node:url';
import {compileWorld} from './compile.mjs';
import {cleanStyleProblems} from './clean-style.mjs';
const numbers=process.argv.slice(2).map(Number).filter(n=>n>=1&&n<=30);
if(!numbers.length){console.error('Indica uno o varios números de mundo (1–30).');process.exit(2);}
let bad=0;
for(const n of numbers){
  const file=new URL(`./world-${String(n).padStart(2,'0')}.mjs`,import.meta.url);
  let src;try{src=(await import(pathToFileURL(file.pathname).href+'?t='+Date.now())).default;}catch(e){console.log(`✗ Mundo ${n}: no se puede cargar (${e.message})`);bad++;continue;}
  const compiled=compileWorld(n,src),lessons=compiled.lessons,problems=[...compiled.problems,...cleanStyleProblems(src).map(p=>'Formato limpio · '+p)];
  if(problems.length){bad++;console.log(`✗ Mundo ${n}: ${problems.length} problemas`);for(const p of problems)console.log('   - '+p);}
  else{const kinds=new Set(lessons.flatMap(l=>l.steps.filter(s=>s.type!=='learn').map(s=>s.activity?.kind||s.type)));console.log(`✓ Mundo ${n}: 10 lecciones, examen y ${kinds.size} tipos de ejercicio.`);}
}
process.exit(bad?1:0);
