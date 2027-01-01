// What happens during a round: gossip, guests, clean-up, the DJ, the last minute.
import {
  A, anger, at_, banner, bedTick, blocked, BO, body, bunot, burst, buzz, CC, ci, cj, clamp, COIN, court, cr, crowdS,
  dark, env, ev, freeCell, FULL, G, galaw1, gulo_, GX, hidden, hiss, hsh, hudAll, hyp, items, kapit, kilos, kwento,
  leave, lerp, market, may, mist, MK, mode, N, nav, near, nena, NEXT, nm, noise, now, npcs, P, pahinga, parada,
  paraTick, perya, petals, PI, pick, pk, POINTS, power, praise, px, PY, pz, R, redE, rideTick, RING, rip, S, say, sc,
  school, sees, setFace, setLamp, shoe, SK, spawn, spot, stun, T0, tone, turo, walkTo, wTurn,
} from '../all.js';

/* she can never leave a candy behind */
function lure(q){if(A.stun>0||G.done||hyp(q.x-A.x,q.z-A.z)>36)return;
  if(G.sagad){if(!q.ok){q.ok=true;stun('react',1.2);say('Aling Maria','Hindi mo ako maloloko!',1.6)}return}
  if(!q.ok){q.ok=true;anger(5);ev('hit');praise('NAILIHIS SIYA!','ding');nena(bunot(["Sino 'yang nagto-torotot?!","Ikaw ba 'yan?!",cr==0||cr==3?'Ang ingay! Alas dose na ba?!':"Ang ingay! Sino'ng may torotot?!"]),2.4);A.say=4;setFace('calm')}
  A.st='look';A.saw=false;A.see=0;A.lost=9;A.run=0;A.dis=4.5;A.sp=1;A.list=[[q.x,q.z]];A.path=[];A.re=0;A.wait=0}
function tootTick(dt){const q=G.toot;if(!q)return;q.t-=dt;if((q.n-=dt)<0){q.n=.95;const d=hyp(q.x-P.x,q.z-P.z),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw);S.toot(clamp(.42-d/90,.1,.42),((q.x-P.x)*rx+(q.z-P.z)*rz)/Math.max(d,3));if(!q.ok||A.st=='look')lure(q)}
  shoe.scale.setScalar(1+Math.max(0,q.n-.45)*.35);if(q.t<0||hyp(q.x-A.x,q.z-A.z)<1){if(q.t>0){shoe.visible=false;say('Aling Maria','Torotot lang pala! Nasaan na \'yon?!',2.2)}G.toot=null;shoe.scale.setScalar(1)}}
function snack(){ev('snk');if(!G.sagad)anger(-15);stun('pick',G.sagad?1.1:2.9);nena(bunot(["Uy, kendi! Bawas sa utang mo 'yan!",'Sayang naman ito…','Paborito ko \'to, ah!']),2.4);praise('NAPAHINTO SIYA!','ding')}

