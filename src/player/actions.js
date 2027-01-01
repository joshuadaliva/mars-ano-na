// What the action button does: hide, knock, pick up, talk, get out.
import {
  A, at_, banner, board, chat, doors, ev, G, hidden, hides, hon, hyp, kubli, mode, N, nd, npcs, P, ring, S, say, sees,
  setFace, setHidden, uiHide,
} from '../all.js';

/* ---------- actions ---------- */
let target=null;
const riding=()=>!!hidden&&hidden.t=='ride';
function findTarget(){if(riding())return null;if(hidden)return{t:'out',label:'Lumabas'};let bestS=0,b=null;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);
  const test=(o,x,z,r,label,t,w=1)=>{const dx=x-P.x,dz=z-P.z,d=hyp(dx,dz);if(d>r)return;if(t=='hide'?hyp(o.ox-P.x,o.oz-P.z)>1.25&&!sees(P.x,P.z,o.ox,o.oz):t=='npc'&&!sees(P.x,P.z,x,z))return;const dot=d<.4?1:(dx*fx+dz*fz)/d;if(dot<.45)return;const s=(dot+1-d/r*.6)*w;if(s>bestS){bestS=s;b={t,o,label}}};
  for(const h of hides)if(hon(h)&&!(h.t=='ride'&&G.sagad))test(h,h.x,h.z,2.4,h.t=='ride'?'Sumakay sa Ferris wheel':h.t=='sayaw'?'Sumabay sa mga sumasayaw':'Magtago sa '+h.n,'hide',A.st=='chase'||G.intro?1.6:1);
  if(A.st!='chase')for(const n of npcs)if(!n.off)test(n,n.x,n.z,2.3,'Kausapin si '+n.name,'npc',1.2);
  if(at_.bell&&A.st!='chase'&&!G.intro&&!G.sagad&&!G.full)test(at_.bell,at_.bell.x,at_.bell.z,2.3,'Kalembangin ang bell','bell',1.1);
  for(const d of doors)if(d.h.locked&&d.o<.3&&!G.knock)test(d,d.x,d.z,2,'Kumatok: "Pwede bang pumasok?"','knock');
  return b}
function act(){if(mode!='play')return;target=findTarget();if(!target)return;const{t,o}=target;
  if(t=='out'){const o_=hidden;P.x=hidden.ox;P.z=hidden.oz;setHidden(null);P.danger=0;kubli(o_)||S.door();uiHide();return}
  if(t=='hide'){if(o.t=='ride'){if(G.rd>0)return say('',`Hindi pa puwede. ${Math.ceil(G.rd)} segundo pa.`,1.8);if(A.st=='chase'&&nd()<3)return say('','Ang lapit niya! Lumayo ka muna!',1.6)}else if(G.hot){banner('Magpalamig ka muna!',1.2,'#ffb36b');return}setHidden(o);kubli(o)||S.door();A.saw=!!A.vis||(A.st=='chase'&&A.lost<1);if(A.saw&&A.st!='chase'){A.st='chase';A.run=0;A.re=0;A.wait=0;A.lx=o.ox;A.lz=o.oz;G.chases++;setFace('mad');S.spot()}P.yaw=Math.atan2(-(o.ox-o.x),-(o.oz-o.z));P.y0=P.yaw;P.pitch=0;P.danger=0;P.x=o.x;P.z=o.z;uiHide();if(++o.u==1)ev('hide');if(o.t=='ride')return board();if(o.t=='sayaw'&&!A.saw&&!G.zh){G.zh=1;say('','Kapag lumapit siya, hawakan ang Sumayaw!',3.6)}if(A.saw)banner('Nakita ka niya! Labas!',1.6,'#ff6b6b');else if(N.learn&&o.u==2)banner('Kabisado na niya ang taguang ito!',1.8,'#ffb36b');return}

  if(t=='npc')return chat(o);if(t=='bell')return ring();
  if(t=='knock'){S.knock();say('Ikaw','Tao po! Pwede bang pumasok?',1.4);G.knock={h:o.h,t:.45};return}}

// other files change these with a function, because an import can only be read
function setTarget(v) { return target = v }

export {
  act, findTarget, riding, setTarget, target,
};
