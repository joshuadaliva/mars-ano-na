// Walking, being pushed out of walls, and how long you can stay hidden.
import {
  $, A, banner, BO, buzz, calm, CC, clamp, clip, cr, crowdS, dash, ease, ev, G, hear, hidden, hinga, hingal, hiss,
  houses, hudAll, hyp, inp, items, joy, kubli, mode, N, nd, nm, noise, now, npcs, P, PI, praise, R, REACH, riding,
  ripple, S, say, sc, sees, setHidden, setHngB, setItems, solids, st, STR, SV, T0, tone, uiHide, wet,
} from '../all.js';

/* you cannot stay: hiding spots get hot and hosts send you out */
function leave(x,z){setHidden(null);P.x=x;P.z=z;P.danger=0;uiHide()}
function stay(dt){if(hidden&&A.su&&A.su.k=='silip'&&nd()<5)return;G.heat=clamp(G.heat+(hidden&&!riding()?dt/(['crowd','sayaw'].includes(hidden.t)?18:15):-dt/7),0,1);if(G.hot&&G.heat<.4)G.hot=false;
  if(hidden&&!riding()&&G.heat>.7&&!G.hw){G.hw=1;say('','Ang init dito… kailangan mo nang lumabas!',2.5)}if(G.heat<.5)G.hw=0;
  if(hidden&&G.heat>=1){G.hot=true;const o=hidden;leave(o.ox,o.oz);kubli(o)||S.door();banner('Ang init!',1.3,'#ff9d45');noise(P.x,P.z,9)}
  const h=houses.find(q=>Math.abs(P.x-q.cx)<4.4&&Math.abs(P.z-q.cz)<3.9),host=h&&[1,2,3,5].includes(h.id);G.guest=host?G.guest+dt:Math.max(0,G.guest-dt*2);
  if(host&&G.guest>13&&!G.gw){G.gw=1;say(h.name,'Hoy, labas na! Baka madamay kami!',2.6);}if(G.guest<6)G.gw=0;
  if(host&&G.guest>19){leave(h.X(5.7),h.cz);P.yaw=h.s<0?-PI/2:PI/2;h.locked=true;h.knocks=0;G.guest=0;S.door();S.slap();banner('Pinalabas ka!',1.4,'#ff9d45');say(h.name,'Pasensya na, ha!',2);noise(P.x,P.z,10)}}

/* ---------- player ---------- */
/* Things that stick out past their solid part, or were never solid: they stop only you, so her paths, her sight and the hiding spots stay the same. [x0,x1,z0,z1] */
const THIN=[[],[],[[-18.85,-18.2,12.3,18.45],[-9.75,-9.1,-15.7,-15.45],[7.78,7.96,8.8,9.3],[-.82,-.6,9.25,9.95]],
  [[-2.8,2.8,20.5,20.7],[-4.85,-4.45,7.7,8.05],[9.9,10.05,-17.25,-16.95],[13.45,13.6,-16.5,-16.3],[13.15,13.45,-13.7,-13.15],[11.35,11.6,-13.2,-12.75]],
  [[16.3,17.8,6.1,7.9],[-16.5,-16.35,3.4,4],[-3.8,-3.45,19.35,19.45],[-2.75,-2.4,19.35,19.45],[2.4,2.75,19.35,19.45],[3.45,3.8,19.35,19.45]]].map(l=>l.map(([x0,x1,z0,z1])=>({x0,x1,z0,z1})));