/* Marites strolls the street and tells on you */
function marites(dt){if(!N.mar)return;const m=npcs[4];G.mar-=dt;m.wt=(m.wt||0)-dt;const dx=P.x-m.x,dz=P.z-m.z,d=hyp(dx,dz);
  const ht_=gulo_(m.x,m.z,6.5),x0=m.g.position.x,z0=m.g.position.z,buhay=()=>kapit.buhay(m.g,T0,dt,{at:ht_?[A.x,1.5,A.z]:d<6&&!hidden?[P.x,1.5,P.z]:null,gala:1,mood:m.point>0?'gulat':ht_?'gulat':d<6&&!hidden?G.mar<0?'duda':'saya':['usap','tawa','gulat','duda'][hsh(Math.floor(T0/3.7),2)*4|0],talk:may('Marites')||!ht_&&!(d<6&&!hidden)&&T0/3.7%1<.72});
  if(m.point>0){m.point-=dt;kilos(m.g,dt,0,{ra:false});turo(m.g,dt,P.x,1.35,P.z);m.ry=Math.atan2(dx,dz);m.g.rotation.y=wTurn(m.g.rotation.y,m.ry,Math.min(1,dt*14));buhay();return}
  if(ht_){const y=Math.atan2(A.x-m.x,A.z-m.z);kilos(m.g,dt,0,{ra:false});galaw1(m.g,'gulat',dt,Math.sin(T0*14)*.015,13);m.g.rotation.y=wTurn(m.g.rotation.y,y,Math.min(1,dt*8));buhay();return}
  if(at_.walk){if(m.wt<0){const w=at_.walk[m.wi=(m.wi||0)%at_.walk.length];m.yaw=m.ry;m.path=m.path||[];m.re=m.re||0;if(d>1.1)walkTo(m,w[0],w[1],1.5,dt);m.ry=m.yaw;if(hyp(m.x-w[0],m.z-w[1])<.7){m.wi++;m.path=[];m.re=0;m.wt=1.5+R()*2}}}
  else if(m.wt<0){const e=m.tz-m.z,s=Math.sign(e)*Math.min(Math.abs(e),1.5*dt),ln_=2.5,ex=(m.tz>m.z?ln_:-ln_)-m.x;if(d>1.1){m.z+=s;m.x+=clamp(ex,-1,1)*dt}m.ry=Math.atan2(clamp(ex,-1,1),Math.sign(e)*1.5);if(Math.abs(e)<.1){m.tz=m.tz>0?-13:13;m.wt=2+R()*2}}
  {const[x,z]=body(m,.48,dt);m.g.position.set(x,0,z);if(!kilos(m.g,dt,hyp(x-x0,z-z0)>dt*.3?1.5:0,{}))T0/3.7%1<.72&&!(d<6&&!hidden)?kwento(m.g,dt):pahinga(m.g,'ra',dt)}buhay();let a=((m.ry-m.g.rotation.y+PI*3)%(PI*2)+PI*2)%(PI*2)-PI;m.g.rotation.y+=a*Math.min(1,dt*5);
  if(G.mar<0&&!hidden&&!G.pin&&!G.full&&!G.intro&&A.st!='chase'&&A.stun<=0&&d<7.5){const q=Math.abs(((Math.atan2(dx,dz)-m.g.rotation.y+PI*3)%(PI*2)+PI*2)%(PI*2)-PI);if(q<.8&&sees(m.x,m.z,P.x,P.z)){G.mar=22;m.point=1.8;banner('SUMBONG!',1.2,'#ff8fc0');say('Marites','ALING MARIA! ANDITO SIYA!',2.4);A.st='look';A.list=[[P.x,P.z],...near(P.x,P.z,1)];A.path=[];A.re=0;A.wait=0;A.sp=1;A.say=3}}}

