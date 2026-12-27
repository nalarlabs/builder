// Travel bags and camera gear: one opening, one sheet of nine coloured tiles, two product sheets, a workshop and a shop.
import { T, mat, mesh, boot, SIZE, canvas, text, rr, reseed, stoneN, weave } from '../kit.js';
import * as F from '../models/ref-field-carry.js';
import { photoCamera } from '../models/a-new.js';
import { phoneCase, usbCable } from '../models/gadgets.js';
import { bank, pad } from '../models/ref-busy-counter.js';
const PI=Math.PI,{bx,cyl,flat,fab,metal}=F;
const at=(o,x,y,z=0,ry=0,k=1,rx=0,rz=0)=>{const g=new T.Group();g.add(o);o.rotation.y=ry;g.rotation.set(rx,0,rz);g.scale.setScalar(k);g.position.set(x,y,z);return g};
const C={teal:'#3f6a70',stone:'#8b7f73',black:'#1b1d1f',sage:'#5c6650',wine:'#4b2b33',ochre:'#a9761f',blue:'#39597a',bone:'#cfc7b8',white:'#e6e6e2',grey:'#6c7073',rust:'#a2501f'};
const strapLeather=mat({color:'#b8661c',roughness:.5,side:T.DoubleSide});
const camOnStrap=()=>{const G=new T.Group(),c=photoCamera({skin:'#1b1c1e',metal:'#3a3c40',dark:'#141517',ink:'#d8d8d8'});G.add(c);G.add(F.band([[-.79,.7,.0],[-.95,.66,.05],[-1.12,.3,.12],[-1.08,-.35,.14],[-.72,-.85,.12],[-.2,-1.02,.1],[.25,-.9,.1],[.34,-.72,.1],[.1,-.68,.1],[-.35,-.72,.12],[-.75,-.45,.14],[-.93,.1,.1],[-.88,.55,.04],[-.79,.7,0]],.13,.03,strapLeather,()=>new T.Vector3(.25,.2,1),false,240));for(const p of[[-.79,.7,0]])G.add(cyl(.05,.06,metal('#8d9195',.3),p,[PI/2,0,0]));G.add(bx(.2,.09,.17,flat('#141618',.5),[.2,-.78,.1],.03,[0,0,.4]));return G};
const phone=(c='#26292c',w='nalar',o={})=>phoneCase({color:c,ink:'#8d9296',word:w,size:.6,island:'#17191b',...o});
const onArm=(o={})=>{const G=new T.Group();G.add(F.mountArm(o.arm));const p=at(phone(o.c||'#2b2e31'),0,1.0,.1,PI*0+ -.0,.86,-.42);p.position.set(0,.95,.18);G.add(p);return G};
SIZE.hero=[1440,1440];SIZE.wide=[1680,1120];
// size per scene: the kit reads SIZE.wide for names ending in -wide
const big={'ref-field-carry-grip-wide':[1120,1400],'ref-field-carry-wheel-wide':[1120,1400],'ref-field-carry-cloth-wide':[1120,1400],'ref-field-carry-disc-wide':[2640,1100],'ref-field-carry-bank-wide':[2640,1100],'ref-field-carry-cable-wide':[2640,1100],'ref-field-carry-tiles-wide':[1920,1920],'ref-field-carry-goodsa-wide':[2000,1875],'ref-field-carry-goodsb-wide':[2000,1875],'ref-field-carry-goodsc-wide':[2560,2400],'ref-field-carry-goodsd-wide':[2560,2400],'ref-field-carry-goodse-wide':[2560,2400]};
const even=f=>function(S,o){f(S,o);S.traverse(m=>{if(!m.isMesh)return;let g=m.geometry;if(!g.index){g=m.geometry=g.clone();g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))}const n=g.attributes.position.count;if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(n*2),2));if(!g.attributes.normal)g.computeVertexNormals();for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k)&&!(o?.keep&&k==='color'))g.deleteAttribute(k);if(o?.keep&&!g.attributes.color)g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3).fill(1),3))})};
const wall=(c,s=1)=>{const n=weave(1024,150,1.1);n.repeat.set(s,s);return mat({color:c,roughness:.95,normalMap:n,normalScale:new T.Vector2(.6,.6)})};
/* ---- a sheet of goods: three deep steps going down towards a camera far away, so no row shades the next.
   Every row is scaled and moved so that its cell fills exactly one third of the picture. ---- */
