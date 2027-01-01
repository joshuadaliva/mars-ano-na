// The sound engine, and the sounds and music made with code.
import {
  BPM, budots, CC, clamp, court, cr, G, hidden, hyp, inH, mode, mus, musika, need_, P, pick, pk, quiet, R, TLEN, TRK,
  trOff, trOn, trPos, trRate, trV, VN, vol,
} from '../all.js';

/* ---------- sound ---------- */
let AC,mast,nz,gCh,gAm,gBeat,gRain,gPa,gPf;
function audio(){if(AC){!quiet&&AC.resume&&AC.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{AC=new A()}catch(e){return}if(quiet)AC.suspend();
  const cp=AC.createDynamicsCompressor();cp.connect(AC.destination);const g=v=>{const n=AC.createGain();n.gain.value=v;n.connect(mast||cp);return n};mast=g(.8*vol);gCh=g(0);gRain=g(0);gAm=g(.5);gBeat=g(1);gPa=AC.createGain();gPa.gain.value=0;gPf=AC.createBiquadFilter();gPf.type='lowpass';gPf.frequency.value=9000;gPa.connect(gPf).connect(mast);
  nz=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;
  for(const f of[55,55.6,82.6]){const o=AC.createOscillator(),k=AC.createGain();o.type='triangle';o.frequency.value=f;k.gain.value=.09;o.connect(k).connect(gAm);o.start()}
  const w=AC.createBufferSource(),wf=AC.createBiquadFilter(),wg=AC.createGain();w.buffer=nz;w.loop=true;wf.type='bandpass';wf.frequency.value=420;wg.gain.value=.05;w.connect(wf).connect(wg).connect(gAm);const rf=AC.createBiquadFilter();rf.type='highpass';rf.frequency.value=900;w.connect(rf).connect(gRain);w.start()}
const tone=(f,t,d,v,type='sine',f2,out,pan)=>{if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);route(g,out,pan);o.start(t);o.stop(t+d+.02)};
const hiss=(t,d,v,f,q=1,type='bandpass',out,pan)=>{if(!AC)return;const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nz;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b).connect(g);route(g,out,pan);s.start(t,R()*1.5,d+.05)};
function route(g,out,pan){if(pan!=null&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=clamp(pan,-1,1);g.connect(p).connect(out||mast)}else g.connect(out||mast)}
const now=()=>AC?AC.currentTime:0;
let step=0,nextT=0,chaseMix=0;
const X_=null,MEL=[[0,X_,3,X_,6,X_,7,6,3,X_,0,X_,-2,X_,1,X_],[0,X_,4,7,X_,9,7,X_,4,X_,7,4,2,X_,4,X_],[0,X_,X_,4,X_,X_,6,X_,X_,8,X_,X_,6,X_,X_,X_],[0,X_,4,7,X_,9,7,X_,5,X_,4,2,X_,-1,0,X_],[0,X_,4,7,X_,4,9,X_,7,X_,4,2,X_,4,0,X_]];
// the DJ: budots at 140 beats a minute (snd/sayaw.mp3), in step with the dancers. It gets duller inside the house and stops when the DJ stops. The notes below play until the file is here
const PML=[69,0,72,69,0,76,74,72,69,0,72,76,0,74,72,74],PM2=[76,76,0,74,72,0,74,0,69,72,0,69,67,0,69,0],mf=m=>440*2**((m-69)/12);let pst=0;const SYV=.8;
function party(t0){const menu=mode=='title'||mode=='end'&&G.won,on=!!CC&&court()&&(menu||CC.loud&&['play','talk','sing','caught','wakas'].includes(mode));gPa.gain.setTargetAtTime(on?.5*mus*clamp(1.05-hyp(P.x,P.z+8.4)/46,.5,1)*(mode=='play'?1:mode=='wakas'?1.35:menu?.9:.45)*(VN&&mode=='play'?.6:1):0,t0,on?.08:.03);if(!on||CC.bud)trOff('sayaw');if(!on)return false;gPf.frequency.setTargetAtTime(inH()?750:clamp(10500-hyp(P.x,P.z+8.4)*260,3500,9500),t0,.15);
  if(cr==4&&mode=='wakas'&&need_('budots')&&CC.bud){const at=CC.bt*60/BPM,L=TLEN('budots');let e=TRK.budots?Math.abs(trPos('budots')-at%L):9;e=Math.min(e,L-e);if(!TRK.budots||e>.18)trOn('budots',1,at);trV('budots',.9,.01)}
  if(cr==4&&!CC.bud&&need_('sayaw')){const L=64,at=CC.bt*60/BPM;let e=TRK.sayaw?((trPos('sayaw')*BPM/60-CC.bt+L/2)%L+L)%L-L/2:9;if(Math.abs(e)>1){trOn('sayaw',1,at);TRK.sayaw.g.gain.value=SYV;e=0}trRate('sayaw',mode=='play'&&G.dz?.6:1);CC.bt+=e*.08}   /* the dancers follow the music, not the other way around */
  const bt=CC.bt,B=60/BPM;if(pst>bt*4+9||pst<bt*4-1)pst=Math.ceil(bt*4);while(pst/4<bt+.32){const t=t0+Math.max(.004,(pst/4-bt)*B),i=pst%16,b=(pst>>4)%4,ro=[45,45,41,43][b],m=(b<2?PML:PM2)[i];
    if(CC.bud){if(!TRK.budots)budots(pst,i,t);pst++;continue}if(TRK.sayaw){if(chaseMix>.05){if(i>=12)hiss(t,.06,.4,900,1,'bandpass',gPa);if(i%4==0)tone(95,t,.12,.4,'sine',50,gPa)}pst++;continue}if(i%4==0)tone(150,t,.26,.85,'sine',46,gPa);if(i%8==4)hiss(t,.15,.5,1800,.7,'bandpass',gPa);hiss(t,i%4==2?.06:.03,i%4==2?.26:.1,7500,1,'highpass',gPa);if(i%4)tone(mf(i%4==3?ro+12:ro),t,.11,.3,'sawtooth',null,gPa);
    if(chaseMix>.05){const n=[0,12,1,12][i%4];tone(mf(ro+12+n),t,.1,.13,'square',null,gPa);if(i>=12)hiss(t,.06,.3,900,1,'bandpass',gPa)}else if(m)tone(mf(m),t,.17,.13,'square',null,gPa);if(i%6==0)for(const k of[0,ro==45?3:4,7])tone(mf(ro+12+k),t,.2,.045,'sawtooth',null,gPa);pst++}return true}
