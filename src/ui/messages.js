// Subtitles, banners, the goal and the counters.
import {
  $, A, clamp, CO_, court, G, hyp, itemUI, market, mmss, owe, P, perya, peso, S, sagad, vo,
} from '../all.js';

const say=(who,s,t=2.8,v=1)=>{$('sub').innerHTML='';const b=document.createElement('span');b.textContent=who?who+': ':'';b.style.color=CO_[who]||'';$('sub').append(b,s);G.sub=t;vo(who,s,1.15,v)};
const banner=(s,t=1.6,c='#ffedc2')=>{$('banner').textContent=s;$('banner').style.color=c;$('banner').style.top='';$('banner').style.opacity=1;G.ban=t};
const nd=()=>hyp(A.x-P.x,A.z-P.z);
const nena=(s,t)=>{say('Aling Maria',s,t,clamp(1.25-nd()/26,.12,1))};
const praise=(ttl,so)=>{so&&S[so]();banner(ttl,1.4,'#ffd84d');hudAll()};
const NEXT=()=>G.pl.find(q=>q[0]>G.t);
function goal(){if(G.ampI)return`Ampao! ${Math.ceil(G.ampT)} segundo na lang`;if(G.sagad)return'Alam niya kung nasaan ka. Takbo!';if(G.intro)return(market()||perya()||court()?'Paparating':'Papasok')+' na siya. Magtago!';const q=NEXT();return!q?'Kaunti na lang!':q[2]==sagad?`Susunod: ${q[1]} sa ${mmss(180-q[0])}`:q[0]-G.t<4?'May paparating!':'Abangan ang susunod…'}
function hudAll(){$('goal').textContent=goal();$('lives').textContent=`${peso(owe())} · Palusot ×${G.pal}`;itemUI()}

export {
  banner, goal, hudAll, nd, nena, NEXT, praise, say,
};
