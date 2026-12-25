// Layout study "quiettimber": furniture workshop. 9 pictures.
import { T, RoundedBoxGeometry, mat, mesh, SIZE, boot, rr, R } from '../kit.js';
import { put } from '../models/home.js';
import { plasterMat, wall, windowLight } from '../models/home-extra.js';
import { at, grain, limb } from '../models/c-new.js';
import * as W from '../models/ref-gallery-floor.js';
import { grass, sky } from '../models/ref-low-light.js';
import { V, grid } from '../models/home.js';
import * as F from '../models/ref-quiet-timber.js';
SIZE.wide=[1920,1494];SIZE.product=[1280,1640];SIZE.hero=[1920,1660];
const PI=Math.PI,plain=(c,s=70)=>mesh(new T.PlaneGeometry(s,s),mat({color:c,roughness:.95}),[0,0,0],[-PI/2,0,0]);
const boards=(S,c,d,w=.42,x0=-9,x1=9,z0=-5,z1=8)=>{const ms=[0,1,2].map(k=>F.oak(c[k],d));let i=0;for(let z=z0;z<z1;z+=w){let x=x0-R()*4;while(x<x1){const l=rr(3,5.5);S.add(F.block(l-.006,.06,w-.006,ms[i++%3],[x+l/2,-.03,z],0,.006));x+=l}}};
const BR=['#846a4e','#8b7155','#7d6449'];
// product sheet, 3 across and 4 down, seen from far away
const TA=11*PI/180,DI=90,Q=.2,cw=5.6*Q,ch=cw/1.5422,rowZ=ch/Math.sin(TA);
const PR=[[()=>F.stool({}),PI,1],[()=>F.stool({back:false}),PI,1],[()=>F.armchair(),.55,1],[()=>F.coffee({}),.42,1],[()=>F.chair({}),.6,1],[()=>F.table({L:4.6,D:1.9}),.38,.92],[()=>F.corner({}),.12,.62],[()=>F.sofa({}),-.3,.86],[()=>F.cabinet({}),-.3,1],[()=>F.bedside({}),.4,1.05],[()=>F.bed({}),-.5,.74],[()=>F.desk({}),.4,1]];
const room={backdrop:false,leaves:false};
const OKH=F.oak('#91745a','#5f4833'),OKP=F.oak('#8e6d4d','#5e442d'),DARK=F.oak('#4a392b','#261a11'),OAK=F.oak('#b69570','#81623f');
const stoolRoom=S=>{S.add(wall(plasterMat('#d6cbb9',5,.35),-2.3));boards(S,['#9a7f60','#a2876a','#917656'],'#5f482f',.5,-9,9,-2.3,8);S.add(F.block(18,.22,.05,mat({color:'#d0c5b3',roughness:.9}),[0,.11,-2.27]))};
// a large board outside the picture: its edge draws the hard line between sun and shade on the wall
const shade=(S,o,off,roll,far=11)=>{const D=new T.Vector3(...o.sun).normalize(),G=new T.Group(),b=mesh(new T.BoxGeometry(14,9,.1),mat({color:'#8a8478'}),[0,4.5+off,0]);G.add(b);G.position.set(0,1.4,-2.3).addScaledVector(D,far);G.lookAt(G.position.clone().add(D));G.rotateZ(roll);S.add(G)};
// a small fruit tree: short trunk, round crown of many leaves, some fruit
const leafM=['#4e5f2b','#66753a','#7d8440','#a08a3c'].map(c=>mat({color:c,roughness:.7,side:T.DoubleSide})),fruitM=mat({color:'#c2672a',roughness:.5});
function orchard(p,s,near){const G=new T.Group();G.add(limb([[0,-.05,0],[.06,1.3,0]],v=>.2-.08*v,v=>.2-.08*v,mat({color:'#4a3b2c',roughness:.95}),{up:[0,0,1],n:2,N:10,M:14}));const L=[[],[],[],[]],n=near?10500:3400,k=near?.62:1.1,B=[...Array(7)].map(()=>[rr(-.7,.7),rr(1.15,2.7),rr(-.6,.6),rr(.5,.8)]);
 for(let i=0;i<n;i++){const b=B[(R()*7)|0],a=R()*6.3,e=Math.acos(rr(-1,1)),r=b[3]*Math.pow(R(),.3),c=V(b[0]+Math.sin(e)*Math.cos(a)*r,Math.max(.55,b[1]+Math.cos(e)*r),b[2]+Math.sin(e)*Math.sin(a)*r),u=V(rr(-1,1),rr(-1,.4),rr(-1,1)).normalize(),w=V(rr(-1,1),rr(-1,1),rr(-1,1)).cross(u).normalize(),l=rr(.09,.17)*k,q=l*.28;L[(R()*3.35)|0].push(c.clone().sub(u.clone().multiplyScalar(l/2)),c.clone().add(w.clone().multiplyScalar(q)),c.clone().add(u.clone().multiplyScalar(l/2)),c.clone().sub(w.multiplyScalar(q)))}
 L.forEach((P,j)=>{if(!P.length)return;const pos=[],uv=[],idx=[];P.forEach((v,i)=>{pos.push(v.x,v.y,v.z);uv.push(i%2,(i>>1)%2);if(i%4===0)idx.push(i,i+1,i+2,i,i+2,i+3)});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();G.add(mesh(g,leafM[j]))});
 if(near)for(let i=0;i<26;i++){const b=B[(R()*7)|0],a=R()*6.3,e=Math.acos(rr(-1,1)),r=b[3]*rr(.85,1.05);G.add(mesh(new T.SphereGeometry(.034,14,10),fruitM,[b[0]+Math.sin(e)*Math.cos(a)*r,Math.max(.6,b[1]+Math.cos(e)*r),b[2]+Math.sin(e)*Math.sin(a)*r]))}
 return at(G,p,[0,R()*6,0],s)}
