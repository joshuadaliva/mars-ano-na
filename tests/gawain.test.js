// the crew before the party and the way everybody stands, walks and dances
const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
let s, b, p; before(async () => { s = await serve(); b = await launch(); p = await open(b, s.url, { width: 400, height: 300, phone: false, tb: 5 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }) }); after(async () => { await b.close(); s.close() });
const run = js => p.evaluate(q => __e(q), `(()=>{cr=4;world();reset();mode='play';G.intro=false;P.x=16;P.z=18;A.x=17;A.z=20;A.st='roam';for(const n of npcs)n.g.visible=false;cam.position.set(0,1.6,-2);const K=CC.kit,W=CC.TRB,go=(to,f)=>{while(G.t<to){G.t+=1/30;T0+=1/30;CC.move(1/30,T0);f&&f()}},name=m=>K.IDS[m.ty]+CC.PP.indexOf(m),
  ankle=(m,i)=>{const g=K.su[m.ty].bi[i],r=m.lr?m.lr[i]:0,l=m.l[i],k=m.e[2+i]??Math.max(0,-l)*1.25,Y=g.a+g.b*Math.cos(k),Z=g.b*Math.sin(k);return labas(m,[g.S[0]+Y*Math.sin(r),g.S[1]-Y*Math.cos(r)*Math.cos(l)+Z*Math.sin(l),g.S[2]-Y*Math.cos(r)*Math.sin(l)-Z*Math.cos(l)])};${js}})()`);

test('the crew: hands are on what they hold, and not inside their own body', async () => {
  const o = await run(`let far=[0],deep=[0],n=0;go(26,()=>{for(const m of CC.PP){if(!m.on||!W.gawa(m)&&m.st!='tulak'||!m.L)continue;const u=K.su[m.ty];for(const i of[0,1]){const l=m.L[i][m.L[i].length-1];if(l&&l[1]>.999){n++;if(m.er[i]>far[0])far=[m.er[i],name(m)+' '+l[2]+' '+G.t.toFixed(1)]}const d=loobng(m,u,i);if(d>deep[0])deep=[d,name(m)+' '+G.t.toFixed(1)]}}});return{far,deep,n}`);
  assert.ok(o.n > 2000, 'n ' + o.n); assert.ok(o.far[0] < .09, 'hand away from it: ' + o.far); assert.ok(o.deep[0] < .11, 'arm in the body: ' + o.deep);
});
test('the crew: no hand goes through the head of a workmate', async () => {
  const o = await run(`let x=[0];go(26,()=>{const L=CC.PP.filter(m=>m.on&&(W.gawa(m)||m.st=='tulak'));for(const a of L)for(const b of L){if(a==b||hyp(a.x-b.x,a.z-b.z)>1.4)continue;const u=K.su[a.ty],v=K.su[b.ty];for(const i of[0,1]){const q=loob(b,dulo(a,u,i,u.br[i].G)),e=1-Math.hypot(q[0]/(v.w*.5),(q[1]-v.hy)/(v.h*.5),q[2]/v.d);if(e>x[0])x=[e,name(a)+' in '+name(b)+' '+G.t.toFixed(1)]}}});return x`);
  assert.ok(o[0] < .1, o + '');
});
test('the crew is done before the music, and everything is in its place again when you play again', async () => {
  const o = await run(`const at=()=>CC.PP.filter(m=>W.gawa(m)).length;go(5);const a=at();go(40);const b=at(),c=W.harang.length;reset();mode='play';G.intro=false;go(5);return[a,b,c,at()]`);
  assert.ok(o[0] >= 9, 'at work ' + o); assert.equal(o[1], 0); assert.equal(o[2], 0); assert.equal(o[3], o[0]);
});
test('the music stops: the cable man runs back to the speaker, and goes back to dance when it plays', async () => {
  const o = await run(`const m=W.kable.m,h=[],to=t=>go(t,()=>{CC.loud=G.t<60||G.t>68});to(59.5);h.push(hyp(m.x-m.sx,m.z-m.sz));to(65);h.push(hyp(m.x+8,m.z+8),!!m.bk);to(80);h.push(hyp(m.x-m.sx,m.z-m.sz),!!m.bk);return h`);
  assert.ok(o[0] < .1, o + ''); assert.ok(o[1] < .4 && o[2], o + ''); assert.ok(o[3] < .1 && !o[4], o + '');
});
for (const [what, loud, most] of [['resting', false, .004], ['dancing', true, .035]]) test('feet that carry weight stay where they are: ' + what, async () => {
  const o = await run(`G.t=61;go(74,()=>{CC.loud=${loud}});let n=0,bad=0,L=new Map(),moved=new Set();go(86,()=>{CC.loud=${loud};for(const m of CC.PP){m.fr=5;if(!m.on||m.lk)continue;const q=[ankle(m,0),ankle(m,1)],w=L.get(m),y=m.y0||0;if(w)for(const i of[0,1]){n++;const d=hyp(q[i][0]-w[i][0],q[i][2]-w[i][2]);if(d>.006){moved.add(m);if(q[i][1]-y<.081&&w[i][1]-y<.081)bad++}}L.set(m,q)}});return{n,bad,moved:moved.size}`);
  assert.ok(o.n > 20000, JSON.stringify(o)); assert.ok(o.bad < o.n * most, JSON.stringify(o)); assert.ok(o.moved > 40, 'they do step ' + o.moved);
});
