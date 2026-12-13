export const SENSORY_KEY='ochavo.sensory.v1';
const pulses={
  correct:24, wrong:[28,45,20], reward:[18,42,18], chest:[26,55,42],
  badge:[16,45,16,45,32], lesson:[22,50,36], exam:[25,60,25,60,42],
  level:[30,65,35,75,55],
};
export const CUE_KINDS=Object.freeze(Object.keys(pulses));

// Feedback is optional and must never block the next question.
function runEffect(action){
  try{Promise.resolve(action()).catch(()=>{});}catch{/* Unavailable device or API. */}
}

/** Device preference only; never writes progress, rewards or analytics. */
export function createLearningSensory({driver,storage,doc=globalThis.document,native=false,android=false,device=globalThis.navigator,now=()=>Date.now()}={}){
  const supportsHaptics=native||typeof device?.vibrate==='function';
  const listeners=new Set();
  let saved;
  try{saved=JSON.parse(storage?.getItem(SENSORY_KEY)||'null');}catch{/* Use the platform defaults. */}
  let muted=typeof saved?.muted==='boolean'?saved.muted:!native;
  let sound=saved?.sound!==false;
  let haptics=supportsHaptics&&saved?.haptics!==false;
  let lastKind=null,lastAt=-Infinity;
  if(!sound&&!haptics)muted=true;
  const getView=()=>({muted,native,android,web:!native,sound:!muted&&sound,haptics:!muted&&haptics,supportsHaptics});
  function pulse(pattern){
    if(!native&&supportsHaptics)runEffect(()=>device.vibrate(pattern));
  }
  function stop(){
    if(haptics)pulse(0);
    lastKind=null;
    lastAt=-Infinity;
    runEffect(()=>driver?.stop?.());
  }
  function savePreferences(){
    runEffect(()=>storage?.setItem(SENSORY_KEY,JSON.stringify({muted,sound,haptics})));
    const view=getView();
    for(const listener of listeners)listener(view);
    return view;
  }
  // The header temporarily silences both effects, preserving the user's mix.
  function setMuted(value){
    muted=value===true;
    if(muted)stop();
    else if(!sound&&!haptics){
      sound=true;
      haptics=supportsHaptics;
    }
    return savePreferences();
  }
  function setChannels(nextSound,nextHaptics){
    if(!muted&&((sound&&!nextSound)||(haptics&&!nextHaptics)))stop();
    sound=nextSound;
    haptics=supportsHaptics&&nextHaptics;
    muted=!sound&&!haptics;
    return savePreferences();
  }
  const setSound=value=>setChannels(value===true,!muted&&haptics);
  const setHaptics=value=>setChannels(!muted&&sound,value===true);
  function prime(){
    if(!muted&&sound&&!doc?.hidden)runEffect(()=>driver?.prime?.());
  }
  function play(kind){
    if(muted||doc?.hidden||!CUE_KINDS.includes(kind))return false;
    const at=now();
    if(kind===lastKind&&at-lastAt<100)return false;
    lastKind=kind;
    lastAt=at;
    if(haptics)pulse(pulses[kind]);
    if(native||sound)runEffect(()=>driver?.play?.(kind,{enabled:true,sound,haptics}));
    return true;
  }
  const onHidden=()=>{if(doc?.hidden)stop();};
  const onGesture=event=>{if(event.isTrusted!==false)prime();};
  doc?.addEventListener?.('visibilitychange',onHidden);
  doc?.addEventListener?.('pointerdown',onGesture,{capture:true,passive:true});
  doc?.addEventListener?.('keydown',onGesture,{capture:true});
  return {getView,setMuted,setSound,setHaptics,prime,play,stop,
    subscribe(fn){listeners.add(fn);return()=>listeners.delete(fn);},
    dispose(){
      stop();
      listeners.clear();
      doc?.removeEventListener?.('visibilitychange',onHidden);
      doc?.removeEventListener?.('pointerdown',onGesture,true);
      doc?.removeEventListener?.('keydown',onGesture,true);
    }
  };
}

/** Web audio is independent of the optional vibration control. */
export function createWebCueDriver({AudioContext=globalThis.AudioContext||globalThis.webkitAudioContext,fetch=globalThis.fetch,doc=globalThis.document}={}){
  let context=null,generation=0;
  const buffers=new Map(),sources=new Set();
  function ensureContext(){if((!context||context.state==='closed')&&AudioContext)context=new AudioContext();return context;}
  function load(kind){
    if(!buffers.has(kind))buffers.set(kind,(async()=>{
      const response=await fetch('/sounds/'+kind+'.wav');if(!response.ok)throw Error('Sound unavailable');
      return ensureContext().decodeAudioData(await response.arrayBuffer());
    })().catch(error=>{buffers.delete(kind);throw error;}));
    return buffers.get(kind);
  }
  function prime(){
    const ctx=ensureContext();if(!ctx)return;
    if(ctx.state!=='running')void ctx.resume().catch(()=>{});
    for(const kind of CUE_KINDS)if(!buffers.has(kind))void load(kind).catch(()=>{});
  }
  async function play(kind){
    if(!CUE_KINDS.includes(kind)||doc?.hidden)return false;
    const ticket=++generation,ctx=ensureContext();if(!ctx)return false;
    if(ctx.state!=='running')await ctx.resume();
    const buffer=await load(kind);
    if(ticket!==generation||doc?.hidden||ctx.state!=='running')return false;
    for(const previous of sources){try{previous.stop();}catch{}}
    sources.clear();
    const source=ctx.createBufferSource();source.buffer=buffer;source.connect(ctx.destination);
    sources.add(source);source.onended=()=>{sources.delete(source);source.disconnect();};source.start();return true;
  }
  function stop(){generation++;for(const source of sources){try{source.stop();}catch{}}sources.clear();}
  return {prime,play,stop};
}
