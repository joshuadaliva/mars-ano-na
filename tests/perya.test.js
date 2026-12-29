const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
// Round 4: the carnival, its Ferris wheel and the parade
let s, b, p; const ui = { width: 740, height: 360 };
const still = async p => { await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(200); return p };
before(async () => { s = await serve(); b = await launch(); p = await still(await open(b, s.url, { ...ui, tb: 5 })) });
after(async () => { assert.deepEqual(p.errors, []); await b.close(); s.close() });
// a round already past the intro, nothing else going on
const START = (r = 3, l = 1) => `cr=${r};setLv(${l});world();reset();$('title').hidden=true;mode='play';hidden=null;G.intro=false;A.first=false;A.list=[[0,-15]];A.wait=0;A.say=99;G.sn=1e9;G.fire=1e9;G.amp=1e9;G.pl=[];G.dk=0;
const step=(n=1)=>{for(let i=0;i<n;i++)tick(1/60)},free=(x,z)=>!blocked[cj(z)*GX+ci(x)],away=()=>{A.st='roam';A.x=17;A.z=-10;A.list=[[17,-10]];A.wait=1e9;A.path=[];A.see=0},enter=h=>{hidden=h;P.x=h.x;P.z=h.z;P.y0=P.yaw=Math.atan2(-(h.ox-h.x),-(h.oz-h.z));P.breath=1;P.danger=0;G.heat=0;uiHide()},
W=PY,RH=hides.find(h=>h.t=='ride'),stand=()=>{hidden=null;uiHide();P.x=-12.5;P.z=-13.3;P.yaw=0;P.pitch=0},ride=()=>{stand();target=findTarget();act()},cam_=()=>[cam.position.x,cam.position.y,cam.position.z],
join=(u=0)=>{const w=PY.way(G.ps+2+u);P.x=w[0];P.z=w[1];return w};`;
const run = (code, r, l) => p.evaluate(q => __e(q), `(()=>{${START(r, l)}${code}})()`);

/* the place */
const ON = `const S0=[ci(P.x),cj(P.z)],seen=new Set([S0+'']),q=[S0];while(q.length){const[i,j]=q.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=i+a,v=j+b,k=u+','+v;if(u<0||v<0||u>=GX||v>=GZ||blocked[v*GX+u]||seen.has(k))continue;seen.add(k);q.push([u,v])}}const on=(x,z)=>seen.has(ci(x)+','+cj(z));`;
test('place: round 4 is the carnival, every other round keeps its own place, and nothing is left behind', async () => {
  const o = await run(`const out=[];for(const k of[3,0,3,1,3,2,3,4,3,0,4]){cr=k;world();reset();out.push([k,town.visible,DK[1].visible,DK[2].visible,DK[3].visible,solids.length,hides.filter(hon).length,houses.length,doors.length,blocked.reduce((a,b)=>a+b,0),PY.para.visible,PY.rope.visible,tarp.filter(g=>g.visible).length,bulbs.visible]);if(k==3){parada();for(let i=0;i<90;i++)paraTick(1/30,i/30);G.rd=9}}return out`);
  const f = {}; for (const q of o) { const k = q[0]; assert.deepEqual(q.slice(1, 5), [k == 0, k == 1, k == 2, k == 3], 'round ' + (k + 1)); assert.deepEqual(q.slice(10, 12), [false, true]); assert.equal(q[12], k == 0 ? 1 : 0); assert.equal(q[13], false); if (f[k]) assert.deepEqual(q, f[k]); f[k] = q }
});
test('place: 48 hiding spots, everything can be reached, nothing overlaps, nowhere to get stuck', async t => {
  const o = await run(`nav();${ON}const bad=[];for(const h of hides.filter(hon)){const w=path(P.x,P.z,h.ox,h.oz).at(-1);if(!on(h.ox,h.oz)&&(!w||hyp(w[0]-h.ox,w[1]-h.oz)>.6))bad.push([h.n,h.ox,h.oz])}for(const[n,l]of[['point',POINTS],['item',COIN],['Marites',PY.walk],['intro',PY.start.l],['next',PY.start.n],['door',PY.rooms[0].outs],['wheel',[...PY.outs,PY.wait]],['Mars',[[0,-16]]],['win',[[0,-9.4]]],['Buboy',[[1.5,-14],[3.4,-16.2]]]])for(const o of l)if(!on(o[0],o[1]))bad.push([n,o[0],o[1]]);
   let pocket=0;for(let i=0;i<GX*GZ;i++)if(!blocked[i]&&!seen.has(i%GX+','+(i/GX|0)))pocket++;const over=[];solids.forEach((a,i)=>solids.slice(0,i).forEach(b=>{const k=[a.k,b.k];if(k.some(k=>['rail','mars','stage','riles'].includes(k))||a.k==b.k)return;const x=Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0),z=Math.min(a.z1,b.z1)-Math.max(a.z0,b.z0);if(x>.03&&z>.03)over.push([...k,a.x0,a.z0])}));
   const C=[...seen].map(k=>{const[i,j]=k.split(',').map(Number);return[px(i),pz(j)]}).filter((_,i)=>i%5==0),near_=C.map(c=>Math.min(...hides.filter(hon).map(h=>hyp(h.ox-c[0],h.oz-c[1]))));return{hides:hides.filter(hon).length,bad,over,pocket,near:near_.reduce((a,b)=>a+b)/near_.length,worst:Math.max(...near_)}`);
  t.diagnostic(JSON.stringify(o)); assert.deepEqual(o.bad, []); assert.deepEqual(o.over, []); assert.equal(o.pocket, 0); assert.equal(o.hides, 48); assert.ok(o.near < 3.3); assert.ok(o.worst < 10);
});
test('horror house: three ways out, and it still has two when any one is blocked', async () => {
  const o = await run(`const r=PY.rooms[0],out=[];for(const e of r.outs){const d=e[2],s={x0:d.x-.9,x1:d.x+.9,z0:d.z-.9,z1:d.z+.9,see:true};solids.push(s);nav();out.push(...r.outs.filter(q=>q!=e).map(q=>{const w=path(13.7,-.6,q[0],q[1]).at(-1);return!!w&&hyp(w[0]-q[0],w[1]-q[1])<.8}));solids.pop()}nav();return out`); assert.deepEqual(o, Array(6).fill(true));
});
test('horror house: dark inside; with the flashlight off she has to come closer to notice you', async () => {
  const o = await run(`const far=l=>{let mx=0;for(let d=2;d<26;d+=.5){A.see=0;A.st='look';A.wait=9;A.stun=0;A.dis=0;P.x=14;P.z=-2.1;A.x=14;A.z=-2.1-d;A.yaw=0;P.lamp=l;const S2=[...solids];solids.length=0;nenaTick(1/60);solids.push(...S2);if(A.vis)mx=d}return mx};away();const out={on:far(true),off:far(false)};P.x=0;P.z=9;out.street=dark();P.x=14;P.z=-2;P.lamp=true;out.in_=dark();away();P.x=0;P.z=9;step(60);const h0=hemi.intensity;P.x=14;P.z=-2;step(90);out.dim=hemi.intensity/h0;return out`);
  assert.equal(o.street, false); assert.equal(o.in_, true); assert.ok(o.off < o.on * .65 && o.off > 3, JSON.stringify(o)); assert.ok(o.dim < .65, o.dim);
});