// pieces sheet: pw,ph = one picture. rows stand far apart in depth so each keeps its own floor and wall
const pw=.8,ph=pw/.647,PE=11*PI/180,pz=ph/Math.sin(PE),FL=.34*ph/Math.sin(PE),WH=.66*ph/Math.cos(PE)*.997;
const VIEW1=[[()=>F.stool({back:false}),.5,1.25],[()=>F.armchair(),-.5,1.2],[()=>F.coffee({}),.5,1.05],[()=>F.sofa({}),.42,.78],[()=>ends(F.cabinet({})),.45,.86],[()=>ends(F.bedside({})),-.35,1.7],[()=>F.bed({}),.42,.72],[()=>F.desk({}),-.5,1.02]];
const VIEW2=[[()=>F.stool({back:false}),PI-.35,1.75],[()=>F.armchair(),PI-.6,1.7],[()=>F.coffee({}),1.25,1.7],[()=>F.sofa({}),PI-.5,.8],[()=>ends(F.cabinet({})),-1.05,1.35],[()=>ends(F.bedside({})),.7,2.5],[()=>F.bed({}),-.2,.98],[()=>F.desk({}),PI-.55,1.1]];
const pieces={...{backdrop:false,leaves:false},wall:'#d8cdbb',cam:[0,Math.sin(PE)*90,Math.cos(PE)*90],look:[0,0,0],focus:[0,0,0],fStop:900,fov:2*Math.atan(ph/90)*180/PI,sun:[-1.5,1.35,1.15],sunPower:430,fill:.62,exposure:.82};
// cabinet ends: grain runs straight up the side instead of slanting across it
const ends=G=>{const g=G.children[0].geometry,p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++)if(Math.abs(n.getX(i))>.72)u.setXY(i,.5+p.getY(i)/3.2,.3+p.getZ(i)/1.6);return G};
function pieceRoom(S,L){for(const r of[0,1]){const z0=(r-.5)*pz+pz/2,k=1-(z0-FL/2)*Math.cos(PE)/90,ms=['#9a7f60','#a2876a','#917656'].map(c=>F.oak(c,'#5f482f'));
  S.add(mesh(new T.BoxGeometry(5,WH*k,.02),plasterMat('#d2c7b5',9,.35),[0,WH*k/2,z0-FL]));for(let i=0;i<14;i++)S.add(F.block(5,.01,FL*1.35/14-.0015,ms[i%3],[0,-.005,z0+FL*.3-i*FL*1.35/14],0,.002));S.add(mesh(new T.BoxGeometry(5,.045,.012),mat({color:'#cfc4b2',roughness:.9}),[0,.0225,z0-FL+.016]));
  for(let c=0;c<4;c++){const[o,a,s]=L[r*4+c];put(S,o(),(c-1.5)*pw*k,z0-FL*.55,0,a,s*.2*k)}}}
