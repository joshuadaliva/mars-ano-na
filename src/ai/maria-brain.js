// What she does every moment: search, look, chase, catch.
import {
  A, abed, anger, AS, at_, banner, bunot, buzz, calm, caught, CC, clamp, clearLine, clip, court, dark, ev, flash, FULL,
  G, hidden, hides, hon, houses, HR, hudAll, hyp, inp, IWT, iwUI, lerp, ln, lunge, lv, LV, N, nd, near, nena, now, P,
  path, PI, pick, POINTS, praise, PY, R, riding, ripple, S, say, sc, sees, setFace, sides, snack, STR, stun, supr,
  tone, UL, wet,
} from '../all.js';

/* ---------- Mars ---------- */
// the market and the school have cover everywhere, so there she uses her ears too: while she is after you, running gives you away and walking does not
const keen=()=>at_!=STR,trail=d=>keen()&&!hidden&&P.run&&d<9&&G.fireOn<=0;

function nenaTick(dt){
  const d=nd(),prog=Math.min(1,G.t/180);A.say-=dt;A.scan+=dt;A.hc-=dt;A.dis=(A.dis||0)-dt;
  if(A.stun>0){A.stun-=dt;A.v=0;if(A.fy!=null)A.yaw+=(((A.fy-A.yaw+PI*3)%(PI*2)+PI*2)%(PI*2)-PI)*Math.min(1,dt*14);A.see=Math.max(A.see,0);if(A.sk!='react')A.lost+=dt;if(hidden)P.danger=Math.max(0,P.danger-dt*.35);if(A.stun<=0){if(A.sk=='hit'||A.sk=='slip'){A.mad=Math.min(.35,A.mad+.07);A.re=0;if(A.sk=='hit'){A.st='chase';A.wait=0;A.lost=0;A.run=0;A.lx=P.x;A.lz=P.z;setFace('mad')}}A.sk=''}return}
  if(A.lg)return lunge(dt);if(A.st!='chase')A.dg=0;
  // how fast and which way you are going: in the open she runs to where you will be, not to where you are
  if(N.cut){const q=A.pv=A.pv||[0,0,P.x,P.z],k=Math.min(1,dt*6),f=e=>clamp(e/Math.max(dt,.001),-8,8);q[0]=lerp(q[0],f(P.x-q[2]),k);q[1]=lerp(q[1],f(P.z-q[3]),k);q[2]=P.x;q[3]=P.z}
  // sight
  let vis=false;if(!hidden){let da=Math.abs(((Math.atan2(P.x-A.x,P.z-A.z)-A.yaw+PI*3)%(PI*2)+PI*2)%(PI*2)-PI);const ch=A.st=='chase';
    // open street: about 20 m with your light on (or street lights), 15 m in the dark; close by she notices you from any side but behind
    const R0=ch?30:(P.lamp||G.pow>0||N.kid||(G.fireOn>0&&flash>.2)?21:15.5)*LV.v*N.see*(G.bo>0||!P.lamp&&dark()?.6:1)*(P.bag&&!ch&&!G.sagad&&!G.full?.3:1);vis=(A.dis<=0||d<2.6||G.sagad)&&(d<1.8||(d<3.6&&da<2.1)||(d<R0&&da<(ch?2:1.12)))&&sees(A.x,A.z,P.x,P.z);if(G.pin&&(A.st!='chase'||d>6))vis=false}A.vis=vis;
  if(A.st!='chase'){A.see=clamp(A.see+(vis?dt*(d<4?3.4:d<8?1.9:d<13?1.15:.75)*HR.s*(1+UL()*.05):-dt*.6),0,1);
    if(A.see>=1){A.st='chase';A.wait=0;A.lost=0;A.re=0;A.run=0;A.lx=P.x;A.lz=P.z;G.chases++;if(!G.full)stun('react',lv==2?.6:.95);if(G.chases==1)G.tip=2.2;setFace('mad');if(!G.full){S.spot();clip('gulat',.8,null,1,.12);buzz([60,40,120]);banner('HOY!',1.1,'#ff4d5a');nena(bunot(ln().hoy,'hoy'));anger(5)}else nena('Ayan ka pala!');A.say=5}}
  else{if(G.sagad)A.saw=!!hidden;A.lost=vis||G.sagad?0:A.lost+dt;const up=riding()&&A.saw;if(up){A.lost=Math.min(A.lost,8);A.run=0;if(A.say<0){A.say=4.5;nena(bunot(['Bumaba ka diyan, Mars!','Hihintayin kita rito!','Bababa ka rin! Bilog iyan!']))}}if(!vis&&trail(d))A.lost=Math.min(A.lost,.5);if(vis||A.lost<.6){A.lx=P.x;A.lz=P.z}
    if(A.say<0&&vis){nena(bunot(G.sagad?[FULL()+'!','YUNG UTANG MO!','HINDI KA MAKAKATAKAS!','NASA LISTAHAN KA!']:ln().run,G.sagad?'':'run'));A.say=4}
    if(!A.saw&&A.lost>(hidden?1.2:2.6)&&hyp(A.x-A.lx,A.z-A.lz)<1.4||A.lost>9){A.st='look';A.see=.0;A.saw=false;A.list=near(A.lx,A.lz,LV.c+[0,0,1,2][G.al]+(keen()?2:0));buzz(40);G.esc=(G.esc||0)+1;A.path=[];A.re=0;A.wait=1;A.sp=1;setFace('calm');nena(bunot(['Saan nagpunta \'yon?','Nandito ka lang, alam ko!','Hmm… magaling magtago.']));A.say=5;if(!G.full){G.lus++;anger(12);ev('lus');P.sta=1;P.wind=0;praise(`LUSOT ×${G.lus}!`,'coin')}}}
  supr(dt);if(A.stun>0)return;
  // goal
  let gx,gz,sp;if(A.st=='chase'){const o=A.saw&&hidden?riding()?PY.wait:[hidden.ox,hidden.oz]:[A.lx,A.lz];[gx,gz]=o;A.run+=dt;sp=4.4+Math.min(1,A.run/7)*1.15+prog*.4+A.mad;if(G.full)sp=3.6;if(G.sagad)sp=N.sv||5.1;if(A.run>12&&!G.full&&!G.sagad){A.run=3;stun('tired',2);nena('Hoo… sandali… hingal…')}}
  else{if(!A.list.length){A.st='roam';A.sp=0;if(A.first){A.first=false;G.intro=false;A.list=at_.start?at_.start.n.map(q=>[...q]):[[0,2],[0,-12]];say('','Umalis na siya. Lumipat ng taguan bago ka mainitan!',4);hudAll()}
      else{const c=[...POINTS,...houses.map(h=>[h.X(2.4),h.cz+1.2])];let o=pick(c);if(R()<.5+G.t/400){const n=c.filter(q=>{const e=hyp(q[0]-P.x,q[1]-P.z);return e<13&&e>3.5});if(n.length)o=pick(n)}if(keen()&&R()<(court()?lerp(.35,N.near,CC.n):N.near||.6)){const n=c.filter(q=>{const e=hyp(q[0]-P.x,q[1]-P.z);return e<9&&e>2});if(n.length)o=pick(n)}if(N.learn&&R()<.4){const h=hides.filter(q=>q.u>0&&hon(q)).sort((a,b)=>b.u-a.u)[0];if(h)o=[h.ox,h.oz]}A.list=[o]}A.re=0;A.path=[]}
    [gx,gz]=A.list[0];sp=A.st=='look'?(A.first?2.7:4):2.9+prog*.5;
    if(A.say<0&&!hidden&&d<24){nena(A.first?N.hi:bunot(ln().look,'look'));A.say=9+R()*6}}
  sp*=LV.s*(1+UL()*.03);if(N.sp)sp=Math.min(sp*N.sp,Math.max(sp,7.3));if(!G.sagad&&!G.full)sp=Math.min(sp*AS[G.al],Math.max(sp,7.3));if(A.su)sp=A.su.k=='silip'&&hidden&&d<4.5?1.9:3.4;if(wet(A.x,A.z))sp*=.78;if(court())sp*=lerp(.88,1,CC.n);   // she minds her step on the wet floor
  if(A.wait>0&&A.st!='chase'){A.wait-=dt;A.yaw+=Math.sin(A.scan*1.9)*dt*1.9;A.v=0;if(A.wait<=0){A.list.shift();A.path=[];A.re=0}}
  else{A.re-=dt;if(A.re<=0||!A.path.length){A.path=path(A.x,A.z,gx,gz);A.re=A.st=='chase'?.3:1.2}
    let k=0;while(k+1<A.path.length&&k<16&&clearLine(A.x,A.z,A.path[k+1][0],A.path[k+1][1]))k++;if(k)A.path.splice(0,k);
    let w=A.path[0];if(A.st=='chase'&&vis&&clearLine(A.x,A.z,P.x,P.z)){w=[P.x,P.z];if(N.cut&&d>1.8)for(const k of[1,.6,.3]){const e=Math.min(1.3,d/6)*k,x=P.x+A.pv[0]*e,z=P.z+A.pv[1]*e;if(clearLine(A.x,A.z,x,z)&&clearLine(P.x,P.z,x,z)){w=[x,z];break}}}
    if(w){const dx=w[0]-A.x,dz=w[1]-A.z,e=hyp(dx,dz),m=Math.min(e,sp*dt);if(e>.01){A.x+=dx/e*m;A.z+=dz/e*m;const y=Math.atan2(dx,dz);A.yaw+=(((y-A.yaw+PI*3)%(PI*2)+PI*2)%(PI*2)-PI)*Math.min(1,dt*(A.st=='chase'?11:6))}if(e<.12)A.path.shift()}
    A.v=sp;if(riding()&&A.saw&&hyp(gx-A.x,gz-A.z)<.6){A.v=0;A.yaw=Math.atan2(PY.FW.x-A.x,PY.FW.z-A.z)}if(A.st!='chase'&&(!w||hyp(gx-A.x,gz-A.z)<.75)){A.wait=A.st=='look'?(A.first?1.1:keen()?2.4:1.5):.6;A.scan=0}}
  if(G.dz){const e=nd();if(e<1&&e>.01){const x=P.x+(A.x-P.x)/e,z=P.z+(A.z-P.z)/e;if(clearLine(A.x,A.z,x,z)){A.x=x;A.z=z}}}
  for(const q of G.baits)if(hyp(q.x-A.x,q.z-A.z)<.8){sc.remove(q.m);G.baits=G.baits.filter(o=>o!=q);snack();break}
  if(A.stun>0)return;
  for(const q of G.peels)if(hyp(q.x-A.x,q.z-A.z)<.75){sc.remove(q.m);G.peels=G.peels.filter(o=>o!=q);stun('slip',G.sagad?1.5:3.4);S.slip();buzz(60);nena(bunot(['AY! Ang likod ko!','Sinong nag-iwan niyan?!','ARAAAY!']),2.4);ev('slip');anger(8);praise('NADULAS!')/* the slip itself is the sound */;break}
  // steps
  A.step+=A.v*dt;if(A.step>.85){A.step=0;if(wet(A.x,A.z)){ripple(A.x,A.z,1.3);S.splash(clamp(.4-d/40,.01,.3))}const rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw);if(A.st=='chase'&&d<7&&!calm)P.shake=Math.max(P.shake,(1-d/7)*.9);if(d<20&&!A.su)S.step(clamp(.75-d/22,.02,.7)*(sees(A.x,A.z,P.x,P.z)?1:.6),((A.x-P.x)*rx+(A.z-P.z)*rz)/Math.max(d,3),1)}
  // contact
  if(G.full){if(!hidden&&d<1.9&&sees(A.x,A.z,P.x,P.z))return pay()}
  else{if(!hidden&&!A.dg&&!G.dz&&d<1.75&&A.st=='chase'&&vis&&sides().s.some(q=>q.r>=.9)){A.dg=1;const w=IWT();G.dz={t:w,w};iwUI();tone(900,now(),.35,.25,'sine',300);buzz(30)}
    if(!hidden&&!G.dz&&d<.95&&(A.st=='chase'||A.see>.2||d<.7&&!G.pin)&&sees(A.x,A.z,P.x,P.z))return caught();if(hidden&&!riding()&&A.saw&&hyp(A.x-hidden.ox,A.z-hidden.oz)<.8)return caught()}
  // hiding: breath
  if(hidden&&!riding()){const z=abed(),c=z?!!G.bc&&G.bc.ph>0:d<3.4;P.danger=clamp(P.danger+(c&&!(inp.breath&&P.breath>0)&&!G.full?dt*(z?.5+hidden.u*.08:N.learn?.4+hidden.u*.12+(keen()?.08:0):.5):-dt*.35),0,1);if(P.danger>=1)return caught()}}

export {
  nenaTick,
};
