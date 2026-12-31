const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
// Round 5: the dance party in your own yard, from the afternoon set-up to the brownout at midnight
let s, b, p; const ui = { width: 740, height: 360 };
const still = async p => { await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(200); return p };
before(async () => { s = await serve(); b = await launch(); p = await still(await open(b, s.url, { ...ui, tb: 5 })) });
after(async () => { assert.deepEqual(p.errors, []); await b.close(); s.close() });
// a round already past the intro, nothing else going on
const START = (r = 4, l = 1) => `cr=${r};setLv(${l});world();reset();$('title').hidden=true;$('hud').hidden=false;mode='play';hidden=null;G.intro=false;A.first=false;A.list=[[0,-15]];A.wait=0;A.say=99;G.sn=1e9;G.fire=1e9;G.amp=1e9;G.pl=[];G.dk=0;G.zh=1;G.kd=1e9;inp.breath=false;inp.mz=inp.mx=0;
const step=(n=1)=>{for(let i=0;i<n;i++)tick(1/60)},free=(x,z)=>!blocked[cj(z)*GX+ci(x)],away=()=>{A.st='roam';A.x=17;A.z=-12.5;A.list=[[17,-12.5]];A.wait=1e9;A.path=[];A.see=0;A.vis=false},enter=h=>{hidden=h;P.x=h.x;P.z=h.z;P.y0=P.yaw=Math.atan2(-(h.ox-h.x),-(h.oz-h.z));P.breath=1;P.danger=0;G.heat=0;uiHide()},
BED=hides.filter(h=>h.t=='sayaw'),lie=(i=0)=>{if(BED.some(h=>h.off))night();enter(BED[i]);A.saw=false;A.see=0;A.st='roam';{const h=BED[i],d=[[1.9,0],[-1.9,0],[0,1.9],[0,-1.9]].map(([a,b])=>[h.ox+a,h.oz+b]).find(q=>free(...q)&&sees(q[0],q[1],h.ox,h.oz));[A.x,A.z]=d||[h.ox,h.oz]}A.path=[];A.list=[];A.wait=0;G.bd=0},toBed=()=>{for(let i=0;i<600&&!(G.bc&&G.bc.ph)&&mode=='play';i++){G.heat=0;tick(1/60)}return!!(G.bc&&G.bc.ph)},
rise=()=>{ubos();for(let i=0;i<60*LUB+5;i++){G.heat=0;tick(1/60)}},night=(t=60,dj=3)=>{G.t=t;G.dj=dj;G.ms=1e9;const p=[P.x,P.z];P.x=17;P.z=19;away();for(let i=0;i<420&&!CC.GR.every(q=>q.on);i++){away();CC.move(.05,i/20)}away();P.x=p[0];P.z=p[1];G.t=t},subs=[],say_=()=>$('sub').textContent;`;
const run = (code, r, l) => p.evaluate(q => __e(q), `(()=>{${START(r, l)}${code}})()`);

/* the place */
const ON = `const S0=[ci(P.x),cj(P.z)],seen=new Set([S0+'']),q=[S0];while(q.length){const[i,j]=q.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=i+a,v=j+b,k=u+','+v;if(u<0||v<0||u>=GX||v>=GZ||blocked[v*GX+u]||seen.has(k))continue;seen.add(k);q.push([u,v])}}const on=(x,z)=>seen.has(ci(x)+','+cj(z));`;
test('place: round 5 is the party, every other round keeps its own place, and nothing is left behind', async () => {
  const o = await run(`const out=[];for(const k of[4,0,4,1,4,2,4,3,4,0]){cr=k;world();reset();out.push([k,town.visible,DK[1].visible,DK[2].visible,DK[3].visible,DK[4].visible,solids.length,hides.filter(hon).length,houses.length,blocked.reduce((a,b)=>a+b,0),tarp.filter(g=>g.visible).length,CC.lines.filter(q=>q.on).length,hides.filter(h=>h.wn).length]);if(k==4){mode='play';ubos();G.lb=.01;ubosTick(.02);night()}}return out`);
  const f = {}; for (const q of o) { const k = q[0]; assert.deepEqual(q.slice(1, 6), [0, 1, 2, 3, 4].map(i => i == k), 'round ' + (k + 1)); assert.equal(q[10], k ? 0 : 1); assert.equal(q[11], 0); assert.equal(q[12], 0); if (f[k]) { assert.deepEqual(q, f[k]) } f[k] = q }
});
test('place: 39 hiding spots by day and 55 at night, all reachable, nothing overlaps, nowhere to get stuck', async t => {
  for (const [when, code, n] of [['afternoon', '', 39], ['night', 'night();P.x=0;P.z=17;', 55]]) {
    const o = await run(`${code}nav();${ON}const bad=[];for(const h of hides.filter(hon)){const w=path(P.x,P.z,h.ox,h.oz).at(-1);if(!on(h.ox,h.oz)&&(!w||hyp(w[0]-h.ox,w[1]-h.oz)>.6))bad.push([h.n,h.ox,h.oz])}for(const[n,l]of[['point',POINTS],['item',COIN],['Marites',CC.walk],['intro',CC.start.l],['next',CC.start.n],['house door',CC.rooms[0].outs],['Mars',[[0,-16]]]])for(const o of l)if(!on(o[0],o[1]))bad.push([n,o[0],o[1]]);
     let pocket=0;for(let i=0;i<GX*GZ;i++)if(!blocked[i]&&!seen.has(i%GX+','+(i/GX|0)))pocket++;const over=[];solids.forEach((a,i)=>solids.slice(0,i).forEach(b=>{const k=[a.k,b.k];if(k.some(k=>['rail','stage'].includes(k))||a.k==b.k)return;const x=Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0),z=Math.min(a.z1,b.z1)-Math.max(a.z0,b.z0);if(x>.03&&z>.03)over.push([...k,a.x0,a.z0])}));
     const C=[...seen].map(k=>{const[i,j]=k.split(',').map(Number);return[px(i),pz(j)]}).filter((_,i)=>i%5==0),near_=C.map(c=>Math.min(...hides.filter(hon).map(h=>hyp(h.ox-c[0],h.oz-c[1]))));return{hides:hides.filter(hon).length,kinds:new Set(hides.map(h=>h.t+h.n)).size,low:CC.low.length,bad,over,pocket,near:near_.reduce((a,b)=>a+b)/near_.length,worst:Math.max(...near_)}`);
    t.diagnostic(when + ' ' + JSON.stringify(o)); assert.deepEqual(o.bad, []); assert.deepEqual(o.over, []); assert.equal(o.pocket, 0); assert.equal(o.hides, n); assert.equal(o.low, 8); assert.ok(o.kinds >= 12); assert.ok(o.near < (n == 39 ? 4 : 3.3)); assert.ok(o.worst < (n == 39 ? 13 : 10));
  }
});
test('your house: two ways out, and the other one still works when one is blocked', async () => {
  const o = await run(`const r=CC.rooms[0],out=[];for(const e of r.outs){const d=e[2],s={x0:d.x-.9,x1:d.x+.9,z0:d.z-.9,z1:d.z+.9,see:true};solids.push(s);nav();out.push(...r.outs.filter(q=>q!=e).map(q=>{const w=path(0,-16.6,q[0],q[1]).at(-1);return!!w&&hyp(w[0]-q[0],w[1]-q[1])<.8}));solids.pop()}nav();return out`); assert.deepEqual(o, [true, true]);
});

