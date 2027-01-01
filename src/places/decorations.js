// What is different in the street each round.
import {
  batch, cam, DK, glow, glowM, glowT, litM, market, nm, PI, pick, R, sc, solid, T,
} from '../all.js';

/* sunset for the market, firecracker litter for New Year, and people standing in groups */
const crowdS=[];
{const su=new T.Mesh(new T.CircleGeometry(9,32),new T.MeshBasicMaterial({color:0xffe9a0,fog:false}));su.position.set(-52,15,-86);su.lookAt(0,0,0);DK[1].add(su);const sg_=glow(-51,15,-84,58,0xffb45a,.6,DK[1]);sg_.material.fog=false;
 const bl=batch();for(let i=0;i<260;i++)bl.box((R()-.5)*6.2,.035,(R()-.5)*38,.07+R()*.1,.02,.05+R()*.07,pick(['#d62839','#e85a5a','#c21f30','#ffd84d','#f2efe6']),0,R()*3,0);
 DK[0].add(bl.mesh());}
/* scenery that belongs to one round only */
const props=[],only=(o,...l)=>{props.push([o,l]);o.visible=false;return o},scSolid=(x,z,w,d,sc_)=>{const q=solid(x,z,w,d,false);q.sc=sc_;q.open=q.door=true;return q};
const add=(i,b,gl)=>{const m=b.mesh(litM);m.castShadow=m.receiveShadow=true;DK[i].add(m);if(gl)DK[i].add(gl.mesh(glowM))};
const heart=(b,x,y,z,s,c,ry=0,d=0)=>{const p=i=>{const a=i/14*PI*2,u=.0625*s*16*Math.sin(a)**3,v=.0625*s*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a));return[x+u*Math.cos(ry)+d*Math.sin(ry),y+v,z-u*Math.sin(ry)+d*Math.cos(ry)]};for(let i=0;i<14;i++)b.tri([x+d*Math.sin(ry),y,z+d*Math.cos(ry)],p(i),p(i+1),c)};
// petals in the air
const petals=(()=>{const n=70,a=new Float32Array(n*3),s0=[...Array(n)].map(()=>[(R()-.5)*24,R()*7,(R()-.5)*24,R()*6]),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));const m=new T.Points(g,new T.PointsMaterial({color:0xff9ec4,size:.09,transparent:true,opacity:.9}));m.frustumCulled=false;DK[3].add(m);return t=>{const c=cam.position;s0.forEach((q,i)=>{a[i*3]=c.x+q[0]+Math.sin(t*.8+q[3])*.7;a[i*3+1]=7-(q[1]+t*.55)%7;a[i*3+2]=c.z+q[2]+Math.cos(t*.6+q[3])*.7});g.attributes.position.needsUpdate=true}})();
// drifting fog
const mist=new T.Group();DK[2].add(mist);for(let i=0;i<9;i++){const m=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xc3ccda,transparent:true,opacity:.3,depthWrite:false,fog:false}));m.userData={x:(R()-.5)*10,z:-17+i*4.2};m.scale.set(11,3.6,1);m.position.set(m.userData.x,1,m.userData.z);mist.add(m)}
// rings on the water where someone steps
const rip=[...Array(10)].map(()=>{const m=new T.Mesh(new T.RingGeometry(.3,.42,22),new T.MeshBasicMaterial({color:0xdfeaf0,transparent:true,depthWrite:false}));m.rotation.x=-PI/2;m.visible=false;sc.add(m);return{m,v:0,s:1}});let ri=0;
const ripple=(x,z,s=1)=>{const q=rip[ri=(ri+1)%10];q.v=1;q.s=s;q.m.position.set(x,(market()?.01:0)+.015,z)};
// what Mars brings along
{const hold=(k,f)=>{const g=new T.Group(),b=batch(),l=batch();f(b,l);g.add(b.mesh());g.add(l.mesh(glowM));nm.it.add(g);only(g,k)};   /* the hand is at 0,0,0; +z is where she looks */
  hold('taon',(b,l)=>{b.cyl(0,0,.02,.032,.036,.24,'#20242c',PI/2,0,0,10);b.cyl(0,0,.17,.062,.036,.09,'#c8323f',PI/2,0,0,12);b.cyl(0,0,.222,.066,.066,.02,'#e8e8ee',PI/2,0,0,12);b.box(0,.038,.05,.02,.012,.04,'#ffc93c');l.cyl(0,0,.236,.052,.052,.01,'#fff2c4',PI/2,0,0,12)});
  hold('sweldo',(b,l)=>{b.box(0,-.33,0,.17,.34,.38,'#d9a24a');for(let i=0;i<4;i++)for(const o of[-1,1])b.box(o*.088,-.455+i*.082,0,.004,.034,.382,i%2?'#c8323f':'#2f8f6b');for(const o of[-1,1])b.put(new T.TorusGeometry(.12,.012,5,12,PI),'#8a5a30',o*.05,-.165,0,0,PI/2,0,0);
    for(const o of[-1,1])for(let i=0;i<2;i++)b.box(0,-.44+i*.17,o*.191,.172,.034,.004,i?'#c8323f':'#2f8f6b');b.ball(-.01,-.1,.12,.1,'#6cc04f',7);b.ball(.02,-.1,-.03,.075,'#e8463a',7);b.cyl(-.03,-.02,-.13,.034,.04,.28,'#7d4aa8',.4,0,.2,7);b.cyl(-.03,.12,-.19,.045,.03,.04,'#5fae4a',.4,0,.2,6);for(const q of[-.25,0,.25])b.cyl(.035,.04,.05+q*.12,.016,.008,.32,q?'#8fd06a':'#a8e07c',q*.8,0,-.12,5);b.cyl(.04,-.03,-.1,.034,.01,.24,'#ff8a3c',-.35,0,-.1,7);l.box(0,-.33,0,.01,.01,.01,'#d9a24a')});
  hold('hamog',(b,l)=>{b.box(0,.02,.04,.36,.48,.07,'#2b2f3a');b.box(0,.02,.076,.33,.45,.006,'#4a5268');l.box(0,.175,.08,.28,.1,.008,'#a8e6a0');for(let i=0;i<3;i++)b.box(-.05+i*.06,.175,.086,.02,.06,.004,'#24402a');for(let i=0;i<16;i++)b.box(-.105+i%4*.07,.075-(i/4|0)*.072,.086,.055,.055,.02,i==15?'#ff6b4d':i%4==3?'#ffc93c':'#f2f2f6')});
  hold('puso',(b,l)=>{b.cyl(0,.1,0,.017,.02,.38,'#ffd23f',0,0,0,8);for(const o of[-1,1]){b.cyl(o*.1,.3,0,.075,.066,.08,'#ff3f7f',0,0,PI/2,12);b.cyl(o*.145,.3,0,.08,.08,.022,'#ffd23f',0,0,PI/2,12)}b.cyl(0,.3,0,.052,.052,.13,'#fff4f8',0,0,PI/2,10);l.cyl(0,.3,0,.06,.06,.05,'#ff8fc0',0,0,PI/2,12);for(const o of[-1,1])l.cyl(o*.158,.3,0,.055,.055,.008,'#ffc4dd',0,0,PI/2,12)});
  hold('pista',(b,l)=>{b.cyl(0,.01,0,.019,.03,.17,'#d62f7a',0,0,0,9);b.cyl(0,.1,0,.042,.024,.03,'#ffd23f',0,0,0,10);b.ball(0,.14,0,.056,'#e4e8ee',9);b.cyl(0,.14,0,.058,.058,.014,'#ffd23f',0,0,0,12);l.box(0,.03,.03,.012,.02,.006,'#7dff9a')});
 const c=batch();for(const o of[-1,1]){c.cyl(o*.12,.72,0,.008,.008,.3,'#e8e8ee',0,0,-o*.3,5);heart(c,o*.17,.9,.02,.12,'#ff2f62',0);heart(c,o*.17,.9,-.02,.12,'#ff2f62',0);c.ball(o*.17,.9,0,.05,'#ff5f8a',6)}const e=c.mesh(glowM);e.position.y=-.13;nm.hd.add(e);only(e,'puso');}
const redE=new T.Group();nm.hd.add(redE);for(const x of[-.11,.11]){const e=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xff2010,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));e.scale.setScalar(.42);e.position.set(x*.87,.27,.27);redE.add(e)}redE.visible=false;

export {
  crowdS, heart, mist, petals, props, redE, rip, ripple,
};
