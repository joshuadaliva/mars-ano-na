// Painted textures, glow pictures and the skies.
import {
  ph_, PI, R, sc, T,
} from '../all.js';

function canvasTex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=ph_?4:8;return t}
const lamps=[],glows=[],SKY={};
const glowT=canvasTex(64,64,g=>{const q=g.createRadialGradient(32,32,1,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.25,'#ffffff70');q.addColorStop(1,'#fff0');g.fillStyle=q;g.fillRect(0,0,64,64)});
const glow=(x,y,z,s,c,o=.6,par=sc)=>{const m=new T.Sprite(new T.SpriteMaterial({map:glowT,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));m.position.set(x,y,z);m.scale.setScalar(s);par.add(m);glows.push(m);return m};
{ // sky dome
  const t=canvasTex(16,256,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#070d1c');s.addColorStop(.36,'#122340');s.addColorStop(.5,'#3b3f66');s.addColorStop(.56,'#16253d');s.addColorStop(1,'#16253d');g.fillStyle=s;g.fillRect(0,0,w,h)});
  SKY.night=t;SKY.rain=canvasTex(16,256,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#0a0f18');s.addColorStop(.5,'#1d2838');s.addColorStop(1,'#141d2c');g.fillStyle=s;g.fillRect(0,0,w,h)});
  for(const[k,...st]of[['dusk','#4b3f7d',0,'#b0587c',.3,'#f28a4e',.42,'#ffd27a',.5,'#e0916a',.56,'#e0916a',1],['fog','#7382a0',0,'#93a0b4',.4,'#d9c6c0',.485,'#93a0b4',.53,'#93a0b4',1],['love','#1a0c2c',0,'#54204f',.34,'#c24f7f',.47,'#ff9d9d',.505,'#3a1c40',.57,'#3a1c40',1],['storm','#05080b',0,'#1a2529',.3,'#2f3d3f',.47,'#10181c',.56,'#10181c',1]])SKY[k]=canvasTex(16,256,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);for(let i=0;i<st.length;i+=2)q.addColorStop(st[i+1],st[i]);g.fillStyle=q;g.fillRect(0,0,w,h);if(k=='storm')for(let i=0;i<70;i++){g.fillStyle='#0000000f';g.fillRect(0,R()*h*.5,w,2+R()*9)}});
  SKY.dome=new T.Mesh(new T.SphereGeometry(120,24,16),new T.MeshBasicMaterial({map:t,side:T.BackSide,fog:false,depthWrite:false}));SKY.dome.renderOrder=9;sc.add(SKY.dome);
  const p=[];for(let i=0;i<420;i++){const a=R()*PI*2,e=.12+R()*1.3;p.push(Math.cos(a)*Math.cos(e)*110,Math.sin(e)*110,Math.sin(a)*Math.cos(e)*110)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  SKY.stars=new T.Points(g,new T.PointsMaterial({color:0xdfe8ff,size:1.6,sizeAttenuation:false,fog:false,transparent:true,opacity:.8}));sc.add(SKY.stars);
  const m=new T.Mesh(new T.CircleGeometry(5,28),new T.MeshBasicMaterial({color:0xfff3d0,fog:false}));m.position.set(-52,58,-72);m.lookAt(0,0,0);sc.add(m);SKY.moon=m;const mg=SKY.mg=glow(-51,57,-70,30,0xb9ccff,.45);mg.material.fog=false;
}

export {
  canvasTex, glow, glowT, lamps, SKY,
};