/* start */
test('start: tap Round 4, watch her arrive, and play, on a phone', async () => {
  const q = await open(b, s.url, { ...ui, tb: 5 }); const mode = m => q.waitForFunction(m => __e('mode') == m, m, { timeout: 20000 });
  await q.locator('#rds button').nth(3).tap(); assert.equal(await q.evaluate(() => __e('DK[3].visible&&!town.visible')), true); await q.locator('#rds button').nth(3).tap();
  await mode('story'); assert.match(await q.locator('#sy').textContent(), /perya/); await q.waitForTimeout(500); await q.locator('#story').tap({ position: { x: 60, y: 40 } }); await mode('cut'); await q.waitForFunction(() => __e('mode') != 'cut', null, { timeout: 20000 });
  assert.match(await q.locator('#hint').textContent(), /Round 4.*Ferris wheel/); await q.waitForFunction(() => !document.getElementById('hx').disabled); await q.locator('#hx').tap(); await mode('play');
  const o = await q.evaluate(() => __e("({gate:P.z>14&&Math.abs(P.x)<3,free:!blocked[cj(P.z)*GX+ci(P.x)],goal:$('goal').textContent,lamp:$('lamp').offsetWidth>0})"));
  assert.ok(o.gate && o.free && o.lamp, JSON.stringify(o)); assert.match(o.goal, /Paparating/); assert.deepEqual(q.errors, []); await q.context().close();
});
test('start: she arrives without crossing anything, in full view, and there is time to hide', async () => {
  const o = await run(`const bad=[];reset();mode='cut';G.ct=0;const ms=[],rc=new T.Raycaster(),r=[];DK[3].updateMatrixWorld(true);DK[3].traverse(m=>{if(m.isMesh&&m.visible)ms.push(m)});for(let i=0;i<160&&mode=='cut';i++){tick(1/60);const x=A.x,z=A.z;if(solids.some(s=>x>s.x0-.2&&x<s.x1+.2&&z>s.z0-.2&&z<s.z1+.2))bad.push([x,z]);if(i<105)continue;cam.updateMatrixWorld();const v=new T.Vector3(A.x,1.5,A.z).sub(cam.position),l=v.length();rc.set(cam.position,v.normalize());rc.far=l-.4;r.push(rc.intersectObjects(ms,false).length)}
   const out=[];for(const i of hides.map((h,i)=>[hyp(h.ox-PY.start.p[0],h.oz-PY.start.p[1]),i]).sort((a,b)=>a[0]-b[0]).slice(0,4)){for(const l of[0,1,2]){setLv(l);reset();mode='play';G.sn=1e9;G.pl=[];const h=hides[i[1]];let t=0;const D={x:P.x,z:P.z,yaw:0,path:[],re:0};while(t<14&&mode=='play'){if(!hidden){walkTo(D,h.ox,h.oz,5,1/30);P.x=D.x;P.z=D.z;if(hyp(D.x-h.ox,D.z-h.oz)<.8&&t>.5)enter(h)}inp.breath=!!hidden&&nd()<3.6;tick(1/30);t+=1/30}out.push([l,h.n,mode,A.st=='chase'])}}inp.breath=false;setLv(1);return{bad,view:[r.length>20,Math.max(...r)],out}`);
  assert.deepEqual(o.bad, []); assert.deepEqual(o.view, [true, 0]); for (const q of o.out) assert.deepEqual(q.slice(2), ['play', false], JSON.stringify(o.out));
});
test('opening: built ahead of time, but not for someone who has not reached round 4', async () => {
  const q = await open(b, s.url, { ...ui, tb: 2 }); await q.waitForFunction(() => __e('!!SK&&!!MK'), null, { timeout: 15000 }); await q.waitForTimeout(1100); assert.equal(await q.evaluate(() => __e('!!PY')), false);
  const o = await q.evaluate(() => __e("(()=>{SV.tb=3;warmUp();const a=!!PY,k=PY;cr=3;world();return[a,k==PY,DK[3].visible]})()")); assert.deepEqual(o, [true, true, true]); assert.deepEqual(q.errors, []); await q.context().close();
});

