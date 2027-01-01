// The five endings.
import {
  $, A, animNena, banner, beat, blk, BO, burst, buzz, calm, cam, candle, CC, clamp, clip, cr, env, finish, fovB, G,
  gPa, guhit, hand, henTick, hidden, hiss, hyp, items, kapit, kilos, leave, lerp, LM, marks, may, mf, MK, mode, N, nm,
  now, npcs, P, PI, putFace, R, rainOn, redE, S, say, sc, setBeat, setChaseMix, setFace, setItems, setLamp, setMode,
  SH, stopInput, SW, T, T0, tone, torch, twinkle, uiHide, vm, VN,
} from '../all.js';

/* ---------- the five endings. She never finds you: you watch from your hiding spot until she gives up. Laktawan goes straight to the score ----------
   Everything runs on G.ct, the time in the scene. wOnce does a thing one time, wIn is true between two times */
let WK={},wdt=0,wy=0,ny=PI,NE=null;
const wEz=v=>{v=clamp(v,0,1);return v*v*(3-2*v)},K0=(a,b)=>clamp((G.ct-a)/(b-a),0,1),wGo=(a,b)=>calm?+(G.ct>(a+b)/2):wEz(K0(a,b)),wOnce=(k,t,f)=>{if(G.ct>=t&&!WK[k]){WK[k]=1;f()}},wIn=(a,b)=>G.ct>=a&&G.ct<b,wSay=(t,who,s,d=2.6)=>{if(VN&&!WK['s'+t]&&G.ct<t+1.2)return;/* let the line before it finish */wOnce('s'+t,t,()=>say(who,s,d))},
 wTurn=(a,b,k)=>{let d=(b-a)%(PI*2);if(d>PI)d-=PI*2;if(d<-PI)d+=PI*2;return a+d*k},
 wLook=(x,y,z,a,b,c,f=1)=>{cam.position.set(x,y,z);cam.up.set(0,1,0);cam.lookAt(a,b,c);cam.fov=fovB*f;cam.updateProjectionMatrix();candle.position.set(lerp(x,a,.6),2,lerp(z,c,.6));candle.intensity=G.tg?.25:.8},
 /* your own eyes, between the edges of the place you hide in */
 wEye=(x,y,z,a,b,c,f)=>{const t=calm?0:G.ct;wLook(x+Math.sin(t*1.1)*.012,y+Math.sin(t*2.1)*.01,z,a,b,c,f);$('pv').hidden=false},
 /* [time,x,z] points: where she is and which way she faces */
 wOn=(L,T=G.ct)=>{let i=0;while(i<L.length-2&&T>L[i+1][0])i++;const a=L[i],b=L[i+1],n=L[Math.min(i+2,L.length-1)],k=clamp((T-a[0])/(b[0]-a[0]),0,1),y0=Math.atan2(b[1]-a[1],b[2]-a[2]),y1=n==b?y0:Math.atan2(n[1]-b[1],n[2]-b[2]);return{x:lerp(a[1],b[1],k),z:lerp(a[2],b[2],k),y:wTurn(y0,y1,k*.5),v:k>0&&k<1?hyp(b[1]-a[1],b[2]-a[2])/(b[0]-a[0]):0}},
 her=(x,z,y,v,o={})=>{A.x=x;A.z=z;wy=o.snap?y:wTurn(wy,y,Math.min(1,wdt*10));A.yaw=wy;A.wait=0;A.stun=o.tired?5:0;A.sk=o.tired?'tired':'';if(o.tired)A.s0=6;A.st='roam';nm.visible=true;animNena(T0,v);if(o.noit)nm.it.visible=false;
  if(v>.1){const n=Math.floor(T0*(v>4.2?13.5:8.4)/PI);if(n!=WK.st){WK.st=n;S.step(clamp(1-hyp(x-cam.position.x,z-cam.position.z)/16,.12,.8),0,1)}}},
 arms=(a,b,c,d)=>{for(const h of[nm.la,nm.ra]){h.hawak('luwag');h.h.quaternion.copy(h.q0)}nm.la.rotation.set(...a);nm.ra.rotation.set(...b);nm.la.f.rotation.x=c;nm.ra.f.rotation.x=d},pamewang=()=>{arms([.74,.15,-.71],[.74,-.15,.71],-1.82,-1.82);nm.it.visible=false},
 smile=(()=>{const mid=m=>{m.geometry.computeBoundingBox();const b=m.geometry.boundingBox;return(b.min.y+b.max.y)/2},a=nm.fx.mouF,b=nm.fx.browC,c=mid(a),d=mid(b);return on=>{nm.kun.visible=!on;a.scale.y=on?-1:1;a.position.y=on?2*c:0;b.scale.y=on?-1:1;b.position.y=on?2*d+.012:0}})(),
 gulat=()=>{putFace(Math.sin(G.ct*17)>0?'madT':'mad');nm.skM.color.setHex(0xffffff);nm.fx.browM.visible=false;nm.fx.browC.visible=true;nm.fx.browC.position.y=.035};
