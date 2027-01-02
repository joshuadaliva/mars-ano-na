// Talks to the page inside the app (see open-on-phone.sh): plays a little, presses back, and gets a call.
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const sleep = ms => new Promise(ok => setTimeout(ok, ms));
const page = (await (await fetch('http://localhost:9222/json')).json()).find(p => p.type == 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no });
let id = 0; const wait = new Map, errors = [];
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { wait.get(d.id)(d); wait.delete(d.id) } else if (d.method == 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text) };
const send = (method, params = {}) => new Promise(ok => { wait.set(++id, ok); ws.send(JSON.stringify({ id, method, params })) });
const ask = async expression => { const r = await send('Runtime.evaluate', { expression, returnByValue: true, userGesture: true }); if (r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails)); return r.result.result.value };
const until = async (what, q, s = 120) => { for (const t = Date.now(); Date.now() - t < s * 1000; await sleep(500)) if (await ask(q)) return console.log('ok:', what); throw new Error('never happened: ' + what + ' | ' + await ask('document.body.innerText.slice(0,300)')) };
const picture = n => writeFileSync(`pictures/${n}.png`, execSync('adb exec-out screencap -p', { maxBuffer: 1e8 }));
await send('Runtime.enable');
await ask("(()=>{const A=AudioContext;window.AudioContext=function(){return window.testSound=new A()}})()");
await until('the game is loaded', "!!document.querySelector('#boot.tap')"); picture('1-loaded');
await ask("document.getElementById('bpg').click()"); await until('the home screen is open', "!document.getElementById('boot')"); await sleep(1500); picture('2-home');
await ask("document.getElementById('start').click()"); await until('the story plays', "!document.getElementById('story').hidden"); picture('3-story');
await ask("document.getElementById('skip').click()"); await until('how to play', "!document.getElementById('hint').hidden");
await until('the round has started', "!document.getElementById('hud').hidden&&document.getElementById('story').hidden&&(document.getElementById('hint').hidden||(document.getElementById('hx').click(),false))"); await sleep(1500); picture('4-round');
console.log('screen', await ask("JSON.stringify([innerWidth,innerHeight,screen.width,screen.height,Capacitor.isNativePlatform()])"));
if (!await ask("innerWidth>innerHeight&&Capacitor.isNativePlatform()")) throw new Error('not landscape, or not inside the app');
if (!await ask("document.getElementById('set').hidden")) throw new Error('the round was paused');
const adb = c => execSync('adb ' + c).toString(), back = () => adb('shell input keyevent 4'), front = () => /topResumedActivity=.*marsanona/.test(adb('shell dumpsys activity activities'));
const SET = "!document.getElementById('set').hidden", PLAYING = "document.getElementById('set').hidden&&!document.getElementById('hud').hidden&&document.getElementById('title').hidden";
const sounds = on => `window.testSound&&testSound.state=='${on ? 'running' : 'suspended'}'`;
// nobody plays, so now and then Aling Maria is faster than we are. While she catches you nothing can pause the game, so then: home, and a new round
const pausesIt = async (what, act, undo = () => {}) => { for (let n = 1; ; n++) {
  act(); let paused = false; for (const t = Date.now(); !paused && Date.now() - t < 10000; await sleep(300)) paused = await ask(SET);
  if (paused) return console.log('ok:', what);
  if (n > 3 || !await ask("/HULI KA/.test(document.body.innerText)||!document.getElementById('end').hidden")) throw new Error('never happened: ' + what + ' | ' + await ask('document.body.innerText.slice(0,300)'));
  console.log('note: she caught us first'); undo();
  // first she waits for an excuse (the game with the ball). If she believes it the round goes on, else it is over
  await until('the excuse, or the end screen', "!document.getElementById('sing').hidden||!document.getElementById('end').hidden", 60);
  if (await ask("!document.getElementById('sing').hidden")) { await ask("document.getElementById('sg').dispatchEvent(new PointerEvent('pointerdown',{cancelable:true}))"); await until('she heard it', "document.getElementById('sing').hidden", 60); await sleep(1000); if (await ask("document.getElementById('end').hidden")) continue }
  back(); await until('home', "!document.getElementById('title').hidden", 15);
  await ask("document.getElementById('start').click()"); await sleep(500); await ask("document.getElementById('story').hidden||document.getElementById('skip').click()");
  await until('the round has started', "!document.getElementById('hud').hidden&&document.getElementById('story').hidden&&(document.getElementById('hint').hidden||(document.getElementById('hx').click(),false))") } };
