const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
// Down payment mode in the Barangay: no clock, collect ₱1,000, walk up to Aling Maria and pay
let s, b, p;
before(async () => { s = await serve(); b = await launch(); p = await open(b, s.url, { width: 740, height: 360, tb: 5 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(150) });
after(async () => { assert.deepEqual(p.errors, []); await b.close(); s.close() });
const PRE = `const fresh=()=>{cr=0;setLv(1);dpOn=true;world();reset();$('title').hidden=$('story').hidden=$('hint').hidden=$('talk').hidden=$('end').hidden=true;$('hud').hidden=false;mode='play';G.intro=false;A.first=false;G.sn=G.fire=G.amp=1e9;G.pl=[];A.wait=1e9;A.x=17;A.z=-12;A.path=[];A.list=[[17,-12]];P.x=0;P.z=4;P.yaw=0},step=(n=1)=>{for(let i=0;i<n;i++)tick(1/60)},id=i=>npcs.find(n=>n.id==i),tap=i=>$('opts').children[i].click(),opts=()=>[...$('opts').children].map(q=>q.textContent),said=()=>$('say').textContent,sub=()=>$('sub').textContent,held=()=>[4,5].find(k=>dpOnMe().some(j=>j.hold==k))||0,coins=()=>items.filter(i=>i.k=='coin'&&!i.dead),grab=()=>{A.x=0;A.z=P.z-1.2;A.wait=0;caught();for(let i=0;i<400&&mode=='caught';i++)step()},answer=ok=>{sg.p=ok?sg.c:sg.c>.5?0:1;note();for(let i=0;i<150&&mode=='sing';i++)step()};fresh();`;
const run = q => p.evaluate(q => __e(q), `(()=>{${PRE}${q}})()`);

/* coins */
test('coins: twelve single coins, never in a row, all in the open, and you can walk to each one', async () => {
  const o = await run(`const bad=[];let v20=0,n=0;for(let k=0;k<15;k++){fresh();const C=coins();n+=C.length;for(const i of C){if(!(i.v==10||i.v==20)||i.m.parent!=sc||!i.m.visible)bad.push('coin');v20+=i.v==20;if(!roomy(i.x,i.z)||houses.some(q=>Math.abs(i.x-q.cx)<4.6&&Math.abs(i.z-q.cz)<4.1)||Math.abs(i.x)>BX||Math.abs(i.z)>BZ)bad.push([i.x,i.z]);if(items.some(j=>j!=i&&hyp(i.x-j.x,i.z-j.z)<3.5))bad.push('near');const w=path(0,0,i.x,i.z),e=w[w.length-1];if(!e||hyp(e[0]-i.x,e[1]-i.z)>1)bad.push(['path',i.x,i.z])}}return[bad,n,v20/n>.25&&v20/n<.55]`); assert.deepEqual(o, [[], 180, true]);
});
test('coins and items: the places are different in every game, all over the barangay', async () => {
  const o = await run(`const S=new Set(),K=new Set(),Z=new Set();let n=0;for(let k=0;k<15;k++){fresh();K.add(items.filter(i=>i.k!='coin').map(i=>i.k).sort().join());for(const i of items){n++;S.add(i.x.toFixed(1)+','+i.z.toFixed(1));Z.add((i.x>12?2:i.x<-12?0:1)+'/'+(i.z>6?2:i.z<-6?0:1))}}return[S.size/n>.95,K.size>3,Z.size]`); assert.deepEqual(o, [true, true, 9]);
});
test('coins: a silver one adds ₱10 and a big gold one ₱20', async () => {
  const o = await run(`const out=[];for(const v of[10,20]){fresh();const c=coins().find(i=>i.v==v);for(const i of items)if(i!=c){i.dead=1;sc.remove(i.m)}items=[c];P.x=c.x;P.z=c.z+.3;step(3);out.push(G.money,$('perat').textContent,items.includes(c))}return out`); assert.deepEqual(o, [10, '₱10', false, 20, '₱20', false]);
});
test('coins: a new one comes after 4 to 20 seconds, somewhere away from you, never two at once on a clock', async () => {
  const o = await run(`const bad=[],T=[];for(let n=0;n<40;n++){fresh();const c=pick(coins());c.dead=1;sc.remove(c.m);items=items.filter(i=>!i.dead);const was=new Set(items);let t=0;while(coins().length<12&&t<40){dpTick(.1);t+=.1}T.push(t);const q=coins().find(i=>!was.has(i));if(!q||hyp(q.x-P.x,q.z-P.z)<9)bad.push(t)}return[bad,Math.min(...T)>=3.9,Math.max(...T)<20.5,Math.max(...T)-Math.min(...T)>6]`); assert.deepEqual(o, [[], true, true, true]);
});
test('items: a picked one comes back as any item, at a random time and place', async () => {
  const o = await run(`const K=new Set(),T=[],bad=[];for(let n=0;n<40;n++){fresh();const i=items.find(i=>i.k=='saging'||i.k=='kendi'||i.k=='sopdrinks'||i.k=='tsinelas');P.x=i.x;P.z=i.z;tick(1/60);const q=G.re[G.re.length-1];if(!q){bad.push(n);continue}K.add(q.k);T.push(q.t)}return[bad,K.size,Math.min(...T)>9.5,Math.max(...T)<36.1,Math.max(...T)-Math.min(...T)>10]`); assert.deepEqual(o, [[], 4, true, true, true]);
});
test('coins on the map: only the ones near you, so you have to look around', async () => {
  const o = await run(`const px=()=>{mini(1);const d=mc.getImageData(0,0,280,280).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]>250&&d[i+1]>205&&d[i+1]<225&&d[i+2]<90)n++;return n};for(const i of items){i.dead=1;sc.remove(i.m)}items=[];for(const n of npcs)G.got[n.id]=1;G.job=[3,3];const none=px();const c=spawn('coin20',P.x+4,P.z-3,.55,20);c.k='coin';const near=px();c.x=P.x;c.z=P.z-11;return[near-none>20,px()-none]`); assert.deepEqual(o, [true, 0]);
});
test('coins: she hears one from 10 m, not from farther, and not under the fireworks', async () => {
  const f = (d, x = '') => run(`P.x=0;P.z=6;A.x=0;A.z=6-${d};A.yaw=PI;A.wait=1e9;A.dis=9;A.st='roam';G.cb=0;A.say=9;${x}dpClink();return[A.st,sub()]`);
  assert.deepEqual(await f(8), ['look', 'Aling Maria: May narinig akong barya!']); assert.equal((await f(12))[0], 'roam'); assert.equal((await f(8, 'G.fireOn=5;'))[0], 'roam'); assert.equal((await f(8, "A.stun=2;A.sk='slip';"))[0], 'roam'); assert.equal((await f(8, 'G.intro=true;'))[0], 'roam');
});
test('money: never goes over ₱1,000, and an ampao gives ₱100', async () => {
  const o = await run(`kita(950);kita(300);const a=[G.money,$('perat').textContent];fresh();items.forEach(i=>sc.remove(i.m));items=[];G.ampI=spawn('ampao',P.x,P.z-.4,.9);G.ampT=9;const n=G.pal;step(3);return[a,G.money,G.pal==n]`); assert.deepEqual(o, [[1000, '₱1,000'], 100, true]);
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
  const o = await run(`const out=[],L=id('lola'),B=id('berto');out.push([dpWants(L),dpWants(B)]);chat(L);out.push(said(),opts());tap(0);out.push(said());tap(0);out.push([mode,G.job[0],held(),$('goal').textContent,dpWants(L),dpWants(B)]);hand.show();out.push(hand.it.map(q=>q.visible),sub());chat(L);out.push(said());tap(0);chat(B);out.push(said());tap(0);out.push([G.money,G.job[0],held(),dpWants(B)]);chat(L);out.push(opts()[0]);mode='play';return out`);
  assert.deepEqual(o, [[true, false], 'Apo, pakidala naman ng bibingka kay Berto.', ['Sige po! (₱300)', 'Nasaan si Aling Maria?', 'Mamaya na lang po.'], 'Salamat, apo! Nasa dulo siya ng kalsada, malapit sa court.', ['play', 1, 4, 'Ihatid ang bibingka kay Mang Berto', false, true], [false, false, false, false, true, false, false], 'Sundan ang berdeng icon sa mapa!', 'Hinihintay na ni Berto ang bibingka, apo! Nasa dulo siya ng kalsada.', 'Ayun, ang bibingka ko! Eto ang ₱300 mo, Mars. Salamat!', [300, 3, 0, false], 'Patulong po!']);
});
test('Jun: the slippers lie where he says, you can reach them, and he pays ₱200', async () => {
  const o = await run(`const bad=[],S_=new Set();for(let n=0;n<24;n++){fresh();const J=id('jun');P.x=n%2?0:-14.6;P.z=n%3*5;chat(J);if(said()!='Pre, pahanap ng tsinelas ko!')bad.push(said());tap(0);const t=said();tap(0);const i=items.find(q=>q.k=='sapin'),a=G.dp.jobs[1].at.find(q=>q[0]==i.x&&q[1]==i.z);S_.add(a[2]);if(!t.includes(a[2])||!roomy(i.x,i.z)||hyp(i.x-P.x,i.z-P.z)<=8)bad.push([t,a]);const w=path(0,0,i.x,i.z),e=w[w.length-1];if(!e||hyp(e[0]-i.x,e[1]-i.z)>1)bad.push('path');if(dpWants(J)||held())bad.push('early');P.x=i.x;P.z=i.z+.4;step(3);if(G.job[1]!=2||held()!=5||!dpWants(J)||$('goal').textContent!='Ibalik ang tsinelas kay Jun')bad.push(['found',G.job[1],$('goal').textContent]);const m=G.money;chat(J);tap(0);if(G.money!=m+200||G.job[1]!=3||held())bad.push('pay')}return[bad,S_.size]`); assert.deepEqual(o, [[], 4]);
});
test('jobs: you can say later, and you can do both at the same time', async () => {
  const o = await run(`const out=[],L=id('lola'),J=id('jun');chat(L);tap(2);out.push([mode,G.job[0],dpWants(L)]);chat(L);tap(0);tap(0);chat(J);tap(0);tap(0);out.push([...G.job]);const i=items.find(q=>q.k=='sapin');P.x=i.x;P.z=i.z+.4;step(3);out.push([...G.job],$('goal').textContent);chat(J);tap(0);out.push(held(),$('goal').textContent);chat(id('berto'));tap(0);out.push(G.money>=500,[...G.job]);return out`); assert.deepEqual(o, [['play', 0, true], [1, 1], [1, 2], 'Ibalik ang tsinelas kay Jun', 4, 'Ihatid ang bibingka kay Mang Berto', true, [3, 3]]);
});
const vis = `const vis=()=>hand.it.map(q=>+q.visible).join('');`;
test('switching: the bibingka and the slippers are items too, and every press shows the next one', async () => {
  const o = await run(`${vis}const out=[];G.peel=2;G.throws=1;G.candy=0;G.soda=1;chat(id('lola'));tap(0);tap(0);out.push([sel,vis(),$('use').getAttribute('aria-label'),$('usen').textContent]);const go=d=>{swapItem(d);step(2);return vis()};out.push([go(),go(),go(),go()]);G.job[1]=1;spawn('sapin',P.x,P.z-.3,.6);step(3);out.push([sel,vis(),$('bar4').children.length]);out.push([go(),go(),go(),go(),go()]);out.push([go(-1),go(-1)]);pickItem(0);out.push(vis());pickItem(4);out.push(vis());return out`);
  assert.deepEqual(o, [[4, '0000100', 'Hawak: Bibingka', ''], ['1000000', '0100000', '0001000', '0000100'], [5, '0000010', 6], ['1000000', '0100000', '0001000', '0000100', '0000010'], ['0000100', '0001000'], '1000000', '0000100']);
});
test('switching: you still have the bibingka after using a banana, and you can deliver it with any item in your hand', async () => {
  const o = await run(`${vis}const out=[];G.peel=2;chat(id('lola'));tap(0);tap(0);pickItem(0);useItem();step(120);out.push([G.peel,vis(),G.bib,G.peels.length]);useItem();step(120);out.push([G.peel,sel!=0,G.bib]);pickItem(1);step(2);chat(id('berto'));out.push(said(),vis());tap(0);step(2);out.push([G.money,G.bib,sel<4,vis()[4]]);return out`);
  assert.deepEqual(o, [[1, '1000000', 1, 1], [0, true, 1], 'Ayun, ang bibingka ko! Eto ang ₱300 mo, Mars. Salamat!', '0000100', [300, 0, true, '0']]);
});
test('switching: pressing use on the bibingka only tells you where it goes; without one there is nothing to switch to', async () => {
  const o = await run(`const out=[];chat(id('lola'));tap(0);tap(0);useItem();step(60);out.push(sub(),hand.act,G.bib,sel);fresh();out.push([G.bib,G.sap,$('bar4').children.length]);pickItem(4);out.push(sel);for(let i=0;i<8;i++){swapItem();out.push(sel<4)}return out`);
  assert.deepEqual(o, ['Ihatid ang bibingka kay Mang Berto!', null, 1, 4, [0, 0, 4], 0, ...Array(8).fill(true)]);
});
test('switching: caught, out of chances or paid: nothing stays stuck in your hand', async () => {
  const o = await run(`${vis}const out=[];chat(id('lola'));tap(0);tap(0);P.x=0;P.z=8;grab();answer(false);out.push([G.bib,sel]);kita(1000);step(3);out.push([G.bib,sel<4,vis()[4]]);reset();step(2);out.push([G.bib,sel,vis()[4]]);dpOn=false;reset();step(2);out.push([G.bib,$('bar4').children.length]);return out`); assert.deepEqual(o, [[1, 4], [0, true, '0'], [0, 0, '0'], [0, 4]]);
});
test('map: the mission icon points to Mang Berto from everywhere, on the rim when he is far, and moves on when you are done', async () => {
  const o = await run(`const bad=[];const B=id('berto');mini(1);if(dpPins().length)bad.push('none yet');chat(id('lola'));tap(0);tap(0);let far=0,near=0;for(const[x,z]of POINTS)for(let a=0;a<8;a++){P.x=x;P.z=z;P.yaw=a*PI/4;P.back=0;G.pn=null;mini(1);const[X,Y,f]=G.pn[4],l=hyp(X,Y);if(l>.82)bad.push(['out',l]);const dx=B.x-x,dz=B.z-z,u=Math.cos(P.yaw),v=Math.sin(P.yaw),wx=dx*u-dz*v,wy=dx*v+dz*u;if(f){far++;if(l<.68)bad.push('rim')}else near++;if(hyp(dx,dz)>12){const q=Math.atan2(wy,wx)-Math.atan2(Y,X);if(Math.cos(q)<.9)bad.push(['way',x,z,a])}}chat(B);tap(0);if(dpPins().length)bad.push('left');return[bad,far>20,near>10]`); assert.deepEqual(o, [[], true, true]);
});
test('map: with Jun the icon first shows the slippers, then Jun; with both jobs you see both icons', async () => {
  const o = await run(`const out=[];chat(id('jun'));tap(0);tap(0);const i=items.find(q=>q.k=='sapin'),J=id('jun');out.push(dpPins().length,dpPins()[0][0]==i.x&&dpPins()[0][1]==i.z,sub());P.x=i.x;P.z=i.z+.4;step(3);out.push(dpPins().length,dpPins()[0][0]==J.x&&dpPins()[0][1]==J.z);chat(id('lola'));tap(0);tap(0);G.pn=null;mini(1);out.push(Object.keys(G.pn));kita(1000);out.push(dpPins().length);return out`); assert.deepEqual(o, [1, true, 'Sundan ang berdeng icon sa mapa!', 1, true, ['4', '5'], 0]);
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
  assert.deepEqual(o.slice(0, 2), [['play', 180, 2, "Aling Maria: Pang-tubo lang 'to, Mars!"], ['play', 90, 1, "Aling Maria: Pang-tubo lang 'to, Mars!"]]); assert.deepEqual([o[2][0], o[2][1]], ['end', 0]); assert.deepEqual(o.slice(3), ['Ubos ang palusot mo!', 'Kinuha niya ang ₱90 mo. Pang-tubo lang daw! Mag-ipon ulit!', true, false, [0, 3, 12]]);
});
test('caught: with no money she gets nothing, but it still costs a chance; what you carry stays with you', async () => {
  const o = await run(`chat(id('lola'));tap(0);tap(0);P.x=0;P.z=8;grab();const a=$('sn').textContent;answer(false);return[a,G.money,G.pal,sub(),G.job[0],held()]`); assert.deepEqual(o, ['Magpalusot! Itigil ang bola sa puti.', 0, 2, 'Aling Maria: Wala ka pa ring pera?! Babalikan kita!', 1, 4]);
});
test('caught: she takes whole tens and never more than you have', async () => { const o = await run(`const bad=[];for(let m=0;m<=1000;m+=10){G.money=m;const v=dpCut();if(v%10||v>m/2||v<m/2-10)bad.push([m,v])}return bad`); assert.deepEqual(o, []) });

/* enough money */
test('enough: she stops chasing, the coins are gone, and nobody can hurt you any more', async () => {
  const o = await run(`const out=[];P.x=0;P.z=8;A.x=0;A.z=2;A.st='chase';A.wait=0;kita(1000);out.push([G.full,A.st,coins().length,$('goal').textContent,sub(),$('pera').classList.contains('puno')]);step(30);out.push(dpWants(id('lola')),noise(P.x,P.z,99));for(const h of hides.slice(0,1)){hidden=h;P.x=h.x;P.z=h.z;A.x=h.ox;A.z=h.oz;A.st='roam';A.wait=9;for(let i=0;i<300;i++)step();out.push(mode,P.danger,+$('red').style.opacity);hidden=null}return out`);
  assert.deepEqual(o, [[true, 'look', 0, 'Lapitan mo siya at magbayad!', ': Sapat na! Bayaran mo na siya!'.slice(2), true], false, false, 'play', 0, 0]);
});
test('enough: she sees you, asks why you come closer, and the moment you meet you pay', async () => {
  const o = await run(`P.x=0;P.z=8;kita(1000);A.x=0;A.z=1;A.yaw=0;A.st='roam';A.wait=0;A.list=[[0,12]];const S_=new Set();let red=0;for(let i=0;i<900&&mode=='play';i++){step();S_.add(sub());red=Math.max(red,+$('red').style.opacity)}return[mode,[...S_].includes('Aling Maria: Bakit ikaw na ang lumalapit?!'),red,curF]`); assert.deepEqual(o, ['bayad', true, 0, 'calm']);
});
test('enough: you can also walk up from behind; through a wall does not count', async () => {
  const o = await run(`kita(1000);A.x=0;A.z=6;A.yaw=PI;A.st='roam';A.wait=99;P.x=0;P.z=7.5;step(3);const a=mode;fresh();blk(0);kita(1000);A.x=-5.5;A.z=2.2;A.wait=99;P.x=-3.9;P.z=2.2;step(3);return[a,sees(A.x,A.z,P.x,P.z)?'open':mode]`); assert.equal(o[0], 'bayad'); assert.ok(['play', 'open'].includes(o[1]));
});
test('paying: her question, the money, the stamp, her smile, then ₱9,000 left', async () => {
  const o = await run(`SV.dp=[];SV.st=[0];SV.tb=0;const out=[];kita(1000);A.x=0;A.z=5;A.wait=9;P.x=0;P.z=6.5;const till=f=>{for(let i=0;i<900&&!f();i++)step()};till(()=>mode=='talk');out.push(said(),opts());tap(0);step(20);out.push([mode,pera1.visible,nm.li.visible,nm.it.visible]);till(()=>G.bs==2);out.push(curF,pera1.visible);till(()=>mode=='talk');out.push(said(),opts());tap(0);step(3);out.push([mode,$('et').textContent,$('ep').textContent,$('rate').textContent,$('next').hidden,$('next').textContent],SV.dp,SV.tb,SV.st[0]);SV.tb=5;return out`);
  assert.deepEqual(o, ['O, bakit ikaw na ang lumapit? Wala ka na namang pambayad, ano?', ['Meron, Mars! Eto ang ₱1,000!'], ['bayad', true, true, false], 'saya', false, "Totoo ba 'to?! ₱9,000 na lang! Manigong Bagong Taon, Mars!", ['Manigong Bagong Taon, Mars!'], ['end', 'Bayad na ang una!', '₱9,000 na lang ang utang mo kay Aling Maria. Susunod na hulog: ₱1,500.', '★★☆', false, 'Susunod: Palengke'], [1], 1, 2]);
});
test('stars: one for paying, one for no bad palusot, one for both jobs', async () => {
  const o = await run(`const f=(m,j)=>{fresh();G.mali=m;G.job=j;G.won=true;dpEnd('win');return $('rate').textContent};return[f(1,[0,3]),f(0,[0,3]),f(1,[3,3]),f(0,[3,3])]`); assert.deepEqual(o, ['★☆☆', '★★☆', '★★☆', '★★★']);
});
test('paying from anywhere: rain, Buboy, Marites, a hiding spot or brownout never break the scene', async () => {
  const o = await run(`const bad=[];for(const k of['rain','boy','mar','bo','big']){fresh();if(k=='rain')rainOn(1);if(k=='boy'){N.boy=1;BO.g.visible=true;BO.st='follow'}if(k=='mar'){N.mar=1;npcs[4].g.visible=true}if(k=='bo')G.bo=5;if(k=='big')nm.scale.setScalar(1.22);kita(1000);A.x=0;A.z=5;A.wait=9;P.x=0;P.z=6.5;let n=0;for(let i=0;i<2500&&mode!='end';i++){step();if(mode=='talk'){n++;if(BO.g.visible||npcs[4].g.visible||Math.abs(nm.scale.x-1.08)>.01||nm.position.z>-10.5)bad.push([k,'scene']);tap(0)}}if(mode!='end'||n!=2)bad.push([k,mode,n]);N.boy=N.mar=0}return bad`); assert.deepEqual(o, []);
});

/* the rest of the game stays the same */
test('Mabilisan and the three places after the Palengke: the 3-minute game, with its clock and no money bar', async () => {
  const o = await run(`const out=[];for(let r=0;r<5;r++){dpOn=r>1;cr=r;world();reset();$('hud').hidden=false;mode='play';out.push([!!G.dp,G.pal,getComputedStyle($('pera')).display,getComputedStyle($('clock')).display,G.pl[G.pl.length-1][1],items.some(i=>i.k=='coin')])}cr=0;return out`); for (const q of o) assert.deepEqual(q, [false, 1, 'none', 'block', 'SAGAD MODE', false]);
});
test('screen: the money bar never touches the map box, the buttons or itself, on any screen, at any amount', async () => {
  for (const [w, h] of [[740, 360], [640, 360], [568, 320], [896, 414], [1280, 720]]) {
    await p.setViewportSize({ width: w, height: h });
    const o = await run(`size();const bad=[],R_=e=>e.getBoundingClientRect(),hit=(a,b)=>a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1;for(const m of[0,340,990,1000]){fresh();G.job=[1,0];kita(m);hudAll();const T_=R_($('perat')),U=R_($('perag')),B=R_($('perab').parentNode);for(const i of['tl','lamp','home'])for(const[n,q]of[['t',T_],['g',U],['b',B]])if(hit(R_($(i)),q))bad.push([i,n,m]);if(hit(T_,U))bad.push(['self',m]);if(hit(R_($('eye')),B))bad.push(['eye',m])}return bad`); assert.deepEqual(o, [], w + 'x' + h) }
  await p.setViewportSize({ width: 740, height: 360 }); await run(`size()`);
});
test('speed: twelve coins on the street cost little', async () => {
  const o = await run(`P.x=0;P.z=17;P.yaw=0;coins().forEach((i,n)=>{i.x=n%5-2;i.z=12-(n/5|0)*2;i.m.position.set(i.x,.55,i.z)});ren.info.autoReset=false;const n=()=>{const c=[],t=[];for(let i=0;i<8;i++){ren.info.reset();step();draw();c.push(ren.info.render.calls);t.push(ren.info.render.triangles)}return[Math.min(...c),Math.min(...t)]};n();const a=n(),g=new Set();for(const i of coins()){i.m.visible=false;i.m.traverse(o=>o.geometry&&g.add(o.geometry))}const c=n();ren.info.autoReset=true;return[a[0]-c[0],a[1]-c[1],g.size]`); assert.ok(o[0] > 0 && o[0] <= 32 && o[1] < 5000 && o[2] == 2, JSON.stringify(o));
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
