// Generate a self-contained editorial reading copy from the app's current hashed payloads.
// Usage: node scripts/clean-courses/review-foundations.mjs <path-to-html>
import {renderBusinessChart} from '../../src/business-chart.js';
import {readFileSync, writeFileSync} from 'node:fs';
const index=readFileSync(new URL('../../index.html',import.meta.url),'utf8');
const course=JSON.parse(index.match(/id="br-course"[^>]*>([\s\S]*?)<\/script>/)[1]);
const data=course.worldFiles.filter(w=>w.id>=45&&w.id<=49).map(w=>{
 const part=JSON.parse(readFileSync(new URL('../../public'+w.url,import.meta.url),'utf8'));
 return {...part,group:course.groups[w.id]};
});
const h=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const prose=v=>h(v).replace(/\*\*(.*?)\*\*/g,'<b>$1</b>').replace(/\*([^*\n]+)\*/g,'<i>$1</i>').replaceAll('\n','<br>');
const list=arr=>'<ul>'+arr.map(x=>'<li>'+h(x)+'</li>').join('')+'</ul>';
function table(headers,rows){
 const row=(r,tag)=>'<tr>'+r.map(s=>'<'+tag+'>'+h(s)+'</'+tag+'>').join('')+'</tr>';
 return '<table>'+row(headers,'th')+rows.map(r=>row(r,'td')).join('')+'</table>';
}
function visual(f){
 if(!f)return '';
 if(f.kind==='table')return table(f.headers,f.rows);
 if(f.kind==='compare')return table(['',''],f.columns.map(c=>[c.title,c.items.join(' · ')]));
 if(f.kind==='timeline')return table(['Momento','Hecho'],f.events.map(e=>[e.when,e.label]));
 if(f.kind==='flow')return '<p class="flow">'+f.items.map(h).join(' → ')+'</p>';
 throw Error('Unsupported visual '+f.kind);
}
function exercise(s){
 const a=s.activity||s,opts=(a.options||[]).map(o=>o.text??o);
 let problem='',key;
 if(a.response)problem+='<blockquote>'+h(a.response)+'</blockquote>';
 if(a.sequence)problem+='<p>'+a.sequence.map(h).join(' → ')+'</p>';
 if(a.clues)problem+=list(a.clues);
 if(a.rows){
  problem+=table(['Situación','Opciones'],a.rows.map(r=>[r.label,r.options.join(' / ')]));
  key=a.rows.map(r=>r.label+' → '+r.options[r.answer]).join(' · ');
 }else if(a.labels){
  problem+=list(a.labels);
  key=a.labels.map((v,i)=>v+' → '+a.answer[i]+' × '+a.tokenUnit).join(' · ');
 }else if(a.pairs){
  problem+=list(a.pairs.map(r=>r.left))+'<p>'+a.pairs.map(r=>h(r.right)).reverse().join(' · ')+'</p>';
  key=a.pairs.map(r=>r.left+' → '+r.right).join(' · ');
 }else if(a.items){
  problem+=list(a.items);
  key=a.answer.map(i=>a.items[i]).join(' → ');
 }else if(opts.length){
  problem+=a.kind==='hotspot'?table(['Opción',a.axis],opts.map((o,i)=>[o,a.values[i]+' '+(a.unit||'')])):list(opts);
  key=(a.answers??[a.answer]).map(i=>opts[i]).join(' · ');
 }else if(typeof a.answer==='number'){
  key=String(a.answer).replace('.',',')+' '+(a.unit||'');
 }else throw Error('Missing answer '+s.title);
 return problem+'<details><summary>Ver solución</summary><b>'+h(key)+'</b><p>'+h(s.explanation)+'</p></details>';
}
function section(l,world,n){
 const code='m'+world+'-'+n;
 return '<article id="'+code+'"><small>Mundo '+world+' &nbsp; / &nbsp; '+(n===11?'Examen':'Lección '+n+' de 10')+'</small><h1>'+h(l.title)+'</h1><p class="intro">'+h(l.summary)+'</p>'+
 l.steps.map((s,i)=>{
  const reading=s.type==='learn',label=n===11?'Pregunta '+(i+1):reading?'Idea '+(i/2+1):'Reto '+(i+1)/2;
  return '<section class="'+(reading?'idea':'task')+'"><small>'+label+'</small><h2>'+h(s.title)+'</h2><p>'+prose(s.body)+'</p>'+visual(s.figure)+(s.businessChart?renderBusinessChart():'')+
  (s.growthLab?'<blockquote><b>Simulación en la app</b><br>'+h(s.growthLab.prompt)+'</blockquote>':'')+
  (s.companyExample?'<blockquote><b>En la práctica</b><br>'+h(s.companyExample)+'</blockquote>':'')+
  (s.sources||[]).map(v=>'<p><a href="'+h(v.url)+'" target="_blank" rel="noopener">'+h(v.title)+'</a></p>').join('')+
  (reading?'':exercise(s))+'</section>';
 }).join('')+'<a class="next" href="#'+(n<11?'m'+world+'-'+(n+1):world<5?'m'+(world+1)+'-1':'m1-1')+'">'+(n===11?(world<5?'Mundo siguiente':'Volver al inicio'):n===10?'Ver el examen':'Siguiente lección')+' →</a></article>';
}
const toc=data.map((w,i)=>'<details><summary>'+(i+1)+' · '+h(w.group.title)+'</summary>'+[...w.lessons,w.exam].map((l,k)=>'<a href="#m'+(i+1)+'-'+(k+1)+'">'+(k===10?'Examen':(k+1)+'. '+h(l.title))+'</a>').join('')+'</details>').join('');
const contents=data.map((w,i)=>[...w.lessons,w.exam].map((l,k)=>section(l,i+1,k+1)).join('')).join('');
const html=`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Acciones · Primeros cinco mundos | Ochavo</title>
<style>
*{box-sizing:border-box}body{margin:0;color:#192f33;background:#f6f9f8;font:17px/1.6 system-ui,sans-serif}body>div{max-width:1060px;margin:auto;display:grid;grid-template-columns:310px minmax(0,1fr);gap:38px;padding:24px}nav{position:sticky;top:15px;align-self:start;max-height:calc(100vh - 32px);overflow:auto;font-size:15px;background:white;border:1px solid #dfe8e2;border-radius:20px;padding:20px}nav>b{display:block;color:#126942;font-size:26px;letter-spacing:-.7px}nav>p{margin:5px 0 15px;color:#52666c;font-size:14px}nav a{display:block;line-height:1.35;padding:9px 10px;text-decoration:none;color:#243f45;border-radius:8px}a{color:#116e49}nav a:hover,nav a.active{background:#e5f7e9;color:#125b2b;font-weight:650}nav details{border-top:1px solid #e4ede8}summary{cursor:pointer;padding:12px 0;font-weight:700}section{border:1px solid #dfe8e2;background:white;border-radius:18px;padding:20px 24px;margin:15px 0}article{display:none;overflow-wrap:anywhere}article.current{display:block}small{font-size:12px;text-transform:uppercase;letter-spacing:1.1px;color:#166643;font-weight:800}h1,h2{line-height:1.2;margin:8px 0 12px;letter-spacing:-.45px;text-wrap:balance}h1{font-size:32px}h2{font-size:22px}p{margin:.65em 0}p.intro{color:#46615b;font-size:18px}table{border-collapse:collapse;font-size:15px;width:100%;margin:12px 0}th,td{text-align:left;padding:8px;border-bottom:1px solid #d1e4dc}th{background:#ecf6f0}.task{background:#f0f7ff;border-color:#dbe8f5}.task small,.task summary{color:#225a93}section details{border-top:1px solid #ccddeb;margin-top:12px}blockquote,.flow{margin:10px 0;padding:12px;background:#fff8de;border-radius:10px}.next{display:inline-block;font-weight:700;padding:12px 20px;background:#11653d;color:white;border-radius:14px;text-decoration:none}ul{padding-left:22px}li{margin:4px 0}
@media(max-width:750px){body>div{display:block;padding:14px}nav{position:static;max-height:none;margin-bottom:24px}section{padding:16px}h1{font-size:26px}th,td{font-size:14px;padding:6px}}
@media print{body>div{display:block}nav,.next{display:none}article{display:block;break-before:page}section{break-inside:avoid}}
${readFileSync(new URL('../../src/business-chart.css',import.meta.url),'utf8')}
</style>
<div><nav><b>Ochavo · Acciones</b><p>Lectura de revisión. 50 lecciones y 5 exámenes. Abre cada solución cuando quieras comprobar tu respuesta.</p>${toc}</nav><main>${contents}</main></div>
<script>
function show(){
 const a=document.getElementById(location.hash.slice(1))||document.querySelector('article');
 document.querySelectorAll('article').forEach(el=>el.classList.toggle('current',a===el));
 document.querySelectorAll('nav details').forEach(e=>e.open=false);
 for(const link of document.querySelectorAll('nav a')){
  const selected=link.hash==='#'+a.id;
  link.classList.toggle('active',selected);
  if(selected&&innerWidth>750)link.parentNode.open=true;
 }
 if(innerWidth<=750&&location.hash)a.scrollIntoView();else window.scrollTo(0,0);
}
addEventListener('hashchange',show);show();
</script></html>`;
if(!process.argv[2])throw Error('Indica el archivo HTML de destino');
writeFileSync(process.argv[2],html);
