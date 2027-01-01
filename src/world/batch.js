// Joins thousands of small shapes into a few big ones, and the walls you bump into.
import {
  canvasTex, lerp, litP, PI, sc, T,
} from '../all.js';

const M4=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),V=new T.Vector3(),V2=new T.Vector3(),ONE=new T.Vector3(1,1,1),C=new T.Color();
function batch(){
  const P=[],N=[],K=[];
  const put=(g,col,x,y,z,rx,ry,rz,sh)=>{
    g=g.index?g.toNonIndexed():g;g.computeBoundingBox();const lo=g.boundingBox.min.y,hi=g.boundingBox.max.y;const src=g.attributes.position.array;
    const s=[];for(let i=1;i<src.length;i+=3)s.push(sh?lerp(sh,1,(src[i]-lo)/(hi-lo||1)):1);
    M4.compose(V.set(x,y,z),Q.setFromEuler(E.set(rx||0,ry||0,rz||0)),ONE);g.applyMatrix4(M4);
    C.set(col);P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);for(const k of s)K.push(C.r*k,C.g*k,C.b*k)};
  return{put,
    box:(x,y,z,w,h,d,c,rx,ry,rz)=>put(new T.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz,h>1?.68:0),
    cyl:(x,y,z,r1,r2,h,c,rx,ry,rz,n=10)=>put(new T.CylinderGeometry(r1,r2,h,n),c,x,y,z,rx,ry,rz,h>1?.7:0),
    ball:(x,y,z,r,c,n=8)=>put(new T.SphereGeometry(r,n,n-2),c,x,y,z,0,0,0,.6),
    tri(a,b,c,col){V.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);V2.set(c[0]-a[0],c[1]-a[1],c[2]-a[2]);V.cross(V2).normalize();C.set(col);P.push(...a,...b,...c,...a,...c,...b);for(let i=0;i<6;i++){const q=i<3?1:-1;N.push(V.x*q,V.y*q,V.z*q);K.push(C.r,C.g,C.b)}},
    // split into map tiles so the phone skips what is behind you
    tiles(z,m){const b={},o=[];for(let i=0;i<P.length;i+=9){const k=Math.floor((P[i]+P[i+3]+P[i+6])/3/z)+','+Math.floor((P[i+2]+P[i+5]+P[i+8])/3/z);const t=b[k]||(b[k]=[[],[],[]]);for(let j=i;j<i+9;j++){t[0].push(P[j]);t[1].push(N[j]);t[2].push(K[j])}}
      for(const k in b){const g=new T.BufferGeometry();['position','normal','color'].forEach((n,i)=>g.setAttribute(n,new T.Float32BufferAttribute(b[k][i],3)));o.push(new T.Mesh(g,m))}return o},
    mesh(m){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));return new T.Mesh(g,m||litP)}
  }}
const W=batch(),L=batch();                      // lit world, glowing bits
const solids=[];                                // {x0,x1,z0,z1,see}
const solid=(x,z,w,d,see)=>{const s={x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,see};solids.push(s);return s};
const sign=(x,y,z,ry,w,h,bg,fg,lines,glow)=>{
  const t=canvasTex(512,Math.round(512*h/w),(g,cw,ch)=>{g.fillStyle=bg;g.fillRect(0,0,cw,ch);g.strokeStyle=fg;g.lineWidth=8;g.strokeRect(10,10,cw-20,ch-20);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
    lines.forEach((s,i)=>{let f=ch/lines.length*.62;do{g.font=`${f}px "Bowlby One",Impact,sans-serif`;f-=3}while(g.measureText(s).width>cw-50&&f>10);g.fillText(s,cw/2,ch*(i+.52)/lines.length)})});
  const m=new T.Mesh(new T.PlaneGeometry(w,h),glow?new T.MeshBasicMaterial({map:t}):new T.MeshLambertMaterial({map:t}));m.position.set(x,y,z);m.rotation.y=ry;sc.add(m);return m};
const XW=batch(),XL=batch(),nyG=[];
function star(x,y,z,r,c1,c2,ry=0){ // parol
  const p=(i,q)=>{const a=i*PI/5+PI/2,u=Math.cos(a)*q;return[x+u*Math.cos(ry),y+Math.sin(a)*q,z-u*Math.sin(ry)]};
  const n=[Math.sin(ry)*.12,Math.cos(ry)*.12];
  for(const s of[1,-1])for(let i=0;i<10;i++)XL.tri([x+n[0]*s,y,z+n[1]*s],p(i,i%2?r*.42:r),p(i+1,i%2?r:r*.42),i%2?c1:c2);
  for(const k of[-.35,.35])XL.box(x+k*r*Math.cos(ry),y-r*1.2,z-k*r*Math.sin(ry),.05,r*.6,.05,c2)}

export {
  batch, C, E, L, nyG, Q, sign, solid, solids, star, W, XL, XW,
};
