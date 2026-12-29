const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
// Round 3: the school
let s, b, p; const ui = { width: 740, height: 360 };
const still = async p => { await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(200); return p };
before(async () => { s = await serve(); b = await launch(); p = await still(await open(b, s.url, { ...ui, tb: 5 })) });
after(async () => { assert.deepEqual(p.errors, []); await b.close(); s.close() });
// a round already past the intro, nothing else going on
const START = (r = 2, l = 1) => `cr=${r};setLv(${l});world();reset();$('title').hidden=true;mode='play';hidden=null;G.intro=false;A.first=false;A.list=[[0,-15]];A.wait=0;A.say=99;G.sn=1e9;G.fire=1e9;G.amp=1e9;G.pl=[];
const step=(n=1)=>{for(let i=0;i<n;i++)tick(1/60)},free=(x,z)=>!blocked[cj(z)*GX+ci(x)],away=()=>{A.st='roam';A.x=16;A.z=-17;A.list=[[16,-17]];A.wait=1e9;A.path=[];A.see=0},enter=h=>{hidden=h;P.x=h.x;P.z=h.z;P.y0=P.yaw=Math.atan2(-(h.ox-h.x),-(h.oz-h.z));P.breath=1;P.danger=0;G.heat=0;uiHide()};`;
const run = (code, r, l) => p.evaluate(q => __e(q), `(()=>{${START(r, l)}${code}})()`);

/* the place */
const ON = `const S0=[ci(P.x),cj(P.z)],seen=new Set([S0+'']),q=[S0];while(q.length){const[i,j]=q.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=i+a,v=j+b,k=u+','+v;if(u<0||v<0||u>=GX||v>=GZ||blocked[v*GX+u]||seen.has(k))continue;seen.add(k);q.push([u,v])}}const on=(x,z)=>seen.has(ci(x)+','+cj(z));`;
test('place: round 3 is the school, the street and the market keep their own, and a line of pupils never follows you out', async () => {
  const o = await run(`const out=[];for(const k of[2,0,2,1,2,3,2,4,2]){cr=k;world();reset();out.push([k,town.visible,DK[1].visible,DK[2].visible,solids.length,hides.filter(hon).length,blocked.reduce((a,b)=>a+b,0),SK.lines.map(q=>q.on+''+q.m.visible+q.h.off).join()]);if(k==2){SK.lines.forEach(q=>SK.line(q,1));nav()}}return out`);
  const f = {}; for (const q of o) { const k = q[0]; assert.equal(q[1], k == 0); assert.equal(q[2], k == 1); assert.equal(q[3], k == 2); if (k == 2) { assert.equal(q[7], Array(3).fill('0falsetrue').join()); if (f[k]) assert.deepEqual(q, f[k]); f[k] = q } }
});
for (const n of [0, 1]) test('place: ' + (n ? 'with the pupils in line, ' : '') + 'everything can be reached, nothing overlaps, nowhere to get stuck', async t => {
  const o = await run(`SK.lines.forEach(q=>SK.line(q,${n}));nav();${ON}const bad=[];for(const h of hides.filter(hon)){const w=path(P.x,P.z,h.ox,h.oz).at(-1);if(!on(h.ox,h.oz)&&(!w||hyp(w[0]-h.ox,w[1]-h.oz)>.6))bad.push([h.n,h.ox,h.oz])}for(const[n,l]of[['point',POINTS],['item',COIN],['Marites',SK.walk],['intro',SK.start.l],['next',SK.start.n],['door',SK.rooms.flatMap(r=>r.outs)],['Mars',[[0,-16]]],['Buboy',[[1.5,-14],[3.4,-16.2]]]])for(const[x,z]of l)if(!on(x,z))bad.push([n,x,z]);
   let pocket=0;for(let i=0;i<GX*GZ;i++)if(!blocked[i]&&!seen.has(i%GX+','+(i/GX|0)))pocket++;const over=[];solids.forEach((a,i)=>solids.slice(0,i).forEach(b=>{const k=[a.k,b.k];if(k.some(k=>['rail','mars','stage'].includes(k))||k.every(k=>k=='wall'||k=='bintana'))return;const x=Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0),z=Math.min(a.z1,b.z1)-Math.max(a.z0,b.z0);if(x>.03&&z>.03)over.push([...k,a.x0,a.z0])}));
   const C=[...seen].map(k=>{const[i,j]=k.split(',').map(Number);return[px(i),pz(j)]}).filter((_,i)=>i%5==0),near_=C.map(c=>Math.min(...hides.filter(hon).map(h=>hyp(h.ox-c[0],h.oz-c[1]))));return{hides:hides.filter(hon).length,bad,over,pocket,near:near_.reduce((a,b)=>a+b)/near_.length,worst:Math.max(...near_)}`);
  t.diagnostic(JSON.stringify(o)); assert.deepEqual(o.bad, []); assert.deepEqual(o.over, []); assert.equal(o.pocket, 0); assert.equal(o.hides, n ? 47 : 44); assert.ok(o.near < 3.3); assert.ok(o.worst < 10);
});
test('rooms: every room has two or more ways out, so you can always leave by another door', async () => {
  const o = await run(`const out=[];for(const r of SK.rooms){const gone=[];for(const e of r.outs){const s={x0:e[2].x-.3,x1:e[2].x+.3,z0:e[2].z-.8,z1:e[2].z+.8,see:true};solids.push(s);nav();const q=path(r.cx,r.cz+.9,0,2);gone.push(q.length>0);solids.pop()}nav();out.push([r.outs.length,...gone])}return out`);
  assert.equal(o.length, 4); for (const q of o) assert.deepEqual(q, [2, true, true]);
});
test('windows: she sees you through them, walls and shut sides hide you, and nobody climbs through', async () => {
  const o = await run(`const out=[];for(const r of SK.rooms){const s=Math.sign(r.cx),x=s*9.4;out.push([sees(x,r.cz,s*13.4,r.cz),sees(x,r.cz-1.9,s*13.4,r.cz-1.9),sees(s*19,r.cz,s*14,r.cz),clearLine(x,r.cz,s*13.4,r.cz)])}away();P.x=-13.4;P.z=4.25;P.yaw=0;A.x=-9.4;A.z=4.25;A.yaw=-PI/2;A.dis=0;A.wait=9;step(80);return{out,st:A.st}`);
  for (const q of o.out) assert.deepEqual(q, [true, false, false, false]); assert.equal(o.st, 'chase');
});

