// Saved progress, score, rank and missions.
import {
  $, awit, banner, burst, calm, flashC, G, lv, mmss, mode, R, RS, S, setFlash, tune, UL,
} from '../all.js';

let cr=0;
const RK=['Baguhan','Suki','Mabilis Tumakbo','Bihasang Magtago','Hari ng Palusot','Multo ng Barangay','Alamat ng Utang'],RW=['','+1 balat ng saging sa simula','+1 torotot sa simula','+1 kendi sa simula','+1 sopdrinks sa simula','+1 palusot sa simula','Dobleng tibay sa takbo'];
const MS={lus:[q=>`Lumusot nang ${q} beses`,4],slip:[q=>`Padulasin si Aling Maria nang ${q} beses`,2],hit:[q=>`Ilihis siya gamit ang torotot nang ${q} beses`,2],hide:[q=>`Magtago sa ${q} magkakaibang taguan`,6],amp:[q=>`Kumuha ng ${q} ampao`,2],tip:[q=>`Magpatulong sa ${q} kapitbahay`,4],pal:[q=>`Magpalusot nang ${q} beses`,2],sec:[q=>`Tumagal nang ${mmss(q)} sa kabuuan`,240]};
const need=m=>m.k=='sec'?240+60*SV.rk:Math.round(MS[m.k][1]*(1+SV.rk*.3));
function newMs(){SV.ms=Object.keys(MS).sort(()=>R()-.5).slice(0,3).map(k=>({k,v:0}))}
const PT=[['sec','Segundong tinagal',10],['lus','Lusot',100],['slip','Nadulas siya',60],['hit','Nailihis ng torotot',50],['snk','Napahinto ng kendi',30],['amp','Ampao',150],['hide','Bagong taguan',20],['tip','Tulong ng kapitbahay',20]],lvM=()=>[.8,1,1.5][lv]*(1+UL()*.1);
const cnt=k=>k=='sec'?Math.min(180,G.t|0):(G.cn&&G.cn[k])||0,score=()=>Math.round((PT.reduce((a,q)=>a+cnt(q[0])*q[2],0)+(G.won?1000:0))*lvM());
function ev(k,n=1){(G.cn=G.cn||{})[k]=(G.cn[k]||0)+n;const m=SV.ms&&SV.ms.find(q=>q.k==k);if(!m)return;const g=need(m),b=m.v;m.v=Math.min(g,m.v+n);if(b<g&&m.v>=g&&mode=='play')setTimeout(()=>{if(mode=='play'){S.tada();banner('MISYON TAPOS!',1.6,'#57e0b0')}},1500)}
const msText=()=>SV.ms.map(m=>`${m.v>=need(m)?'✓':'•'} ${MS[m.k][0](need(m))} (${m.k=='sec'?mmss(m.v)+'/'+mmss(need(m)):m.v+'/'+need(m)})`);
const FULL=()=>(($('nm').value||'').trim()||'Juanito Miguel Dimagiba').toUpperCase();

const COV={putukan:'PUTUKAN! Hindi ka maririnig',kulog:'KULOG! Hindi ka maririnig',videoke:'VIDEOKE! Hindi ka maririnig',tilaok:'TILAOK NG MANOK! Hindi ka maririnig',harana:'HARANA! Hindi ka maririnig'};
const coverFx=()=>{const c=N.cover;if(c=='putukan'){burst(R()<.6);G.fn=.35+R()*.5}else if(c=='kulog'){bolt(1.3,.9);G.fn=1.5+R()*1.2}else if(c=='tilaok'){S.rooster((R()-.5)*1.6,.22);G.fn=.9+R()*.6}else if(c=='harana'){S.harana(G.hn=(G.hn||0)+1);G.fn=2.4}else if(awit())G.fn=99;else{tune();G.fn=2.6}},bolt=(f,v)=>{setFlash(calm?.35:f);flashC.set(0xdfe9ff);S.boom(v,R()*2-1)};
let N={...RS[0],hear:1,see:1},SV={st:[],best:[],lus:[],tb:0,rk:0,ms:null,top:[],tot:{r:0,w:0,l:0}};try{Object.assign(SV,JSON.parse(localStorage.getItem('nena-save2')||'{}'))}catch(e){}if(!SV.v){SV.v=2;SV.tb=0}if(SV.v<3){SV.v=3;SV.tb=Math.min(5,SV.tb);SV.st=Array.from({length:SV.tb},(_,i)=>i?1:Math.max(1,(SV.st||[])[0]||0));SV.best=[];SV.lus=[]}if(SV.v<4){SV.v=4;SV.top=SV.top.filter(q=>!q.dy);delete SV.bd;delete SV.run;delete SV.open}cr=Math.min(4,SV.tb);
const store=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},load=(k,d)=>{try{const v=localStorage.getItem(k);return v===null||isNaN(+v)?d:+v}catch(e){return d}};
let vol=load('nena-vol',90)/100,mus=load('nena-mus',80)/100,sens=load('nena-sen',100)/100;
const inp={back:false,mx:0,mz:0,run:false,breath:false,k:{}};

// other files change these with a function, because an import can only be read
function setCr(v) { return cr = v }
function setN(v) { return N = v }
function setVol(v) { return vol = v }
function setMus(v) { return mus = v }
function setSens(v) { return sens = v }

export {
  cnt, COV, coverFx, cr, ev, FULL, inp, load, lvM, MS, msText, mus, N, need, newMs, PT, RK, RW, score, sens, setCr,
  setMus, setN, setSens, setVol, store, SV, vol,
};
