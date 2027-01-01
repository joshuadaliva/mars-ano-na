// Buboy, and how the neighbours move and react.
import {
  $, A, at_, banner, bigat, body, bribe, clamp, clearLine, E, G, hidden, hsh, hyp, kapit, lerp, lihis, mode, N, noise,
  npcs, P, path, PI, pick, POINTS, Q, R, S, say, sc, sees, T0,
} from '../all.js';

/* Buboy, the grandson: follows you and whistles until he gets candy or loses you */
const BO={g:kapit.buboy()};BO.g.scale.setScalar(1.08);BO.g.visible=false;
/* legs and arms at the speed v they really move: the steps ease in and out, and are as long as the ground they cover */
const may=who=>G&&(G.sub>0&&$('sub').textContent.startsWith(who)||mode=='talk'&&$('who').textContent==who&&T0-(G.tk||0)<2.6),
 kilos=(g,dt,v,o={})=>{const k=1-Math.exp(-dt*9);g.lk=lerp(g.lk||0,v>.1?1:0,k);if(v>.1)g.lv=lerp(g.lv||v,v,k);if(g.lk<.01){if(g.lk)kapit.lakad(g,0,0,{la:false,ra:false});g.lk=0;return false}const L=g.L[3][0][1]*g.scale.x,A=clamp(.7+(g.lv||0)/L*.055,.7,o.max||1.5);if(v>.1)g.ph=((g.ph||0)+dt*Math.min(17,PI*v/(L*.95*A)))%(PI*2);kapit.lakad(g,g.ph||0,A*g.lk,{lean:v>3.5?.1*g.lk:0,k,...o});return true},
 pahinga=(g,n,dt)=>{kapit.kamao(g,n,0);const s=g[n].s;kapit.braso(g,n,{x:.02+Math.sin(T0*1.5+g.id)*.025,z:g.z0,f:-g.z0*.5,e:-.2},1-Math.exp(-dt*9))},
 turo=(g,dt,x,y,z)=>{const d=hyp(x-g.position.x,z-g.position.z),h=g.o.sy*g.scale.y;kapit.kamao(g,'ra','turo');kapit.braso(g,'ra',{...kapit.TURO,x:-PI/2-Math.atan2(y-h,Math.max(.8,d))*.8,z:-Math.atan2(g.o.sx*.9,Math.max(1.2,d))},1-Math.exp(-dt*14))},
 kaway=(g,dt)=>{kapit.kamao(g,'ra','bukas');const w=Math.sin(T0*9);kapit.braso(g,'ra',{...kapit.KAWAY,f:-.12-w*.28,s:-w*.15},1-Math.exp(-dt*9))},
 kwento=(g,dt)=>{kapit.kamao(g,'ra','bukas');const w=Math.sin(T0*4.7),u=Math.sin(T0*3.1+1);kapit.braso(g,'ra',{x:-.35+u*.12,z:.32,e:-1.35+w*.22,t:.9,h:-.25+w*.15},1-Math.exp(-dt*8))};
/* the free arm, for the neighbours: shocked, wiping the forehead, scratching the head, looking far with a hand over the eyes, laughing with a hand on the belly */
const harapY=(g,y)=>{const L=g.o.body;let i=0;while(i<L.length-2&&L[i+1][0]<y)i++;const A=L[i],B=L[i+1],k=clamp((y-A[0])/(B[0]-A[0]),0,1);return lerp(A[2]+(A[3]||0),B[2]+(B[3]||0),k)},
 GALA={gulat:(o,g,w)=>[o.sx+.05,o.sy-.02+w,harapY(g,o.sy-.05)+.17,-.2,{t:-1.2,h:-.3}],punas:(o,g,w)=>[.13+w,o.hy+.2*o.head.h,o.head.w*.47+.05+(o.hz||0),-.9,{t:.5,s:-.5}],kamot:(o,g,w)=>[o.head.w*.5+.05,o.hy+.02*o.head.h+w,-.01+(o.hz||0),-.2,{t:.2,h:0,s:-.35}],silip:(o,g,w)=>[.17,o.hy+.17*o.head.h,o.head.w*.47+.02+(o.hz||0),-1,{t:.4,s:-.8,h:.3}],tiyan:(o,g,w)=>[.14,o.sy-.3*o.sy/1.13,harapY(g,o.sy-.3*o.sy/1.13)+.045,-.6,{t:-.2,s:0}],bibig:(o,g,w)=>[.085,o.hy-.47*o.head.h,o.head.w*.47+.075+(o.hz||0),-.5,{t:.8,s:0}]},
 galaw1=(g,k,dt,w=0,r=9)=>{kapit.kamao(g,'ra',g.ra.palad.includes('patag')?'patag':'bukas');const q=GALA[k](g.o,g,w);kapit.braso(g,'ra',{...kapit.abotK(g,'ra',q[0],q[1],q[2],q[3]),...q[4]},1-Math.exp(-dt*r))},
 gulo_=(x,z,r=7.5)=>mode=='play'&&!G.intro&&A.st=='chase'&&!hidden&&Math.min(hyp(A.x-x,A.z-z),hyp(P.x-x,P.z-z)*.95)<r,
 /* the person nearest to a neighbour they could chat with: Marites, Buboy, or somebody from the crowd */
 kausap=q=>{let b=null,e=3.1;const t=(o,x,z,h)=>{const d=hyp(x-q.x,z-q.z);if(d<e&&d>.4){e=d;b=[x,z,h,d]}};if(N.mar&&q.id!='marites'&&npcs[4].g.visible)t(0,npcs[4].g.position.x,npcs[4].g.position.z,1.45);if(N.boy&&BO.g.visible)t(0,BO.g.position.x,BO.g.position.z,.95);const L=at_.PP||at_.MP;if(L)for(const m of L)if(m.on&&!m.bato&&!m.y0)t(0,m.x,m.z,1.4);return b};
