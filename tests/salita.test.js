const { test, before, after } = require('node:test'), assert = require('node:assert'), { serve, launch, open } = require('./helper');
// What everybody says: the reason they are in each place, who says po, one voice and one colour for each person
let s, b, p, code; const PL = ['Barangay', 'Palengke', 'Eskwelahan', 'Perya', 'Sayawan'], A5 = [0, 1, 2, 3, 4];
before(async () => { s = await serve(); b = await launch(); p = await open(b, s.url, { width: 740, height: 360, tb: 5 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0 }); await p.waitForTimeout(200); code = (await (await fetch(s.url)).text()).split('\n').filter(l => l.length < 20000).join('\n') });
after(async () => { assert.deepEqual(p.errors, []); await b.close(); s.close() });
const START = r => `cr=${r};setLv(1);world();reset();$('title').hidden=$('story').hidden=$('hint').hidden=$('talk').hidden=true;$('hud').hidden=false;mode='play';hidden=null;G.intro=false;A.first=false;A.st='roam';A.x=17;A.z=-12;A.list=[[17,-12]];A.wait=1e9;A.path=[];G.sn=G.fire=G.amp=1e9;G.pl=[];const step=(n=1)=>{for(let i=0;i<n;i++)tick(1/60)};`;
const run = (r, q) => p.evaluate(q => __e(q), `(()=>{${START(r)}${q}})()`);
const TELL = r => `cr=${r};world();$('title').hidden=true;$('hint').hidden=true;hintOk=false;story();`;

/* why everyone is there */
test('story: each place says what you came for, she answers it, and the last line says how long to hide', async () => {
  const st = await run(0, `return RS.map(q=>q.story)`), you = [/media noche/, /Namamalengke ka/, /Hinatid mo ang anak mo/, /kasama ang ka-date mo/, /Sa bakuran mo ang sayawan/], her = [/bago mag-alas dose/, /May pampalengke ka, pero walang pambayad/, /Hinatid ko rin si Buboy.*May pambaon/, /May pang-date ka, pero walang pambayad/, /May pa-sayawan ka, pero walang pambayad/];
  for (const r of A5) { assert.match(st[r][0][1], you[r]); assert.equal(st[r][1][0], 'Aling Maria'); assert.match(st[r][1][1], her[r]); assert.match(st[r][2][1], /hanggang/, PL[r]) }
});
test('story: her first shout fits the place and no two places share it', async () => {
  const h = await run(0, `return RS.map(q=>q.hi)`), want = [/ano na\?/, /mga paninda/, /calculator/, /Ferris wheel/, /bakuran mo/]; for (const r of A5) assert.match(h[r], want[r]); assert.equal(new Set(h).size, 5);
  for (const r of A5) assert.equal(await p.evaluate(q => __e(q), `(()=>{cr=${r};hintOk=true;go();return $('sub').textContent})()`), 'Aling Maria: ' + h[r]);
});
test('lines: every place has its own lines, nobody repeats, and nothing from another place slips in', async () => {
  const L = await run(0, `return LN.map(q=>[...q.look,...q.hoy,...q.run,...q.ex])`), all = L.flat(); assert.equal(new Set(all).size, all.length);
  const own = [/media noche|bagong taon|new year/i, /isda|pamalengke|sweldo|paninda/i, /attendance|calculator|solution|hallway|aklatan|library/i, /Horror House|carousel|valentine|cotton candy/i, /sayaw|lechon|DJ|pansit/i];
  for (const r of A5) { assert.ok(L[r].some(q => own[r].test(q)), PL[r]); for (const k of A5) if (k != r) for (const q of L[r]) assert.doesNotMatch(q, own[k], PL[r] + ' uses a line of ' + PL[k]) }
});
test('lines: the flower joke of the seller is gone, the calculator and the roses stay', () => { assert.doesNotMatch(code, /May bulaklak ako para sa iyo/); assert.match(code, /Roses are red, ang utang mo ay due!/); assert.match(code, /Magkuwentahan tayo!/) });
test('horn: she asks if it is midnight already only where midnight is near', async () => {
  for (const r of A5) {
    const o = await run(r, `const S_=new Set();for(let i=0;i<80;i++){A.stun=0;G.done=false;lure({x:A.x-2,z:A.z,n:0,ok:false});S_.add($('sub').textContent)}return[...S_].filter(q=>/ingay/i.test(q))`);
    assert.ok(o.length, PL[r]); for (const q of o) assert[r == 0 || r == 3 ? 'match' : 'doesNotMatch'](q, /Alas dose/, PL[r]) }
});
test('store: only the Barangay has the store of Aling Maria', async () => {
  assert.equal(code.split('Tindahan ni Aling Maria').length - 1, 1); assert.doesNotMatch(code, /(Kantina|Palamig) ni Aling Maria|tindahan niya/);
  for (const n of ['Tindahan ng Palengke', 'Kantina ng Eskwelahan', 'Palamig sa Perya']) assert.ok(code.includes(n), n);
});

