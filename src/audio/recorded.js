// The recorded music and sound effects (public/snd).
import {
  $, A, AC, CC, chaseMix, clamp, cr, G, gPa, hidden, hyp, mast, mode, mus, nd, now, P, R, route, say, VD, vLoad, VN,
  VS,
} from '../all.js';

/* ---------- recorded sounds: files in snd/, fetched after the first tap ----------
   Until they arrive, or if they never do, the simple built-in sounds above play instead. */
const CLP={hingal:[0.3,2.6],pigil:[2.96,0.388],buga:[3.408,0.544],gulat:[4.012,0.569],iwas:[4.641,0.356],aray:[5.057,0.73],st0:[5.847,0.142],ma0:[6.049,0.24],st1:[6.349,0.166],ma1:[6.575,0.287],st2:[6.922,0.144],ma2:[7.126,0.228],st3:[7.414,0.167],ma3:[7.641,0.226],kw0:[7.927,0.24],kw1:[8.227,0.218],kw2:[8.505,0.236],katok:[8.801,0.858],kalampag:[9.719,0.818],dapa:[10.597,0.948],bagsak:[11.605,0.884],hagis:[12.549,0.181],lapag:[12.79,0.15],tama:[13,0.477],kendi:[13.537,0.221],pulot:[13.818,0.16],lata:[14.038,1.609],pinto:[15.707,0.762],aparador:[16.529,0.727],basa0:[17.316,0.179],basa1:[17.555,0.185],hi1:[17.8,0.213],hi2:[18.073,0.212],ho1:[18.345,0.225],ho2:[18.63,0.248],ou0:[18.938,0.26],ou1:[19.258,0.257],ou2:[19.575,0.224],ou3:[19.859,0.204],in0:[20.123,0.214],in1:[20.397,0.317],in2:[20.774,0.212],hoy:[21.046,1.078],bum:[22.184,1.235],kwarta:[23.479,0.797],ayos:[24.336,0.4],sayang:[24.796,2.249],kuliglig:[27.105,1.862],tik:[29.027,0.069],balat:[29.156,0.161],ding:[29.377,0.42],tada:[29.857,0.889],pindot:[30.806,0.069]},SNG=['videoke','videoke','','videoke',''],BPM=140,
 /* the words of the videoke song and when each line starts, and where a VIDEOKE! moment may begin */
 AWIT=[[0,'Isang kanta pa, ’wag munang uuwi!'],[4.6,'Kapitbahay, pasensya na po kami!'],[10.4,'Videoke hanggang umaga!'],[12.5,'Sintunado pero masaya!'],[16,'Hawak ang mikropono, sigaw nang todo!'],[19.3,'100% ang iskor ko!']],AWS=[0,4.5,12.3,15.8],TLEN=n=>({tago:128*60/136,kaba:32*60/136,habol:64*60/164,budots:64*60/BPM,sayaw:64*60/BPM})[n]||24;
