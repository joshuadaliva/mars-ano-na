// The times it goes quiet, and then....
import {
  A, abed, at_, banner, blocked, bunot, buzz, ci, cj, clearLine, clip, doors, G, GX, hidden, houses, hyp, lerp, lv, nd,
  nena, now, P, PI, pick, POINTS, R, riding, S, say, sees, stun, tone,
} from '../all.js';

/* ---------- surprises: it goes quiet, no steps and no face on the map, and then... ---------- */
const suNext=()=>(24+R()*12)*[1.25,1,.8,.65][G.al]*[1.35,1,.8][lv],inH=()=>at_.rooms?at_.rooms.find(h=>Math.abs(P.x-h.cx)<(h.hx||3.9)&&Math.abs(P.z-h.cz)<(h.hz||4.2)):houses.find(h=>Math.abs(P.x-h.cx)<4.6&&Math.abs(P.z-h.cz)<4.1),open_=(x,z)=>!blocked[cj(z)*GX+ci(x)];
const outside=h=>{const o=h.outs?h.outs.filter(q=>open_(q[0],q[1])):[];for(const d of doors)if(d.h==h){const k=Math.sign(d.x-h.cx);for(const v of[1.2,-1.2,0]){const q=[d.x+k*1.8,d.z+v];if(open_(...q)){o.push([...q,d]);break}}}return o.sort((a,b)=>hyp(a[0]-A.x,a[1]-A.z)-hyp(b[0]-A.x,b[1]-A.z))[0]};   // the door on her side: she never cuts through the house
function suStart(k){const q=A.su={k,ph:0,t:k=='silip'?16:k=='abang'?18:6};if(k=='silip'){const h=hidden,l=hyp(h.ox-h.x,h.oz-h.z)||1,dx=(h.ox-h.x)/l,dz=(h.oz-h.z)/l;q.L=[[h.ox,h.oz]];q.s=[.6,.45,.3,.15,0].map(e=>[h.ox+dx*e,h.oz+dz*e]).find(e=>open_(...e)&&clearLine(h.ox,h.oz,...e))||q.L[0]}if(k=='abang'){q.o=outside(inH());q.L=[[q.o[0],q.o[1]]]}if(k=='sulpot'){q.L=[[A.x,A.z]];q.w=2.2}
  G.sl=k;A.st='look';A.list=q.L;A.sp=1;A.saw=false;A.wait=0;A.re=0;A.path=[];say('','…Biglang tumahimik.',2.4);tone(70,now(),1.6,.35,'sine',44)}
function suEnd(s,to){A.su=null;G.sn=suNext();if(s)nena(s);if(to){A.st='look';A.list=[to];A.path=[];A.re=0;A.wait=0;A.say=4}}
const farP=()=>pick(POINTS.filter(q=>hyp(q[0]-P.x,q[1]-P.z)>13));
function supr(dt){const q=A.su,d=nd();
  if(!q){if(A.first||G.intro||G.sagad||G.full||A.st=='chase'||G.toot||(G.sn-=dt)>0)return;const h=inH(),o=[];if(hidden&&!riding()&&!abed()&&d>4)o.push('silip');if(h&&outside(h)&&!A.vis&&!(Math.abs(A.x-h.cx)<5&&Math.abs(A.z-h.cz)<(h.hz||4)+.5))o.push('abang');if(!hidden&&!h&&d>9&&!sees(A.x,A.z,P.x,P.z))o.push('sulpot');const c=o.length>1?o.filter(k=>k!=G.sl):o;return c.length?suStart(pick(c)):void(G.sn=3)}
  if(A.st=='chase'||q.L!==A.list||(q.t-=dt)<0&&!q.ph)return suEnd();   // you were seen, or something else called her
  A.say=Math.max(A.say,1.5);
  const look=(x,z)=>{A.wait=.5;A.yaw+=(((Math.atan2(x-A.x,z-A.z)-A.yaw+PI*3)%(PI*2)+PI*2)%(PI*2)-PI)*Math.min(1,dt*7)};
  if(q.k=='silip'){if(!hidden)return suEnd();if(!q.ph){if(hyp(A.x-hidden.ox,A.z-hidden.oz)<.85){q.ph=1;q.w=2.4+G.al*.2;S.heart(.7)}return}look(hidden.x,hidden.z);{const k=Math.min(1,dt*3);A.x=lerp(A.x,q.s[0],k);A.z=lerp(A.z,q.s[1],k)}/* a step back, so her whole face looks in */if((q.w-=dt)<0)suEnd(bunot(['Hmm… akala ko nandito.','Wala rin dito…','Daga lang siguro.']),farP())}
  else if(q.k=='abang'){if(!q.ph){if(hyp(A.x-q.o[0],A.z-q.o[1])<.85){q.ph=1;q.w=6+R()*3}return}look(q.o[2].x,q.o[2].z);if((q.w-=dt)<0)suEnd(bunot(['Lalabas ka rin, Mars…','Babalik ako!']),farP())}
  else if(!q.ph){if(hidden)return suEnd();A.wait=.5;if((q.w-=dt)<0&&d>9&&!sees(A.x,A.z,P.x,P.z)){const c=[...POINTS,...houses.map(outside).filter(Boolean)].filter(o=>{const e=hyp(o[0]-P.x,o[1]-P.z);return e>7.5&&e<13&&open_(o[0],o[1])&&!sees(o[0],o[1],P.x,P.z)});if(c.length){const o=pick(c);A.x=o[0];A.z=o[1];A.bx=null;q.ph=1;q.t=8;A.dis=.8;A.list=q.L=[[P.x,P.z]];A.path=[];A.re=0;A.wait=0}}}
  else if(!hidden&&d<15&&sees(A.x,A.z,P.x,P.z)){A.dis=.7;S.spot();clip('gulat',.8,null,1,.12);buzz([40,40,80]);banner('BULAGA!',1.2,'#ff4d5a');suEnd('Bulaga, Mars!');stun('react',.7);A.see=0;A.say=3}else if(q.t<0)suEnd()}

export {
  farP, inH, open_, supr,
};
