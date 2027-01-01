// The school bell, knocking, throwing, candy and soft drinks.
import {
  $, A, at_, banner, batch, BO, bunot, buzz, ev, G, hidden, hyp, IC, inp, N, near, nena, P, pickMesh, riding, S, say,
  sc, setFace,
} from '../all.js';

// the school bell: she runs to it, and forgets you for a moment. Then it needs a rest
const RING=40;function ring(){const q=at_.bell;if(G.bl>0)return say('',`Hindi pa puwede. ${Math.ceil(G.bl)} segundo pa.`,1.8);G.bl=RING;G.bh=1;S.bell();buzz([30,60,30]);banner('TING! TING! TING!',1.5,'#ffd84d');
  if(G.toot){G.toot=null;shoe.visible=false}A.su=null;G.sn=Math.max(G.sn,10);A.st='look';A.saw=false;A.see=0;A.lost=9;A.run=0;A.dis=3;A.sp=1;A.list=[[q.x,q.z],...near(q.x,q.z,1)];A.path=[];A.re=0;A.wait=0;setFace('calm');nena(bunot(["Sino'ng nagkalembang?!",'Recess na ba?!',"Hoy! Sino 'yan sa may bell?!"]),2.4);A.say=5}
function knockDone(h){h.knocks++;const v=(w,s)=>say(w,s,2.6);
  if(h.id==5&&h.knocks==1)return v('Boses sa loob','Wala si Jun dito!');if(h.id==3&&h.knocks==1)return v('Misis ni Berto','Bawal! Baka madamay kami!');h.locked=false;v(h.name,h.id==5?'Ay, ikaw pala. Pasok, bilis!':'Pasok ka, bilis!')}
const uiHide=()=>{$('hide').className=hidden?hidden.t+' '+(hidden.c||''):'';$('hide').style.opacity=hidden?1:0;{const z=!!hidden&&hidden.t=='sayaw',b=$('breath');if(z!=!!b.z){b.z=z;b.toggleAttribute('data-d',z);b.firstElementChild.outerHTML=IC[z?'sayaw':'breath'];b.setAttribute('aria-label',z?'Sumayaw, hawakan':'Pigilin ang hininga, hawakan')}}if(G)G.pin=false;$('breath').hidden=!hidden||riding();$('pad').className=hidden?'hid':'';for(const b of['run','use','swap','lamp','back'])$(b).hidden=!!hidden;$('dot').hidden=!!hidden;inp.breath=inp.back=false;inp.peek=0;inp.bk=null;inp.run=false;$('run').classList.remove('on');$('breath').classList.remove('on')};
const shoe=(()=>{const b=batch();b.box(0,0,0,.14,.05,.32,'#57d0a4');b.box(0,.05,-.05,.13,.03,.05,'#fff0c9');const m=b.mesh();m.visible=false;sc.add(m);return m})();
const sweet=(()=>{const g=pickMesh('kendi');g.visible=false;return g})();
function fling(k){const s=k=='candy'?12:15,m=k=='candy'?sweet:shoe;shoe.scale.setScalar(1);G.shot={k,m,x:P.x-Math.cos(P.yaw)*.1-Math.sin(P.yaw)*.35,y:1.62,z:P.z+Math.sin(P.yaw)*.1-Math.cos(P.yaw)*.35,vx:-Math.sin(P.yaw)*s,vz:-Math.cos(P.yaw)*s,vy:2.6+P.pitch*7.5};m.visible=true}
function toss(){if(G.throws<1||G.shot||G.toot)return false;G.throws--;fling('throws');return true}
const bribe=()=>{BO.off=38;BO.st='roam';S.coin();ev('ken');banner('Suhol na kendi!',1.4,'#6fd0ff');say('Buboy','Salamat po! Wala po akong nakita.',2.6)};
function sweets(){if(G.candy<1||G.shot)return false;G.candy--;if(N.boy&&BO.off<=0&&hyp(BO.x-P.x,BO.z-P.z)<4)bribe();else fling('candy');return true}
function drink(){if(G.soda<1)return false;G.soda--;P.boost=9;P.sta=1;P.wind=0;banner('Sopdrinks! Walang pagod',1.5,'#ff8fa3');return true}

export {
  bribe, drink, knockDone, ring, RING, shoe, sweet, sweets, toss, uiHide,
};
