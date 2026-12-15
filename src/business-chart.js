// Both paths describe one fictional company. Values are indexed to the day of purchase.
const periods = [
  ['1 mes', [100,100,100,100,100,100], [100,96,83,91,99,102]],
  ['1 año',[100,100,102,102,104,104,104,107,107,107,110,110,110],
    [100,102,98,94,105,117,107,111,101,96,88,89,92]],
  ['5 años',[100,110,119,124,143,150],[100,92,134,106,155,140]],
  ['20 años',[100,110,119,124,143,150,154,168,179,187,200,209,204,217,234,252,268,283,294,310,320],
    [100,92,134,106,155,140,183,151,184,215,193,201,161,211,247,282,252,293,323,301,316]]
];
function panel([label,profit,quotes], expensive){
  // The same exit price, but paying twice as much at entry. The premium fades over five years.
  const years=label==='1 mes'?1/12:parseInt(label);
  const price=quotes.map((v,i)=>expensive?v*(1+Math.max(0,1-years*i/(quotes.length-1)/5))/2:v);
  const top=Math.max(125,Math.ceil(Math.max(...price,...profit)/25)*25);
  const y=v=>132-116*v/top;
  const line=(values,color,dash='')=>`<polyline fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-dasharray="${dash||'none'}" points="${values.map((v,i)=>(36+256*i/(values.length-1))+','+y(v)).join(' ')}"/>`;
  const change=v=>(v>100?'+':'')+(v-100).toLocaleString('es-ES',{maximumFractionDigits:1})+' %';
  return `<div class="ob-series ${expensive?'ob-high':'ob-base'}">
    <svg viewBox="0 0 306 159" width="100%" aria-hidden="true">
      ${[0,100,top].map(v=>`<path d="M36 ${y(v)}h256" stroke="#cddfdc"/><text x="30" y="${y(v)+4}" text-anchor="end">${v}</text>`).join('')}
      ${line(price,'#225eca')}${line(profit,'#008358','5 3')}
      <text x="36" y="152">Compra</text><text x="292" y="152" text-anchor="end">${label}</text>
    </svg>
    <div style="color:#006e52">┄ Beneficio por acción <b>${change(profit.at(-1))}</b></div>
    <div style="color:#225eca">━ Precio <b>${change(price.at(-1))}</b></div>
  </div>`;
}
export function renderBusinessChart(){
  return `<div class="ob-chart">
    <strong>¿Qué pasa si pagas el doble?</strong>
    <p>Ejemplo ficticio sin dividendos. Las dos líneas empiezan en 100 para comparar cuánto cambia cada una desde la compra.</p>
    <input id="ob-premium" type="checkbox"> <label for="ob-premium">Pagar 20 € en vez de 10 €</label>
    <p class="ob-high">En este supuesto, el sobreprecio desaparece en cinco años. El negocio sigue el mismo camino.</p>
    ${periods.map((p,i)=>`<details name="ob-period" ${i===3?'open':''}><summary>${p[0]}</summary>${panel(p,false)}${panel(p,true)}</details>`).join('')}
    <p>Compara un año con veinte. En el primer año el negocio mejora y el precio cae. ¿Cuánto influye lo que pagaste al empezar?</p>
  </div>`;
}