/* start */
test('start: tap Round 3, watch her arrive, and play, on a phone', async () => {
  const q = await open(b, s.url, { ...ui, tb: 5 }); const mode = m => q.waitForFunction(m => __e('mode') == m, m, { timeout: 20000 });
  await q.locator('#rds button').nth(2).tap(); assert.equal(await q.evaluate(() => __e('DK[2].visible&&!town.visible')), true); await q.locator('#rds button').nth(2).tap();
  await mode('story'); assert.match(await q.locator('#sy').textContent(), /eskwelahan/); await q.waitForTimeout(500); await q.locator('#story').tap({ position: { x: 60, y: 40 } }); await mode('cut'); await q.waitForFunction(() => __e('mode') != 'cut', null, { timeout: 20000 });
  assert.match(await q.locator('#hint').textContent(), /Round 3.*bell/); await q.waitForFunction(() => !document.getElementById('hx').disabled); await q.locator('#hx').tap(); await mode('play');
  const o = await q.evaluate(() => __e("({room:Math.abs(P.x+14.5)<3.9&&Math.abs(P.z-4.25)<4.25,free:!blocked[cj(P.z)*GX+ci(P.x)],goal:$('goal').textContent,lamp:$('lamp').offsetWidth>0})"));
  assert.ok(o.room && o.free && o.lamp, JSON.stringify(o)); assert.match(o.goal, /Papasok/); assert.deepEqual(q.errors, []); await q.context().close();
});
test('start: she walks in without crossing anything, and there is time to hide before she looks', async () => {
  const o = await run(`const bad=[];reset();mode='cut';G.ct=0;for(let i=0;i<150&&mode=='cut';i++){tick(1/60);const x=A.x,z=A.z;if(solids.some(s=>x>s.x0-.2&&x<s.x1+.2&&z>s.z0-.2&&z<s.z1+.2))bad.push([x,z])}const out=[];for(const i of hides.map((h,i)=>[hyp(h.ox-SK.start.p[0],h.oz-SK.start.p[1]),i]).sort((a,b)=>a[0]-b[0]).slice(0,3)){for(const l of[0,1,2]){setLv(l);reset();mode='play';G.sn=1e9;G.pl=[];const h=hides[i[1]];let t=0;const D={x:P.x,z:P.z,yaw:0,path:[],re:0};while(t<14&&mode=='play'){if(!hidden){walkTo(D,h.ox,h.oz,5,1/30);P.x=D.x;P.z=D.z;if(hyp(D.x-h.ox,D.z-h.oz)<.8&&t>.5)enter(h)}inp.breath=!!hidden&&nd()<3.6;tick(1/30);t+=1/30}out.push([l,h.n,mode,A.st=='chase'])}}inp.breath=false;setLv(1);return{bad,out}`);
  assert.deepEqual(o.bad, []); for (const q of o.out) assert.deepEqual(q.slice(2), ['play', false], JSON.stringify(o.out));
});