/* neighbours */
test('neighbours: each says why they are in this place, and stands beside what they talk about', async () => {
  const want = { 1: { lola: [/gulay/, 'sa gulayan'], ninong: [/bigas/, 'sa bigasan'], jun: [/ukay/, 'sa ukay-ukay'], berto: [/pampulutan/, 'sa karnehan'] }, 2: { lola: [/apo ko/], ninong: [/gate/, 'sa may labasan'], jun: [/kapatid/], berto: [/hardin/] }, 3: { lola: [/bingo/, 'sa bingo'], ninong: [/Kumakain/, 'sa mga pagkain'], jun: [/Ferris wheel/, 'sa may Ferris wheel'], berto: [/bump car/, 'sa bump car'] }, 4: { lola: [/Kumain ka na ba/], ninong: [/lechon/, 'sa may lechon'], jun: [/sayaw/], berto: [/kawa/, 'sa may lechon'] } };
  for (const r of [1, 2, 3, 4]) {
    const o = await run(r, `const out={};for(const n of npcs){chat(n);const t=$('say').textContent;mode='play';const w=at_.where.map(q=>[hyp(q[1]-n.x,q[2]-n.z),q[0]]);out[n.id]=[t,Object.fromEntries(w.map(q=>[q[1],q[0]]))]}return out`);
    for (const k in want[r]) { const [re, at] = want[r][k]; assert.match(o[k][0], re, PL[r] + ' ' + k); if (at) assert.ok(o[k][1][at] < 8, `${PL[r]} ${k} is ${o[k][1][at]} m from ${at}`) } }
});
test('neighbours: a different greeting in every place, and the gift still works the same', async () => {
  const all = {}; for (const r of A5) {
    const o = await run(r, `const out=[];for(const n of npcs){chat(n);const hi=$('say').textContent,b=[...$('opts').children].map(q=>q.textContent),g=[G.candy,G.peel,G.throws,G.soda];if(n.id!='marites'){$('opts').children[0].click();$('opts').children[0].click()}const g2=[G.candy,G.peel,G.throws,G.soda];mode='play';out.push([n.id,hi,b,g2.map((q,i)=>q-g[i]).join()])}return out`);
    for (const [id, hi, b, d] of o) { (all[id] = all[id] || new Set()).add(hi); assert.equal(d, { lola: '2,0,0,0', ninong: '0,3,0,0', jun: '0,0,3,0', berto: '0,0,0,2', marites: '0,0,0,0' }[id]); assert.ok(b.includes('Nasaan si Aling Maria?')) } }
  for (const k in all) assert.equal(all[k].size, 5, k);
});
test('po: for Lola, Ninong and Mang Berto, never for Jun, Marites or Aling Maria', async () => {
  const o = await run(0, `const out={};for(const n of npcs){const L=[];const see=()=>L.push(...[...$('opts').children].map(q=>q.textContent));for(const path of[[0,0],[1,0],[0]]){G.got={};chat(n);see();for(const i of path){const e=$('opts').children[i];if(!e||$('talk').hidden)break;e.click();if(!$('talk').hidden)see()}mode='play';$('talk').hidden=true}out[n.id]=L}return out`);
  for (const k of ['lola', 'ninong', 'berto']) { const q = o[k].filter(t => /^(Patulong|Salamat|Sige)/.test(t)); assert.ok(q.length >= 3); for (const t of q) assert.match(t, /\bpo\b/, k) } for (const k of ['jun', 'marites']) for (const t of o[k]) assert.doesNotMatch(t, /\bpo\b/, k);
  const mine = await run(0, `return[...EXC,...LN.flatMap(q=>q.ex)]`); for (const t of mine) assert.doesNotMatch(t, /\bpo\b/); assert.doesNotMatch(code, /ano po kasi/);
});
test('telling on you: Marites calls Aling Maria, Buboy calls his Lola Maria, in every place', async () => {
  for (const r of A5) { const o = await run(r, `N.boy=1;BO.off=0;const q=pick(POINTS);BO.x=P.x;BO.z=P.z-3;BO.yaw=0;BO.see=2;BO.st='roam';boy(1/60);BO.see=.99;const S2=[...solids];solids.length=0;for(let i=0;i<30&&!/LOLA/.test($('sub').textContent);i++){BO.x=P.x;BO.z=P.z-3;BO.yaw=0;boy(1/60)}solids.push(...S2);const a=$('sub').textContent;const m=npcs[4];m.off=false;chat(m);$('opts').children[0].click();return[a,$('say').textContent]`); assert.equal(o[0], 'Buboy: LOLA MARIA! ANDITO SIYA!', PL[r]); assert.match(o[1], /ALING MARIA! ANDITO SIYA!$/) }
});
test('hat: Ninong wears the Santa hat for New Year only, also when you go back and forth', async () => {
  for (const r of [0, 1, 0, 4, 2, 3, 0]) assert.equal(await run(r, `const n=npcs[1];return n.g.santa.visible&&n.g.visible&&n.g.santa.children.length>0`), r == 0, PL[r]);
});

