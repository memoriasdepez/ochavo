// The December 2026 crypto course keeps the thirty reviewed study cases, now attached
// to its new worlds (175–204). The 2025 copies stay as archived history on worlds
// 115–144 so earlier case receipts keep their meaning.
import {readFileSync,writeFileSync} from 'node:fs';
const read=name=>JSON.parse(readFileSync(new URL(`../../src/content/${name}.json`,import.meta.url),'utf8'));
const {cases}=read('cases-crypto-v2');
if(cases.length!==30)throw Error('Se esperaban 30 casos de Cripto.');
const OFFSET=60;
const active=structuredClone(cases).map(item=>({...item,world:item.world+OFFSET,lessonIds:item.lessonIds.map(id=>id+OFFSET*10)}));
// Solo cambia la redacción del recorrido actual, sin reescribir los casos de 2025.
const step=(id,index)=>active.find(c=>c.id===id).steps[index];
step('crypto-v2-11',2).explore.options[0].title='Actualización con una sola firma';
step('crypto-v2-11',3).pairs[0].left='Puedes cambiar todo con una sola firma';
const wallet=step('crypto-v2-4',1);
wallet.body='Conservas una copia correcta y privada, pero tu monedero físico ya no enciende. ¿Qué describe mejor la situación?';
wallet.options[0].text='Puedes recuperar el acceso mediante un procedimiento compatible usando tu copia.';
const lido=step('crypto-v2-13',5);
lido.body='Utilizas stETH como garantía de un préstamo en otra aplicación. ¿Qué regla debes revisar además de las del staking?';
lido.options[0].text='Solo el nombre de tu monedero.';
const arbitrum=step('crypto-v2-16',1);
arbitrum.body='Necesitas disponer de tus fondos en Ethereum mañana y das por hecho que la retirada estándar de Arbitrum One será inmediata. ¿Qué debes revisar?';
arbitrum.options[2].text='El período de espera de esa ruta, porque puede ser incompatible con tu plazo.';
arbitrum.hint='Compara el plazo que necesitas con todos los pasos de salida.';
const archived=cases.map((item,i)=>{const {revision,lessonIds,learningGoals,...rest}=item;return {...rest,id:'crypto-'+(11+i)};});
writeFileSync(new URL('../../src/content/cases-crypto-v3.json',import.meta.url),JSON.stringify({cases:active},null,2)+'\n');
writeFileSync(new URL('../../src/content/cases-crypto-archive-2025.json',import.meta.url),JSON.stringify({cases:archived},null,2)+'\n');
console.log('Cripto 2026-12: 30 casos asignados a los mundos nuevos; 30 conservados como historial.');
