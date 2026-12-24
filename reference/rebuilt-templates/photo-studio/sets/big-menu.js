// big-menu: bold noodle and rice restaurant. One-colour paper, hard bright light, strong shadows.
import { T, boot } from '../kit.js';
import { seamless } from '../models/food-extra.js';
import * as B from '../models/b-new.js';
const {at,rest}=B;
const PEACH='#ffb788',OX='#7a1010',AMB='#ffa800';
const base={leaves:false,backdrop:false,sun:[-1.25,1.5,.75],sunPower:1050,fill:.46,exposure:.66,fov:21,focus:[0,.4,.2]};
const bg=(S,o)=>S.add(seamless(o.wall,-3.4,.9));
const tea=()=>{const g=B.drink({milk:'#d9691c',mid:'#ea8128',dark:'#f3a45a',split:.62,swirl:.42,soft:.28,h:2.05,top:1.78,r0:.43,r1:.58,iceN:8});const G=g.G;
 G.add(B.decal(y=>g.ro(y)+.006,.5,1.2,-Math.PI,Math.PI,OX,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h)},{roughness:.6}));G.add(B.decal(y=>g.ro(y)+.011,.56,1.14,-.75,.75,'#ffd9a0',B.word(B.FAT,285,'Nalar',.68)));
 const s=B.straw(.95,.04,'#fff6ea',OX);s.position.set(.1,1.72,-.12);s.rotation.set(-.1,0,-.2);G.add(s);return G};
const soup=(k=1)=>{const G=new T.Group;G.add(B.noodleSoup());if(k){const c=B.chopsticks(2.3);c.position.set(1.32,.037,.1);c.rotation.set(0,1.42,0,'YXZ');G.add(c)}return G};
const sat=()=>{const G=new T.Group;G.add(B.ovalPlate({a:1.42,b:.92,color:'#ffe0c4',rim:'#ffb000'}));const l=B.bananaLeaf(2.0,1.12);l.position.y=.055;G.add(l);
 for(let k=0;k<5;k++){const s=B.satay(1,k+1);s.position.set(-.16+.05*Math.sin(k*2),.185,-.5+k*.245);s.rotation.y=.08*Math.sin(k*3);G.add(s)}for(let k=0;k<2;k++){const s=B.satay(1,k+8);s.position.set(-.1,.37,-.2+k*.27);s.rotation.y=.16-.2*k;G.add(s)}return G};
const side=(S,x,y,z)=>{S.add(at(B.sauceBowl(),x,y,z,0,1.05))};
boot({
 'big-menu-1':{...base,wall:AMB,cam:[0,6.0,7.4],look:[.05,.42,0],build(S,o){bg(S,o);S.add(at(soup(),-.14,0,0,0,.96))}},
 'big-menu-2':{...base,wall:PEACH,cam:[0,5.6,7.8],look:[0,.2,.02],build(S,o){bg(S,o);S.add(at(B.friedRice(),0,0,0,0,1.12))}},
 'big-menu-3':{...base,wall:OX,cam:[0,6.3,7.4],look:[0,.12,.12],fill:.62,exposure:.72,build(S,o){bg(S,o);const s=sat();s.rotation.y=.5;s.scale.setScalar(.88);S.add(s);side(S,.72,0,1.02);S.add(at(rest(B.cucumber(.17),0,0,0),-.98,.022,1.02));S.add(rest(B.cucumber(.17),-.76,.005,1.12,[0,.4,.13]))}},
 'big-menu-4':{...base,wall:PEACH,cam:[0,2.6,9.8],look:[0,1.22,0],build(S,o){bg(S,o);S.add(at(tea(),0,0,0,0,1))}},
 'big-menu':{...base,wall:AMB,cam:[0,8.0,10.4],look:[.02,.3,.1],fov:21,build(S,o){bg(S,o);S.add(at(soup(0),-.76,0,-.6,0,.86));const c=B.chopsticks(1.75);c.position.set(.05,.037,1.98);c.rotation.set(0,.1,0);S.add(c);S.add(at(tea(),.8,0,-.95,-.1,.8));S.add(at(B.friedRice(),.98,0,1.0,-.2,.7));const s=sat();S.add(at(s,-.74,0,1.2,.3,.62));S.add(at(B.sauceBowl(),.14,0,.16,0,.9))}},
});