/* voices and colours */
test('voice: only one place in the code picks the pitch, and everyone who talks has a voice', () => {
  assert.equal((code.match(/[^.\w]speak\(/g) || []).length, 2, 'speak is called from vo only'); const VO = code.match(/const VO=\{([^}]*)\}/)[1], names = [...VO.matchAll(/(?:'([^']+)'|(\w+)):/g)].map(q => q[1] || q[2]);
  const said = new Set([...code.matchAll(/\b(?:say|talk|L|v)\('([A-Z][^']*)',/g)].map(q => q[1])); said.delete('Ikaw at Aling Maria'); for (const n of said) assert.ok(names.includes(n), n + ' has no voice'); assert.ok(said.size >= 10); assert.equal(new Set([...VO.matchAll(/:([\d.]+)/g)].map(q => q[1])).size, names.length, 'two people share a voice');
});
test('voice: the same person sounds the same in every place, whatever they say, and every line is spoken', async () => {
  const seen = {}; for (const r of A5) {
    const o = await run(r, `const L=[];const old=speak;speak=(s,q)=>L.push(q);const out=[],one=(w,f)=>{L.length=0;f();out.push([w,L.length,L[0]])};one('Aling Maria',()=>nena('Mars?'));one('Aling Maria',()=>say('Aling Maria',N.hi));one('Aling Maria',()=>shotText(1));for(const n of npcs){one(n.name,()=>chat(n));mode='play'}one('Buboy',()=>say('Buboy','Ay, nawala…'));one('DJ',()=>djSay('Mic test'));$('talk').hidden=true;mode='play';caught();out.push(['Aling Maria',L.length>0,L.at(-1)]);speak=old;return out`);
    for (const [w, n, q] of o) { assert.ok(n, w); assert.equal(typeof q, 'number', w); (seen[w] = seen[w] || new Set()).add(q) } }
  for (const w in seen) assert.equal(seen[w].size, 1, w + ' has ' + [...seen[w]]); assert.equal(new Set(Object.values(seen).map(q => [...q][0])).size, Object.keys(seen).length);
});
test('voice: capitals are read as words, a quiet game stays quiet, and no voice means no error', async () => {
  const o = await run(0, `const L=[];const S0=speechSynthesis.speak,V=vol,v0=voice;Object.defineProperty(speechSynthesis,'speak',{value:u=>L.push([u.text,u.pitch]),configurable:true});const U=window.SpeechSynthesisUtterance;window.SpeechSynthesisUtterance=function(t){this.text=t};voice={lang:'fil-PH'};say('Marites','ALING MARIA! ANDITO SIYA!');vol=0;say('Marites','Tahimik');vol=V;voice=null;say('Marites','Walang boses');voice=v0;window.SpeechSynthesisUtterance=U;delete speechSynthesis.speak;return L`); assert.deepEqual(o, [['aling maria! andito siya!', 1.35]]);
});
test('colours: each name has its own colour, the same in the subtitles, the talk box and the story, and easy to read', async () => {
  const o = await run(1, `const c=e=>getComputedStyle(e).color,out={};for(const n of npcs){say(n.name,'Uy');const a=c($('sub').firstChild);chat(n);out[n.name]=[a,c($('who'))];mode='play'}say('Aling Maria','Mars!');const a=c($('sub').firstChild);shotText(1);out['Aling Maria']=[a,c($('sw'))];say('Buboy','Uy');out.Buboy=[c($('sub').firstChild),0];shotText(0);out.place=[c($('sw')),0];return out`);
  const lum = q => { const [r, g, b] = q.match(/\d+/g).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4 }); return .2126 * r + .7152 * g + .0722 * b };
  for (const n in o) { if (o[n][1]) assert.equal(o[n][0], o[n][1], n); assert.ok((lum(o[n][0]) + .05) / (lum('rgb(15,27,43)') + .05) > 4.5, n + ' ' + o[n][0]) } const q = Object.entries(o).filter(([n]) => n != 'place').map(([, v]) => v[0]); assert.equal(new Set(q).size, q.length);
});

/* what you see */
test('picture: her vegetables, your child and Buboy, and your date are in the story, and gone when the game starts', async () => {
  for (const r of A5) for (const skip of [false, true]) {
    const o = await p.evaluate(q => __e(q), `(()=>{${TELL(r)}const see=()=>[!!inPic&&inPic.visible,BO.g.visible],a=see();G.ct=1;nextShot();tick(1/60);const b=see();${skip ? `$('skip').click()` : `for(let i=0;i<2000&&mode!='talk';i++)tick(1/60)`};const c=!!inPic||PROP.some(g=>g&&g.visible);$('hint').hidden=true;hintOk=true;go();tick(1/60);return{a,b,c,d:!!inPic||PROP.some(g=>g&&g.visible)}})()`);
    assert.deepEqual(o, { a: [r == 2 || r == 3, false], b: [r > 0 && r < 4, r == 2], c: false, d: false }, PL[r] + skip) }
});
test('picture: nobody in the story covers the face of Aling Maria', async () => {
  for (const r of [1, 2, 3]) assert.equal(await p.evaluate(q => __e(q), `(()=>{${TELL(r)}G.ct=1;nextShot();let n=0;for(let i=0;i<120;i++){tick(1/60);cam.updateMatrixWorld();inPic.updateMatrixWorld(true);BO.g.updateMatrixWorld(true);const v=new T.Vector3(A.x,1.75,A.z).sub(cam.position),rc=new T.Raycaster(cam.position.clone(),v.clone().normalize(),0,v.length());n+=rc.intersectObjects([inPic,...(BO.g.visible?[BO.g]:[])],true).length}return n})()`), 0, PL[r]);
});
test('baon: the lunch bag hangs from your hand at school only, swings when you run, and settles again', async () => {
  const o = await run(2, `step(60);const h=!!vm.hang,a=vm.hang.rotation.z;inp.run=true;inp.mz=-1;let mx=0,mn=0;for(let i=0;i<120;i++){P.x=0;P.z=6;P.sta=1;step();mx=Math.max(mx,vm.hang.rotation.z);mn=Math.min(mn,vm.hang.rotation.z)}inp.mz=0;inp.run=false;step(200);return{h,sw:mx-mn,back:Math.abs(vm.hang.rotation.z-a)}`); assert.equal(o.h, true); assert.ok(o.sw > .05 && o.sw < 1.2, JSON.stringify(o)); assert.ok(o.back < .03, JSON.stringify(o));
  for (const r of [0, 3, 4]) assert.equal(await run(r, `step(3);return!!vm.hang`), false, PL[r]);
});
test('ending at school: the calculator joke stays, then she sees the lunch bag and still wants her money', async () => {
  const o = await run(2, `setFace('calm');const L=[];meet();for(let i=0;i<12&&!$('talk').hidden;i++){L.push($('who').textContent+': '+$('say').textContent+' / '+$('opts').children[0].textContent);$('opts').children[0].click()}return{L,mode,u:peso(owe(1))}`);
  const t = o.L.join('\n'); assert.match(t, /anak ng tubo/); assert.match(t, /kaninong baon 'yan\? \/ Sa anak ko, Mars\. Naiwan niya\./); assert.ok(o.L.at(-1).includes(`Pero ${o.u} na ang utang mo!`), o.L.at(-1)); assert.equal(o.mode, 'party');
});
