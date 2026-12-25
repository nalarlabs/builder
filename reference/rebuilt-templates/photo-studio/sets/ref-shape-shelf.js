// Room corners in colour for the ref-shape-shelf page.
import { T, mat, mesh, boot } from '../kit.js';
import { put, mug, stack } from '../models/home.js';
import { plasterMat, wall, vase, ballFlower, pot, moneyPlant, cyl, clock } from '../models/home-extra.js';
import { domeLamp, tilePanel } from '../models/c-new.js';
import { bx, planks, checks, skirting, glassDoor, cabinets, tap, picture, shapes, sofa, pouf, stool, archWall, pendant, globe, chair, table, mirror } from '../models/ref-shape-shelf.js';
const WZ=-3,plain={main:'',sub:'',top:''};
const base={wall:'#ffffff',backdrop:false,leaves:false,sun:[-1.5,1.35,1.5],sunPower:620,fill:.74,exposure:.84,fov:30,cam:[0,2.9,12],look:[0,2.5,0],focus:[0,2,-1.5],fStop:4};
const room=(S,c,f,sk='#f7f2e8')=>{S.add(wall(plasterMat(c,5,.35),WZ));S.add(f);if(sk)S.add(skirting(WZ,sk))};
const plant=(S,x,z,y=0,s=.7,color='#f3ead9')=>{const g=new T.Group();g.add(pot({color,ink:color,saucer:false,brand:plain,soil:true}));const m=moneyPlant({n:22,color:'#4f7d34'});m.position.y=1.0;g.add(m);put(S,g,x,z,y,0,s)};
const flowers=(S,x,z,y,s,c,l)=>{const v=vase({color:c,ink:c,brand:plain});for(const [a,b,H,k] of l){const f=ballFlower({lx:a,lz:b,H,color:k,r:.17});f.position.y=.72;v.add(f)}put(S,v,x,z,y,0,s)};
const cup=(a,b)=>mug({glazeTop:a,glazeBottom:b,ink:b,brand:plain,rustic:false,coffee:false});
function kitchen(S){room(S,'#f3f1ec',planks('#c9a074'));put(S,cabinets({n:5,color:'#f6f4ef'}),-7.0,-2.3);
 const up=cabinets({n:5,h:1.7,d:.8,top:null,color:'#f8f6f2',knob:null});put(S,up,-7.0,-2.6,4.2);put(S,tap(),-3.6,-2.75,2.11);
 put(S,domeLamp({color:'#e23a2e'}),-2.55,-2.5,2.11,0,1);put(S,cup('#fdf6e6','#e59aa6'),-1.75,-2.0,2.11,.4,.34);put(S,cup('#fdf6e6','#8fbfca'),-1.95,-2.45,2.11,.4,.34);put(S,stack(3,{glaze:'#f0b9b4',rim:'#e59a94'}),-4.6,-2.3,2.11,0,.5);
 put(S,clock({body:'#8fbfca',ball:'#e59aa6',base:'#f1e4bb',brand:''}),-.68,-2.75,3.35,0,.54);S.add(bx(.9,.09,.5,'#f2b705',[-.68,3.26,-2.75]));put(S,chair({color:'#e23a2e',seat:'#f0b9b4'}),-.35,-1.1,0,-.5,1.05);plant(S,1.0,-.5,0,.62,'#8fbfca');
 const paper=picture(3.6,7,(g,w,h)=>{g.fillStyle='#f0dcc0';g.fillRect(0,0,w,h);const c=['#d9705a','#7aa58a','#e8b84a','#8fbfca','#b98a66'];for(let y=0;y<16;y++)for(let x=0;x<8;x++){g.fillStyle=c[(x*3+y*2)%5];const X=(x+(y%2)/2+.25)*w/8,Y=(y+.5)*h/16;g.beginPath();if((x+y)%3)g.arc(X,Y,8,0,7);else g.arc(X,Y,13,0,Math.PI);g.fill();g.fillRect(X-1,Y,2,15)}},'#f0dcc0',0);put(S,paper,2.65,WZ-.03,0);
 for(const x of [.0,1.75])put(S,glassDoor({w:1.7,h:6.6,rows:4,cols:2}),x,-1.7,0,x?.0:.0);S.add(bx(.16,6.8,.3,'#f2b705',[-.05,0,-1.7]));}
