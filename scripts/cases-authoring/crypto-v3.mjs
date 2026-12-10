// The December 2026 crypto course keeps the thirty reviewed study cases, now attached
// to its new worlds (175–204). The 2025 copies stay as archived history on worlds
// 115–144 so earlier case receipts keep their meaning.
import {readFileSync,writeFileSync} from 'node:fs';
const read=name=>JSON.parse(readFileSync(new URL(`../../src/content/${name}.json`,import.meta.url),'utf8'));
const {cases}=read('cases-crypto-v2');
if(cases.length!==30)throw Error('Se esperaban 30 casos de Cripto.');
const OFFSET=60;
const active=cases.map(item=>({...item,world:item.world+OFFSET,lessonIds:item.lessonIds.map(id=>id+OFFSET*10)}));
const archived=cases.map((item,i)=>{const {revision,lessonIds,learningGoals,...rest}=item;return {...rest,id:'crypto-'+(11+i)};});
writeFileSync(new URL('../../src/content/cases-crypto-v3.json',import.meta.url),JSON.stringify({cases:active},null,2)+'\n');
writeFileSync(new URL('../../src/content/cases-crypto-archive-2025.json',import.meta.url),JSON.stringify({cases:archived},null,2)+'\n');
console.log('Cripto 2026-12: 30 casos asignados a los mundos nuevos; 30 conservados como historial.');
