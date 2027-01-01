// Round 1: the street, houses, sari-sari store, court and chickens.
import {
  batch, blocked, BX, BZ, canvasTex, ci, cj, glow, glowM, glowT, GX, hyp, L, lamps, lerp, litM, nyG, P, PI, pick, R,
  ren, sc, sees, sign, solid, star, T, W, XL, XW,
} from '../all.js';

/* ---------- barangay ---------- */
const n0_=sc.children.length;
{ // ground
  const t=canvasTex(1536,1697,(g,w,h)=>{const X=x=>(x+BX)/(2*BX)*w,Z=z=>(z+BZ)/(2*BZ)*h,s=w/(2*BX);
    g.fillStyle='#6d5a48';g.fillRect(0,0,w,h);
    for(let i=0;i<2600;i++){g.fillStyle=pick(['#5e4c3c','#7a6653','#54503a','#66583f']);g.globalAlpha=.5;const r=2+R()*9;g.fillRect(R()*w,R()*h,r,r*.6)}
    g.globalAlpha=1;g.fillStyle='#737780';g.fillRect(X(-3.2),0,s*6.4,h);g.fillStyle='#8d8f93';g.fillRect(X(-3.4),0,s*.25,h);g.fillRect(X(3.15),0,s*.25,h);
    for(let i=0;i<500;i++){g.fillStyle=pick(['#6a6e77','#7d818a']);g.fillRect(X(-3+R()*5.8),R()*h,6,4)}
    g.strokeStyle='#585c65';g.lineWidth=3;for(let z=-20;z<21;z+=4){g.beginPath();g.moveTo(X(-3.2),Z(z));g.lineTo(X(3.2),Z(z));g.stroke()}
    // gutters, cracks, patches, leaves
    for(const x of[-3.55,3.4]){g.fillStyle='#3c3f46';g.fillRect(X(x),0,s*.16,h);for(let z=-20;z<21;z+=1.3){g.fillStyle='#5d6067';g.fillRect(X(x),Z(z),s*.16,s*.9)}}
    for(let i=0;i<26;i++){let x=X(-3+R()*6),y=R()*h;g.strokeStyle='#4b4e56';g.lineWidth=1.6;g.beginPath();g.moveTo(x,y);for(let k=0;k<6;k++){x+=(R()-.5)*46;y+=(R()-.3)*40;g.lineTo(x,y)}g.stroke()}
    for(let i=0;i<9;i++){g.fillStyle=pick(['#656974','#7f838b','#5c606a']);g.globalAlpha=.6;g.fillRect(X(-2.8+R()*4.6),R()*h,s*(.5+R()*1.2),s*(.4+R()))}g.globalAlpha=1;
    for(let i=0;i<900;i++){const x=R()*w;g.fillStyle=Math.abs(x-w/2)<s*3.3?pick(['#8f6b3e','#a08048','#5f6a45']):pick(['#4f6a3c','#5f7a45','#8f6b3e','#3f5632']);g.globalAlpha=.75;g.save();g.translate(x,R()*h);g.rotate(R()*7);g.fillRect(0,0,5,2.4);g.restore()}g.globalAlpha=1;
    g.strokeStyle='#d8d4c4';g.lineWidth=3;g.font='bold 24px sans-serif';g.fillStyle='#d8d4c4';[[0,0],[0,1],[-.5,2],[.5,2],[0,3],[-.5,4],[.5,4],[0,5]].forEach(([a,b],i)=>{g.strokeRect(X(-1.4+a*.62),Z(-1.6-b*.62),s*.62,s*.62);g.fillText(i+1,X(-1.2+a*.62),Z(-1.18-b*.62))}); // piko
    g.fillStyle='#50535b';g.beginPath();g.arc(X(1.4),Z(4.2),s*.42,0,7);g.fill();g.strokeStyle='#7d8088';g.lineWidth=4;g.stroke();for(let i=-2;i<3;i++){g.beginPath();g.moveTo(X(1.1),Z(4.2+i*.12));g.lineTo(X(1.7),Z(4.2+i*.12));g.stroke()}
    g.strokeStyle='#e8e4d0';g.lineWidth=7;g.strokeRect(X(-1.8),Z(15),s*3.6,s*6);g.beginPath();g.arc(X(0),Z(15),s*1.8,PI,0);g.stroke();
    for(const[a,b,r]of[[-1.6,4,1.1],[1.9,-9,.9],[-16,1,1.2]]){g.fillStyle='#3d5570';g.beginPath();g.ellipse(X(a),Z(b),r*s,r*s*.55,.4,0,7);g.fill()}});
  const m=new T.Mesh(new T.PlaneGeometry(BX*2,BZ*2),new T.MeshLambertMaterial({map:t}));m.rotation.x=-PI/2;m.receiveShadow=true;sc.add(m);
  const o=new T.Mesh(new T.PlaneGeometry(240,240),new T.MeshLambertMaterial({color:0x2a3436}));o.rotation.x=-PI/2;o.position.y=-.06;sc.add(o);
}
const houses=[],doors=[],hides=[],npcs=[];
const DEF=[ // side, z, wall, trim, roof, name, lit, locked
 [-1,13,'#7fb3a8','#3c6e71','#8f3b34','Bahay mo',1,0],[-1,0,'#e6b8a2','#a4574a','#5b7553','Lola Ising',1,1],[-1,-13,'#ecd58c','#b5762f','#7d3f58','Ninong Ed',1,1],
 [1,13,'#a9c0de','#43618f','#94602f','Mang Berto',1,1],[1,0,'#8a8d88','#5a5f5c','#565a63','Bakante',0,0],[1,-13,'#d99aae','#8f4763','#3f6c86','Jun',1,1]];
