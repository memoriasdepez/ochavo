// Formato limpio de los casos prácticos (diciembre de 2026).
// build-cases.mjs genera los casos con sus scripts de autoría y, al final, sustituye los pasos de
// cada caso por los de scripts/clean-cases/<curso>/case-<mundo>.mjs y lo marca como limpio.
import {readdir,readFile,writeFile} from 'node:fs/promises';
export const CLEAN_CASE_PARTS={stocks:'cases-stocks-v2',etfs:'cases-etfs-v2',crypto:'cases-crypto-v3',technical:'cases-technical-v1'};
const root=new URL('../../',import.meta.url);

export async function loadCleanCases(tracks=Object.keys(CLEAN_CASE_PARTS)){
  const out=[];
  for(const track of tracks){
    const dir=new URL(`scripts/clean-cases/${track}/`,root);
    const files=(await readdir(dir).catch(()=>[])).filter(f=>/^case-\d+\.mjs$/.test(f));
    for(const f of files)out.push((await import(new URL(f,dir).href+'?t='+Date.now())).default);
  }
  return out;
}

/** Replaces the six steps of each case that has a clean source. Keeps identity, sources and step types. */
export function applyCleanCases(cases,sources){
  const problems=[];
  for(const src of sources){
    const item=cases.find(c=>c.id===src.id);
    if(!item){problems.push(`el caso ${src.id} no existe`);continue;}
    if(item.world!==src.world)problems.push(`${src.id}: el mundo debe ser ${item.world}`);
    if(!Array.isArray(src.steps)||src.steps.length!==item.steps.length||src.steps.some((s,i)=>s.type!==item.steps[i].type))
      problems.push(`${src.id}: los 6 pasos deben conservar su tipo y su orden (${item.steps.map(s=>s.type).join(', ')})`);
    if(src.steps?.some(s=>s.activity))problems.push(`${src.id}: los casos no usan «activity»; usa choice, multi, match, order o numeric`);
    item.steps=structuredClone(src.steps);
    for(const key of ['title','summary','takeaway'])if(typeof src[key]==='string')item[key]=src[key];
    item.clean=true;
  }
  return problems;
}

/** Applies the clean sources to the generated JSON files in src/content. */
export async function applyCleanCaseFiles(){
  const sources=await loadCleanCases(),problems=[];
  for(const [track,name] of Object.entries(CLEAN_CASE_PARTS)){
    const mine=sources.filter(s=>s.track===track);if(!mine.length)continue;
    const file=new URL(`src/content/${name}.json`,root),data=JSON.parse(await readFile(file,'utf8'));
    problems.push(...applyCleanCases(data.cases,mine));
    await writeFile(file,JSON.stringify(data,null,2)+'\n');
  }
  if(problems.length)throw Error('Casos en formato limpio: hay problemas:\n - '+problems.join('\n - '));
  return sources.length;
}
