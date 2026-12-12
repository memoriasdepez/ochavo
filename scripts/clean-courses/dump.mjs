// Writes the editable source of the clean format (December 2026) for Acciones, ETFs and Análisis técnico
// from the course as currently built. Run once, before the rewrite: node scripts/clean-courses/dump.mjs
// Each world file lists every lesson with its steps already resolved as shown in the app
// (an exercise's activity title/prompt/hint/explanation are folded into the step).
import {writeFile,mkdir,access} from 'node:fs/promises';
import {fullCourseTestData} from '../../tests/course-fixture.js';
import {TRACKS} from '../../src/tracks.js';
const root=new URL('../../',import.meta.url);
const lessons=JSON.parse(fullCourseTestData()['br-invest-lessons']);
const force=process.argv.includes('--force');
const PLAIN_FALLBACK=['options','answer','answers','pairs','items'];
function resolve(s){
  if(s.type==='learn'||!s.activity)return s;
  const {title,prompt,hint,explanation,...a}=s.activity;
  const out={...s,title:title??s.title,body:prompt??s.body,hint:hint??s.hint,explanation:explanation??s.explanation,activity:a};
  for(const k of PLAIN_FALLBACK)delete out[k];
  if(['short','slider'].includes(a.kind)){delete out.unit;delete out.tolerance;}
  return out;
}
for(const t of TRACKS.filter(t=>t.id!=='crypto')){
  const dir=new URL(`scripts/clean-courses/${t.id}/`,root);await mkdir(dir,{recursive:true});
  for(const w of t.groupIds){
    const file=new URL(`world-${w}.mjs`,dir);
    if(!force&&await access(file).then(()=>true,()=>false))continue;
    const ls=t.lessonIds.filter(id=>Math.floor(id/10)===w).map(id=>lessons[id]);
    const body=ls.map(l=>` {id:${l.id},title:${JSON.stringify(l.title)},steps:[\n${l.steps.map(s=>'  '+JSON.stringify(resolve(s))).join(',\n')}\n ]}`).join(',\n');
    await writeFile(file,`// ${t.name} · mundo ${w}. Formato limpio: ver scripts/clean-courses/GUIA.md.\nexport default {track:'${t.id}',world:${w},lessons:[\n${body}\n]};\n`);
  }
}
console.log('Fuentes del formato limpio escritas.');