/* what changes as the clock runs down: [seconds in, name, effect] */
const rainOn=v=>{Object.assign(N,v?{rain:1,cover:'kulog',hear:.6,see:.85,hemi:.5,sun:.3}:{rain:0,cover:N.base,hear:1,see:1,hemi:.62,sun:.62});env();G.fireOn=0;G.fire=v?1.5:6};
const sagad=()=>{if(N.rain)rainOn(0);G.sagad=true;A.su=A.lg=G.dz=null;A.dg=0;anger(100);N.red=1;env();nm.scale.setScalar(1.6);redE.visible=true;redE.children.forEach(o=>o.material.opacity=1);setFace('mad');A.st='chase';A.lost=0;A.stun=0;A.sk='';A.wait=0;A.run=0;A.re=0;A.first=false;S.scare();buzz([100,50,100,50,250]);say('Aling Maria',FULL()+'! YUNG UTANG MO!!!',5)};
const mar=()=>{N.mar=1;npcs[4].off=false;npcs[4].g.visible=true;G.mar=4},bub=()=>{N.boy=1;BO.g.visible=true;BO.wait=1},ilaw=()=>{if(N.rain)rainOn(0);G.pow=1e9;power(true);tone(120,now(),.9,.25,'sawtooth',240)};
const tao=()=>{N.tao=1;G.tao=2},kapal=()=>{N.see=.55;N.ff=15;env()},hara=()=>{N.cover='harana';G.fireOn=0;G.fire=.3},spotl=()=>{G.spl=.01;G.spc=2;djSay('Sino ang star ng gabi? Hanapin natin!')},kwit=()=>{N.kid=1;G.kt=25;G.kd=0},tawag=()=>{djSay('Paging Mars! Hinahanap ka ni Aling Maria!');noise(P.x+(R()-.5)*5,P.z+(R()-.5)*5,60,1)};
const E1=[30,'si Marites',mar,'Lumabas si Marites!'],E3=[90,'si Buboy',bub,'Sumama ang apo niyang si Buboy!'],E4=[120,'kuryente',ilaw,'NAGKA-KURYENTE! Maliwanag na'],E5=[150,'SAGAD MODE',sagad,'SAGAD MODE! TAKBO!'];
// closing time: four stalls pack up one after the other. Each one warns you first, and none of them does it while you are in it or beside it
const ligpit=()=>{G.lig=[...MK.packs].sort(()=>R()-.5).slice(0,4).map((o,i)=>({o,t:7+i*5}));say('','May mga taguang mawawala. Abangan ang pula sa mapa.',3)};
function ligTick(dt){for(const q of G.lig){const h=q.o.h,d=hyp(h.x-P.x,h.z-P.z);q.t-=dt;if(q.t<6&&!q.w){q.w=h.wn=1;if(d<13||hidden==h)say('Tindera','Magliligpit na ako ng paninda!',2.2)}if(q.t>0)continue;
    if(hidden==h){if(!q.s){q.s=1;say('Tindera','Labas ka na diyan, liligpitin ko na iyan!',2.6)}}else if(d>2.2&&hyp(h.x-A.x,h.z-A.z)>1.6){MK.fold(q.o,1);nav();q.x=1;if(d<13)hiss(now(),.35,.3,700,.7)}}G.lig=G.lig.filter(q=>!q.x)}
// flag ceremony: pupils line up one line after the other, never on top of anyone and not right before your eyes, and the fog lifts
const pila=()=>{G.clr=.001;G.pila=SK.lines.map((q,i)=>({q,t:1+i*1.6}));S.bell(.22);say('','Nawawala na ang hamog. Magtago sa pila ng mga estudyante!',3.6)};
function pilaTick(dt){const off=(q,x,z)=>hyp(Math.max(0,Math.abs(x-q.x)-.75),Math.max(0,Math.abs(z-q.z)-1.85));
  for(const o of G.pila){if((o.t-=dt)>0)continue;const q=o.q,d=off(q,P.x,P.z),front=Math.sin(-P.yaw)*(q.x-P.x)-Math.cos(P.yaw)*(q.z-P.z)>0;if(d<1.2||off(q,A.x,A.z)<1||off(q,BO.x,BO.z)<.8||npcs.some(n=>!n.off&&off(q,n.x,n.z)<.8)||o.t>-6&&!hidden&&front&&d<9&&[-.6,.6].some(u=>[-1.7,1.7].some(v=>sees(P.x,P.z,q.x+u,q.z+v))))continue;
    SK.line(q,1);nav();A.re=0;for(const n of[BO,npcs[4]])n.re=0;for(const l of[items,G.peels,G.baits])for(const i of l)if(off(q,i.x,i.z)<.4){const c=freeCell(i.x,i.z);i.x=px(c%GX);i.z=pz(c/GX|0);i.m.position.x=i.x;i.m.position.z=i.z}o.x=1}G.pila=G.pila.filter(o=>!o.x)}
