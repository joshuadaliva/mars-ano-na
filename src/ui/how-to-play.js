// How to play, shown before a round.
import {
  $, A, banner, cr, ctFit, ctl, desk, G, IC, lab, N, reset, S, say, setBeat, setFirst_, setMode, setPending, size, TAB,
  world,
} from '../all.js';

// how to play and what is new this round: shown before every start, nothing moves until it is closed
let hintOk=false;$('hm').innerHTML=IC.cab+'<span>Magtago</span>';
const TIP=['Lumipat ng taguan bago ka mainitan! Kapag abot-kamay ka na niya, pindutin agad ang Iwas!','Magtago sa mga mesa at sa likod ng mga damit. Kapag hinahabol ka, maglakad para mawala ka: naririnig niya ang takbo mo! Itaas ang plastic para hindi ka niya makilala.','Nakikita ka niya sa mga bintana, kaya lumayo sa mga ito! Kalembangin ang bell para doon siya pumunta.','Sumakay sa Ferris wheel para makatakas, pero bababa ka rin! Sa dulo, sumabay sa lakad ng mga maskot.','Habang maliwanag pa, magtago sa mga mesa at sa likod ng speaker. Sa gabi, sumabay sa mga sumasayaw, at hawakan ang Sumayaw! kapag lumapit siya. Kapag huminto ang tugtog, maririnig ka niya!'];
let hintT=0,hintBack=false;const showHint=back=>{hintBack=back;$('ht').innerHTML='';const b=document.createElement('b');b.textContent=`Round ${cr+1}`;$('ht').append(b,TIP[cr]);lab('hx').textContent=back?'Balik':'Sige, laro na!';$('hint').hidden=false;const x=$('hx');x.disabled=true;clearTimeout(hintT);hintT=setTimeout(()=>x.disabled=false,back?250:1200)};   // a stray tap cannot close it
$('hx').onclick=()=>{$('hint').hidden=true;if(hintBack)return;hintOk=true;go()};
function go(){world();reset();setFirst_(G.pl[0][1]);if(!hintOk){setMode('talk');size();showHint(false);return}hintOk=false;setMode('play');size();if(!desk)for(const k of TAB[0])if(ctl.k[k]&&!$(k).hidden)ctFit(k);setBeat(0);S.tawag(.8,.5);banner('Magtago ka!',2.4,'#ff6b6b');say('Aling Maria',N.hi,3.5);A.say=6}
const ready=f=>{setPending(f);size()};

export {
  go, ready, showHint,
  hintBack,
};