/* start */
test('start: tap Round 5, watch her arrive, and play, on a phone', async () => {
  const q = await open(b, s.url, { ...ui, tb: 5 }); const mode = m => q.waitForFunction(m => __e('mode') == m, m, { timeout: 20000 });
  await q.locator('#rds button').nth(0).tap(); await q.locator('#rds button').nth(4).tap(); assert.equal(await q.evaluate(() => __e('DK[4].visible&&!town.visible')), true); await q.locator('#rds button').nth(4).tap();
  await mode('story'); assert.match(await q.locator('#sy').textContent(), /Sa bakuran mo ang sayawan/); await q.waitForTimeout(500); await q.locator('#story').tap({ position: { x: 60, y: 40 } }); await mode('cut'); await q.waitForFunction(() => __e('mode') != 'cut', null, { timeout: 20000 });
  assert.match(await q.locator('#hint').textContent(), /Round 5.*sumasayaw.*Sumayaw!.*tugtog/); await q.waitForFunction(() => !document.getElementById('hx').disabled); await q.locator('#hx').tap(); await mode('play');
  const o = await q.evaluate(() => __e("({gate:P.z>14&&Math.abs(P.x)<3,free:!blocked[cj(P.z)*GX+ci(P.x)],goal:$('goal').textContent,lamp:$('lamp').offsetWidth>0&&/pamaypay/.test($('lamp').getAttribute('aria-label'))})"));
  assert.equal(o.gate, true); assert.equal(o.free, true); assert.match(o.goal, /Paparating/); assert.equal(o.lamp, true); assert.deepEqual(q.errors, []); await q.context().close();
});
test('start: she arrives without crossing anything, in full view, and there is time to hide', async () => {
  const o = await run(`const bad=[];reset();mode='cut';G.ct=0;const ms=[],rc=new T.Raycaster(),r=[];DK[4].updateMatrixWorld(true);DK[4].traverse(m=>{if(m.isMesh&&m.visible)ms.push(m)});for(let i=0;i<160&&mode=='cut';i++){tick(1/60);const x=A.x,z=A.z;if(solids.some(s=>x>s.x0-.2&&x<s.x1+.2&&z>s.z0-.2&&z<s.z1+.2))bad.push([x,z]);if(i<105)continue;cam.updateMatrixWorld();const v=new T.Vector3(A.x,1.5,A.z).sub(cam.position),l=v.length();rc.set(cam.position,v.normalize());rc.far=l-.4;r.push(rc.intersectObjects(ms,false).length)}
   const out=[];for(const i of hides.map((h,i)=>[hyp(h.ox-CC.start.p[0],h.oz-CC.start.p[1]),i]).sort((a,b)=>a[0]-b[0]).slice(0,4)){for(const l of[0,1,2]){setLv(l);reset();mode='play';G.sn=1e9;G.pl=[];const h=hides[i[1]];let t=0;const D={x:P.x,z:P.z,yaw:0,path:[],re:0};while(t<14&&mode=='play'){if(!hidden){walkTo(D,h.ox,h.oz,5,1/30);P.x=D.x;P.z=D.z;if(hyp(D.x-h.ox,D.z-h.oz)<.8&&t>.5)enter(h)}inp.breath=!!hidden&&nd()<3.6;tick(1/30);t+=1/30}out.push([l,h.n,mode,A.st=='chase'])}}inp.breath=false;setLv(1);return{bad,view:[r.length>20,Math.max(...r)],out}`);
  assert.deepEqual(o.bad, []); assert.deepEqual(o.view, [true, 0]); for (const q of o.out) assert.deepEqual(q.slice(2), ['play', false], JSON.stringify(o.out));
});
test('opening: built ahead of time, but not for someone who has not reached round 5', async () => {
  const one = async tb => { const q = await still(await open(b, s.url, { ...ui, tb })); const r = await q.evaluate(() => __e("(()=>{mode='title';for(let i=0;i<2000;i++)tick(1/60);return!!CC})()")); assert.deepEqual(q.errors, []); await q.context().close(); return r };
  assert.deepEqual(await Promise.all([one(3), one(4)]), [false, true]);
});