boot({
 'ref-shape-shelf-1':{...base,cam:[-.7,3.1,11.5],look:[-.35,2.75,0],fov:29,build(S){kitchen(S)}},
 'ref-shape-shelf-2':{...base,exposure:.92,fill:.6,fov:31,look:[0,2.65,0],build(S){room(S,'#1f5561',planks('#5a4436'),'#1b4c57');put(S,sofa({color:'#2c6c78',pillow:[[-1.1,'#f0b41c',.1],[.95,'#d9705a',-.2]]}),0,-1.7);
  put(S,picture(3.3,2.3,shapes('#f3e6c8',['#e0452f','#f2b705','#1746a1','#2f8f72','#e59aa6','#15171f'],11),'#e8c25a'),0,WZ+.06,3.0);S.add(mesh(new T.CircleGeometry(2.1,120),mat({color:'#2f6fae',roughness:.95}),[.7,.02,.9],[-Math.PI/2,0,0]));
  put(S,cyl(.55,.9,'#f1e4bb'),1.25,.6);put(S,cup('#fdf6e6','#e59aa6'),1.2,.6,.9,.3,.28);put(S,pendant({color:'#f0b41c',y:4.6,r:.6}),-2.35,-1.3)}},
 'ref-shape-shelf-3-wide':{...base,cam:[-.2,2.6,12],look:[-.15,2.35,0],fov:25,build(S){room(S,'#a9d4cd',checks('#efe6d6','#dccbb2',.9),null);S.add(bx(16,2.2,.1,'#efab1e',[0,4.0,WZ+.03]));S.add(bx(3,9,.12,'#7a4a86',[-5.6,0,WZ+.04]));
  put(S,pouf({r:1.15,h:1.6}),2.0,-1.1,0,.4);const K=[[-2.4,3.55,'#f6efe0'],[-1.2,3.1,'#c22a24'],[.1,3.75,'#f6efe0'],[1.35,3.2,'#c22a24'],[2.6,3.6,'#f6efe0']];K.forEach(([x,y,c],i)=>{S.add(mesh(new T.CylinderGeometry(.24,.24,.16,60),mat({color:c,roughness:.35}),[x,y,WZ+.16],[Math.PI/2,0,0]));if(i){const [a,b]=K[i-1],L=Math.hypot(x-a,y-b);S.add(mesh(new T.CylinderGeometry(.015,.015,L,10),mat({color:'#3a2a1e'}),[(a+x)/2,(b+y)/2,WZ+.14],[0,0,Math.atan2(y-b,x-a)+Math.PI/2]))}});
  put(S,cyl(.7,.8,'#f3ead9'),-1.7,-1.6);plant(S,-1.7,-1.6,.8,.85,'#e59aa6');put(S,stool({top:'#d9705a',stem:'#7a4a86',h:.8,r:.5}),.35,-.4)}},
 'ref-shape-shelf-4-wide':{...base,cam:[0,3.3,12],look:[0,2.15,0],fov:27,build(S){room(S,'#f3e3dc',planks('#cfa77b'),'#f3e3dc');put(S,cabinets({n:6,w:1.25,h:5.6,d:.8,color:'#ecc9c0',top:null,knob:'#c98f7f'}),-6.6,-2.6);put(S,cabinets({n:4,w:1.3,color:'#ecc9c0'}),1.0,-2.4);S.add(bx(5.4,.12,.55,'#cfa77b',[3.6,3.9,-2.7]));
  put(S,stack(4,{glaze:'#b4c0a6',rim:'#a8763f'}),2.0,-2.7,4.02,0,.45);plant(S,3.1,-2.7,4.02,.42);put(S,cup('#fdf6e6','#8fbfca'),4.1,-2.6,4.02,.3,.38);put(S,tap(),3.0,-2.8,2.11);flowers(S,1.7,-2.5,2.11,.55,'#8fbfca',[[-.3,0,1.4,'#e23a2e'],[.2,0,1.7,'#f0bd55']]);
  const X=.1,Z=.4;put(S,table({r:1.6}),X,Z);for(const [a,s] of [[2.5,'#f1e4bb'],[-2.4,'#b9d3d9'],[.75,'#f1e4bb'],[-.7,'#b9d3d9']])put(S,chair({seat:s}),X+Math.sin(a)*2.0,Z+Math.cos(a)*1.75,0,a+Math.PI,.98);
  flowers(S,X,Z,1.8,.5,'#fbf3e2',[[-.3,0,1.3,'#e59aa6'],[.25,.05,1.6,'#f0bd55'],[0,-.1,1.9,'#e23a2e']]);for(const [x,z] of [[-.85,.3],[.8,.45]])put(S,stack(2,{glaze:'#f3ead9',rim:'#c98f5b'}),X+x,Z+z,1.8,0,.38);put(S,pendant({color:'#e8b84a',y:4.25,r:.75}),X,Z)}},
 'ref-shape-shelf-5-wide':{...base,sunPower:260,fill:.42,exposure:.9,cam:[0,2.7,12],look:[0,2.2,0],fov:27,build(S){S.add(wall(plasterMat('#e8b89c',5,.5),WZ-2.2));S.add(planks('#8a5a3c',{d:20}));const A=archWall([[-3.1,1.9,3.9],[0,2.3,4.5],[3.1,1.9,3.9]],{color:'#b8553a'});A.position.z=WZ;S.add(A);
  for(const x of [-1.55,1.55]){S.add(globe([x,3.3,WZ+.85],.24,6));S.add(bx(.08,.08,.3,'#3a2a1e',[x,3.0,WZ+.65]))}put(S,cyl(.6,1.3,'#f0dcc0'),0,WZ-1.0);flowers(S,0,WZ-1.0,1.3,.85,'#3f6f5c',[[-.4,0,1.5,'#f0bd55'],[.1,0,1.9,'#e23a2e'],[.45,.05,1.45,'#f6e8d4']]);
  S.add(globe([-3.1,2.9,WZ-1.4],.3,7));S.add(globe([3.1,2.9,WZ-1.4],.3,7));for(const s of [-1,1]){put(S,sofa({w:2.6,d:1.4,color:'#3f6f5c'}),s*3.6,-1.2,0,-s*.35,.9)}put(S,cyl(.7,.75,'#2f2620'),0,-.2)}},
 'ref-shape-shelf-6':{...base,cam:[0,3.6,10],look:[0,1.0,0],fov:21,focus:[0,1,.3],build(S){S.add(wall(plasterMat('#cfe3d8',5,.35),-1.7));S.add(planks('#c99a68'));S.add(skirting(-1.7));put(S,stool(),-.6,-.3);put(S,stool({top:'#b7cfe8',stem:'#b7cfe8',h:.75,r:.55}),.55,.45);put(S,stool({top:'#e59aa6',stem:'#f3ead9',h:1.75,r:.52}),.75,-.75);plant(S,-.35,1.15,0,.36)}},
 'ref-shape-shelf-7':{...base,look:[0,2.6,0],fov:28,build(S){room(S,'#e9b7bd',checks('#f4ece0','#3e3a34',.8),null);S.add(bx(16,2.9,.12,'#f4ece0',[0,0,WZ+.03]));const m=mirror(1.05,'#f0b41c');m.position.set(0,4.35,WZ+.1);S.add(m);put(S,cabinets({n:2,w:1.4,h:1.7,color:'#7aa58a',top:'#fbfaf7',knob:'#f0b41c'}),-1.4,-2.3,.0);
  const b=cyl(.62,.34,'#fbfaf7');put(S,b,0,-2.25,1.82);const t=tap('#e8c25a');put(S,t,0,-2.85,1.82);for(const x of [-1.65,1.65])S.add(globe([x,4.4,WZ+.35],.24,4));flowers(S,1.05,-2.35,1.82,.42,'#fbf3e2',[[-.2,0,1.3,'#e23a2e'],[.2,0,1.6,'#f0bd55']]);put(S,stool({top:'#f0b41c',stem:'#f0b41c',h:1.2,r:.6}),1.75,-.6);plant(S,-2.0,-1.3,0,.95,'#d9705a')}},
});
