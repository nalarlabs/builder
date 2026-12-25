// Nalar menswear page "ref-quiet-navy": shoes and shirts on a pale tile (four per picture, cut apart later), a dark still life, a shop table
import { boot, T, mat, mesh, stoneN, normalFrom, noise } from '../kit.js';
import { shoe, pair, leather, suede } from '../models/ref-quiet-navy.js';
import { foldedTee, foldedKnit, hangingTee, fabric, rep, weaveN, heather, rod } from '../models/clothes.js';
import { foldedShirt, patternMat } from '../models/clothes-extra.js';
import { cap, concMat, block } from '../models/street-extra.js';
import { tunicHanging, woodMat } from '../models/modest.js';
const at=(S,o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
const BR='#281812',BK='#0c0c0e',DG='#121c16',OL='#61552d',BU='#3d1214';
const TILE='#dccfc6',flat={wall:TILE,backdrop:false,leaves:false,sun:[-1.1,1.6,.6],sunPower:200,fill:.95,exposure:.74,fStop:22};
const floor=S=>S.add(mesh(new T.PlaneGeometry(160,160),mat({color:TILE,roughness:.95}),[0,0,0],[-Math.PI/2,0,0]));
const four=(e,dist,w,h)=>({cam:[0,.35+dist*Math.sin(e),dist*Math.cos(e)],look:[0,.35,0],fov:2*Math.atan(h/2/dist)*180/Math.PI,cells:[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>{const z=b*h/4/Math.sin(e),k=(dist-z*Math.cos(e))/dist;return [a*w/4*k,z*(1-.0*b),k]})});
const P=four(.29,34,6,4),Q=four(.15,46,5.4,3.6),H=four(.95,30,6.9,4.6);
const cloth=(c,k=.12)=>fabric(c,{color:'#fff',map:rep(heather(c,k),.8),normalMap:rep(weaveN(),1.5),sheen:.25});
const lines=(bg,fg)=>patternMat((g,w)=>{g.fillStyle=bg;g.fillRect(0,0,w,w);g.fillStyle=fg;const n=26;for(let i=0;i<n;i++)g.fillRect(i*w/n,0,w/n*.28,w)},1.3);
const L={bg:'#f7f5f2',fg:'#112b46'},dark={wall:'#101216',leaves:false,sun:[-1.5,.75,.55],sunPower:520,fill:.10,exposure:.95};
const chuk=(c,o={})=>({kind:'chukka',m:leather(c),lace:'#1b1b1d',thread:'#6b5a48',welt:'#3a281c',...o});
const shop={wall:'#d9d2c6',leaves:false,sun:[-1.4,1.2,.5],sunPower:300,fill:.8,exposure:.72,fov:27,fStop:1.1,focus:[-.4,.4,2.2],build(S){
 S.add(mesh(new T.BoxGeometry(6.6,.22,9),woodMat('#8a5c34','#553419',2,1),[1.2,-.11,.6]));
 const cp=(o,x,y,z,r,k)=>at(S,o.clone(),x,y,z,r,k),t=foldedTee({color:'#aeb4bb',label:L}),n=foldedKnit({wide:.94,color:'#23303f'}),w=foldedKnit({wide:.94,color:'#d9d1c2'}),c1=cap({color:'#7a5a3c',brim:'#6b4d32'}),c2=cap({color:'#23303f',brim:'#1b2632'}),b=pair(chuk('#3b241a'));
 cp(t,-.6,0,2.7,.2,.66);cp(t,-.58,.2,2.68,.26,.66);cp(n,-.6,0,.9,.15,.66);cp(w,-.6,.3,.9,.12,.66);cp(n,-.58,.6,.88,.18,.66);cp(w,-.6,0,-.9,.1,.66);cp(n,-.6,.3,-.9,.14,.66);
 cp(c1,1.0,0,2.3,-.5,.76);cp(c2,1.2,0,.6,-.4,.76);cp(c1,1.4,0,-1.0,-.45,.76);cp(b,2.9,0,1.3,-.9,.66);cp(b,3.0,0,-.7,-.9,.66);
 S.add(mesh(new T.CylinderGeometry(.05,.05,14,32),mat({color:'#2a2a2c',metalness:.8,roughness:.4}),[1,3.6,-3],[0,0,Math.PI/2]));
 const hs=['#23303f','#b9ae9b'].map((c,i)=>hangingTee({color:c,detail:1,seed:i+1}));for(let i=0;i<7;i++){const o=hs[i%2];cp(o,-2.4+i*1.05,3.6-o.userData.rodY,-3,.42,1)}}};
boot({
 'ref-quiet-navy-pairs-wide':{...flat,...P,build(S){floor(S);const A=-.5;[{kind:'moc',m:leather(BR),sole:'#2a221d',crepe:true,lace:'#241a15',thread:'#5a4334'},chuk(BK),{kind:'derby',m:leather(DG),lace:'#141a16',thread:'#4c5a4c',welt:'#2a2119'},chuk('#2e1a12',{welt:'#5a3a26',lace:'#2a1a14'})].forEach((o,i)=>at(S,pair({...o,seed:i+1}),P.cells[i][0]-.05,0,P.cells[i][1],A,P.cells[i][2]*.86))}},
 'ref-quiet-navy-sides-wide':{...flat,...Q,build(S){floor(S);[{kind:'derby',m:leather(BK),lace:'#1b1b1d',thread:'#3c3a38',welt:'#1d1a18'},{kind:'loafer',m:leather(BU),sole:'#2a1a14',thread:'#7a4a3a',welt:'#4a2a1c'},{kind:'chukka',m:suede(OL),lace:'#4a4226',thread:'#a8986a',welt:'#6b5230',sole:'#3c3420'},{kind:'boat',m:suede('#74371f'),quarter:suede('#4d5136'),sole:'#5a3a26',lace:'#c9a672'}].forEach((o,i)=>at(S,shoe({...o,seed:i+2}),Q.cells[i][0],0,Q.cells[i][1],-.06,Q.cells[i][2]*.98))}},
 'ref-quiet-navy-shirts-wide':{...flat,...H,build(S){floor(S);const lb={bg:'#f7f5f2',fg:'#112b46',stitch:false},s=[[cloth('#7d93a8'),'#e9e4da'],[cloth('#3a2a21'),'#1d1510'],[lines('#ece6da','#2b3a55'),'#ece6da']];s.forEach(([m,b],i)=>at(S,foldedShirt({mat:m,button:b,label:lb}),H.cells[i][0],0,H.cells[i][1]+.05,.05,H.cells[i][2]));const c=cap({color:'#7a5a3c',brim:'#6b4d32',curve:.32}),g=new T.Group();c.rotation.y=-.6;g.add(c);g.rotation.x=.42;g.scale.setScalar(H.cells[3][2]*.98);g.position.set(H.cells[3][0]+.1,.35,H.cells[3][1]-.35);S.add(g)}},
 'ref-quiet-navy-hero-wide':{...dark,cam:[.2,1.25,7.4],look:[.1,.92,0],fov:23,fStop:1.6,focus:[.5,.5,.9],build(S){S.add(mesh(new T.PlaneGeometry(30,30),mat({color:'#1c1713',roughness:.5}),[0,.001,0],[-Math.PI/2,0,0]));
  const co=tunicHanging({color:'#1d242e',button:'#0f1114',showTag:false,wood:'#5a3a22',hook:'#8a7a5c'});at(S,co,.35,-.95,-1.6,.12,1.5);
  at(S,foldedKnit({wide:.98,color:'#23303f',seed:5}),-1.25,0,.1,.3,.95);at(S,foldedKnit({wide:.92,color:'#4a4038',rib:true}),-1.22,.44,.08,.24,.95);
  at(S,pair(chuk('#3b241a',{welt:'#5a3a26',lace:'#2a1a14'})),.75,0,.75,-.62,.86)}},
 'ref-quiet-navy-hero':{...dark,cam:[2.6,1.9,4.6],look:[.35,.42,.1],fov:20,fStop:1.4,focus:[.6,.45,.35],build(S){S.add(mesh(new T.PlaneGeometry(30,30),mat({color:'#1c1713',roughness:.5}),[0,.001,0],[-Math.PI/2,0,0]));at(S,pair(chuk('#3b241a',{welt:'#5a3a26',lace:'#2a1a14'})),0,0,0,-.35);at(S,foldedKnit({wide:.98,color:'#23303f',seed:5}),-.9,0,-1.5,.3,1.1)}},
 'ref-quiet-navy-1':{wall:'#b9b1a4',leaves:false,sun:[-1.3,1.05,.5],sunPower:420,fill:.55,exposure:.74,cam:[1.6,2.5,6.6],look:[.05,.45,0],fov:21,fStop:4,focus:[0,.4,.4],build(S){at(S,block(7,.6,7,concMat('#aaa294'),{sd:4}),0,-.6,-.6,.2);S.add(mesh(new T.PlaneGeometry(30,30),mat({color:'#8f887c',roughness:.95}),[0,-.6,0],[-Math.PI/2,0,0]));at(S,pair(chuk('#4a2a1e',{welt:'#6b452c',lace:'#2a1a14'})),0,0,.1,-.5)}},
 'ref-quiet-navy-shop-wide':{...shop,cam:[-1.9,2.5,8.6],look:[.75,.85,0]},
});
