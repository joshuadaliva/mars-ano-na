// Your own hands and the flashlight.
import {
  A, cam, canvasTex, CC, clamp, DK, glow, guhit, hand, hyp, kamay, MK, mode, nm, PI, PY, ren, sc, SK, T,
} from '../all.js';

// studio-lit materials painted once on a small sphere: cheap and they look like real metal and skin
const matcap=f=>canvasTex(256,256,g=>{g.fillStyle='#000';g.fillRect(0,0,256,256);f(g,(x,y,r,...st)=>{const q=g.createRadialGradient(x,y,0,x,y,r);st.forEach((c,i)=>q.addColorStop(i/(st.length-1),c));g.fillStyle=q;g.fillRect(0,0,256,256)})});
const mcMetal=matcap((g,rad)=>{rad(110,96,190,'#4b5058','#24272d','#101216','#050608');g.save();g.translate(84,70);g.rotate(-.7);g.scale(1,.34);rad(0,0,62,'#ffffffee','#dfe8f588','#ffffff00');g.restore();g.save();g.translate(176,150);g.rotate(-.75);g.scale(1,.16);rad(0,0,80,'#9fb6d888','#7f96b833','#00000000');g.restore();g.lineWidth=9;g.strokeStyle='#6f8fc455';g.beginPath();g.arc(128,128,116,.1,1.5);g.stroke()});
const mcSteel=matcap((g,rad)=>{rad(104,88,200,'#e9eef4','#9aa4b0','#4a525d','#1b1f26');g.save();g.translate(88,70);g.rotate(-.7);g.scale(1,.3);rad(0,0,70,'#ffffff','#ffffff99','#ffffff00');g.restore()});
const mcSkin=matcap((g,rad)=>{rad(98,84,205,'#f2c39b','#d9a077','#b57550','#74432e','#40231a');g.save();g.translate(88,72);g.scale(1,.7);rad(0,0,58,'#fff0dc66','#ffe6cc00');g.restore();g.lineWidth=14;g.strokeStyle='#6f86b83a';g.beginPath();g.arc(128,128,112,0,1.7);g.stroke()});
const mcCloth=matcap((g,rad)=>rad(100,86,205,'#6d8fc4','#48699f','#2b426b','#141f36'));
const knurl=canvasTex(64,64,g=>{g.fillStyle='#808080';g.fillRect(0,0,64,64);g.lineWidth=5;for(const c of['#202020','#e8e8e8'])for(let i=-64;i<128;i+=16){g.strokeStyle=c;const o=c=='#202020'?0:5;g.beginPath();g.moveTo(i+o,0);g.lineTo(i+64+o,64);g.moveTo(i+64+o,0);g.lineTo(i+o,64);g.stroke()}});knurl.wrapS=knurl.wrapT=T.RepeatWrapping;knurl.repeat.set(9,4);
/* one continuous skin: capsules melted together, then meshed with surface nets */
function flesh(caps,lo,hi,h){const dm=[0,1,2].map(a=>Math.ceil((hi[a]-lo[a])/h)+1),[X,Y,Z]=dm,D=new Float32Array(X*Y*Z);
  const sd=(x,y,z)=>{let d=9;for(const c of caps){const[a,b,r0,r1,k]=c,ax=b[0]-a[0],ay=b[1]-a[1],az=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2],t=clamp((px*ax+py*ay+pz*az)/(ax*ax+ay*ay+az*az),0,1),q=Math.hypot(px-ax*t,py-ay*t,pz-az*t)-(r0+(r1-r0)*t),e=Math.max(k-Math.abs(d-q),0)/k;d=Math.min(d,q)-e*e*k*.25}return d};
  for(let k=0,n=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++)D[n++]=sd(lo[0]+i*h,lo[1]+j*h,lo[2]+k*h);
  const id=new Int32Array(X*Y*Z).fill(-1),P=[],N=[],I=[],at=(i,j,k)=>i+X*(j+Y*k),E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){const v=[];let m=0;for(let c=0;c<8;c++){const q=D[at(i+(c&1),j+(c>>1&1),k+(c>>2))];v.push(q);if(q<0)m++}if(!m||m==8)continue;let x=0,y=0,z=0,n=0;for(const[a,b]of E)if((v[a]<0)!=(v[b]<0)){const t=v[a]/(v[a]-v[b]);x+=(a&1)+((b&1)-(a&1))*t;y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;z+=(a>>2)+((b>>2)-(a>>2))*t;n++}
    const px=lo[0]+(i+x/n)*h,py=lo[1]+(j+y/n)*h,pz=lo[2]+(k+z/n)*h,e=h*.6;id[at(i,j,k)]=P.length/3;P.push(px,py,pz);const g=[sd(px+e,py,pz)-sd(px-e,py,pz),sd(px,py+e,pz)-sd(px,py-e,pz),sd(px,py,pz+e)-sd(px,py,pz-e)],l=Math.hypot(...g)||1;N.push(g[0]/l,g[1]/l,g[2]/l)}
  const quad=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return;f?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)};
  for(let k=1;k<Z-1;k++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const o=D[at(i,j,k)]<0;if(o!=(D[at(i+1,j,k)]<0))quad(id[at(i,j-1,k-1)],id[at(i,j,k-1)],id[at(i,j,k)],id[at(i,j-1,k)],o);if(o!=(D[at(i,j+1,k)]<0))quad(id[at(i-1,j,k-1)],id[at(i-1,j,k)],id[at(i,j,k)],id[at(i,j,k-1)],o);if(o!=(D[at(i,j,k+1)]<0))quad(id[at(i-1,j-1,k)],id[at(i,j-1,k)],id[at(i,j,k)],id[at(i-1,j,k)],o)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setIndex(I);return g}
