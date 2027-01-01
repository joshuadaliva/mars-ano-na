// The marks above people and the New Year table.
import {
  batch, canvasTex, PI, pick, R, sc, T,
} from '../all.js';

const markT=(ch,bg)=>canvasTex(96,96,g=>{g.fillStyle=bg;g.beginPath();g.arc(48,42,34,0,7);g.fill();g.beginPath();g.moveTo(34,70);g.lineTo(62,70);g.lineTo(48,92);g.fill();g.fillStyle='#201400';g.font='bold 52px "Barlow Semi Condensed",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ch,48,45)});
const MT={q:markT('!','#ffc93c'),i:markT('?','#ff8fb5'),n:markT('₱','#ff5a5a')},marks=[...Array(8)].map(()=>{const m=new T.Sprite(new T.SpriteMaterial({map:MT.q,transparent:true,opacity:.9,depthTest:false,depthWrite:false,sizeAttenuation:false,fog:false}));m.scale.setScalar(.085);m.renderOrder=9;m.visible=false;sc.add(m);return m});
const feast=(()=>{const b=batch(),g=new T.Group();b.box(0,.8,0,3.8,.07,1.1,'#d62839');b.box(0,.62,.55,3.8,.32,.02,'#fff0c9');for(const x of[-1.7,1.7])for(const z of[-.4,.4])b.box(x,.4,z,.08,.8,.08,'#7a5236');
  b.box(0,.88,0,1.5,.05,.6,'#4f9d50');b.cyl(0,1.08,0,.2,.2,.95,'#a8431f',0,0,PI/2,12);b.ball(.62,1.12,0,.19,'#a8431f',10);b.box(.82,1.09,0,.08,.13,.14,'#7d2c12');for(const z of[-.1,.1])b.box(.6,1.32,z,.05,.1,.07,'#7d2c12');b.ball(.9,1.0,0,.06,'#d62839',8);for(const x of[-.35,.3])for(const z of[-.2,.2])b.box(x,.94,z,.09,.1,.2,'#7d2c12');
  for(const[x,c,t]of[[-1.35,'#e9c46a','#d62839'],[1.4,'#f2efe6','#4f9d50']]){b.cyl(x,.88,.1,.3,.2,.1,'#fff',0,0,0,14);b.ball(x,.94,.1,.2,c,9);for(let i=0;i<6;i++)b.box(x+(R()-.5)*.3,1.1,.1+(R()-.5)*.3,.07,.03,.07,t)}for(let i=0;i<9;i++)b.ball(-.9+(i%3)*.13,.93+(i>5?.1:0),-.3+((i/3|0)%2)*.13,.075,pick(['#ff9d2f','#d62839','#ffd84d','#7dbb4f']),7);
  for(const x of[-.75,.95]){b.cyl(x,1,.38,.05,.06,.3,'#3a1a12');b.cyl(x,1.2,.38,.02,.03,.12,'#3a1a12')}g.add(b.mesh());g.position.set(0,0,-14.6);g.visible=false;sc.add(g);return g})();

export {
  feast, marks, MT,
};