/* one neighbour, one frame */
function kapitbahay(q,dt,t){const g=q.g,sa=may(q.name),d=hyp(q.x-P.x,q.z-P.z),near=d<5&&!hidden,dA=hyp(q.x-A.x,q.z-A.z),pl=mode=='play'&&!G.intro,hot=gulo_(q.x,q.z);if(hot&&!q.ht)q.h0=t;if(hot)q.hl=t;q.ht=hot;const after=!hot&&q.hl&&t-q.hl<3.4&&pl;
  let y=q.ry,at=null,mood='calm',arm='',talk=sa,gala=true;if(near&&!q.nr)q.bati=t+2.2;q.nr=near;const w=t/7.3+q.x,n=Math.floor(w),u=w-n,r=hsh(n,q.x);if(!hot&&(q.kt=(q.kt||0)-dt)<0){q.kt=.5;q.kp=kausap(q)}
  if(hot){const e=t-q.h0;y=Math.atan2(A.x-q.x,A.z-q.z);at=[A.x,1.5,A.z];mood=e<1.3?'gulat':'kaba';arm=e<2.6?'gulat':'bibig'}
  else if(sa){y=Math.atan2(P.x-q.x,P.z-q.z);at=[P.x,1.55,P.z];mood=q.md||'usap';arm='kwento'}
  else if(after){at=near?[P.x,1.55,P.z]:null;y=near?Math.atan2(P.x-q.x,P.z-q.z):q.ry;mood=A.stun>0||hidden?'tawa':'kaba';arm=mood=='tawa'?'tiyan':'punas'}
  else if(pl&&dA<3.6&&A.stun<=0){at=[A.x,1.5,A.z];y=q.ry+clamp(lihis(Math.atan2(A.x-q.x,A.z-q.z),q.ry),-.7,.7);mood=near?'kaba':'duda'}
  else if(near){y=Math.atan2(P.x-q.x,P.z-q.z);at=[P.x,1.55,P.z];if(t<q.bati){mood='saya';arm='kaway'}else if(q.said&&t-q.said<2.2){mood='tawa';arm='tiyan'}else{mood=u<.5?'saya':'calm'}}
  else if(q.kp){const k=q.kp;y=Math.atan2(k[0]-q.x,k[1]-q.z);at=[k[0],k[2],k[1]];const v=u*2%1,me=(n+(u*2|0))%2==0;if(me){mood=['saya','usap','gulat','duda'][r*4|0];talk=v<.8;arm='kwento'}else if(v>.55&&r>.35){mood='tawa';arm='tiyan'}else mood='saya'}
  else if(u<.55){if(r<.2){arm='punas';mood='kaba'}else if(r<.4){arm='kamot';mood='duda'}else if(r<.62){arm='silip';mood='duda'}else if(r<.75){mood='saya'}}
  if(sa){q.said=t;if(!q.sy){q.md=['usap','saya','duda','usap'][hsh(t)*4|0]}}q.sy=sa;
  {const d=lihis(y,g.rotation.y);q.ik=Math.abs(d)>.32||q.ik&&Math.abs(d)>.05;const w=bigat(q,'iv',q.ik?clamp(d*(hot?6:3.2),-3.4,3.4):0,9,dt);g.rotation.y+=w*dt;if(Math.abs(w)>.25||g.lk)kilos(g,dt,Math.abs(w)>.25?.55:0,{ra:false,la:false})}
  if(g.o.hR){}else if(arm=='kaway')kaway(g,dt);else if(arm=='kwento')kwento(g,dt);else if(arm=='gulat')galaw1(g,'gulat',dt,Math.sin(t*14)*.015,13);else if(arm=='punas')galaw1(g,'punas',dt,Math.sin(t*4)*.04);else if(arm=='kamot')galaw1(g,'kamot',dt,Math.sin(t*12)*.012);else if(arm)galaw1(g,arm,dt);else pahinga(g,'ra',dt);
  hawakNa(g,q.id,dt,t,mood);kapit.buhay(g,t,dt,{at,gala:!at,mood,talk})}