const SC={
 // camera worked out from measures: the row of three chairs runs along the left, the bright wall starts right of the middle
 'ref-quiet-timber-hero-wide':{...room,wall:'#cfc8ba',cam:[7.7455,2.6994,5.2787],look:[2.7337,1.6647,2.1464],focus:[.6,1.45,.9],fStop:9,fov:19.31,sun:[-.3,1.25,1.2],sunPower:300,fill:.86,exposure:.8,build(S){
  S.add(at(wall(plasterMat('#ada28f',5,.3),0),[-5.45,0,3],[0,PI/2,0]));S.add(mesh(new RoundedBoxGeometry(.3,14,9,3,.01),plasterMat('#d8d2c5',5,.25),[-5.57,6.9,-9.33]));boards(S,['#7e6a53','#867159','#76624c'],'#4e3c2b',.42,-6,9,-9,9);
  S.add(F.table({L:5.96,D:2.61,wood:OKH,leg:F.oak('#5f4836','#33241a')}));for(let i=0;i<3;i++)put(S,F.chair({wood:OKH,seat:'#857769'}),-.95+i*1.22,1.24,0,PI+[.05,-.04,.03][i]);put(S,F.chair({wood:OKH,seat:'#857769'}),3.45,.3,0,-PI/2+.05);put(S,F.bowl({wood:F.oak('#9c7447','#694a2b')}),-.72,.13,1.565,.3,.6)}},
 // the workshop: a chair back on the bench in low light, for the about page
 'ref-quiet-timber-bench-wide':{...room,wall:'#191410',cam:[-1.7,2.7,6.2],look:[0,1.0,0],focus:[.3,1.3,.45],fStop:4.5,fov:22.5,sun:[1.5,1.25,.55],sunPower:560,fill:.16,exposure:.86,build(S){
  S.add(wall(plasterMat('#4a3d30',5,.6),-3.4));const bw=F.oak('#8a6b4a','#523a24');for(let i=0;i<6;i++)S.add(F.block(12,.3,.72,bw,[0,-.15,-1.6+i*.73],0,.012));
  const lean=(w,h,x,c,a)=>S.add(at(F.block(w,h,.09,F.oak(...c),[0,h/2,0],1,.01),[x,-.9,-2.7],[-.12,0,a]));lean(.8,5.2,-3.3,['#7c6146','#4a3420'],.03);lean(.6,4.6,-2.55,['#a08058','#66482a'],-.02);lean(.95,5.4,-1.6,['#5a4330','#30200f'],.02);lean(.5,4.2,2.7,['#8f7250','#5a4026'],-.05);
  put(S,F.chair({wood:F.oak('#c09a6c','#8a6239'),seat:'#5a4a3a'}),.62,-.35,0,PI+.42,1.1);
  const dk=F.oak('#6b4a30','#38230f');S.add(at(F.block(.5,.3,.3,dk,[0,0,0],0,.03),[-1.1,.15,.45],[0,.5,0]));S.add(at(limb([[0,0,0],[0,0,1.15]],.085,.11,bw,{n:3}),[-1.1,.15,.52],[0,.5,0]));
  const st=F.steel(),ch=(x,z,a,l)=>S.add(at(new T.Group().add(limb([[0,.07,0],[.55,.07,0]],v=>.1+.03*Math.sin(v*PI),v=>.1+.03*Math.sin(v*PI),F.oak('#a5763f','#6a4522'),{n:2}),F.block(l,.025,.1,st,[.55+l/2,.05,0],0,.006)),[x,0,z],[0,a,0]));ch(-2.0,-.1,.35,.6);ch(-1.95,.25,.28,.45);
  const sh=F.oak('#d8b88a','#b48c58');for(let i=0;i<26;i++){const r=rr(.05,.13),w=rr(.08,.17),t=rr(4,11),g=grid(90,4,(u,v)=>{const a=u*t,q=r*(.45+.55*u);return V(Math.cos(a)*q,Math.sin(a)*q+r,(v-.5)*w+u*rr(.0,.0)+u*.12)},(u,v)=>[u,v*.2]),m=sh.clone();m.side=T.DoubleSide;const a=R()*6.3,d=Math.sqrt(R());S.add(mesh(g,m,[-.75+Math.cos(a)*d*1.0,.0,.75+Math.sin(a)*d*.45],[0,R()*6,0]))}}},
 // the land near the workshop: rows of fruit trees under a wide sky
 'ref-quiet-timber-place-wide':{wall:'#d9d6cf',backdrop:false,leaves:false,sun:[-1.3,.95,.35],sunPower:820,fill:.7,exposure:.8,cam:[0,1.75,11],look:[.1,3.0,0],focus:[0,1.6,3],fStop:9,fov:34,seed:5,build(S){
  S.add(sky((g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#93a6b6');q.addColorStop(.6,'#cfd4d4');q.addColorStop(.8,'#f0e6d3');q.addColorStop(1,'#f0e2c8');g.fillStyle=q;g.fillRect(0,0,w,h);for(let i=0;i<260;i++){const x=R()*w,y=h*(.05+.7*R()),r=rr(30,150);g.save();g.translate(x,y);g.scale(2.6,.5);const c=g.createRadialGradient(0,0,0,0,0,r);c.addColorStop(0,'rgba(255,250,242,.3)');c.addColorStop(1,'rgba(255,250,242,0)');g.fillStyle=c;g.fillRect(-r,-r,2*r,2*r);g.restore()}
   [['#a9b0ac',.785,.035,1],['#8b937f',.815,.028,4],['#5f6a4b',.84,.012,9]].forEach(([c,y,a,s])=>{g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=4)g.lineTo(x,h*(y-a*(Math.sin(x/w*7*s**.4+s)+.5*Math.sin(x/w*19+s*2)+.12*Math.sin(x/w*90+s))));g.lineTo(w,h);g.fill()})},1,[84,42],[0,14.4,-34]));
  S.add(mesh(new T.PlaneGeometry(90,60),mat({color:'#6d5a3c',roughness:1}),[0,0,-14],[-PI/2,0,0]));
  S.add(grass({n:38000,spot:()=>{const z=9.8-Math.pow(R(),.8)*30,x=rr(-1,1)*(1.4+(12-z)*.5),t=Math.abs(x+.35);return[x,z,t<.32||Math.abs(t-1.05)<.2?.28:t<1.3?.5:.85]},h:[.18,.5],w:.007,cols:['#7f8442','#9a9450','#666f35','#b3a262'],ear:0}));
  for(const s of[-1,1])for(let i=0;i<11;i++)for(let k=0;k<2;k++){if(k&&i<2)continue;S.add(orchard([s*(2.7+k*4.2)-.35+rr(-.15,.15),0,6.2-i*2.6+rr(-.2,.2)],rr(.78,.95),i<3))}}},
 // the other pieces in a plain room, two sides of each. 4 across, 2 down, seen from far away: every row has its own wall
 'ref-quiet-timber-side-wide':{...pieces,build(S,o){pieceRoom(S,VIEW1)}},
 'ref-quiet-timber-back-wide':{...pieces,build(S,o){pieceRoom(S,VIEW2)}},
 'ref-quiet-timber-1':{...room,wall:'#8a6e54',cam:[.42,4.0,8.0],look:[.62,1.14,0],focus:[.1,1.4,.9],fStop:7,fov:21,sun:[-1.3,1.6,1.2],sunPower:380,fill:.7,exposure:.8,build(S){boards(S,['#6f5a45','#78624c','#67533f'],'#443325',.5,-9,9,-8,8);S.add(wall(plasterMat('#75614d',5,.4),-8));S.add(at(F.sofaArm(),[.1,0,0],[0,.18,0]))}},
 'ref-quiet-timber-2':{...room,wall:'#d0c6b4',cam:[-.27,2.15,7.2],look:[-.12,1.62,0],focus:[-.1,1.8,.45],fStop:5,fov:14.8,sun:[-1.5,1.2,1.1],sunPower:520,fill:.55,exposure:.8,build(S){S.add(wall(plasterMat('#cfc6b5',5,.45),-3));S.add(plain('#a88a64'));put(S,F.stool({}),0,0,0,PI-.5)}},
 'ref-quiet-timber-room-wide':{...room,wall:'#d4c8b6',cam:[.3,2.5,15.4],look:[-.15,1.95,0],focus:[0,1.2,1],fStop:9,fov:26.5,sun:[-1.9,1.25,.9],sunPower:620,fill:.62,exposure:.82,build(S){
  S.add(wall(plasterMat('#cbbda8',5,.4),-3.2));boards(S,['#8b7359','#94795d','#826a51'],'#574029',.5,-10,10,-3.4,9);S.add(put(S,W.rug(8.6,5.6,'#b8a78f',false),.4,1.6));put(S,W.curtain(2.6,8,'#efeae0',11,{amp:.17}),-5.6,-2.4);put(S,W.curtain(.9,8,'#3a2e26',5,{amp:.12}),-3.95,-2.8);
  put(S,F.corner({c:'#ddd4c6'}),.5,-.75,.05,0,1);put(S,F.coffee({W:2.3,D:1.45}),.9,2.0,.05,.06);put(S,W.vase('#cdb48f',.42,.2),.55,1.9,.71);
  for(let i=0;i<9;i++){const a=i/9*6.3,q=mesh(new T.SphereGeometry(.09,24,18),mat({color:['#a3532c','#c07a3c','#7e3d22'][i%3],roughness:.8}),[.55+Math.cos(a)*.22,1.36+.13*(i%3),1.9+Math.sin(a)*.18]);S.add(q);S.add(mesh(new T.CylinderGeometry(.008,.008,.42,6),mat({color:'#5d6540'}),[.55+Math.cos(a)*.13,1.2+.06*(i%3),1.9+Math.sin(a)*.1],[Math.sin(a)*.4,0,-Math.cos(a)*.5]))}
  put(S,W.books(['#e9e3d8','#7d5a42'],.8),1.45,2.1,.71,.3,.8);put(S,F.lamp(4.5),-3.75,.9,0,0,1);put(S,F.bedside({wood:F.smoked()}),4.35,-1.5,0,0,.9);put(S,W.vase('#3b2b22',.5,.25),4.35,-1.5,.92);
  S.add(at(F.module(1.7,{c:'#ddd4c6',back:false}),[4.6,.02,2.6],[0,-.5,0]))}},
 'ref-quiet-timber-under-wide':{...room,wall:'#4a4238',cam:[-.8,2.9,9.5],look:[0,2.95,0],focus:[0,2.5,.6],fStop:5,fov:26,sun:[-.85,.8,2.2],sunPower:330,fill:1.7,exposure:.95,build(S){S.add(wall(mat({color:'#a09483',roughness:1}),-2.8));S.add(F.papers())}},
 // the bar stool in a room: from the front, from behind in dark timber, and a group
 'ref-quiet-timber-3':{...room,wall:'#d8cdbb',cam:[-2.2,2.3,9.2],look:[.02,1.22,0],focus:[0,1.4,.45],fStop:7,fov:18,sun:[-1.7,1.35,1.0],sunPower:460,fill:.6,exposure:.82,build(S,o){stoolRoom(S);put(S,F.stool({wood:OAK}),0,0,0,.42);shade(S,o,1.6,.55)}},
 'ref-quiet-timber-4':{...room,wall:'#d8cdbb',cam:[.2,2.0,9.6],look:[.1,1.45,0],focus:[0,1.4,.45],fStop:7,fov:19,sun:[-1.5,1.0,1.25],sunPower:600,fill:.36,exposure:.8,build(S,o){stoolRoom(S);put(S,F.stool({wood:DARK,seat:'#4a372d'}),.12,.1,0,PI-.22);shade(S,o,.35,.72,5)}},
 'ref-quiet-timber-5':{...room,wall:'#d8cdbb',cam:[.5,2.9,13.2],look:[.05,1.7,-.4],focus:[0,1.4,.2],fStop:7,fov:23.5,sun:[-1.6,1.0,1.15],sunPower:500,fill:.5,exposure:.8,build(S,o){stoolRoom(S);put(S,F.stool({wood:OAK}),-.85,.5,0,PI-.6);put(S,F.stool({wood:DARK,seat:'#5a4236'}),-.25,-.75,0,.5);put(S,F.stool({wood:OAK,back:false,seat:'#a79a88'}),.5,.7,0,.7);put(S,F.stool({wood:OAK}),1.1,-.6,0,-.7);shade(S,o,1.1,.6,6)}},
 // the opening again, seen along the row, for phones
 'ref-quiet-timber-phone':{...room,wall:'#cfc8ba',cam:[5.656,2.342,5.005],look:[-.647,1.78,2.012],focus:[-.6,1.2,2],fStop:9,fov:39.26,sun:[-.25,1.35,1.2],sunPower:320,fill:.8,exposure:.72,build(S){
  S.add(at(wall(plasterMat('#a89d8a',5,.3),0),[-8.2,0,-2.4],[0,1.05,0]));boards(S,['#66523d','#6b5741','#604d39'],'#4a3828',.42,-15,7,-10,9);
  put(S,F.table({L:10.2,wood:OKP,leg:F.oak('#5f4836','#33241a')}),-1.9,0);for(let i=0;i<3;i++)put(S,F.chair({wood:OKP,seat:'#857769'}),-1.36*i,1.42,0,PI+[.02,-.03,.04][i]);put(S,F.bowl({wood:F.oak('#9c7447','#694a2b')}),-4.27,-.48,1.565,.3,.75)}},
 // close view of the stool at an angle: the wide post stands behind a curved rail, one seat runs out of the picture
 'ref-quiet-timber-6':{...room,wall:'#d0c9bc',cam:[3.126,2.181,4.684],look:[.468,1.91,.836],focus:[.05,1.9,.5],fStop:6,fov:16.82,sun:[-1.35,1.25,1.0],sunPower:430,fill:.6,exposure:.84,build(S,o){S.add(at(wall(plasterMat('#d2ccc0',5,.45),0),[-1.4,0,-3],[0,.3,0]));S.add(plain('#a08c70'));
  const w=F.oak('#b6936e','#886544'),g=(o,a)=>{grain(o.geometry,a,2.4,a?.5:.4,0);return o},Z=[0,0,1];
  S.add(g(F.block(.27,2.14,.11,w,[0,1.07,.45],1,.012),1));S.add(g(limb([-1,-.5,0,.5,1].map(t=>[t*.45,2.07,.36-.15*t*t]),.09,.3,w,{n:7,round:.02,N:60}),0));
  S.add(at(F.pad(.98,.12,.98,F.oak('#6d5138','#3a291a'),{e:.25,f:.6,crown:0}),[0,1.3,-.12]));S.add(at(F.pad(1.04,.19,1.04,F.hide('#7d6852'),{e:.36,f:.62,crown:.02}),[0,1.38,-.12]));
  for(const s of[-1,1])S.add(g(limb([[s*.38,0,-.46],[s*.36,1.33,-.42]],.12,.12,w,{up:Z,n:5,round:.01}),1));shade(S,o,1.9,.5)}},
 'ref-quiet-timber':{wall:'#e9e8e5',backdrop:false,leaves:false,cam:[0,Math.sin(TA)*DI,Math.cos(TA)*DI],look:[0,0,0],focus:[0,0,0],fStop:900,fov:2*Math.atan(ch*2/DI)*180/PI,sun:[-1.2,2.4,1.5],sunPower:190,fill:.95,exposure:.84,build(S){S.add(plain('#e2e1dd',260));PR.forEach(([o,r,s],i)=>put(S,o(),(i%3-1)*cw,(Math.floor(i/3)-1.5)*rowZ+3.2*Q,0,r,s*Q*(1-(Math.floor(i/3)-1.5)*rowZ*Math.cos(TA)/DI)))}},
};
boot(SC);
// some scenes need their own picture size
const go=window.start;window.start=(n,s)=>{SIZE.wide=/bench/.test(n)?[1920,1560]:/side|back/.test(n)?[4200,3246]:[1920,1494];SIZE.hero=/phone$/.test(n)?[900,2453]:[1920,1660];SIZE.product=/-6$/.test(n)?[1360,1640]:/-[345]$/.test(n)?[1000,1546]:[1280,1640];return go(n,s)};