let BUF={},TRK={},clp0=0,trBus=null,trF=null,vkn=0,chT=-9,awT=-9;
/* one file at a time, the short sounds first; a failed download is tried again later */
let grabQ=Promise.resolve(),endT=0;   /* endT: the music of the score screen waits for the sad trombone */
const RAW={},raw_=n=>RAW[n]||(RAW[n]=fetch('snd/'+n+'.mp3').then(r=>{if(!r.ok)throw new Error(n);return r.arrayBuffer()}));
/* before the first tap: the story voices first, then the music of the home screen and the short sounds */
function unaMuna(n=0){if(AC||n>60)return;if(VS==1&&!(VD&&VD.got>4e5))return setTimeout(unaMuna,250,n+1);raw_('tago').then(()=>AC||raw_('tunog')).catch(()=>{})}
function need_(n){const b=BUF[n];if(b&&b.duration)return b;if(b==null||b<now()&&b>0){BUF[n]=-1;const c=AC;grabQ=grabQ.then(()=>c!=AC||BUF[n]!=-1?null:raw_(n).then(d=>{delete RAW[n];return new Promise((ok,no)=>c.decodeAudioData(d,ok,no))}).then(d=>{if(BUF[n]!=-1)return;if(n=='tunog'){const x=d.getChannelData(0);let i=0;while(i<x.length&&Math.abs(x[i])<.3)i++;clp0=i<d.sampleRate*.45?i/d.sampleRate-.2:0}BUF[n]=d}).catch(()=>{delete RAW[n];BUF[n]=now()+15}))}return null}
/* play one short sound; false when it is not here yet */
function clip(n,v=1,p,rate=1,at=0){if(!AC||!CLP[n])return false;const b=need_('tunog');if(!b)return false;const[o,d]=CLP[n],q=AC.createBufferSource(),g=AC.createGain();q.buffer=b;q.playbackRate.value=rate;g.gain.value=v;q.connect(g);route(g,null,p);q.start(now()+at,.2+clp0+o,d);return true}
const any=(n,k)=>n+(R()*k|0),wob=(a=.07)=>1-a+R()*a*2;
/* a long track with its own volume */
function trOn(n,loop,off=0){const b=need_(n);if(!b)return null;trOff(n);if(!trBus){trBus=AC.createGain();trF=AC.createBiquadFilter();trF.type='lowpass';trF.frequency.value=16000;trBus.connect(trF).connect(mast)}const q=AC.createBufferSource(),g=AC.createGain();q.buffer=b;g.gain.value=0;q.connect(g).connect(n=='videoke'?mast:n=='sayaw'?gPa:trBus);if(loop){q.loop=true;q.loopStart=.2;q.loopEnd=.2+TLEN(n)}q.start(now()+.02,loop?.2+off%TLEN(n):off);return TRK[n]={q,g,off,at:now()+.02,cr}}
/* where a looping track is now, in seconds */
const trPos=n=>{const k=TRK[n];return(k.off+Math.max(0,now()-k.at)*(k.r||1))%TLEN(n)},trRate=(n,r)=>{const k=TRK[n];if((k.r||1)!=r){k.off=trPos(n);k.at=Math.max(k.at,now());k.r=r;k.q.playbackRate.value=r}};
function trOff(n){const k=TRK[n];if(k){try{k.q.stop()}catch(e){}k.g.disconnect();delete TRK[n]}}
const trV=(n,v,t=.25)=>{if(TRK[n])TRK[n].g.gain.setTargetAtTime(v*mus,now(),t)};
/* the music follows the hunt: the hiding music (each place starts at another part of the song), a "kaba" layer that grows as she comes nearer, and the chase */
function musika(ps){const w=SNG[cr],hide='tago',sg_=w;if(mode=='title')need_(hide);need_('tunog');vLoad();if(trBus)trBus.gain.setTargetAtTime(VN?.42:1,now(),VN?.06:.3);const air=cr<4?'hangin'+cr:'',a=need_(hide),k=need_('kaba'),h=need_('habol');if(sg_)need_(sg_);const wa=air&&need_(air);
  for(const n in BUF)if(/^(tago|videoke|hangin)/.test(n)&&n!=hide&&n!=sg_&&n!=air&&BUF[n]!=-1){trOff(n);delete BUF[n]}if(cr!=4)for(const n of['budots','sayaw'])if(BUF[n]!=-1){trOff(n);delete BUF[n]}if(TRK.budots&&!(CC&&CC.bud&&CC.loud&&mode=='wakas'))trOff('budots');
  if(a&&(!TRK[hide]||TRK[hide].cr!=cr)){trOn(hide,1,cr*32*60/136);trOff('kaba')}if(k&&TRK[hide]&&!TRK.kaba)trOn('kaba',1,trPos(hide));if(wa&&!TRK[air])trOn(air,1);
  const play=mode=='play',ch=chaseMix>.05,d=play&&!G.intro&&P&&A?nd():99,t0=now(),vk=play&&G.fireOn>0&&t0<awT,box=play&&cr==0&&!ps?Math.max(0,1-hyp(P.x+4.7,P.z+10.9)/15)**1.5:0;
  if(ch){if(t0-chT>1.2&&h)trOn('habol',1);chT=t0;if(TRK.habol)TRK.habol.q.playbackRate.value=G.sagad?1.09:1}
  if(cr==4)need_('sayaw');const near=clamp(1-(d-2.5)/12,0,1)**1.4,duck=ps?0:vk?.22:1-.75*box,quiet=mode=='caught'?0:mode=='wakas'?0:mode=='end'?(t0<endT?.12:.7):play||mode=='title'?1:.55;
  if(vk&&TRK[sg_]){const p=TRK[sg_].off+t0-TRK[sg_].at,l=AWIT.filter(q=>q[0]<=p+.3).pop(),u=$('sub').textContent;if(l&&(!u||u[0]=='♪')&&u!='♪ '+l[1])say('','♪ '+l[1],3.5)}
  trV(hide,ch?0:.85*quiet*duck,ch?.08:.5);
  trV('kaba',ch||!play?0:(.06+.72*near)*duck,ch?.08:.3);trV('habol',ch?.95*(ps?0:vk?.5:1):0,ch?.03:.22);
  if(wa)TRK[air].g.gain.setTargetAtTime(mode=='caught'?0:mode=='title'?.2:ch?.22:.5,t0,.4);   /* real air of the place: it belongs to the volume slider, not to the music */
  if(trF)trF.frequency.setTargetAtTime(hidden&&play?1500:16000,t0,.15);
  if(cr==0&&sg_&&play&&!TRK[sg_]&&need_(sg_))trOn(sg_,0).q.onended=()=>trOff(sg_);
  if(sg_&&TRK[sg_]){const v=cr==0?.75*box*(ch?.35:1)*(G.fireOn>0?.3:1):vk?1.15:0;TRK[sg_].g.gain.setTargetAtTime(v*Math.max(mus,.35),t0,vk?.05:.3)}
  return!!(a&&k&&h)&&(ch||mode!='wakas')}   /* endings keep their own calm air */
/* VIDEOKE! moment: the neighbours sing, another part of the song each time */
function awit(){const n=SNG[cr];if(!AC||!n||!need_(n))return false;const o=AWS[vkn++%AWS.length];trOn(n,0,o);awT=now()+Math.max(2,G.fireOn);const u=$('sub').textContent;if(!u||u[0]=='♪')say('','♪ '+AWIT.filter(q=>q[0]<=o+.3).pop()[1],3.5);return true}

// other files change these with a function, because an import can only be read
function setEndT(v) { return endT = v }

export {
  any, awit, BPM, clip, musika, need_, setEndT, TLEN, TRK, trOff, trOn, trPos, trRate, trV, unaMuna, wob,
};