/* the evening */
test('evening: people work by day, the lights go on, and by 44 seconds everybody is dancing to the music', async () => {
  const o = await run(`const out={};P.x=17;P.z=19;for(let i=0;i<20*58;i++){away();G.heat=0;tick(1/20);const k=Math.round(G.t*20)/20;if([12,35,56].includes(k))out[k]={on:CC.lines.filter(q=>q.on).length,all:CC.lines.length,kit:PPon(),loud:!!CC.loud,bulbs:CC_b(),sun:+N.sun.toFixed(2),n:+CC.n.toFixed(2)}}return out`.replace(/PPon\(\)/, 'CC.PP.filter(m=>m.on).length').replace(/CC_b\(\)/, 'SKY.stars.visible'));
  assert.equal(o[12].on, 0); assert.equal(o[12].loud, false); assert.equal(o[12].n, 0); assert.ok(o[35].kit > o[12].kit); assert.ok(o[35].n > 0 && o[35].n < 1); assert.equal(o[56].on, o[56].all); assert.equal(o[56].loud, true); assert.equal(o[56].n, 1); assert.equal(o[56].bulbs, true); assert.ok(o[56].kit > 60);
});
test('evening: the DJ says his three lines in order, once', async () => {
  const o = await run(`const L=[];const f=say;P.x=17;P.z=19;let last='';for(let i=0;i<20*56;i++){away();G.heat=0;tick(1/20);const t=say_();if(t!=last){last=t;if(/^DJ/.test(t))L.push(t)}}return L`); assert.deepEqual(o, ['DJ: Mic test… mic test… one, two!', 'DJ: Sindihan na ang mga ilaw!', 'DJ: Mga kabarangay, SAYAWAN NA!']);
});
test('evening: nobody arrives on top of you, of her, or of a dropped item', async () => {
  const o = await run(`const bad=[];for(const q of CC.lines){reset();mode='play';G.intro=false;A.first=false;G.pl=[];G.sn=G.amp=1e9;G.dj=3;G.ms=1e9;G.t=60;P.x=q.x;P.z=q.z;const p=G.peel;G.peel=3;dropPeel();for(let i=0;i<120;i++){away();P.x=q.x;P.z=q.z;CC.move(.05,i/20)}if(q.on)bad.push('on you '+[q.x,q.z]);P.x=17;P.z=19;for(let i=0;i<200;i++){away();CC.move(.05,i/20)}if(!q.on)bad.push('never '+[q.x,q.z]);for(const l of[items,G.peels])for(const i of l)if(blocked[cj(i.z)*GX+ci(i.x)])bad.push('item '+[i.x,i.z])}return bad`); assert.deepEqual(o, []);
});
test('evening: nobody walks through a dancer, and dancers still walking in step aside', async () => {
  const o = await run(`night();const bad=[];for(const q of CC.lines){P.x=q.x+2.2;P.z=q.z;P.yaw=PI/2;push3();for(let i=0;i<60;i++){away();inp.mz=-1;inp.mx=0;tick(1/60);if(Math.abs(P.x-q.x)<q.w/2&&Math.abs(P.z-q.z)<q.d/2)bad.push([q.x,q.z])}}inp.mz=0;return bad.length`); assert.equal(o, 0);
});
test('music: at night she cannot hear you run, but in the pause she can, and then the song returns', async () => {
  const o = await run(`night();P.x=0;P.z=8.6;const hear=()=>{A.st='roam';A.stun=0;A.x=6.7;A.z=8.6;A.list=[[6.7,8.6]];A.wait=1e9;A.vis=false;return noise(P.x,P.z,12)};step(3);const loud=[!!CC.loud,!!hear()];away();G.ms=0;step(2);const quiet=[!!CC.loud,!!hear(),$('banner').textContent];away();G.ms=0;step(2);const back=[!!CC.loud,!!hear()];return{loud,quiet,back}`);
  assert.deepEqual(o.loud, [true, false]); assert.deepEqual(o.quiet.slice(0, 2), [false, true]); assert.match(o.quiet[2], /HUMINTO ANG TUGTOG/); assert.deepEqual(o.back, [true, false]);
});
test('music: the pauses keep coming, last about 6 seconds, and never come in the last SAGAD part', async () => {
  const o = await run(`night(60);G.ms=2;G.pl=[E5];const L=[];let was=true,t0=0;for(let i=0;i<20*110;i++){away();G.heat=0;hidden=null;P.x=17;P.z=19;tick(1/20);if(CC.loud!=was){if(!CC.loud)t0=G.t;else L.push([t0,G.t-t0]);was=CC.loud}}return{L,sag:G.sagad,loud:CC.loud}`);
  assert.ok(o.L.length >= 2, JSON.stringify(o)); for (const q of o.L) { assert.ok(q[0] < 150); assert.ok(q[1] > 4 && q[1] < 7, JSON.stringify(q)) } assert.equal(!!o.sag, true); assert.equal(o.loud, true);
});
test('spotlight: standing in it gives you away once, passing through or hiding does not', async () => {
  const o = await run(`night();const go=(n,hide,f)=>{away();A.st='roam';hidden=null;$('banner').textContent='';G.spl=.01;G.spc=0;G.spd=0;let r=0;for(let i=0;i<n;i++){A.stun=0;partyTick(1/60);if(hide)hidden=hides[0];P.x=G.spx+(f?6:0);P.z=G.spz;if(A.st=='look'){r=1;break}}hidden=null;return r};const a=go(60),b=go(12),c=go(90,1),d=go(90,0,1);G.spc=12;return{a,b,c,d,}`); assert.deepEqual(o, { a: 1, b: 0, c: 0, d: 0 });
});
test('fan: folded in the hand, opens when lifted, hides your face like the plastic bag, and hands stay the same', async () => {
  const o = await run(`night();P.x=0;P.z=8.6;step(5);const w=()=>{let a=0;vm.traverse(m=>{const g=m.geometry;if(m.visible&&g&&g.attributes.color&&g.attributes.position.count==384){g.computeBoundingBox();a=g.boundingBox.max.x-g.boundingBox.min.x}});return+a.toFixed(3)};const f=w();bagUp(true);step(40);const up=[w(),!!P.bag];bagUp(false);step(40);return{f,up,d:[w(),!!P.bag]}`);
  assert.ok(o.f < .06, 'folded ' + o.f); assert.ok(o.up[0] > .35, 'open ' + o.up[0]); assert.equal(o.up[1], true); assert.deepEqual(o.d, [o.f, false]);
});

