/* Visual figures for the crypto course. Pure, data-driven markup: every value
   is escaped, nothing is stored and no figure grants progress. */
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=(n,d=0)=>new Intl.NumberFormat('es-ES',{minimumFractionDigits:d,maximumFractionDigits:d}).format(n);
const text=v=>typeof v==='string'&&v.trim().length>0;
const fin=v=>typeof v==='number'&&Number.isFinite(v);
const PALETTE=['#2bb84a','#1cb0f6','#e8833a','#a560f0','#ffc800','#ff4b4b'];
const LOCK='<svg viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>';
const OPEN='<svg viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 7.6-1.7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
export const CRYPTO_FIGURES=['chain','keys','transfer','donut','line','compare','meter','timeline','orderbook'];

function wrap(f,kind,inner,label){
 const title=text(f.caption)?`<p class="br-viz-title">${esc(f.caption)}</p>`:'';
 return `<div class="br-visual oc-cv oc-cv-${kind}">${title}<div class="oc-cv-body" role="img" aria-label="${esc(label)}">${inner}</div>${text(f.note)?`<p class="br-note">${esc(f.note)}</p>`:''}</div>`;
}

const renderers={
 chain(f){
  const blocks=f.blocks.map((b,i)=>{
   const bad=f.broken===i,after=Number.isInteger(f.broken)&&i>f.broken;
   return `<li class="oc-cv-block${bad?' is-broken':''}${after?' is-orphan':''}"><b>${esc(b.label)}</b>${(b.lines||[]).map(l=>`<span>${esc(l)}</span>`).join('')}<code title="Huella">${esc(b.hash)}</code>${i?`<small>Apunta a: <code>${esc(b.prev)}</code></small>`:''}</li>`;
  }).join('');
  return wrap(f,'chain',`<ol class="oc-cv-blocks">${blocks}</ol>`,'Cadena de '+f.blocks.length+' bloques'+(Number.isInteger(f.broken)?'; el bloque '+(f.broken+1)+' ha sido alterado':''));
 },
 keys(f){
  const items=f.steps.map((s,i)=>`<li class="oc-cv-key is-${s.share==='secret'?'secret':'public'}"><span class="oc-cv-key-icon" aria-hidden="true">${s.share==='secret'?LOCK:OPEN}</span><div><b>${esc(s.label)}</b>${text(s.value)?`<code>${esc(s.value)}</code>`:''}${text(s.note)?`<small>${esc(s.note)}</small>`:''}</div></li>${i<f.steps.length-1?'<li class="oc-cv-arrow" aria-hidden="true">↓</li>':''}`).join('');
  return wrap(f,'keys',`<ol class="oc-cv-keylist">${items}</ol><p class="oc-cv-legend"><span class="is-secret">Secreto: no se comparte</span><span class="is-public">Público: se puede compartir</span></p>`,f.steps.map(s=>s.label+(s.share==='secret'?' (secreto)':' (público)')).join(', '));
 },
 transfer(f){
  const conf=Math.max(0,Math.min(f.confirmations??0,6)),need=Math.max(1,Math.min(f.required??conf??1,6));
  const dots=Array.from({length:Math.max(conf,need)},(_,i)=>`<i class="${i<conf?'is-on':''}"></i>`).join('');
  const body=`<div class="oc-cv-tx"><div class="oc-cv-party"><span>Envía</span><b>${esc(f.from)}</b></div><div class="oc-cv-pipe"><b>${esc(num(f.amount,f.decimals??0))} ${esc(f.unit)}</b>${fin(f.fee)?`<small>Comisión: ${esc(num(f.fee,f.feeDecimals??f.decimals??0))} ${esc(f.feeUnit||f.unit)}</small>`:''}<span aria-hidden="true">→</span></div><div class="oc-cv-party"><span>Recibe</span><b>${esc(f.to)}</b></div></div>${text(f.network)?`<p class="oc-cv-net">Red: <b>${esc(f.network)}</b></p>`:''}${f.confirmations!==undefined?`<div class="oc-cv-conf"><span>Confirmaciones ${conf}${f.required?' de '+need:''}</span><div>${dots}</div></div>`:''}`;
  return wrap(f,'transfer',body,`${f.from} envía ${f.amount} ${f.unit} a ${f.to}`+(fin(f.fee)?` con una comisión de ${f.fee}`:'')+(f.confirmations!==undefined?`; ${conf} confirmaciones`:''));
 },
 donut(f){
  const total=f.values.reduce((a,b)=>a+b,0);let acc=0;
  const stops=f.values.map((v,i)=>{const a=acc/total*100;acc+=v;return `${PALETTE[i%PALETTE.length]} ${a.toFixed(2)}% ${(acc/total*100).toFixed(2)}%`;}).join(',');
  const legend=f.labels.map((l,i)=>`<li><i style="background:${PALETTE[i%PALETTE.length]}"></i>${esc(l)} <b>${esc(num(f.values[i],f.decimals??0))}${esc(f.unit??'')}</b></li>`).join('');
  return wrap(f,'donut',`<div class="oc-cv-ring" style="background:conic-gradient(${stops})">${text(f.center)?`<span>${esc(f.center)}</span>`:''}</div><ul class="oc-cv-legendlist">${legend}</ul>`,f.labels.map((l,i)=>l+' '+f.values[i]+(f.unit??'')).join('; '));
 },
 line(f){
  const w=300,h=150,p=26,vals=f.values,min=Math.min(...vals,f.min??Infinity),max=Math.max(...vals,f.max??-Infinity),span=max-min||1;
  const x=i=>p+i*(w-p-8)/Math.max(1,vals.length-1),y=v=>h-p-(v-min)/span*(h-p-10);
  const pts=vals.map((v,i)=>`${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const marks=(f.marks||[]).map(m=>{const cx=x(m.at),cy=y(vals[m.at]),tx=Math.min(w-40,Math.max(p+30,cx)),ty=cy<24?cy+18:cy-10;return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5" class="oc-cv-mark"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" class="oc-cv-marktext">${esc(m.label)}</text>`;}).join('');
  const labels=(f.labels||[]).map((l,i)=>l?`<text x="${x(i).toFixed(1)}" y="${h-6}" text-anchor="middle" class="oc-cv-axis">${esc(l)}</text>`:'').join('');
  const svg=`<svg viewBox="0 0 ${w} ${h}" class="oc-cv-svg"><line x1="${p}" y1="${h-p}" x2="${w-4}" y2="${h-p}" class="oc-cv-base"/><text x="2" y="${y(max)+4}" class="oc-cv-axis">${esc(num(max,f.decimals??0))}</text><text x="2" y="${y(min)+4}" class="oc-cv-axis">${esc(num(min,f.decimals??0))}</text><polyline points="${pts}" class="oc-cv-path"/>${marks}${labels}</svg>`;
  return wrap(f,'line',svg,`Serie de ${vals.length} valores${f.unit?' en '+f.unit:''}, de ${vals[0]} a ${vals.at(-1)}; mínimo ${min}, máximo ${max}`);
 },
 compare(f){
  const cols=f.columns.map(c=>`<div class="oc-cv-col is-${['good','bad','neutral'].includes(c.tone)?c.tone:'neutral'}"><b>${esc(c.title)}</b><ul>${c.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div>`).join('');
  return wrap(f,'compare',`<div class="oc-cv-cols">${cols}</div>`,f.columns.map(c=>c.title+': '+c.items.join(', ')).join('. '));
 },
 meter(f){
  const pct=Math.max(0,Math.min(100,(f.value-f.min)/(f.max-f.min)*100));
  const zones=(f.zones||[]).map(z=>`<span style="flex:${Math.max(0,z.to-z.from)}" class="is-${['good','warn','bad'].includes(z.tone)?z.tone:'warn'}">${esc(z.label)}</span>`).join('');
  return wrap(f,'meter',`<div class="oc-cv-gauge"><div class="oc-cv-zones">${zones}</div><i style="left:${pct.toFixed(1)}%"></i></div><p class="oc-cv-reading">${esc(f.label)}: <b>${esc(num(f.value,f.decimals??0))}${esc(f.unit??'')}</b></p>`,`${f.label}: ${f.value}${f.unit??''} en una escala de ${f.min} a ${f.max}`);
 },
 timeline(f){
  const ev=f.events.map(e=>`<li${e.highlight?' class="is-hi"':''}><time>${esc(e.when)}</time><span>${esc(e.label)}</span></li>`).join('');
  return wrap(f,'timeline',`<ol class="oc-cv-events">${ev}</ol>`,f.events.map(e=>e.when+': '+e.label).join('; '));
 },
 orderbook(f){
  const max=Math.max(...f.asks.map(r=>r[1]),...f.bids.map(r=>r[1]));
  const row=(r,side)=>`<li class="is-${side}"><span>${esc(num(r[0],f.decimals??2))}</span><span>${esc(num(r[1],f.qtyDecimals??2))}</span><i style="width:${(r[1]/max*100).toFixed(1)}%"></i></li>`;
  const asks=[...f.asks].sort((a,b)=>b[0]-a[0]).map(r=>row(r,'ask')).join(''),bids=[...f.bids].sort((a,b)=>b[0]-a[0]).map(r=>row(r,'bid')).join('');
  const bestAsk=Math.min(...f.asks.map(r=>r[0])),bestBid=Math.max(...f.bids.map(r=>r[0]));
  return wrap(f,'orderbook',`<div class="oc-cv-book"><p class="oc-cv-bookhead"><span>Precio (${esc(f.unit)})</span><span>Cantidad</span></p><ol>${asks}</ol><p class="oc-cv-spread">Diferencia: ${esc(num(bestAsk-bestBid,f.decimals??2))} ${esc(f.unit)}</p><ol>${bids}</ol></div><p class="oc-cv-legend"><span class="is-ask">Ofertas de venta</span><span class="is-bid">Ofertas de compra</span></p>`,`Mejor venta ${bestAsk}, mejor compra ${bestBid} ${f.unit}`);
 }
};

