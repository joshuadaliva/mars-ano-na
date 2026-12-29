const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
// Down payment mode in the Barangay: no clock, collect ₱1,000, walk up to Aling Maria and pay
let s, b, p;
before(async () => { s = await serve(); b = await launch(); p = await open(b, s.url, { width: 740, height: 360, tb: 5 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(150) });
after(async () => { assert.deepEqual(p.errors, []); await b.close(); s.close() });
const PRE = `const fresh=()=>{cr=0;setLv(1);dpOn=true;world();reset();$('title').hidden=$('story').hidden=$('hint').hidden=$('talk').hidden=$('end').hidden=true;$('hud').hidden=false;mode='play';G.intro=false;A.first=false;G.sn=G.fire=G.amp=1e9;G.pl=[];A.wait=1e9;A.x=17;A.z=-12;A.path=[];A.list=[[17,-12]];P.x=0;P.z=4;P.yaw=0},step=(n=1)=>{for(let i=0;i<n;i++)tick(1/60)},id=i=>npcs.find(n=>n.id==i),tap=i=>$('opts').children[i].click(),opts=()=>[...$('opts').children].map(q=>q.textContent),said=()=>$('say').textContent,sub=()=>$('sub').textContent,coins=()=>items.filter(i=>i.k=='coin'&&!i.dead),grab=()=>{A.x=0;A.z=P.z-1.2;A.wait=0;caught();for(let i=0;i<400&&mode=='caught';i++)step()},answer=ok=>{sg.p=ok?sg.c:sg.c>.5?0:1;note();for(let i=0;i<150&&mode=='sing';i++)step()};fresh();`;
const run = q => p.evaluate(q => __e(q), `(()=>{${PRE}${q}})()`);

/* coins */
test('coins: four rows of five, all in the open, none inside something, and you can walk to each one', async () => {
  const o = await run(`const bad=[];for(const[x,z,h]of G.dp.rows)for(let k=-2;k<3;k++){const a=x+(h?k*1.15:0),c=z+(h?0:k*1.15);if(!roomy(a,c)||houses.some(q=>Math.abs(a-q.cx)<4.6&&Math.abs(c-q.cz)<4.1)||Math.abs(a)>BX||Math.abs(c)>BZ)bad.push([x,z,k]);const w=path(0,0,a,c),e=w[w.length-1];if(!e||hyp(e[0]-a,e[1]-c)>1)bad.push(['path',x,z,k])}return[bad,coins().length,new Set(G.rows).size,coins().every(i=>i.v==10&&i.m.parent==sc&&i.m.visible)]`); assert.deepEqual(o, [[], 20, 4, true]);
});
test('coins: each one adds ₱10 to the money bar, and it does not come back at the same spot', async () => {
  const o = await run(`const out=[],c=coins()[0];P.x=c.x;P.z=c.z+.3;step(3);out.push(G.money>=10,$('perat').textContent==peso(G.money),items.includes(c),G.re.length);return out`); assert.deepEqual(o, [true, true, false, 0]);
});
test('coins: an empty row is replaced by another row somewhere else, away from you', async () => {
  const o = await run(`const bad=[];for(let n=0;n<25;n++){const r=G.rows[0];for(const i of coins())if(i.row===r){i.dead=1;sc.remove(i.m)}items=items.filter(i=>!i.dead);step(2);if(G.rows.includes(r)||G.rows.length!=3)bad.push('gone');for(let i=0;i<240;i++)dpTick(.1);if(G.rows.length!=3)bad.push('too soon');for(let i=0;i<15;i++)dpTick(.1);const l=G.rows[G.rows.length-1],q=G.dp.rows[l];if(G.rows.length!=4||l==r||hyp(q[0]-P.x,q[1]-P.z)<9||coins().length!=20)bad.push([G.rows.length,l,r])}return bad`); assert.deepEqual(o, []);
});
test('coins: she hears one from 10 m, not from farther, and not under the fireworks', async () => {
  const f = (d, x = '') => run(`P.x=0;P.z=6;A.x=0;A.z=6-${d};A.yaw=PI;A.wait=1e9;A.dis=9;A.st='roam';G.cb=0;A.say=9;${x}dpClink();return[A.st,sub()]`);
  assert.deepEqual(await f(8), ['look', 'Aling Maria: May narinig akong barya!']); assert.equal((await f(12))[0], 'roam'); assert.equal((await f(8, 'G.fireOn=5;'))[0], 'roam'); assert.equal((await f(8, "A.stun=2;A.sk='slip';"))[0], 'roam'); assert.equal((await f(8, 'G.intro=true;'))[0], 'roam');
});
test('money: never goes over ₱1,000, and an ampao gives ₱100', async () => {
  const o = await run(`kita(950);kita(300);const a=[G.money,$('perat').textContent];fresh();const c=[P.x,P.z];G.ampI=spawn('ampao',P.x,P.z-.4,.9);G.ampT=9;const n=G.pal;step(3);return[a,G.money,G.pal==n]`); assert.deepEqual(o, [[1000, '₱1,000'], 100, true]);
});

/* no clock */
test('no clock: ten minutes with nothing collected and the round still goes on, with no SAGAD MODE', async () => {
  const o = await run(`G.pl=plan();dpStart();const ev_=G.pl.map(q=>q[1]);P.x=0;P.z=4;for(let i=0;i<6000;i++){A.wait=1e9;A.x=17;A.z=-12;A.st='roam';A.see=0;tick(.1);if(mode!='play')return mode}return[mode,G.t>300,G.sagad,G.ph,ev_.includes('SAGAD MODE'),getComputedStyle($('clock')).display,getComputedStyle($('pera')).display]`); assert.deepEqual(o, ['play', true, false, 0, false, 'none', 'block']);
});
test('events: each one starts when you have enough money, in order, and not before', async () => {
  const o = await run(`const bad=[];for(let n=0;n<8;n++){fresh();G.pl=plan();dpStart();const l=G.pl.map(q=>q[0]);if(l.some((v,i)=>i&&v<=l[i-1])||l[0]<100||l[l.length-1]>800)bad.push(l);for(const[i,v]of l.entries()){G.money=v-1;phases();if(G.ph!=i)bad.push('early');G.money=v;phases();if(G.ph!=i+1)bad.push('late')}rainOn(0);G.pow=0;N.boy=N.mar=0}return bad`); assert.deepEqual(o, []);
});
test('anger: follows the money up, and down again when she takes half', async () => {
  const o = await run(`const at=m=>{G.money=m;for(let i=0;i<3600;i++)dpMad(1/60);return[Math.round(G.ang),G.al]};return[at(0),at(300),at(700),at(990),at(490)]`); assert.deepEqual(o, [[0, 0], [26, 1], [62, 2], [87, 3], [43, 1]]);
});

/* neighbours */
test('Lola Ising: the bibingka goes in your hand, Mang Berto pays ₱300, only once', async () => {
  const o = await run(`const out=[],L=id('lola'),B=id('berto');out.push([dpWants(L),dpWants(B)]);chat(L);out.push(said(),opts());tap(0);out.push(said());tap(0);out.push([mode,G.job[0],dpHold(),$('goal').textContent,dpWants(L),dpWants(B)]);hand.show();out.push(hand.it.map(q=>q.visible));chat(L);out.push(said());tap(0);chat(B);out.push(said());tap(0);out.push([G.money,G.job[0],dpHold(),dpWants(B)]);chat(L);out.push(opts()[0]);mode='play';return out`);
  assert.deepEqual(o, [[true, false], 'Apo, pakidala naman ng bibingka kay Berto.', ['Sige po! (₱300)', 'Nasaan si Aling Maria?', 'Mamaya na lang po.'], 'Salamat, apo! Nasa dulo siya ng kalsada, malapit sa court.', ['play', 1, 4, 'Ihatid ang bibingka kay Mang Berto', false, true], [false, false, false, false, true, false], 'Hinihintay na ni Berto ang bibingka, apo! Nasa dulo siya ng kalsada.', 'Ayun, ang bibingka ko! Eto ang ₱300 mo, Mars. Salamat!', [300, 3, 0, false], 'Patulong po!']);
});
test('Jun: the slippers lie where he says, you can reach them, and he pays ₱200', async () => {
  const o = await run(`const bad=[],S_=new Set();for(let n=0;n<24;n++){fresh();const J=id('jun');P.x=n%2?0:-14.6;P.z=n%3*5;chat(J);if(said()!='Pre, pahanap ng tsinelas ko!')bad.push(said());tap(0);const t=said();tap(0);const i=items.find(q=>q.k=='sapin'),a=G.dp.jobs[1].at.find(q=>q[0]==i.x&&q[1]==i.z);S_.add(a[2]);if(!t.includes(a[2])||!roomy(i.x,i.z)||hyp(i.x-P.x,i.z-P.z)<=8)bad.push([t,a]);const w=path(0,0,i.x,i.z),e=w[w.length-1];if(!e||hyp(e[0]-i.x,e[1]-i.z)>1)bad.push('path');if(dpWants(J)||dpHold())bad.push('early');P.x=i.x;P.z=i.z+.4;step(3);if(G.job[1]!=2||dpHold()!=5||!dpWants(J)||$('goal').textContent!='Ibalik ang tsinelas kay Jun')bad.push(['found',G.job[1],$('goal').textContent]);const m=G.money;chat(J);tap(0);if(G.money!=m+200||G.job[1]!=3||dpHold())bad.push('pay')}return[bad,S_.size]`); assert.deepEqual(o, [[], 4]);
});
test('jobs: you can say later, and you can do both at the same time', async () => {
  const o = await run(`const out=[],L=id('lola'),J=id('jun');chat(L);tap(2);out.push([mode,G.job[0],dpWants(L)]);chat(L);tap(0);tap(0);chat(J);tap(0);tap(0);out.push([...G.job]);const i=items.find(q=>q.k=='sapin');P.x=i.x;P.z=i.z+.4;step(3);out.push([...G.job],$('goal').textContent);chat(J);tap(0);out.push(dpHold(),$('goal').textContent);chat(id('berto'));tap(0);out.push(G.money>=500,[...G.job]);return out`); assert.deepEqual(o, [['play', 0, true], [1, 1], [1, 2], 'Ibalik ang tsinelas kay Jun', 4, 'Ihatid ang bibingka kay Mang Berto', true, [3, 3]]);
});
test('jobs: while you carry something you can still use your items', async () => {
  const o = await run(`chat(id('lola'));tap(0);tap(0);A.x=17;A.z=-16;const n=G.peel;sel=0;useItem();const out=[hand.act&&hand.act.i];hand.show();out.push(hand.it[0].visible);step(120);out.push(G.peel==n-1,hand.act,hand.it[4].visible);return out`); assert.deepEqual(o, [0, true, true, null, true]);
});
test('Ninong Ed and Mang Berto still give their items; Marites says her clue first, and tells on you later', async () => {
  const o = await run(`const out=[];chat(id('ninong'));out.push(opts()[0]);mode='play';chat(id('berto'));out.push(opts()[0]);mode='play';chat(id('marites'));out.push(said(),opts());mode='play';$('talk').hidden=true;N.mar=1;const m=id('marites');m.off=false;m.g.visible=true;const see=()=>{G.mar=-1;m.point=0;m.x=0;m.z=0;P.x=0;P.z=4;m.wt=9;m.ry=0;m.g.rotation.y=0;A.st='roam';$('sub').textContent='';marites(1/60);return[sub(),A.st]};out.push(see(),see());N.mar=0;return out`);
  assert.deepEqual(o, ['Patulong po!', 'Patulong po!', 'Magbayad ka na kay Aling Maria, Mars. Marami kaming naghihintay!', ['Nasaan si Aling Maria?', 'Sige, alis na ako.'], ['Marites: Magbayad ka na kay Aling Maria, Mars. Marami kaming naghihintay!', 'roam'], ['Marites: ALING MARIA! ANDITO SIYA!', 'look']]);
});

/* caught */
test('caught: a good palusot keeps all your money and all your chances, every time', async () => {
  const o = await run(`const out=[];kita(340);for(let i=0;i<5;i++){P.x=0;P.z=8;grab();out.push([mode,$('sn').textContent]);answer(true);out.push([mode,G.money,G.pal,G.mali]);A.stun=0}return out`); for (let i = 0; i < 10; i += 2) assert.deepEqual(o.slice(i, i + 2), [['sing', 'Itigil ang bola sa puti, o kukunin niya ang ₱170!'], ['play', 340, 3, 0]]);
});
test('caught: a bad palusot costs half, the third one restarts the place', async () => {
  const o = await run(`const out=[];kita(350);for(let i=0;i<3;i++){P.x=0;P.z=8;grab();answer(false);out.push([mode,G.money,G.pal,sub()]);A.stun=0}out.push($('et').textContent,$('ep').textContent,$('next').hidden,$('again').hidden);dpOn=true;reset();out.push([G.money,G.pal,coins().length]);return out`);
  assert.deepEqual(o.slice(0, 2), [['play', 180, 2, "Aling Maria: Pang-tubo lang 'to, Mars!"], ['play', 90, 1, "Aling Maria: Pang-tubo lang 'to, Mars!"]]); assert.deepEqual([o[2][0], o[2][1]], ['end', 0]); assert.deepEqual(o.slice(3), ['Ubos ang palusot mo!', 'Kinuha niya ang ₱90 mo. Pang-tubo lang daw! Mag-ipon ulit!', true, false, [0, 3, 20]]);
});
test('caught: with no money she gets nothing, but it still costs a chance; what you carry stays with you', async () => {
  const o = await run(`chat(id('lola'));tap(0);tap(0);P.x=0;P.z=8;grab();const a=$('sn').textContent;answer(false);return[a,G.money,G.pal,sub(),G.job[0],dpHold()]`); assert.deepEqual(o, ['Magpalusot! Itigil ang bola sa puti.', 0, 2, 'Aling Maria: Wala ka pa ring pera?! Babalikan kita!', 1, 4]);
});
test('caught: she takes whole tens and never more than you have', async () => { const o = await run(`const bad=[];for(let m=0;m<=1000;m+=10){G.money=m;const v=dpCut();if(v%10||v>m/2||v<m/2-10)bad.push([m,v])}return bad`); assert.deepEqual(o, []) });

/* enough money */
test('enough: she stops chasing, the coins are gone, and nobody can hurt you any more', async () => {
  const o = await run(`const out=[];P.x=0;P.z=8;A.x=0;A.z=2;A.st='chase';A.wait=0;kita(1000);out.push([G.full,A.st,coins().length,$('goal').textContent,sub(),$('pera').classList.contains('puno')]);step(30);out.push(dpWants(id('lola')),noise(P.x,P.z,99));for(const h of hides.slice(0,1)){hidden=h;P.x=h.x;P.z=h.z;A.x=h.ox;A.z=h.oz;A.st='roam';A.wait=9;for(let i=0;i<300;i++)step();out.push(mode,P.danger);hidden=null}return out`);
  assert.deepEqual(o, [[true, 'look', 0, 'Lapitan mo siya at magbayad!', ': Sapat na! Bayaran mo na siya!'.slice(2), true], false, false, 'play', 0]);
});
test('enough: she sees you, asks why you come closer, and the moment you meet you pay', async () => {
  const o = await run(`P.x=0;P.z=8;kita(1000);A.x=0;A.z=1;A.yaw=0;A.st='roam';A.wait=0;A.list=[[0,12]];const S_=new Set();let red=0;for(let i=0;i<900&&mode=='play';i++){step();S_.add(sub());red=Math.max(red,+$('red').style.opacity)}return[mode,[...S_].includes('Aling Maria: Bakit ikaw na ang lumalapit?!'),red,curF]`); assert.deepEqual(o, ['bayad', true, 0, 'calm']);
});
test('enough: you can also walk up from behind; through a wall does not count', async () => {
  const o = await run(`kita(1000);A.x=0;A.z=6;A.yaw=PI;A.st='roam';A.wait=99;P.x=0;P.z=7.5;step(3);const a=mode;fresh();blk(0);kita(1000);A.x=-5.5;A.z=2.2;A.wait=99;P.x=-3.9;P.z=2.2;step(3);return[a,sees(A.x,A.z,P.x,P.z)?'open':mode]`); assert.equal(o[0], 'bayad'); assert.ok(['play', 'open'].includes(o[1]));
});
test('paying: her question, the money, the stamp, her smile, then ₱9,000 left', async () => {
  const o = await run(`SV.dp=[];SV.st=[0];SV.tb=0;const out=[];kita(1000);A.x=0;A.z=5;A.wait=9;P.x=0;P.z=6.5;const till=f=>{for(let i=0;i<900&&!f();i++)step()};till(()=>mode=='talk');out.push(said(),opts());tap(0);step(20);out.push([mode,pera1.visible,nm.li.visible,nm.it.visible]);till(()=>G.bs==2);out.push(curF,pera1.visible);till(()=>mode=='talk');out.push(said(),opts());tap(0);step(3);out.push([mode,$('et').textContent,$('ep').textContent,$('rate').textContent,$('next').hidden,$('next').textContent],SV.dp,SV.tb,SV.st[0]);SV.tb=5;return out`);
  assert.deepEqual(o, ['O, bakit ikaw na ang lumapit? Wala ka na namang pambayad, ano?', ['Meron, Mars! Eto ang ₱1,000!'], ['bayad', true, true, false], 'saya', false, "Totoo ba 'to?! ₱9,000 na lang! Manigong Bagong Taon, Mars!", ['Manigong Bagong Taon, Mars!'], ['end', 'Bayad na ang una!', '₱9,000 na lang ang utang mo kay Aling Maria.', '★★☆', false, 'Susunod: Palengke'], [1], 1, 2]);
});
test('stars: one for paying, one for no bad palusot, one for both jobs', async () => {
  const o = await run(`const f=(m,j)=>{fresh();G.mali=m;G.job=j;G.won=true;dpEnd('win');return $('rate').textContent};return[f(1,[0,3]),f(0,[0,3]),f(1,[3,3]),f(0,[3,3])]`); assert.deepEqual(o, ['★☆☆', '★★☆', '★★☆', '★★★']);
});
test('paying from anywhere: rain, Buboy, Marites, a hiding spot or brownout never break the scene', async () => {
  const o = await run(`const bad=[];for(const k of['rain','boy','mar','bo','big']){fresh();if(k=='rain')rainOn(1);if(k=='boy'){N.boy=1;BO.g.visible=true;BO.st='follow'}if(k=='mar'){N.mar=1;npcs[4].g.visible=true}if(k=='bo')G.bo=5;if(k=='big')nm.scale.setScalar(1.22);kita(1000);A.x=0;A.z=5;A.wait=9;P.x=0;P.z=6.5;let n=0;for(let i=0;i<2500&&mode!='end';i++){step();if(mode=='talk'){n++;if(BO.g.visible||npcs[4].g.visible||Math.abs(nm.scale.x-1.08)>.01||nm.position.z>-10.5)bad.push([k,'scene']);tap(0)}}if(mode!='end'||n!=2)bad.push([k,mode,n]);N.boy=N.mar=0}return bad`); assert.deepEqual(o, []);
});

/* the rest of the game stays the same */
test('Mabilisan and the other four places: the 3-minute game, with its clock and no money bar', async () => {
  const o = await run(`const out=[];for(let r=0;r<5;r++){dpOn=r>0;cr=r;world();reset();$('hud').hidden=false;mode='play';out.push([!!G.dp,G.pal,getComputedStyle($('pera')).display,getComputedStyle($('clock')).display,G.pl[G.pl.length-1][1],items.some(i=>i.k=='coin')])}cr=0;return out`); for (const q of o) assert.deepEqual(q, [false, 1, 'none', 'block', 'SAGAD MODE', false]);
});
test('screen: the money bar never touches the map box, the buttons or itself, on any screen, at any amount', async () => {
  for (const [w, h] of [[740, 360], [640, 360], [568, 320], [896, 414], [1280, 720]]) {
    await p.setViewportSize({ width: w, height: h });
    const o = await run(`size();const bad=[],R_=e=>e.getBoundingClientRect(),hit=(a,b)=>a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1;for(const m of[0,340,990,1000]){fresh();G.job=[1,0];kita(m);hudAll();const T_=R_($('perat')),U=R_($('perag')),B=R_($('perab').parentNode);for(const i of['tl','lamp','home'])for(const[n,q]of[['t',T_],['g',U],['b',B]])if(hit(R_($(i)),q))bad.push([i,n,m]);if(hit(T_,U))bad.push(['self',m]);if(hit(R_($('eye')),B))bad.push(['eye',m])}return bad`); assert.deepEqual(o, [], w + 'x' + h) }
  await p.setViewportSize({ width: 740, height: 360 }); await run(`size()`);
});
test('speed: twenty coins on the street cost little', async () => {
  const o = await run(`P.x=0;P.z=17;P.yaw=0;coins().forEach((i,n)=>{i.x=n%5-2;i.z=12-(n/5|0)*2;i.m.position.set(i.x,.55,i.z)});ren.info.autoReset=false;const n=()=>{const c=[],t=[];for(let i=0;i<8;i++){ren.info.reset();step();draw();c.push(ren.info.render.calls);t.push(ren.info.render.triangles)}return[Math.min(...c),Math.min(...t)]};n();const a=n(),g=new Set();for(const i of coins()){i.m.visible=false;i.m.traverse(o=>o.geometry&&g.add(o.geometry))}const c=n();ren.info.autoReset=true;return[a[0]-c[0],a[1]-c[1],g.size]`); assert.ok(o[0] > 0 && o[0] <= 32 && o[1] < 5000 && o[2] == 1, JSON.stringify(o));
});
test('by touch: Simulan plays the new story, Mabilisan goes straight to the 3-minute game, Home brings both back', async () => {
  const q = await open(b, s.url, { width: 740, height: 360, tb: 0 }), m = k => q.waitForFunction(k => __e('mode') == k, k, { timeout: 30000 }), txt = i => q.locator('#' + i).textContent();
  assert.match(await txt('nd'), /₱10,000 ang utang mo\. Mag-ipon ng ₱1,000 na pang-down!/); assert.equal(await txt('quick'), 'Mabilisan: 3 minuto');
  await q.locator('#start').tap(); await m('story'); const L = [await txt('sy')]; for (let i = 0; i < 2; i++) { const was = L[L.length - 1]; await q.waitForTimeout(500); await q.locator('#story').tap({ position: { x: 60, y: 30 } }); await q.waitForFunction(w => document.getElementById('sy').textContent != w, was); L.push(await txt('sy')) }
  assert.deepEqual(L, ['Disyembre 31. Nangutang ka ng ₱10,000 kay Aling Maria para sa media noche at mga regalo. “Mars” ang tawagan ninyo.', 'Mars, ano na? Kahit ₱1,000 muna, mag-down ka na ngayong gabi!', 'Naubos ang pera mo sa handa. Mag-ipon ng ₱1,000 bago ka niya mahuli!']);
  await q.locator('#skip').tap(); await q.waitForFunction(() => !document.getElementById('hint').hidden && !document.getElementById('hx').disabled); assert.match(await txt('ht'), /Pulutin ang mga barya/); await q.locator('#hx').tap(); await m('play'); assert.equal(await q.locator('#pera').isVisible(), true); assert.equal(await q.locator('#clock').isVisible(), false);
  await q.evaluate(() => __e('home()')); await q.locator('#quick').tap(); await q.waitForFunction(() => !document.getElementById('hint').hidden && !document.getElementById('hx').disabled); await q.locator('#hx').tap(); await m('play'); assert.equal(await q.locator('#clock').isVisible(), true); assert.equal(await q.locator('#pera').isVisible(), false);
  assert.deepEqual(q.errors, []); await q.context().close();
});