test('start: nothing stands between the camera and her when she knocks', async () => {
  const o = await run(`reset();mode='cut';G.ct=0;const ms=[];DK[2].updateMatrixWorld(true);DK[2].traverse(m=>{if(m.isMesh&&m.visible)ms.push(m)});const rc=new T.Raycaster(),r=[];for(let i=0;i<160&&mode=='cut';i++){tick(1/60);if(i<105)continue;cam.updateMatrixWorld();const v=new T.Vector3(A.x,1.5,A.z).sub(cam.position),l=v.length();rc.set(cam.position,v.normalize());rc.far=l-.4;r.push(rc.intersectObjects(ms,false).length)}return[r.length>20,Math.max(...r)]`); assert.deepEqual(o, [true, 0]);
});
test('opening: built ahead one place at a time, and not for someone who has not reached round 3', async () => {
  const q = await open(b, s.url, { ...ui, tb: 1 }); await q.waitForFunction(() => __e('!!MK'), null, { timeout: 9000 }); await q.waitForTimeout(1100); assert.equal(await q.evaluate(() => __e('!!SK')), false);
  await q.evaluate(() => __e("(()=>{SV.tb=2;warmUp();mode='play';})()")); const o = await q.evaluate(() => __e("(()=>{const a=!!SK,k=SK;cr=2;world();return[a,k==SK,DK[2].visible]})()")); assert.deepEqual(o, [true, true, true]); assert.deepEqual(q.errors, []); await q.context().close();
});

/* the bell */
const BELL = `const bl=SK.bell;P.x=bl.x;P.z=bl.z-1.1;P.yaw=PI;`;
test('bell: the button is there only when you are near, look at it and she is not after you', async () => {
  const o = await run(`${BELL}away();const t=()=>{const q=findTarget();return q?q.t:''},out={};out.near=t();step(8);out.btn=$('act').textContent;P.yaw=0;out.behind=t()=='bell';P.yaw=PI;P.z=bl.z-3.5;out.far=t()=='bell';P.z=bl.z-1.1;A.st='chase';out.chase=t()=='bell';A.st='roam';G.sagad=true;out.sagad=t()=='bell';G.sagad=false;G.intro=true;out.intro=t()=='bell';G.intro=false;enter(hides[0]);out.hid=t();return out`);
  assert.deepEqual(o, { near: 'bell', btn: 'Kalembangin', behind: false, far: false, chase: false, sagad: false, intro: false, hid: 'out' });
  for (const r of [0, 1, 3, 4]) assert.equal(await run(`let n=0;for(let x=-18;x<18;x+=1)for(let z=-20;z<20;z+=1)for(const y of[0,PI]){P.x=x;P.z=z;P.yaw=y;const q=findTarget();if(q&&q.t=='bell')n++}return n`, r), 0, 'round ' + (r + 1));
});
test('bell: she goes to the bell from anywhere, not to you', async () => {
  const o = await run(`const out=[];for(const q of POINTS){if(hyp(q[0]+7,q[1]+7.4)<4)continue;${'${B}'}reset();mode='play';G.intro=false;A.first=false;G.pl=[];G.sn=1e9;G.fire=G.amp=1e9;away();A.x=q[0];A.z=q[1];P.x=bl.x;P.z=bl.z-1.1;ring();hidden=hides.find(h=>h.n=='likod ng mga gulong');uiHide();let m=99,t=0;for(;t<60*14&&m>1;t++){tick(1/60);m=Math.min(m,hyp(A.x-bl.x,A.z-bl.z))}out.push([m<=1,mode,+(t/60).toFixed(1)])}return out`.replace('${B}', BELL));
  assert.ok(o.length > 14); for (const q of o) assert.deepEqual(q.slice(0, 2), [true, 'play'], JSON.stringify(o));
});
test('bell: it calls her off a search, a peek and a torotot, and does not blind her for long', async () => {
  const o = await run(`${BELL}const to=()=>A.st=='look'&&hyp(A.list[0][0]-bl.x,A.list[0][1]-bl.z)<.1,out=[];for(const f of[()=>{A.st='look';A.list=[[9,4]]},()=>{enter(hides[5]);suStart('silip');hidden=null},()=>{G.toot={x:9,z:9,t:5,n:0,ok:false}}]){G.bl=0;away();f();ring();out.push(to()&&!A.su&&!G.toot);step(70);out.push(to())}G.bl=0;away();A.x=-1.5;A.z=-8.5;ring();for(let i=0;i<100;i++){P.x=-2;P.z=-3;step()}out.push(A.st!='chase');for(let i=0;i<300&&A.st!='chase'&&mode=='play';i++){P.x=A.x+Math.sin(A.yaw)*2;P.z=A.z+Math.cos(A.yaw)*2;step()}out.push(A.st=='chase'||mode!='play');return out`);
  assert.deepEqual(o, Array(8).fill(true));
});
test('bell: 40 seconds of rest, the button says how long, a new game makes it ready', async () => {
  const o = await run(`${BELL}away();const out={};act();out.a=[$('banner').textContent,G.bl];A.st='roam';A.wait=1e9;A.list=[[16,-17]];A.x=16;A.z=-17;act();out.b=[$('sub').textContent,A.st];step(60*39);A.st='roam';out.c=G.bl>0&&G.bl<1.2;step(75);A.st='roam';A.x=16;A.z=-17;out.d=G.bl;ring();out.e=G.bl;reset();mode='play';step();out.f=G.bl;return out`);
  assert.deepEqual(o.a, ['TING! TING! TING!', 40]); assert.match(o.b[0], /40 segundo pa/); assert.equal(o.b[1], 'roam'); assert.equal(o.c, true); assert.equal(o.d, 0); assert.equal(o.e, 40); assert.equal(o.f, 0);
});
test('bell: it swings, comes to rest, and the tip shows once', async () => {
  const o = await run(`${BELL}away();G.sub=0;step(3);const tip=$('sub').textContent;step(260);$('sub').textContent='';step(5);const again=$('sub').textContent;ring();let mx=0;for(let i=0;i<60;i++){step();mx=Math.max(mx,Math.abs(bl.g.rotation.x))}away();step(260);return{tip,again,mx,end:bl.g.rotation.x}`); assert.match(o.tip, /Kalembangin ang bell/); assert.equal(o.again, ''); assert.ok(o.mx > .2 && o.mx < .7); assert.equal(o.end, 0);
});

