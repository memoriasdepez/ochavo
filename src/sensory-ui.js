const speaker='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4Z"/><path class="och-sound-waves" d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/><path class="och-sound-cross" d="m16 9 5 6m0-6-5 6"/></svg>';
export function sensorySettingsMarkup(view){
  const vibration=view.supportsHaptics?`<button type="button" class="och-sensory-switch" data-haptics-toggle role="switch" aria-checked="${view.haptics}" aria-label="Vibración"><span>Vibración</span><span class="och-switch-track" aria-hidden="true"><i></i></span></button>`:'';
  const note=view.android?'El modo silencio de Ochavo desactiva ambos efectos. Se respetan los ajustes de Android.':
    view.supportsHaptics?'El modo silencio de Ochavo desactiva ambos efectos. Si activas la vibración, puede sentirse incluso con el móvil en silencio.':'Desactiva el modo silencio para escuchar los efectos.';
  return `<section class="och-sensory-settings"><div><h2>Sonido y vibración</h2><p>Pequeñas señales para celebrar tus aciertos y recompensas.</p></div><button type="button" class="och-sensory-switch" data-sensory-toggle role="switch" aria-checked="${view.muted}" aria-label="Modo silencio"><span>Modo silencio</span><span class="och-switch-track" aria-hidden="true"><i></i></span></button>${vibration}<p class="och-sensory-note">${note}</p></section>`;
}
export function mountSensoryControls({root,controller,doc=document}={}){
  const button=doc.createElement('button');button.type='button';button.className='och-sensory-header';button.dataset.sensoryToggle='';
  button.setAttribute('aria-label','Modo silencio');button.innerHTML=speaker;
  root.querySelector('.br-status-line')?.insertBefore(button,root.querySelector('#br-help-slot'));
  function refresh(){const {muted}=controller.getView();for(const toggle of root.querySelectorAll('[data-sensory-toggle]')){
    toggle.classList.toggle('is-muted',muted);toggle.title=muted?'Desactivar modo silencio':'Activar modo silencio';
    toggle.setAttribute(toggle.getAttribute('role')==='switch'?'aria-checked':'aria-pressed',String(muted));
  }
    for(const toggle of root.querySelectorAll('[data-haptics-toggle]')){
      toggle.setAttribute('aria-checked',String(controller.getView().haptics));
      toggle.disabled=muted;
    }
  }
  function click(event){
    if(event.target.closest('[data-haptics-toggle]')){
      controller.setHaptics(!controller.getView().haptics);
      return;
    }
    if(!event.target.closest('[data-sensory-toggle]'))return;controller.setMuted(!controller.getView().muted);controller.prime();refresh();}
  root.addEventListener('click',click);const unsubscribe=controller.subscribe(refresh);refresh();
  return {refresh,dispose(){root.removeEventListener('click',click);unsubscribe();button.remove();}};
}