function music(){if(!AC)return;const t0=now();if(nextT<t0)nextT=t0+.03;gCh.gain.setTargetAtTime(chaseMix*mus*1.2,t0,.12);gAm.gain.setTargetAtTime((mode=='wakas'&&cr==4?.02:.62)*mus*(1-chaseMix*.7),t0,.3);const s16=60/(G&&G.sagad?212:184)/4,ps=party(t0),rec=musika(ps);if(rec){gCh.gain.setTargetAtTime(0,t0,.05);gAm.gain.setTargetAtTime(.1*mus,t0,.3)}
  while(nextT<t0+.14){const i=step%32,t=nextT;if(ps||rec){}else if(chaseMix>.05){
      if(i%4==0)tone(150,t,.16,.75,'sine',42,gCh);if(i%8==4){hiss(t,.13,.45,1900,.7,'bandpass',gCh)}if(i%2==0)hiss(t,.03,.16,8000,1,'highpass',gCh);if(i>=28)hiss(t,.07,.4,900,1,'bandpass',gCh);
      const n=[0,0,12,0,1,0,12,0,0,0,12,0,6,5,3,1][i%16]+(i>=16?3:0);tone(55*2**(n/12),t,s16*.95,.26,'sawtooth',null,gCh);
      if(i%16==0)for(const k of[24,30,31])tone(55*2**((k+(i>=16?3:0))/12),t,.5,.07,'square',null,gCh);if(i%8==6)tone(55*2**(37/12),t,.09,.09,'square',null,gCh)}
    else if(mode=='play'&&!hidden&&!G.intro&&i%2==0){const n=MEL[pk()][(i/2|0)%16];if(n!=null)tone(164.8*2**(n/12),t,.13,.075,'triangle',null,gAm);if(i%16==0)tone(82.4,t,.28,.16,'triangle',null,gAm);if(i%16==8)hiss(t,.03,.05,6000,1,'highpass',gAm)}
    else if(i%16==0&&R()<.55){const f=pick([4200,4700]);for(let k=0;k<5;k++)tone(f,t+k*.055,.035,.012,'sine',null,gAm)}
    nextT+=s16;step++}}

// other files change these with a function, because an import can only be read
function setChaseMix(v) { return chaseMix = v }

export {
  AC, audio, chaseMix, gBeat, gPa, gRain, hiss, mast, mf, music, now, route, setChaseMix, tone,
};