/* flag ceremony */
test('flag ceremony: once in every schedule, the last thing before SAGAD MODE, and only here', async () => {
  const o = await run(`const out=[];for(let i=0;i<150;i++){const p=plan(),k=p.findIndex(q=>q[2]==pila);out.push([p.filter(q=>q[2]==pila).length,k==p.length-2,p[k][0]])}return out`); for (const q of o) { assert.deepEqual(q.slice(0, 2), [1, true]); assert.ok(q[2] >= 108 && q[2] <= 140, q[2]) }
  for (const r of [0, 1, 3, 4]) assert.equal(await run(`let n=0;for(let i=0;i<30;i++)n+=plan().filter(q=>q[2]==pila).length;return n`, r), 0);
});
test('flag ceremony: the fog lifts bit by bit and she sees farther; thick fog before it changes nothing; a new game is foggy again', async () => {
  const o = await run(`const far=()=>{let mx=0;for(let d=6;d<26;d+=.5){A.see=0;A.st='look';A.wait=9;A.stun=0;A.dis=0;A.x=0;A.z=0;A.yaw=0;P.x=0;P.z=d;const S2=[...solids];solids.length=0;nenaTick(1/60);solids.push(...S2);if(A.vis)mx=d}away();P.x=-17;P.z=19;return mx},st=()=>[sc.fog.far,+N.see.toFixed(2),far()];const out={};out.a=st();kapal();out.b=st();pila();const L=[];let ok=true,l=0;for(let i=0;i<540;i++){step();if(sc.fog.far<l)ok=false;l=sc.fog.far}out.c=[ok,...st()];sagad();step(2);out.d=sc.fog.far;world();reset();mode='play';step(2);out.e=[sc.fog.far,N.see,G.clr||0];return out`);
  assert.equal(o.a[0], 21); assert.equal(o.b[0], 15); assert.ok(o.b[2] < o.a[2]); assert.deepEqual(o.c.slice(0, 3), [true, 48, 1]); assert.ok(o.c[3] >= 20 && o.c[3] > o.a[2] + 4, JSON.stringify(o)); assert.equal(o.d, 48); assert.deepEqual(o.e, [21, .68, 0]);
});
test('flag ceremony: the lines come one by one, can be hidden in, block the way, and show on the map', async () => {
  const o = await run(`away();P.x=-17;P.z=19;const n=()=>SK.lines.filter(q=>q.on).length,c=[n()],before=hides.filter(hon).length,k0=(mapBase(),mKey);pila();step(20);c.push(n());step(60);c.push(n());step(100);c.push(n());step(110);c.push(n());mapBase();const k1=mKey,out=[];for(const q of SK.lines){hidden=null;uiHide();P.x=q.h.ox;P.z=q.h.oz;P.yaw=Math.atan2(-(q.x-P.x),-(q.z-P.z));const t=findTarget();out.push(!!t&&t.o==q.h);act();out.push(hidden==q.h,$('hide').className.includes('crowd'),!free(q.x,q.z));act()}return{c,more:hides.filter(hon).length-before,map:k0!=k1,out:out.every(Boolean)}`);
  assert.deepEqual(o, { c: [0, 0, 1, 2, 3], more: 3, map: true, out: true });
});
test('flag ceremony: nobody is ever caught inside a line: you, Mars, Buboy, Marites or an item', async () => {
  const o = await run(`const out=[];const at=(q,f)=>{world();reset();mode='play';G.intro=false;A.first=false;G.pl=[];G.sn=G.fire=G.amp=1e9;away();A.dis=1e9;P.x=-17;P.z=19;f(q);pila();};for(const q of SK.lines){
    at(q,q=>{P.x=q.x;P.z=q.z});step(700);out.push(q.on==0);away();P.x=0;P.z=19;step(5);out.push(q.on==1);
    at(q,q=>{A.x=q.x;A.z=q.z;A.wait=1e9});step(500);out.push(q.on==0);away();step(5);out.push(q.on==1);
    at(q,q=>{bub();BO.x=q.x;BO.z=q.z;BO.wait=1e9});step(500);out.push(q.on==0);
    at(q,q=>{mar();const m=npcs[4];m.x=q.x;m.z=q.z;m.wt=1e9;G.mar=1e9});step(500);out.push(q.on==0);
    at(q,q=>{items=[];spawn('saging',q.x+.2,q.z)});step(400);out.push(q.on==1&&free(items[0].x,items[0].z))}return out`); assert.ok(o.length == 21 && o.every(Boolean), JSON.stringify(o));
});
test('flag ceremony: a line does not pop up right before your eyes, but does not wait forever either', async () => {
  const o = await run(`away();const q=SK.lines[0];P.x=q.x;P.z=q.z+6;P.yaw=0;pila();step(200);const a=q.on;P.yaw=PI;step(3);const c=q.on;reset();mode='play';G.intro=false;G.pl=[];A.first=false;G.sn=G.fire=G.amp=1e9;away();P.x=q.x;P.z=q.z+6;P.yaw=0;pila();step(60*8);return[a,c,q.on]`); assert.deepEqual(o, [0, 1, 1]);
});
test('patay-ilaw: the room lights go out for 10 seconds and the flashlight with them', async () => {
  const o = await run(`away();let m;DK[2].traverse(o=>{if(o.isMesh&&o.material.isMeshBasicMaterial&&o.material.vertexColors)m=o});const c=()=>+m.material.color.r.toFixed(2);step(2);const a=[c(),P.lamp];patay();step(5);const d=[c(),P.lamp];step(620);return[a,d,[c(),P.lamp]]`); assert.deepEqual(o, [[1, true], [.18, false], [1, true]]);
});