/* the hand that holds something is alive too: Lola fans herself, Jun and Marites shift theirs a little */
const hawakNa=(g,id,dt,t,mood)=>{const h=g.la.h;if(!g.o.hL)return;const r=h.q0||(h.q0=h.quaternion.clone()),f=id=='lola'?Math.sin(t*(mood=='gulat'||mood=='kaba'?11:5.5))*.24:id=='jun'||id=='marites'?Math.sin(t*1.3)*.06:0;if(f)h.quaternion.copy(r).multiply(Q.setFromEuler(E.set(id=='lola'?0:f,id=='lola'?f:0,0)))};
function walkTo(o,tx,tz,sp,dt){o.re-=dt;if(o.re<=0||!o.path.length){o.path=path(o.x,o.z,tx,tz);o.re=.45}let k=0;while(k+1<o.path.length&&k<14&&clearLine(o.x,o.z,o.path[k+1][0],o.path[k+1][1]))k++;if(k)o.path.splice(0,k);const w=o.path[0];if(!w)return;const dx=w[0]-o.x,dz=w[1]-o.z,e=hyp(dx,dz),m=Math.min(e,sp*dt);if(e>.01){o.x+=dx/e*m;o.z+=dz/e*m;o.yaw+=(((Math.atan2(dx,dz)-o.yaw+PI*3)%(PI*2)+PI*2)%(PI*2)-PI)*Math.min(1,dt*9)}if(e<.12)o.path.shift()}
function boy(dt){const b=BO;if(!N.boy||G.intro)return;const dx=P.x-b.x,dz=P.z-b.z,d=hyp(dx,dz);let v=0;
  const cone=Math.abs(((Math.atan2(dx,dz)-b.yaw+PI*3)%(PI*2)+PI*2)%(PI*2)-PI)<1,vis=!hidden&&!G.pin&&!G.full&&d<(b.st=='follow'?14:9)&&(cone||b.st=='follow')&&sees(b.x,b.z,P.x,P.z);
  for(const q of G.baits)if(b.off<=0&&hyp(q.x-b.x,q.z-b.z)<5){sc.remove(q.m);G.baits=G.baits.filter(o=>o!=q);bribe();break}
  if(b.off>0){b.off-=dt;b.st='roam';b.see=0;if(hyp(b.x-3.4,b.z+16.2)>.6){v=2.6;walkTo(b,3.4,-16.2,v,dt)}}
  else if(b.st=='follow'){b.t+=dt;b.lost=vis?0:b.lost+dt;if(d>1.9&&!hidden){v=5.5;walkTo(b,P.x,P.z,v,dt)}else b.yaw=Math.atan2(dx,dz);if((b.wh-=dt)<0&&b.lost<1){b.wh=2.1;S.whistle();noise(P.x,P.z,80)}
    if(b.lost>2.2){b.st='roam';b.wait=1.5;say('Buboy','Ay, nawala…',1.6)}else if(b.t>10){b.off=9;say('Buboy','Hingal na ako, Lola!',2)}}
  else{b.see=clamp(b.see+(vis?dt*1.7:-dt),0,1);if(b.see>=1){b.st='follow';b.t=b.lost=0;b.wh=.2;b.see=0;banner('Nakita ka ni Buboy!',1.3,'#6fd0ff');say('Buboy','LOLA MARIA! ANDITO SIYA!',2);if(!G.bt){G.bt=1;setTimeout(()=>{if(mode=='play')say('',G.candy?'Magpalit sa kendi at ibato kay Buboy!':'Magtago para mawala siya!',3)},2100)}}
    else if(b.wait>0){b.wait-=dt;b.yaw+=Math.sin(T0*1.5)*dt*1.4;if(b.wait<=0){const q=pick(POINTS);b.tx=q[0];b.tz=q[1];b.path=[];b.re=0}}else{v=2.4;walkTo(b,b.tx,b.tz,v,dt);if(hyp(b.x-b.tx,b.z-b.tz)<.8)b.wait=1+R()*2}}
  const g=b.g,[bx_,bz_]=body(b,.42,dt),f=b.st=='follow',near_=f&&d<7&&!hidden&&b.lost<1&&clearLine(bx_,bz_,P.x,P.z),wk=v&&hyp(bx_-(b.px_??bx_),bz_-(b.pz_??bz_))>1e-4?v:0;b.px_=bx_;b.pz_=bz_;g.position.set(bx_,0,bz_);g.rotation.y=b.yaw;const mv_=kilos(g,dt,wk,{ra:near_?false:undefined});
  const hn=!f&&b.off<=0&&b.wait>0&&!mv_;if(near_)turo(g,dt,P.x,1.25,P.z);else if(hn)galaw1(g,'silip',dt);else if(!mv_&&b.off>0)galaw1(g,'bibig',dt);else if(!mv_)pahinga(g,'ra',dt);if(!mv_)pahinga(g,'la',dt);kapit.buhay(g,T0,dt,{at:f||b.see>.05||d<4&&!hidden&&b.off<=0?[P.x,1.5,P.z]:null,gala:1,mood:f?b.lost>.8?'kaba':b.wh>1.6?'gulat':'tawa':b.off>0?mv_?'tawa':'saya':b.see>.05?'gulat':hn?'duda':'saya',talk:may('Buboy')||f&&b.wh>1.75})}

export {
  BO, boy, galaw1, gulo_, kapitbahay, kaway, kilos, kwento, may, pahinga, turo, walkTo,
};