const CW=3.2,CH=4,DIST=82,TILT=.135,FRONT=7.4,BACK=1.5;
const rows=(()=>{const c=Math.cos(TILT),s=Math.sin(TILT),L=[];let zEdge=null,yUp=null;for(let r=0;r<3;r++){let y=(1-r)*CH,z=0,k=1;for(let n=0;n<60;n++){z=zEdge===null?-7:zEdge+BACK*k;const zo=z+1.9*k;k=(DIST-(y*s+zo*c))/DIST;const zf=z+FRONT*k,v=(1.5-(r+1))*CH/DIST;/* (y c - zf s)/(DIST-(y s+zf c)) = v */y=(v*(DIST-zf*c)+zf*s)/(c+v*s)}L.push({y,z,k,wall:yUp===null?11:(yUp-y)/k});zEdge=z+FRONT*k;yUp=y}return L})();
const cove=H=>{const pts=[[FRONT,0],[-.6,0]];for(let i=0;i<=16;i++){const t=i/16*PI/2;pts.push([-.6-.9*Math.sin(t),.9-.9*Math.cos(t)])}pts.push([-BACK,H]);return pts};
const goods=(list)=>({wall:'#f4f4f4',backdrop:false,leaves:false,sun:[-.5,1.5,1.25],sunPower:260,fill:1.12,exposure:.98,cam:[0,DIST*Math.sin(TILT),DIST*Math.cos(TILT)],look:[0,0,0],fov:2*Math.atan(6/DIST)*180/PI,fStop:60,seed:3,build(S){const m=mat({color:'#fbfbfa',roughness:.95,side:T.DoubleSide}),W=CW*5;
 rows.forEach((q,r)=>{const G=new T.Group();G.position.set(0,q.y,q.z);G.scale.setScalar(q.k);S.add(G);const pts=cove(q.wall),pos=[],idx=[];pts.forEach(([z,y],i)=>{pos.push(-W,y,z,W,y,z);if(i){const a=i*2;idx.push(a-2,a-1,a,a,a-1,a+1)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();G.add(mesh(g,m));
  list.slice(r*4,r*4+4).forEach((f,i)=>{const o=new T.Group();f(o);o.scale.setScalar(.87);o.position.set((i-1.5)*CW,0,1.9);G.add(o)})})}});
const Y=.42; // things stand a little above the lower edge of their cell
const three=(a,b,c,k=.86)=>g=>g.add(at(a,-.85,0,0,.12,k),at(b,.02,0,.55,-.05,k*.86),at(c,.92,0,-.1,-.28,k*1.05));
// the white sheets are lit brightly, so the goods on them start darker
const dk=h=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*.72).toString(16).padStart(2,'0')).join(''),D=Object.fromEntries(Object.entries(C).map(([k,v])=>[k,k==='white'?v:dk(v)]));
const SC={
'ref-field-carry':{wall:'#c9bba9',leaves:false,cam:[-.04,2.0,14],look:[.12,2.28,0],fov:22,sun:[-1.25,1.2,1.5],sunPower:460,fill:.72,exposure:.76,fStop:7,seed:5,build(S){
 const a=F.roller(C.stone,{trolley:1.1}),b=F.roller(C.teal,{trolley:1.5}),c=F.roller(C.black,{w:1.5,h:2.45,d:.95,trolley:.95});
 S.add(at(a,-1.72,0,.35,.22),at(b,.08,0,.1,-.03),at(c,1.92,0,.25,-.36));
 S.add(at(F.duffel(C.black,{w:1.5,h:.82,d:.62,accent:C.ochre}),.08,2.27,.14,-.03));S.add(at(F.backpack(C.sage,{sd:3}),-1.70,2.26,.12,.32,.92));
 S.add(at(F.sling('#2f4a3c',{w:1.0,h:.62,d:.34,strap:false}),1.90,2.78,.18,-.42));}},
'ref-field-carry-tiles-wide':{wall:'#444',backdrop:false,leaves:false,cam:[0,0,46],look:[0,0,0],fov:12.37,sun:[-.75,1.15,1.6],sunPower:430,fill:.72,exposure:.78,fStop:40,seed:8,build(S){const P=3.3,X=[-P,0,P],put=(i,c,f)=>{const g=new T.Group();g.position.set(X[i%3],P*(1-Math.floor(i/3)),0);const s=new T.PlaneGeometry(P,P);g.add(mesh(s,wall(c,1.5)));f(g);S.add(g)};
 put(0,'#5d454b',g=>g.add(at(camOnStrap(),.18,.12,.35,-.38,.98,.14,-.1)));
 put(1,'#7d7c70',g=>g.add(at(F.clip('#2a5273'),0,.2,.12,0,.98,0,0)));
 put(2,'#6c5c1b',g=>g.add(at(F.tripodHead(),0,-1.22,.75,.35,1.0)));
 put(3,'#a5540f',g=>g.add(at(F.roller('#4b6872',{trolley:.95}),.0,-1.22,.75,-.38,.76)));
 put(4,'#0c0d0e',g=>{const r=.34,w=1.02,h=1.36,L=[];[[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([x,y],q)=>{for(let i=0;i<=7;i++){const t=q*PI/2+i/7*PI/2;L.push([x*(w-r)+r*Math.cos(t),y*(h-r)+r*Math.sin(t)-.02,.24])}});g.add(F.tube(L,.055,fab('#9b9c95'),true,220));g.add(F.tube(L.map(p=>[p[0]*1.05,p[1]*1.04,.1]),.075,fab('#17191b'),true,220));
  g.add(at(F.cube('#6d7058',{w:1.35,h:.62,d:.3,sd:3}),.02,.6,.2),at(F.cube('#222528',{w:1.5,h:.5,d:.26,sd:5}),0,.05,.18),at(F.cube('#b98a24',{w:.62,h:1.12,d:.32,sd:7}),-.62,-1.14,.2),at(F.cube('#5b2a2f',{w:.56,h:1.12,d:.3,sd:9}),.01,-1.14,.2),at(F.cube('#33343c',{w:.58,h:1.12,d:.3,sd:11}),.62,-1.14,.2))});
 put(5,'#04387c',g=>g.add(at(F.rolltop('#e4e4e0'),0,-1.1,.6,.06,1.13)));
 put(6,'#cf5a49',g=>g.add(at(onArm(),-.05,-1.15,.75,-.62,1.06)));
 put(7,'#66480f',g=>g.add(at(F.wallet('#47222b'),.02,-.42,.8,-.22,1.12,.5,.10)));
 put(8,'#0c2f26',g=>g.add(at(F.barMount(),0,-1.18,.7,0,.98)))}},
'ref-field-carry-goodsa-wide':goods([
 three(F.roller(D.teal,{trolley:.95}),F.roller(D.stone,{trolley:.95,h:1.6,w:1.15}),F.roller(D.black,{w:1.5,h:2.3,d:.9,trolley:.6}),.72),
 g=>g.add(at(F.roller(D.black,{trolley:.8}),-.86,0,-.1,.1,.72),at(F.roller(D.wine,{trolley:0}),.02,0,.4,0,.72),at(F.roller(D.sage,{trolley:.6}),.9,0,0,-.12,.72)),
 g=>g.add(at(F.backpack(D.ochre,{sd:5}),-.62,0,-.3,.55,1.08),at(F.backpack(D.wine,{sd:2}),.5,0,.3,-.2,1.2)),
 g=>g.add(at(F.pouch(D.bone),-.5,.95,-.5,.25,1.05),at(bx(1.5,.95,.8,mat({color:'#f1f1f0',roughness:.95})),-.5,.475,-.5),at(F.pouch(D.blue,{sd:9}),.34,0,.5,-.3,1.05)),
 g=>g.add(at(F.cube(D.ochre,{d:.4}),-.72,0,-.2,.2,.92),at(F.cube(dk('#5b2a2f'),{w:1.1,h:1.6,d:.42,sd:4}),.38,0,-.3,-.12,.95),at(F.cube(dk('#33343c'),{w:.9,h:.7,sd:6}),.1,0,.6,-.3,1)),
 g=>g.add(at(F.duffel(D.sage),0,0,0,-.32,1.18)),
 g=>g.add(at(F.sling(D.black),0,0,.1,-.22,1.35)),
 g=>g.add(at(F.tote(D.blue),0,0,.1,-.3,1.28)),
 g=>g.add(at(F.rolltop('#cdcdc7'),0,0,0,-.3,1.3)),
 g=>g.add(at(F.backpack(D.black,{sd:7}),0,0,0,-.34,1.32)),
 g=>g.add(at(F.roller(D.teal,{trolley:1}),0,0,0,-.5,.82)),
 g=>g.add(at(F.roller(D.black,{trolley:1}),0,0,0,.42,.82))]),
'ref-field-carry-goodsb-wide':goods([
 g=>g.add(at(F.neckStrap(dk('#2f3a45')),-.62,.0,0,.15,1.12),at(F.neckStrap(dk('#7d6a3a')),.52,.0,.2,-.15,1.12)),
 g=>g.add(at(F.clip(dk('#26292c')),0,1.35,.2,-.25,.98,-.12)),
 g=>g.add(at(F.tripodFull(),0,0,0,0,1.12)),
 g=>g.add(at(onArm({arm:dk('#26292c'),c:dk('#5f6a5a')}),0,0,.2,-.6,1.15)),
 g=>g.add(at(F.wallet(dk('#2b2e31')),0,.35,.3,-.25,1.12,.34)),
 g=>g.add(at(F.barMount(),0,0,0,-.5,.86)),
 g=>g.add(at(camOnStrap(),.18,1.3,.2,-.4,1.12,.1)),
 g=>g.add(at(phone(dk('#4d5a4a')),-.5,0,0,PI*0+.35,1.15),at(phone(dk('#26292c')),.52,0,.35,-.25,1.15)),
 g=>g.add(at(F.sling(D.ochre,{sd:3}),0,0,.1,.3,1.35)),
 g=>g.add(at(F.roller(D.stone,{trolley:.4,h:2.3,w:1.5,d:.95}),0,0,0,-.42,.82)),
 g=>g.add(at(F.backpack(D.sage,{sd:9}),0,0,0,2.7,1.32)),
 g=>g.add(at(F.duffel(D.rust,{w:1.7}),0,0,0,.3,1.22))]),
'ref-field-carry-work-wide':{wall:'#d9d6cf',leaves:false,backdrop:false,cam:[-.6,3.5,8.6],look:[.5,1.5,0],focus:[-.6,1.6,.6],fov:35,fStop:2.6,sun:[1.1,1.5,-.35],sunPower:300,fill:.95,exposure:.86,seed:6,build(S){
 const wood=mat({roughness:.55,map:canvas(1600,800,(g,w,h)=>{g.fillStyle='#b98a55';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.strokeStyle=`rgba(${rr(70,120)},${rr(45,75)},25,${rr(.05,.22)})`;g.lineWidth=rr(1,5);const y=rr(0,h);g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+rr(-14,14),w*.7,y+rr(-14,14),w,y+rr(-10,10));g.stroke()}for(const y of[200,420,610]){g.fillStyle='rgba(60,35,15,.7)';g.fillRect(0,y,w,4)}})});
 S.add(bx(13,.25,4.6,wood,[1.5,-.125,.4],.04));const m=F.sewing();S.add(at(m,-1.25,0,-.3,.16,1.02));
 // half-made bag on the table: panels, a finished pocket and webbing
 const pan=(c,w,h,x,z,r,y=.03,sd=1)=>{const p=F.solid({w,h,d:.07,rc:.03,re:.03,bulge:.05,wr:.035,sd,m:fab(c)});const g=new T.Group();g.add(p);p.position.y=-h/2;g.rotation.set(-PI/2,0,r);g.position.set(x,y,z);S.add(g)};pan('#24272a',2.9,1.9,-2.6,1.35,.12,.045,2);pan('#a9aaa6',2.2,1.3,-2.2,1.25,-.18,.13,4);
 S.add(at(F.backpack('#a7a8a4',{trim:'#24272a',sd:4}),1.75,.36,1.05,-.45,1.05,-1.32,.2));S.add(at(F.backpack('#2a2d30',{sd:6}),4.1,0,-.5,-.5,1.1));
 S.add(F.band([[-.4,.03,2.2],[.6,.03,1.7],[1.0,.04,2.3],[.2,.05,2.5],[-.2,.06,2.0]],.14,.02,fab('#17191b'),new T.Vector3(0,0,1),false,80));
 ['#23262b','#c9c4b6','#a9502a','#39597a','#d6b04a'].forEach((c,i)=>S.add(at(F.cone(c),-4.9+i*.72+(i>2?6.6:0),0,-1.35+(i%2)*.3,0,1.05)));
 // room behind: more tables and machines, long lamps
 S.add(mesh(new T.PlaneGeometry(60,26),mat({color:'#c9c7c0',roughness:.95}),[0,6,-17]),mesh(new T.PlaneGeometry(60,40),mat({color:'#8d8b86',roughness:.8}),[0,-3,-6],[-PI/2,0,0]));
 for(const[x,z]of[[-5.2,-7],[1.4,-7.2],[7.6,-7],[-1.8,-12],[5,-12]]){S.add(bx(5,.2,2.6,wood,[x,-.1,z],.04),bx(.15,3,.15,flat('#3c5f9a',.5),[x-2.2,-1.6,z+1],.03),bx(.15,3,.15,flat('#3c5f9a',.5),[x+2.2,-1.6,z+1],.03));S.add(at(F.sewing(),x-.4,0,z,.2,.95));S.add(at(F.sling(['#24272a','#2c4f86','#2c4f86','#24272a','#6d7058'][Math.abs(Math.round(x))%5],{strap:false}),x+1.95,0,z+.7,.4,1.1))}
 const em=mat({color:'#000',emissive:new T.Color('#fbfaf4'),emissiveIntensity:9});for(const z of[-6,-10,-14])for(const x of[-9,-2,5,12])S.add(bx(4,.08,.28,em,[x,8.0,z],.02));for(let i=0;i<7;i++)S.add(bx(3.4,4.6,.05,mat({color:'#000',emissive:new T.Color('#eef4fa'),emissiveIntensity:2.1}),[-14+i*4.6,6.6,-16.8],.01));}},
'ref-field-carry-shop-wide':{wall:'#d9b89a',leaves:false,backdrop:false,cam:[.2,3.1,13.5],look:[.1,2.7,0],focus:[0,2,0],fov:34,fStop:6,sun:[-.4,1.4,1.4],sunPower:120,fill:1.15,exposure:1.8,seed:9,build(S){
 const wd=mat({color:'#b57f49',roughness:.6}),ww=mat({color:'#e6dccf',roughness:.95,side:T.DoubleSide});S.add(mesh(new T.PlaneGeometry(40,40),mat({color:'#a98b6d',roughness:.5}),[0,0,0],[-PI/2,0,0]),mesh(new T.PlaneGeometry(7.4,8),mat({color:'#1f2325',roughness:.85}),[.6,4,-6.2]),mesh(new T.PlaneGeometry(24,8),ww,[-5.6,4,-2],[0,PI/2,0]),mesh(new T.PlaneGeometry(24,8),ww,[5.9,4,-2],[0,-PI/2,0]),mesh(new T.PlaneGeometry(40,40),mat({color:'#e2cbb2',roughness:.95}),[0,7.2,0],[PI/2,0,0]),mesh(new T.PlaneGeometry(3,8),ww,[-4.5,4,-6.19]),mesh(new T.PlaneGeometry(3,8),ww,[5.6,4,-6.19]));
 S.add(mesh(new T.PlaneGeometry(1.9,.62),mat({roughness:.6,transparent:true,color:'#f4f1ea',emissive:new T.Color('#f4f1ea'),emissiveIntensity:.5,alphaMap:canvas(1200,390,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);text(g,'nalar',w/2,h*.74,'700 340px "Avenir Next",sans-serif','#fff','0px','center')},false)}),[1.9,5.1,-6.15]));
 // tall posts and shelves on the left
 for(const z of[-5.4,-3.2,-1])for(const x of[-5.4,-4.3])S.add(bx(.2,7.2,.2,wd,[x,3.6,z],.02));for(const y of[.6,2.55,4.5])S.add(bx(1.4,.1,5,wd,[-4.85,y,-3.2],.02));
 const col=['#24272a','#5c6650','#24272a','#39597a','#8b7f73','#4b2b33'];for(let r=0;r<3;r++)for(let i=0;i<3;i++){const o=(r+i)%3===1?F.duffel(col[(r*2+i)%6],{w:1.3,h:.8,d:.7,sd:i+r}):F.backpack(col[(r*2+i)%6],{sd:i+r*2});S.add(at(o,-4.75,[.65,2.6,4.55][r],-4.9+i*1.65,.95,(r+i)%3===1?.95:.8))}
 // back shelves
 for(const y of[1.2,2.9])S.add(bx(5.2,.09,.9,wd,[.6,y,-5.7],.02));for(let i=0;i<5;i++){S.add(at(F.backpack(col[(i+1)%6],{sd:i}),-1.5+i*1.05,2.95,-5.7,-.1,.68));if(i<4)S.add(at(F.sling(col[(i+3)%6],{strap:false,sd:i}),-1.2+i*1.25,1.25,-5.65,.05,.72))}
 // table with small goods, suitcases around it
 S.add(bx(3.3,.14,1.7,wd,[1.0,1.75,-1.7],.03));for(const x of[-.5,2.5])for(const z of[-2.4,-1])S.add(bx(.14,1.7,.14,flat('#1b1d1f',.5),[x,.86,z],.02));S.add(bx(3.1,.08,1.5,wd,[1,.55,-1.7],.03));S.add(at(F.pouch('#cfc7b8'),.1,1.82,-1.6,.2,.7),at(F.pouch('#39597a',{sd:5}),1.1,1.82,-1.75,-.1,.7),at(F.wallet('#4b2b33'),2.05,1.82,-1.5,-.3,.42),at(F.cube('#b98a24'),.4,.59,-1.6,.1,.7),at(F.cube('#5b2a2f',{sd:4}),1.4,.59,-1.6,-.1,.7));
 S.add(at(F.roller(C.stone),-2.3,0,-1.6,.5,.95),at(F.roller(C.teal),-1.55,0,-3.1,.3,.95),at(F.roller(C.black,{w:1.5,h:2.4}),3.9,0,-2.9,-.5,.9));
 // framed prints on the right wall
 for(let r=0;r<4;r++)for(let i=0;i<6;i++){const y=1.5+r*1.35,z=-5.4+i*1.35;S.add(bx(.05,.95,.75,flat(i%3===1?'#2a2320':'#c79a63',.5),[5.85,y,z],.01),bx(.02,.8,.6,mat({color:['#6c8a94','#c9a98a','#8f9a78','#d8cfc0','#495a66'][(r*2+i)%5],roughness:.6}),[5.825,y,z],.005),bx(.3,.05,1.2,mat({color:'#efe7da',roughness:.8}),[5.8,y-.52,z],.01))}
 const em=mat({color:'#000',emissive:new T.Color('#ffe6c8'),emissiveIntensity:60});for(const x of[-3,0,3])for(const z of[-4.5,-1.5,1.5])S.add(cyl(.14,.05,em,[x,7.1,z]),cyl(.18,.3,flat('#1b1d1f',.5),[x,7.18,z]))}}};