const skinM=new T.MeshMatcapMaterial({matcap:mcSkin}),nailM=new T.MeshMatcapMaterial({matcap:mcSkin,color:0xffe9e0}),clothM=new T.MeshMatcapMaterial({matcap:mcCloth});
const nail=(p,x,y,z,rx,ry,rz,s=1)=>{const m=new T.Mesh(new T.SphereGeometry(1,10,7).scale(.0088*s,.0028,.0115*s),nailM);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);p.add(m)};
const cuff=(p,a,b,r0,r1)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),L=d.length(),m=new T.Mesh(new T.LatheGeometry([[r0*.86,.004],[r0,0],[r0*1.05,.012],[r0*1.0,.03],[r0*.96,.036],[r0*1.02,.05],[r1,L]].map(q=>new T.Vector2(q[0],q[1])),18),clothM);m.position.copy(A);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(m)};
// right hand closed around something hx wide and hy tall, lying along z; mirror x for the left
function fist(hx,hy){const c=[[[hx+.02,-.012,.05],[hx+.024,-.018,.125],.03,.031,.02],[[hx+.004,-hy-.012,.05],[hx+.008,-hy-.018,.13],.025,.027,.02]],fx=-hx-.0133,uy=-hy-.0213;
  for(let i=0;i<4;i++){const z=.028+i*.0315,k=[.96,1.04,1,.88][i];c.push([[hx+.018,uy+.0195,z],[hx-.014,uy,z-.003],.0165*k,.0155*k,.011],[[hx-.014,uy,z-.003],[fx+.0125,uy+.009,z-.005],.0155*k,.0142*k,.007],[[fx+.0125,uy+.009,z-.005],[fx,Math.min(-.0085,uy+.039),z-.004],.0142*k,.0122*k,.006])}
  c.push([[hx+.026,.0,.125],[hx+.015,hy*.6+.01,.082],.0225,.019,.02],[[hx+.015,hy*.6+.01,.082],[hx*.7,hy+.0153,.042],.0185,.0162,.01],[[hx*.7,hy+.0153,.042],[hx*.15,hy+.0145,.008],.0162,.0132,.008],[[hx+.024,-.022,.125],[hx+.036,-.044,.215],.034,.0285,.024],[[hx+.036,-.044,.215],[hx+.072,-.108,.52],.0285,.043,.02]);return c}