DEF.forEach(([s,cz,wall,trim,roof,name,lit,locked],id)=>{
  const cx=s*9.5,X=u=>cx-s*u,h={id,name,s,cx,cz,locked0:!!locked,lit,X,Z:v=>cz+v};houses.push(h);
  const wl=(u,v,w,d,see=true)=>{ // two-tone wall
    W.box(X(u),.5,cz+v,w,1,d,trim);W.box(X(u),2,cz+v,w,2,d,wall);solid(X(u),cz+v,w,d,see)};
  wl(4.5,-2.35,.2,3.3);wl(4.5,2.35,.2,3.3);                    // front, door gap -0.7..0.7
  wl(-4.5,-1.4,.2,5.2);wl(-4.5,3.3,.2,1.4);                    // back, door gap 1.2..2.6
  wl(0,-4,9.2,.2);wl(0,4,9.2,.2);wl(-.5,-1.7,.16,4.6);         // sides, partition
  W.box(X(4.5),2.65,cz,.2,.7,1.4,wall);W.box(X(-4.5),2.65,cz+1.9,.2,.7,1.4,wall);
  W.box(cx,.02,cz,9,.04,8,'#8a5f45');W.box(cx,3.02,cz,9.1,.05,8.1,'#6b4a38');
  for(let v=-3.5;v<4;v+=1)W.box(cx,.045,cz+v,8.9,.012,.04,'#6d4835');
  // roof
  const hw=5.3,rh=1.7,len=hyp(hw,rh),an=Math.atan2(rh,hw);
  for(const k of[1,-1]){W.box(cx+k*hw/2,3.05+rh/2,cz,len,.09,9.2,roof,0,0,-k*an);for(let v=-4.4;v<=4.5;v+=.63)W.box(cx+k*hw/2,3.12+rh/2,cz+v,len,.07,.12,roof,0,0,-k*an)}
  for(const k of[1,-1])W.tri([cx-4.6,3.02,cz+k*4.02],[cx+4.6,3.02,cz+k*4.02],[cx,3.02+rh*.88,cz+k*4.02],wall);
  // windows
  for(const v of[-2.4,2.4])for(const k of[.12,-.12]){const o=X(4.5+k);W.box(o,1.75,cz+v,.05,1.25,1.7,trim);for(let i=0;i<5;i++)(lit?L:W).box(X(4.5+k*1.25),1.32+i*.22,cz+v,.03,.17,1.45,lit?'#e9a04c':'#39424d',0,0,.25)}
  // furniture
  W.box(X(-3.25),.42,cz-3.15,2.1,.12,1.5,'#7a5236');W.box(X(-3.25),.56,cz-3.15,2.05,.18,1.45,id%2?'#b7485b':'#4f7cac');W.box(X(-4),.7,cz-3.15,.5,.14,1,'#f2e6d0');W.box(X(-4.28),.6,cz-3.15,.08,1.1,1.5,'#5e3d28');
  for(const a of[-4.2,-2.3])for(const b of[-3.8,-2.5])W.box(X(a),.18,cz+b,.1,.36,.1,'#5e3d28');solid(X(-3.25),cz-3.15,2.1,1.5,false);
  const cab=(u,v,w,d,ou,ov)=>{const c='#6f4529';W.box(X(u),1.05,cz+v,w,2.1,d,c);const fx=X(u+Math.sign(ou-u)*(Math.abs(ou-u)>.5?w/2+.02:0)),fz=cz+v+(Math.abs(ov-v)>.5?Math.sign(ov-v)*(d/2+.02):0),al=w>d;
    for(const k of[-.29,.29]){W.box(al?X(u)+k:fx,1.05,al?fz:cz+v+k,al?.52:.04,1.9,al?.04:.52,'#94603a');W.box(al?X(u)+k*.25:fx+(X(ou)>X(u)?.04:-.04),1.05,al?fz+Math.sign(ov-v)*.04:cz+v+k*.25,.06,.2,.06,'#e6c56a')}
    solid(X(u),cz+v,w,d,true);hides.push({t:'cab',n:'aparador',x:X(u),z:cz+v,ox:X(ou),oz:cz+ov,y:1.45,h:id})};
  cab(1.6,3.6,1.2,.6,1.6,2.6);cab(-.95,-1.4,.6,1.2,-1.9,-1.4);
  hides.push({t:'bed',n:'ilalim ng kama',x:X(-3.1),z:cz-2.9,ox:X(-3.1),oz:cz-1.9,y:.24,h:id});
  W.box(X(1.8),.76,cz-2.8,1.3,.08,1,'#9b6b43');for(const a of[1.25,2.35])for(const b of[-3.2,-2.4])W.box(X(a),.37,cz+b,.08,.74,.08,'#7a5236');solid(X(1.8),cz-2.8,1.3,1,false);
  if(lit){L.cyl(X(2.1),.9,cz-2.9,.04,.05,.18,'#fff0c9');L.ball(X(2.1),1.04,cz-2.9,.045,'#ffb347');glow(X(2.1),1.06,cz-2.9,1.5,0xff9d45,.55);for(const v of[-2.4,2.4])glow(X(4.75),1.75,cz+v,3.2,0xff9340,.3)}
  W.box(X(.2),1.75,cz-4+.13,.9,.6,.03,'#e8dcc0');W.box(X(.2),1.75,cz-3.85,.75,.45,.02,pick(['#d62839','#3c6e71','#e9a04c'])); // calendar
  // doors
  const door=(u,v)=>{const g=new T.Group(),b=batch();b.box(0,1.12,.68,.07,2.24,1.36,trim);b.box(.05,1.6,.68,.03,.7,1,wall);b.box(.05,.6,.68,.03,.7,1,wall);b.ball(.08,1.05,1.2,.05,'#e6c56a',6);b.ball(-.08,1.05,1.2,.05,'#e6c56a',6);g.add(b.mesh());g.position.set(X(u),0,cz+v-.68);sc.add(g);
    const S=solid(X(u),cz+v,.14,1.4,true);S.door=true;doors.push({h,g,S,x:X(u),z:cz+v,o:0,dir:u>0?s:-s})};
  door(4.5,0);door(-4.5,1.9);
  sign(X(4.63),2.68,cz,-s*PI/2,1.5,.36,trim,'#fff4d6',[name]);
  if(lit){star(X(4.95),2.35,cz+3.4,.42,'#ff4d5a','#ffd84d',PI/2);nyG.push(glow(X(5.1),2.35,cz+3.4,2.4,0xff6a4d,.45))}
  W.box(X(4.9),.08,cz,.9,.16,1.7,'#8d8f93');
});
// boundary
for(const[x,z,w,d]of[[-BX,0,.3,BZ*2],[BX,0,.3,BZ*2],[0,-BZ,BX*2,.3],[0,BZ,BX*2,.3]]){W.box(x,1.2,z,w,2.4,d,'#7f8286');solid(x,z,w,d,true);const n=Math.max(w,d);for(let i=-n/2;i<n/2;i+=3)W.box(w<d?x:x+i,2.45,w<d?z+i:z,w<d?.42:.4,.2,w<d?.4:.42,'#64676c')}
{ // sari-sari store
  const z=-19.1;W.box(0,.55,z,5.4,1.1,3,'#c8323f');W.box(0,2.75,z,5.4,.7,3,'#c8323f');for(const x of[-2.5,2.5])W.box(x,1.8,z,.4,1.5,3,'#c8323f');W.box(0,1.8,z-1.2,5,1.5,.2,'#4b2f24');solid(0,z,5.4,3,true);solid(0,z+1.72,5.4,.44,false);
  W.box(0,1.14,z+1.5,5.2,.1,.7,'#a06a3f');W.box(0,3.25,z+1.2,6.2,.1,2.4,'#3f6c86',.18);
  for(let r=0;r<3;r++){W.box(0,1.3+r*.42,z-.9,4.6,.04,.4,'#a06a3f');for(let i=0;i<17;i++)W.box(-2.1+i*.26,1.46+r*.42,z-.85,.17,.26,.17,pick(['#ffd84d','#d62839','#4f9d69','#f2e6d0','#4f7cac','#e9a04c']))}
  for(let i=0;i<9;i++)for(let k=0;k<5;k++)W.box(-2.05+i*.51,2.28-k*.17,z+1.35,.2,.15,.02,['#ffd84d','#ff6b6b','#63c7b2','#f7a8c4','#7fb0ff'][(i*2+(k>4))%5]);
  for(let i=-5;i<=5;i++)W.box(i*.46,1.8,z+1.48,.025,1.25,.025,'#d9d9d9');
  L.cyl(1.7,1.3,z+1.4,.05,.06,.22,'#fff0c9');L.ball(1.7,1.46,z+1.4,.06,'#ffb347');
  sign(0,2.78,z+1.53,0,5.1,.66,'#ffd84d','#b0182b',["Tindahan ni Aling Maria"],1);sign(-1.6,.6,z+1.53,0,1.7,.72,'#fff7e0','#1c2b45',['Bawal utang ngayon.','Bukas, pwede.']);
  star(-3.2,2.9,z+1.7,.6,'#ff4d5a','#ffd84d');star(3.2,2.9,z+1.7,.6,'#57d0a4','#fff0c9');nyG.push(glow(-3.2,2.9,z+1.9,3.2,0xff6a4d,.5),glow(3.2,2.9,z+1.9,3.2,0x57e0b0,.4));glow(1.7,1.5,z+1.7,2.4,0xffa850,.6);
}
// court ring, tarp
W.cyl(0,1.7,20.3,.09,.11,3.4,'#cfd3d8');W.box(0,3.2,20.1,1.7,1.1,.07,'#f2efe6');W.box(0,3.05,20.05,.6,.42,.04,'#d62839');W.cyl(0,2.85,19.75,.27,.27,.04,'#ff7a33');solid(0,20.3,.4,.4,false);
const tarp=[sign(-10,1.45,-20.8,0,6,1.5,'#fff4d6','#b0182b',['Brgy. Maligaya','Manigong Bagong Taon!'])];
// posts, wires, banderitas
{const pts=[];for(const z of[-15,-5.8,6.4,16.8])for(const s of[-1,1]){if((z>0)===(s>0)){W.cyl(s*4.2,3.2,z+.9,.1,.14,6.4,'#6b5a4a');W.box(s*4.2,5.8,z+.9,1.5,.12,.12,'#54473a');solid(s*4.2,z+.9,.3,.3,false);W.box(s*3.7,5,z+.9,1.1,.07,.07,'#54473a');W.cyl(s*3.2,4.9,z+.9,.1,.26,.2,'#cfd3d8');const l=glow(s*3.2,4.75,z+.9,3.6,0xfff0c0,.9);lamps.push(l);const f=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshBasicMaterial({map:glowT,color:0xffdf9a,transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false}));f.rotation.x=-PI/2;f.position.set(s*3,.03,z+.9);sc.add(f);lamps.push(f)}}
 const line=(a,b,sag)=>{for(let i=0;i<12;i++)for(const k of[i,i+1]){const t=k/12;pts.push(lerp(a[0],b[0],t),lerp(a[1],b[1],t)-Math.sin(t*PI)*sag,lerp(a[2],b[2],t))}};
 for(const o of[-.6,0,.6]){line([-4.2+o,5.9,-14.1],[-4.2+o,5.9,-4.9],.6);line([-4.2+o,5.9,-4.9],[4.2+o,5.9,7.3],.8);line([4.2+o,5.9,7.3],[4.2+o,5.9,17.7],.6)}
 const cs=['#d62839','#ffd84d','#57d0a4','#7fb0ff','#f2efe6'];
 for(let z=-14;z<=18;z+=4){const a=[-5,3.6,z],b=[5,3.6,z+1.4];line(a,b,.5);for(let i=1;i<20;i++){const t=i/20,x=lerp(-5,5,t),y=3.6-Math.sin(t*PI)*.5,q=z+1.4*t;XW.tri([x-.17,y,q],[x+.17,y,q],[x,y-.36,q],cs[(i+z+40)%5]);}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));sc.add(new T.LineSegments(g,new T.LineBasicMaterial({color:0x0c1220})))}
