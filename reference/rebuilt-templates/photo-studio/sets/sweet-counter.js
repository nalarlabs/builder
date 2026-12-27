// sweet-counter: playful desserts. Lemon wall, glossy mint counter, raspberry accents, sun.
import { T, boot, mesh, mat } from '../kit.js';
import { wall } from '../models/home-extra.js';
import { cakeStand, plate, crumbs } from '../models/food-extra.js';
import * as B from '../models/b-new.js';
const {at,rest}=B;
const base={leaves:false,backdrop:false,sun:[-1.3,1.35,1.2],sunPower:860,fill:.62,exposure:.84,fov:21,focus:[0,.5,.3]};
const LEM='#ffcd58',PINK='#f7a9c4',MINT='#7cc6b2';
const room=(S,o,top=MINT,z=-1.9)=>{S.add(wall(mat({color:o.wall,roughness:.85,side:T.DoubleSide}),z));S.add(mesh(new T.BoxGeometry(14,.3,9),mat({color:top,roughness:.2,clearcoat:.6,clearcoatRoughness:.12}),[0,-.15,z+4.5]))};
const cup=(l,o={})=>B.dessertCup({layers:l,ink:'#b5306b',...o});
const mango=()=>{const c=B.dessertCup({r0:.44,r1:.62,h:1.2,top:.98,ink:'#b5306b',wy:[.4,.64],wsize:260,layers:[[0,'#fff4de'],[.36,'#ffab12'],[.66,'#fff6e6'],[.84,'#ffb52a']],fleck:['#d6c096'],wob:.02,rough:.2});c.G.add(B.mangoCubes(26,.47,.98));const m=B.mint(1.0);m.position.set(.03,1.32,.06);c.G.add(m);return c.G};
const pud=(a,b,top)=>{const c=B.dessertCup({r0:.36,r1:.47,h:.78,top:.6,layers:[[0,a],[.42,b]],ink:'#fff',wy:[.12,.42],rough:.12});const k=B.cream({r:.24,h:.26});k.position.y=.605;c.G.add(k);top(c.G);return c.G};
const ras=G=>{const r=B.raspberry(.105);r.position.set(.03,.8,.1);r.rotation.x=.35;G.add(r)},mi=G=>{const m=B.mint(.8);m.position.set(0,.8,.07);G.add(m)},mg=G=>{const m=B.mangoCubes(3,.1,.76);G.add(m)};
const three=()=>[pud('#ffae10','#ffc83a',mg),pud('#c4245f','#e05a8a',ras),pud('#58b89c','#8fd4bd',mi)];
const slice=()=>{const G=new T.Group;G.add(plate({r:1.02,color:'#ffffff',rim:'#b5306b'}));const c=B.cakeSlice();const g=new T.Group;g.add(c);const p=c.back(.98);const k=B.cream({r:.17,h:.2});k.position.set(p.x,c.top-.005,p.z);const r=B.raspberry(.1);r.position.set(p.x,c.top+.12,p.z+.05);r.rotation.x=.2;g.add(k,r);g.position.y=.05;g.rotation.y=-.95;G.add(g);return G};
boot({
 'sweet-counter-1':{...base,wall:PINK,cam:[0,2.7,8.8],look:[0,.72,0],build(S,o){room(S,o,'#fff3c4');S.add(at(mango(),0,0,0,0,1.12))}},
 'sweet-counter-2':{...base,wall:LEM,cam:[0,3.1,8.6],look:[0,.5,0],build(S,o){room(S,o);S.add(at(slice(),0,0,0,0,1.1));for(const [x,z,r] of [[.42,.62,.4],[.62,.44,2]]){const q=B.raspberry(.1);S.add(rest(q,x,.075,z,[1.3,r,0],1.05))}S.add(crumbs(-.2,.7,26,.3,['#ffcb78','#e8a850','#ffe0a8'],.075))}},
 'sweet-counter-3':{...base,wall:LEM,cam:[0,5.6,9.2],look:[0,.55,-.1],fov:22,build(S,o){room(S,o,MINT,-2.6);S.add(at(B.doughnutBox(),0,0,0,-.12,.84))}},
 'sweet-counter-4':{...base,wall:PINK,cam:[0,2.9,9.4],look:[0,.55,0],build(S,o){room(S,o,'#fff3c4');const [a,b,c]=three();S.add(at(a,-.78,0,.02,.1,1.0),at(c,.79,0,.04,-.1,1.0),at(b,.0,0,.7,0,1.0))}},
 'sweet-counter':{...base,wall:LEM,cam:[0,3.4,11],look:[0,.86,0],fov:20,build(S,o){room(S,o,MINT,-2.4);S.add(at(cakeStand({r:1.05,h:.92,color:'#fffaf0'}),-.35,0,-.6));
   const L=[[-.48,.0,.32,0],[.46,.0,.34,1],[-.02,.0,-.42,2],[-.05,.0,.55,3]];[[-0.59,0.1,0],[0.59,-0.1,4],[-0.1,-0.59,2],[0.1,0.59,3]].forEach(([x,z,f],k)=>S.add(at(B.doughnut(B.FLAV[f]),-.35+x*.98,.92,-.6+z*.98,k,.86)));S.add(at(B.doughnut(B.FLAV[1]),-.35,1.18,-.6,.5,.86));
   S.add(at(slice(),-.62,0,1.05,.1,.7));const [a,b,c]=three();S.add(at(b,.52,0,1.1,0,.84),at(a,1.06,0,.4,-.1,.84),at(c,.2,0,.18,0,.84))}},
 'sweet-counter-wide':{...base,wall:LEM,cam:[0,3.0,11.4],look:[0,.82,0],fov:16.5,build(S,o){room(S,o,MINT,-2.4);S.add(at(cakeStand({r:1.05,h:.72,color:'#fffaf0'}),0,0,-.45));
   [[-0.59,0.1,0],[0.59,-0.1,4],[-0.1,-0.59,2],[0.1,0.59,3]].forEach(([x,z,f],k)=>S.add(at(B.doughnut(B.FLAV[f]),x*.98,.72,-.45+z*.98,k,.86)));S.add(at(B.doughnut(B.FLAV[1]),0,.98,-.45,.5,.86));
   S.add(at(slice(),-1.55,0,.35,.1,.82));const [a,b,c]=three();S.add(at(b,1.56,0,.85,0,.86),at(a,2.04,0,.06,-.1,.86),at(c,1.14,0,.06,0,.86))}},
});