/* ---- second round: the opening with more air, one phone tile, one pouch card, a pack on a rock ---- */
SC['ref-field-carry-open']={...SC['ref-field-carry'],look:[.12,2.39,0],fov:24.5};
SC['ref-field-carry-phone']={wall:'#444',backdrop:false,leaves:false,cam:[0,0,46],look:[0,0,0],fov:4.11,sun:[-.75,1.15,1.6],sunPower:430,fill:.72,exposure:.78,fStop:40,seed:8,build(S){S.add(mesh(new T.PlaneGeometry(9.9,9.9),wall('#d56b5b',4.5)),at(onArm(),-.04,-.93,.75,-.62,.88))}};
{const none=()=>{},g=goods([none,g=>g.add(at(F.pouch(D.bone),-.17,0,-.35,.14,1.55),at(F.pouch(D.blue,{sd:5}),.77,0,.75,-.2,1.05)),...Array(10).fill(none)]),u=4,c=g.cam;
 SC['ref-field-carry-pouch']={...g,cam:[-CW/2,c[1]+u*Math.cos(TILT),c[2]-u*Math.sin(TILT)],look:[-CW/2,u*Math.cos(TILT),-u*Math.sin(TILT)],fov:2*Math.atan(2/DIST)*180/PI}}
/* ---- third round: every colour by itself, and other sides of the same things ---- */
const low=c=>g=>g.add(at(F.roller(c,{trolley:.45}),0,0,0,-.4,.92)),pack=(c,sd,r=-.34)=>g=>g.add(at(F.backpack(c,{sd}),0,0,0,r,1.32)),pch=(c,sd)=>g=>g.add(at(F.pouch(c,{sd}),0,0,.2,-.3,1.5)),cub=(c,sd,r)=>g=>g.add(at(F.cube(c,{w:1.1,h:1.5,d:.42,sd}),0,0,.1,r,1.3)),tot=(c,sd,r)=>g=>g.add(at(F.tote(c,{sd}),0,0,.1,r,1.28)),nst=(c,r)=>g=>g.add(at(F.neckStrap(c),0,0,0,r,1.3));
SC['ref-field-carry-goodsc-wide']=goods([low(D.black),low(D.wine),low(D.sage),pack(D.wine,2),pack(D.ochre,5,.34),pack(D.sage,3),pch(D.bone,3),pch(D.black,7),cub(D.ochre,2,-.3),cub(dk('#5b2a2f'),4,.3),cub(dk('#33343c'),6,-.3),g=>g.add(at(F.duffel(D.black,{sd:5}),0,0,0,-.3,1.2))]);
const camBlack=()=>{const k=strapLeather.color.clone();const G=camOnStrap();G.traverse(m=>{if(m.isMesh&&m.material===strapLeather)m.material=mat({color:'#1d1e20',roughness:.55,side:T.DoubleSide})});return G};
SC['ref-field-carry-goodsd-wide']=goods([g=>g.add(at(F.sling(D.sage,{sd:4}),0,0,.1,-.25,1.35)),tot(D.black,8,-.3),tot(D.ochre,5,.3),g=>g.add(at(F.rolltop(D.black,{accent:'#e2572b'}),0,0,0,.3,1.3)),nst(dk('#2f3a45'),.2),nst(dk('#7d6a3a'),-.2),nst('#131417',.2),g=>g.add(at(camBlack(),.18,1.3,.2,-.4,1.12,.1)),g=>g.add(at(phone(dk('#26292c')),0,0,.1,-.3,1.35)),g=>g.add(at(phone(dk('#4d5a4a')),0,0,.1,.3,1.35)),g=>g.add(at(F.wallet(D.wine),0,.35,.3,.3,1.12,.34)),g=>g.add(at(onArm({c:dk('#26292c')}),0,0,.2,.6,1.15))]);
SC['ref-field-carry-goodse-wide']=goods([g=>g.add(at(F.clip('#2a5273'),0,1.35,.2,.45,1.02,-.12)),g=>g.add(at(F.clip(dk('#26292c')),0,1.45,.2,-.9,1.15,-.1,.5)),g=>g.add(at(F.tripodFull(.17),0,0,0,.4,1.2)),g=>g.add(at(F.tripodFull(),0,-.1,0,1.1,1.2)),g=>g.add(at(onArm({arm:dk('#26292c'),c:dk('#26292c')}),0,0,.2,1.3,1.2)),g=>g.add(at(F.barMount(),0,0,0,.75,.95)),g=>{const o=F.barMount(),p=phone(dk('#4d5a4a'));p.position.set(0,1.62,.44);p.rotation.x=-.18;o.add(p);g.add(at(o,0,0,0,-.4,.9))},g=>g.add(at(F.wallet(dk('#2b2e31')),0,.35,.3,.75,1.2,.2)),g=>g.add(at(F.roller(D.black,{trolley:1}),0,0,0,2.7,.82)),g=>g.add(at(F.duffel(D.sage),0,0,0,-1.05,1.15)),g=>g.add(at(F.backpack(D.wine,{sd:2}),0,0,0,-1.15,1.32)),g=>g.add(at(F.sling(D.black),0,0,.1,2.8,1.35))]);
const h3=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)},vn=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=t=>t*t*(3-2*t),a=f(x-i),b=f(y-j),c=f(z-k),l=(p,q,t)=>p+(q-p)*t;return l(l(l(h3(i,j,k),h3(i+1,j,k),a),l(h3(i,j+1,k),h3(i+1,j+1,k),a),b),l(l(h3(i,j,k+1),h3(i+1,j,k+1),a),l(h3(i,j+1,k+1),h3(i+1,j+1,k+1),a),b),c)},fb=(x,y,z,o=5)=>{let v=0,a=.5;for(let i=0;i<o;i++){v+=a*Math.abs(vn(x,y,z)*2-1);x=x*2.03+7;y=y*2.03+3;z=z*2.03+5;a*=.5}return v};
/** broken rock: a ball cut by random flat faces, then roughened */
const rock=(sx,sy,sz,m,sd=1)=>{const g=new T.IcosahedronGeometry(1,60),p=g.attributes.position,F2=[];for(let i=0;i<15;i++){const a=h3(i,sd,1)*PI*2,b=h3(i,sd,2)*2-1,r=Math.sqrt(1-b*b);F2.push([r*Math.cos(a),b,r*Math.sin(a),.66+.26*h3(i,sd,3)])}F2.push([0,1,.03,.62]);
 for(let i=0;i<p.count;i++){const v=new T.Vector3().fromBufferAttribute(p,i).normalize();let r=1;for(const[a,b,c,d]of F2){const q=v.x*a+v.y*b+v.z*c;if(q>.01)r=Math.min(r,d/q)}const f=fb(v.x*2.4+sd,v.y*3.4,v.z*2.4),e=fb(v.x*9+sd,v.y*13,v.z*9,4);r*=1-.10*f-.035*e;p.setXYZ(i,v.x*r*sx,v.y*r*sy,v.z*r*sz)}g.computeVertexNormals();return mesh(g,m)};