/* Ferris wheel */
test('ride: the button says Sumakay with its own icon, only near the wheel, and only in round 4', async () => {
  const o = await run(`away();stand();const t=()=>{const q=findTarget();return!!q&&q.o==RH},out={};out.near=t();step(8);out.btn=$('act').textContent;out.icon=$('act').innerHTML.includes('M24 6v12');P.yaw=PI;out.behind=t();P.yaw=0;P.z=-9.5;out.far=t();P.z=-13.3;G.sagad=true;out.sagad=t();G.sagad=false;return out`);
  assert.deepEqual(o, { near: true, btn: 'Sumakay', icon: true, behind: false, far: false, sagad: false });
  for (const r of [0, 1, 2, 4]) assert.equal(await run(`return hides.filter(h=>h.t=='ride').length`, r), 0);
});
test('ride: one full turn in 12 seconds, smooth all the way, up to the top and back to the ground', async t => {
  const o = await run(`away();const a0=W.ang;ride();const out={on:riding()};let y=0,jump=0,n=0,sub=[],prev=null;while(riding()&&n<900){step();n++;const c=cam_();if(prev)jump=Math.max(jump,hyp(c[0]-prev[0],c[1]-prev[1],c[2]-prev[2]));prev=riding()?c:prev;y=Math.max(y,c[1]);const s=$('sub').textContent;if(/Bababa/.test(s)&&!sub.includes(s))sub.push(s)}step();const c=cam_();return{...out,s:n/60,y,jump,land:hyp(c[0]-prev[0],c[1]-prev[1],c[2]-prev[2]),sub:sub.length,first:sub[0],free:free(P.x,P.z),btn:$('pad').className,rd:Math.round(G.rd)}`);
  t.diagnostic(JSON.stringify(o)); assert.equal(o.on, true); assert.ok(Math.abs(o.s - 12) < .15); assert.ok(o.y > 10 && o.y < 13); assert.ok(o.jump < .2, 'jump ' + o.jump); assert.equal(o.sub, 6); assert.equal(o.first, 'Bababa ka na. 6 segundo pa.'); assert.equal(o.free, true); assert.equal(o.btn, ''); assert.equal(o.rd, 30);
});
test('ride: the seat you take is the lowest one, wherever the wheel has stopped', async () => {
  const o = await run(`away();const bad=[];for(let k=0;k<24;k++){W.ang=k*.27;G.rd=G.t=0;G.hot=false;ride();const q=W.ang+G.rt.i*PI/4-PI/2,y=Math.sin(q);if(y>-.92)bad.push([k,y]);while(riding())tick(1/20)}return bad`); assert.deepEqual(o, []);
});
test('ride: she cannot catch, peek at, hear or see you, and it does not get hot', async () => {
  const o = await run(`const out=[];for(const lv_ of[0,1,2]){setLv(lv_);for(const saw of[false,true]){reset();mode='play';G.intro=false;A.first=false;G.pl=[];G.fire=G.amp=1e9;G.sn=0;G.heat=.9;A.x=-12.5;A.z=-10.1;A.wait=0;stand();if(saw){A.st='chase';A.vis=true;A.x=-12.5;A.z=-9.5;A.lost=0}else{A.st='look';A.vis=false;A.list=[[-12.5,-12.7]]}act_();let su=0,d=0;while(riding()&&mode=='play'){tick(1/60);su=su||A.su&&A.su.k=='silip';d=Math.max(d,P.danger)}out.push([mode,!!su,d,G.heat<.5])}}setLv(1);return out;function act_(){target=findTarget();act()}`);
  for (const q of o) assert.deepEqual(q, ['play', false, 0, true]);
});
test('ride: if she saw you get on she waits at the bottom, and you get a moment to run', async () => {
  const o = await run(`stand();A.st='chase';A.x=-12.5;A.z=-8.5;A.vis=true;A.lost=0;A.wait=0;target=findTarget();act();const out={ban:$('banner').textContent,saw:A.saw};step(400);out.at=hyp(A.x-W.wait[0],A.z-W.wait[1])<.8;out.st=A.st;while(riding())step();out.land=[A.st,$('banner').textContent,A.stun>.5,mode];out.d=nd();const s0=JSON.stringify([P,A]);out.ways=0;for(const g of POINTS.filter(q=>hyp(q[0]+12.5,q[1]+13)>7)){[P,A]=JSON.parse(s0);mode='play';G.done=false;G.dz=null;let t=0;const D={x:P.x,z:P.z,yaw:0,path:[],re:0};while(t<3&&mode=='play'){walkTo(D,g[0],g[1],7.7,1/60);P.x=D.x;P.z=D.z;tick(1/60);t+=1/60}if(mode=='play')out.ways++;else lightsOn()}out.after=out.ways>=5?'play':'only '+out.ways;return out`);
  assert.deepEqual(o.land, ['chase', 'Inabangan ka niya! Takbo!', true, 'play']); assert.equal(o.ban, 'Nakita ka niyang sumakay!'); assert.ok(o.saw && o.at); assert.equal(o.st, 'chase'); assert.ok(o.d > 1.9, o.d); assert.equal(o.after, 'play');
});
test('ride: if she did not see you, she keeps searching and you walk off unseen', async () => {
  const o = await run(`away();ride();const b_=$('banner').textContent;while(riding())step();return[b_,A.st,A.saw,mode,/Nakababa/.test($('sub').textContent)]`); assert.deepEqual(o, ['Sakay na!', 'roam', false, 'play', true]);
});
test('ride: not while she is right behind you, and not again until the wheel has rested', async () => {
  const o = await run(`stand();A.st='chase';A.x=-12.5;A.z=-11;A.stun=9;target=findTarget();act();const out=[!!hidden,$('sub').textContent];away();A.stun=0;ride();while(riding())step();stand();target=findTarget();act();out.push(!!hidden,/^Hindi pa puwede\. (29|30) segundo pa\.$/.test($('sub').textContent));step(60*30+5);stand();target=findTarget();act();out.push(riding());return out`);
  assert.deepEqual(o, [false, 'Ang lapit niya! Lumayo ka muna!', false, true, true]);
});
test('ride: works even when you are too hot to hide, and cools you down', async () => {
  const o = await run(`away();G.hot=true;G.heat=.95;ride();const a=riding();while(riding())step();return[a,G.hot,G.heat<.1]`); assert.deepEqual(o, [true, false, true]);
});
test('ride: from the top you can look all around and see where she is', async () => {
  const o = await run(`away();A.x=-2;A.z=4;ride();step(360);P.yaw=9;P.pitch=-9;step();const a=[+(P.yaw-P.y0).toFixed(2),+P.pitch.toFixed(2)];P.yaw=P.y0+.45;P.pitch=-.4;step();cam.updateMatrixWorld();const v=new T.Vector3(A.x,1,A.z).project(cam);const ms=[],rc=new T.Raycaster();DK[3].updateMatrixWorld(true);DK[3].traverse(m=>{if(m.isMesh&&m.visible&&!m.material.transparent)ms.push(m)});const d=new T.Vector3(A.x,1.6,A.z).sub(cam.position),l=d.length();rc.set(cam.position,d.normalize());rc.far=l-.5;return{a,x:Math.abs(v.x),y:Math.abs(v.y),z:v.z,hit:rc.intersectObjects(ms,false).length,out:$('act').disabled,breath:$('breath').hidden}`);
  assert.deepEqual(o.a, [1.2, -.9]); assert.ok(o.x < 1 && o.y < 1 && o.z < 1, JSON.stringify(o)); assert.equal(o.hit, 0); assert.equal(o.out, true); assert.equal(o.breath, true);
});
test('ride: nothing blocks the view out of the seat, all the way round', async () => {
  const o = await run(`away();ride();const ms=[W.gons],rc=new T.Raycaster(),bad=[];DK[3].traverse(m=>{if(m.isMesh&&m!=W.gons&&m.visible&&!m.material.transparent)ms.push(m)});for(let n=0;n<700&&riding();n++){step();if(n<60||n>660||n%20)continue;DK[3].updateMatrixWorld(true);let k=0;for(const a of[-.6,-.3,0,.3,.6]){const y=P.y0+a;rc.set(cam.position,new T.Vector3(-Math.sin(y),0,-Math.cos(y)));rc.far=1;if(!rc.intersectObjects(ms,false).length)k++}if(k<3)bad.push([n,k])}return bad`); assert.deepEqual(o, []);
});
test('ride: SAGAD MODE, a brownout, Buboy, the finish and a new game while you are up there', async () => {
  const o = await run(`const out={};away();ride();step(300);sagad();let n=0;while(riding()&&n++<900)step();out.sagad=[mode,A.st,free(P.x,P.z),P.lamp];reset();mode='play';G.intro=false;A.first=false;G.pl=[];G.sn=G.fire=G.amp=1e9;away();ride();step(200);patay();step(300);out.dark=[riding(),mode];while(riding())step();out.dark.push(free(P.x,P.z));G.bo=0;
   reset();mode='play';G.intro=false;A.first=false;G.pl=[];G.sn=G.fire=G.amp=1e9;away();bub();BO.st='follow';BO.t=0;BO.wh=9;ride();step(400);out.boy=[riding(),mode,A.saw];while(riding())step();
   reset();mode='play';G.intro=false;A.first=false;G.pl=[];G.sn=G.fire=G.amp=1e9;away();ride();step(200);G.t=179.99;step(3);out.win=[mode,!!hidden,P.x,P.z,+cam.position.y.toFixed(1)];
   reset();mode='play';G.intro=false;A.first=false;away();ride();step(200);reset();mode='play';step(2);out.again=[!!hidden,!!G.rt,G.rd||0,+cam.position.y.toFixed(1)];return out`);
  assert.deepEqual(o, { sagad: ['play', 'chase', true, true], dark: [true, 'play', true], boy: [true, 'play', false], win: ['win', false, 0, -9.4, 1.6], again: [false, false, 0, 1.6] });
});
test('ride: getting off never drops you on top of her or into something, wherever she stands', async () => {
  const o = await run(`const bad=[];for(const[x,z]of[...W.outs,W.wait,[-12.5,-12.2],[-14,-13],[-11,-12.8]]){G.rd=0;away();ride();step(700);A.x=x;A.z=z;A.wait=9;A.st='roam';A.dis=9;let m=0;while(riding()&&m++<60){A.x=x;A.z=z;step()}if(nd()<1.2||!free(P.x,P.z)||mode!='play')bad.push([x,z,nd(),mode]);mode='play';G.done=false}return bad`); assert.deepEqual(o, []);
});
test('wheel and carousel keep turning on their own, seats hang straight, and a brownout only dims the lights', async () => {
  const o = await run(`away();const a=W.ang;step(60);const out=[W.ang>a];const m=new T.Matrix4(),v=new T.Vector3(),bad=[];for(let i=0;i<8;i++){W.gons.getMatrixAt(i,m);const e=m.elements;if(Math.abs(e[0]-1)>1e-6||Math.abs(e[5]-1)>1e-6||e[13]<1.4)bad.push(i)}out.push(bad.length);let g;DK[3].traverse(o=>{if(o.isMesh&&o.material.isMeshBasicMaterial&&o.material.vertexColors&&o.material.side==2)g=o});const c=()=>+g.material.color.r.toFixed(2);out.push(c());patay();step(5);out.push(c(),P.lamp);step(620);out.push(c(),P.lamp);return out`); assert.deepEqual(o, [true, 0, 1, .18, false, 1, true]);
});

