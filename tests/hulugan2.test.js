const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
// Down payment mode in the Palengke: ₱1,500, carry the rice to the jeepney, and shout at the meat stall
let s, b, p;
before(async () => { s = await serve(); b = await launch(); p = await open(b, s.url, { width: 740, height: 360, tb: 5 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(150) });
after(async () => { assert.deepEqual(p.errors, []); await b.close(); s.close() });
const PRE = `const fresh=()=>{cr=1;setLv(1);dpOn=true;world();reset();$('title').hidden=$('story').hidden=$('hint').hidden=$('talk').hidden=$('end').hidden=true;$('hud').hidden=false;mode='play';G.intro=false;A.first=false;G.sn=G.fire=G.amp=1e9;G.pl=[];G.bt=1;off();for(const i of items)sc.remove(i.m);items=[];P.x=0;P.z=9;P.yaw=0;inp.mz=0;inp.run=false},off=()=>{A.st='roam';A.wait=1e9;A.x=17;A.z=-19;A.path=[];A.list=[[17,-19]];A.see=0;A.vis=false},step=(n=1)=>{for(let i=0;i<n;i++)tick(1/60)},id=i=>npcs.find(n=>n.id==i),tap=i=>$('opts').children[i].click(),opts=()=>[...$('opts').children].map(q=>q.textContent),said=()=>$('say').textContent,sub=()=>$('sub').textContent,goal_=()=>$('goal').textContent,J=()=>G.dp.jobs,at=(x,z)=>{P.x=x;P.z=z},rice=()=>{chat(id('ninong'));tap(0);tap(0)},meat=()=>{chat(id('berto'));tap(0);tap(0)},sacks=()=>items.filter(i=>i.k=='sako'&&!i.dead),front=()=>{at(8.2,-5.7);P.yaw=0},grab=()=>{A.x=P.x;A.z=P.z-1.2;A.wait=0;caught();for(let i=0;i<400&&mode=='caught';i++)step()},answer=ok=>{sg.p=ok?sg.c:sg.c>.5?0:1;note();for(let i=0;i<150&&mode=='sing';i++)step()};fresh();`;
const run = q => p.evaluate(q => __e(q), `(()=>{${PRE}${q}})()`);

/* the place */
test('coins: fourteen scattered ones, more of them ₱20, all outside the stalls and easy to walk to', async () => {
  const o = await run(`const bad=[];let v=0,n=0;for(let k=0;k<12;k++){reset();const C=items.filter(i=>i.k=='coin');n+=C.length;for(const i of C){v+=i.v;if(!roomy(i.x,i.z)||!open_(i.x,i.z))bad.push([i.x,i.z]);const w=path(0,8,i.x,i.z),e=w[w.length-1];if(!e||hyp(e[0]-i.x,e[1]-i.z)>1)bad.push(['path',i.x,i.z])}}return[bad,n,v/n>14.5&&v/n<19]`); assert.deepEqual(o, [[], 168, true]);
});
test('places: the rice, the back of the jeepney and both meat stalls can be reached', async () => {
  const o = await run(`const bad=[];const[H,B]=J();for(const[x,z]of[H.get,H.put,...B.spots.map(q=>[q[0],q[1]+1.5])]){if(!roomy(x,z))bad.push(['tight',x,z]);const w=path(0,8,x,z),e=w[w.length-1];if(!e||hyp(e[0]-x,e[1]-z)>.9)bad.push(['path',x,z])}return bad`); assert.deepEqual(o, []);
});
test('money bar and debt: ₱1,500 to collect from a debt of ₱9,000, no clock, no SAGAD MODE, and the sun goes down with the money', async () => {
  const o = await run(`reset();const l=G.pl.map(q=>q[1]);hudAll();const a=[$('perag').textContent,$('lives').textContent,getComputedStyle($('clock')).display,l.includes('SAGAD MODE')];G.pl=[];G.intro=false;off();const sun=m=>{G.money=m;step(2);return N.sun};G.t=170;const x=sun(0),y=sun(700),z=sun(1400);return[...a,Math.abs(x-.95)<.01,x>y&&y>z]`); assert.deepEqual(o, ['/ ₱1,500', '₱9,000 · Palusot ×3', 'none', false, true, true]);
});
test('Marites gives the Palengke clue', async () => { assert.equal(await run(`chat(id('marites'));return said()`), 'May sweldo ka na, di ba? Bayaran mo na siya, para makabayad na rin siya!') });

/* Ninong Ed's rice */
test('rice: two sacks to the jeepney, one by one, and Ninong Ed pays ₱400 once', async () => {
  const o = await run(`const out=[];chat(id('ninong'));out.push(said(),opts());tap(0);out.push(said());tap(0);out.push([sel,G.bgs,goal_()]);const put=J()[0].put;at(...put);step(2);out.push([G.sk.on,G.jn[0],G.money,sacks().length,goal_(),items.filter(i=>i.fix).length]);step(90);at(sacks()[0].x,sacks()[0].z+.5);step(3);out.push([G.sk.on,sacks().length,sel]);at(...put);step(2);out.push([G.sk.on,G.jn[0],G.money,G.job[0],sacks().length,items.filter(i=>i.fix).length],sub());chat(id('ninong'));out.push(opts()[0]);return out`);
  assert.deepEqual(o, ['Inaanak, pabuhat ng bigas papunta sa jeepney.', ['Sige po! (₱400)', 'Nasaan si Aling Maria?', 'Mamaya na lang po.'], 'Salamat, inaanak! Dalawang sako lang, sa likod ng jeepney ang lagay. Mabigat, ha!', [6, 1, 'Ikarga ang bigas sa jeepney (0/2)'], [false, 1, 0, 1, 'Kunin ang sako ng bigas (1/2)', 1], [true, 0, 6], [false, 2, 400, 3, 0, 2], 'Ninong Ed: Kumpleto na! Eto ang ₱400 mo, inaanak. Salamat!', 'Patulong po!']);
});
test('rice: you walk slower with a sack, whatever item is in your hand', async () => {
  const o = await run(`const go=()=>{at(0,9);inp.mz=-1;const z=P.z;step(30);inp.mz=0;return+(z-P.z).toFixed(1)};const a=go();rice();const b=go();pickItem(0);const c=go();return[a,b,c,sel]`); assert.deepEqual(o, [2.5, 1.7, 1.7, 0]);
});
test('rice: running puts it down at once, so you can always escape; walking back picks it up again', async () => {
  const o = await run(`rice();at(0,9);inp.mz=-1;inp.run=true;step(30);const out=[[G.sk.on,P.run,sacks().length,9-P.z>3.3],sub(),goal_()];const q=sacks()[0];out.push(dpPins().some(k=>k[0]==q.x&&k[1]==q.z));inp.run=false;inp.mz=0;step(80);at(q.x,q.z+.4);step(3);out.push(G.sk.on,sacks().length);return out`); assert.deepEqual(o, [[false, true, 1, true], 'Ibinaba mo ang bigas. Balikan mo mamaya!', 'Kunin ang sako ng bigas (0/2)', true, true, 0]);
});
test('rice: you do not pick it up while you stand by it, while running or while she chases you', async () => {
  const o = await run(`rice();at(0,9);dpDrop();step(200);const stay=G.sk.on;at(0,12);step(3);const f=()=>{at(0,9.3);step(2);return G.sk.on};A.st='chase';A.lost=0;A.wait=1e9;const a=f();off();inp.run=true;inp.mz=-1;const b2=f();inp.run=false;inp.mz=0;off();return[stay,a,b2,f()]`); assert.deepEqual(o, [false, false, false, true]);
});
test('rice: hiding, or the use button, also puts it down; it waits for you outside', async () => {
  const o = await run(`const out=[];rice();const h=hides.find(h=>h.n=='ilalim ng mesa ng karne');at(h.ox,h.oz);P.yaw=0;off();target=null;act();out.push(hidden==h,G.sk.on,sacks().length);step(60);act();step(80);out.push(hidden,G.sk.on);fresh();rice();sel=6;useItem();out.push(G.sk.on,sacks().length,sel<4);return out`); assert.deepEqual(o, [true, false, 1, null, true, false, 1, true]);
});
test('rice: caught with a sack on you costs only the money; the job goes on', async () => {
  const o = await run(`kita(200);rice();grab();answer(false);const a=[mode,G.money,G.job[0],G.sk.on];return a`); assert.deepEqual(o, ['play', 100, 1, true]);
});

/* Mang Berto's stall */
test('meat stall: three shouts sell everything, and Mang Berto pays ₱300 once', async () => {
  const o = await run(`const out=[];chat(id('berto'));out.push(said());tap(0);out.push(said());tap(0);out.push(goal_());front();step(8);out.push($('act').textContent);for(let i=0;i<3;i++){off();act();out.push(sub(),G.jn[1]);step(185);out.push(sub());out.push(G.money);step(150)}step(8);out.push(G.job[1],findTarget().t);return out`);
  assert.deepEqual(o, ['Mars, pabantay ng karnehan. Sigaw ka lang ng “Baboy! Baka!”', "Salamat, Mars! Kakain lang ako sandali. Tatlong sigaw lang, ubos 'yan!", 'Sumigaw sa karnehan (0/3)', 'Sumigaw', 'Ikaw: BABOY! BAKA! Sariwa pa!', 1, 'Mamimili: Isang kilong baboy nga!', 0, 'Ikaw: BABOY! BAKA! Sariwa pa!', 2, 'Mamimili: Kalahating kilong baka!', 0, 'Ikaw: BABOY! BAKA! Sariwa pa!', 3, 'Mang Berto: Naubos ang paninda! Eto ang ₱300 mo, Mars. Salamat!', 300, 3, 'hide']);
});
test('meat stall: she comes when she is within 18 m, also under the fireworks, and says so; farther away she does not', async () => {
  const f = (d, x = '') => run(`meat();front();A.x=8.2;A.z=-5.7+${d};A.yaw=0;A.dis=9;A.st='roam';${x}act();const st=A.st;A.vis=false;const S=new Set();for(let i=0;i<100;i++){A.see=0;step();S.add(sub())}return[st,[...S].includes("Aling Maria: Boses mo 'yon, Mars!")]`);
  assert.deepEqual(await f(12), ['look', true]); assert.deepEqual(await f(12, 'G.fireOn=5;'), ['look', true]); assert.deepEqual(await f(22), ['roam', false]);
});
test('meat stall: between shouts the same button hides you under the table, and hiding does not lose the sale', async () => {
  const o = await run(`meat();front();step(8);act();step(8);const l=$('act').textContent;act();const h=!!hidden;step(200);const m=$('banner').textContent;off();act();P.yaw=0;for(let i=0;i<130;i++){off();step()}return[l,h,m,G.jn[1],findTarget().t]`); assert.deepEqual(o, ['Magtago', true, 'NABENTA! 1/3', 1, 'sigaw']);
});
test('meat stall: no shout button without the job, during a chase, from far away, or once you have enough', async () => {
  const o = await run(`const t=()=>{front();const q=findTarget();return q&&q.t};const out=[t()];meat();out.push(t());A.st='chase';out.push(t());off();at(8.2,-2);out.push((findTarget()||{}).t=='sigaw');kita(1500);out.push(t());return out`); assert.deepEqual(o, ['hide', 'sigaw', 'hide', false, 'hide']);
});

/* both jobs, map and hand */
test('both jobs: two icons on the map, and the task text follows the nearer one', async () => {
  const o = await run(`rice();dpDrop();meat();G.pn=null;mini(1);const a=Object.keys(G.pn);at(8,-3);const x=dpGoal();at(-1,9);const y=dpGoal();return[a,x,y]`); assert.deepEqual(o, [['6', '7'], 'Sumigaw sa karnehan (0/3)', 'Kunin ang sako ng bigas (0/2)']);
});
test('switching: the sack is one of the items, held in a closed fist, and switching keeps it on you', async () => {
  const o = await run(`rice();const vis=()=>hand.it.map(q=>+q.visible).join('');step(3);const out=[vis(),hand.pose[6].visible,$('use').getAttribute('aria-label'),$('bar4').children.length];G.peel=G.throws=G.candy=G.soda=1;for(let i=0;i<5;i++){swapItem();step(1);out.push(vis())}out.push(G.sk.on);return out`);
  assert.deepEqual(o, ['0000001', true, 'Hawak: Sako ng bigas', 5, '1000000', '0100000', '0010000', '0001000', '0000001', true]);
});
test('a new game starts clean: no sack, no loaded rice, no shouts', async () => {
  const o = await run(`rice();dpLoad();meat();front();act();reset();return[G.sk.on,G.jn,G.job,items.filter(i=>i.k=='sako'||i.fix).length,G.gd,dpPins().length]`); assert.deepEqual(o, [false, [0, 0], [0, 0], 0, 0, 0]);
});

/* paying */
test('enough: the rice and the shouting stop, and paying stamps ₱1,500 with the air fryer joke, then ₱7,500 left', async () => {
  const o = await run(`SV.dp=[1];SV.st=[3,0];SV.tb=1;const out=[];rice();meat();kita(1500);out.push([dpPins().length,heavy(),sacks().length]);A.x=0;A.z=5;A.wait=9;at(0,6.5);const L=[];for(let i=0;i<3000&&mode!='end';i++){step();if(mode=='talk'){L.push(said(),...opts());tap(0)}}out.push(L,mode,$('et').textContent,$('ep').textContent,$('next').textContent,SV.dp,SV.tb);SV.tb=5;return out`);
  assert.deepEqual(o, [[0, false, 0], ['O, bakit ikaw na ang lumapit? Naubos na ang sweldo mo, ano?', 'Hindi, Mars! Eto ang ₱1,500!', 'Himala, may natira sa sweldo mo! ₱7,500 na lang, Mars!', 'Buti na lang, hindi ko itinuloy ang air fryer!', "Air fryer?! Teka… magkano ba 'yon?", 'Hulugan din, Mars!'], 'end', 'Bayad na ang pangalawa!', '₱7,500 na lang ang utang mo kay Aling Maria.', 'Susunod: Eskwelahan', [1, 1], 2]);
});
test('enough by a job: the last sack or the last shout can fill the bar without an error', async () => {
  const o = await run(`const out=[];rice();G.money=1200;G.jn[0]=1;at(...J()[0].put);step(5);out.push([G.money,G.full,mode]);fresh();meat();G.money=1300;G.jn[1]=2;front();act();step(200);out.push([G.money,G.full,mode]);return out`); assert.deepEqual(o, [[1500, true, 'play'], [1500, true, 'play']]);
});
test('by touch: Barangay paid, Susunod opens the Palengke story, and Mabilisan is still there', async () => {
  const q = await open(b, s.url, { width: 740, height: 360, tb: 1 }), txt = i => q.locator('#' + i).textContent();
  if(await q.evaluate(() => __e('cr')) != 1) await q.locator('#rds button').nth(1).tap(); assert.match(await txt('nd'), /₱9,000 ang utang mo\. Mag-ipon ng ₱1,500 na pang-down!/); assert.equal(await q.locator('#quick').isVisible(), true);
  await q.evaluate(() => __e("cr=0;dpOn=true;world();reset();$('title').hidden=true;finish('win')")); await q.locator('#next').tap(); await q.waitForFunction(() => __e('mode') == 'story');
  assert.deepEqual(await q.evaluate(() => __e('[cr,G.dp.goal,G.dp.story.map(q=>q[1])]')), [1, 1500, ['Enero 15, araw ng sweldo. Namamalengke ka sa palengke. Punong-puno ang plastic mo!', 'Uy, Mars! May pampalengke ka, pero walang pang-down?!', 'Namamalengke rin pala siya! Mag-ipon ng ₱1,500!']]);
  assert.deepEqual(q.errors, []); await q.context().close();
});