// tricycle (hide)
{const x=4.1,z=-6.6;W.box(x-.25,.75,z,1.1,.9,1.7,'#2f8f6b');W.box(x-.25,1.75,z,1.25,.1,1.9,'#ffd84d');W.box(x-.25,1.45,z-.8,1.1,.6,.05,'#cfe3ea');for(const a of[-.75,.75])W.box(x+.25,1.4,z+a,.05,.7,.05,'#cfd3d8');W.box(x+.7,.7,z,.25,.3,1.5,'#d62839');W.box(x+.7,.95,z+.2,.3,.14,.9,'#1e1e22');W.box(x+.7,1.15,z-.6,.7,.05,.05,'#cfd3d8');
 for(const[a,b]of[[.7,-.8],[.7,.8],[-.75,.1]])W.cyl(x+a,.3,z+b,.3,.3,.12,'#17171b',0,0,PI/2,12);solid(x,z,1.8,2,false);hides.push({t:'cab',n:'loob ng tricycle',x:x-.3,z,ox:x-1.6,oz:z,y:1.25})}
// drum, bananas
{const d=(x,z,c)=>{W.cyl(x,.55,z,.42,.42,1.1,c,0,0,0,14);for(const y of[.35,.75])W.cyl(x,y,z,.44,.44,.05,'#1b2c4a',0,0,0,14);solid(x,z,.8,.8,false)};d(-17.3,-6.5,'#2f6fb0');d(-17.3,-7.5,'#2f6fb0');hides.push({t:'cab',n:'loob ng drum',x:-17.3,z:-6.5,ox:-16.1,oz:-6.5,y:.95});d(17.4,-11,'#b0672f')
 const ban=(x,z)=>{for(let k=0;k<3;k++){const a=k*2.1,px=x+Math.cos(a)*.5,pz=z+Math.sin(a)*.5;W.cyl(px,1.1,pz,.12,.18,2.2,'#7a8a4a');for(let i=0;i<7;i++){const q=i*.9+k,l=1.5,c=i%2?'#4f9d50':'#3c8245',x1=px+Math.cos(q)*l*.55,z1=pz+Math.sin(q)*l*.55,x2=px+Math.cos(q)*l*1.15,z2=pz+Math.sin(q)*l*1.15,sx=-Math.sin(q)*.28,sz=Math.cos(q)*.28;W.tri([px,2.15,pz],[x1+sx,2.7,z1+sz],[x1-sx,2.7,z1-sz],c);W.tri([x1+sx,2.7,z1+sz],[x1-sx,2.7,z1-sz],[x2,1.75,z2],c)}}};
 ban(17,6.4);solid(17,6.4,1.3,1.3,false);hides.push({t:'puno',n:'likod ng saging',x:17,z:6.4,ox:15.6,oz:6.4,y:1.4});ban(-17.4,18.6);solid(-17.4,18.6,1.2,1.2,false);ban(17.4,18.8);solid(17.4,18.8,1.2,1.2,false);ban(17.2,-19);solid(17.2,-19,1.2,1.2,false)}