/* dancing */
test('dancing: the button says Sumayaw, and the breath button becomes Sumayaw!', async () => {
  const o = await run(`night();const h=BED[0];P.x=h.ox;P.z=h.oz;P.yaw=Math.atan2(-(h.x-P.x),-(h.z-P.z));target=findTarget();const n=target&&target.o==h&&short(target),old=$('breath').innerHTML;act();const z=$('breath').innerHTML,lab_=$('breath').getAttribute('aria-label'),cls=$('hide').className;leave(h.ox,h.oz);uiHide();return{n,h:!!hidden,z:z!=old,lab_,cls,back:$('breath').innerHTML==old,back2:$('breath').getAttribute('aria-label')}`);
  assert.equal(o.n, 'Sumayaw'); assert.equal(o.z, true); assert.match(o.lab_, /Sumayaw/); assert.match(o.cls, /sayaw/); assert.equal(o.back, true); assert.match(o.back2, /hininga/); assert.equal(o.h, false);
});
test('dancing: she comes to look at every dancing group, and dancing while she looks makes her leave', async () => {
  const o = await run(`const out=[];for(let i=0;i<BED.length;i++){lie(i);const c=toBed();let d=0,n=0;while(G.bc&&n++<600&&mode=='play'){inp.breath=true;G.heat=0;tick(1/60);d=Math.max(d,P.danger)}inp.breath=false;const say=$('sub').textContent;step(150);out.push([c,mode,d<.6,!!hidden,G.bd>8,nd()>2.5]);hidden=null;uiHide()}return out`);
  assert.equal(o.length, 16); for (const q of o) assert.deepEqual(q, [true, 'play', true, true, true, true]);
});
test('dancing: staying silent, or stopping too soon, means she grabs you', async () => {
  for (const [name, code] of [['silent', 'inp.breath=false'], ['one short move', 'inp.breath=n<12']]) assert.equal(await run(`lie();if(!toBed())return'never came';let n=0;while(G.bc&&n++<600&&mode=='play'){${code};G.heat=0;tick(1/60)}return mode`, 4, 2), 'caught', name);
});
test('dancing: starting to dance half a second late is still in time, on every level', async () => {
  for (const l of [0, 1, 2]) assert.equal(await run(`lie();toBed();let n=0;while(G.bc&&n++<600&&mode=='play'){inp.breath=n>30;G.heat=0;tick(1/60)}return mode`, 4, l), 'play', 'level ' + l);
});
test('dancing: dancing uses breath, and a whole check fits in one full breath', async () => {
  const o = await run(`lie();toBed();P.breath=1;let n=0;while(G.bc&&n++<600&&mode=='play'){inp.breath=true;G.heat=0;tick(1/60)}return[mode,P.breath]`); assert.equal(o[0], 'play'); assert.ok(o[1] > .05 && o[1] < .8, 'breath left ' + o[1]);
});
test('dancing: running out of breath while she looks gives you away', async () => {
  assert.equal(await run(`lie();toBed();P.breath=.05;inp.breath=true;let n=0;while(G.bc&&n++<600&&mode=='play'){G.heat=0;tick(1/60)}return[mode,inp.breath]+''`, 4, 2), 'caught,false');
});
test('dancing: her just walking past is not dangerous, and she does not come back right away', async () => {
  const o = await run(`lie();G.bd=30;A.wait=1e9;let d=0;for(let i=0;i<300;i++){G.heat=0;tick(1/60);d=Math.max(d,P.danger)}return[d,!!G.bc,mode]`); assert.deepEqual(o, [0, false, 'play']);
});
test('dancing: if she saw you join, dancing does not help', async () => {
  const o = await run(`night();const h=BED[2];P.x=h.ox;P.z=h.oz;P.yaw=Math.atan2(-(h.x-P.x),-(h.z-P.z));{const d=[[2.4,0],[-2.4,0],[0,2.4],[0,-2.4]].map(([a,b])=>[P.x+a,P.z+b]).find(q=>free(...q)&&sees(q[0],q[1],P.x,P.z));[A.x,A.z]=d}A.st='chase';A.lost=0;A.vis=true;A.lx=P.x;A.lz=P.z;A.stun=0;target=findTarget();act();const saw=A.saw;let n=0;while(mode=='play'&&n++<900){inp.breath=true;tick(1/60)}return[!!saw,mode]`); assert.deepEqual(o, [true, 'caught']);
});
test('dancing: a noise elsewhere ends the check, and the breath button works as before in other spots', async () => {
  const o = await run(`lie();toBed();A.st='look';A.list=[[9.4,0]];A.path=[];A.re=0;A.wait=0;step(2);const off=!G.bc;away();const h=hides.find(h=>h.t!='sayaw'&&!h.low);enter(h);A.x=h.ox;A.z=h.oz;A.wait=1e9;A.st='roam';for(let i=0;i<30;i++){G.heat=0;tick(1/60)}return{off,d:P.danger>0,z:$('breath').getAttribute('aria-label')}`); assert.equal(o.off, true); assert.equal(o.d, true); assert.match(o.z, /hininga/);
});
test('dancing: she never peeks (silip) at someone dancing, but still does elsewhere', async () => {
  const o = await run(`const peek=h=>{let n=0;for(let i=0;i<60;i++){enter(h);A.x=9;A.z=0;A.su=null;A.st='roam';A.stun=0;A.vis=false;G.bc=null;G.bd=9;G.sl=null;G.sn=0;supr(1/60);if(A.su&&A.su.k=='silip')n++;A.su=null}return n};return[peek(BED[0]),peek(CC.low[0])>0]`); assert.deepEqual(o, [0, true]);
});