// round 5: what the DJ says and does, and what the party brings
const djSay=(w,t=2.6)=>say('DJ',w,t),DJL=()=>[[5.5,'Mic test… mic test… one, two!'],[23.4,'Sindihan na ang mga ilaw!'],[CC.HYPE,'Mga kabarangay, SAYAWAN NA!']];
function partyTick(dt){const L=DJL()[G.dj=G.dj||0];
  if(L&&G.t>=L[0]&&(G.dj>1||G.sub<=0||G.t>L[0]+3)){G.dj++;djSay(L[1]);if(G.dj<3)tone(1760,now(),.5,.05,'sine');if(G.dj==3){G.ms=24+R()*6;banner('SAYAWAN NA! Hindi ka maririnig',2,'#ffd84d')}}
  /* the song ends now and then. In that short silence she hears your steps again */
  if(G.dj>2&&G.bo<=0&&!G.sagad&&(G.ms-=dt)<0){const q=NEXT();if(G.mq){G.mq=0;G.ms=22+R()*8;djSay('Balik sa sayawan!',1.8)}else if(G.ban>0||q&&q[0]-G.t<3)G.ms=1;else{G.mq=1;G.ms=6.5;djSay(pick(['Teka lang, palit tayo ng tugtog!','Sandali, iinom lang ng tubig!','Pahinga muna, mga kabarangay!']));banner('HUMINTO ANG TUGTOG! Maririnig ka niya',2,'#ffb36b');G.is=3.4}}
  if(G.is>0&&(G.is-=dt)<=0&&G.mq&&G.sub<=0)say('Mga tao',pick(['DJ, isa pa! Isa pa!','Hala, bitin! Tugtog na, DJ!','Uy DJ, sayaw pa kami!']),2);
  if(G.sagad)G.mq=0;const was=CC.loud;CC.loud=G.dj>2&&!G.mq&&G.bo<=0;if(was&&!CC.loud)tone(320,now(),.5,.16,'sawtooth',50);G.fireOn=CC.loud?1:0;G.fire=G.fn=1e9;
  /* the follow spot goes around: whoever stands in it is seen by everybody */
  if(G.spl){G.spl+=dt;const on=!G.sagad&&CC.loud,x=Math.sin(G.spl*.31)*5.4,z=-.4+Math.sin(G.spl*.21+1)*6;CC.spot(on,x,z);G.spx=x;G.spz=z;G.spc-=dt;if(on&&!hidden&&!G.intro&&hyp(P.x-x,P.z-z)<1.45){if((G.spd=(G.spd||0)+dt)>.35&&G.spc<0&&A.st!='chase'&&A.stun<=0){G.spc=12;G.spd=0;banner('NASA SPOTLIGHT KA!',1.6,'#fff2a8');djSay('Ayan ang star ng gabi!');buzz(40);A.su=null;A.st='look';A.list=[[P.x,P.z],...near(P.x,P.z,1)];A.path=[];A.re=0;A.wait=0;A.sp=1;A.say=3}}else G.spd=0}
  if(G.kt>0){G.kt-=dt;if((G.kd-=dt)<0){G.kd=1.1+R()*1.5;burst(R()<.65)}if(G.kt<=0)N.kid=0}
  /* somebody stands at the gate now and then */
  if((G.kb=(G.kb??9)-dt)<0){G.kb=6+R()*4;G.bb=G.t>65&&!G.sagad&&hyp(P.x-1.2,P.z-18.6)>5&&(G.bn=(G.bn||0)+1)%2==1}if(G.bb&&hyp(P.x-1.2,P.z-18.6)<5)G.bb=false;if(G.bb&&!G.bs&&!hidden&&G.sub<=0&&sees(P.x,P.z,1.2,18.6)&&Math.abs(((Math.atan2(-(1.2-P.x),-(18.6-P.z))-P.yaw+PI*3)%(PI*2)+PI*2)%(PI*2)-PI)<.6){G.bs=1;say('','…May ibang taong nakatayo sa may gate?',3)}}
