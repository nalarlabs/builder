// morning-table: calm cafe. Pale oat plaster, small round walnut table, soft morning window light.
import { T, boot } from '../kit.js';
import { plasterMat, wall, windowLight, frond } from '../models/home-extra.js';
import { board, plate, crumbs } from '../models/food-extra.js';
import * as B from '../models/b-new.js';
const {at,rest}=B;
const SUN=[-1.75,1.05,1.3],WZ=-2.3;
const base={wall:'#efede4',backdrop:false,leaves:false,sun:SUN,sunPower:680,fill:.8,exposure:.86,fov:21,focus:[0,.5,.3]};
const room=(S,look=[.3,1.1,-.6],o={},r=2.15)=>{S.add(wall(plasterMat('#ebe6d8'),WZ));S.add(at(board({r,h:.13,color:'#94694a',dark:'#4a2b1a'}),0,-.13,0));S.add(at(board({r:.16,h:4,color:'#6b4a35',dark:'#3a2415'}),0,-4.13,0));S.add(windowLight(look,SUN,{roll:.06,w:2.3,h:2.1,...o}))};
const LAT={word:'Nalar',wcol:'#6b4a35',wy:[.22,.62]};
const latte=()=>B.drink(LAT).G;
const eggs=[[.36,.13,.3,.5],[-.02,.13,.62,-.5]];
function vase(S,x,z,s=1){const p=new T.Vector2;S.add(at(new T.Mesh(new T.LatheGeometry([[0,0],[.13,0],[.19,.05],[.235,.18],[.2,.34],[.095,.45],[.075,.56],[.1,.62],[.085,.62],[.06,.56],[.06,.45]].map(q=>new T.Vector2(...q)),100),new T.MeshPhysicalMaterial({color:'#a9b86b',roughness:.35,clearcoat:.3,side:T.DoubleSide})),x,0,z,0,s));
 for(const [ry,lx,h] of [[.3,.1,.75],[2.5,.16,.62],[4.4,.13,.68],[1.4,.05,.9]]){const c=new T.CatmullRomCurve3([[0,.3,0],[0,.62,0],[Math.cos(ry)*lx,.62+h*.6,Math.sin(ry)*lx],[Math.cos(ry)*lx*2.2,.62+h,Math.sin(ry)*lx*2.2]].map(q=>new T.Vector3(...q)));const g=new T.Group;g.add(new T.Mesh(new T.TubeGeometry(c,30,.008,8),new T.MeshPhysicalMaterial({color:'#7a8a48',roughness:.6})));
  for(let k=0;k<7;k++){const t=.45+k*.09,q=c.getPointAt(Math.min(1,t)),l=B.leaf({L:.24-.012*k,W:.055,col:'#6f8440',tip:'#a3b56a',curl:.15,o:k+ry});l.position.copy(q);l.rotation.set(0,ry+k*2.4,.6,'YZX');g.add(l)}g.position.set(x,0,z);g.scale.setScalar(s);S.add(g)}}
function breakfast(){const G=new T.Group;G.add(B.dish({r:1.22}));const y=.062;
 G.add(at(B.toast({s:.98,o:1}),-.36,y,-.3,.35));G.add(rest(B.toast({s:.98,o:3,tone:-.05}),-.02,y+.02,-.42,[.0,-.25,.17]));
 G.add(at(B.eggHalf({o:1}),.34,y,.18,.5));G.add(at(B.eggHalf({o:5}),-.12,y,.5,-.35));
 G.add(at(B.tomatoHalf(.15),.72,y,.0));G.add(at(B.tomatoHalf(.145),.22,y,.72));G.add(at(B.tomato(.15),.68,y,.38,.4));G.add(at(B.tomato(.14),.62,y,-.32,1.4));
 const L=[];for(let k=0;k<11;k++){const a=-.9+k*.2;L.push([.62+.16*Math.sin(k*2.4),y+.03+.022*(k%4),-.5+.16*Math.cos(k*2.4),k*2.1,.18+.12*(k%3),{L:.42+.05*(k%3),W:.1,shape:'rocket',col:'#3f7424',tip:'#6f9f3a',cup:.5,curl:.2}])}for(let k=0;k<5;k++)L.push([-.62+.07*Math.sin(k*2.4),y+.025+.02*k,.34+.07*Math.cos(k*2.4),k*1.6+.4,.2,{L:.34,W:.09,shape:'rocket',col:'#3f7424',tip:'#6f9f3a',cup:.5,curl:.2}]);G.add(B.leaves(L));return G}
const breadPlate=()=>{const G=new T.Group;G.add(B.ovalPlate({a:1.36,b:.86,color:'#a3b068',rim:'#7d8a48'}));const b=B.bananaBread();b.position.set(-.04,.058,-.04);b.rotation.y=1.02;G.add(b);return G};
const pic={...base,cam:[0,3.3,8.6]};
boot({
 'morning-table-1':{...pic,cam:[0,2.3,9],look:[0,.78,0],build(S){room(S);S.add(at(plate({r:.62,color:'#f3ebdc'}),0,0,.05));S.add(at(latte(),0,.052,.05,.05,1.05))}},
 'morning-table-2':{...pic,cam:[0,4.6,8.2],look:[.08,.42,0],build(S){room(S);S.add(at(B.dish({r:1.05,color:'#a3b068',rim:'#7d8a48'}),0,0,.05));S.add(at(B.matcha({glaze:'#e6d8bf'}),-.04,.06,.05,-.35,1.12))}},
 'morning-table-3':{...pic,cam:[0,3.7,8.6],look:[0,.4,0],build(S,o){room(S);S.add(at(breadPlate(),0,0,0,0,.89));S.add(at(B.bananaCoin(),.8,.058,.33));S.add(at(B.bananaCoin(),.95,.07,.11,2));S.add(crumbs(.75,.95,34,.3,['#b36f2e','#e3b368','#7a4218']))}},
 'morning-table-4':{...pic,cam:[0,6.2,7.2],look:[0,.12,.05],build(S){room(S);S.add(breakfast())}},
 'morning-table':{...base,cam:[0,4.0,12],look:[0,.7,0],fov:20.5,build(S){room(S,[.3,1.1,-.6],{},2.3);vase(S,.06,-.9,1.15);S.add(at(latte(),-.92,0,-.2,.12,.98));S.add(at(B.matcha({glaze:'#e6d8bf'}),.92,0,-.12,-.5,.72));S.add(at(breadPlate(),.3,0,1.08,.0,.72))}},
});