/* the food runs out */
test('last minute: the food runs out once in every schedule, last before SAGAD MODE, and only here', async () => {
  const o = await run(`const out=[];for(const k of[0,1,2,3,4]){cr=k;let ok=0;for(let i=0;i<60;i++){const l=plan().filter(e=>e[2]!=null),w=l.filter(e=>e[2]==ubos);if(k<4?!w.length:w.length==1&&w[0][0]>=108&&w[0][0]<150&&l.filter(e=>e[0]<150).every(e=>e[0]<=w[0][0]))ok++}out.push(ok)}cr=4;return out`); assert.deepEqual(o, [60, 60, 60, 60, 60]);
});
test('events: spotlight, DJ page, fireworks and brownout wait for the night, and all of them can come', async () => {
  const o = await run(`const n={},bad=[];for(let i=0;i<250;i++)for(const e of plan()){const k=[['spot',spotl],['dj',tawag],['kwitis',kwit],['patay',patay]].find(q=>q[1]==e[2]);if(k){n[k[0]]=(n[k[0]]||0)+1;if(e[0]<50)bad.push([k[0],e[0]])}}return{n,bad}`); assert.deepEqual(o.bad, []); for (const k of ['spot', 'dj', 'kwitis', 'patay']) assert.ok(o.n[k] > 0, k);
});
test('events: the DJ calls your name and she comes, even with the music on', async () => {
  const o = await run(`night();P.x=0;P.z=8.6;step(3);tawag();return[A.st,say_(),hyp(A.list[0][0]-P.x,A.list[0][1]-P.z)<5]`); assert.equal(o[0], 'look'); assert.match(o[1], /Paging Mars/); assert.equal(o[2], true);
});
test('events: fireworks light the sky for a while and then it is over', async () => {
  const o = await run(`night();P.x=17;P.z=19;kwit();const a=N.kid;let mx=0;for(let i=0;i<20*30;i++){away();G.heat=0;tick(1/20);mx=Math.max(mx,flash)}return[a,mx>0,N.kid]`); assert.deepEqual(o, [1, true, 0]);
});
test('food runs out: a warning first with red dots, then the 8 table spots are cleared', async () => {
  const o = await run(`night();P.x=0;P.z=8.6;ubos();const a=[CC.low.filter(h=>h.wn).length,hides.filter(hon).length];step(60*LUB-20);const mid=hides.filter(hon).length;step(40);const ban=$('banner').textContent;step(120);return{a,mid,ban,b:[CC.low.filter(h=>h.wn).length,hides.filter(hon).length,CC.low.some(h=>h.cv.visible)],mode}`);
  assert.deepEqual(o.a, [8, 55]); assert.equal(o.mid, 55); assert.equal(o.ban, 'NILIGPIT NA ANG MGA MESA!'); assert.deepEqual(o.b, [0, 47, false]); assert.equal(o.mode, 'play');
});
test('food runs out: hiding in any cleared spot, you are put outside on clear floor and can still play', async () => {
  const o = await run(`const out=[];for(let i=0;i<8;i++){reset();mode='play';G.intro=false;A.first=false;G.pl=[];G.sn=G.amp=1e9;away();const h=CC.low[i];items.length=0;enter(h);ubos();for(let k=0;k<60*LUB+6;k++){away();G.heat=0;tick(1/60)}out.push([!!hidden,free(P.x,P.z),hyp(P.x-h.ox,P.z-h.oz)<1.2,mode,$('banner').textContent,$('hide').style.opacity])}return out`);
  for (const q of o) assert.deepEqual(q, [false, true, true, 'play', 'Niligpit ang taguan mo!', '0']);
});
test('food runs out: the button never offers a cleared spot, and dancing still works', async () => {
  const o = await run(`night();rise();away();let bad=0,n=0;for(const h of CC.low)for(let a=0;a<8;a++){P.x=h.ox;P.z=h.oz;P.yaw=a*PI/4;const t=findTarget();n++;if(t&&t.t=='hide'&&t.o.low)bad++}lie(1);const c=toBed();let k=0;while(G.bc&&k++<600&&mode=='play'){inp.breath=true;G.heat=0;tick(1/60)}return{n,bad,c,mode}`); assert.deepEqual(o, { n: 64, bad: 0, c: true, mode: 'play' });
});
test('food runs out: the spots left are still close to everywhere, and a new game starts in the afternoon again', async () => {
  const o = await run(`night();rise();const C=[];for(let i=0;i<GX*GZ;i+=7)if(!blocked[i])C.push([px(i%GX),pz(i/GX|0)]);const n=C.map(c=>Math.min(...hides.filter(hon).map(h=>hyp(h.ox-c[0],h.oz-c[1]))));reset();mode='play';step(2);return{av:n.reduce((a,b)=>a+b)/n.length,mx:Math.max(...n),h:hides.filter(hon).length,n:CC.n,on:CC.lines.some(q=>q.on),loud:!!CC.loud}`);
  assert.ok(o.av < 4 && o.mx < 11, JSON.stringify(o)); assert.deepEqual([o.h, o.n, o.on, o.loud], [39, 0, false, false]);
});
test('items: thrown and dropped ones stay in the yard and lie on the ground', async () => {
  const o = await run(`night();const bad=[];for(let i=0;i<100;i++){const q=pick(POINTS);P.x=q[0];P.z=q[1];P.yaw=R()*6.28;P.pitch=.9;G.shot=null;G.toot=null;fling(i%2?'candy':'throws');for(let k=0;k<200&&G.shot;k++){mode='play';G.done=false;tick(1/60);if(G.shot&&(Math.abs(G.shot.x)>BX||Math.abs(G.shot.z)>BZ))bad.push([G.shot.x,G.shot.z])}away();mode='play';G.done=false}const drop=(x,z)=>{G.peel=3;P.x=x;P.z=z;P.yaw=0;hidden=null;dropPeel();return+G.peels.at(-1).m.position.y.toFixed(2)};const y=[drop(0,8.6),drop(11.4,-3.6)];for(let i=0;i<30;i++){reset();for(const q of items)if(!free(q.x,q.z))bad.push([q.k,q.x,q.z])}mode='play';return{bad,y}`);
  assert.deepEqual(o.bad, []); assert.ok(o.y.every(y => y > 0 && y < .2), String(o.y));
});