// last minute: the food is gone, the tables and stalls are cleared, and so are the hiding spots under them. They turn red on the map first
const LUB=6,ubos=()=>{G.lb=LUB;for(const h of CC.low)h.wn=1;say('Tindera','Ubos na! Liligpitin na namin ang mga mesa!',3.4)};
function ubosTick(dt){if(!(G.lb>0)||(G.lb-=dt)>0)return;G.lb=0;for(const h of CC.low)CC.clear(h,1);hiss(now(),.4,.35,700,.7);const o=hidden;if(o&&o.off){leave(o.ox,o.oz);buzz(60);banner('Niligpit ang taguan mo!',1.8,'#ffb36b')}else banner('NILIGPIT NA ANG MGA MESA!',1.8,'#ffb36b')}
const PH=[[E1,[60,'ulan',()=>rainOn(1),'Umulan! Mahina ang dinig niya'],E3,E4,E5],
 [E1,[60,'dagsa ng tao',tao,'Dumagsa ang mamimili! Huwag tumakbo sa tabi nila'],E3,[120,'nagliligpit',ligpit,'NAGLILIGPIT NA!'],E5],
 [E1,[60,'makapal na hamog',kapal,'Kumapal ang hamog! Halos wala kayong makita'],E3,[120,'flag ceremony',pila,'FLAG CEREMONY!'],E5],
 [E1,[60,'harana',hara,'May nanghaharana! Natatakpan ang yapak mo'],E3,[120,'parada',parada,'PARADA NG MASKOT!'],E5],
 [E1,[60,'spotlight',spotl,'SPOTLIGHT! Umiwas ka sa ilaw'],E3,[120,'ubos ang handa',ubos,'UBOS NA ANG HANDA!'],E5]];
// three more that can happen in any round
const patay=()=>{G.bo=10;power(false);setLamp(false);S.door();tone(240,now(),.7,.3,'sawtooth',40);buzz(60)},aso=()=>{for(const t of[0,.24,.62,.86]){tone(430,now()+t,.13,.4,'sawtooth',170);hiss(now()+t,.09,.2,900,1)}noise(P.x+(R()-.5)*5,P.z+(R()-.5)*5,60)},ayuda=()=>{S.coin();for(const k of['saging',pick(['tsinelas','sopdrinks']),'kendi']){const c=spot(4,18)||nearSpot();if(c)spawn(k,c[0],c[1],.55,20)}},nearSpot=()=>[...COIN,...POINTS].map(q=>[q,hyp(q[0]-P.x,q[1]-P.z)]).filter(([q,d])=>d>2.5&&!blocked[cj(q[1])*GX+ci(q[0])]&&!items.some(i=>hyp(i.x-q[0],i.z-q[1])<1.2)).sort((a,b)=>a[1]-b[1])[0]?.[0];
const XTRA=[[0,'patay-ilaw',patay,'PATAY ILAW! Pati ang ilaw mo!'],[0,'aso',aso,'TUMAHOL ANG ASO! Papunta siya!'],[0,'ayuda',ayuda,'MAY AYUDA! Tatlong item malapit sa iyo!']];
const XPIS=[XTRA[0],[0,'DJ',tawag,'TINAWAG KA NG DJ! Papunta siya!'],XTRA[2],[0,'kuwitis',kwit,'KUWITIS! Mas kita ka niya']];
// a new order and new times every game; only SAGAD MODE keeps its place at the end
let first_='';function plan(){const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=R()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},ev_=[...PH[pk()].slice(0,4),...mix(court()?XPIS:XTRA).slice(0,cr?2:1)],n=ev_.length,GAP=13;let out;
  for(let k=0;k<900;k++){const at=Array.from({length:n},()=>R()*(114-(n-1)*GAP)).sort((a,b)=>a-b);out=mix(ev_).map((q,i)=>[24+at[i]+i*GAP,...q.slice(1)]);if((court()||out[0][1]!=first_)&&out.find(q=>q[2]==bub)[0]>=45&&!out.some(q=>q[2]==ligpit&&q[0]<80||(q[2]==pila||q[2]==parada||q[2]==ubos)&&(q[0]<108||q!=out[n-1])||court()&&q[0]<50&&[spotl,tawag,kwit,patay].includes(q[2])))break}return[...out,E5].map(q=>q[2]==patay&&market()?[q[0],q[1],patay,'PATAY ILAW! Dumilim ang palengke!']:q[2]==patay&&perya()?[q[0],q[1],patay,'PATAY ILAW! Dumilim ang perya!']:q[2]==patay&&court()?[q[0],q[1],patay,'PATAY ILAW! Pati ang tugtog!']:q)}