/* hiding */
test('hiding: from every spot you can see out, nothing sits in front of your eyes', async () => {
  const o = await run(`away();SK.lines.forEach(q=>SK.line(q,1));const bad=[],rc=new T.Raycaster(),ms=[];DK[2].updateMatrixWorld(true);DK[2].traverse(m=>{if(m.isMesh&&m.visible)ms.push(m)});hides.forEach((h,i)=>{enter(h);step(1);cam.updateMatrixWorld();let open_=0;for(const a of[-.5,-.25,0,.25,.5]){const y=P.y0+a;rc.set(cam.position,new T.Vector3(-Math.sin(y),0,-Math.cos(y)));rc.far=1;if(!rc.intersectObjects(ms,false).length)open_++}if(open_<4)bad.push([i,h.n,h.x,h.z,open_])});hidden=null;return bad`); assert.deepEqual(o, []);
});
test('hiding: every spot has its button, and each kind its own view', async () => {
  const o = await run(`away();SK.lines.forEach(q=>SK.line(q,1));const L=[],bg=new Set();for(const h of hides){hidden=null;uiHide();P.x=h.ox;P.z=h.oz;P.yaw=Math.atan2(-(h.x-P.x),-(h.z-P.z));step(1);const t=findTarget();if(!t||t.t!='hide')L.push([h.n,h.x,h.z,t&&t.t]);enter(h);const g=getComputedStyle($('hide')).backgroundImage;bg.add(g);if(!g.includes('gradient'))L.push(h.n)}hidden=null;uiHide();return{L,n:bg.size}`); assert.deepEqual(o.L, []); assert.ok(o.n >= 5, o.n);
});
test('hiding: silip is survivable in every spot of the school, at every level of anger', async () => {
  const one = al => run(`SK.lines.forEach(q=>SK.line(q,1));nav();const bad=[];for(const[i,h]of hides.entries()){mode='play';G.done=false;enter(h);G.heat=.2;G.guest=G.t=0;G.ang=[0,30,60,90][${al}];G.al=${al};A.stun=0;A.st='look';const q=POINTS.filter(q=>hyp(q[0]-h.ox,q[1]-h.oz)>6).sort((a,b)=>hyp(a[0]-h.ox,a[1]-h.oz)-hyp(b[0]-h.ox,b[1]-h.oz))[0];A.x=q[0];A.z=q[1];suStart('silip');let w=0,ph=0;for(let k=0;k<1500&&mode=='play'&&(A.su||w++<200);k++){inp.breath=nd()<3.5;tick(1/30);ph=ph||A.su&&A.su.ph}if(mode!='play'||!hidden||!ph)bad.push([h.n,i,mode,!!hidden,ph])}inp.breath=false;hidden=null;return bad`);
  for (let al = 0; al < 4; al++) assert.deepEqual(await one(al), [], 'anger ' + al);
});

