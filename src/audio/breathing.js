// Mars breathes: running, hiding and out of breath.
import {
  A, abed, clamp, clip, hidden, inp, nd, P, riding, wob,
} from '../all.js';

/* Mars breathes: harder the more she runs, through her nose while hiding */
const HNGA=.5;   /* how loud her breathing is: the owner chose very light */
let hngT=0,hngN=0,hngO=0,hngB=false,hngW=0;
function hinga(dt){hngW=clamp(hngW+(P.run&&P.mv&&!hidden?dt/3.5:-dt/3),0,1);const hold=!!hidden&&inp.breath&&P.breath>0&&!abed()&&!riding();if(hold!=hngB){hngB=hold;clip(hold?'pigil':'buga',(hold?1.2:P.breath<.35?1:.7)*HNGA);hngT=hold?0:1.1}if(hold||(hngT-=dt)>0)return;
  const tired=1-P.sta,run=P.run&&P.mv;if(P.boost>0&&!hidden||!run&&tired<.3&&!hidden){hngT=.1;return}
  /* it grows during the first seconds of a run, and with fear when the chase is right behind her; every few breaths she rests a moment */
  const near=hidden&&nd()<5,fear=run&&A.st=='chase'?clamp(1.2-nd()/10,0,1):0,v=hidden?.4+(near?.2:0)+tired*.3:run?(.2+tired*.4+fear*.3)*(.35+.65*hngW):tired*.6,o=hngN++%2,l=hidden?[1+hngN%4/2|0]:0;
  clip(hidden?(o?'ho':'hi')+l:o?'ou'+hngO++%4:'in'+hngO%3,Math.min(v,.75)*HNGA*wob(.16),null,wob(.04));hngT=(hidden?(near?.75:1.05)-tired*.25:run?.4-fear*.09-tired*.03:.46)*(o?1.12:.88)*wob(.06)+(o&&!near&&hngO%5==4?.4:0)}
/* the long gasp when she has no breath left */
const hingal=()=>{hngT=2.9;hngN=0;return clip('hingal',HNGA)};
const kubli=o=>o&&o.t=='bed'?clip('dapa',.85):o&&['ride','crowd','sayaw','puno'].includes(o.t)?clip('pulot',.8):clip('aparador',.8);

// other files change these with a function, because an import can only be read
function setHngB(v) { return hngB = v }

export {
  hinga, hingal, kubli, setHngB,
};
