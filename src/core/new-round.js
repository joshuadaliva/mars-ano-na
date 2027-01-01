// Puts everything back in its place for a new round.
import {
  $, A, at_, BO, CC, COIN, court, cr, doors, face, feast, G, guhit, hand, hidden, hides, houses, hudAll, hyp, inp,
  inPic, items, LV, market, MK, N, nm, npcs, P, PI, pick, pickMesh, plan, power, PY, R, redE, RH, S, sandok, say, sc,
  setA, setFace, setG, setHidden, setInPic, setItems, setP, setSel, shoe, SK, SV, sweet, torch, uiHide, vm, wakasOff,
} from '../all.js';

const POINTS=[[0,-15],[0,-8],[0,0],[0,8],[0,15],[-16,-14],[-16,0],[-16,14],[16,-14],[16,0],[16,12],[-9,6.4],[9,6.4],[-9,-6.4],[9,-5.6]];
const spawn=(k,x,z,y=.55,v)=>{const m=pickMesh(k);m.position.set(x,y,z);const o={k,x,z,y,v,m};items.push(o);return o};
const spot=(a,b)=>{const c=COIN.filter(q=>{const d=hyp(q[0]-P.x,q[1]-P.z);return d>a&&d<b&&!items.some(i=>hyp(i.x-q[0],i.z-q[1])<1.5)});return c.length?pick(c):null};
function reset(){$('iw').hidden=true;sandok.visible=false;
  if(inPic){inPic.visible=false;setInPic(null)}items.forEach(i=>sc.remove(i.m));setItems([]);setHidden(null);if(G){G.peels.forEach(q=>sc.remove(q.m));G.baits.forEach(q=>sc.remove(q.m))}shoe.visible=sweet.visible=false;
  setG({t:0,money:0,got:{},has:{},ask:0,fire:12,fireOn:0,sub:0,ban:0,reveal:0,throws:3,knock:null,intro:true,hint:0,chases:0,shot:null,done:false,full:false,alk:true,peels:[],peel:2,lives:3,combo:0,re:[],amp:26,ampI:null,tip:0,mar:2,candy:1,soda:0,toot:null,baits:[],bt4:0,won:false,pow:0,pw:[],pal:LV.pal,lus:0,ph:0,sagad:false,heat:0,hot:false,guest:0,ang:0,al:0,an:0,dz:null,iw:0,bo:0,sn:cr?26:40,sl:'',pl:plan()});hides.forEach(h=>h.u=0);nm.scale.setScalar(1.08);redE.visible=false;G.peel+=SV.rk>=1;G.throws+=SV.rk>=2;G.candy+=SV.rk>=3;G.pal+=SV.rk>=5;G.amp=22;G.rec=false;power(false);feast.visible=false;for(const n of npcs){n.x=n.hx;n.z=n.hz;n.tz=-13;n.wi=0;n.path=[];n.re=0;n.bx=null;n.wt=0;n.point=0;n.g.position.set(n.x,0,n.z);n.g.rotation.y=n.ry}
  const h=houses[0],Q_=at_.start;guhit.off();if(MK)MK.reset();if(SK)SK.reset();if(PY)PY.reset();if(CC)CC.reset();houses.forEach(q=>{q.locked=q.locked0&&!(q.id==3&&G.got.berto);q.knocks=0});npcs[4].off=!N.mar;for(const q of npcs)if(q.g.santa)q.g.santa.visible=cr==0;npcs.forEach(q=>q.g.visible=true);npcs[4].g.visible=!!N.mar;Object.assign(BO,{x:1.5,z:-14,yaw:0,st:'roam',path:[],re:0,wait:3,off:0,see:0,t:0,wh:0,lost:0,tx:0,tz:0});BO.g.visible=!!N.boy;doors.forEach(d=>d.o=0);
  inp.back=false;inp.peek=0;inp.bk=null;setP({x:Q_?Q_.p[0]:h.X(1.6),z:Q_?Q_.p[1]:h.cz+1.4,yaw:Q_?Q_.p[2]:PI,pitch:0,sta:1,wind:0,step:0,bob:0,breath:1,danger:0,lamp:true,boost:0,back:0,shake:0,fov:0,roll:0});
  setA({x:-2.6,z:12.6,yaw:-PI/2,st:'look',list:Q_?Q_.l.map(q=>[...q]):[[-2.6,12.6],[h.X(2.6),h.cz+1],[h.X(1.8),h.cz+1.9],[h.X(-2),h.cz+.4]],path:[],re:0,wait:3.2,see:0,lost:9,lx:0,lz:0,saw:false,step:0,say:7,sp:0,first:true,scan:0,stun:0,sk:'',run:0,mad:0,hc:0,su:null,lg:null,dg:0});if(Q_){[A.x,A.z,A.yaw]=Q_.a;A.dis=Q_.dis||0}
  const it=spawn;
  
  [...COIN].sort(()=>R()-.5).slice(0,9).forEach((c,i)=>it(i<2?'sopdrinks':i<5?'saging':i<7?'tsinelas':'kendi',c[0],c[1]));
  setFace('calm');nm.visible=true;G.soda=SV.rk>=4?2:1;setSel(0);hand.act=null;wakasOff();setLamp(true);inp.run=false;uiHide();$('run').classList.remove('on');$('story').hidden=$('end').hidden=$('talk').hidden=$('sing').hidden=$('set').hidden=$('scr').hidden=true;$('hud').hidden=false;$('hud').className='';face.intensity=0;hudAll()}
const tabing=()=>market()||court(),setLamp=v=>{v=v&&!tabing();P.lamp=v;torch.intensity=v?1.15:0;vm.on(v);if(!tabing())$('lamp').classList.toggle('on',v)},
 /* the market has daylight and the party has its own lights, so there the same button lifts the plastic bag or the paper fan in front of your face */
 bagUp=v=>{P.bag=v;$('lamp').classList.toggle('on',v);if(v)S.door()},
 lampKey=()=>tabing()?hidden?0:P.bag?bagUp(false):A.st=='chase'||G.sagad||G.full?say('','Nakilala ka na niya! Takbo!',1.6):bagUp(true):G.bo>0?say('',`Ayaw umilaw ng ${RH[vm.i].n}!`,1.4):setLamp(!P.lamp);

export {
  bagUp, lampKey, POINTS, reset, setLamp, spawn, spot, tabing,
};