/* Mars in the school */
test('trail: in a chase she follows your running, not your walking', async () => {
  assert.deepEqual(await run(`hidden=null;P.run=1;const a=trail(3),c=trail(12);P.run=0;return[a,trail(3),c]`), [true, false, false]);
});
test('speed: on no level is she faster than you can run', async () => {
  for (const l of [0, 1, 2]) for (const r of [2]) { const v = await run(`let mx=0;for(const a of[0,30,60,90]){G.ang=a;G.al=[0,30,60,90].indexOf(a);A.stun=0;A.lg=null;G.t=150;A.mad=.35;A.st='chase';A.run=9;A.lost=0;A.x=0;A.z=-6;P.x=0;P.z=-14;A.lx=0;A.lz=-14;A.path=[];nenaTick(1/60);mx=Math.max(mx,A.v)}return mx`, r, l); assert.ok(v > 5 && v < 7.7, 'level ' + l + ': ' + v) }
});
test('surprises: she can wait outside your door, never inside the room or in a wall', async () => {
  const o = await run(`const k=new Set(),bad=[];for(const r of SK.rooms)for(const from of[[0,-15.6],[0,11.8],[0,2]]){reset();mode='play';G.intro=false;A.first=false;G.pl=[];G.fire=G.amp=1e9;P.x=r.cx;P.z=r.cz+Math.sign(r.cz)*-.1;push3();A.st='look';A.x=from[0];A.z=from[1];A.dis=1e9;if(inH()!=r)bad.push('room');suStart('abang');k.add(A.su.k);const o=A.su.o;for(let i=0;i<700&&A.su&&!A.su.ph;i++){A.vis=false;A.dis=1e9;tick(1/30)}if(!A.su||!A.su.ph||hyp(A.x-o[0],A.z-o[1])>1||Math.abs(A.x)>10.4||!free(A.x,A.z))bad.push([r.cx,r.cz,from,A.x,A.z,mode])}return{k:[...k],bad}`); assert.deepEqual(o, { k: ['abang'], bad: [] });
});
test('falling: 400 slips anywhere in the school, normal and SAGAD size, she never lies inside a wall', async t => {
  const o = await run(`const v=new T.Vector3(),W_=solids.filter(s=>s.see),skip=new Set([nm.cone]);nm.li.traverse(o=>skip.add(o));const deep=()=>{nm.updateMatrixWorld(true);let mx=0;nm.traverse(o=>{if(!o.isMesh||skip.has(o)||o.material.transparent)return;for(let q=o;q&&q!=sc;q=q.parent)if(!q.visible)return;const n=o.geometry.attributes.position,st=Math.max(1,n.count/90|0);for(let i=0;i<n.count;i+=st){v.fromBufferAttribute(n,i).applyMatrix4(o.matrixWorld);if(v.y>2.1||v.y<.02)continue;for(const s of W_)if(v.x>s.x0&&v.x<s.x1&&v.z>s.z0&&v.z<s.z1)mx=Math.max(mx,Math.min(v.x-s.x0,s.x1-v.x,v.z-s.z0,s.z1-v.z))}});return mx};let n=0,bad=0;while(n<400){const i=R()*GX*GZ|0;if(blocked[i])continue;n++;nm.scale.setScalar(n%4?1.08:1.6);A.x=px(i%GX);A.z=pz(i/GX|0);A.yaw=R()*6.28;A.st='chase';A.stun=0;A.bx=null;P.x=A.x+6;P.z=A.z;stun('slip',3.4);for(let q=0;q<30;q++){T0+=1/30;nenaTick(1/30);animNena(T0,0)}if(deep()>.05)bad++}nm.scale.setScalar(1.08);return{n,bad}`); t.diagnostic(JSON.stringify(o)); assert.ok(o.bad / o.n <= .03, JSON.stringify(o));
});