// your hands are drawn after everything else, in a small scene of their own: no wall can cut into them
const hs=new T.Scene(),hc=new T.PerspectiveCamera(70,1,.02,6);hs.add(hc);
function draw(){if(CC&&DK[4].visible)CC.draw();if(MK&&DK[1].visible)MK.draw();if(SK&&DK[2].visible)SK.draw();if(PY&&DK[3].visible)PY.draw();if(nm.visible&&mode!='caught'&&hyp(A.x-cam.position.x,A.z-cam.position.z)<11)kamay();ren.render(sc,cam);if(!vm.visible&&!hand.visible&&!guhit.m.visible)return;hc.fov=cam.fov;hc.aspect=cam.aspect;hc.updateProjectionMatrix();ren.autoClear=false;ren.clearDepth();ren.render(hs,hc);ren.autoClear=true}
const vm=(()=>{const g=new T.Group(),torchG=new T.Group(),black=new T.MeshMatcapMaterial({matcap:mcMetal}),grip=new T.MeshMatcapMaterial({matcap:mcMetal,bumpMap:knurl,bumpScale:.0016,color:0xd8d8d8}),steel=new T.MeshMatcapMaterial({matcap:mcSteel}),rub=new T.MeshMatcapMaterial({matcap:mcMetal,color:0x8a8a8a});
  const turn=(pts,m,n=28)=>{const q=new T.Mesh(new T.LatheGeometry(pts.map(v=>new T.Vector2(v[0],v[1]*(v[1]<0?.7:.66))),n),m);q.rotation.x=-PI/2;torchG.add(q);return q};
  // aluminium body, profile runs from the tail to the lens
  turn([[0,-.232],[.017,-.232],[.0215,-.229],[.0235,-.223],[.0235,-.214]],rub);turn([[.0235,-.214],[.0268,-.211],[.0268,-.186],[.0252,-.183]],black);turn([[.0252,-.183],[.0262,-.181],[.0262,-.178],[.0252,-.176]],steel);
  turn([[.0252,-.176],[.0258,-.173],[.0258,.02],[.0252,.023]],grip,32);turn([[.0252,.023],[.0275,.026],[.0275,.034],[.0262,.037],[.0262,.078],[.0275,.081],[.0275,.087],[.0265,.09]],black);
  turn([[.0265,.09],[.0285,.1],[.036,.122],[.0425,.136],[.0445,.144],[.0445,.158],[.0428,.16],[.0428,.164],[.0445,.166],[.0445,.176]],black,32);turn([[.0445,.176],[.0462,.178],[.0462,.187],[.0445,.19],[.0405,.19],[.039,.186]],steel,32);
  for(let i=0;i<8;i++){const a=i/8*PI*2,m=new T.Mesh(new T.BoxGeometry(.0075,.003,.014),rub);m.position.set(Math.cos(a)*.0445,Math.sin(a)*.0445,-.1);m.rotation.z=a+PI/2;torchG.add(m)}
  {const b=new T.Mesh(new T.CylinderGeometry(.0095,.0105,.006,16),rub);b.position.set(0,.0275,-.0375);torchG.add(b);const r2=new T.Mesh(new T.TorusGeometry(.0112,.0016,6,18),steel);r2.position.set(0,.0265,-.0375);r2.rotation.x=PI/2;torchG.add(r2)}
  const lens=new T.Mesh(new T.CircleGeometry(.0395,26),new T.MeshBasicMaterial({color:0xfffae6}));lens.position.z=-.124;lens.rotation.y=PI;torchG.add(lens);
  const gl=glow(0,0,-.15,.26,0xfff2cf,.8,torchG);g.add(torchG);
  const c=fist(.0262,.0262);
  g.add(new T.Mesh(flesh(c,[-.062,-.17,-.02],[.16,.07,.5],.0062),skinM));nail(g,-.0005,.0545,.004,.12,.42,.18,1.05);for(let i=0;i<4;i++)nail(g,-.0505,-.006,.024+i*.0315,0,0,PI/2+.25,.72);
  cuff(g,[.0755,-.068,.33],[.12,-.15,.72],.05,.075);
  g.rotation.set(.07,.25,-.04);g.scale.setScalar(.9);hc.add(g);g.on=v=>{lens.material.color.set(v?0xfffae6:0x39424e);gl.visible=v};return g})();

export {
  cuff, draw, flesh, hc, matcap, nail, skinM, vm,
};