/* the first four: she storms past, gives up in her own way, and goes home. eye = where you are, at = where she stops */
const HANAP=[
 {p:['#5a1d1a','#8c2f28'],eye:[2.9,1.25,-6.6,-1.2,1.15,-4.6,.95],in:[[0,-1.2,5],[2,-.6,-4.6]],to:2.1},
 {p:['#6e2724','#a83a37'],eye:[8.2,.62,-6.3,8.7,.95,-1,.95],in:[[0,8.4,3.6],[1.5,8.35,-2.4],[2,8.9,-3.1]],to:PI+.2},
 {p:['#1f4a22','#3f8a3c'],eye:[-2.4,1.3,8.8,-1.2,1.05,2,.9],in:[[0,-1.5,-1.7],[1.6,-1.8,4],[2,-1.4,4.9]],to:-.35},
 {p:['#7a1840','#c93a78'],eye:[5.9,1.3,-8.6,2,1.2,-14,.95],in:[[0,-3,-11],[2,3.4,-11.4]],to:1}];
const TAPOS='Hay, salamat! Hindi ako nakita ni Aling Maria!';
function hanap(H){const q=wOn(H.in),s=G.ct>=2;her(q.x,q.z,s?H.to+Math.sin((G.ct-2)*3.4)*.5:q.y,s?0:3,{snap:G.ct<.1});wEye(...H.eye);if((WK.hb=(WK.hb||0)-wdt)<0){WK.hb=.66;S.heart(.75)}wSay(1.3,'Aling Maria','MARS! Nasaan ka na?!',2)}
const SUKO=[
 /* New Year: fireworks */
 ()=>{const H=HANAP[0];if(G.ct<3.6)return hanap(H);
  wOnce('e',3.6,()=>{setFace('mad');banner(N.end,2,'#ffd84d');setBeat(0)});if((setBeat(beat-(wdt)))<0){setBeat(.45+R()*.5);burst(1)}
  wSay(4.3,'Aling Maria','Hay, pagod na ako… Bagong Taon naman.',2.9);wOnce('c',5.6,()=>setFace('calm'));wSay(7.5,'Aling Maria','Palilipasin ko na muna ’to. BUKAS NA LANG!',3);
  if(G.ct<10.4){const t=G.ct<6.4;her(-.6,-4.6,.12,0,{tired:t,snap:G.ct<3.7});if(!t&&G.ct<7.6)nm.hd.rotation.set(-.42,Math.sin(G.ct*1.3)*.2,0);if(G.ct>7.6)pamewang();const k=wGo(3.6,10);wLook(lerp(-1.6,-1.1,k),lerp(1,1.35,k),lerp(-1.6,-2.3,k),-.6,lerp(1.35,1.5,k),-4.6,lerp(.9,.78,k))}
  else if(G.ct<13){const q=wOn([[10.4,-.6,-5],[13.2,-.2,-9.4]]);her(q.x,q.z,PI,1.6);wLook(-1.9,1.5,-.6,-.2,2.6,-10,.95)}
  else{nm.visible=false;wEye(...H.eye)}wSay(13.2,'Ikaw',TAPOS,2.8);if(G.ct>16.2)tapos()},
 /* the market closes, and she still has no food. She buys it right on top of you */
 ()=>{const H=HANAP[1];if(G.ct<3.6)return hanap(H);
  wOnce('e',3.6,()=>{banner(N.end,2,'#ffd84d');S.bell(.2)});for(const[i,t]of[3.9,4.05,4.3,4.4,4.8].entries())wOnce('l'+i,t,()=>{MK.light(i%2==1);S.door()});
  wSay(4.4,'Aling Maria','Hala, magsasara na ang palengke!',2.3);wSay(6.8,'Aling Maria','Hindi pa ako nakakabili ng ulam!',2);
  if(G.ct<9){const a=G.ct<4.3;her(8.9,-3.1,a?PI+.2:PI-.15,0,{snap:G.ct<3.7});if(!a){gulat();arms([-1.49,.08,-.45],[-1.49,-.08,.45],-1.99,-1.99);nm.it.visible=false;nm.hd.rotation.set(-.05,Math.sin(G.ct*5)*.3,0)}const k=wGo(3.6,8.6);wLook(lerp(7.8,8.3,k),1.35,lerp(-5.5,-5.1,k),8.9,1.3,-3.1,lerp(.92,.78,k))}
  else{const q=wOn([[9,8.8,-2.2],[9.7,8.35,-4.75],[12.4,8.35,-4.75],[12.8,8.5,-3.4],[13.2,8.4,-1.6],[14.4,8.4,3.4]]);if(G.ct<14.4)her(q.x,q.z,wIn(9.7,12.4)?PI:q.y,q.v>0?4.6:0,{snap:G.ct<9.1,noit:1});else nm.visible=false;if(wIn(9.7,12.4))arms([-1.3,0,.1],[-1.3+Math.sin(G.ct*13)*.2,0,-.1],-.4,-.4);wEye(...H.eye);if(wIn(9.6,12.4)&&(WK.hb-=wdt)<0){WK.hb=.5;S.heart(.9)}}
  wSay(9.7,'Aling Maria','Isang kilong baboy nga! Dali!',1.6);wSay(11.4,'Tindera','Ay, huling kilo na po!',1.4);wOnce('cs',12.3,()=>S.cash());wSay(14.3,'Ikaw',TAPOS,2.8);if(G.ct>17.3)tapos()},
 /* morning comes, and the interest gives her a headache (counting it out loud takes five seconds) */
 ()=>{const H=HANAP[2];if(G.ct<3.6)return hanap(H);const k=K0(3.6,13);N.hemi=lerp(.85,1.02,k);N.sun=lerp(.3,.85,k);sc.fog.near=lerp(2,12,k);sc.fog.far=lerp(Math.min(N.ff||21,30),70,k);
  wOnce('e',3.6,()=>{banner(N.end,2,'#ffd84d');S.rooster(0,.3)});wSay(4.4,'Aling Maria','₱500, may tubo… tapos may tubo ang tubo…',3);wOnce('c',9.3,()=>setFace('calm'));wSay(9.6,'Aling Maria','Hay, sumakit ang ulo ko! Uuwi na nga ako.',3);
  if(G.ct<12.4){const a=G.ct<9.5;her(-1.4,4.9,PI+.12,0,{snap:G.ct<3.7});if(a){nm.hd.rotation.set(.3,-.42+Math.sin(G.ct*2.2)*.08,0);nm.ra.rotation.set(-1.05,-.85+Math.sin(G.ct*9)*.05,0);nm.ra.f.rotation.x=-1.05+Math.sin(G.ct*9)*.14}else{nm.hd.rotation.set(.22,Math.sin(G.ct*4)*.12,Math.sin(G.ct*2)*.12);nm.ra.rotation.set(-1.8,-.39,.66);nm.ra.hawak('patag');nm.ra.f.rotation.x=-1.41;nm.bd.rotation.z=Math.sin(G.ct*2)*.05}const e=wGo(3.6,12);wLook(lerp(-2.3,-1.9,e),lerp(1.45,1.35,e),lerp(2,2.6,e),-1.4,1.35,4.9,lerp(.85,.74,e))}
  else if(G.ct<15.2){const q=wOn([[12.4,-1.5,4.4],[13.3,-2,2.6],[14.2,-1,.8],[15.4,-1.8,-1.4]]);her(q.x,q.z,q.y,1.7);nm.rotation.z=Math.sin(G.ct*4)*.09;nm.ra.rotation.set(-1.8,-.39,.66);nm.ra.hawak('patag');nm.ra.f.rotation.x=-1.41;wLook(-3.3,1.6,5.6,-1.35,1.35,-1.4,.92)}
  else{nm.visible=false;wEye(...H.eye)}wSay(15.4,'Ikaw',TAPOS,2.8);if(G.ct>18.4)tapos()},
 /* Valentine: it is midnight and she spent it running after you. And your date? */
 ()=>{const H=HANAP[3];if(G.ct<3.6)return hanap(H);
  wOnce('e',3.6,()=>{banner(N.end,2,'#ffd84d');S.harana(0)});wSay(4.4,'Aling Maria','Araw ng Puso, tapos ikaw ang hinahabol ko buong gabi?!',3.2);wOnce('c',7.4,()=>{setFace('calm');S.harana(1)});wSay(7.9,'Aling Maria','Hay… makauwi na nga!',2.4);
  if(G.ct<10.4){const a=G.ct<7.5;her(3.4,-11.4,PI*.5+.5,0,{snap:G.ct<3.7});if(a){pamewang();nm.hd.rotation.set(-.04,Math.sin(G.ct*3)*.14,Math.sin(G.ct*19)*.02)}else{arms([.06,0,-.08],[.06,0,.08],-.18,-.18);nm.it.visible=false;nm.bd.rotation.x=.1;nm.hd.rotation.set(.34,Math.sin(G.ct*1.4)*.1,0)}const k=wGo(3.6,10);wLook(lerp(5.7,5.4,k),lerp(1.2,1.4,k),lerp(-12.6,-12.2,k),3.4,1.35,-11.4,lerp(.88,.76,k))}
  else if(G.ct<13.2){const q=wOn([[10.4,2.6,-11.6],[13.4,-2.6,-12.4]]);her(q.x,q.z,q.y,1.5);nm.hd.rotation.x=.34;wLook(5.4,1.5,-9.4,-4.5,2.6,-13.5,.95)}
  else{nm.visible=false;wEye(...H.eye)}wSay(13.4,'Ikaw',TAPOS,2.4);wSay(16,'Ikaw','Teka… nasaan na ang ka-date ko?!',2.2);if(G.ct>18.4)tapos()}];
