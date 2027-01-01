// What she hears.
import {
  A, AH, anger, at_, banner, bunot, buzz, G, hides, houses, HR, hyp, N, nd, nena, P, pk, R, say, sees, wet,
} from '../all.js';

/* noise: fireworks cover it */
function noise(x,z,r,f){if(!f&&G.fireOn>0||A.st=='chase'||G.full)return false;if(hyp(A.x-x,A.z-z)>r)return false;A.st='look';A.list=[[x,z],...near(x,z,1)];A.path=[];A.re=0;A.wait=0;A.sp=1;if(G.an<=0){G.an=5;anger(5)}if(A.say<4){nena(bunot(["Sino 'yan?!",'May narinig ako!','Ikaw ba \'yan?']));A.say=6}return true}
const ins=(x,z)=>houses.some(h=>Math.abs(x-h.cx)<4.6&&Math.abs(z-h.cz)<4.1),hk=()=>AH[G.al]*N.hear*(wet(P.x,P.z)?1.5:1);
function hear(run){if(G.pin&&!run||A.hc>0||A.stun>0||G.intro)return;const d=nd(),rad=(run?HR.r:HR.w)*hk()*(sees(A.x,A.z,P.x,P.z)?1:.75);if(!rad||d>rad)return;const was=A.st,j=d*.3;
  if(noise(P.x+(R()-.5)*j,P.z+(R()-.5)*j,rad+j)){A.hc=1.1;if(was=='roam'){banner('NARINIG KA!',1.1,'#ffb36b');buzz(30);if(!G.heard){G.heard=1;say('','Marahan lang ang tulak sa joystick para tahimik ang yapak.',3.5)}}}}
const hon=h=>!h.off&&(!h.sc||h.sc.includes(pk())),near=(x,z,n)=>hides.filter(hon).sort((a,b)=>hyp(a.x-x,a.z-z)-hyp(b.x-x,b.z-z)-(N.learn?(a.u-b.u)*3:0)).slice(0,n).map(h=>[h.ox,h.oz]);
const where=()=>{if(at_.where)return'na'+at_.where.reduce((a,b)=>hyp(A.x-b[1],A.z-b[2])<hyp(A.x-a[1],A.z-a[2])?b:a)[0];for(const h of houses)if(Math.abs(A.x-h.cx)<4.6&&Math.abs(A.z-h.cz)<4.1)return h.id==0?'nasa loob ng bahay mo':h.id==4?'nasa bakanteng bahay':'nasa bahay ni '+h.name;if(Math.abs(A.x)<5)return A.z<-10?'nasa may tindahan':A.z>10?'nasa may court':'nasa gitna ng kalsada';const h=houses.reduce((a,b)=>hyp(A.x-b.cx,A.z-b.cz)<hyp(A.x-a.cx,A.z-a.cz)?b:a);return Math.abs(A.x)>14?'nasa likod ng bahay '+(h.id?h.id==4?'na bakante':'ni '+h.name:'mo'):'nasa eskinita, tabi ng bahay '+(h.id?h.id==4?'na bakante':'ni '+h.name:'mo')};

export {
  hear, hk, hon, ins, near, noise, where,
};
