const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
// When she stops near you she keeps some room: never her face in your eyes, and you never look at the inside of her head
let s, b, p; const PL = ['Barangay', 'Palengke', 'Eskwelahan', 'Perya', 'Sayawan'];
before(async () => { s = await serve(); b = await launch(); p = await open(b, s.url, { width: 480, height: 270, phone: false, tb: 5 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(200) });
after(async () => { assert.deepEqual(p.errors, []); await b.close(); s.close() });
// eye(): [nearest point of her head in front of you, nearest point of any part of her]; at(): both of you on clear ground, seeing each other
const START = r => `let sd=${r * 97 + 7};const rnd=()=>(sd=sd*16807%2147483647)/2147483647,K=['slip','pick','react','tired','hit'],v=new T.Vector3(),M=[],skip=new Set([nm.cone]),headM=new Set();nm.li.traverse(o=>skip.add(o));nm.it.traverse(o=>skip.add(o));nm.hd.traverse(o=>headM.add(o));nm.traverse(o=>{if(o.isMesh&&!skip.has(o)&&!o.material.transparent)M.push(o)});
const eye=()=>{let h=9,m=9;nm.updateMatrixWorld(true);const c=cam.position;for(const o of M){let on=true;for(let q=o;q&&q!=nm;q=q.parent)if(!q.visible)on=false;if(!on)continue;const n=o.geometry.attributes.position,st=Math.max(1,n.count/60|0);for(let i=0;i<n.count;i+=st){v.fromBufferAttribute(n,i).applyMatrix4(o.matrixWorld);const x=v.x-c.x,z=v.z-c.z,d=Math.hypot(x,v.y-c.y,z);m=Math.min(m,d);if(headM.has(o)&&(-x*Math.sin(P.yaw)-z*Math.cos(P.yaw))/d>.8)h=Math.min(h,d)}}return[h,m]},
WL=()=>solids.filter(s=>s.see&&!s.door&&!(s.z0<-17&&s.x1<4&&s.x0>-4&&s.z0>-20.9)),deep=W=>{nm.updateMatrixWorld(true);let mx=0;for(const o of M){let on=true;for(let q=o;q&&q!=nm;q=q.parent)if(!q.visible)on=false;if(!on)continue;const n=o.geometry.attributes.position,st=Math.max(1,n.count/90|0);for(let i=0;i<n.count;i+=st){v.fromBufferAttribute(n,i).applyMatrix4(o.matrixWorld);if(v.y>2.3||v.y<.02)continue;for(const s of W)if(v.x>s.x0&&v.x<s.x1&&v.z>s.z0&&v.z<s.z1)mx=Math.max(mx,Math.min(v.x-s.x0,s.x1-v.x,v.z-s.z0,s.z1-v.z))}}return mx},
quiet=()=>{mode='play';hidden=null;G.done=false;G.intro=false;A.first=false;G.pl=[];G.t=30;G.sn=G.fire=G.amp=1e9;A.lg=A.su=null;G.pal=9;inp.mz=inp.mx=0;inp.back=false;for(const q of npcs)q.g.visible=false;BO.g.visible=false;BO.x=BO.z=99;npcs[4].off=true},
put=(x,z,y,d,big)=>{nm.scale.setScalar(big||1.08);A.x=x;A.z=z;P.x=x+Math.sin(y)*d;P.z=z+Math.cos(y)*d;A.bx=null;A.fo=null;A.ox=A.oz=0;A.yaw=y;A.st='look';A.stun=0;A.sk='';A.path=[];A.wait=9;P.yaw=Math.atan2(-(A.x-P.x),-(A.z-P.z));P.pitch=P.back=P.bob=P.pass=P.sq=0},
at=(d,big)=>{for(;;){const i=rnd()*GX*GZ|0;if(blocked[i])continue;put(px(i%GX),pz(i/GX|0),rnd()*6.28,d,big);if(!blocked[ci(P.x)+cj(P.z)*GX]&&sees(A.x,A.z,P.x,P.z))return}};
cr=${r};world();reset();$('title').hidden=true;$('hud').hidden=false;quiet();`;
const run = (r, code) => p.evaluate(q => __e(q), `(()=>{${START(r)}${code}})()`);

test('you stand still: her head stays at least half a metre from your eyes, in every place and every kind of stop', async t => {
  for (let r = 0; r < 5; r++) {
    const o = await run(r, `const S={};for(let n=0;n<150;n++){quiet();const k=K[n%5];at([.95,1.2,1.5][(n/5|0)%3]);stun(k,1.6);const q=S[k]=S[k]||{h:9,m:9,gone:0};for(let f=0;f<36;f++){tick(1/30);if(f>8&&A.stun>.1){const[h,m]=eye();q.h=Math.min(q.h,+h.toFixed(2));q.m=Math.min(q.m,+m.toFixed(2));q.gone+=!nm.visible}}}return S`);
    t.diagnostic(PL[r] + ' ' + JSON.stringify(o)); for (const k in o) { assert.ok(o[k].h >= .5 && o[k].m >= .4, `${PL[r]} ${k} ${JSON.stringify(o[k])}`); assert.equal(o[k].gone, 0, `${PL[r]} ${k}`) }
  }
});
test('you walk straight at her: you see her face, then slide around her, never into it', async t => {
  for (let r = 0; r < 5; r++) {
    const o = await run(r, `const S={};let gone=0,n_=0;for(let n=0;n<100;n++){quiet();const k=K[n%5];at([1.2,1.6,2][(n/5|0)%3]);stun(k,1.8);inp.mz=-1;const q=S[k]=S[k]||9;for(let f=0;f<40;f++){tick(1/30);if(f>8&&A.stun>.1&&!(P.pass>0)&&nm.visible)S[k]=Math.min(S[k],+eye()[0].toFixed(2))}}return S`);
    t.diagnostic(PL[r] + ' ' + JSON.stringify(o)); for (const k in o) assert.ok(o[k] >= .4, `${PL[r]} ${k} ${o[k]}`);
  }
});
test('the last minute: also when she is huge', async t => {
  for (let r = 0; r < 5; r++) {
    const o = await run(r, `let h=9,m=9,gone=0;for(let n=0;n<75;n++){quiet();const k=K[n%5];at([1.2,1.5,1.9][(n/5|0)%3],1.6);G.sagad=true;stun(k,1.6);for(let f=0;f<36;f++){tick(1/30);if(f>8&&A.stun>.1){const q=eye();h=Math.min(h,q[0]);m=Math.min(m,q[1]);gone+=!nm.visible}}}G.sagad=false;return[+h.toFixed(2),+m.toFixed(2),gone]`);
    t.diagnostic(PL[r] + ' ' + JSON.stringify(o)); assert.ok(o[0] >= .4 && o[1] >= .3 && !o[2], PL[r] + ' ' + JSON.stringify(o));
  }
});
test('beside a wall with you next to her: she still stays out of the wall', async t => {
  for (let r = 0; r < 5; r++) {
    const o = await run(r, `const W=WL();let n=0,bad=0,mx=0;while(n<100){quiet();at(1.1);const near=W.some(s=>hyp(A.x-clamp(A.x,s.x0,s.x1),A.z-clamp(A.z,s.z0,s.z1))<1);if(!near)continue;stun(K[n++%5],1.6);for(let f=0;f<30;f++){tick(1/30);if(f>8&&f%3==0){const d=deep(W);mx=Math.max(mx,d);if(d>.03){bad++;break}}}}return[bad,+mx.toFixed(2)]`);
    t.diagnostic(PL[r] + ' ' + JSON.stringify(o)); assert.ok(o[0] <= 2, PL[r] + ' ' + JSON.stringify(o));
  }
});
test('her shift never brings her nearer to you: thousands of stops', async () => {
  for (let r = 0; r < 5; r++) {
    const o = await run(r, `let bad=[],n=0;while(n<700){quiet();at([.8,1.1,1.3,1.8][n%4],n%2?1.08:1.6);const[x,z]=fit(A.x,A.z,marsR()),d0=hyp(P.x-x,P.z-z),k=K[n++%5];stun(k,1.5);const f=A.fo||[0,0],d=hyp(P.x-x-f[0],P.z-z-f[1]);if(d<Math.min(1.1,d0)-.02)bad.push([k,+d0.toFixed(2),+d.toFixed(2)])}return bad`); assert.deepEqual(o, [], PL[r]);
  }
});
test('when she spots you up close she steps back but still looks at you, and only her picture moves', async () => {
  const o = await run(0, `const out=[];for(const d of[.95,1.1,1.3]){quiet();put(0,2,0,d);const x=A.x,z=A.z;stun('react',1);for(let i=0;i<14;i++)tick(1/30);let y=Math.abs(((A.yaw+PI*3)%(PI*2)+PI*2)%(PI*2)-PI);out.push([+y.toFixed(2),A.x==x&&A.z==z,+(P.z-nm.position.z).toFixed(2)])}return out`);
  for (const q of o) { assert.ok(q[0] < .5, JSON.stringify(o)); assert.equal(q[1], true); assert.ok(q[2] >= 1.1, JSON.stringify(o)) }
});
test('far away or hidden: nothing changes, she stops exactly where she is', async () => {
  const o = await run(0, `const out=[];for(const k of K){quiet();put(0,2,0,5);stun(k,1);out.push([A.fo&&hyp(...A.fo)||0,+Math.abs(A.fy||0).toFixed(2)]);quiet();put(0,2,0,.6);hidden=hides.find(hon);stun(k,1);out.push([A.fo&&hyp(...A.fo)||0,+Math.abs(A.fy||0).toFixed(2)]);hidden=null}return out`); for (const q of o) assert.deepEqual(q, [0, 0]);
});
test('right after a palusot, looking back at her: there is room between you', async t => {
  for (let r = 0; r < 5; r++) {
    const o = await run(r, `let h=9,n=0;while(n<12){quiet();G.pal=3;at(.95);n++;A.st='chase';caught();for(let i=0;i<200&&mode=='caught';i++)tick(1/60);sg.p=sg.c;note();for(let i=0;i<120&&mode!='play';i++)tick(1/60);if(mode!='play')return'mode '+mode;for(const q of npcs)q.g.visible=false;BO.g.visible=false;for(let f=0;f<50;f++){P.yaw=Math.atan2(-(nm.position.x-P.x),-(nm.position.z-P.z));tick(1/30);if(f>8&&nm.visible)h=Math.min(h,eye()[0])}}return+h.toFixed(2)`); t.diagnostic(PL[r] + ' ' + o); assert.ok(o >= .5, PL[r] + ' ' + o);
  }
});
test('it is quick, also with you beside her', async t => {
  const o = await run(2, `let mx=0,sum=0;for(let n=0;n<300;n++){quiet();at(1);const a=performance.now();stun(K[n%5],1);const e=performance.now()-a;sum+=e;mx=Math.max(mx,e)}return[sum/300,mx]`); t.diagnostic(JSON.stringify(o)); assert.ok(o[0] < 4, JSON.stringify(o));
});