await pausesIt('back pauses the round', back);
// the phone's own bars (while the round is paused, so nobody gets caught): a swipe from the edge brings them out, then they must go away by themselves
const bars = () => { const d = adb('shell dumpsys window').split('\n').map(l => l.trim()), q = d.filter(l => /type=(navigation|status)Bars/.test(l)); if (!q.length) throw new Error('cannot read the state of the bars');
  return { out: [...new Set(q.filter(l => /visible=true/.test(l)).map(l => l.match(/type=(\w+)/)[1]))].join(), top: (d.find(l => l.startsWith('mCurrentFocus=')) || '').replace(/.* /, ''), more: d.filter(l => /ransientTypes|FORCE_SHOW_NAV/.test(l)).join(' ').slice(0, 200), held: d.includes('mControlTarget=PermanentControlTarget') } };
const show = b => `[${b.out || 'no bars'} | on top: ${b.top} ${b.more}${b.held ? ' HELD BY THE PHONE' : ''}]`;
const gone = async what => { let b; for (const t = Date.now(); Date.now() - t < 12000; await sleep(400)) if (!(b = bars()).out && /marsanona/.test(b.top)) return console.log('ok:', what, show(b)); if (b.held) console.log('insets: keyboard', await ask("document.activeElement.tagName+'#'+document.activeElement.id+' '+innerWidth+'x'+innerHeight+' view '+visualViewport.height"), [...new Set(adb('shell dumpsys input_method').split('\n').map(l => l.trim()).filter(l => /mInputShown|mShowRequested|mImeWindowVis|mServedView|mCurFocusedWindow=|reason=SHOW|reason=HIDE|mIsInputViewShown|mWindowVisible|inputType=/.test(l)))].slice(-14).join(' ; ').slice(0, 1100), '| ime', [...new Set(adb('shell dumpsys window').split('\n').filter(l => /type=ime .*visible=/.test(l)).map(l => l.trim()))].join(' ; ').slice(0, 300)); console.log('what the phone and the app think:\n' + [adb('shell dumpsys window'), adb('shell dumpsys activity com.marsanona.game.test')].map(d => [...new Set(d.split('\n').filter(l => /equestedVisible|InsetsSourceControl|navigationBars|ControlTarget/.test(l)).map(l => 'insets: ' + l.trim().slice(0, 260)))].join('\n')).join('\n--\n')); throw new Error(what + ': never happened ' + show(b)) };
await gone('no bars in the game');
const [W, H] = adb('shell dumpsys window displays').match(/cur=(\d+)x(\d+)/).slice(1).map(Number); let swiped = false;
// swiping twice matters: with the second swipe the phone wants to keep the bars out
const swipe = () => adb(`shell input swipe ${W * .93 | 0} 1 ${W * .93 | 0} ${H >> 1} 250`);
let stuck = 0; for (let n = 0; n < 4; n++) { const gap = [1000, 1400, 700, 1900][n % 4]; swipe(); await sleep(gap); swipe(); let b; for (const t = Date.now(); Date.now() - t < 1200; await sleep(100)) { b = bars(); swiped ||= !!b.out; stuck ||= b.out && /marsanona/.test(b.top) } console.log('swipe', n + 1, gap, show(b)); if (/Notification/.test(b.top)) adb('shell cmd statusbar collapse'); await gone('the bars go away by themselves'); await sleep(1500) }
console.log(stuck ? 'ok: also when the phone wanted to keep them out' : 'note: swipe the phone never tried to keep the bars out this time');
if (!swiped) throw new Error('the swipe did not bring the bars out, so nothing was tested');
// the name in Settings: the keyboard brings the phone's bar out. Enter, or putting the keyboard away, must take both away
const NAME = "document.activeElement.id=='nm'", tapName = async () => { await ask("document.getElementById('nm').scrollIntoView({block:'center'})"); await sleep(300); const [x, y] = await ask("(()=>{const r=document.getElementById('nm').getBoundingClientRect(),d=devicePixelRatio;return[(r.x+r.width/2)*d,(r.y+r.height/2)*d]})()"), off = W - await ask('innerWidth*devicePixelRatio'); adb(`shell input tap ${x + off | 0} ${y | 0}`); await until('the name is open for typing', NAME, 15); const t = Date.now(); while (!bars().held && Date.now() - t < 20000) await sleep(300); console.log(`swipe after the tap, keyboard after ${Date.now() - t} ms`, show(bars())); if (!bars().held) throw new Error('the keyboard did not open, so nothing was tested: ' + adb('shell dumpsys input_method').split('\n').filter(l => /mInputShown|mServedView|reason=SHOW|reason=HIDE/.test(l)).slice(-8).join(' ; ')); await sleep(1000) };
await tapName(); adb('shell input keyevent 66'); await until('Enter closes the name', '!(' + NAME + ')', 10); await gone('no bars after Enter');
await tapName(); back(); await until('back closes the name', '!(' + NAME + ')', 10); await gone('no bars after the keyboard is put away');
const panel = () => show(bars()) + ' ' + [...new Set(adb('shell dumpsys activity service com.android.systemui/.SystemUIService').split('\n').map(l => l.trim()).filter(l => /^(mExpandedFraction|mExpansionFraction|expansionFraction|mExpandedHeight|mPanelExpanded|mIsExpanded|mStatusBarWindowState|mTracking|shadeExpansion|mBarState|panelExpanded|panelVisible|notificationPanelExpanded|forceWindowCollapsed|headsUp\w*|mHeadsUp\w*)\s*[=:]/i.test(l)))].join(' ; ').slice(0, 900);
for (let n = 1; await ask(SET); n++) { if (n > 4) throw new Error('back does not go on'); console.log('swipe before back', n, panel()); back(); await sleep(2500); console.log('swipe after back', n, await ask(SET) ? 'still paused' : 'goes on', show(bars())) }
await until('back again goes on', PLAYING, 15);
// a fresh round, so Aling Maria does not catch us before the phone rings
await pausesIt('paused', back); await ask("document.querySelector('#menu [data-m=again]').click()"); await sleep(1500); await until('a fresh round', "(()=>{const h=document.getElementById('hint');if(!h.hidden){document.getElementById('hx').click();return false}return "+PLAYING+"})()", 60);
await pausesIt('a call pauses the round', () => adb('emu gsm call 5551234'), () => adb('emu gsm cancel 5551234')); await until('and makes it silent', sounds(false), 15); await sleep(1500); picture('5-call');
adb('emu gsm cancel 5551234'); await until('the sound is back after the call', sounds(true), 30); if (!await ask(SET)) throw new Error('it must stay paused');
await ask("document.querySelector('#menu [data-m=home]').click()"); await until('home', "!document.getElementById('title').hidden", 15);
// sometimes the phone itself takes the button (just after a call). Then the game never hears it, and we press again. Hearing it and staying is a fault of the game
await ask("window.backs=0;Capacitor.Plugins.App.addListener('backButton',()=>{window.backs++}).then(()=>1)");
for (let n = 1; ; n++) {
  back(); for (let i = 0; front() && i < 16; i++) await sleep(500);
  if (!front()) break;
  const seen = await ask("JSON.stringify({backs,update:!document.getElementById('upd').hidden,title:!document.getElementById('title').hidden,hidden:document.hidden})"); console.log('note: still in the app after back', n, seen, show(bars()));
  if (JSON.parse(seen).backs || n > 2) throw new Error('back did not leave the app');
}
console.log('ok: back on the home screen leaves the app'); await until('silent when left', sounds(false), 15);
// last, because on some starts of the virtual phone its notifications never close all the way: then the phone itself holds the bar out (and takes the back button)
adb('shell am start -W -n com.marsanona.game.test/com.marsanona.game.MainActivity'); await gone('no bars when coming back to the game');
adb('shell cmd statusbar expand-notifications'); { let b; for (const t = Date.now(); Date.now() - t < 15000 && !/Notification/.test((b = bars()).top);) await sleep(300); console.log('notifications', show(b)) } await sleep(1000); back(); await gone('no bars after looking at the notifications');
if (errors.length) throw new Error(errors.join('\n'));
console.log('no errors'); process.exit(0);
