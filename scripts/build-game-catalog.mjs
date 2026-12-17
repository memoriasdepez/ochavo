import {readFile,writeFile} from 'node:fs/promises';
import {COURSE_PARTS} from '../src/content-files.js';
import {createGameCatalog} from '../src/game-domain.js';
import {TRACKS,LEGACY_TRACKS} from '../src/tracks.js';

// Prepare the client's reward catalogue without contacting Firebase or changing balances.
const root=new URL('../src/content/',import.meta.url);
const parts=await Promise.all(COURSE_PARTS.map(async name=>JSON.parse(await readFile(new URL(name+'.json',root),'utf8'))));
const catalog=createGameCatalog({lessons:parts.flatMap(part=>part.lessons),exams:parts.flatMap(part=>part.exams)});
// Entries of the December 2026 crypto course (lessons 1750–2049, worlds 175–204) live in
// their own file so the previously published catalogue stays byte-for-byte unchanged.
const isCrypto2026=key=>{const n=Number((key.match(/-(\d+)(?:-\d+)?$/)||[])[1]);if(/^(lesson|answer)-/.test(key))return n>=1750&&n<2050;if(/^(exam|skip-world|badge-world)-/.test(key))return n>=175&&n<205;if(/^(complete-)?case-/.test(key))return n>=176&&n<=205;return false;};
const base={},extension={};
// Shortcuts keep the order in which they were first published (2025 crypto worlds after ETFs).
const legacy2025=LEGACY_TRACKS.find(t=>t.lessonIds[0]===1150);
const skipOrder=[...TRACKS[0].groupIds.slice().sort((a,b)=>a-b),...TRACKS[1].groupIds,...legacy2025.groupIds,...TRACKS[3].groupIds,...LEGACY_TRACKS.filter(t=>t!==legacy2025).flatMap(t=>t.groupIds)];
const ordered=[...skipOrder.map(id=>'skip-world-'+id).filter(key=>key in catalog),...Object.keys(catalog).filter(key=>!key.startsWith('skip-world-'))];
for(const key of new Set([...ordered,...Object.keys(catalog)]))(isCrypto2026(key)?extension:base)[key]=catalog[key];
await writeFile(new URL('game-catalog.json',root),JSON.stringify(base,null,2)+'\n');
await writeFile(new URL('game-catalog-crypto-2026.json',root),JSON.stringify(extension,null,2)+'\n');
console.log(`Catálogo local: ${Object.keys(catalog).length} recompensas y acciones; sin publicación ni cambios de saldo.`);
