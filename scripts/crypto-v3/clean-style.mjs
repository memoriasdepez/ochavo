// Reglas del formato limpio (diciembre de 2026): pantallas cortas, letra grande y ejercicios sencillos.
// Las comprueba check.mjs además de las reglas de compile.mjs.
const words=s=>String(s||'').trim().split(/\s+/u).filter(Boolean).length;
const len=s=>String(s||'').length;
// opts.label(lesson,i) names a lesson; opts.protectedBody(lesson,k) exempts an approved explanation from the length rules.
export function cleanStyleProblems(src,opts={}){
 const out=[],fail=(w,m)=>out.push(w+': '+m);
 (src?.lessons||[]).forEach((l,i)=>{
  const W=opts.label?opts.label(l,i):`lección ${i+1}`;
  if(words(l.hook)>22)fail(W,`hook de ${words(l.hook)} palabras (máx. 22)`);
  (l.steps||[]).forEach((s,k)=>{
   const w=`${W} · paso ${k+1}`;
   if(s.type==='learn'){
    const kept=opts.protectedBody?.(l,k);
    if(!kept&&words(s.body)>75)fail(w,`explicación de ${words(s.body)} palabras (máx. 75)`);
    if(len(s.title)>40)fail(w,'título de más de 40 caracteres');
    if(!kept&&(s.body.match(/\n\n/g)||[]).length>1)fail(w,'más de 2 párrafos');
    if(s.explore)fail(w,'sin pestañas «explore» en el formato limpio');
   }else{
    const a=s.activity||{};
    if(len(s.title)>40)fail(w,'pregunta (título) de más de 40 caracteres');
    const max=s.type==='numeric'||a.kind==='short'||a.kind==='slider'?35:20;
    if(words(s.body)>max)fail(w,`enunciado de ${words(s.body)} palabras (máx. ${max})`);
    if(words(a.instruction)>8)fail(w,'instrucción de más de 8 palabras');
    if(len(s.hint)>90)fail(w,'pista de más de 90 caracteres');
    if(len(s.explanation)>170)fail(w,'explicación de más de 170 caracteres');
    const texts=[...(a.options||s.options||[]).map(o=>o?.text??o),...(a.items||s.items||[]),...(a.rows||[]).map(r=>r.label),...(a.rows||[]).flatMap(r=>r.options||[]),...(s.pairs||[]).flatMap(p=>[p.left,p.right]),...(a.clues||[]),...(a.labels||[])];
    for(const t of texts)if(len(t)>60)fail(w,`texto de opción demasiado largo (${len(t)} > 60): «${String(t).slice(0,40)}…»`);
    if((a.rows||[]).length>3)fail(w,'más de 3 filas');
    if((s.pairs||[]).length>3)fail(w,'más de 3 parejas');
    const opts=a.options||s.options;if(opts&&opts.length>3&&!['all','grid','hotspot'].includes(a.kind))fail(w,'más de 3 opciones');
    if((a.rows||[]).some(r=>(r.options||[]).length>3))fail(w,'filas con más de 3 opciones');
   }
   const f=s.figure;
   if(f){
    if(f.caption&&len(f.caption)>32)fail(w,'pie de gráfico de más de 32 caracteres (usa «Ejemplo inventado» o quítalo)');
    if(f.note)fail(w,'sin «note» en los gráficos del formato limpio');
    if(f.kind==='compare'&&f.columns.some(c=>c.items.length>3||c.items.some(t=>len(t)>32)))fail(w,'compare: máx. 3 puntos de 32 caracteres por columna');
    if(f.kind==='table'&&(f.rows.length>4||f.headers.length>3))fail(w,'tabla: máx. 4 filas y 3 columnas');
    if(['flow'].includes(f.kind)&&(f.items.length>4||f.items.some(t=>len(t)>40)))fail(w,'flow: máx. 4 pasos de 40 caracteres');
    if(f.kind==='timeline'&&f.events.length>4)fail(w,'timeline: máx. 4 eventos');
    if(f.kind==='keys'&&f.steps.length>3)fail(w,'keys: máx. 3 pasos');
    if(f.kind==='chain'&&f.blocks.length>3)fail(w,'chain: máx. 3 bloques');
   }
  });
 });
 return out;
}