for(const h of STR.houses)for(const v of[-2.4,2.4]){const a=h.X(4.5),b=h.X(4.9);THIN[0].push({x0:Math.min(a,b),x1:Math.max(a,b),z0:h.cz+v-.95,z1:h.cz+v+.95})}   // window bars and the ledge under them
for(const x of[6.3,10.1,11.7,15.5])THIN[1].push({x0:x-.07,x1:x+.07,z0:-6.56,z1:-6.4});
const thin=()=>{if(cr==1&&crowdS.length&&!THIN.ok){THIN.ok=1;for(const q of crowdS){const x=(q.x0+q.x1)/2,z=(q.z0+q.z1)/2;for(const[a,b]of[[1.27,1],[1,1.27]])THIN[1].push({x0:x-a,x1:x+a,z0:z-b,z1:z+b,get open(){return q.open||q.off}})}}if(cr==4&&CC&&CC.harang.length)return[...THIN[4]||[],...CC.harang];return THIN[cr]};   // groups in the market: as wide as the people really are
/* People stop you too: you slide around them. If there is no room to slide, you squeeze past after half a second, so a doorway is never a trap. */
const inBox=(g,k,y,[w,b,f],m,mf=m)=>{const dx=P.x-g.position.x,dz=P.z-g.position.z,s=Math.sin(y),c=Math.cos(y),u=dx*c-dz*s,v=dx*s+dz*c,W_=w*k+m,B_=b*k+m,F_=f*k+mf;if(!(Math.abs(u)<W_&&v>-B_&&v<F_))return null;const e=[W_-u,W_+u,F_-v,B_+v],i=e.indexOf(Math.min(...e)),n=[[c,-s],[-c,s],[s,c],[-s,-c]][i];return{x:n[0],z:n[1],d:e[i],s,c,e}};
const roomy=(x,z)=>{for(const l of[solids,thin()])for(const b of l)if(!b.open&&hyp(x-clamp(x,b.x0,b.x1),z-clamp(z,b.z0,b.z1))<.28)return false;return true};
const FEET=[.42,.36,.42],BOYB=[.26,.24,.26],MARB=[.32,.28,.34];
function meetPeople(vx,vz,dt,sx,sz){if(hidden||G.done||P.ds||A.lg)return;P.pass=(P.pass||0)-dt;const sp=hyp(vx,vz);let hit=false,x0=P.x,z0=P.z;
  const L=[];if(A.stun>0||A.st!='chase')L.push([nm,nm.scale.x,A.stun>0&&A.sk!='slip'&&REACH[A.sk]||FEET,A.yaw]);if(N.boy&&(BO.g.visible||BO.g.in_))L.push([BO.g,1,BOYB,BO.g.rotation.y]);if(N.mar&&(npcs[4].g.visible||npcs[4].g.in_))L.push([npcs[4].g,1,MARB,npcs[4].g.rotation.y]);
  for(const[g,k,box,y]of L){if(Math.abs(g.position.x-P.x)>2.4||Math.abs(g.position.z-P.z)>2.4)continue;const q=inBox(g,k,y,box,g==nm&&A.stun>0?.3:.2,g==nm&&A.stun>0&&A.sk!='slip'?.5:.2);if(!q)continue;if(P.pass>0)continue;hit=true;
    const go=(x,z)=>{const a=P.x,b=P.z;P.x+=x;P.z+=z;push3();if(stuckIn(a,b)){P.x=a;P.z=b;return false}return true};
    const into=-(vx*q.x+vz*q.z),tx=-q.z,tz=q.x,out=Math.min(q.d,Math.max(into,0)*dt+3*dt);   /* never a jump: what you walked in, and a little more */
    if(sp>.3){if(into>sp*.45){const tu=tx*q.c-tz*q.s,tv=tx*q.s+tz*q.c,far=w=>Math.abs(tu)>Math.abs(tv)?q.e[tu*w>0?0:1]:q.e[tv*w>0?2:3];   /* how far to go until you are clear of them on that side */
      const open_=w=>{const m=far(w)*w,a=P.x+tx*m,b=P.z+tz*m;return[0,.5,1].every(k=>roomy(a+vx/sp*k,b+vz/sp*k))&&roomy(P.x+tx*m/2,P.z+tz*m/2)};
      if(!P.sd||P.sg!=g||P.st_<T0-.4){const want=vx*tx+vz*tz,w=Math.abs(want)>sp*.15?Math.sign(want):far(1)<=far(-1)?1:-1;P.sd=open_(w)?w:open_(-w)?-w:0}if(!P.sd){P.x=sx;P.z=sz}else{go(q.x*out,q.z*out);const m=P.sd*sp*.75*dt;if(!go(tx*m,tz*m))P.sd=0}}else{const a=vx/sp*.7,b=vz/sp*.7;if(roomy(sx+a,sz+b)&&!roomy(P.x+q.x*q.d+a,P.z+q.z*q.d+b)){P.x=sx;P.z=sz}else go(q.x*out,q.z*out)}   /* do not push you out of a doorway sideways */
      const l=hyp(P.x-sx,P.z-sz),m=sp*1.1*dt;if(l>m){const a=P.x,b=P.z;P.x=sx+(a-sx)*m/l;P.z=sz+(b-sz)*m/l;push3();if(stuckIn(sx,sz)){P.x=sx;P.z=sz}}P.sg=g;P.st_=T0}else if(g==nm)go(q.x*out,q.z*out);
    else{const s=Math.sign((P.x-g.position.x)*Math.cos(y)-(P.z-g.position.z)*Math.sin(y))||1;go(Math.cos(y)*s*1.8*dt,-Math.sin(y)*s*1.8*dt)}   /* you stand still in their way: they nudge you aside */
    if(!(P.bt>T0)&&into>1){tone(95,now(),.1,.22,'sine',60);if(!calm){P.roll-=.035*(P.sd||1);P.shake=Math.max(P.shake,.25)}buzz(12)}if(into>1)P.bt=T0+.7}
  if(hit){P.ht=0}else P.ht=(P.ht??9)+dt;   /* touching them on and off counts as touching */
  if(P.ht<.3&&sp>.3&&!(P.pass>0)){P.sq=(P.sq||0)+dt;if(P.sq>dt*1.5&&P.sqp){const w=P.sqp;if(((P.x-w[0])*vx+(P.z-w[1])*vz)/sp>.35){P.sq=dt;P.sqp=[P.x,P.z]}}else P.sqp=[x0,z0];if(P.sq>.5){P.sq=0;P.pass=.9}}else P.sq=Math.max(0,(P.sq||0)-dt*2)}