/* small things that only happen in one scene */
function sceneTick(dt,t){const k=N.k;
  if(court()&&G)CC.move(dt,t);
  rip.forEach(q=>{if(q.v>0){q.v-=dt*1.5;q.m.visible=q.v>0;q.m.scale.setScalar((1.25-q.v)*q.s);q.m.material.opacity=q.v*.55}});
  if(k=='hamog')mist.children.forEach((m,i)=>{m.material.opacity=.3*(1-(G.clr||0));m.position.x=m.userData.x+Math.sin(t*.13+i*2)*3;m.position.z=m.userData.z+Math.cos(t*.1+i)*2.5});
  if(k=='puso'){petals(t);PY.turn(dt);if(mode!='play')PY.ang+=dt*.1}
  if(mode!='play')return;
  if(G.bo>0){G.bo-=dt;if(P.lamp)setLamp(false);if(G.bo<=0){power(G.pow>0);setLamp(true);S.door()}}
  if(k=='sweldo'){const q=clamp(G.t/180,0,1);N.hemi=.78-.2*q;N.sun=.95-.5*q;MK.light(!(G.bo>0));if(G.lig)ligTick(dt)}
  if(school()){const q=SK.bell;SK.light(!(G.bo>0));G.bl=Math.max(0,(G.bl||0)-dt);{const a=Math.max(0,G.bl-RING+4);q.g.rotation.x=a?Math.sin(t*13)*.13*a:0}
    if(!G.bh&&!G.intro&&G.sub<=0&&A.st!='chase'&&hyp(q.x-P.x,q.z-P.z)<4.5){G.bh=1;say('','Kalembangin ang bell para doon siya pumunta!',3)}
    if(G.clr){if(G.clr<1){const f0=G.f0=G.f0||[N.ff||21,N.see],c=G.clr=Math.min(1,G.clr+dt/8);N.ff=lerp(f0[0],48,c);N.see=lerp(f0[1],1,c);N.hemi=.85+.12*c;N.sun=.25+.35*c}sc.fog.near=lerp(1.5,7,G.clr);sc.fog.far=N.ff}if(G.pila&&G.pila.length)pilaTick(dt)}
  if(perya()){PY.light(!(G.bo>0));rideTick(dt);if(G.ps!=null)paraTick(dt,t);G.dk=lerp(G.dk||0,dark()&&!hidden?1:0,Math.min(1,dt*4));
    if(!G.bh&&!G.intro&&G.sub<=0&&A.st!='chase'&&!hidden&&hyp(PY.FW.x-P.x,PY.FW.z+3-P.z)<4){G.bh=1;say('','Sumakay para makatakas. Isang ikot lang!',3)}}
  if(court()){CC.light(!(G.bo>0));partyTick(dt);ubosTick(dt);bedTick(dt)}
  if(N.tao&&(G.tao-=dt)<0&&!hidden&&!G.intro&&!G.sagad&&A.st!='chase'&&P.run&&crowdS.some(q=>hyp((q.x0+q.x1)/2-P.x,(q.z0+q.z1)/2-P.z)<2.7)){G.tao=14;banner('NAPANSIN KA NG MGA TAO!',1.4,'#ffb36b');const w=pick(["Uy, dahan-dahan! Hinahanap ka ni Aling Maria!",'Mars! Eto o, tumatakbo na naman!','Aba, may tinatakbuhan!']);say('Mamimili',w,2.4);noise(P.x,P.z,30)}}
function phases(){const q=G.pl[G.ph];if(q&&G.t>=q[0]){G.ph++;q[2]();banner(q[3],2,q[2]==sagad?'#ff4d3d':'#fff2a8');if(q[2]!=sagad)tone(440,now(),.4,.15,'triangle',660);hudAll()}}

// other files change these with a function, because an import can only be read
function setFirst_(v) { return first_ = v }

export {
  marites, phases, plan, rainOn, sagad, sceneTick, setFirst_, snack, tootTick,
};