/* people */
test('Marites walks her whole round of the flag area without entering anything, and still tells on you', async () => {
  const o = await run(`mar();away();enter(hides[0]);const m=npcs[4],seen=new Set();let bad=0,mv=0;for(let i=0;i<60*150;i++){G.heat=0;A.wait=1e9;const x=m.x,z=m.z;m.wt=Math.min(m.wt,.2);marites(1/60);mv=Math.max(mv,hyp(m.x-x,m.z-z));SK.walk.forEach((w,k)=>{if(hyp(m.x-w[0],m.z-w[1])<.8)seen.add(k)});if(solids.some(s=>firm(s)&&m.x>s.x0&&m.x<s.x1&&m.z>s.z0&&m.z<s.z1))bad++}hidden=null;uiHide();m.x=0;m.z=8;m.path=[];m.g.rotation.y=PI/2;m.ry=PI/2;m.wt=9;G.mar=-1;P.x=2.2;P.z=8;marites(1/60);return{seen:seen.size,all:SK.walk.length,bad,mv,tell:[$('banner').textContent,A.st,m.point>0]}`);
  assert.equal(o.seen, o.all); assert.equal(o.bad, 0); assert.ok(o.mv < .06); assert.deepEqual(o.tell, ['SUMBONG!', 'look', true]);
});
test('people: all four can be talked to, give their gift, and say where Mars is', async () => {
  const o = await run(`away();const out=[];for(const n of npcs.slice(0,4)){let ok=0;for(let a=0;a<12;a++){P.x=n.x+Math.cos(a/2)*1.3;P.z=n.z+Math.sin(a/2)*1.3;if(!free(P.x,P.z))continue;P.yaw=Math.atan2(-(n.x-P.x),-(n.z-P.z));const t=findTarget();if(t&&t.o==n)ok++}const g=[G.candy,G.peel,G.throws,G.soda].join();chat(n);$('opts').children[0].click();$('opts').children[0].click();out.push([n.id,ok>0,g!=[G.candy,G.peel,G.throws,G.soda].join(),mode]);mode='play'}const W=new Set();for(let x=-18;x<=18;x+=1.5)for(let z=-20;z<=20;z+=1.5){A.x=x;A.z=z;W.add(where())}return{out,W:[...W]}`);
  assert.deepEqual(o.out.map(q => q.slice(1)), Array(4).fill([true, true, 'play'])); assert.equal(o.W.length, 13); for (const w of o.W) assert.match(w, /^nasa /);
});

