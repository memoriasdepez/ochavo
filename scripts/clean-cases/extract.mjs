// Uso (una sola vez): node scripts/clean-cases/extract.mjs → crea case-<mundo>.mjs con los pasos actuales, uno por línea.
import {readFile,writeFile,mkdir,access} from 'node:fs/promises';
import {CLEAN_CASE_PARTS} from './apply.mjs';
const root=new URL('../../',import.meta.url);
const NAMES={stocks:'Acciones',etfs:'ETFs',crypto:'Cripto',technical:'Análisis técnico'};
for(const [track,name] of Object.entries(CLEAN_CASE_PARTS)){
  const {cases}=JSON.parse(await readFile(new URL(`src/content/${name}.json`,root),'utf8'));
  await mkdir(new URL(`scripts/clean-cases/${track}/`,root),{recursive:true});
  for(const c of cases){
    const file=new URL(`scripts/clean-cases/${track}/case-${c.world}.mjs`,root);
    if(await access(file).then(()=>true,()=>false))continue;
    await writeFile(file,`// ${NAMES[track]} · caso del mundo ${c.world}: ${c.title}. Formato limpio: ver scripts/clean-cases/GUIA.md.\nexport default {track:${JSON.stringify(track)},id:${JSON.stringify(c.id)},world:${c.world},steps:[\n${c.steps.map(s=>'  '+JSON.stringify(s)).join(',\n')}\n]};\n`);
  }
}