/* lights and people */
test('brownout: the lights and the music stop together, she hears you again, and both come back', async () => {
  const o = await run(`night();const txt=[...Array(60)].map(()=>plan().find(e=>e[2]==patay)).filter(Boolean)[0][3];step(20);const a=[!!CC.loud,CC.mu>.5];patay();step(40);const b=[G.bo>0,!!CC.loud,CC.mu<.2,CC.bulbs&&G.fireOn];G.bo=0;step(40);return{txt,a,b,c:[!!CC.loud,CC.mu>.5]}`); assert.equal(o.txt, 'PATAY ILAW! Pati ang tugtog!'); assert.deepEqual(o.a, [true, true]); assert.deepEqual(o.b, [true, false, true, 0]); assert.deepEqual(o.c, [true, true]);
});
test('gate: the strange figure stands at the gate, but never when you are right there', async () => {
  const o = await run(`const see=(x,z)=>{reset();mode='play';G.intro=false;A.first=false;G.pl=[];G.sn=1e9;G.dj=3;G.ms=1e9;away();G.t=90;P.x=x;P.z=z;let n=0;for(let i=0;i<40;i++){G.kb=0;tick(1/60);if(G.bb)n++}return n};return[see(0,8.6)>0,see(1.2,17)]`); assert.deepEqual(o, [true, 0]);
});
test('Marites walks her whole round of the yard without entering anything, and still tells on you', async () => {
  const o = await run(`mar();night();enter(hides[0]);const m=npcs[4],seen=new Set();let bad=0,mv=0;for(let i=0;i<60*150;i++){G.heat=0;away();const x=m.x,z=m.z;m.wt=Math.min(m.wt,.2);marites(1/60);mv=Math.max(mv,hyp(m.x-x,m.z-z));CC.walk.forEach((w,k)=>{if(hyp(m.x-w[0],m.z-w[1])<.8)seen.add(k)});if(solids.some(s=>firm(s)&&m.x>s.x0&&m.x<s.x1&&m.z>s.z0&&m.z<s.z1))bad++}hidden=null;uiHide();m.x=0;m.z=9;m.path=[];m.g.rotation.y=PI/2;m.ry=PI/2;m.wt=9;G.mar=-1;P.x=2.2;P.z=9;marites(1/60);return{seen:seen.size,all:CC.walk.length,bad,mv,tell:[$('banner').textContent,A.st,m.point>0]}`);
  assert.equal(o.seen, o.all); assert.equal(o.bad, 0); assert.ok(o.mv < .06); assert.deepEqual(o.tell, ['SUMBONG!', 'look', true]);
});
test('people: all four can be talked to, give their gift, and say where Mars is', async () => {
  const o = await run(`night();const out=[];for(const n of npcs.slice(0,4)){let ok=0;for(let a=0;a<12;a++){P.x=n.x+Math.cos(a/2)*1.3;P.z=n.z+Math.sin(a/2)*1.3;if(!free(P.x,P.z))continue;P.yaw=Math.atan2(-(n.x-P.x),-(n.z-P.z));const t=findTarget();if(t&&t.o==n)ok++}const g=[G.candy,G.peel,G.throws,G.soda].join();chat(n);$('opts').children[0].click();$('opts').children[0].click();out.push([n.id,ok>0,g!=[G.candy,G.peel,G.throws,G.soda].join(),mode]);mode='play'}const WW=new Set();for(let x=-18;x<=18;x+=1.5)for(let z=-20;z<=20;z+=1.5){A.x=x;A.z=z;WW.add(where())}return{out,W:[...WW]}`);
  assert.deepEqual(o.out.map(q => q.slice(1)), Array(4).fill([true, true, 'play'])); assert.ok(o.W.length >= 13); for (const w of o.W) assert.match(w, /^nasa /);
});
test('words: round 5 talks about the party, and nothing about the storm or the street', async () => {
  const o = await run(`return JSON.stringify([RS[4],TIP[4],LN[4],PH[4].map(q=>[q[1],q[3]]),XPIS.map(q=>q[3]),PLN,CC.where,hides.map(h=>h.n)])`); assert.doesNotMatch(o, /kalsada|Buksan mo|loob ng bahay ni|bagyo|baha\b|kidlat|court|payong|humilik|evacuat|signal/i); assert.match(o, /Sa bakuran mo ang sayawan/); assert.match(o, /May pa-sayawan ka, pero walang pambayad/); assert.match(o, /hanggang alas dose/);
});

