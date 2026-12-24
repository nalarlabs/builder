// Template tidy-shelf (words): white shelf seen straight on, even light, one product per bay, green and yellow accents. Brand: Nalar Toko.
import { T, boot } from '../kit.js';
import { plate, stack, GAP } from '../models/home.js';
import { at, rest, plateMark, bottle, umbrella, sleeved, notebook, pencil, shelf, carton } from '../models/general-extra.js';
const G1='#1f7a5c',Y='#f4b942',D=1.35;
const L={backdrop:false,leaves:false,wall:'#f3f5f1',cam:[0,1.62,12],look:[0,1.33,-.4],fov:18.6,focus:[0,1.2,-.7],sun:[-.62,.62,1.6],sunPower:230,fill:1.2,exposure:.73,fStop:4};
const PL={glaze:'#ffd474',rim:'#d99f3c',ink:'#1f5c46',clay:'#cfae85'};
// each product, placed inside a bay centred on x with its shelf at y
const back=(o,z)=>{o.updateMatrixWorld(true);o.position.z+=z-new T.Box3().setFromObject(o,true).min.z;return o};
const P=[
 S=>{at(S,bottle({color:G1,cap:Y}),-.22,0,-.8,.0,.92);at(S,bottle({color:Y,cap:G1,ink:'#1f5c46'}),.72,0,-1.2,.2,.72)},
 S=>{const s=.86,g=new T.Group(),p=plateMark(plate({...PL,stamp:false}));p.rotation.x=Math.PI/2-.2;g.add(p);g.scale.setScalar(s);S.add(g);rest(g,0);back(g,-D+.02);at(S,stack(3,PL),.1,0,-.75,0,.8)},
 S=>{at(S,sleeved(),-.42,0,-.98,.12,.98);const g=new T.Group(),u=umbrella({color:Y,handle:G1});u.rotation.set(0,0,-Math.PI/2);g.add(u);g.scale.setScalar(.9);g.rotation.y=.08;g.position.x=-1.1;S.add(g);rest(g,0);g.position.z=-.36},
 S=>{const g=new T.Group(),n=notebook({color:G1,band:Y});n.rotation.x=-.17;g.add(n);g.rotation.y=.0;S.add(g);g.position.x=-.18;rest(g,0);back(g,-D+.02);const f=new T.Group(),m=notebook({color:Y,band:G1,ink:'#1f5c46'});m.rotation.x=-Math.PI/2;f.add(m);f.scale.setScalar(.72);f.rotation.y=-.35;f.position.set(.42,0,-.42);S.add(f);rest(f,0);f.position.z+=.0;at(S,pencil({color:'#e8efe9',end:Y}),-.62,0,-.45,.25,.62)},
];
const one=k=>({...L,build(S){S.add(shelf({xs:[-3.85,-1.25,1.25,3.85],ys:[-2.85,0,2.75,5.6],d:D}));P[k](S)}});
const bay=(S,k,x,y)=>{const g=new T.Group();g.position.set(0,0,0);S.add(g);P[k](g);g.position.set(x,y,0)};
const all=S=>{const w=2.6,h=2.75;S.add(shelf({xs:[-7.8,-5.2,-2.6,0,2.6,5.2,7.8],ys:[-h,0,h,2*h,3*h],d:D}));bay(S,0,-1.3,h);bay(S,1,1.3,h);bay(S,2,-1.3,0);bay(S,3,1.3,0);
 for(const [x,y,c,w,q] of [[-3.9,0,Y,1.7,1.1],[3.9,h,G1,1.8,1.2],[3.9,0,Y,1.5,.8],[-3.9,h,'#ffffff',1.7,1]])at(S,carton({w,h:q,d:1.3,color:c}),x,y,-.85)};
boot({'tidy-shelf-1':one(0),'tidy-shelf-2':one(1),'tidy-shelf-3':one(2),'tidy-shelf-4':one(3),
 'tidy-shelf':{...L,cam:[0,3.0,17],look:[0,2.68,0],fov:23.3,focus:[0,2.6,-.7],build:all},
 'tidy-shelf-wide':{...L,cam:[0,2.9,17],look:[0,2.68,0],fov:18.8,focus:[0,2.6,-.7],build:all}});