/* ---- Aling Nenang: gray bun, green duster, gold earrings and a big abaniko */
const mkNe=()=>{const g=kapit.nenang(),add=(p,G_,m,x,y,z)=>{const o=new T.Mesh(G_,m);o.position.set(x,y,z);p.add(o);return o};
  const f=g.fan=new T.Group(),L=[];f.position.set(.01,-.045,.1);f.rotation.z=PI/2;g.B['ra:hawak'].add(f);for(let i=0;i<9;i++){const r=new T.Group();f.add(r);add(r,new T.CircleGeometry(.42,5,PI/2-.19,.38),new T.MeshLambertMaterial({color:i%2?0xffe08a:0xd62839,side:T.DoubleSide}),0,0,i*.002);add(r,new T.BoxGeometry(.012,.42,.012),LM({color:0x7a4a22}),0,.21,.008);L.push(r)}g.open=v=>L.forEach((r,i)=>r.rotation.z=(i-4)*.3*v);
  g.scale.setScalar(1.12);g.visible=false;return g},
 nen=(x,z,y,v,o={})=>{const g=NE,run=v>3,q=(o.ra??0),u=clamp(-q/1.1,0,1),w=clamp((-q-1.1)/1.3,0,1.2),sw=Math.sin(T0*6.5);g.visible=true;ny=o.snap?y:wTurn(ny,y,Math.min(1,wdt*11));g.position.set(x,0,z);g.rotation.set(0,ny,0);kilos(g,wdt,v,{max:run?1.25:.8,ra:o.ra==null?undefined:false});if(o.ra!=null||v<=.1)kapit.braso(g,'ra',{x:lerp(lerp(.02,-.5,u),-1.45,w),z:lerp(lerp(g.z0,.12,u),.62,w),f:-g.z0*.5*(1-u),e:lerp(lerp(-.2,-1.3,u),-.55,w),t:u*(1-w)*sw*.28,h:u*(1-w)*sw*.2},1-Math.exp(-wdt*16));g.open(o.fan??1);kapit.buhay(g,T0,wdt,{at:run||!nm.visible?null:[nm.position.x,1.35,nm.position.z],mood:run||N.red?'galit':'calm',talk:may('Aling Nenang'),nod:o.hx||0})};
