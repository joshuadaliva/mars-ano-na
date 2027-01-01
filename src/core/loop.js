// Runs once for every picture on the screen.
import {
  $, A, abed, AC, angerTick, angerUI, animNena, at_, bab, bagUp, banner, BO, boy, bribe, burst, buzz, BX, BZ, calm,
  cam, candle, CC, chaseMix, clamp, clip, court, COV, coverFx, CWARM, desk, doors, draw, endShot, face, face2, feast,
  findTarget, finish, fireTick, flash, flashC, fovB, G, gate, go, goal, guhit, hand, handTick, hangTick, frozen, hemi,
  hens, henTick, hidden, hideInside, hk, holdUp, houses, HR, hyp, IC, inH, inp, items, iwUI, jog, kamayTawag,
  kapitbahay, knockDone, lerp, LV, marites, marks, mini, mmss, mode, moon, MT, music, N, nd, nenaTick, nm, noise, now,
  npcs, P, palusot, ph_, phases, PI, pickMesh, pk, playerTick, power, PR, pr, putFace, PY, R, rainTick, redE, ren,
  RIDE, riding, S, say, sc, sceneTick, score, sees, setChaseMix, setFlash, setItems, setPrTo, setTarget, SH, short,
  shown, singTick, size, slow, snack, solids, spawn, spot, stay, storyTick, SV, SW, tabing, target, TAWAG, tone,
  tootTick, torch, tulin, twinkle, unaMuna, vLoad, vm, wakas, wakasTick, wallNear, warmUp,
} from '../all.js';

