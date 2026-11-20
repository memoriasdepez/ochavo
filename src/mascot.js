/* Chavo, the copper coin. Decorative SVG only: every caller keeps aria-hidden. */
const C={rim:'#b4571f',edge:'#8f4316',face:'#f39340',hi:'#ffbd7a',emb:'#d9742c',ink:'#2b1a10',cheek:'#ff6f6f',limb:'#8f4316'};

const eyes={
 open:`<g><ellipse cx="46" cy="58" rx="8" ry="10" fill="#fff"/><ellipse cx="74" cy="58" rx="8" ry="10" fill="#fff"/><circle cx="48" cy="60" r="5" fill="${C.ink}"/><circle cx="76" cy="60" r="5" fill="${C.ink}"/><circle cx="49.6" cy="57.6" r="1.8" fill="#fff"/><circle cx="77.6" cy="57.6" r="1.8" fill="#fff"/></g>`,
 joy:`<g fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"><path d="M38 60q8-10 16 0"/><path d="M66 60q8-10 16 0"/></g>`,
 sad:`<g><ellipse cx="46" cy="60" rx="7" ry="8" fill="#fff"/><ellipse cx="74" cy="60" rx="7" ry="8" fill="#fff"/><circle cx="46" cy="63" r="4.5" fill="${C.ink}"/><circle cx="74" cy="63" r="4.5" fill="${C.ink}"/><path d="M37 50l15-6M83 50l-15-6" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/></g>`,
 think:`<g><ellipse cx="46" cy="58" rx="8" ry="10" fill="#fff"/><ellipse cx="74" cy="58" rx="8" ry="10" fill="#fff"/><circle cx="50" cy="54" r="5" fill="${C.ink}"/><circle cx="78" cy="54" r="5" fill="${C.ink}"/><path d="M66 43q8-5 15-1" stroke="${C.ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`,
 wink:`<g><ellipse cx="46" cy="58" rx="8" ry="10" fill="#fff"/><circle cx="48" cy="60" r="5" fill="${C.ink}"/><circle cx="49.6" cy="57.6" r="1.8" fill="#fff"/><path d="M66 60q8-8 16 0" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/></g>`
};
const mouths={
 smile:`<path d="M50 76q10 9 20 0" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`,
 open:`<path d="M47 73h26q-2 15-13 15T47 73Z" fill="${C.ink}"/><path d="M53 83q7-5 14 0q-3 5-7 5t-7-5Z" fill="#ff7b7b"/>`,
 frown:`<path d="M51 84q9-8 18 0" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`,
 flat:`<path d="M53 80h12" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`
};
const arms={
 down:`<path d="M15 72q-8 6-5 15M105 72q8 6 5 15" fill="none" stroke="${C.limb}" stroke-width="7" stroke-linecap="round"/>`,
 up:`<path d="M17 58q-12-8-10-24M103 58q12-8 10-24" fill="none" stroke="${C.limb}" stroke-width="7" stroke-linecap="round"/><circle cx="7" cy="31" r="6" fill="${C.limb}"/><circle cx="113" cy="31" r="6" fill="${C.limb}"/>`,
 wave:`<path d="M15 72q-8 6-5 15" fill="none" stroke="${C.limb}" stroke-width="7" stroke-linecap="round"/><path d="M103 58q12-8 12-26" fill="none" stroke="${C.limb}" stroke-width="7" stroke-linecap="round"/><circle cx="115" cy="29" r="6" fill="${C.limb}"/>`,
 chin:`<path d="M15 72q-8 6-5 15" fill="none" stroke="${C.limb}" stroke-width="7" stroke-linecap="round"/><path d="M104 74q4 16-16 18" fill="none" stroke="${C.limb}" stroke-width="7" stroke-linecap="round"/><circle cx="86" cy="92" r="6" fill="${C.limb}"/>`
};
const moods={
 happy:{e:'open',m:'smile',a:'down'},
 cheer:{e:'joy',m:'open',a:'up',fx:true},
 sad:{e:'sad',m:'frown',a:'down',drop:true},
 think:{e:'think',m:'flat',a:'chin'},
 wave:{e:'wink',m:'smile',a:'wave'}
};

export function coinSVG(mood='happy'){
 const m=moods[mood]||moods.happy;
 return `<svg class="oc-coin-svg" viewBox="0 0 120 130" xmlns="http://www.w3.org/2000/svg" focusable="false">`
 +`<ellipse class="oc-coin-shadow" cx="60" cy="124" rx="30" ry="5" fill="#000" opacity=".12"/>`
 +`<g class="oc-coin-feet" fill="${C.limb}"><rect x="38" y="104" width="14" height="16" rx="7"/><rect x="68" y="104" width="14" height="16" rx="7"/><ellipse cx="43" cy="119" rx="10" ry="5"/><ellipse cx="77" cy="119" rx="10" ry="5"/></g>`
 +(m.a==='chin'?'':`<g class="oc-coin-arms">${arms[m.a]}</g>`)
 +`<g class="oc-coin-body"><circle cx="60" cy="64" r="48" fill="${C.edge}"/><circle cx="60" cy="60" r="48" fill="${C.rim}"/>`
 +`<circle cx="60" cy="60" r="48" fill="none" stroke="${C.edge}" stroke-width="3" stroke-dasharray="2 5" opacity=".7"/>`
 +`<circle cx="60" cy="60" r="39" fill="${C.face}"/>`
 +`<path d="M28 44a36 36 0 0 1 30-22" fill="none" stroke="${C.hi}" stroke-width="6" stroke-linecap="round"/>`
 +`<circle cx="60" cy="60" r="39" fill="none" stroke="${C.emb}" stroke-width="2.5"/>`
 +`<ellipse cx="36" cy="72" rx="6" ry="4" fill="${C.cheek}" opacity=".55"/><ellipse cx="84" cy="72" rx="6" ry="4" fill="${C.cheek}" opacity=".55"/>`
 +eyes[m.e]+mouths[m.m]+`</g>`
 +(m.a==='chin'?`<g class="oc-coin-arms">${arms.chin}</g>`:'')
 +(m.drop?`<path d="M96 34q6 9 0 13q-6-4 0-13Z" fill="#58c4f5"/>`:'')
 +(m.fx?`<g class="oc-coin-fx" fill="#ffc800"><path d="M10 8l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/><path d="M108 4l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/><circle cx="100" cy="100" r="3"/><circle cx="18" cy="104" r="2.5"/></g>`:'')
 +`</svg>`;
}

/** Same outer class as the former sprout so existing layout hooks keep working. */
export function mascot(mood='happy'){return `<div class="br-mascot oc-coin" data-mood="${moods[mood]?mood:'happy'}" aria-hidden="true">${coinSVG(mood)}</div>`;}

/** Small flat coin used as the brand mark and currency glyph. */
export const COIN_MARK=`<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="22" r="17" fill="${C.edge}"/><circle cx="20" cy="20" r="17" fill="${C.rim}"/><circle cx="20" cy="20" r="12.5" fill="${C.face}"/><path d="M10.5 15a11 11 0 0 1 8-6.5" stroke="${C.hi}" stroke-width="3" fill="none" stroke-linecap="round"/><text x="20" y="26" text-anchor="middle" font-family="'Baloo 2 Variable',sans-serif" font-weight="800" font-size="17" fill="${C.edge}">8</text></svg>`;
