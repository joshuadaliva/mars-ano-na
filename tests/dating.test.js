const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
// How she arrives (a sound that fits the place), how she walks (her legs always match her speed), and how she looks when she catches you, also as the giant of the last minute
let s, b; const PL = ['Barangay', 'Palengke', 'Eskwelahan', 'Perya', 'Sayawan'];
before(async () => { s = await serve(); b = await launch() });
after(async () => { await b.close(); s.close() });
const page = async (o = {}) => { const p = await open(b, s.url, { width: 740, height: 360, tb: 5, ...o }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(150); return p };
const run = (p, q) => p.evaluate(q => __e(q), `(()=>{${q}})()`);

test('arrival: she knocks where there is a door, and uses the horn, the bell or the pot where there is none', async () => {
  const p = await page(), WANT = [['Tok! Tok! Tok!', 'knock'], ['BEEP! BEEP!', 'busina'], ['KLANG! KLANG!', 'bell'], ['Tok! Tok! Tok!', 'knock'], ['TONG! TONG! TONG!', 'kawa']];
  for (let r = 0; r < 5; r++) {
    const o = await run(p, `cr=${r};world();reset();const heard=[],old={};for(const k of['knock','busina','bell','kawa']){old[k]=S[k];S[k]=()=>heard.push(k)}mode='cut';G.ct=0;G.kn=0;G.cl=9;let txt='',swing=0,far=0;for(let i=0;i<160;i++){tick(1/60);if(G.kn&&!txt)txt=$('banner').textContent;if(SK&&${r}==2)swing=Math.max(swing,Math.abs(SK.bell.g.rotation.x))}
      // is the thing right in front of her?
      const T_=[null,[-10.6,17.6],[-7,-7.4],null,[11.4,13.2]][${r}],d=T_?hyp(T_[0]-A.x,T_[1]-A.z):0,face_=T_?Math.cos(Math.atan2(T_[0]-A.x,T_[1]-A.z)-A.yaw):1;const spoon=sandok.visible;const cut=heard.length;hintOk=true;go();const after=heard.slice(cut);tick(1/60);for(const k in old)S[k]=old[k];return{txt,heard:heard.slice(0,cut),after,d,face_,swing,spoon,spoon2:sandok.visible,mode}`);
    assert.equal(o.txt, WANT[r][0], PL[r]); assert.deepEqual([o.heard, o.after], [[WANT[r][1]], [WANT[r][1]]], PL[r]); assert.ok(o.d < 1.8, `${PL[r]}: ${o.d} m away`); assert.ok(o.face_ > .6, `${PL[r]}: looks away ${o.face_}`);
    if (r == 2) assert.ok(o.swing > .1, 'the bell swings'); assert.equal(o.spoon, r == 4, PL[r]); assert.equal(o.mode, 'play'); assert.equal(o.spoon2, false, 'the ladle stays with the pot');
  }
  assert.deepEqual(p.errors, []); await p.context().close();
});

for (let r = 0; r < 5; r++) test(`walking in ${PL[r]}: her legs move whenever she moves, also when she spots you while looking around`, async t => {
  const p = await page({ width: 320, height: 160 }), o = await run(p, `cr=${r};world();reset();mode='play';hidden=null;let mov=0,glide=0,chase=0;const D={x:P.x,z:P.z,yaw:0,path:[],re:0};let goal=pick(POINTS);
    for(let i=0;i<4500;i++){const dt=1/30;if(i%1500==0){reset();mode='play'}if(i%90==0&&A.st!='chase')A.wait=2;if(i%300==0){A.see=1;A.wait=2}walkTo(D,goal[0],goal[1],3.5,dt);if(hyp(D.x-goal[0],D.z-goal[1])<1)goal=pick(POINTS);P.x=D.x;P.z=D.z;G.done=false;hidden=null;if(nd()<1.2){const q=pick(POINTS);D.x=P.x=q[0];D.z=P.z=q[1];D.path=[]}
      const x=nm.position.x,z=nm.position.z,h=wPh;tick(dt);if(mode!='play'){mode='play';$('end').hidden=$('talk').hidden=$('sing').hidden=true;G.dz=null;continue}const v=hyp(nm.position.x-x,nm.position.z-z)/dt;if(v>12||A.stun>0||v<.5)continue;mov++;if(A.st=='chase')chase++;if(wPh==h)glide++}return{mov,glide,chase}`);
  t.diagnostic(JSON.stringify(o)); assert.ok(o.mov > 800 && o.chase > 50, JSON.stringify(o)); assert.ok(o.glide <= 3, JSON.stringify(o)); assert.deepEqual(p.errors, []); await p.context().close();
});
test('walking: the foot on the ground goes as fast as she does, slow or fast', async () => {
  const p = await page(), o = await run(p, `cr=0;world();reset();mode='title';A.stun=0;A.st='roam';A.yaw=0;return[1.5,2.5,3.3,3.9,4.8,5.6,6.8].map(v=>{let sum=0,n=0,py=null;for(let i=0;i<300;i++){T0+=1/60;animNena(T0,v);nm.updateMatrixWorld(true);const f=[nm.ll,nm.rl].map(l=>{const w=new T.Vector3(0,-.42,0);l.f.localToWorld(w);return w.sub(nm.position)}),k=f[0].y<f[1].y?0:1;if(py&&py[0]==k&&i>60){const d=(py[1]-f[k].z)*60;if(d>0){sum+=d;n++}}py=[k,f[k].z]}return[v,sum/n]})`);
  for (const [v, f] of o) assert.ok(f / v > .75 && f / v < 1.27, `at ${v} m/s her feet go ${f.toFixed(2)}`); await p.context().close();
});

const HULI = `const huli=(giant,x=12,z=-11,y=1.2,n=100)=>{reset();mode='play';hidden=null;G.intro=false;A.first=false;G.pl=[];G.pal=1;G.sn=G.fire=G.amp=1e9;G.t=140;G.dj=3;CC.move(.05,100);if(giant)sagad();P.x=x;P.z=z;P.yaw=y;push3();caught();for(let i=0;i<n;i++)tick(1/60)};`;
test('caught: her whole face and her whole list show, also when she is a giant, on phones, tablets and computers', async () => {
  for (const [w, h, phone] of [[740, 360, true], [640, 360, true], [915, 412, true], [1024, 768, true], [1366, 768, false], [360, 740, true], [360, 640, true], [768, 1024, true], [720, 700, true]]) {
    const p = await page({ width: w, height: h, phone });
    for (const giant of [0, 1]) {
      const o = await run(p, `cr=4;world();${HULI}huli(${giant});cam.updateMatrixWorld();sc.updateMatrixWorld(true);const pr=v=>{const q=v.clone().project(cam);return[q.x,q.y]},li=nm.li,B=new T.Box3();li.traverse(m=>{if(m.isMesh&&m.visible&&m.geometry){m.geometry.computeBoundingBox();const g=m.geometry.boundingBox.clone();g.applyMatrix4(new T.Matrix4().copy(li.matrixWorld).invert().multiply(m.matrixWorld));B.union(g)}});
        const L=[];for(const x of[B.min.x,B.max.x])for(const y of[B.min.y,B.max.y])L.push(new T.Vector3(x,y,B.max.z));const list=L.map(v=>pr(li.localToWorld(v.clone())));
        const face=[[-.13,.33],[.13,.33],[0,.1],[0,.25]].map(q=>nm.hd.localToWorld(new T.Vector3(q[0],q[1],.2)));const f=face.map(pr);
        const rc=new T.Raycaster();rc.camera=cam;const under=m=>{while(m){if(m==li)return true;m=m.parent}return false},first=v=>{rc.set(cam.position,v.clone().sub(cam.position).normalize());rc.far=v.distanceTo(cam.position)+.02;const q=rc.intersectObject(nm,true).filter(q=>{let g=q.object;while(g){if(!g.visible)return false;g=g.parent}return true})[0];return q&&under(q.object)};
        const onFace=face.filter(first).length;let onList=0;for(let i=1;i<6;i++)for(let j=1;j<6;j++){const v=li.localToWorld(new T.Vector3(lerp(B.min.x,B.max.x,i/6),lerp(B.min.y,B.max.y,j/6),(B.min.z+B.max.z)/2));onList+=!!first(v)}
        return{mode,big:G.sagad,list,f,onFace,onList}`);
      const at = `${w}x${h}${giant ? ' giant' : ''} `; assert.equal(o.mode, 'caught'); assert.equal(!!o.big, !!giant);
      for (const [x, y] of o.f) assert.ok(Math.abs(x) < 1 && Math.abs(y) < 1, at + 'face ' + JSON.stringify(o.f));
      for (const [x] of o.list) assert.ok(Math.abs(x) < 1.03, at + 'list ' + JSON.stringify(o.list)); assert.equal(o.onFace, 0, at + 'list over her face'); assert.equal(o.onList, 25, at + 'something in front of her list');
    }
    assert.deepEqual(p.errors, []); await p.context().close();
  }
});
test('caught by the giant: nothing between you and her face at any hiding spot, and you look straight ahead after a palusot', async t => {
  const p = await page({ width: 360, height: 180 }), o = await run(p, `cr=4;world();${HULI}const rc=new T.Raycaster();rc.camera=cam;const bad=[];let ms=0;for(const h of[...hides,...hides,...hides]){const e0=performance.now();huli(1,h.ox,h.oz,R()*6.28,0);ms=Math.max(ms,performance.now()-e0);for(let i=0;i<110;i++)tick(1/60);CC.draw();sc.updateMatrixWorld(true);const v=nm.hd.localToWorld(new T.Vector3(0,.25,.2)).sub(cam.position);rc.set(cam.position,v.clone().normalize());rc.far=v.length()-.05;const hit=rc.intersectObjects(sc.children.filter(o=>o!=nm&&o!=cam&&o.visible),true).filter(q=>{let g=q.object;while(g){if(!g.visible)return false;g=g.parent}const m=q.object.material;return!q.object.isSprite&&!q.object.isPoints&&!q.object.isLine&&!(m&&m.transparent)});if(hit.length)bad.push([h.n,+hit[0].distance.toFixed(2),+v.length().toFixed(2)]);for(let i=0;i<200&&mode=='caught';i++)tick(1/60);sg.p=sg.c;note();for(let i=0;i<150&&mode=='sing';i++)tick(1/60);if(mode!='play'||P.pitch)bad.push([h.n,mode,P.pitch])}return[hides.length,bad,ms]`);
  t.diagnostic('slowest start ' + o[2]); assert.ok(o[0] > 5); assert.deepEqual(o[1], []); assert.ok(o[2] < 200, 'a hitch of ' + o[2] + ' ms'); assert.deepEqual(p.errors, []); await p.context().close();
});
test('mango trees: only bare trunk at eye level, no leaves sticking out of it, on all three', async () => {
  const p = await page(), o = await run(p, `cr=4;world();DK[4].updateMatrixWorld(true);const ms=[];DK[4].traverse(m=>{if(m.isMesh&&!m.isInstancedMesh&&m.visible)ms.push(m)});const rc=new T.Raycaster(),out=[];for(const[x,z]of[[-16.6,-10.6],[15.6,-8.4],[15.8,17.6]]){let mx=0;for(const y of[.45,.7,1,1.4])for(let i=0;i<24;i++){const a=i*PI/12;rc.set(new T.Vector3(x+Math.sin(a)*.8,y,z+Math.cos(a)*.8),new T.Vector3(-Math.sin(a),0,-Math.cos(a)));rc.far=.8;const h=rc.intersectObjects(ms,false)[0];if(h)mx=Math.max(mx,.8-h.distance)}out.push(mx)}return out`);
  for (const r of o) assert.ok(r > .25 && r < .5, 'trunk ' + o); await p.context().close();
});
