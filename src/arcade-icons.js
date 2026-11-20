/* Filled, two-tone icons for the main navigation. Decorative: labels stay as text. */
const svg=body=>`<svg class="oc-nav-icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${body}</svg>`;
export const NAV_ICONS={
 map:svg('<path d="M16 2.5l3.4 7 7.6 1.1-5.5 5.4 1.3 7.6L16 20l-6.8 3.6 1.3-7.6L5 10.6l7.6-1.1Z" fill="#ffc800" stroke="#d9a400" stroke-width="2" stroke-linejoin="round"/><path d="M6 29h20" stroke="#2bb84a" stroke-width="4" stroke-linecap="round"/>'),
 cases:svg('<rect x="3" y="9" width="26" height="18" rx="4" fill="#e8833a"/><rect x="3" y="9" width="26" height="7" rx="3.5" fill="#b4571f"/><path d="M11 9V6.5A2.5 2.5 0 0 1 13.5 4h5A2.5 2.5 0 0 1 21 6.5V9" fill="none" stroke="#8f4316" stroke-width="2.6"/><rect x="13" y="14" width="6" height="5" rx="1.5" fill="#ffc800"/>'),
 lab:svg('<path d="M12 3h8M13.5 3v8L5.5 25a3 3 0 0 0 2.6 4.5h15.8a3 3 0 0 0 2.6-4.5L18.5 11V3" fill="#e6f7ff" stroke="#1484c4" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M9.2 19h13.6l3.4 6.2a2 2 0 0 1-1.8 3H7.6a2 2 0 0 1-1.8-3Z" fill="#a560f0"/><circle cx="13" cy="23.5" r="1.6" fill="#fff"/><circle cx="18.5" cy="21.5" r="1.1" fill="#fff"/>'),
 profile:svg('<circle cx="16" cy="16" r="13.5" fill="#1cb0f6"/><circle cx="16" cy="13" r="5" fill="#fff"/><path d="M7.5 25.5a9.5 9.5 0 0 1 17 0" fill="#fff"/><circle cx="16" cy="16" r="13.5" fill="none" stroke="#1484c4" stroke-width="2"/>')
};
export function paintNav(root=document){
 for(const button of root.querySelectorAll('.br-nav [data-nav]')){
  const icon=NAV_ICONS[button.dataset.nav];if(!icon||button.querySelector('.oc-nav-icon'))continue;
  const old=button.querySelector('svg,i[data-lucide]');
  if(old)old.outerHTML=icon;else button.insertAdjacentHTML('afterbegin',icon);
 }
}
