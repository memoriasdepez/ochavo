/* Level, rank and daily goal. Derived from the XP already shown by the course,
   plus a small per-account, per-device record of today's XP. No progress,
   balances, rules or analytics are written from here. */
import {mascot} from './mascot.js';

export const RANKS=[[1,'Ahorrador'],[5,'Aprendiz'],[10,'Inversor'],[15,'Analista'],[25,'Estratega'],[40,'Leyenda del mercado']];
export const GOALS=[[40,'Tranquila','1 lección al día'],[80,'Constante','2 lecciones al día'],[160,'Intensa','4 lecciones al día']];
const stepCost=level=>100+40*(level-1);

export function levelFromXp(xp){
 const parsed=Number(xp);
 let level=1,floor=0,value=Number.isFinite(parsed)?Math.max(0,Math.floor(parsed)):0;
 while(value>=floor+stepCost(level)){floor+=stepCost(level);level++;}
 const need=stepCost(level);
 return {level,into:value-floor,need,pct:Math.round((value-floor)/need*100),rank:rankFor(level)};
}
export function rankFor(level){let name=RANKS[0][1];for(const [from,label] of RANKS)if(level>=from)name=label;return name;}
export function dayKey(date=new Date()){const p=n=>String(n).padStart(2,'0');return date.getFullYear()+'-'+p(date.getMonth()+1)+'-'+p(date.getDate());}

export function createDailyStore(storage,uid,now=()=>new Date()){
 const key='ochavo:hud:'+uid;
 const read=()=>{try{const v=JSON.parse(storage.getItem(key)||'{}');return v&&typeof v==='object'?v:{};}catch{return {};}};
 const write=v=>{try{storage.setItem(key,JSON.stringify(v));}catch{}};
 return {
  get(){const v=read(),today=dayKey(now());const goal=GOALS.some(g=>g[0]===v.goal)?v.goal:80;return {goal,xp:v.day===today?Math.max(0,v.xp|0):0,level:v.level|0};},
  add(amount){const v=read(),today=dayKey(now());const xp=(v.day===today?v.xp|0:0)+Math.max(0,amount|0);write({...v,day:today,xp});return this.get();},
  setGoal(goal){if(!GOALS.some(g=>g[0]===goal))return this.get();write({...read(),goal});return this.get();},
  setLevel(level){write({...read(),level});},
  forget(){try{storage.removeItem(key);}catch{}}
 };
}

const ring=(pct)=>{const r=15,c=2*Math.PI*r,off=c*(1-Math.min(1,pct));return `<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="5"/><circle cx="18" cy="18" r="${r}" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}" transform="rotate(-90 18 18)"/></svg>`;};

