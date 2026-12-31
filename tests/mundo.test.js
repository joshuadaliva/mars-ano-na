const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
// The people have a world of their own: they rest, chat, trade and are startled, with faces that differ and arms that never go through them or snap
let s, b, p;
before(async () => { s = await serve(); b = await launch(); p = await open(b, s.url, { width: 740, height: 360, phone: false, tb: 5 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(200) });
after(async () => { assert.deepEqual(p.errors, []); await b.close(); s.close() });
const run = code => p.evaluate(q => __e(q), `(()=>{const at=r=>{cr=r;world();reset();mode='play';hidden=null;G.intro=false;G.done=false;P.x=16;P.z=18;A.x=-17;A.z=-20;A.st='roam';A.stun=0},
fst=(n,on,md='play')=>{for(let i=0;i<n;i++){mode=md;CC.loud=on;G.t=90;T0+=1/30;CC.move(1/30,T0)}mode='play'},chase=(x,z)=>{P.x=x;P.z=z;A.x=x+.9;A.z=z-.9;A.st='chase';A.stun=0};${code}})()`);

test('no music, no dancing: also while you sing an excuse or talk, and they dance again when it is back', async () => {
  const o = await run(`at(4);fst(900,true);const D=CC.PP.filter(m=>!m.st),k=()=>D.filter(m=>/^(sayaw|hiyaw)/.test(m.ky)).length,r=[k()/D.length];for(const m of ['play','sing','talk']){fst(60,false,m);r.push(k());fst(60,true)}r.push(k()/D.length);return r`);
  assert.ok(o[0] > .95, 'they dance to music'); assert.deepEqual(o.slice(1, 4), [0, 0, 0]); assert.ok(o[4] > .95);
});
test('while the music is off they do many different things, mostly together, and the first thing is a reaction', async () => {
  const o = await run(`at(4);fst(900,true);fst(8,false);const first=CC.PP.filter(m=>m.ky=='ray').length,S=new Set,M=new Set;let ch=0,n=0;for(let i=0;i<40;i++){fst(15,false);for(const m of CC.PP){if(m.st)continue;S.add((m.ky||'').replace(/(true|false).*/,''));M.add(m.md);n++;if(/^r(usap|inom2)/.test(m.ky))ch++}}return{first,S:[...S],M:[...M],ch:ch/n}`);
  assert.ok(o.first > 10, 'reactions ' + o.first); for (const k of ['rusap', 'rinom', 'rpaypay', 'rpunas', 'rsigaw']) assert.ok(o.S.some(q => q.startsWith(k)), k + ' of ' + o.S); assert.ok(o.M.length >= 6, o.M + ''); assert.ok(o.ch > .4, 'chatting ' + o.ch);
});
test('nobody is tilted: everybody leans at most a little, whichever way they face', async () => {
  const o = await run(`at(4);G.t=14;let x=0;for(let i=0;i<900;i++){G.t+=1/30;T0+=1/30;CC.loud=G.t>34;CC.move(1/30,T0);for(const m of CC.PP)if(m.on&&!m.job&&m.st!='tulak')x=Math.max(x,Math.abs(m.rz||0),Math.abs(m.rx||0)-.12)}return x`);
  assert.ok(o < .16, 'lean ' + o);
});
test('arms and bodies never snap from one pose to another', async () => {
  const o = await run(`at(4);G.t=34;let a=0,r=0,L=null;for(let i=0;i<1500;i++){G.t+=1/30;T0+=1/30;CC.loud=i%400>200;if(i==700)chase(-2.05,1.8);if(i==1000){P.x=16;P.z=18;A.x=-17;A.z=-20;A.st='roam'}CC.move(1/30,T0);const N=CC.PP.map(m=>m.on&&!m.job&&m.st!='tulak'&&[...m.a,m.ry]);if(L)N.forEach((v,u)=>{if(!v||!L[u])return;for(let k=0;k<4;k++)a=Math.max(a,Math.abs(v[k]-L[u][k]));r=Math.max(r,Math.abs(Math.atan2(Math.sin(v[4]-L[u][4]),Math.cos(v[4]-L[u][4]))))});L=N}return[a,r]`);
  assert.ok(o[0] < .4, 'arm ' + o[0]); assert.ok(o[1] < .2, 'turn ' + o[1]);
});
test('palms stay in front of the body, never in the belly', async () => {
  const o = await run(`at(4);fst(900,true);let bad=0,n=0;for(let i=0;i<60;i++){fst(20,false);for(const m of CC.PP){if(!m.on||m.lk||m.bato)continue;const u=CC.kit.su[m.ty];for(const k of[0,1]){const q=palad(m,u,k),c=Math.cos(m.ry),s=Math.sin(m.ry),X=q[0]-m.x,Z=q[2]-m.z,x=c*X-s*Z,z=s*X+c*Z,y=q[1]-m.y;if(y>u.hy-u.h*.5)continue;const h=tiyan_(u,x,y);n++;if(h>.05&&z>0&&z<h-.03)bad++}}}return[bad,n]`);
  assert.ok(o[1] > 5000); assert.ok(o[0] < o[1] * .004, o + '');
});
test('the chase startles whoever is near in every crowd, and nobody else', async () => {
  for (const [r, step] of [[1, 'at_.draw()'], [2, 'at_.draw()'], [4, 'CC.loud=true;G.t=90;CC.move(1/30,T0)']]) {
    const o = await run(`at(${r});${r == 4 ? 'fst(900,true);' : ''}${r == 2 ? 'SK.lines.forEach(q=>SK.line(q,1));' : ''}const go=n=>{for(let i=0;i<n;i++){T0+=1/30;${step}}};go(30);const L=at_.PP||at_.MP,c=L.filter(m=>m.on&&!m.bato),calm=c.filter(m=>m.rk>.05).length,q=c[c.length>>1];chase(q.x+.8,q.z+.8);go(45);const d=m=>Math.min(hyp(P.x-m.x,P.z-m.z),hyp(A.x-m.x,A.z-m.z)),near=c.filter(m=>d(m)<2.8),far=c.filter(m=>d(m)>6.5);return{calm,near:near.length,sc:near.filter(m=>m.rk>.5).length,far:far.filter(m=>m.rk>.05).length}`);
    assert.equal(o.calm, 0, 'round ' + (r + 1)); assert.ok(o.near >= 2, 'round ' + (r + 1) + JSON.stringify(o)); assert.equal(o.sc, o.near, 'round ' + (r + 1)); assert.equal(o.far, 0);
  }
});
test('the neighbours: a greeting for you, shock when she chases you past them, and every mood has its own face', async () => {
  const o = await run(`at(0);const q=npcs.find(n=>n.id=='ninong'),go=n=>{const S=new Set;for(let i=0;i<n;i++){T0+=1/30;kapitbahay(q,1/30,T0);S.add(q.g.bb)}return S};q.g.visible=true;go(60);P.x=q.x+Math.sin(q.ry)*2;P.z=q.z+Math.cos(q.ry)*2;go(25);const hi=q.g.bb;chase(P.x,P.z);go(24);const oh=q.g.bb;const y=Math.abs(lihis(Math.atan2(A.x-q.x,A.z-q.z),q.g.rotation.y));go(60);const af=q.g.bb;return{hi,oh,af,y,f:new Set(Object.values(kapit.MOOD).map(m=>m.join())).size,n:Object.keys(kapit.MOOD).length,mo:new Set(Object.values(kapit.MOOD).map(m=>m[4])).size}`);
  assert.ok(['a', 'ha'].includes(o.hi), o.hi); assert.equal(o.oh, 'oh'); assert.equal(o.af, 'si'); assert.ok(o.y < .4); assert.equal(o.f, o.n); assert.ok(o.mo >= 5);
});
