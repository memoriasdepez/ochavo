// Builds src/content/crypto-curriculum-v3.json from scripts/crypto-v3/world-01…30.mjs.
// While a world is still being written, the previous version of that world is
// used (moved to the new IDs) so the app keeps working; --strict forbids that.
import {readFile,writeFile,access} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {compileWorld,START,WORLD_START,REVISION} from './crypto-v3/compile.mjs';
const root=new URL('../',import.meta.url);
const strict=process.argv.includes('--strict');
const previous=JSON.parse(await readFile(new URL('src/content/crypto-curriculum-v2.json',root),'utf8'));
const shift=600;
const groups=[],lessons=[],exams=[],sources=new Map(),fallback=[],problems=[];
for(let n=1;n<=30;n++){
  const file=new URL(`scripts/crypto-v3/world-${String(n).padStart(2,'0')}.mjs`,root);
  const exists=await access(file).then(()=>true,()=>false);
  if(exists){
    const src=(await import(pathToFileURL(file.pathname).href)).default;
    const w=compileWorld(n,src);
    if(w.problems.length){problems.push(...w.problems);continue;}
    groups.push(w.group);lessons.push(...w.lessons);exams.push(w.exam);for(const s of w.sources)sources.set(s.url,s);
  }else{
    fallback.push(n);
    const i=n-1;groups.push(previous.groups[i]);
    lessons.push(...previous.lessons.slice(i*10,i*10+10).map(l=>({...l,id:l.id+shift,prerequisites:l.prerequisites.map(p=>p+shift)})));
    exams.push({...previous.exams[i],id:previous.exams[i].id+60,steps:previous.exams[i].steps.map(s=>({...s,reviewLesson:s.reviewLesson+shift}))});
  }
}
if(problems.length){console.error('Cripto 2026-12: hay problemas en los mundos escritos:\n - '+problems.join('\n - '));process.exit(1);}
if(fallback.length&&strict){console.error('Faltan mundos por escribir: '+fallback.join(', '));process.exit(1);}
if(lessons[0].id!==START||exams[0].id!==WORLD_START||lessons.length!==300)throw Error('Identificadores inesperados.');
const result={revision:'crypto-2026-12',editorialRevision:REVISION,groups,lessons,exams,sources:[...sources.values()]};
await writeFile(new URL('src/content/crypto-curriculum-v3.json',root),JSON.stringify(result,null,1)+'\n');
console.log(`Cripto 2026-12: ${30-fallback.length} mundos nuevos${fallback.length?`; provisionales (versión anterior): ${fallback.join(', ')}`:''}.`);