export function mountGameHud({root=document,getUser=()=>null,canLearn=()=>false,storage=globalThis.localStorage}={}){
 const header=root.querySelector('.br-header'),xpEl=root.querySelector('#br-xp');
 if(!header||!xpEl)return null;
 const hud=document.createElement('div');hud.className='oc-hud';header.append(hud);
 const toast=document.createElement('div');toast.className='oc-levelup';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');(root.querySelector('#brote-preview')||document.body).append(toast);
 let store=null,uid=null,toastTimer=0,goalTimer=0,open=false;
 const user=()=>{const u=getUser();return u&&!u.isAnonymous&&u.uid?u.uid:null;};
 function clearNotifications(){
  clearTimeout(toastTimer);
  clearTimeout(goalTimer);
  toast.classList.remove('show');
  toast.replaceChildren();
  open=false;
 }
 function ensure(){
  const id=canLearn()?user():null;
  if(id!==uid){
   clearNotifications();
   uid=id;
   store=id?createDailyStore(storage,id):null;
  }
  return store;
 }
 const xp=()=>Number(xpEl.textContent)||0;
 function say(html){toast.innerHTML=html;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),4200);}
 function render(earnedXp){
  if(!ensure()){hud.hidden=true;hud.innerHTML='';return;}
  hud.hidden=false;
  const lv=levelFromXp(xp()),d=store.get(),dpct=d.xp/d.goal;
  // Levels only go up; a lower value is just progress that has not loaded yet.
  if(lv.level>d.level){
   // Only the local completion can celebrate. A later sync may also raise the total.
   if(d.level && earnedXp?.amount>0){
    earnedXp.levelUp=true;
    say(`${mascot('cheer')}<div><strong>¡Nivel ${lv.level}!</strong><span>Ahora eres ${lv.rank}.</span></div>`);
   }
   store.setLevel(lv.level);
  }
  hud.innerHTML=`<div class="oc-level" aria-label="Nivel ${lv.level}, ${lv.rank}. ${lv.into} de ${lv.need} XP para el siguiente nivel"><span class="oc-level-badge"><small>NV</small>${lv.level}</span><div class="oc-level-body"><div class="oc-level-row"><strong>${lv.rank}</strong><span>${lv.into} / ${lv.need} XP</span></div><div class="oc-level-track"><i style="width:${lv.pct}%"></i></div></div></div>`
  +`<button type="button" class="oc-daily${dpct>=1?' is-done':''}" aria-expanded="${open}" aria-label="Meta diaria: ${Math.min(d.xp,d.goal)} de ${d.goal} XP hoy. Cambiar meta">${ring(dpct)}<span><b>${Math.min(d.xp,d.goal)}</b>/${d.goal}</span></button>`
  +(open?`<div class="oc-goal-menu" role="group" aria-label="Elige tu meta diaria"><p>Tu meta diaria</p>${GOALS.map(([g,name,hint])=>`<button type="button" data-goal="${g}" aria-pressed="${d.goal===g}"><strong>${name}</strong><span>${g} XP · ${hint}</span></button>`).join('')}<small>Se guarda en este dispositivo.</small></div>`:'');
 }
 hud.addEventListener('click',e=>{
  const g=e.target.closest('[data-goal]');
  if(g&&store){store.setGoal(Number(g.dataset.goal));open=false;render();hud.querySelector('.oc-daily')?.focus();return;}
  if(e.target.closest('.oc-daily')){open=!open;render();hud.querySelector(open?'.oc-goal-menu button[aria-pressed="true"]':'.oc-daily')?.focus();}
 });
 document.addEventListener('keydown',e=>{if(open&&e.key==='Escape'){open=false;render();hud.querySelector('.oc-daily')?.focus();}});
 document.addEventListener('click',e=>{if(open&&!hud.contains(e.target)){open=false;render();}});
 document.addEventListener('ochavo:xp',e=>{
  if(!ensure())return;
  const before=store.get(),after=store.add(e.detail?.amount||0);
  const card=root.querySelector('.br-celebrate,.br-exam-result,#br-main .br-page');
  if(card&&!card.querySelector('.oc-xp-earned')){
   const pct=Math.min(100,Math.round(after.xp/after.goal*100));
   const perfect=e.detail?.kind==='lesson'&&e.detail.total>0&&e.detail.firstTry===e.detail.total;
   const stats=card.querySelector('.br-summary-stats'),xpChip=stats?'':`<span class="oc-chip oc-chip-xp"><b>+${e.detail?.amount||0}</b> XP</span>`,chips=xpChip||perfect?`<div class="oc-xp-chips">${xpChip}${perfect?'<span class="oc-chip oc-chip-perfect">¡Sin fallos!</span>':''}</div>`:'';
   (stats||card.querySelector('h1'))?.insertAdjacentHTML('afterend',`<div class="oc-xp-earned">${chips}<div class="oc-goal-line"><span>Meta diaria</span><div class="oc-level-track"><i style="width:${pct}%"></i></div><b>${Math.min(after.xp,after.goal)}/${after.goal}</b></div></div>`);
  }
  if(before.xp<before.goal&&after.xp>=after.goal){
   const earnedFor=uid;
   clearTimeout(goalTimer);
   goalTimer=setTimeout(()=>{
    if(!ensure()||uid!==earnedFor)return;
    say(`${mascot('cheer')}<div><strong>¡Meta diaria cumplida!</strong><span>${after.goal} XP hoy. Así se construye el hábito.</span></div>`);
   },900);
  }
  render(e.detail);
 });
 new MutationObserver(render).observe(xpEl,{childList:true,characterData:true,subtree:true});
 render();
 return {render};
}
