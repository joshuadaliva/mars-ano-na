// The recorded voices, and the phone's own voice when there is none.
import {
  $, AC, clamp, FULL, G, mast, mode, now, pick, vol,
} from '../all.js';

// every person has one voice (pitch) and one name colour, in every place
const VO={'Mga tao':1.18,'Aling Maria':.95,'Aling Nenang':.75,'Lola Ising':1.2,'Ninong Ed':.8,'Mang Berto':.7,Jun:1,Marites:1.35,Buboy:1.8,DJ:.85,Tindera:1.25,Mamimili:1.3,'Boses sa loob':.9,'Misis ni Berto':1.4,Ikaw:1.1},
 CO_={'Aling Maria':'#ffd84d','Aling Nenang':'#8fe08a','Lola Ising':'#dcb8f5','Ninong Ed':'#ff9d8a','Mang Berto':'#ffb56b',Jun:'#6fe0b4',Marites:'#ff9ccb',Buboy:'#6fd0ff',DJ:'#c8a5ff','Mga tao':'#ffe08a',Ikaw:'#ffffff'},vo=(who,s,rate=1.15,v=1)=>{if(!bigkas(who,s,v)&&VO[who])speak(s,VO[who],rate,v)};
/* ---------- recorded voices: snd/boses.bin holds one small mp3 for every line, made with ElevenLabs, one fixed voice per person ----------
   [4 bytes: length of the list][the list: "Name|line" -> place, size, seconds][all the mp3s]. A line is unpacked only when it is needed.
   A line without a recording yet is subtitles only. The phone's own voice speaks only when the file could not be downloaded. */
let VD=null,VS=0,VC=new Map,VN=null,VT=0,VQ=null,VP=false;   /* VP: a line is on its way but cannot be heard yet */
const VALT={Ikaw:[/^Hay, salamat! Hindi/,'Hay, salamat… hindi ako nakita ni Aling Maria!'],'Lola Ising':[/^Naku, na/,'Naku, nandiyan lang siya! Mag-ingat ka, apo, galit na galit!'],'Ninong Ed':[/^Nakita ko, na/,'Nakita ko siya! Bilisan mo!'],Jun:[/^Pre, na/,"Pre, ayun siya! Pati ako tinataguan ko 'yan."],'Mang Berto':[/^Ayun, na/,'Ayun siya! Dahan-dahan ka lang.'],Marites:[/^Ay, na.*!.*ALING/,'Ay, nakita ko siya! Teka… ALING MARIA! ANDITO SIYA!']};
/* the name in the list for a line: her shout of your full name is "MARS!", and "she is near the well" has one recording per neighbour */
const vKey=(who,s)=>{const f=FULL();if(who=='Aling Maria'&&s.startsWith(f+'!'))s='MARS'+s.slice(f.length);const k=(who||'Tagapagsalaysay')+'|'+s,a=VALT[who];return VD&&!VD.m[k]&&a&&a[0].test(s)?who+'|'+a[1]:k},vMay=(who,s)=>!!VD&&!!VD.m[vKey(who,s)],vLen=(who,s)=>vMay(who,s)?VD.m[vKey(who,s)][2]:0;
const vNow=()=>performance.now()/1000,vHere=k=>{const e=VD&&VD.m[k];return!!e&&e[0]+e[1]<=VD.got};
async function vLoad(){if(VS>0||VS<0&&vNow()<-VS)return;VS=1;try{const r=await fetch('snd/boses.bin');if(!r.ok)throw new Error('boses');const rd=r.body&&r.body.getReader?r.body.getReader():null;let h=new Uint8Array(0),at=-1,one=rd?null:new Uint8Array(await r.arrayBuffer());
  for(;;){let c;if(rd){const q=await rd.read();if(q.done)break;c=q.value}else{if(!one)break;c=one;one=null}
    if(at<0){const j=new Uint8Array(h.length+c.length);j.set(h);j.set(c,h.length);h=j;if(h.length<4)continue;const n=new DataView(h.buffer).getUint32(0,true);if(h.length<4+n)continue;
      if(!VD){const m=JSON.parse(new TextDecoder().decode(h.subarray(4,4+n)));let z=0;for(const k in m)z=Math.max(z,m[k][0]+m[k][1]);VD={b:new Uint8Array(z),got:0,m}}c=h.subarray(4+n);at=0;h=null}
    c=c.subarray(0,VD.b.length-at);VD.b.set(c,at);at+=c.length;VD.got=Math.max(VD.got,at);vGo()}
  if(!VD||VD.got<VD.b.length)throw new Error('boses');VS=2}catch(e){VS=-(vNow()+15);VQ=null;VP=false}}