/* the parade */
test('parade: once in every schedule, the last thing before SAGAD MODE, and only here', async () => {
  const o = await run(`const out=[];for(let i=0;i<150;i++){const p=plan(),k=p.findIndex(q=>q[2]==parada);out.push([p.filter(q=>q[2]==parada).length,k==p.length-2,p[k][0]])}return out`); for (const q of o) { assert.deepEqual(q.slice(0, 2), [1, true]); assert.ok(q[2] >= 108 && q[2] <= 140, q[2]) }
  for (const r of [0, 1, 2, 4]) assert.equal(await run(`let n=0;for(let i=0;i<30;i++)n+=plan().filter(q=>q[2]==parada).length;return n`, r), 0);
});
test('parade: six mascots come in through the gate and circle the carousel without entering anything', async () => {
  const o = await run(`away();P.x=-17;P.z=19;parada();const bad=new Set(),first=[];let jump=0,rope=[W.rope.visible],pv=null,near_=99;for(let i=0;i<60*44;i++){step();const q=W.men.map(m=>[m.m.position.x,m.m.position.z]);if(!i)first.push(Math.min(...q.map(e=>e[1])));if(pv)q.forEach((e,k)=>jump=Math.max(jump,hyp(e[0]-pv[k][0],e[1]-pv[k][1])));pv=q;if(i%10==0)for(const e of q)for(const s of solids){if(s.open||s.k=='rail'||s.k=='kabayo')continue;if(hyp(e[0]-clamp(e[0],s.x0,s.x1),e[1]-clamp(e[1],s.z0,s.z1))<.3)bad.add(s.k+e.map(v=>v.toFixed(1)))}if(i>1500)for(const e of q)near_=Math.min(near_,hyp(e[0],e[1]+2))}rope.push(W.rope.visible);return{n:W.men.length,bad:[...bad],first:first[0],jump,rope,near_,vis:W.para.visible}`);
  assert.equal(o.n, 6); assert.deepEqual(o.bad, []); assert.ok(o.first > 21); assert.ok(o.jump < .06, o.jump); assert.deepEqual(o.rope, [false, true]); assert.ok(o.near_ > 3.3, o.near_); assert.equal(o.vis, true);
});
const PIN = `parada();for(let i=0;i<60*14;i++){P.x=-17;P.z=19;A.wait=1e9;tick(1/60)}`;
test('parade: walking in the middle, she looks right at you and notices nothing; beside it, behind it or without it she does', async () => {
  const o = await run(`away();${PIN}const go=(u,side,n=150)=>{hidden=null;mode='play';A.st='roam';A.see=0;A.stun=0;A.dis=0;A.wait=1e9;P.run=false;let v=0,c=0;for(let i=0;i<n;i++){const w=join(u);P.x-=w[3]*side;P.z+=w[2]*side;A.x=w[0]+w[2]*4.5-w[3]*0;A.z=w[1]+w[3]*4.5;A.yaw=Math.atan2(P.x-A.x,P.z-A.z);A.dis=0;tick(1/60);v+=!!A.vis;c=c||A.st=='chase';if(c)break}A.st='roam';A.stun=0;return[v>0,!!c]};return{mid:go(0,0),back:go(-1.5,0),out:go(0,2.4),behind:go(-4.2,0)}`);
  assert.deepEqual(o.mid, [false, false]); assert.deepEqual(o.back, [false, false]); assert.deepEqual(o.out, [true, true]); assert.deepEqual(o.behind, [true, true]);
});
test('parade: you must keep walking with it; standing still leaves you behind, running gives you away', async () => {
  const o = await run(`away();${PIN}for(let i=0;i<20;i++){join();step()}const a=!!G.pin;let t=0;while(G.pin&&t++<600)step();const left=t/60;for(let i=0;i<20;i++){join();step()}const c=!!G.pin;inp.run=true;inp.mz=-1;P.sta=1;P.wind=0;let r=0;while(G.pin&&r++<60)step();inp.run=false;inp.mz=0;return[a,left>.5&&left<3,c,r<=2]`); assert.deepEqual(o, [true, true, true, true]);
});
test('parade: a normal walk is enough to stay inside for half a minute', async () => {
  const o = await run(`away();${PIN}join();let in_=0,n=0;for(let i=0;i<60*30;i++){A.wait=1e9;const w=PY.way(G.ps+2.1),dx=w[0]-P.x,dz=w[1]-P.z,l=hyp(dx,dz);P.yaw=Math.atan2(-dx,-dz);inp.mz=-Math.min(1,l*1.6);tick(1/60);n++;in_+=!!G.pin}inp.mz=0;return in_/n`); assert.ok(o > .97, o);
});
test('parade: if she is already chasing you, joining it shakes her off only when she is not close', async () => {
  const o = await run(`away();${PIN}const go=d=>{mode='play';G.done=false;join();const w=join();A.x=w[0]+w[2]*d;A.z=w[1]+w[3]*d;A.st='chase';A.lost=0;A.stun=0;A.lg=null;A.yaw=Math.atan2(P.x-A.x,P.z-A.z);A.dis=0;step(1);return A.vis};const S2=solids.splice(0);const o=[go(3),go(9)];solids.push(...S2);return o`); assert.deepEqual(o, [true, false]);
});
test('parade: Buboy and Marites do not notice you in it either, and walking makes no noise', async () => {
  const o = await run(`away();${PIN}for(let i=0;i<10;i++){join();step()}const w=join();bub();BO.st='roam';BO.see=.9;BO.wait=9;BO.x=w[0]+w[2]*3;BO.z=w[1]+w[3]*3;BO.yaw=Math.atan2(P.x-BO.x,P.z-BO.z);const S2=solids.splice(0);boy(1/60);const b_=BO.see<.9;mar();const m=npcs[4];m.x=BO.x;m.z=BO.z;m.g.rotation.y=BO.yaw;m.ry=BO.yaw;m.wt=9;G.mar=-1;marites(1/60);const c=m.point>0;A.st='roam';A.x=P.x+3;A.z=P.z;A.hc=0;A.stun=0;hear(false);const h=A.st;G.pin=false;marites(1/60);const d=m.point>0;solids.push(...S2);return[b_,c,h,d]`); assert.deepEqual(o, [true, false, 'roam', true]);
});
test('parade: nobody walks through anybody: mascots make room for you, Mars, Buboy and Marites', async () => {
  const o = await run(`away();${PIN}bub();mar();const r={};for(const[k,f]of Object.entries({you:(x,z)=>{P.x=x;P.z=z},mars:(x,z)=>{A.x=x;A.z=z;A.wait=1e9},boy:(x,z)=>{BO.x=x;BO.z=z;BO.wait=1e9;BO.st='roam'},marites:(x,z)=>{npcs[4].x=x;npcs[4].z=z;npcs[4].wt=1e9;G.mar=1e9}})){let mn=9;P.x=-17;P.z=19;A.x=17;A.z=-10;BO.x=17;BO.z=17;npcs[4].x=-17;npcs[4].z=12;const w=PY.way(G.ps+8);for(let i=0;i<60*7;i++){A.st='roam';A.stun=0;A.wait=1e9;A.dis=99;f(w[0]-w[3]*.5,w[1]+w[2]*.5);paraTick(1/60,i/60);const[x,z]=[w[0]-w[3]*.5,w[1]+w[2]*.5];if(i>30)mn=Math.min(mn,...W.men.map(m=>hyp(m.m.position.x-x,m.m.position.z-z)))}r[k]=+mn.toFixed(2)}return r`);
  for (const k in o) assert.ok(o[k] > .55, k + ' ' + JSON.stringify(o));
});
test('parade: in SAGAD MODE they panic and run, and no longer hide you; a new game starts without them', async () => {
  const o = await run(`away();${PIN}join();step(2);const a=!!G.pin,s0=G.ps;sagad();A.x=17;A.z=-10;A.stun=99;join();step(30);const c=!!G.pin,v=(G.ps-s0)*2;reset();mode='play';step(2);return[a,c,v>3.6,W.para.visible,W.rope.visible,G.ps==null,$('hide').className]`); assert.deepEqual(o, [true, false, true, false, true, true, '']);
});
test('parade: hiding from inside it, getting caught beside it and winning during it all behave', async () => {
  const o = await run(`away();${PIN}join();step(3);const h=hides[0];enter(h);step(3);const a=[!!G.pin,$('hide').className.includes('para'),$('hide').style.opacity];hidden=null;uiHide();join();step(2);G.pal=1;const m0=W.men.map(m=>m.m);caught();const close=m0.filter(m=>m.visible&&hyp(m.position.x-P.x,m.position.z-P.z)<3.4).length;for(let i=0;i<200&&mode=='caught';i++)tick(1/60);sg.p=sg.c;note();for(let i=0;i<110;i++)tick(1/60);const back=[mode,m0.every(m=>m.visible)];away();A.stun=9;G.t=179.99;step(3);return{a,close,back,win:mode,ban:$('hide').style.opacity}`);
  assert.deepEqual(o, { a: [false, false, '1'], close: 0, back: ['play', true], win: 'win', ban: '0' });
});
test('small map: the carnival, the wheel, the mascots, and her face while you ride', async () => {
  const o = await run(`away();mapBase();const k=mKey,c=mBase.getContext('2d'),px_=(x,z)=>[...c.getImageData((x+BX+MO)*MQ,(z+BZ+MO)*MQ,1,1).data].slice(0,3).join();const out={col:new Set([px_(0,-5),px_(14.6,-6.4),px_(0,8),px_(-12.5,-16),px_(-3,-19)]).size};cr=0;world();reset();mapBase();out.other=mKey!=k;cr=3;world();reset();mode='play';G.intro=false;A.first=false;G.pl=[];away();A.dis=9;let n=0;const f=mc.drawImage.bind(mc);mc.drawImage=(...a)=>{if(a[0]==mFace)n++;return f(...a)};stand();mini(1);out.before=n;ride();step(30);n=0;mini(1);out.riding=n>0;parada();step(5);mini(2);delete mc.drawImage;return out`);
  assert.ok(o.col >= 4, o.col); assert.equal(o.other, true); assert.equal(o.before, 0); assert.equal(o.riding, true);
});