/* ---- her budots. b is the beat, s swings every beat, h goes up in the middle of it */
const DS={},GALAW={
 inis:(b,s,h)=>({y:-.02-h*.03,rz:s*.09,hx:.06,hz:s*-.1,hy:.16,lx:.74,ly:.15,lz:-.71,lf:-1.82,rx:.74,ry:-.15,rrz:.71,rf:-1.82,l1:-Math.max(0,s)*.8,l2:-Math.max(0,-s)*.8,k1:Math.max(0,s)*.9,k2:Math.max(0,-s)*.9,z1:0,z2:0}),
 tuhod:(b,s,h)=>{const w=Math.cos(b*PI*2);return{y:-.17+h*.05,px:s*.09,rz:s*.1,hx:-.05,hz:-s*.16,hy:s*.25,lx:-1.05+s*.55,ly:0,lz:-.3,lf:-1.15+s*.3,rx:-1.05-s*.55,ry:0,rrz:.3,rf:-1.15-s*.3,l1:-.72,l2:-.72,k1:1.22,k2:1.22,z1:-.34+w*.3,z2:.34-w*.3}},
 kaway:(b,s,h)=>({y:-.05-h*.05,px:-s*.13,rz:-s*.13,hx:-.12,hz:s*.2,hy:0,lx:-2.75,ly:0,lz:s*.4-.35,lf:-.25,rx:-2.75,ry:0,rrz:s*.4+.35,rf:-.25,l1:-.3,l2:-.3,k1:.55,k2:.55,z1:-.12+s*.1,z2:.12+s*.1}),
 turo:(b,s,h)=>{const r=(b/2|0)%2,u=-2.75+h*.35;return{y:-.06-h*.07,px:(r?1:-1)*.07,rz:(r?-1:1)*.1,hx:-.1,hz:(r?-1:1)*.15,hy:(r?1:-1)*.4,lx:r?.74:u,ly:r?.15:0,lz:r?-.71:-.5,lf:r?-1.82:-.05,rx:r?u:.74,ry:r?0:-.15,rrz:r?.5:.71,rf:r?-.05:-1.82,l1:-.35,l2:-.35,k1:.6,k2:.6,z1:-.2,z2:.2}},
 ikot:(b,s,h)=>({y:-.08-h*.05,rz:s*.07,hx:-.05,hz:-s*.1,hy:0,lx:-1.2,ly:0,lz:.25,lf:-1.35+Math.sin(b*PI*2)*.5,rx:-1.2,ry:0,rrz:-.25,rf:-1.35-Math.sin(b*PI*2)*.5,l1:s*.4,l2:-s*.4,k1:Math.max(0,-s)*.7,k2:Math.max(0,s)*.7,z1:-.1,z2:.1}),
 todo:(b,s,h)=>({y:h*.16-.05,rz:s*.06,hx:-.28,hz:s*.1,hy:0,lx:-2.6+s*.2,ly:0,lz:-.55,lf:-.5+s*.4,rx:-2.6-s*.2,ry:0,rrz:.55,rf:-.5-s*.4,l1:-.25*(1-h),l2:-.25*(1-h),k1:.5*(1-h)+.2,k2:.5*(1-h)+.2,z1:-.24*h-.08,z2:.24*h+.08})},
 sayaw=(k,b)=>{const s=Math.sin(b*PI),z=GALAW[k](b,s,Math.abs(s)),K=1-Math.exp(-wdt*17);z.px=z.px||0;for(const q in z)DS[q]=DS[q]==null?z[q]:DS[q]+(z[q]-DS[q])*K;const j=DS,m=nm;m.position.set(A.x+Math.cos(wy)*j.px,j.y,A.z-Math.sin(wy)*j.px);m.bd.rotation.set(.04,0,j.rz);m.bd.position.set(0,0,0);m.sk.rotation.set(0,0,-j.rz*1.6);m.sk.scale.set(1.1+Math.abs(j.z1)*.25,1,1.1+Math.max(0,-j.l1)*.35);m.hd.rotation.set(j.hx,j.hy,j.hz);arms([j.lx,j.ly,j.lz],[j.rx,j.ry,j.rrz],j.lf,j.rf);m.ll.rotation.set(j.l1,0,j.z1);m.rl.rotation.set(j.l2,0,j.z2);m.ll.f.rotation.x=j.k1;m.rl.f.rotation.x=j.k2;m.it.visible=m.li.visible=false};