/* endings, items, screen */
test('caught anywhere: she always has room to stand in front of you, and a palusot puts you back', async () => {
  const o = await run(`const bad=[];let n=0;const L=[...hides.map(h=>[h.ox,h.oz]),...POINTS,SK.start.p];for(const[x,z]of L){n++;reset();mode='play';G.intro=false;G.pal=1;P.x=x;P.z=z;P.yaw=R()*6.28;push3();A.x=x+1;A.z=z;caught();const dark=!!dark_;for(let i=0;i<200&&mode=='caught';i++)tick(1/60);if(mode!='sing'){bad.push([x,z,mode]);continue}const w=roomAt(P.yaw);if(!dark&&w<1.3)bad.push([x,z,'room '+w]);sg.p=sg.c;note();for(let i=0;i<110;i++)tick(1/60);if(mode!='play'||!DK[2].visible||town.visible)bad.push([x,z,'after',mode])}lightsOn();return{n,bad}`); assert.ok(o.n > 60); assert.deepEqual(o.bad, []);
});
test('winning: nothing stands between you and her store, the words fit, and round 4 opens next', async () => {
  const o = await run(`const line=solids.filter(s=>s.k!='mars'&&s.x1>-.7&&s.x0<.7&&s.z1>-16.4&&s.z0<-8.9).map(s=>s.k);G.t=179.99;tick(1/30);const m=[mode];for(let i=0;i<400&&mode=='win';i++)tick(1/60);const b_=$('banner').textContent;m.push(mode);while(mode=='talk'){const a=$('opts').children[0];a.click()}m.push(mode);for(let i=0;i<500&&mode=='party';i++)tick(1/60);m.push(mode);$('next').click();if(pending){const f=pending;pending=null;f()}return{line,b_,m,cr,mk:DK[1].visible,sk:DK[2].visible}`);
  assert.deepEqual(o.line, []); assert.equal(o.b_, 'UMAGA NA!'); assert.deepEqual(o.m, ['win', 'talk', 'party', 'end']); assert.equal(o.cr, 3); assert.equal(o.mk, false); assert.equal(o.sk, false);
});
test('items: thrown ones never leave the school, and every item lands where you can get it', async () => {
  const o = await run(`away();const bad=[];for(let i=0;i<120;i++){const q=pick(POINTS);P.x=q[0];P.z=q[1];P.yaw=R()*6.28;P.pitch=.9;G.shot=null;G.toot=null;fling(i%2?'candy':'throws');for(let k=0;k<200&&G.shot;k++){mode='play';G.done=false;tick(1/60);if(G.shot&&(Math.abs(G.shot.x)>BX||Math.abs(G.shot.z)>BZ))bad.push([G.shot.x,G.shot.z])}if(G.shot)bad.push('still flying');A.st='roam';A.wait=1e9;mode='play';G.done=false}for(let i=0;i<40;i++){reset();for(const q of items)if(!free(q.x,q.z))bad.push([q.k,q.x,q.z])}mode='play';return bad`); assert.deepEqual(o, []);
});
test('words: round 3 talks about the school, and nothing about the street or the old brownout', async () => {
  const o = await run(`return JSON.stringify([RS[2],TIP[2],LN[2],PH[2].map(q=>[q[1],q[3]])])`); assert.doesNotMatch(o, /kalsada|kuryente|tindahan/i); assert.match(o, /eskwelahan/); assert.match(o, /5:57 AM/);
});
test('home: the school shows behind the menu, upright and sideways, with her in view', async () => {
  for (const [width, height] of [[390, 844], [360, 640], [844, 390], [1280, 720]]) { const q = await still(await open(b, s.url, { width, height, tb: 2 }));
    const o = await q.evaluate(() => __e("(()=>{tick(.02);cam.updateMatrixWorld();const v=new T.Vector3(A.x,1.5,A.z).project(cam),r=$('rds').getBoundingClientRect();return{x:v.x,y:(1-v.y)/2*innerHeight,top:r.top,sk:DK[2].visible,b:[...document.querySelectorAll('#rds .rp')].map(e=>e.textContent),cut:[...document.querySelectorAll('#rds button')].some(e=>e.scrollWidth>e.clientWidth+1)}})()"));
    assert.ok(Math.abs(o.x) < .9 && o.y > 0 && o.y < o.top, width + ' ' + JSON.stringify(o)); assert.equal(o.sk, true); assert.equal(o.cut, false); assert.deepEqual(o.b, ['Barangay', 'Palengke', 'Eskwelahan', 'Perya', 'Sayawan']); assert.deepEqual(q.errors, []); await q.context().close() }
});
test('speed: the school, pupils included, is no heavier to draw than the street', async t => {
  const one = r => run(`ren.setSize(740,360,false);if(cr==2)SK.lines.forEach(q=>SK.line(q,1));const c=[],k=[];for(const q of POINTS)for(let a=0;a<6;a++){cam.position.set(q[0],1.6,q[1]);cam.rotation.set(0,a*PI/3,0);cam.updateMatrixWorld();ren.render(sc,cam);c.push(ren.info.render.calls);k.push(ren.info.render.triangles)}const av=a=>a.reduce((x,y)=>x+y)/a.length;return{calls:av(c),tris:av(k)}`, r);
  const m = await one(2), o = [await one(0)]; t.diagnostic(JSON.stringify({ m, o })); assert.ok(m.calls <= Math.min(...o.map(q => q.calls))); assert.ok(m.tris <= Math.max(...o.map(q => q.tris)));
});