export function isCryptoFigure(f){return !!f&&CRYPTO_FIGURES.includes(f.kind);}
export function renderCryptoFigure(f){return renderers[f.kind](f);}

/** Throws a readable error when an authored figure cannot be drawn faithfully. */
export function validateCryptoFigure(f,where='Figure'){
 const check=(ok,m)=>{if(!ok)throw Error(where+' '+f.kind+': '+m);};
 const list=(v,min,max)=>Array.isArray(v)&&v.length>=min&&v.length<=max;
 if(f.caption!==undefined)check(text(f.caption),'caption');
 if(f.kind==='chain'){check(list(f.blocks,2,5)&&f.blocks.every(b=>text(b.label)&&text(b.hash)&&(b.lines===undefined||list(b.lines,0,3)&&b.lines.every(text))),'blocks');f.blocks.forEach((b,i)=>{if(i)check(text(b.prev),'prev hash');});if(f.broken!==undefined)check(Number.isInteger(f.broken)&&f.broken>=0&&f.broken<f.blocks.length,'broken index');}
 else if(f.kind==='keys')check(list(f.steps,2,5)&&f.steps.every(s=>text(s.label)&&['secret','public'].includes(s.share)),'steps');
 else if(f.kind==='transfer'){check(text(f.from)&&text(f.to)&&fin(f.amount)&&f.amount>=0&&text(f.unit),'parties and amount');if(f.fee!==undefined)check(fin(f.fee)&&f.fee>=0,'fee');if(f.confirmations!==undefined)check(Number.isInteger(f.confirmations)&&f.confirmations>=0&&f.confirmations<=6,'confirmations');if(f.required!==undefined)check(Number.isInteger(f.required)&&f.required>=1&&f.required<=6,'required');}
 else if(f.kind==='donut')check(list(f.labels,2,6)&&f.labels.every(text)&&list(f.values,2,6)&&f.values.length===f.labels.length&&f.values.every(v=>fin(v)&&v>=0)&&f.values.some(v=>v>0),'labels/values');
 else if(f.kind==='line'){check(list(f.values,3,40)&&f.values.every(fin),'values');if(f.labels)check(f.labels.length===f.values.length&&f.labels.every(l=>typeof l==='string'),'labels');if(f.marks)check(f.marks.every(m=>Number.isInteger(m.at)&&m.at>=0&&m.at<f.values.length&&text(m.label)),'marks');}
 else if(f.kind==='compare')check(list(f.columns,2,3)&&f.columns.every(c=>text(c.title)&&list(c.items,1,5)&&c.items.every(text)),'columns');
 else if(f.kind==='meter'){check([f.min,f.max,f.value].every(fin)&&f.min<f.max&&f.value>=f.min&&f.value<=f.max&&text(f.label),'scale');if(f.zones)check(list(f.zones,1,4)&&f.zones.every(z=>fin(z.from)&&fin(z.to)&&z.to>z.from&&text(z.label)),'zones');}
 else if(f.kind==='timeline')check(list(f.events,2,7)&&f.events.every(e=>text(e.when)&&text(e.label)),'events');
 else if(f.kind==='orderbook')check(text(f.unit)&&list(f.asks,1,5)&&list(f.bids,1,5)&&[...f.asks,...f.bids].every(r=>Array.isArray(r)&&r.length===2&&r.every(v=>fin(v)&&v>0))&&Math.min(...f.asks.map(r=>r[0]))>Math.max(...f.bids.map(r=>r[0])),'book');
 else check(false,'unknown kind');
 return true;
}