/* a line that waited for its recording starts now, unless its moment has passed */
function vGo(){const q=VQ;if(!q)return;if(q.t!=VT||now()-q.at>q.w){VQ=null;VP=false}else if(vHere(vKey(q.who,q.s))||!vMay(q.who,q.s)){VQ=null;bigkas(q.who,q.s,q.v)}}
/* unpack a line before it is needed, so it starts at once */
const vUna=(who,s)=>{const k=vKey(who,s);if(!AC||!vHere(k)||VC.has(k))return;const e=VD.m[k];AC.decodeAudioData(VD.b.slice(e[0],e[0]+e[1]).buffer,d=>vPut(k,d),()=>{})},vPut=(k,d)=>{if(VC.size>40)VC.delete(VC.keys().next().value);VC.set(k,d)};
function vOff(){VT++;VQ=null;VP=false;const k=VN;VN=null;if(k){k.q.onended=null;k.g.gain.setTargetAtTime(0,now(),.015);try{k.q.stop(now()+.08)}catch(e){}}}
/* true: the recorded voice takes care of this line (even when it only waits for the file, or has no recording yet) */
function bigkas(who,s,v=1){if(!AC)return false;const k=vKey(who,s);if(!VD||VD.m[k]&&!vHere(k)){vLoad();if(VS<0)return false;vOff();VP=true;VQ={who,s,v,t:VT,at:now(),w:mode=='story'?7:1.5};return true}
  const e=VD.m[k];if(!e){if(VO[who])vOff();return true}vOff();VP=true;const t=VT,go=d=>{if(t!=VT)return;VP=false;if(mode=='story'||mode=='cut')G.cl=Math.max(G.cl,G.ct+e[2]+.4);const q=AC.createBufferSource(),g=AC.createGain();q.buffer=d;g.gain.value=clamp(v,0,1);q.connect(g).connect(mast);const me=VN={q,g,k,at:now(),d:e[2]};q.onended=()=>{if(VN==me)VN=null};q.start();if(G&&G.sub>0&&$('sub').textContent.endsWith(s))G.sub=Math.max(G.sub,e[2]+.25)};
  if(VC.has(k))go(VC.get(k));else AC.decodeAudioData(VD.b.slice(e[0],e[0]+e[1]).buffer,d=>{vPut(k,d);go(d)},()=>{if(t==VT)VP=false});return true}
/* pick a line for her: one that has a recording if there is any. A list with few recordings borrows the everyday lines */
const VGEN={look:['Mars, ano na?','Mars? Nasaan ka?',"'Wag ka nang magtago!"],hoy:['MARS! ANO NA?!','Ayan ka! Yung utang mo!','Huli ka ngayon, Mars!'],run:['Mars! Bumalik ka rito!','Kahit ₱20 muna, Mars!','Sabi mo bukas! Bukas na ngayon!']},
  bunot=(a,g)=>{if(!VD)return pick(a);const h=a.filter(x=>vMay('Aling Maria',x));return pick(h.length==a.length||h.length>2||!g?(h.length?h:a):[...new Set([...h,...VGEN[g].filter(x=>vMay('Aling Maria',x))])].concat(h.length?[]:a.slice(0,1)))};
let inPic=null;   // the people and things in the story picture
let voice,vTried=0;
function findVoice(){try{const v=speechSynthesis.getVoices();const by=r=>v.find(x=>r.test(x.lang));voice=by(/^(fil|tl)/i)||by(/^id/i)||by(/^ms/i)||by(/^es/i)||null}catch(e){}}
try{speechSynthesis.onvoiceschanged=findVoice;findVoice()}catch(e){}
function speak(s,pitch=1,rate=1.1,v0=1){if(!voice&&vTried++<9)findVoice();if(!voice||v0*vol<.05)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s.toLowerCase());u.voice=voice;u.lang=voice.lang;u.pitch=pitch;u.rate=rate;u.volume=clamp(v0*vol,0,1);speechSynthesis.speak(u)}catch(e){}}

// other files change these with a function, because an import can only be read
function setInPic(v) { return inPic = v }

export {
  bunot, CO_, inPic, setInPic, VD, vLen, vLoad, VN, vo, vOff, VP, VS, vUna,
};
