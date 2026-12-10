import test from 'node:test';
import assert from 'node:assert/strict';
import {levelFromXp,rankFor,createDailyStore,dayKey,mountGameHud} from '../src/game-hud.js';
import {coinSVG,mascot} from '../src/mascot.js';

const memory=()=>{const m=new Map();return {getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),m};};

test('levels grow with XP and never go below one', ()=>{
  assert.deepEqual(levelFromXp(0),{level:1,into:0,need:100,pct:0,rank:'Ahorrador'});
  assert.equal(levelFromXp(99).level,1);
  assert.equal(levelFromXp(100).level,2);
  assert.equal(levelFromXp(-50).level,1);
  assert.equal(levelFromXp('nope').level,1);
  let last=0;for(let xp=0;xp<=69100;xp+=500){const l=levelFromXp(xp).level;assert.ok(l>=last);last=l;}
  assert.ok(last>=40&&last<70);
  assert.equal(rankFor(5),'Aprendiz');assert.equal(rankFor(40),'Leyenda del mercado');
});

test('daily XP is per account, resets each day and keeps the chosen goal', ()=>{
  const s=memory();let now=new Date(2026,10,20,10);
  const a=createDailyStore(s,'uid-a',()=>now),b=createDailyStore(s,'uid-b',()=>now);
  assert.deepEqual(a.get(),{goal:80,xp:0,level:0});
  a.add(40);a.add(40);assert.equal(a.get().xp,80);assert.equal(b.get().xp,0);
  a.setGoal(160);assert.equal(a.get().goal,160);a.setGoal(7);assert.equal(a.get().goal,160);
  now=new Date(2026,10,21,9);assert.equal(a.get().xp,0);assert.equal(a.get().goal,160);
  assert.equal(dayKey(now),'2026-11-21');
  a.forget();assert.equal(s.getItem('ochavo:hud:uid-a'),null);
  s.setItem('ochavo:hud:uid-b','{broken');assert.equal(b.get().xp,0);
});

test('a pending daily goal notification is discarded when learning access is lost', t => {
  t.mock.timers.enable({apis: ['setTimeout']});
  const classes = new Set();
  const toast = {
    setAttribute() {},
    replaceChildren() { this.innerHTML = ''; },
    classList: {add: name => classes.add(name), remove: name => classes.delete(name)}
  };
  const hud = {addEventListener() {}};
  const nodes = {
    '.br-header': {append() {}},
    '#br-xp': {textContent: '0'},
    '#brote-preview': {append() {}}
  };
  const elements = [hud, toast];
  const document = Object.assign(new EventTarget(), {
    createElement: () => elements.shift(),
    querySelector: selector => nodes[selector] ?? null
  });
  globalThis.document = document;
  globalThis.MutationObserver = class {observe() {}};
  t.after(() => {
    delete globalThis.document;
    delete globalThis.MutationObserver;
  });

  const storage = memory();
  let uid = 'uid-a';
  let hasAccess = true;
  const controls = mountGameHud({root: document, getUser: () => ({uid}), canLearn: () => hasAccess, storage});
  const completeGoal = () => document.dispatchEvent(new CustomEvent('ochavo:xp', {detail: {amount: 80}}));

  completeGoal();
  hasAccess = false;
  controls.render();
  assert.equal(hud.hidden, true);
  hasAccess = true;
  controls.render();
  t.mock.timers.tick(900);
  assert.equal(classes.has('show'), false);
  assert.equal(createDailyStore(storage, 'uid-a').get().xp, 80);

  uid = 'uid-b';
  controls.render();
  completeGoal();
  t.mock.timers.tick(900);
  assert.equal(classes.has('show'), true);
  assert.match(toast.innerHTML, /Meta diaria cumplida/);
});

test('the mascot is decorative and keeps the layout hook', ()=>{
  for(const mood of ['happy','cheer','sad','think','wave']){assert.match(coinSVG(mood),/^<svg[\s\S]*<\/svg>$/);}
  assert.match(mascot('cheer'),/class="br-mascot oc-coin"[^>]*aria-hidden="true"/);
  assert.match(mascot('<script>'),/data-mood="happy"/);
});