/* hiding */
test('hiding: from every spot you can see out, nothing sits in front of your eyes', async () => {
  const o = await run(`away();const bad=[],rc=new T.Raycaster(),ms=[];DK[3].updateMatrixWorld(true);DK[3].traverse(m=>{if(m.isMesh&&m.visible&&!m.material.transparent)ms.push(m)});hides.forEach((h,i)=>{if(h.t=='ride')return;enter(h);step(1);cam.updateMatrixWorld();let open_=0;for(const a of[-.5,-.25,0,.25,.5]){const y=P.y0+a;rc.set(cam.position,new T.Vector3(-Math.sin(y),0,-Math.cos(y)));rc.far=1;if(!rc.intersectObjects(ms,false).length)open_++}if(open_<4)bad.push([i,h.n,h.x,h.z,open_])});hidden=null;return bad`); assert.deepEqual(o, []);
});
test('hiding: every spot has its button, and each kind its own view', async () => {
  const o = await run(`away();const L=[],bg=new Set();for(const h of hides){hidden=null;uiHide();P.x=h.ox;P.z=h.oz;P.yaw=Math.atan2(-(h.x-P.x),-(h.z-P.z));step(1);const t=findTarget();if(!t||t.t!='hide')L.push([h.n,h.x,h.z,t&&t.t]);enter(h);const g=getComputedStyle($('hide')).backgroundImage;bg.add(g);if(!g.includes('gradient'))L.push(h.n)}hidden=null;uiHide();return{L,n:bg.size}`); assert.deepEqual(o.L, []); assert.ok(o.n >= 5, o.n);
});
test('hiding: silip is survivable in every spot of the carnival, at every level of anger', async () => {
  const one = al => run(`const bad=[];for(const[i,h]of hides.entries()){if(h.t=='ride')continue;mode='play';G.done=false;enter(h);G.heat=.2;G.guest=G.t=0;G.ang=[0,30,60,90][${al}];G.al=${al};A.stun=0;A.st='look';const q=POINTS.filter(q=>hyp(q[0]-h.ox,q[1]-h.oz)>6).sort((a,b)=>hyp(a[0]-h.ox,a[1]-h.oz)-hyp(b[0]-h.ox,b[1]-h.oz))[0];A.x=q[0];A.z=q[1];suStart('silip');let w=0,ph=0;for(let k=0;k<1500&&mode=='play'&&(A.su||w++<200);k++){inp.breath=nd()<3.5;tick(1/30);ph=ph||A.su&&A.su.ph}if(mode!='play'||!hidden||!ph)bad.push([h.n,i,mode,!!hidden,ph])}inp.breath=false;hidden=null;return bad`);
  for (let al = 0; al < 4; al++) assert.deepEqual(await one(al), [], 'anger ' + al);
});