// sampay
for(const[x0,x1,z]of[[-13.5,-6,6.6],[6.5,13,-6.5]]){for(const x of[x0,x1]){W.cyl(x,1.05,z,.05,.05,2.1,'#a08a6a');solid(x,z,.15,.15,false)}W.box((x0+x1)/2,2,z,x1-x0,.02,.02,'#dfe3e8');let x=x0+.7;while(x<x1-.8){const w=.55+R()*.5,h=.6+R()*.5;W.box(x+w/2,2-h/2,z,w,h,.03,pick(['#f2efe6','#ff8fa3','#7fb0ff','#ffd84d','#9ad0b0','#c77dbb']));x+=w+.15}}
// neighborhood silhouettes and coconuts outside
for(let i=0;i<34;i++){const a=i/34*PI*2,r=30+R()*12,x=Math.cos(a)*r,z=Math.sin(a)*(r+3),h=3+R()*4;if(i%3){W.box(x,h/2,z,5+R()*4,h,5+R()*3,'#26344c',0,a);if(R()<.5)L.box(x*.9,h*.45,z*.9,.7,.6,.1,'#d98f45',0,PI/2-a)}else{const H=8+R()*4;W.cyl(x,H/2,z,.16,.28,H,'#2c3a3c',0,0,.06);for(let k=0;k<8;k++){const q=k*.785,l=3;W.tri([x,H,z],[x+Math.cos(q)*l*.6-Math.sin(q)*.4,H+.7,z+Math.sin(q)*l*.6+Math.cos(q)*.4],[x+Math.cos(q)*l,H-.7,z+Math.sin(q)*l],'#25463c')}}}
W.box(-13,7,-46,5,14,5,'#2c3a55');W.box(-13,15,-46,.3,3,.3,'#4a5876');W.box(-13,15.4,-46,1.4,.3,.3,'#4a5876');
const bulbP=[],bulbC=[];
{ // everything here is baked into the world mesh, so it costs almost nothing per frame
  const AT=(x,z,ry)=>(u,y,v,w,h,d,c,rx,rz)=>W.put(new T.BoxGeometry(w,h,d),c,x+u*Math.cos(ry)+v*Math.sin(ry),y,z-u*Math.sin(ry)+v*Math.cos(ry),rx||0,ry,rz||0,0);
  const leaf=(x,y,z,a,l,w,c,up=.5)=>{const ca=Math.cos(a),sa=Math.sin(a);W.tri([x,y,z],[x+ca*l*.55-sa*w,y+l*up,z+sa*l*.55+ca*w],[x+ca*l*.55+sa*w,y+l*up,z+sa*l*.55-ca*w],c);W.tri([x+ca*l*.55-sa*w,y+l*up,z+sa*l*.55+ca*w],[x+ca*l*.55+sa*w,y+l*up,z+sa*l*.55-ca*w],[x+ca*l,y+l*up*.7,z+sa*l],c)};
  const GR=['#3f7a42','#4f9d50','#5fae4c','#357046'];
  const pot=(x,z,c='#b5562f',f)=>{solid(x,z,.36,.36,false);W.cyl(x,.17,z,.2,.14,.34,c,0,0,0,10);W.cyl(x,.35,z,.22,.22,.05,c,0,0,0,10);W.cyl(x,.36,z,.18,.18,.03,'#3a2a20',0,0,0,10);for(let i=0;i<9;i++)leaf(x,.36,z,i*.7+R(),.42+R()*.25,.07,pick(GR),.9);if(f)for(let i=0;i<4;i++)W.ball(x+(R()-.5)*.4,.75+R()*.2,z+(R()-.5)*.4,.065,f,6)};
  const tuft=(x,z,k=1)=>{for(let i=0;i<4;i++)leaf(x+(R()-.5)*.2,0,z+(R()-.5)*.2,R()*7,(.2+R()*.22)*k,.03,pick(GR),1.1)};
  const bush=(x,z,k=1)=>{solid(x,z,.6*k,.5*k,false);for(let i=0;i<5;i++)W.ball(x+(R()-.5)*.8*k,.25+R()*.45*k,z+(R()-.5)*.6*k,(.28+R()*.16)*k,pick(GR),5);for(let i=0;i<5;i++)W.ball(x+(R()-.5)*1*k,.5+R()*.4*k,z+(R()-.5)*.8*k,.07,pick(['#ff5f7e','#ffd84d','#ff9ec4']),4)};
  const chair=(x,z,ry,c='#f2efe6')=>{solid(x,z,.46,.46,false);const b=AT(x,z,ry);b(0,.42,0,.44,.05,.42,c);b(0,.74,-.19,.44,.5,.04,c);for(const u of[-.19,.19]){for(const v of[-.17,.17])b(u,.2,v,.05,.42,.05,c);b(u,.6,0,.05,.04,.36,c);b(u,.5,.16,.04,.2,.04,c)}};
  const gallon=(x,z)=>{solid(x,z,.32,.32,false);W.cyl(x,.24,z,.16,.16,.42,'#4f9fd8',0,0,0,12);W.cyl(x,.49,z,.06,.14,.1,'#4f9fd8',0,0,0,12);W.cyl(x,.56,z,.05,.05,.05,'#f2efe6',0,0,0,8)};
  const crate=(x,z,n,c)=>{solid(x,z,.56,.4,false);for(let k=0;k<n;k++){W.box(x,.16+k*.32,z,.56,.3,.4,c);for(let i=0;i<8;i++)W.cyl(x-.2+(i%4)*.133,.35+k*.32,z-.09+(i>3)*.18,.035,.045,.12,i%3?'#5a2a18':'#2f7a4a',0,0,0,6)}};
  const lpg=(x,z,c)=>{solid(x,z,.38,.38,false);W.cyl(x,.28,z,.19,.19,.42,c,0,0,0,12);W.ball(x,.5,z,.18,c,10);W.cyl(x,.68,z,.1,.1,.1,'#cfd3d8',0,0,0,8)};
  const tire=(x,y,z,rx=PI/2)=>W.put(new T.TorusGeometry(.27,.095,6,10),'#1b1b20',x,y,z,rx,0,0,0);
  const bike=(x,z,ry,c)=>{solid(x,z,.34,1.35,false);const b=AT(x,z,ry),cr=Math.cos(ry),sr=Math.sin(ry);for(const u of[-.5,.5])W.put(new T.TorusGeometry(.3,.03,4,12),'#17171b',x+u*cr,.32,z-u*sr,0,ry,0,0);b(0,.6,0,.7,.05,.05,c);b(-.2,.47,0,.05,.42,.05,c,0,.5);b(.2,.47,0,.05,.45,.05,c,0,-.4);b(-.28,.78,0,.24,.06,.13,'#222');b(.42,.72,0,.05,.42,.05,c,0,.25);b(.36,.94,0,.05,.05,.46,'#cfd3d8')};
  // houses: roof weights, eaves, window grills, plants, decor
  houses.forEach((h,id)=>{const X=h.X,z=h.cz,w1=DEF[id][3];
    for(const v of[-2.4,2.4]){for(let i=0;i<7;i++)W.box(X(4.75),1.75,z+v-.72+i*.24,.03,1.3,.03,'#d9d4c8');for(const y of[1.12,1.75,2.38])W.box(X(4.75),y,z+v,.04,.05,1.6,'#d9d4c8');W.box(X(4.85),1.02,z+v,.34,.08,1.8,w1);W.box(X(4.95),2.52,z+v,.6,.05,1.9,DEF[id][4],0,0,h.s*.25)}
    for(let i=0;i<3;i++)tire(X(-2.6+i*2.4),3.05+1.7*(1-Math.abs(-2.6+i*2.4)/5.3)+.16,z-2.4+i*2.1);W.box(X(1.2),4.55,z+3,.4,.2,.2,'#8a8d92');
    W.cyl(X(-1.6),5.4,z-3.2,.02,.02,1.7,'#9aa0a8',0,0,0,5);for(let k=0;k<4;k++)W.box(X(-1.6),5.7+k*.13,z-3.2,.7-k*.12,.02,.02,'#9aa0a8');
    W.box(X(4.62),3.0,z,.1,.16,9,'#e8e0cc');for(let v=-4.4;v<4.5;v+=.36){bulbP.push(X(5.35),2.93+Math.sin(v*3)*.05,z+v);bulbC.push((v*10|0)&3)}
    pot(X(5.1),z-1.35,'#b5562f',id%2?'#ff5f7e':0);pot(X(5.1),z+1.35,id%2?'#4f7cac':'#b5562f',id%2?0:'#ffd84d');if(id!=0&&id!=3)pot(X(5.15),z-3.9,'#8a8d92','#ff9ec4');
    lpg(X(-4.95),z-.2,pick(['#2f6fb0','#c8323f']));for(let i=0;i<3;i++)bush(X(-5.1),z-3.4+i*.9,.6);
    if(id%2)for(let a=0;a<9;a++)for(let b=0;b<8;b++)if((a+b)%2)W.box(h.cx-4+a,.05,z-3.5+b,1,.02,1,'#e9dfc8');
    // the giant spoon and fork every sala needs, a framed print and an electric fan
    const px=X(-.38);for(const k of[0,1]){const q=z-2.95+k*.42;W.box(px,1.65,q,.04,.75,.07,'#8a5a30');if(k)for(const o of[-.07,0,.07])W.box(px,2.14,q+o,.04,.3,.035,'#8a5a30');else W.put(new T.SphereGeometry(.14,8,8),'#8a5a30',px,2.12,q,0,0,0,0)}
    W.box(px,1.85,z-.9,.05,.62,.95,'#6b4028');W.box(px+h.s*-.03,1.85,z-.9,.03,.5,.82,pick(['#8fb7c9','#d9b26a','#9ac08a']));
    const fx=X(3.95),fz=z-3.55;solid(fx,fz,.42,.42,false);W.cyl(fx,.04,fz,.2,.22,.07,'#f2efe6',0,0,0,12);W.cyl(fx,.55,fz,.025,.025,1,'#f2efe6',0,0,0,6);W.put(new T.TorusGeometry(.24,.02,6,18),'#4f9fd8',fx,1.15,fz+.08,0,0,0,0);for(let i=0;i<4;i++)W.box(fx+Math.cos(i*1.57+.5)*.1,1.15+Math.sin(i*1.57+.5)*.1,fz+.07,.2,.09,.015,'#7fc4ee',0,0,i*1.57+.5)});
  // store: striped awning, gallons, crates, signs
  for(let i=0;i<12;i++)W.box(-2.85+i*.518,3.5,-17.1,.5,.05,1.4,i%2?'#d62839':'#fff4d6',.2);for(let i=0;i<12;i++)W.box(-2.85+i*.518,3.24,-16.42,.5,.24,.03,i%2?'#d62839':'#fff4d6');
  gallon(-3.05,-17.5);gallon(-3.4,-17.7);gallon(-3.1,-17.9);crate(3.3,-17.6,3,'#c8323f');crate(3.4,-18.2,2,'#e0a030');for(let i=0;i<5;i++){W.cyl(-.9+i*.34,1.31,-17.5,.1,.1,.24,'#dfeef2',0,0,0,10);W.cyl(-.9+i*.34,1.27,-17.5,.085,.085,.15,pick(['#ff8fb5','#ffd84d','#7dd16a','#e9803f']),0,0,0,10);W.cyl(-.9+i*.34,1.45,-17.5,.1,.1,.04,'#d62839',0,0,0,10)}
  sign(1.5,.6,-17.56,0,1.6,.6,'#1c5fa8','#ffffff',['ICE TUBIG','YELO  LOAD']);for(let i=0;i<16;i++){bulbP.push(-3+i*.4,3.08,-16.4);bulbC.push(i&3)}
  sign(18.78,1.35,-1.2,-PI/2,2.6,.6,'#f2efe6','#b0182b',['BAWAL UMIHI DITO']);sign(-18.78,1.35,10.5,PI/2,2.2,.62,'#ffd84d','#1c2b45',['MAG-INGAT SA ASO','(at kay Aling Maria)']);sign(-5.13,1.5,-9.0+4.8,PI/2,.62,.8,'#fffbe8','#1c2b45',['HANAP:','May utang','kay Aling Maria']);
  // life on the street
  {const b=AT(4.35,17.4,0);b(0,.7,0,.9,.05,.9,'#f2efe6');for(const u of[-.38,.38])for(const v of[-.38,.38])b(u,.35,v,.06,.7,.06,'#f2efe6');for(let i=0;i<16;i++)b(-.21+(i%4)*.14,.735,-.21+(i>>2)*.14,.14,.02,.14,(i+(i>>2))%2?'#2a2018':'#e6c890');for(let i=0;i<6;i++)W.cyl(4.1+R()*.5,.78,17.15+R()*.5,.04,.05,.09,i%2?'#d62839':'#222',0,0,0,8);solid(4.35,17.4,.9,.9,false);chair(4.35,18.4,PI);chair(4.45,16.55,0,'#4f9d69')}
  {const x=-4.1,z=-6.1,b=AT(x,z,PI/2);b(0,.72,0,1.3,.62,.7,'#ffd84d');b(0,.72,.36,1.32,.18,.02,'#d62839');b(0,.52,.36,1.32,.1,.02,'#4f9fd8');b(0,1.05,0,1.36,.06,.76,'#fff4d6');for(const u of[-.4,0,.4]){W.cyl(x,1.14,z+u,.13,.13,.14,'#cfd6de',0,0,0,10);W.ball(x,1.24,z+u,.07,'#8a939c',6)}for(const u of[-.4,.4])W.put(new T.TorusGeometry(.26,.04,6,14),'#1b1b20',x+.37,.3,z+u,0,PI/2,0,0);W.cyl(x,1.75,z,.025,.025,1.5,'#e8e0cc',0,0,0,6);for(let i=0;i<8;i++){const a=i*PI/4,q=(i+1)*PI/4;W.tri([x,2.75,z],[x+Math.cos(a)*1.1,2.4,z+Math.sin(a)*1.1],[x+Math.cos(q)*1.1,2.4,z+Math.sin(q)*1.1],i%2?'#ff5f7e':'#fff4d6')}solid(x,z,.8,1.35,false)}
  bike(4.75,2.9,PI/2,'#2f8f6b');chair(-4.7,3.3,PI/2,'#4f7cac');chair(4.65,-15.9,-PI/2);solid(-4.68,8.32,.7,.7,false);tire(-4.7,.12,8.3);tire(-4.65,.32,8.35);
  {const x=-4.72,z=-10.9;solid(x,z,.46,.78,true);W.box(x,.75,z,.42,1.5,.75,'#26262e');W.box(x+.22,1.1,z,.02,.5,.6,'#1c5fa8');W.box(x+.22,.45,z,.02,.5,.5,'#4a4a55');for(const q of[-.13,.13])W.put(new T.CylinderGeometry(.1,.1,.03,12),'#111',x+.235,.45,z+q,0,0,PI/2,0);L.box(x+.235,1.1,z,.005,.05,.4,'#ff8fd0')} // videoke
  for(const[x,z,c]of[[-4.6,-4.6,'#3c7a4a'],[4.65,8.6,'#4a4f58'],[4.6,-4.4,'#3c7a4a']]){solid(x,z,.54,.54,false);W.cyl(x,.4,z,.26,.22,.75,c,0,0,0,12);W.cyl(x,.8,z,.28,.28,.06,c,0,0,0,12);W.ball(x+.45,.17,z+.1,.2,'#1d1f25',7)}
  // sleeping askal and a cat on the wall
  {const x=4.15,z=12.2;W.put(new T.SphereGeometry(.24,9,7),'#c08a50',x,.17,z,0,0,0,.6);W.put(new T.SphereGeometry(.2,9,7),'#c08a50',x,.16,z+.24,0,0,0,.6);W.ball(x+.05,.18,z+.48,.14,'#d29c60',8);W.box(x+.08,.13,z+.62,.09,.07,.12,'#a8733f');for(const q of[-.09,.12])W.box(x+q,.3,z+.46,.05,.1,.03,'#8a5a30',0,0,q*3);W.box(x-.2,.08,z-.12,.05,.05,.34,'#c08a50',0,.8)}
  {const x=18.95,z=-3.4;W.put(new T.SphereGeometry(.17,8,7),'#e9803f',x,2.72,z,0,0,0,.6);W.ball(x-.02,2.95,z+.1,.12,'#e9803f',8);for(const q of[-.06,.06])W.tri([x+q-.04,3.03,z+.1],[x+q+.04,3.03,z+.1],[x+q,3.13,z+.1],'#e9803f');for(const q of[-.045,.045])L.box(x-.12,2.97,z+.1+q,.02,.03,.03,'#d8ff6a')}
  // green edges, trees over the wall
  for(let z=-19;z<20;z+=1.7)for(const x of[-18.4,18.4])if(!hides.some(q=>hyp(q.x-x,q.z-z)<2.2))R()<.45?bush(x,z,.8):tuft(x,z,1.8);
  for(let i=0;i<230;i++){const x=(R()<.5?-1:1)*(5.4+R()*13),z=-20+R()*40;if(houses.some(q=>Math.abs(x-q.cx)<5&&Math.abs(z-q.cz)<4.5))continue;tuft(x,z)}
  for(let z=-20;z<21;z+=2.1)for(const x of[-3.75,3.75])if(R()<.6)tuft(x,z,.8);
  for(const[x,z]of[[-21,-9],[21.4,3],[-21.5,12],[21,-16],[-9,-23.5],[10,23.6],[-8,23.8]]){W.cyl(x,1.9,z,.2,.3,3.8,'#6b4d36',0,0,0,8);for(let i=0;i<8;i++)W.ball(x+(R()-.5)*3,4+R()*2.2,z+(R()-.5)*3,1+R()*.6,pick(['#2f5f3c','#3a7044','#28543a']),8)}
}
{for(const w of W.tiles(11,litM)){w.castShadow=w.receiveShadow=true;w.matrixAutoUpdate=false;sc.add(w)}sc.add(L.mesh(glowM));ren.shadowMap.needsUpdate=true}
const DK=[0,1,2,3,4].map(()=>{const g=new T.Group();g.visible=false;sc.add(g);return g});{const m=XW.mesh(litM);m.castShadow=true;DK[0].add(m,XL.mesh(glowM))}