// the moment you squeeze past somebody, do not show the inside of their head
function hideInside(on){for(const[g,k,y,box]of[[nm,nm.scale.x,A.yaw],[BO.g,1,BO.g.rotation.y,BOYB],[npcs[4].g,1,npcs[4].g.rotation.y,MARB]]){const q=on&&!hidden&&(g.visible||g.in_)&&(g!=nm||A.stun>0||A.st!='chase')?inBox(g,k,y,box||A.stun>0&&A.sk!='slip'&&REACH[A.sk]||FEET,.08):null;if(q){g.in_=true;g.visible=false}else if(!q&&g.in_){g.in_=false;if(on||g==nm||mode=='talk')g.visible=true}}}
// push out of everything solid (0.3 m around you)
function push3(){for(let n=0;n<4;n++){let hit=false;for(const l of[solids,thin()])for(const b of l){if(b.open)continue;const qx=clamp(P.x,b.x0,b.x1),qz=clamp(P.z,b.z0,b.z1),dx=P.x-qx,dz=P.z-qz,e=dx*dx+dz*dz;if(e<.0899){hit=true;if(e>1e-8){const q=Math.sqrt(e);P.x=qx+dx/q*.3;P.z=qz+dz/q*.3}else{const a=[P.x-b.x0,b.x1-P.x,P.z-b.z0,b.z1-P.z],i=a.indexOf(Math.min(...a));if(i==0)P.x=b.x0-.3;if(i==1)P.x=b.x1+.3;if(i==2)P.z=b.z0-.3;if(i==3)P.z=b.z1+.3}}}if(!hit)return}}
// true when the last step squeezed you into something or carried you across it
function stuckIn(ox,oz){for(const l of[solids,thin()])for(const b of l){if(b.open)continue;const e=hyp(P.x-clamp(P.x,b.x0,b.x1),P.z-clamp(P.z,b.z0,b.z1));if(e<.24&&hyp(ox-clamp(ox,b.x0,b.x1),oz-clamp(oz,b.z0,b.z1))>=e)return true}return hyp(P.x-ox,P.z-oz)>.02&&!sees(ox,oz,P.x,P.z)&&sees(ox,oz,ox+1e-4,oz)}
function playerTick(dt){hinga(dt);ease(dt);dash(dt);if(inp.peek>0&&(inp.peek-=dt)<=0)inp.back=false;
  if(hidden){const w=riding()?1.2:.7;P.yaw=clamp(P.yaw,P.y0-w,P.y0+w);P.pitch=clamp(P.pitch,riding()?-.9:-.35,.35);const h=inp.breath&&P.breath>0;P.breath=clamp(P.breath+(h?-dt/5.5:dt/4),0,1);if(P.breath<=0&&inp.breath){inp.breath=false;$('breath').classList.remove('on');setHngB(false);hingal();say('','Hingal!',1);P.danger=Math.min(.95,P.danger+.2)}P.sta=Math.min(1,P.sta+dt/4);return}
  P.breath=Math.min(1,P.breath+dt/3);let mx=inp.mx,mz=inp.mz;const k=inp.k;if(k.w||k.arrowup)mz-=1;if(k.s||k.arrowdown)mz+=1;if(k.a||k.arrowleft)mx-=1;if(k.d||k.arrowright)mx+=1;const l=hyp(mx,mz);if(l>1){mx/=l;mz/=l}if(k.z){mx*=.46;mz*=.46}
  P.wind-=dt;const run=(inp.run||k.shift)&&l>.3&&P.sta>0&&P.wind<=0;P.run=run;P.boost-=dt;if(run&&P.boost>0){}else if(run){P.sta-=dt/(SV.rk>=6?10:6.5);if(P.sta<=0){P.wind=1.6;if(joy)joy.run=false;st.classList.remove('far');inp.run=false;$('run').classList.remove('on');hingal()||hiss(now(),.5,.12,900)}}else P.sta=clamp(P.sta+dt/4.5,0,1);if(inp.run&&l<.05&&(P.idle=(P.idle||0)+dt)>.6){inp.run=false;$('run').classList.remove('on')}if(l>.05)P.idle=0;
  const sp=run?(P.boost>0?8.8:7.7):5,s=Math.sin(P.yaw),c=Math.cos(P.yaw),vx=(mx*c+mz*s)*sp,vz=(-mx*s+mz*c)*sp;const ns=Math.max(1,Math.ceil(hyp(vx,vz)*dt/.1));
  for(let q=0;q<ns;q++){const ox=P.x,oz=P.z;P.x+=vx*dt/ns;P.z+=vz*dt/ns;push3();if(stuckIn(ox,oz)){P.x=ox;P.z=oz}meetPeople(vx,vz,dt/ns,ox,oz)}
  const v=hyp(vx,vz);P.bob+=v*dt;P.step+=v*dt/(run?3:1.8);if(P.step>1){P.step-=1;P.ft=!P.ft;if(wet(P.x,P.z)){S.splash(run?.3:v<2.7?.05:.15);ripple(P.x,P.z,run?1.5:1)}else S.step(run?.24:v<2.7?.025:.1);if(v>2.7)hear(run)}P.loud=v<2.7?0:run?2:1;P.mv=v>.2;if(!G.wb&&!G.intro&&G.ban<=0&&wet(P.x,P.z)){G.wb=1;banner('BASA ANG SAHIG!',1.6,'#8fe3ff');say('','Mas maingay ang yapak mo rito, pero mabagal din si Aling Maria.',3.2)}
  for(const i of items)if(hyp(i.x-P.x,i.z-P.z)<1.15&&sees(P.x,P.z,i.x,i.z)){i.dead=1;sc.remove(i.m);clip('pulot',.8);if(['sopdrinks','saging','tsinelas','kendi'].includes(i.k))G.re.push({k:i.k,t:18});if(i.k=='sopdrinks'){S.coin();G.soda++;banner('+1 sopdrinks',1.2,'#ff8fa3');hudAll()}else if(i.k=='saging'){S.coin();G.peel++;banner('+1 balat ng saging',1.2,'#ffd84d');hudAll()}else if(i.k=='kendi'){S.coin();G.candy++;banner('+1 kendi',1.1,'#6fd0ff');hudAll()}else if(i.k=='ampao'){G.ampI=null;G.amp=20+R()*8;buzz(50);ev('amp');G.pal=Math.min(3,G.pal+1);P.sta=1;praise('AMPAO! +1 palusot','cash')}else if(i.k=='tsinelas'){S.coin();G.throws++;banner('+1 torotot',1.2,'#57d0a4');hudAll()}else{S.coin();G.has[i.k]=1;banner(i.k=='salamin'?'Nakuha ang salamin!':'Nakuha ang kandila!',1.5);hudAll()}}
  setItems(items.filter(i=>!i.dead))}

export {
  hideInside, leave, playerTick, push3, stay, stuckIn,
};