/* Mars in the carnival */
test('trail: in a chase she follows your running, not your walking', async () => {
  assert.deepEqual(await run(`hidden=null;P.run=1;const a=trail(3),c=trail(12);P.run=0;return[a,trail(3),c]`), [true, false, false]);
});
test('speed: on no level is she faster than you can run', async () => {
  for (const l of [0, 1, 2]) for (const r of [3]) { const v = await run(`let mx=0;for(const a of[0,30,60,90]){G.ang=a;G.al=[0,30,60,90].indexOf(a);A.stun=0;A.lg=null;G.t=150;A.mad=.35;A.st='chase';A.run=9;A.lost=0;A.x=0;A.z=-6;P.x=0;P.z=-14;A.lx=0;A.lz=-14;A.path=[];nenaTick(1/60);mx=Math.max(mx,A.v)}return mx`, r, l); assert.ok(v > 5 && v < 7.7, 'level ' + l + ': ' + v) }
});
test('chase: she runs to where you are heading, only in round 4, and never through a wall', async () => {
  const one = r => run(`const S2=solids.splice(0);blocked.fill(0);P.x=0;P.z=0;A.x=0;A.z=8;A.st='chase';A.lost=0;A.stun=0;A.lg=null;A.dis=0;A.pv=null;for(let i=0;i<45;i++){P.x+=5/60;nenaTick(1/60)}const a=Math.atan2(A.yaw?Math.sin(A.yaw):0,-Math.cos(A.yaw)),to=Math.atan2(P.x-A.x,A.z-P.z);solids.push(...S2);nav();return+(a-to).toFixed(2)`, r);
  const a = await one(3), c = await one(4); assert.ok(a > .15, 'lead ' + a); assert.ok(c < .1, 'other rounds ' + c);
  assert.equal(await run(`let bad=0;for(let n=0;n<25;n++){const o=pick(POINTS),q=pick(POINTS);if(hyp(o[0]-q[0],o[1]-q[1])<3)continue;mode='play';G.done=false;P.x=o[0];P.z=o[1];A.x=q[0];A.z=q[1];A.st='chase';A.lost=0;A.stun=0;A.pv=null;A.lg=null;A.path=[];A.re=0;const D={x:P.x,z:P.z,yaw:0,path:[],re:0},g=pick(POINTS);for(let i=0;i<150&&mode=='play';i++){walkTo(D,g[0],g[1],5,1/30);P.x=D.x;P.z=D.z;tick(1/30);if(solids.some(s=>!s.open&&A.x>s.x0+.02&&A.x<s.x1-.02&&A.z>s.z0+.02&&A.z<s.z1-.02))bad++}}return bad`), 0);
});
test('surprises: she can wait outside the horror house door, never inside it or in a wall', async () => {
  const o = await run(`const k=new Set(),bad=[],r=PY.rooms[0];for(const from of[[0,-9.8],[0,9],[8.2,-1.6],[16,6.4]]){reset();mode='play';G.intro=false;A.first=false;G.pl=[];G.fire=G.amp=1e9;P.x=13.7;P.z=-.6;push3();A.st='look';A.x=from[0];A.z=from[1];A.dis=1e9;if(inH()!=r)bad.push('room');suStart('abang');k.add(A.su.k);const o=A.su.o;for(let i=0;i<900&&A.su&&!A.su.ph;i++){A.vis=false;A.dis=1e9;tick(1/30)}if(!A.su||!A.su.ph||hyp(A.x-o[0],A.z-o[1])>1||!free(A.x,A.z))bad.push([from,A.x,A.z,mode])}return{k:[...k],bad}`); assert.deepEqual(o, { k: ['abang'], bad: [] });
});
test('falling: 400 slips anywhere in the carnival, normal and SAGAD size, she never lies inside a wall', async t => {
  const o = await run(`const v=new T.Vector3(),W_=solids.filter(s=>s.see),skip=new Set([nm.cone]);nm.li.traverse(o=>skip.add(o));const deep=()=>{nm.updateMatrixWorld(true);let mx=0;nm.traverse(o=>{if(!o.isMesh||skip.has(o)||o.material.transparent)return;for(let q=o;q&&q!=sc;q=q.parent)if(!q.visible)return;const n=o.geometry.attributes.position,st=Math.max(1,n.count/90|0);for(let i=0;i<n.count;i+=st){v.fromBufferAttribute(n,i).applyMatrix4(o.matrixWorld);if(v.y>2.1||v.y<.02)continue;for(const s of W_)if(v.x>s.x0&&v.x<s.x1&&v.z>s.z0&&v.z<s.z1)mx=Math.max(mx,Math.min(v.x-s.x0,s.x1-v.x,v.z-s.z0,s.z1-v.z))}});return mx};let n=0,bad=0;while(n<400){const i=R()*GX*GZ|0;if(blocked[i])continue;n++;nm.scale.setScalar(n%4?1.08:1.6);A.x=px(i%GX);A.z=pz(i/GX|0);A.yaw=R()*6.28;A.st='chase';A.stun=0;A.bx=null;P.x=A.x+6;P.z=A.z;stun('slip',3.4);for(let q=0;q<30;q++){T0+=1/30;nenaTick(1/30);animNena(T0,0)}if(deep()>.05)bad++}nm.scale.setScalar(1.08);return{n,bad}`); t.diagnostic(JSON.stringify(o)); assert.ok(o.bad / o.n <= .03, JSON.stringify(o));
});