/* the dancers make a circle around her, with a way in from the gate and an open side for you */
const BC0=[0,.4],spin_=m=>{m.o_=m.o_||[m.sx,m.sz,m.fy]},bilog=gap=>{const L=CC.GR.slice(0,12).flatMap(q=>q.m);for(const[r,n]of[[4.1,22],[5.1,24],[6,26]])for(let i=0;i<n;i++){let u=.575+(PI-.575-gap)*2*(i+.5)/n;if(u>PI-gap)u+=gap*2;const x=BC0[0]-Math.sin(u)*r,z=BC0[1]-Math.cos(u)*r;if(r==6&&x>2.5||!L.length)continue;let b=0,e=1e9;L.forEach((m,j)=>{const d=hyp(m.x-x,m.z-z);if(d<e){e=d;b=j}});const m=L.splice(b,1)[0];spin_(m);m.sx=x;m.sz=z;m.fy=Math.atan2(BC0[0]-x,BC0[1]-z)}WK.ring=1},
 harap=(x,z)=>{for(const q of CC.GR)for(const m of q.m){spin_(m);m.fy=Math.atan2(x-m.x,z-m.z)}};
/* "tut tut tut tut": our own budots beat, for when snd/budots.mp3 could not be downloaded */
const TUT=[[81,0,0,81,0,0,84,0,83,0,81,0,79,79,81,0],[81,0,0,81,0,0,84,0,86,0,84,0,83,81,79,0],[76,0,0,76,0,0,79,0,78,0,76,0,74,74,76,0],[88,88,0,88,88,0,86,0,84,0,83,0,81,0,81,81]];
function budots(p,i,t){const bar=p>>4,k=bar%4,fill=bar%8==7&&i>7,r=[45,45,40,43][k],n=TUT[k][i];if(i%4==0&&!fill)tone(165,t,.24,1,'sine',42,gPa);if(i%8==4||fill&&i%2==0){hiss(t,.14,.55,1700,.7,'bandpass',gPa);hiss(t+.012,.1,.3,2600,.8,'bandpass',gPa)}hiss(t,i%4==2?.09:.025,i%4==2?.34:.1,8200,1,'highpass',gPa);if(i%4==2)tone(mf(r),t,.19,.42,'sawtooth',mf(r)*.98,gPa);if(i%4==3)tone(mf(r+12),t,.08,.2,'square',null,gPa);
  if([3,6,10,13,14].includes(i))tone(i%2?1250:940,t,.045,.2,'triangle',700,gPa);if(n){const f=mf(n);tone(f*1.28,t,.09,.2,'square',f,gPa);tone(f*.5,t,.08,.1,'sawtooth',f*.5,gPa)}if(k==3&&i==8)tone(420,t,.85,.11,'sawtooth',2400,gPa);if(k==2&&i%8==6)tone(2300,t,.16,.12,'square',900,gPa)}
