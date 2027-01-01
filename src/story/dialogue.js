// Talking to the neighbours.
import {
  $, A, banner, CO_, cr, ev, G, hudAll, near, P, S, setMode, stopInput, T0, vo, where,
} from '../all.js';

/* ---------- dialogue ---------- */
function talk(who,text,opts){setMode('talk');G.tk=T0;$('sub').textContent='';$('banner').style.opacity=0;if(document.exitPointerLock&&document.pointerLockElement)document.exitPointerLock();$('talk').hidden=false;$('who').textContent=who;$('who').style.color=CO_[who]||'';$('say').textContent=text;vo(who,text,1.1);$('opts').innerHTML='';for(const[l,f]of opts){const b=document.createElement('button');b.textContent=l;b.onclick=()=>{$('talk').hidden=true;setMode('play');f&&f()};$('opts').append(b)}stopInput()}
// po to the older ones, not to Jun, Marites or Aling Maria
const PO={lola:1,ninong:1,berto:1},
 KUM=[{lola:'Apo, bakit ka hinihingal? May maitutulong ba ako?',ninong:'O, inaanak! Tinataguan mo na naman si Aling Maria?',jun:'Pre! Akala ko si Aling Maria. May utang din ako!',berto:'O, Mars! Saan ang takbo mo?',marites:'Uy! Balita ko may utang ka raw? Kwento mo naman!'},
  {lola:'Bumibili lang ako ng gulay, apo. Bakit ka hinihingal?',ninong:'O, inaanak! Bumibili lang ako ng bigas. Tinataguan mo na naman si Aling Maria?',jun:'Pre! Nag-uukay lang ako rito. May utang din ako sa kanya!',berto:'O, Mars! Bumibili ako ng pampulutan. Saan ang takbo mo?',marites:'Uy, Mars! Sweldo mo na raw? Kwento mo naman!'},
  {lola:'Hinatid ko lang ang apo ko. Ikaw, bakit ka hinihingal?',ninong:'O, inaanak! Ako ang bantay ng gate ngayon. Tinataguan mo na naman si Aling Maria?',jun:'Pre! Hinatid ko lang ang kapatid ko. May utang din ako sa kanya!',berto:'O, Mars! Katatapos ko lang magdilig ng hardin. Saan ang takbo mo?',marites:'Uy, Mars! Pati rito, sinisingil ka? Kwento mo naman!'},
  {lola:'Nagbi-bingo lang ako, apo! Bakit ka hinihingal?',ninong:'O, inaanak! Kumakain lang ako rito. Tinataguan mo na naman si Aling Maria?',jun:'Pre! Pang-Ferris wheel lang ang pera ko. May utang din ako sa kanya!',berto:'O, Mars! Ako ang bantay ng bump car. Saan ang takbo mo?',marites:"Uy, Mars! Sino'ng ka-date mo? Kwento mo naman!"},
  {lola:'Kumain ka na ba, apo? Hinahanap ka niya!',ninong:'Ang sarap ng lechon, inaanak! Nasa may gate siya kanina.',jun:'Pre, ikaw ang susunod sa sayaw mamaya! Teka, nagtatago ka ba?',berto:'Ako ang nagluto niyan, Mars! Magtago ka sa likod ng kawa.',marites:'Ang daming handa, Mars! Saan galing ang pera?'}];
function chat(n){const po=PO[n.id]?' po':'',BYE=[`Sige${po}, salamat!`],hi=KUM[cr][n.id],ask=['Nasaan si Aling Maria?',()=>{G.reveal=10;const w=where();if(n.id=='marites'){talk('Marites',`Ay, ${w}! Teka… ALING MARIA! ANDITO SIYA!`,[['Marites naman!',()=>{A.st='look';A.list=[[P.x,P.z],...near(P.x,P.z,1)];A.path=[];A.re=0;A.wait=0;A.sp=1;A.say=2}]]);return}
    talk(n.name,{lola:`Naku, ${w}. Mag-ingat ka, apo, galit na galit!`,ninong:`Nakita ko, ${w}. Bilisan mo!`,jun:`Pre, ${w}. Pati ako tinataguan ko 'yan.`,berto:`Ayun, ${w}. Dahan-dahan ka lang.`}[n.id],[BYE])}],bye=[`Sige${po}, alis na ako.`];
  if(n.id=='marites')return talk(n.name,hi,[ask,bye]);
  const F={lola:['Eto, kendi. Suhol kay Buboy. Mahilig din diyan si Aling Maria!',()=>{G.candy+=2;banner('+2 kendi',1.3,'#6fd0ff')}],ninong:['Kumain ako ng saging. Sa\'yo na ang mga balat!',()=>{G.peel+=3;banner('+3 balat ng saging',1.3,'#ffd84d')}],jun:['Eto mga torotot ko. Ihagis mo sa malayo, doon siya pupunta!',()=>{G.throws+=3;banner('+3 torotot',1.3,'#57d0a4')}],berto:['Eto, sopdrinks. Inumin mo kapag hinahabol ka na!',()=>{G.soda+=2;banner('+2 sopdrinks',1.3,'#ff8fa3')}]}[n.id];
  if(G.got[n.id])return talk(n.name,'Naibigay ko na ang kaya ko. Ingat ka!',[ask,bye]);
  talk(n.name,hi,[[`Patulong${po}!`,()=>talk(n.name,F[0],[[`Salamat${po}!`,()=>{G.got[n.id]=1;ev('tip');S.coin();F[1]();hudAll()}]])],ask])}

export {
  chat,
};
