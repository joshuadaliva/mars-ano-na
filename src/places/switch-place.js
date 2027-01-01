// Goes from one place to another, with its light and sky.
import {
  $, C, COIN, court, DK, doors, fw, hemi, hemiC, hides, houses, IC, lamps, LK, market, mkMarket, mkPerya, mkSayaw,
  mkSchool, mode, moon, N, nav, npcs, nyG, perya, pk, POINTS, props, ren, RS, sc, school, setBk, setN, SKY, solids, SV,
  tarp, town, vm,
} from '../all.js';

/* the street, the market, the school, the carnival and the court each keep their own walls, hiding spots, items and people; the game always reads the same lists */
const STR={solids:[...solids],hides:[...hides],houses:[...houses],doors:[...doors],POINTS:[...POINTS],COIN:[...COIN],npc:Object.fromEntries(npcs.map(n=>[n.id,[n.hx,n.hz,n.ry]]))};let MK=null,SK=null,PY=null,CC=null,at_=STR;
function setPlace(p){if(at_==p)return;at_=p;const L={solids,hides,houses,doors,POINTS,COIN};for(const k in L)L[k].splice(0,1e4,...p[k]);for(const n of npcs){[n.hx,n.hz,n.ry]=p.npc[n.id];n.x=n.hx;n.z=n.hz}town.visible=p==STR;ND=-1;ren.shadowMap.needsUpdate=true}
// build them while you look at the home or end screen, one at a time, so opening a later round does not stall
const warmUp=()=>{if(mode!='title'&&mode!='end')return;if(!MK&&SV.tb>0)MK=mkMarket();else if(!SK&&SV.tb>1)SK=mkSchool();else if(!PY&&SV.tb>2)PY=mkPerya();else if(!CC&&SV.tb>3)CC=mkSayaw();else return;setTimeout(warmUp,700)};
let look_='',ND=-1;
function world(){const k=pk();setPlace(market()?MK||(MK=mkMarket()):school()?SK||(SK=mkSchool()):perya()?PY||(PY=mkPerya()):court()?CC||(CC=mkSayaw()):STR);setN({hear:1,see:1,learn:1,...RS[k]});N.base=N.cover;
  DK.forEach((g,j)=>g.visible=j==k);tarp.forEach((g,j)=>g.visible=!k);solids.forEach(q=>{if(q.sc)q.open=q.door=!q.sc.includes(k)});if(ND!=k){ND=k;nav()}
  vm.pick(k);{const b=$('lamp');b.innerHTML=IC[k==1?'bag':k==4?'fan':'lamp'];b.classList.remove('on');b.setAttribute('aria-label',k==1?'Itaas ang plastic para matakpan ang mukha':k==4?'Itaas ang pamaypay para matakpan ang mukha':'Ilaw')}
  setBk(-1);fw.forEach(q=>q.t=9);props.forEach(([o,l])=>o.visible=l.includes(N.k));env();if(look_!=N.k){look_=N.k;ren.shadowMap.needsUpdate=true}}
function env(){const K=LK[N.rain?'ulan':N.k];SKY.dome.material.map=SKY[K.sky];SKY.stars.visible=SKY.moon.visible=SKY.mg.visible=!!K.st;nyG.forEach(g=>g.visible=N.k=='taon');lamps.forEach(l=>l.material.color.set(K.lm||(l.isSprite?0xfff0c0:0xffdf9a)));
  sc.fog.color.set(K.f[0]);sc.fog.near=K.f[1];sc.fog.far=N.ff||K.f[2];hemiC.set(K.c[0]);if(N.red)hemiC.lerp(C.set(0xff7a68),.8);hemi.groundColor.set(K.c[1]);moon.color.set(K.c[2]);moon.position.set(...(K.sp||[-14,24,10]))}

export {
  at_, CC, env, MK, PY, SK, STR, warmUp, world,
};