const scratch=()=>{const t=now();for(let i=0;i<5;i++)tone(900-i*140,t+i*.045,.07,.4,'sawtooth',180);hiss(t,.28,.5,2600,.8)},pamaypay=()=>{const t=now();for(let i=0;i<5;i++)hiss(t+i*.014,.03,.5,3000+i*500,1.4);hiss(t+.08,.08,.8,1800,.8)},huy=(v=1)=>{const t=now();for(const f of[330,392,440,523,587])tone(f*(.98+R()*.04),t+R()*.03,.24,.05*v,'sawtooth',f*1.35);hiss(t,.22,.16*v,1400,.8)};
/* the way they run: around the circle, past you, behind the dancers and out of the gate */
const TAKB=(()=>{const L=[[0,.4]];for(let i=0;i<=16;i++){const a=.5+i/16*PI*2.45;L.push([Math.sin(a)*2.5,.4+Math.cos(a)*2.5])}L.push([1.4,-4.6],[2.6,-6],[4.6,-6.3],[6.6,-5.2],[7.3,-2],[7.3,3],[6.6,7],[3.2,9.6],[.8,12.4],[0,16],[0,20],[0,27],[0,40]);let t=52.8;return L.map((p,i)=>{if(i)t+=hyp(p[0]-L[i-1][0],p[1]-L[i-1][1])/5.4;return[t,...p]})})(),rAt=(x,z)=>TAKB.find(q=>q[1]==x&&q[2]==z)[0],R1=rAt(1.4,-4.6)-.75,R2=rAt(6.6,-5.2)+.25,R3=rAt(.8,12.4)+.15;
const DROP=16,HINTO=40,HABOL=52.8;
function sayawan(){const T=G.ct,eye=(z,f,a=1)=>wEye(2.2,.51,-7.5,0,a,z,f);setChaseMix(T>HABOL&&T<64.4?1:0);
  /* 1. one last look for you */
  wSay(1.3,'Aling Maria','MARS! Nasaan ka na?!',2.4);wSay(4.7,'Ikaw','Hay, salamat… hindi ako nakita ni Aling Maria!',2.8);wOnce('r',5.6,()=>bilog(.2));
  if(T<7.6){const q=wOn([[0,6.6,-6.5],[1.5,2.7,-6.4],[2,2.05,-5.6],[3.5,2.05,-5.6],[7.4,2.05,3]]),st=wIn(2,3.5);her(q.x,q.z,st?PI+Math.sin((T-1.9)*3.6)*.55:q.y,st?0:2.2,{snap:T<.1});if(T<4.2&&(WK.hb=(WK.hb||0)-wdt)<0){WK.hb=.66;S.heart(.8)}wEye(2.35,.5,-7.5,2.15,lerp(.95,.85,wEz(K0(3.4,4.6))),0,.86)}
  /* 2. tired and still angry: fine, then she will dance */
  wSay(7.9,'Aling Maria','Hay naku… bahala ka na nga, Mars!',2.5);wSay(10.5,'Aling Maria','Sayang ang ayos ko. SASAYAW NA LANG AKO!',2.6);
  if(wIn(7.6,13)){const t=T<10.2;her(1.2,-2.2,PI+.12,0,{tired:t,snap:T<7.8});if(!t){pamewang();nm.hd.rotation.set(-.04,Math.sin(T*3)*.12,T>11.6?Math.sin(T*18)*.05:0)}const k=wGo(7.6,12.8);wLook(lerp(.2,.85,k),lerp(1.05,1.42,k),lerp(-5.6,-4.35,k),1.2,lerp(1.1,1.32,k),-2.2,lerp(.8,.68,k))}
  /* 3. she stomps to the middle, and the DJ understands */
  if(wIn(13,DROP)){const q=wOn([[13,1.2,-2.2],[14.3,.2,.2],[14.4,0,.4]]),w=T<14.3;her(w?q.x:0,w?q.z:.4,w?q.y:PI,w?2.6:0,{noit:1});if(T<14.6)wLook(3.4,2.5,-6.9,.4,.9,0,.95);else{const k=wGo(14.6,16);wLook(lerp(-1.5,-1.1,k),2.35,lerp(-7.4,-8,k),0,2.25,-10.4,.62)}}
  wOnce('dj',14.7,()=>{CC.loud=false;const t=now();tone(180,t,1.25,.22,'sawtooth',1500);for(let i=0;i<14;i++)hiss(t+.35+i*.062,.05,.12+i*.03,1700,.8);say('DJ','Mga kabarangay… BUDOTS NA!',1.6)});
  wOnce('drop',DROP,()=>{CC.bud=true;CC.bt=0;CC.loud=true;CC.spot(1,...BC0);huy(1.4);for(const q in DS)delete DS[q]});
  /* 4. the dance: at first she is still annoyed, then she forgets everything */
  if(wIn(DROP,HINTO+2.3)){const on=T<HINTO,b=on?CC.bt:(WK.b0=WK.b0??CC.bt)+(T-HINTO)*2.1,k=T>HINTO+1.7||b<8?'inis':b<21?'tuhod':b<28?'turo':b<36?'kaway':b<44?'ikot':b<52?'todo':'tuhod',n=b|0;her(...BC0,PI+(k=='ikot'?(b-36)*PI/2:0),0,{noit:1,snap:k=='ikot'});sayaw(k,b);
    if(n!=WK.nb){WK.nb=n;if(!on)S.step(.55,0,1);else{if(n%4==3&&n>12)huy(.7);if(n%2&&n>16){hiss(now(),.05,.22,1500,.9);hiss(now()+.01,.05,.18,2200,.9)}}}
    if(T<19.6)wLook(lerp(1.5,.4,wGo(16,19.6)),.8,lerp(-3.5,-2.6,wGo(16,19.6)),0,1.05,.4,.88);else if(T<22)wLook(-.55,.32,-1.75,0,.42,.4,.72);else if(T<25.4)wLook(lerp(-1.4,-.6,wGo(22,25.4)),1.35,-2.35,0,1.22,.4,.78);else if(T<28.2)eye(.4,.62);
    else if(T<32){const a=lerp(-.5,-2.5,calm?.3:wEz(K0(28.2,32)));wLook(Math.sin(a)*-3,1.5,.4-Math.cos(a)*3,0,1.15,.4,.86)}else if(T<34.4){const q=wGo(32,34.4);wLook(lerp(1.4,.3,q),lerp(5.6,6.7,q),lerp(-4.4,-3.5,q),0,.4,.4,.95)}else if(T<36.6)wLook(0,1.2,lerp(-2.7,-2.05,wGo(34.4,36.6)),0,1.28,.4,.74);else if(!on)wLook(-.75,1.3,-2.5,lerp(.1,.35,K0(HINTO,HINTO+2.3)),1.2,2.4,.72)}
  wOnce('sm',22.4,()=>{setFace('calm');smile(true)});wSay(25.6,'Ikaw','Marunong pala siyang mag-budots?!',2.5);if((wIn(34.4,36.6)||wIn(HINTO,42.3)))putFace('calmB');
  /* 5. somebody comes in through the gate */
  if(wIn(36.6,HINTO)){const v=T<39.2?1.2:0;nen(0,lerp(17.4,14.4,K0(36.6,39.2)),PI,v,{snap:1,fan:+(T>=39.5),ra:T<39.3?null:lerp(0,-2.2,wEz(K0(39.3,39.6))),fx:T<39.3?PI:PI-.2,hx:.12});const n=Math.floor(T0*7.2/PI);if(v&&n!=WK.ns){WK.ns=n;S.step(.9,0,1)}const k=wGo(38.4,39.4);wLook(lerp(.5,.35,k),lerp(.25,.95,k),lerp(12.9,12,k),lerp(0,-.12,k),lerp(.28,1.5,k),14.6,lerp(.62,.8,k))}
  wOnce('gap',38,()=>bilog(.42));wOnce('fan',39.4,pamaypay);wOnce('hinto',HINTO,()=>{scratch();clip('kuliglig',.8,null,1,.5);CC.loud=CC.bud=false;harap(0,9)});
  /* 6. the music stops. She is the last one to notice */
  const g1=wIn(43.2,45.4),g2=wIn(47.8,50.2);
  if(wIn(HINTO,HABOL))nen(0,lerp(9.4,4.3,wEz(K0(HINTO,42.4))),PI,T<42.4?1.9:0,{snap:T<HINTO+.1,ra:g1||g2?-2.35+Math.sin(T*13)*.25:-1.1,la:0,fx:g1||g2?PI:PI+.5,hx:.05,rz:g1||g2?.3:-.2});
  wOnce('ay',42.3,()=>{smile(false);setFace('mad');nm.ll.rotation.z=nm.rl.rotation.z=0});
  if(wIn(42.3,HABOL)){const up=T>45.6,bk=T>50.6&&T<52.4;her(0,lerp(.4,-.5,wEz(K0(50.6,52.4))),up?.02:PI,bk?1:0,{noit:1});gulat();if(up){const q=-1.2+Math.sin(T*24)*.05;arms([-1.15,0,-.2],[-1.15,0,.2],q,q);nm.hd.rotation.set(-.05,T>50.2?Math.sin(T*9)*.12:0,0)}else arms([.05,0,-.1],[.05,0,.1],-.15,-.15)}
  wOnce('galit',43.2,()=>{NE.face('mad');N.red=1;S.scare();buzz(120);CC.spot(0)});wSay(43.2,'Aling Nenang','MARS! ANO NA?!',2.2);wSay(45.5,'Aling Maria','Ay! Aling Nenang… nandito ka pala!',2.2);wSay(47.8,'Aling Nenang','YUNG UTANG MO SA AKIN!',2.4);wSay(50.3,'Aling Maria','Bukas na, Mars, promise!',2.4);
  if(wIn(42.3,43.2))wLook(-.75,1.3,-2.5,.35,1.2,2.4,.72);else if(g1)wLook(.25,1.25,lerp(2.35,2.75,wGo(43.2,45.4)),0,1.58,4.3,.7);else if(wIn(45.4,47.8))wLook(-.35,1.45,lerp(2.75,2.5,wGo(45.4,47.8)),0,1.38,.4,.62);else if(g2)wLook(-.4,1.3,2.35,.1,1.6,4.3,.7);else if(wIn(50.2,HABOL))wLook(.9,1.5,3,0,1.25,0,.72);
  /* 7. the same chase as yours, only now it is her */
  wOnce('habol',HABOL,()=>S.spot());wSay(53.2,'Aling Nenang','HOY! Sabi mo bukas! BUKAS NA NGAYON!',3.2);wSay(58.7,'Ikaw','Hala… pati pala siya!',2.3);wSay(61.2,'Aling Maria','Bukas na! PROMISE, BUKAS NA!',2.8);
  if(T>=HABOL&&T<66){takbo(T);if(T<R1||calm&&T<R3)wLook(lerp(-1.4,1.6,wGo(HABOL,R1)),lerp(3.3,2.7,wGo(HABOL,R1)),-5.4,SW<SH?(A.x+NE.position.x)/2:0,.75,.5,SW<SH?1.05:.92);else if(T<R2)eye(-4.6,.92,.95),cam.lookAt(lerp(1.4,4.2,wEz(K0(R1,R2))),.95,-4.6);else if(T<R3){const c=wOn(TAKB,T+.62),d=wOn(TAKB,T+.2);wLook(c.x-.55,1.35,c.z+.5,d.x+(A.x-d.x)*1.2,1.2,A.z,SW<SH?1.02:.86)}else wLook(SW<SH?1.7:3.9,2.3,SW<SH?9.4:10.6,SW<SH?.4:-.1,.9,lerp(16,23,clamp((T-R3)/(66-R3),0,1)),.82)}
  if(T>63.8)blk(1);wOnce('wk',64.5,()=>{$('wt').hidden=false;$('sub').textContent='';S.cash()});if(T>67.4)tapos()}