const bulbs=(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(bulbP,3));g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(bulbP.length),3));const m=new T.Points(g,new T.PointsMaterial({map:glowT,size:.34,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));m.visible=false;sc.add(m);return m})();
const BC=[[1,.3,.3],[1,.85,.3],[.35,1,.6],[.45,.7,1]];let bk=0;
function twinkle(t){if(!bulbs.visible)return;const k=t*2.2|0;if(k==bk)return;bk=k;const c=bulbs.geometry.attributes.color;bulbC.forEach((q,i)=>{const on=(q+k)%4<2?1.25:.3,v=BC[q];c.setXYZ(i,v[0]*on,v[1]*on,v[2]*on)});c.needsUpdate=true}
// a few chickens that never read the room
const hens=[[-9,-6.2],[-8.2,-5.6],[9.6,6.8]].map(([x,z],i)=>{const b=batch(),c=i%2?'#c8642f':'#f2e6d0';b.put(new T.SphereGeometry(.15,8,6),c,0,.2,0,0,0,0,.6);b.box(0,.33,.12,.08,.16,.08,c);b.ball(0,.43,.14,.065,c,7);b.box(0,.42,.22,.03,.03,.07,'#ffb030');b.box(0,.51,.13,.02,.06,.09,'#d62839');b.box(0,.3,-.17,.03,.18,.12,i%2?'#3a2018':c,.5);for(const q of[-.05,.05])b.box(q,.05,0,.02,.12,.02,'#ffb030');const m=b.mesh();sc.add(m);return{m,x,z,hx:x,hz:z,a:R()*6,w:R()*2}});
const shown=o=>{const d=hyp(o.x-P.x,o.z-P.z);if(d<3)return true;const a=(o.z-P.z)/d*.55,b=-(o.x-P.x)/d*.55;return sees(P.x,P.z,o.x,o.z)||sees(P.x,P.z,o.x+a,o.z+b)||sees(P.x,P.z,o.x-a,o.z-b)};
function henTick(t,dt){if(!town.visible)return;for(const h of hens){h.w-=dt;const near=hyp(P.x-h.x,P.z-h.z)<2.2;if(near){h.a=Math.atan2(h.x-P.x,h.z-P.z);h.w=Math.max(h.w,.5);h.go=2.6}else if(h.w<0){h.w=1+R()*2.5;h.go=R()<.5?.5:0;h.a=hyp(h.x-h.hx,h.z-h.hz)>2?Math.atan2(h.hx-h.x,h.hz-h.z):R()*6.3}
  const nx=h.x+Math.sin(h.a)*h.go*dt,nz=h.z+Math.cos(h.a)*h.go*dt;if(!blocked[cj(nz)*GX+ci(nx)]){h.x=nx;h.z=nz}else h.a+=1.7;h.m.position.set(h.x,Math.abs(Math.sin(t*(h.go>1?17:8)))*h.go*.035,h.z);h.m.rotation.set(h.go?0:Math.max(0,Math.sin(t*5+h.hx))*.55,h.a,0)}}

const town=new T.Group();for(const o of sc.children.slice(n0_))if(!DK.includes(o))town.add(o);sc.add(town);   // the whole street, so a round in another place can switch it off

// other files change these with a function, because an import can only be read
function setBk(v) { return bk = v }

export {
  bulbs, DK, doors, hens, henTick, hides, houses, npcs, setBk, shown, tarp, town, twinkle,
};
