// Inside the Android app: the back button, and calls that take the sound. The wiring to a real Android is checked in android/open-on-phone.mjs
const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
let s, b; before(async () => { s = await serve(); b = await launch() }); after(async () => { await b.close(); s.close() });
const using = async f => { const p = await open(b, s.url, { width: 740, height: 360, tb: 5 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); try { await f(q => p.evaluate(q => __e(q), q), p); assert.deepEqual(p.errors, []) } finally { await p.context().close() } };
const PLAY = "$('title').hidden=true;hintOk=true;go();0", see = "[mode,$('title').hidden,$('hud').hidden]";

test('back: on the home screen and while loading it leaves the app; a menu on top closes first', () => using(async E => {
  assert.equal(await E('goBack()'), false); await E("openSet(false);openScore();0"); assert.deepEqual(await E("[goBack(),$('scr').hidden,$('set').hidden]"), [true, true, false]);
  await E('edOpen();0'); assert.deepEqual(await E("[goBack(),!!ed,$('set').hidden]"), [true, false, false]); assert.deepEqual(await E("[goBack(),$('set').hidden,mode]"), [true, true, 'title']); assert.equal(await E('goBack()'), false);
}));
test('back: in a round it pauses, and once more goes on', () => using(async E => {
  await E(PLAY); assert.deepEqual(await E("[goBack(),mode,$('set').hidden]"), [true, 'talk', false]); await E('showHint(true);0'); assert.deepEqual(await E("[goBack(),$('hint').hidden,$('set').hidden]"), [true, true, false]); assert.deepEqual(await E("[goBack(),mode,$('set').hidden]"), [true, 'play', true]);
}));
test('back: from how to play, the story and the end screen it goes home', () => using(async E => {
  await E("$('title').hidden=true;hintOk=false;go();0"); assert.equal(await E("$('hint').hidden"), false); assert.equal(await E('goBack()'), true); assert.deepEqual(await E(see), ['title', false, true]); assert.equal(await E("$('hint').hidden"), true);
  for (const r of [0, 1, 2, 3, 4]) { await E(`cr=${r};world();story();tick(1/60);0`); assert.equal(await E('goBack()'), true); assert.deepEqual(await E(see), ['title', false, true]); assert.equal(await E("$('story').hidden"), true); await E('tick(1/60);0') }
  await E(PLAY); await E("finish('win');0"); assert.equal(await E('goBack()'), true); assert.deepEqual(await E(see), ['title', false, true]); assert.equal(await E("$('end').hidden"), true);
}));
test('back: it says goodbye to a neighbour, skips an ending, and cannot save you from being caught', () => using(async E => {
  await E(PLAY); await E('chat(npcs[0]);0'); assert.equal(await E('mode'), 'talk'); assert.deepEqual(await E("[goBack(),mode,$('talk').hidden]"), [true, 'play', true]);
  const peel = await E('G.peel'); await E("chat(npcs[1]);$('opts').firstChild.click();0"); assert.deepEqual(await E("[goBack(),mode,G.peel]"), [true, 'play', peel + 3], 'a gift is not lost');
  await E('wakas();0'); assert.equal(await E('mode'), 'wakas'); assert.deepEqual(await E('[goBack(),mode]'), [true, 'end']);
  await E(PLAY); await E('caught();0'); assert.deepEqual(await E('[goBack(),mode]'), [true, 'caught']);
}));
test('a call in a round: paused and silent, a tap does not bring the sound back, and it returns after the call', () => using(async (E, p) => {
  const is = v => p.waitForFunction(v => __e('AC.state') == v, v, { timeout: 5000 });
  await E(PLAY); await p.touchscreen.tap(300, 20); await E('audio();0'); await is('running'); await E('phoneSound(false);0'); await is('suspended'); assert.deepEqual(await E("[mode,$('set').hidden]"), ['talk', false]);
  await p.tap('#setx'); await E('audio();0'); await p.waitForTimeout(400); assert.deepEqual(await E('[mode,AC.state]'), ['play', 'suspended']);
  await E('phoneSound(true);0'); await is('running'); assert.equal(await E('mode'), 'play');
}));
test('a call in the story or an ending: it stands still until a tap, or until the sound is back', () => using(async (E, p) => {
  const go_ = "const a=G.ct;for(let i=0;i<20;i++)tick(1/60);return G.ct-a", moves = () => E(`(()=>{${go_}})()`);
  await E('cr=0;world();story();G.vw=0;0'); assert.ok(await moves() > .2); await E('phoneSound(false);0'); assert.equal(await moves(), 0); await E('phoneSound(true);0'); assert.ok(await moves() > .2);
  await E(PLAY); await E('wakas();phoneSound(false);0'); assert.equal(await moves(), 0); await E("dispatchEvent(new Event('touchend'));0"); assert.ok(await moves() > .2);
}));
test('a call before the first tap: the game opens without sound', () => using(async (E, p) => {
  await E('phoneSound(false);audio();0'); await p.waitForTimeout(300); assert.equal(await E('AC.state'), 'suspended');
}));
test('the name lets go of the keyboard: with Enter, when Settings closes, and when the keyboard is put away', async () => {
  const p = await open(b, s.url, { tb: 5, width: 915, height: 412, phone: false }), E = q => p.evaluate(q => __e(q), q), on = () => E("document.activeElement==$('nm')");
  await E("openSet();$('nm').focus();0"); assert.ok(await on()); await p.fill('#nm', 'Ana'); await p.keyboard.press('Enter'); assert.ok(!await on()); assert.equal(await E("$('nm').value"), 'Ana');
  await E("$('nm').focus();0"); await p.setViewportSize({ width: 915, height: 160 }); await p.waitForTimeout(200); assert.ok(await on(), 'typing goes on while the keyboard is out'); await p.setViewportSize({ width: 915, height: 412 }); await p.waitForTimeout(200); assert.ok(!await on());
  await E("$('nm').focus();0"); await E('shutSet();0'); await p.waitForTimeout(50); assert.ok(!await on()); assert.deepEqual(p.errors, []); await p.close();
});