/* both of them running: also behind the last score screen */
function takbo(T){const a=wOn(TAKB,T),d=T-HABOL,b=d<.52?{x:0,z:lerp(4.3,1.5,d/.52),y:PI}:wOn(TAKB,T-.52);if(wIn(rAt(4.6,-6.3)-9,99)&&(WK.hp=(WK.hp||0)-wdt)<0||!WK.hp){WK.hp=.5;harap(a.x,a.z)}her(a.x,a.z,a.y,5.4,{noit:1});gulat();arms([-2.3+Math.sin(T*19)*.3,0,-.4],[-2.3-Math.sin(T*19)*.3,0,.4],-.5,-.5);nen(b.x,b.z,b.y,5.4,{ra:-2.5+Math.sin(T*15)*.35,rz:.15});NE.face(Math.sin(T*21)>-.2?'mad':'shut')}
function wakas(){const hid=!!hidden;G.done=G.won=true;stopInput();if(G.pin)uiHide();if(hidden)leave(hidden.ox,hidden.oz);setChaseMix(0);N.red=0;if(N.rain)rainOn(0);env();G.bo=G.dk=0;G.dz=null;BO.g.visible=npcs[4].g.visible=false;for(const i of items)sc.remove(i.m);setItems([]);for(const m of marks)m.visible=false;$('dir').style.opacity=0;A.stun=0;A.sk='';A.wait=0;nm.scale.setScalar(1.08);redE.visible=false;setFace('mad');setLamp(false);torch.intensity=0;vm.visible=hand.visible=guhit.m.visible=false;P.back=P.shake=0;$('hud').className='cine wk';$('banner').style.opacity=0;$('sub').textContent='';WK={};setMode('wakas');G.ct=0;G.sub=G.ban=0;S.door();
  $('wk').hidden=$('lakt').hidden=false;$('pv').hidden=true;const p=cr==4?['#4d1468','#7a1fa0']:HANAP[cr].p;$('pv').style.setProperty('--p',p[0]);$('pv').style.setProperty('--q',p[1]);if(cr==4){CC.light(true);CC.spot(0);CC.loud=true;P.x=2.6;P.z=-6;NE=NE||mkNe();NE.face('calm')}else if(!hid)say('Ikaw','Dito muna ako!',1.2)}
function wakasTick(dt,t){G.ct+=dt;wdt=dt;$('pv').hidden=true;$('red').style.opacity=0;cr==4?sayawan():SUKO[cr]();if(mode!='wakas')return;twinkle(t);henTick(t,0);if(G.sub>0&&(G.sub-=dt)<=0)$('sub').textContent='';if(G.ban>0&&(G.ban-=dt)<=0)$('banner').style.opacity=0}
/* clears what only the scene uses */
function wakasOff(){$('wk').hidden=$('lakt').hidden=$('wt').hidden=true;blk(0);smile(false);nm.ll.rotation.z=nm.rl.rotation.z=0;if(NE)NE.visible=false;setChaseMix(0);if(CC){CC.bud=false;CC.spot(0)}}
function tapos(){if(mode!='wakas')return;wakasOff();N.red=0;env();finish('win')}

// other files change these with a function, because an import can only be read
function setWdt(v) { return wdt = v }
function setNE(v) { return NE = v }

export {
  arms, bilog, budots, gulat, HABOL, her, HINTO, mkNe, NE, nen, setNE, setWdt, tapos, wakas, wakasOff, wakasTick, WK,
  wLook, wTurn,
};