/* hiding, map, endings, screen, speed */
test('hiding: silip is survivable in every spot she can peek into, at every level of anger', async () => {
  const o = await run(`night();const bad=[];for(const h of hides.filter(h=>h.t!='sayaw')){enter(h);A.x=h.ox;A.z=h.oz;for(const a of[0,60]){G.ang=a;P.danger=0;P.breath=1;let t=0,out=0;hidden=h;mode='play';G.t=9;G.done=false;A.st='roam';A.wait=1e9;A.saw=false;A.su=null;while(t<2.5){inp.breath=t>.4;G.heat=0;A.x=h.ox;A.z=h.oz;A.su=null;tick(1/30);t+=1/30;if(mode!='play'){out=1;break}}if(out)bad.push([h.n,a])}}inp.breath=false;return bad`); assert.deepEqual(o, []);
});
test('caught anywhere: she always has room to stand in front of you, and a palusot puts you back', async () => {
  const o = await run(`const bad=[];let n=0;const L=[...hides.map(h=>[h.ox,h.oz]),...POINTS,CC.start.p];for(const[x,z]of L){n++;reset();mode='play';G.intro=false;G.pal=1;P.x=x;P.z=z;P.yaw=R()*6.28;push3();A.x=x+1;A.z=z;caught();for(let i=0;i<200&&mode=='caught';i++)tick(1/60);if(mode!='sing'){bad.push([x,z,mode]);continue}const w=roomAt(P.yaw);if(w<1.3)bad.push([x,z,'room '+w]);sg.p=sg.c;note();for(let i=0;i<110;i++)tick(1/60);if(mode!='play'||!DK[4].visible||town.visible)bad.push([x,z,'after',mode])}return{n,bad}`); assert.ok(o.n > 60); assert.deepEqual(o.bad, []);
});
test('caught while dancing: the coloured edge and the Sumayaw! button are gone', async () => {
  const o = await run(`lie();G.pal=0;caught();step(5);return[mode,$('hide').style.opacity,!!hidden]`); assert.equal(o[0], 'caught'); assert.ok(o[1] == '0' || !o[2], JSON.stringify(o));
});
test('small map: dancers show up when they arrive, and cleared tables turn grey', async () => {
  const o = await run(`away();step(3);mapBase();const px_=(x,z)=>[...mBase.getContext('2d').getImageData((x+BX+MO)*MQ,(z+BZ+MO)*MQ,1,1).data].slice(0,3).join();const g=CC.lines[0],l=CC.low[0],a=[px_(g.x,g.z),px_(l.x,l.z)];night();rise();mapBase();return[a[0]!=px_(g.x,g.z),a[1]!=px_(l.x,l.z)]`); assert.deepEqual(o, [true, true]);
});
test('winning: the last round goes to the special ending, straight from the party', async () => {
  const o = await run(`G.t=179.99;tick(1/30);const m=[mode];for(let i=0;i<2400&&mode!='end';i++){tick(1/30);if(mode!=m.at(-1))m.push(mode)}return[m,!!NE]`); assert.deepEqual(o, [['wakas', 'end'], true]);
});
test('home: the party shows behind the menu, upright and sideways, with her in view', async () => {
  await Promise.all([[390, 844], [360, 640], [844, 390], [1280, 720]].map(async ([width, height]) => { const q = await still(await open(b, s.url, { width, height, tb: 4 }));
    const o = await q.evaluate(() => __e("(()=>{tick(.02);cam.updateMatrixWorld();const v=new T.Vector3(A.x,1.5,A.z).project(cam),r=$('rds').getBoundingClientRect();return{x:v.x,y:(1-v.y)/2*innerHeight,top:r.top,sk:DK[4].visible,b:[...document.querySelectorAll('#rds .rp')].map(e=>e.textContent),cut:[...document.querySelectorAll('#rds button')].some(e=>e.scrollWidth>e.clientWidth+1)}})()"));
    assert.ok(Math.abs(o.x) < .9 && o.y > 0 && o.y < o.top, width + ' ' + JSON.stringify(o)); assert.equal(o.sk, true); assert.equal(o.cut, false); assert.deepEqual(o.b, ['Barangay', 'Palengke', 'Eskwelahan', 'Perya', 'Sayawan']); assert.deepEqual(q.errors, []); await q.context().close() }));
});
test('screen: while dancing, every button is still on the screen and none overlap', async () => {
  await Promise.all([[740, 360], [844, 390], [640, 360], [568, 320]].map(async ([width, height]) => { const q = await still(await open(b, s.url, { width, height, tb: 5 }));
    const o = await q.evaluate(q => __e(q), `(()=>{${START()}lie();toBed();step(12);const r=['breath','act','lamp','set'].map(i=>$(i)).filter(e=>e&&e.offsetWidth).map(e=>[e.id,e.getBoundingClientRect()]),bad=[];for(const[i,a]of r)if(a.left<-1||a.top<-1||a.right>innerWidth+1||a.bottom>innerHeight+1)bad.push(i);r.forEach(([i,a],k)=>r.slice(0,k).forEach(([j,b])=>{if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2)bad.push(i+'/'+j)}));const eye=$('eye').textContent,b=$('act').getBoundingClientRect();for(const go_ of[()=>{G.zh=0;leave(BED[0].ox,BED[0].oz);away();P.yaw=Math.atan2(-(BED[0].x-P.x),-(BED[0].z-P.z));items.length=0;act()},()=>{enter(CC.low[0]);ubos()},()=>{say('Marites','Isang mahabang mensahe na dapat mabasa pa rin nang buo kahit nagtatago ka!',9)}]){$('sub').textContent='';go_();const g=document.createRange();g.selectNodeContents($('sub'));const q=g.getBoundingClientRect();if(!q.width)bad.push('no text');if(Math.min(q.right,b.right)-Math.max(q.left,b.left)>1&&Math.min(q.bottom,b.bottom)-Math.max(q.top,b.top)>1)bad.push('text: '+$('sub').textContent)}return{bad,n:r.length,eye}})()`);
    assert.deepEqual(o.bad, [], width + 'x' + height); assert.ok(o.n >= 2); assert.match(o.eye, /Sumayaw ka!/); await q.context().close() }));
});
test('speed: the full party at night is no heavier to draw than the street', async t => {
  const one = r => run(`if(cr==4){night();step(30)}ren.setSize(740,360,false);const c=[],k=[];for(const q of POINTS)for(let a=0;a<6;a++){cam.position.set(q[0],1.6,q[1]);cam.rotation.set(0,a*PI/3,0);cam.updateMatrixWorld();if(cr==4)CC.draw();ren.render(sc,cam);c.push(ren.info.render.calls);k.push(ren.info.render.triangles)}const av=a=>a.reduce((x,y)=>x+y)/a.length;return{calls:av(c),tris:av(k),mt:Math.max(...k)}`, r);
  const m = await one(4), o = await one(0); t.diagnostic(JSON.stringify({ m, o })); assert.ok(m.calls <= o.calls); assert.ok(m.tris <= 1.15 * o.tris);
});
test('you can walk between the mango tree and the food table, from any side you come', async () => {
  const o = await run(`reset();mode='play';hidden=null;let n=0,got=0;const go=(x,z,tx,tz)=>{P.x=x;P.z=z;push3();for(let i=0;i<200;i++){const ox=P.x,oz=P.z,dx=tx-P.x,dz=tz-P.z,d=hyp(dx,dz);if(d<.15)return true;P.x+=dx/d*.05;P.z+=dz/d*.05;push3();if(stuckIn(ox,oz)){P.x=ox;P.z=oz}}return false};for(let i=0;i<=8;i++){const a=-16.6+i*.12;for(const[x,z,tx,tz]of[[a,-8,-14.9,-11.6],[-14.9+i*.1,-11.9,-15.9,-8.4]]){n++;if(go(x,z,tx,tz))got++}}return{n,got}`);
  assert.equal(o.got, o.n, JSON.stringify(o));
});