/* people */
test('Marites walks her whole round of the carnival without entering anything, and still tells on you', async () => {
  const o = await run(`mar();away();enter(hides[0]);const m=npcs[4],seen=new Set();let bad=0,mv=0;for(let i=0;i<60*150;i++){G.heat=0;A.wait=1e9;const x=m.x,z=m.z;m.wt=Math.min(m.wt,.2);marites(1/60);mv=Math.max(mv,hyp(m.x-x,m.z-z));PY.walk.forEach((w,k)=>{if(hyp(m.x-w[0],m.z-w[1])<.8)seen.add(k)});if(solids.some(s=>firm(s)&&m.x>s.x0&&m.x<s.x1&&m.z>s.z0&&m.z<s.z1))bad++}hidden=null;uiHide();m.x=0;m.z=9;m.path=[];m.g.rotation.y=PI/2;m.ry=PI/2;m.wt=9;G.mar=-1;P.x=2.2;P.z=9;marites(1/60);return{seen:seen.size,all:PY.walk.length,bad,mv,tell:[$('banner').textContent,A.st,m.point>0]}`);
  assert.equal(o.seen, o.all); assert.equal(o.bad, 0); assert.ok(o.mv < .06); assert.deepEqual(o.tell, ['SUMBONG!', 'look', true]);
});
test('people: all four can be talked to, give their gift, and say where Mars is', async () => {
  const o = await run(`away();const out=[];for(const n of npcs.slice(0,4)){let ok=0;for(let a=0;a<12;a++){P.x=n.x+Math.cos(a/2)*1.3;P.z=n.z+Math.sin(a/2)*1.3;if(!free(P.x,P.z))continue;P.yaw=Math.atan2(-(n.x-P.x),-(n.z-P.z));const t=findTarget();if(t&&t.o==n)ok++}const g=[G.candy,G.peel,G.throws,G.soda].join();chat(n);$('opts').children[0].click();$('opts').children[0].click();out.push([n.id,ok>0,g!=[G.candy,G.peel,G.throws,G.soda].join(),mode]);mode='play'}const WW=new Set();for(let x=-18;x<=18;x+=1.5)for(let z=-20;z<=20;z+=1.5){A.x=x;A.z=z;WW.add(where())}return{out,W:[...WW]}`);
  assert.deepEqual(o.out.map(q => q.slice(1)), Array(4).fill([true, true, 'play'])); assert.equal(o.W.length, 11); for (const w of o.W) assert.match(w, /^nasa /);
});