SC['ref-field-carry-rock-wide']={wall:'#c9c9c9',backdrop:false,leaves:false,cam:[-.3,1.9,11.5],look:[.05,1.0,0],focus:[1.3,1,0],fov:23.5,fStop:3.2,sun:[1.5,1.0,.35],sunPower:620,fill:.55,exposure:.74,seed:12,build(S){
 const m=mat({color:'#5a5856',roughness:.95}),md=mat({color:'#3a3938',roughness:.95});
 const r1=rock(4.6,1.9,2.6,m,3);r1.position.set(2.0,-1.25,-.1);const r2=rock(3.6,1.5,2.0,md,8);r2.position.set(-3.6,-1.55,1.7);const r3=rock(3.4,1.3,1.6,md,5);r3.position.set(1.5,-1.9,3.0);const r4=rock(2.2,2.6,1.8,m,11);r4.position.set(5.6,-.2,-2.4);S.add(r1,r2,r3,r4);
 S.add(at(F.rolltop('#d9d9d4'),1.35,-.09,.15,-.38,1.08));
 // ridges in the mist, one behind the other
 [['#6d6d6d',-24,-.9,2.2,3],['#8e8e8e',-38,1.6,3.4,7],['#adadad',-55,4.2,5.4,12]].forEach(([c,z,y,a,sd])=>{const s=new T.Shape();s.moveTo(-60,-40);for(let i=0;i<=400;i++){const x=-60+i*.3;s.lineTo(x,y+a*(1-1.7*fb(x*.045+sd*9.7,sd,0,6))+a*.35*Math.sin(x*.09+sd))}s.lineTo(60,-40);S.add(mesh(new T.ShapeGeometry(s),mat({color:'#000',roughness:1,emissive:new T.Color(c),emissiveIntensity:1.0}),[0,0,z]))})}};