/* ---------- loop ---------- */
let last=performance.now(),T0=0,beat=0,mt=0,mm_=0;
let avg=17,fr=-60,top_=PR;const PMIN=Math.min(PR,ph_?1.1:1.25),setPr=v=>{setPrTo(v);ren.setPixelRatio(pr);size();fr=0};
let drawn=0;   // the loading screen leaves once the first pictures are on screen
function frame(n){requestAnimationFrame(frame);if(ph_&&n-last<13.2)return;const raw=(n-last)/1000;last=n;const dt=clamp(raw,0,.15),k=Math.ceil(dt/.034)||1;for(let i=0;i<k;i++)tick(dt/k);
  if(raw<.3&&mode=='play'){avg=lerp(avg,Math.min(raw*1000,80),.05);fr++;if(fr>40&&avg>23&&pr>PMIN){top_=pr-.1;setPr(Math.max(PMIN,pr-(avg>32?.3:.15)));avg=19}else if(fr>240&&avg<17.6&&pr<top_-.05)setPr(Math.min(top_,pr+.15));}
  draw();if(drawn<2&&++drawn==2){bootReady();setTimeout(warmUp,1800);const c=navigator.connection;if(!(c&&c.saveData))setTimeout(()=>{vLoad();unaMuna()},250)}
}
function tick(dt){if(gate||frozen)return;if(mode!='play')hideInside(false);dt=slow(dt);iwUI();T0+=dt;const t=T0;music();fireTick(dt);sceneTick(dt,t);bab.visible=!!(G.bb&&court()&&mode=='play');if(mode!='play'&&mode!='title'&&mode!='talk')rainTick(t);hemi.intensity+=face.intensity*.38;if(G.bo>0)hemi.intensity*=.45;if(G&&G.dk>.01&&mode=='play')hemi.intensity*=1-.5*G.dk;else if(G.pow>0)hemi.intensity+=.32;redE.visible=G.sagad&&!G.won||mode=='play'&&(G.bo>0||G.al>2);if(feast.visible)hemi.intensity=.7+flash*.2
  if(mode=='story')return storyTick(dt,t);if(mode=='wakas')return wakasTick(dt,t);
  if(mode=='cut'){G.ct+=dt;const k=clamp(G.ct/1.7,0,1),J=at_.cut||[1.6,9.6,-3.6,13,1.9,8.2,-.12,.1,.2,10.6,-4.2,13.2,1.45];A.x=lerp(J[0],J[2],k);A.z=lerp(J[1],J[3],k);A.yaw=k<1?Math.atan2(J[2]-J[0],J[3]-J[1]):J[13]??-PI/2;A.wait=0;animNena(t,k<1?hyp(J[2]-J[0],J[3]-J[1])/1.7:0);if(k>=1)kamayTawag(G.ct-1.7,t);cam.position.set(J[4]+G.ct*J[6],1.75,J[5]+G.ct*J[7]);cam.lookAt(lerp(J[8],J[10],k),J[12],lerp(J[9],J[11],k));if(!G.kn&&k>=1){G.kn=1;S.tawag(.8,-.3);$('hud').className='cine';$('hud').hidden=false;banner(TAWAG[pk()][0],1.3);$('banner').style.top='8%'}if(G.ban>0&&(G.ban-=dt)<=0)$('banner').style.opacity=0;if(G.ct>(G.cl||2.9))go();return}
  if(mode=='title'){power(true);twinkle(t);const wd=SW>SH;cam.position.set((wd?-2.3:1.1)+Math.sin(t*.25)*.3,1.35,wd?-8.3:-7.9);cam.rotation.set(wd?.05:-.17,(wd?-.02:.1)+Math.sin(t*.2)*.05,0);vm.visible=hand.visible=guhit.m.visible=false;A.x=-.2;A.z=-12.6;A.yaw=(wd?-.35:.18)+Math.sin(t*.5)*.2;if(at_.ttl){const q=at_.ttl[wd?'w':'h'];cam.position.set(q[0]+Math.sin(t*.25)*.3,q[1],q[2]);cam.lookAt(q[3]+Math.sin(t*.2)*.3,q[4],q[5]);A.x=q[6];A.z=q[7];A.yaw=q[8]+Math.sin(t*.5)*.2}A.st='roam';nm.ll.rotation.x=nm.rl.rotation.x=0;animNena(t,0);candle.position.set(1.4,1.7,-17);if((beat-=dt)<0){if(N.cover=='putukan')burst(1);else if(N.rain){setFlash(calm?.3:1);flashC.set(0xdfe9ff);if(AC)S.boom(.4,0)}beat=N.rain?4+R()*3:.7+R()*1.1}rainTick(t);return}
  if(mode=='play'){
    G.t+=dt;G.fire-=dt;if(G.fireOn>0){G.fireOn-=dt;if((G.fn-=dt)<0){coverFx()}}else if(G.fire<0){G.fireOn=N.cover=='videoke'?7.5:6.5;G.fn=0;G.fire=24+R()*8;G.fireOn=N.cover=='harana'?12:G.fireOn;if(N.cover=='harana')G.fire=26+R()*5;if(!G.ban||G.ban<=0)banner(COV[N.cover],1.8,'#ffd84d')}
    G.reveal-=dt;if(G.knock&&(G.knock.t-=dt)<0){const h=G.knock.h;G.knock=null;knockDone(h)}
    if(G.pow>0){G.pow-=dt;if(G.pow<=0){power(false);S.door();banner('Brownout ulit',1.2,'#8fe3ff')}else if(G.pow<1.2)power(R()<.6)}else if(G.pw.length&&G.t>G.pw[0]){G.pw.shift();G.pow=8;power(true);tone(120,now(),.9,.25,'sawtooth',240);banner('NAGKA-KURYENTE! Kita ka niya',2,'#fff2a8')}
    for(const q of G.re)if((q.t-=dt)<0){const c=spot(9,60);if(c){spawn(q.k,c[0],c[1],.55,20);q.x=1}else q.t=4}G.re=G.re.filter(q=>!q.x);
    if(!G.intro&&!G.sagad){if(G.ampI){if((G.ampT-=dt)<0){sc.remove(G.ampI.m);setItems(items.filter(i=>i!=G.ampI));G.ampI=null;G.amp=14+R()*8;say('','Nawala ang ampao…',1.6)}}else if((G.amp-=dt)<0){const c=spot(12,30);if(c){G.ampI=spawn('ampao',c[0],c[1],.9);G.ampT=16;S.coin();banner('AMPAO! 16 segundo lang!',1.6,'#ff8fa3')}else G.amp=3}}
    if(!G.rec&&SV.best[pk()]>20&&SV.best[pk()]<180&&G.t>SV.best[pk()]){G.rec=true;S.tada();banner('BAGONG RECORD!',1.8,'#57e0b0')}
    phases();angerTick(dt);stay(dt);if(mode!='play')return;
    if(G.tip>0&&(G.tip-=dt)<=0&&A.st=='chase')say('',desk?'Left click: gamitin ang item. Q: magpalit!':'Gamitin ang item, o pindutin ang ikot na arrow para magpalit!',3);
    playerTick(dt);nenaTick(dt);if(mode=='play'){tootTick(dt);marites(dt);boy(dt);rainTick(t)}
    if(mode=='play'){for(const d of doors){const op=(hyp(d.x-A.x,d.z-A.z)<1.5)||(BO.g.visible&&hyp(d.x-BO.x,d.z-BO.z)<1.3)||((!d.h.locked||Math.abs(P.x-d.h.cx)<4.6&&Math.abs(P.z-d.h.cz)<4.1)&&!hidden&&hyp(d.x-P.x,d.z-P.z)<1.55);const was=d.S.open;d.o=clamp(d.o+(op?dt*5:-dt*2.6),0,1);d.S.open=d.o>.35;if(was!=d.S.open&&d.S.open&&hyp(d.x-P.x,d.z-P.z)<12)S.pinto();d.g.rotation.y=d.dir*d.o*1.75}
      const b=G.shot;if(b){b.vy-=13*dt;const x=b.x+b.vx*dt,z=b.z+b.vz*dt;for(const s of solids)if(!s.open&&(s.see||b.y<1)&&x>s.x0&&x<s.x1&&z>s.z0&&z<s.z1){b.vx*=-.15;b.vz*=-.15;break}b.x=clamp(b.x+b.vx*dt,.4-BX,BX-.4);b.z=clamp(b.z+b.vz*dt,.4-BZ,BZ-.4);b.y+=b.vy*dt;b.m.position.set(b.x,b.y,b.z);b.m.rotation.set(t*14,t*9,0);const cd=b.k=='candy',end=()=>{G.shot=null;b.m.visible=false},near=(o,q)=>b.y<2.1&&hyp(b.x-o.x,b.z-o.z)<q;
        if(cd&&N.boy&&BO.off<=0&&near(BO,1.1)){end();bribe()}
        else if(cd&&A.stun<=0&&near(A,.8)){end();snack()}
        else if(b.y<.09){S.lay(cd?'kendi':'tama');if(cd){end();const m=pickMesh('kendi');m.position.set(b.x,.14,b.z);G.baits.push({x:b.x,z:b.z,m});if(noise(b.x,b.z,9,court()))say('','Napansin niya ang kendi!',2)}else{G.shot=null;b.m.position.y=.1;b.m.rotation.set(-.35,R()*6,0);G.toot={x:b.x,z:b.z,t:5.2,n:0,ok:false}}}}
      if(G.t>=LV.n&&mode=='play')wakas()}
    setChaseMix(A.st=='chase'&&!G.full&&!G.done?1:0);const d=nd();if((beat-=dt)<0&&d<13){S.heart(clamp(.75-d/17,.05,.7));beat=clamp(d/11,.36,1.1)}
    if((mm_-=dt)<0){mm_=.04;mini(t)}if((mt-=dt)<0){mt=.1;for(const q of npcs)q.g.visible=!q.off&&shown(q);for(const h of hens)h.m.visible=shown(h);setTarget(findTarget());const a=$('act');a.disabled=!target;const key=target?target.label:'';if(a.dataset.k!==key){a.dataset.k=key;a.innerHTML=target?IC[target.t=='hide'?target.o.t=='bed'?'bed':target.o.t=='sayaw'?'sayaw':target.o.t=='ride'?'ride':target.o.t=='puno'?'puno':target.o.t=='crowd'?'crowd':'cab':target.t]+'<span></span>':'';if(target)a.lastChild.textContent=short(target)}
      let mi=0;const mk=(x,y,z,tx)=>{const e=hyp(x-P.x,z-P.z),m=marks[mi];if(!m||e<2.4)return;mi++;m.visible=true;m.material.map=tx;m.position.set(x,y,z);m.material.opacity=e>18?.45:.9};if(!hidden&&!G.intro){if(G.full)mk(A.x,2.5,A.z,MT.n);else if(G.alk)for(const n of npcs)if(n.id!='marites'&&!G.got[n.id])mk(n.x,2.4,n.z,MT.q);if(G.ampI&&!hidden)mk(G.ampI.x,2.1,G.ampI.z,MT.i)}for(;mi<marks.length;mi++)marks[mi].visible=false;
      const lf=Math.max(0,LV.n-G.t);$('clock').textContent=mmss(Math.ceil(lf));$('clock').className=lf<=30?'late':'';if(lf<=10&&lf>0&&!G.intro&&Math.ceil(lf)!=G.tk){G.tk=Math.ceil(lf);clip('tik',.8,null,G.tk%2?.9:1.05)}$('stab').style.width=(hidden?G.heat:P.sta)*100+'%';$('stab').style.background=hidden?(G.heat>.7?'#ff4d3d':'#ff9d45'):P.boost>0?'#ff8fa3':P.wind>0?'#ff6b6b':'#8fe3ff';
      {const q=P.loud||0,rad=(q==2?HR.r:q==1?HR.w:0)*hk()*(sees(A.x,A.z,P.x,P.z)?1:.75);$('ear').className=(q==2?'l2':q==1?'l1':P.mv?'l0':'')+(G.fireOn>0||hidden?' off':d<rad&&A.st!='chase'?' hot':'')}
      const e=$('eye');if(hidden){const z=abed(),c=z?!!G.bc&&G.bc.ph>0:d<3.4;e.style.opacity=c||P.danger>0?1:0;$('eyet').textContent=c?z?inp.breath?'Sumasayaw…':'Sumayaw ka!':inp.breath?'Pigil…':'Pigilin ang hininga!':'';$('eyeb').style.width=P.danger*100+'%';$('breath').style.setProperty('--p',P.breath*100+'%')}else{e.style.opacity=A.see>.05&&A.st!='chase'?1:0;$('eyet').textContent='Napapansin ka…';$('eyeb').style.width=A.see*100+'%'}
      $('red').style.opacity=A.st=='chase'&&!G.full?.55+Math.sin(t*9)*.15:hidden&&d<3.4?.3:0;if(!G.intro)$('goal').textContent=goal();angerUI();{const g=$('gap'),v=A.st=='chase'&&!hidden&&!G.full&&!G.intro;g.hidden=!v;if(v)g.textContent=Math.max(1,Math.round(d))+' m'}{const v=score();if(v!=G.sv){G.sv=v;$('pts').textContent='Score '+v.toLocaleString('en-US')}}}}
  {const w=mode=='play'&&!hidden&&(A.st=='chase'||A.see>.05||(A.st=='look'&&nd()<12&&!A.su)),e=$('dir');e.style.opacity=w?(A.st=='chase'?1:.55):0;if(w){const a=Math.atan2(-(A.x-P.x),-(A.z-P.z));e.style.transform=`rotate(${-(a-P.yaw-P.back*PI)}rad)`}if(mode!='play')marks.forEach(m=>m.visible=false)}
  if(G.sub>0&&(G.sub-=dt)<=0)$('sub').textContent='';if(G.ban>0&&(G.ban-=dt)<=0)$('banner').style.opacity=0;
  if(mode=='caught'){G.ct+=dt;const c=G.ct,big=nm.scale.x/1.08-1,k=1-Math.pow(1-Math.min(1,c*3.4),3),z2=clamp((c-.8)/.5,0,1),z3=clamp((c-1.3)/1.6,0,1);if(c>.8&&!G.sl_){G.sl_=1;S.slap();buzz(60)}face2(Math.min(G.c0,(lerp(G.c0,1.16,k)+z2*.1-z3*.13)*(1+big*.75)));A.st='chase';animNena(t,0);putFace(c<.8||c>1.15&&Math.sin(c*17)>.1?'mad':'madT');const fl=1+Math.sin(t*37)*.07;hemi.intensity=lerp(.5,.17,k);moon.intensity=.1;candle.color.setHex(0xffb070);candle.position.set(A.x+Math.sin(A.yaw)*.62-Math.cos(A.yaw)*.12,1.12,A.z+Math.cos(A.yaw)*.62);candle.intensity=2.3*k*fl;$('red').style.opacity=.35+k*.5;
    cam.position.set(P.x,1.62,P.z);const q=calm?0:Math.max(0,1-c*1.1)*.06+.004;cam.rotation.set(.1+big*.62*k-(cam.aspect>1.15?0:(.2-big*.2)*k)+(R()-.5)*q,P.yaw+z2*.2+(R()-.5)*q,z3*.05+(R()-.5)*q);cam.fov=fovB-4*z3;cam.updateProjectionMatrix();holdUp(clamp((c-.74)/.3,0,1),c);if(G.ct>3){candle.color.setHex(0xff9d45);$('red').style.opacity=0;if(G.pal>0)palusot();else finish('huli')}return}
  if(mode=='end'&&G.won)return endShot(dt,t);
  if(mode=='end')return;if(mode=='sing')singTick(dt);
  {const v=tulin(dt);animNena(mode!='play'?0:t,mode!='play'?0:v)}
  for(const i of items){i.m.rotation.y=t*1.8;i.m.position.y=i.y+Math.sin(t*2.4+i.x)*.06}
  twinkle(t);henTick(t,mode=='play'?dt:0);for(const q of npcs)q.g.scale.y=1+Math.sin(t*1.9+q.hx)*.012;
  for(const q of npcs)if(q.g.visible&&!(q.id=='marites'&&mode=='play'))kapitbahay(q,dt,t);
  if(at_.bulbs){let c=null,e=99;for(const q of at_.bulbs){const l=hyp(q[0]-P.x,q[2]-P.z);if(l<e){e=l;c=q}}candle.position.set(c[0],c[1],c[2])}else{let hb=houses[0],hd=99;for(const h of houses){const e=hyp(h.cx-P.x,h.cz-P.z)+(h.lit?0:50);if(e<hd){hd=e;hb=h}}if(P.z<-13&&Math.abs(P.x)<5)candle.position.set(1.4,1.7,-17);else candle.position.set(hb.X(1.4),1.9,hb.cz-1.6)}candle.intensity=(.7+Math.sin(t*11)*.08+Math.sin(t*23)*.05)*(court()?inH()?1.3:.25+.75*CC.n:1)*(court()&&G.bo>0?.2:1);candle.color.copy(court()&&CC.mu>.1&&P.z>-12?CC.tint:CWARM);
  P.by=lerp(P.by||0,P.mv&&!hidden?-Math.cos((P.step-.25)*PI*2):0,Math.min(1,dt*22));const by=hidden?hidden.y:1.6+P.by*.04;   /* one bounce for each step: lowest just after the foot lands */cam.position.set(P.x,by,P.z);if(abed()){const q=calm?0:(inp.breath&&P.breath>0?1:.22)*(CC.mu>.5?1:.5),b=Math.sin(CC.bt*PI);cam.position.set(hidden.x+b*.1*q,by+Math.abs(b)*.1*q,hidden.z)}else if(hidden&&hidden.t!='bed'){cam.position.x=lerp(hidden.x,hidden.ox,.42);cam.position.z=lerp(hidden.z,hidden.oz,.42)}else if(hidden){cam.position.x=lerp(hidden.x,hidden.ox,.3);cam.position.z=lerp(hidden.z,hidden.oz,.3)}if(mode=='play')hideInside(true);
  if(G.rt&&riding()){const q=G.rt,e=PY.eye(q.i),a=clamp(q.t/.9,0,1),b=clamp((RIDE-q.t)/.9,0,1),o=a<1?[q.x,1.6,q.z]:[hidden.ox,1.6,hidden.oz],k=Math.min(a,b),s=k*k*(3-2*k);cam.position.set(lerp(o[0],e[0],s),lerp(o[1],e[1],s),lerp(o[2],e[2],s))}
  P.back=lerp(P.back,inp.back&&!hidden?1:0,Math.min(1,dt*14));P.shake=Math.max(0,P.shake-dt*4);const q=P.shake*.022;P.roll=lerp(P.roll,-inp.mx*.022,Math.min(1,dt*6));P.fov=lerp(P.fov,(P.run&&!hidden?P.boost>0?19:13:0)+(chaseMix?3:0),Math.min(1,dt*5));
  cam.rotation.set(P.pitch*(1-P.back)+(R()-.5)*q,P.yaw+P.back*PI,P.roll+(R()-.5)*q);cam.fov=fovB+(calm?0:P.fov);cam.updateProjectionMatrix();torch.visible=!hidden;
  if(P.bag&&(P.run||hidden||A.st=='chase'||G.sagad||G.full))bagUp(false);hand.bg=lerp(hand.bg||0,P.bag?1:0,Math.min(1,dt*11));
  vm.visible=!hidden&&!G.done&&P.back<.3;const wd=SW>SH,bx=(hand.w||0)*.01,by2=-(P.by||0)*.006;
  // running arms follow a real recorded run (see jog); throwing or drinking takes the left hand out of the rhythm
  const go_=P.mv&&!hidden,bs=P.run&&P.boost>0,ez=n=>Math.min(1,dt*n),ph=((P.ft?1:0)+P.step)/2;hand.k=lerp(hand.k||0,go_&&P.run?calm?.3:1:0,ez(go_&&P.run?6:4.5));hand.s=lerp(hand.s||0,go_&&!P.run?(P.loud?1:.45)*(calm?.4:1):0,ez(7));hand.w=Math.sin(ph*PI*2)*(hand.k+hand.s*.5);hand.f=lerp(hand.f??1,hand.act?0:1,ez(12));
  const wl=hand.wl=lerp(hand.wl||0,wallNear(),ez(12)),wx=wd?1:.5;
  const li=P.lamp||tabing(),b_=hand.bg*hand.bg*(3-2*hand.bg);vm.position.set((wd?.225:.15)+bx,(li?-.135:-.2)+by2-wl*.012,-.4+wl*.05);vm.rotation.set(.07+(li?0:-.35)+wl*.08,.25,-.04);jog(vm,ph,-1,hand.k,hand.s,wx,.6);if(court()&&vm.fan)vm.fan(b_);if(b_>.001&&court()){vm.position.x=lerp(vm.position.x,wd?.02:.03,b_);vm.position.y=lerp(vm.position.y,-.14+by2,b_);vm.position.z=lerp(vm.position.z,-.36,b_);vm.rotation.z+=.1*b_;vm.rotation.x+=.1*b_}else if(b_>.001){vm.position.x=lerp(vm.position.x,-.07,b_);vm.position.y=lerp(vm.position.y,.1+by2,b_);vm.position.z=lerp(vm.position.z,-.36,b_);vm.rotation.z-=.62*b_;vm.rotation.x+=.6*b_;if(vm.hang){vm.hang.position.set(-.025*b_,0,-.055*b_);vm.hang.scale.setScalar(lerp(.86,1.15,b_))}}hangTick(dt,hand.w*.3-inp.mx*.12);
  hand.up=lerp(hand.up||0,0,Math.min(1,dt*11));const ho=handTick(dt);hand.visible=!hidden&&!G.done&&hand.live&&P.back<.3;hand.position.set((wd?-.235:-.15)-bx+ho[0],-.125+by2+(hand.up||0)+ho[1]-wl*.012,-.4+ho[2]+wl*.05);hand.rotation.set(.62+ho[3]+wl*.05,-.2+ho[4],.1+ho[5]);jog(hand,ph+.5,1,hand.k*hand.f,hand.s*hand.f,wx,1);guhit(dt,bs&&go_);
  if(G.bt4>0&&(G.bt4-=dt)<=0)$('bar4').classList.remove('on')}

// other files change these with a function, because an import can only be read
function setBeat(v) { return beat = v }

export {
  beat, frame, setBeat, T0,
};
