const speaker='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4Z"/><path class="och-sound-waves" d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/><path class="och-sound-cross" d="m16 9 5 6m0-6-5 6"/></svg>';
const hapticIcon='<svg class="och-haptic-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M3 8v8m18-8v8"/></svg>';

function effectSwitch(label,attribute,active){
  return `<button type="button" class="och-sensory-switch" ${attribute} role="switch" aria-checked="${active}"><span>${label}</span><span class="och-switch-track" aria-hidden="true"><i></i></span></button>`;
}

export function sensorySettingsMarkup(view){
  const vibration=view.supportsHaptics?effectSwitch('Vibración','data-haptics-toggle',view.haptics):'';
  const note=view.android?'Los efectos respetan los ajustes de sonido y vibración de Android.':
    view.supportsHaptics?'La vibración puede sentirse incluso con el móvil en silencio.':
    'Este navegador solo admite efectos de sonido.';
  return `<section class="och-sensory-settings">
    <h2>${view.supportsHaptics?'Sonido y vibración':'Sonido'}</h2>
    <p>Recibe señales al responder, abrir cofres y subir de nivel.</p>
    ${effectSwitch('Efectos de sonido','data-sound-toggle',view.sound)}
    ${vibration}
    <button type="button" class="br-secondary och-sensory-preview" data-sensory-preview ${view.muted?'disabled':''}>Probar efectos</button>
    <p class="och-sensory-note">${note}</p>
  </section>`;
}

export function mountSensoryControls({root,controller,doc=document}={}){
  const button=doc.createElement('button');
  button.type='button';
  button.className='och-sensory-header';
  button.dataset.sensoryToggle='';
  button.innerHTML=speaker+hapticIcon+'<span>Activar efectos</span>';
  root.querySelector('.br-status-line')?.insertBefore(button,root.querySelector('#br-help-slot'));

  function refresh(){
    const {muted,haptics,sound,supportsHaptics}=controller.getView();
    button.classList.toggle('is-muted',muted);
    button.classList.toggle('is-vibration',!sound&&haptics);
    const effects=supportsHaptics?'sonido y vibración':'sonido';
    button.title=muted?'Activar efectos':'Silenciar efectos';
    button.setAttribute('aria-label',muted?'Activar efectos de '+effects:button.title);
    for(const toggle of root.querySelectorAll('[data-sound-toggle]'))toggle.setAttribute('aria-checked',String(sound));
    for(const toggle of root.querySelectorAll('[data-haptics-toggle]'))toggle.setAttribute('aria-checked',String(haptics));
    for(const preview of root.querySelectorAll('[data-sensory-preview]'))preview.disabled=muted;
  }
  function click(event){
    const target=event.target;
    const {muted,sound,haptics}=controller.getView();
    if(target.closest('[data-sensory-toggle]')){
      controller.setMuted(!muted);
      if(!muted)return;
    }else if(target.closest('[data-sound-toggle]')){
      controller.setSound(!sound);
      if(sound)return;
    }else if(target.closest('[data-haptics-toggle]')){
      controller.setHaptics(!haptics);
      if(haptics)return;
    }else if(!target.closest('[data-sensory-preview]'))return;
    controller.prime();
    controller.play('correct');
  }
  root.addEventListener('click',click);
  const unsubscribe=controller.subscribe(refresh);
  refresh();
  return {refresh,dispose(){root.removeEventListener('click',click);unsubscribe();button.remove();}};
}