/* endings, items, screen */
test('caught anywhere: she always has room to stand in front of you, and a palusot puts you back', async () => {
  const o = await run(`const bad=[];let n=0;const L=[...hides.map(h=>[h.ox,h.oz]),...POINTS,PY.start.p];for(const[x,z]of L){n++;reset();mode='play';G.intro=false;G.pal=1;P.x=x;P.z=z;P.yaw=R()*6.28;push3();A.x=x+1;A.z=z;caught();const dark=!!dark_;for(let i=0;i<200&&mode=='caught';i++)tick(1/60);if(mode!='sing'){bad.push([x,z,mode]);continue}const w=roomAt(P.yaw);if(!dark&&w<1.3)bad.push([x,z,'room '+w]);sg.p=sg.c;note();for(let i=0;i<110;i++)tick(1/60);if(mode!='play'||!DK[3].visible||town.visible)bad.push([x,z,'after',mode])}lightsOn();return{n,bad}`); assert.ok(o.n > 60); assert.deepEqual(o.bad, []);
});
test('winning: nothing stands between you and her store, Kap pops up on clear ground, and round 5 is the party', async () => {
  const o = await run(`const line=solids.filter(s=>s.k!='mars'&&s.x1>-.7&&s.x0<.7&&s.z1>-16.4&&s.z0<-8.9).map(s=>s.k),kp=solids.filter(s=>s.see&&s.k!='mars'&&s.x1>1.2&&s.x0<2&&s.z1>-12.1&&s.z0<-9.4).map(s=>s.k);G.t=179.99;tick(1/30);const m=[mode];for(let i=0;i<400&&mode=='win';i++)tick(1/60);const b_=$('banner').textContent;m.push(mode);let kap_=0;while(mode=='talk'){for(let i=0;i<20;i++)tick(1/60);kap_=kap_||kap.visible;const a=$('opts').children[0];a.click()}m.push(mode);for(let i=0;i<500&&mode=='party';i++)tick(1/60);m.push(mode);$('next').click();if(pending){const f=pending;pending=null;f()}return{line,kp,b_,m,kap_:!!kap_,cr,t:town.visible,py:DK[3].visible,cc:DK[4].visible}`);
  assert.deepEqual(o, { line: [], kp: [], b_: 'ALAS DOSE NA!', m: ['win', 'talk', 'party', 'end'], kap_: true, cr: 4, t: false, py: false, cc: true });
});
test('items: thrown ones never leave the carnival, and every item lands where you can get it', async () => {
  const o = await run(`away();const bad=[];for(let i=0;i<120;i++){const q=pick(POINTS);P.x=q[0];P.z=q[1];P.yaw=R()*6.28;P.pitch=.9;G.shot=null;G.toot=null;fling(i%2?'candy':'throws');for(let k=0;k<200&&G.shot;k++){mode='play';G.done=false;tick(1/60);if(G.shot&&(Math.abs(G.shot.x)>BX||Math.abs(G.shot.z)>BZ))bad.push([G.shot.x,G.shot.z])}if(G.shot)bad.push('still flying');A.st='roam';A.wait=1e9;mode='play';G.done=false}for(let i=0;i<40;i++){reset();for(const q of items)if(!free(q.x,q.z))bad.push([q.k,q.x,q.z])}mode='play';return bad`); assert.deepEqual(o, []);
});
test('words: round 4 talks about the carnival, and nothing about the street or the old brownout', async () => {
  const o = await run(`return JSON.stringify([RS[3],TIP[3],LN[3],PH[3].map(q=>[q[1],q[3]])])`); assert.doesNotMatch(o, /kalsada|kuryente|tindahan/i); assert.match(o, /perya/); assert.match(o, /11:57 PM/); assert.match(o, /PARADA NG MASKOT!/); assert.equal(await run(`let t='';for(let i=0;i<40&&!t;i++){const q=plan().find(e=>e[2]==patay);t=q?q[3]:''}return t`), 'PATAY ILAW! Dumilim ang perya!');
});
test('home: the carnival shows behind the menu, upright and sideways, with her in view', async () => {
  for (const [width, height] of [[390, 844], [360, 640], [844, 390], [1280, 720]]) { const q = await still(await open(b, s.url, { width, height, tb: 3 }));
    const o = await q.evaluate(() => __e("(()=>{tick(.02);cam.updateMatrixWorld();const v=new T.Vector3(A.x,1.5,A.z).project(cam),r=$('rds').getBoundingClientRect();return{x:v.x,y:(1-v.y)/2*innerHeight,top:r.top,sk:DK[3].visible,b:[...document.querySelectorAll('#rds .rp')].map(e=>e.textContent),cut:[...document.querySelectorAll('#rds button')].some(e=>e.scrollWidth>e.clientWidth+1)}})()"));
    assert.ok(Math.abs(o.x) < .9 && o.y > 0 && o.y < o.top, width + ' ' + JSON.stringify(o)); assert.equal(o.sk, true); assert.equal(o.cut, false); assert.deepEqual(o.b, ['Barangay', 'Palengke', 'Eskwelahan', 'Perya', 'Sayawan']); assert.deepEqual(q.errors, []); await q.context().close() }
});
test('speed: the carnival, parade included, is no heavier to draw than the street', async t => {
  const one = r => run(`ren.setSize(740,360,false);if(cr==3){parada();G.ps=60;paraTick(1/60,1)}const c=[],k=[];for(const q of POINTS)for(let a=0;a<6;a++){cam.position.set(q[0],1.6,q[1]);cam.rotation.set(0,a*PI/3,0);cam.updateMatrixWorld();ren.render(sc,cam);c.push(ren.info.render.calls);k.push(ren.info.render.triangles)}const av=a=>a.reduce((x,y)=>x+y)/a.length;return{calls:av(c),tris:av(k)}`, r);
  const m = await one(3), o = [await one(0)]; t.diagnostic(JSON.stringify({ m, o })); assert.ok(m.calls <= Math.min(...o.map(q => q.calls))); assert.ok(m.tris <= 1.1 * Math.max(...o.map(q => q.tris)));
});