// small powered things and a strap, nine upright tiles on coloured cloth, each thing scaled to fill its tile
const fit=(o,w,h,ry=0,rx=0,rz=0,dx=0,dy=0)=>{const a=new T.Group(),b=new T.Group(),G=new T.Group();a.add(o);a.rotation.set(rx,ry,rz);b.add(a);b.updateMatrixWorld(true);const B=new T.Box3().setFromObject(b,true),s=new T.Vector3(),c=new T.Vector3();B.getSize(s);B.getCenter(c);const k=Math.min(w/s.x,h/s.y);a.position.set(-c.x,-c.y,-B.min.z);b.scale.setScalar(k);b.position.set(dx,dy,.12);G.add(b);return G};
const cloth=(()=>{let n;return c=>{if(!n){n=weave(1024,150,1.1);n.repeat.set(1.5,1.9)}return mat({color:c,roughness:.95,normalMap:n,normalScale:new T.Vector2(.6,.6)})}})();
const tall=(rows,fill,o={})=>({...o,wall:'#444',backdrop:false,leaves:false,cam:[0,0,46],look:[0,0,0],fov:2*Math.atan(rows*4.125/2/46)*180/PI,sun:[-.75,1.15,1.6],sunPower:430,fill:.72,exposure:.78,fStop:40,seed:8,build(S){const W=3.3,H=4.125;fill((i,c,...o)=>{const g=new T.Group();g.position.set((i%3-1)*W,H*((rows-1)/2-Math.floor(i/3)),0);g.add(mesh(new T.PlaneGeometry(W,H),cloth(c)),...o);S.add(g)})}});
SC['ref-field-carry-disc-wide']=tall(1,put=>{const P0=pad();
 const onPad=()=>{const G=new T.Group(),p=phone('#3a4a43');G.add(P0.clone());p.rotation.x=-.52;p.position.set(0,.48,.6);G.add(p);return G};
 put(0,'#0c2f26',fit(P0.clone(),2.5,2.6,.95,.16,0,0,.3));
 put(1,'#a5540f',fit(onPad(),2.3,2.9,-.4,.12,0,0,.32));
 put(2,'#5d454b',fit(P0.clone(),2.6,2.6,-.12,.52,0,0,.3));
});
SC['ref-field-carry-bank-wide']=tall(1,put=>{const B0=bank({num:'86'});
 put(0,'#7d7c70',fit(B0.clone(),1.9,2.9,-.42,.1,0,0,.34));
 put(1,'#cf5a49',fit(B0.clone(),2.3,2.7,-.5,.95,.12,0,.3));
 put(2,'#6c5c1b',at(F.pouch('#39597a',{sd:9}),.08,-.02,.55,-.25,1.5,.12),(()=>{const g=fit(B0.clone(),1.6,.85,0,0,PI/2-.08,-.3,-.62);g.position.z=1;return g})());
},{raw:1});
SC['ref-field-carry-cable-wide']=tall(1,put=>{
 put(0,'#04387c',fit(usbCable({color:'#e07a2c',fleck:'#ffd9b0',strap:'#24262b'}),2.85,3.0,0,1.25,0,0,.36));
 put(1,'#66480f',fit(usbCable({color:'#2f4a6d'}),2.85,3.0,0,1.25,0,0,.36));
 put(2,'#7d7c70',fit(camOnStrap(),2.95,3.0,-.25,.14,-.12,0,.34));
},{keep:1});
// the front pocket of the pack from the opening, seen from close by so the weave shows
{const H=SC['ref-field-carry'];SC['ref-field-carry-cloth-wide']={...H,look:[-1.8,2.86,.5],focus:[-1.8,2.86,.5],fov:3.7,fStop:9,sunPower:600,sun:[-1.6,1.1,1.0],build(S){H.build(S);const seen=new Map();S.traverse(m=>{const a=m.material;if(!a?.normalMap||!a.sheen)return;if(!seen.has(a)){const b=a.clone();b.normalScale=new T.Vector2(1.5,1.5);seen.set(a,b)}m.material=seen.get(a)})}}}
// the handle by itself and one wheel, at full size
{const H=SC['ref-field-carry'];SC['ref-field-carry-grip-wide']={...H,look:[.09,3.35,0],focus:[.09,3.35,0],fov:4.66,build(S){S.add(at(F.roller(C.teal,{trolley:1.5}),.08,0,.1,-.03))}};
SC['ref-field-carry-wheel-wide']={...H,look:[.5,.15,0],focus:[.5,.15,.45],fov:5}}
for(const k in SC)if(!SC[k].raw)SC[k].build=even(SC[k].build);
boot(SC);const st=window.start;window.start=(n,s)=>{SIZE.wide=big[n]||[1680,1120];return st(n,s)};
