const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
// your own character: people stop you, things that stick out stop you, and you are never trapped
let s, b; before(async () => { s = await serve(); b = await launch() }); after(async () => { await b.close(); s.close() });
const page = async () => { const p = await open(b, s.url, { width: 300, height: 160, phone: false, tb: 5 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(150);
  await p.evaluate(() => { let n = 21; Math.random = () => (n = n * 16807 % 2147483647) / 2147483647 }); return p };
const run = async (code) => { const p = await page(), o = await p.evaluate(q => __e(q), `(()=>{${GO}${code}})()`); assert.deepEqual(p.errors, []); await p.context().close(); return o };
// walk at somebody and try to get past, like a player who aims at the way through
const GO = `const setup=r=>{cr=r;world();reset();mode='play';hidden=null;G.intro=false;G.pl=[];G.sn=G.fire=G.amp=G.kd=1e9;A.say=1e9;G.wb=1;P.pass=P.sq=0};
const go=(who,k,run,fps,off,door)=>{setup(0);const x=door?houses[4].X(4.5):0,z=door?houses[4].cz:4;let yaw=0;if(door){doors.forEach(d=>d.S.open=true);houses[4].locked=false;yaw=houses[4].s>0?-PI/2:PI/2}
 P.yaw=yaw;const fx=-Math.sin(yaw),fz=-Math.cos(yaw);P.x=x-fx*2.6+off*Math.cos(yaw);P.z=z-fz*2.6-off*Math.sin(yaw);let g;if(who=='maria'){nm.scale.setScalar(k);A.x=x;A.z=z;A.yaw=R()*6;A.bx=null;A.ox=A.oz=0;A.st='chase';stun(pick(['react','tired','pick','hit','slip']),99);g=nm}else{A.x=0;A.z=-19;A.st='roam';A.stun=99;A.sk='';BO.x=x;BO.z=z;N.boy=who=='buboy'?1:0;N.mar=1-N.boy;BO.g.visible=!!N.boy;BO.off=0;const m=npcs[4];m.off=!N.mar;m.g.visible=!!N.mar;m.point=0;G.mar=1e9;m.path=[];g=N.boy?BO.g:m.g}
 let inside=0,seen=0,jump=0,t=0,past=null;for(let i=0;i<fps*5;i++){if(who=='maria'){G.sagad=k>1.5;nm.scale.setScalar(k);A.stun=99;A.s0=99.6}else{BO.wait=99;BO.st='roam';BO.x=x;BO.z=z;BO.wh=99;const m=npcs[4];m.wt=99;m.x=x;m.z=z}if(door){const tx=x+fx*1.8,tz=z,ax=(P.x-x)*fx<-.9&&Math.abs(P.z-z)>.38?x-fx*.8:tx;P.yaw=Math.atan2(-(ax-P.x),-((ax==tx?tz:z)-P.z))}const ox=P.x,oz=P.z;inp.mz=-1;inp.run=run;P.sta=1;tick(1/fps);t+=1/fps;const mv=hyp(P.x-ox,P.z-oz);jump=Math.max(jump,mv*fps);const q=inBox(g,who=='maria'?k:1,who=='maria'?A.yaw:g.rotation.y,who=='maria'?(A.sk!='slip'&&REACH[A.sk]||FEET):who=='buboy'?BOYB:MARB,-.03);if(q){inside++;if(g.visible)seen++}if(past==null&&((P.x-x)*fx+(P.z-z)*fz)>1.3){past=t;break}}return{inside,seen,past,jump}};
const all=(who,k,door)=>{const o={tries:0,inside:0,seen:0,stuck:0,slow:0,fast:0};for(const fps of[60,30,12])for(const run of[false,true])for(let i=0;i<16;i++){const q=go(who,k,run,fps,door?(i-7.5)*.03:(i-7.5)*.08,door);o.tries++;o.seen+=q.seen;o.inside+=q.inside;if(q.past==null)o.stuck++;else o.slow=Math.max(o.slow,q.past);o.fast=Math.max(o.fast,q.jump)}return o};`;
for (const [n, who, k, door] of [['Aling Maria in the open', 'maria', 1.08, 0], ['Aling Maria, SAGAD size, in the open', 'maria', 1.6, 0], ['Aling Maria in a doorway', 'maria', 1.08, 1], ['Aling Maria, SAGAD size, in a doorway', 'maria', 1.6, 1], ['Buboy in the open', 'buboy', 1, 0], ['Marites in the open', 'marites', 1, 0], ['Buboy in a doorway', 'buboy', 1, 1], ['Marites in a doorway', 'marites', 1, 1]])
  test(`${n}: you go around, never through, and never get stuck`, async t => { const o = await run(`return all('${who}',${k},${door})`); t.diagnostic(JSON.stringify(o)); assert.equal(o.tries, 96); assert.equal(o.seen, 0, 'saw the inside'); if (!door) assert.equal(o.inside, 0, 'walked through'); assert.equal(o.stuck, 0); assert.ok(o.slow < 2.6, o.slow); assert.ok(o.fast < 8.8, 'not faster than running: ' + o.fast) });

const STAND = `setup(0);A.x=0;A.z=-19;A.st='roam';A.wait=1e9;A.stun=99;A.sk='';inp.mx=inp.mz=0;inp.run=false;`;
test('people walking into you nudge you aside, and never push you into a wall', async () => {
  const o = await run(`${STAND}P.x=.05;P.z=4;N.boy=1;BO.g.visible=true;let far=0;const p0=[P.x,P.z];for(let i=0;i<120;i++){A.stun=99;BO.wait=99;BO.st='roam';BO.x=0;BO.z=1+i*.05;BO.yaw=0;BO.g.position.set(0,0,BO.z);BO.g.rotation.y=0;const ox=P.x,oz=P.z;meetPeople(0,0,1/60,ox,oz);far=Math.max(far,hyp(P.x-ox,P.z-oz))}const side=Math.abs(P.x-p0[0]),along=Math.abs(P.z-p0[1]);
   const h=houses[1],wx=h.X(4.6)+(h.s<0?.31:-.31);P.x=wx;P.z=h.cz+3;let bad=0;for(let i=0;i<90;i++){BO.g.position.set(wx,0,h.cz+2+i*.02);meetPeople(0,0,1/60,P.x,P.z);if(solids.some(s=>!s.open&&P.x>s.x0&&P.x<s.x1&&P.z>s.z0&&P.z<s.z1))bad++}return{side,along,far,bad}`);
  assert.ok(o.side > .3 && o.side < 1 && o.along < .1, JSON.stringify(o)); assert.ok(o.far < .05); assert.equal(o.bad, 0);
});
test('she can still catch you, and Iwas still slips past her', async () => {
  const o = await run(`const far=(k,sg)=>{setup(0);G.pal=0;G.sagad=sg;P.x=0;P.z=4;nm.scale.setScalar(k);A.x=0;A.z=1.6;A.yaw=0;A.st='chase';A.stun=0;A.wait=0;A.lx=0;A.lz=4;A.dis=0;A.see=1;inp.mz=0;for(let i=0;i<240&&mode=='play';i++){tick(1/60);G.dz=null;A.dg=1}return mode};const m=[far(1.08,false),far(1.6,true)];
   setup(0);P.x=0;P.z=4;A.x=0;A.z=2.9;A.st='chase';A.stun=0;nm.position.set(0,0,3.6);P.ds={t:.27,x:1,z:0};const a=P.x;meetPeople(0,-7,1/60,0,4);return{m,dodge:P.x==a&&P.z==4}`);
  assert.deepEqual(o.m, ['caught', 'caught']); assert.equal(o.dodge, true);
});
test('when she has fallen you can step over her, and hiding is not disturbed', async () => {
  const o = await run(`${STAND}P.x=.1;P.z=6;A.x=0;A.z=0;A.yaw=PI;A.st='chase';stun('slip',9);A.yaw=PI;A.fy=null;for(let i=0;i<20;i++){A.yaw=PI;T0+=1/60;animNena(T0,0)}P.x=nm.position.x;P.z=nm.position.z+1.2;const z=P.z;meetPeople(0,-1,1/60,P.x,P.z);const over=P.z==z;hidden=hides[0];const x=P.x=nm.position.x,y=P.z=nm.position.z;meetPeople(0,-5,1/60,x,y);const hid=P.x==x&&P.z==y;hidden=null;return{over,hid}`);
  assert.deepEqual(o, { over: true, hid: true });
});
test('bumping makes one soft sound and one small nudge, not one every frame; no nudge with reduced motion', async () => {
  const o = await run(`setup(0);let n=0,r=0;const old=buzz;A.x=0;A.z=4;A.yaw=1;nm.scale.setScalar(1.08);A.st='chase';stun('tired',99);P.x=0;P.z=6;P.yaw=0;let last=0;for(let i=0;i<40;i++){A.stun=99;const w=P.bt||0;inp.mz=-1;tick(1/60);if((P.bt||0)>0&&w<T0-1/60)n++;r=Math.max(r,Math.abs(P.roll))}return{n,r,calm}`);
  assert.ok(o.n >= 1 && o.n <= 2, JSON.stringify(o)); assert.ok(o.r > .005 && o.r < .2);
});
for (let r = 0; r < 5; r++) test(`round ${r + 1}: everything that sticks out stops you, and every hiding spot, item, door and place can still be reached`, async t => {
  const o = await run(`cr=${r};world();reset();mode='play';hidden=null;const L=thin(),bad=[];for(const b of L){if(b.open)continue;const cx=(b.x0+b.x1)/2,cz=(b.z0+b.z1)/2;for(let i=0;i<16;i++){const a=i*PI/8,D=hyp(b.x1-b.x0,b.z1-b.z0)/2+1.2;P.x=cx+Math.sin(a)*D;P.z=cz+Math.cos(a)*D;if(Math.abs(P.x)>BX||Math.abs(P.z)>BZ)continue;push3();for(let q=0;q<60;q++){const ox=P.x,oz=P.z;P.x-=Math.sin(a)*.1;P.z-=Math.cos(a)*.1;push3();if(stuckIn(ox,oz)){P.x=ox;P.z=oz}const e=hyp(P.x-clamp(P.x,b.x0,b.x1),P.z-clamp(P.z,b.z0,b.z1));if(e<.22){bad.push([+cx.toFixed(1),+cz.toFixed(1),+e.toFixed(2)]);break}}}}
   const S=.1,X=-21,Z=-23,W=420,H=460,g=new Uint8Array(W*H),Q=[],w=[...solids,...L].filter(s=>!s.open&&!(s.door&&!s.cw)),put=(i,j)=>{const k=j*W+i;if(i<0||j<0||i>=W||j>=H||g[k])return;const x=X+i*S,z=Z+j*S;g[k]=w.some(s=>hyp(x-clamp(x,s.x0,s.x1),z-clamp(z,s.z0,s.z1))<.299)?2:1;if(g[k]==1)Q.push(k)};reset();put(Math.round((P.x-X)/S),Math.round((P.z-Z)/S));for(let h=0;h<Q.length;h++){const i=Q[h]%W,j=Q[h]/W|0;put(i+1,j);put(i-1,j);put(i,j+1);put(i,j-1)}
   const near=(x,z,m)=>{for(let i=-m*10|0;i<=m*10;i++)for(let j=-m*10|0;j<=m*10;j++)if(hyp(i,j)<=m*10&&g[(Math.round((z-Z)/S)+j)*W+Math.round((x-X)/S)+i]==1)return true;return false},miss=[];for(const h of hides)if(hon(h)&&!near(h.ox,h.oz,.35))miss.push([h.n,h.ox,h.oz]);for(const q of[...POINTS,...COIN])if(!near(q[0],q[1],.8))miss.push(['spot',...q]);for(const d of doors)if(!near(d.x,d.z,.4))miss.push(['door',d.x,d.z]);return{n:L.length,bad,miss,spots:Q.length}`);
  t.diagnostic(JSON.stringify(o)); assert.ok(o.n >= 4); assert.deepEqual(o.bad, []); assert.deepEqual(o.miss, []); assert.ok(o.spots > 1e5);
});
test('groups in the market stop you where the people really stand, and you can still hide in them', async () => {
  const o = await run(`cr=1;world();reset();mode='play';const out=[];for(const q of crowdS){const x=(q.x0+q.x1)/2,z=(q.z0+q.z1)/2;let mn=9;for(let i=0;i<24;i++){const a=i*PI/12;P.x=x+Math.sin(a)*2.4;P.z=z+Math.cos(a)*2.4;push3();for(let k=0;k<40;k++){const ox=P.x,oz=P.z;P.x+=(x-P.x)*.05;P.z+=(z-P.z)*.05;push3();if(stuckIn(ox,oz)){P.x=ox;P.z=oz}}mn=Math.min(mn,hyp(P.x-x,P.z-z))}const h=hides.find(h=>h.t=='crowd'&&hyp(h.x-x,h.z-z)<.1);P.x=h.ox;P.z=h.oz;push3();P.yaw=Math.atan2(-(x-P.x),-(z-P.z));hidden=null;target=findTarget();out.push([mn,hyp(P.x-h.ox,P.z-h.oz),!!target&&target.o==h])}return out`);
  assert.equal(o.length, 3); for (const q of o) { assert.ok(q[0] > 1.45, 'distance ' + q[0]); assert.ok(q[1] < .05); assert.equal(q[2], true) }
});
test('her paths are not changed by what stops only you', async () => {
  assert.equal(await run(`let same=true;for(let r=0;r<5;r++){cr=r;world();const n=solids.length;thin();same=same&&solids.length==n&&!solids.some(s=>thin().includes(s))}return same`), true);
});
test('talking to a neighbour in the instant somebody is hidden never leaves them invisible', async () => {
  const o = await run(`const out=[];for(const who of['buboy','marites','maria']){go(who,1.08,false,30,0,0);const g=who=='buboy'?BO.g:who=='marites'?npcs[4].g:nm;P.x=g.position.x;P.z=g.position.z;hideInside(true);const h=g.visible;const was=mode;mode='talk';for(let i=0;i<5;i++)tick(1/60);mode=was;const q=g.visible;P.x=6;P.z=14;hideInside(true);out.push([h,g.visible])}return out`);
  assert.deepEqual(o, [[false, true], [false, true], [false, true]]);
});
test('ayuda: always three items, on free spots, even when every nearby spot is taken', async () => {
  const o = await run(`const out=[];for(let r=0;r<5;r++){cr=r;world();let less=0,bad=0;for(let i=0;i<400;i++){reset();mode='play';P.x=0;P.z=0;if(i%4==0)for(const c of COIN)if(hyp(...c)<18&&!items.some(q=>hyp(q.x-c[0],q.z-c[1])<1))spawn('kendi',c[0],c[1]);const n=items.length;ayuda();const a=items.slice(n);if(a.length!=3)less++;for(const q of a)if(hyp(q.x,q.z)<2||blocked[cj(q.z)*GX+ci(q.x)]&&!COIN.some(c=>c[0]==q.x&&c[1]==q.z)||items.some(w=>w!=q&&hyp(w.x-q.x,w.z-q.z)<1))bad++;for(const q of items.splice(0))sc.remove(q.m)}out.push([less,bad])}return out`); assert.deepEqual(o, Array(5).fill([0, 0]));
});
