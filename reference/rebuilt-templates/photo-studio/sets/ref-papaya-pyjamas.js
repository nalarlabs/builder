// Nightwear page "ref-papaya-pyjamas": printed pyjamas on hangers, a bed with gifts, close-ups, a voucher. Halves and thirds are cut apart later.
import { boot, T, RoundedBoxGeometry, mat, mesh, text } from '../kit.js';
import { nightwear, cotton, plain, velvet, PRINT, gift, voucher, linen, pillow, panelWall, V, woodMat, sheet, seedP, bowOf } from '../models/ref-papaya-pyjamas.js';
const put=(S,o,p,ry=0,s=1)=>{o.position.set(...p);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
const bar=(S,x,y,z,len,c='#c9b48c')=>S.add(mesh(new T.CylinderGeometry(.022,.022,len,28),mat({color:c,metalness:1,roughness:.3}),[x,y,z],[0,0,Math.PI/2]));
const hung=(S,o,x,y,z,ry=0,s=1)=>{o.traverse(c=>{if(c.userData.hook)c.rotation.y=Math.PI/3-ry});return put(S,o,[x,y-.36*s+.03,z],ry,s)}; // however the clothes turn, the hook stays across the rail
const WALL='#f0dccb',rail={wall:WALL,backdrop:false,leaves:false,sun:[-1.5,1.5,1.9],sunPower:170,fill:1.0,exposure:.86,cam:[0,2.1,17.5],look:[0,2.08,0],fov:18.6,fStop:9};
const railStage=S=>{S.add(panelWall({plainWall:true,color:WALL,z:-.62,off:.2}));S.add(mesh(new T.PlaneGeometry(30,30),mat({color:'#e2cbb4',roughness:.8}),[0,0,0],[-Math.PI/2,0,0]));bar(S,0,4.62,0,12)};
const split=(S,l,r,x=0,z=-.7)=>{for(const[c,s]of[[l,-1],[r,1]])S.add(mesh(new T.PlaneGeometry(9,14),c.isMaterial?c:mat({color:c,roughness:.9}),[x+s*4.5,2,z]))};
boot({
 'ref-papaya-pyjamas-rail-a-wide':{...rail,build(S){railStage(S);
  hung(S,nightwear({kind:'short',m:cotton(PRINT.papaya(),1.15),trim:'#d9553f',button:'#f3e6d3',seed:1,wide:1.1}),-2.86,4.62,0,.10);
  hung(S,nightwear({m:cotton(PRINT.kamboja(),1.15),trim:'#c9503e',seed:2,wide:1.1}),0,4.62,0,-.06);
  hung(S,nightwear({kind:'short',m:cotton(PRINT.koi(),1.0,{roughness:.42,sheen:.5}),trim:'#5a1637',button:'#f6d5dc',seed:3,wide:1.1}),2.86,4.62,0,-.10)}},
 'ref-papaya-pyjamas-rail-b-wide':{...rail,build(S){railStage(S);
  hung(S,nightwear({m:cotton(PRINT.stripe(),1.5),trim:'#f9f3ee',button:'#f9f3ee',seed:4,wide:1.1}),-2.86,4.62,0,.08);
  hung(S,nightwear({kind:'dress',m:cotton(PRINT.lemon(),1.3),trim:'#fbf7ee',seed:5}),0,4.62,0,-.05,1.18);
  hung(S,nightwear({m:cotton(PRINT.argyle(),1.35),trim:'#fbeee4',button:'#fbeee4',seed:6,wide:1.1}),2.86,4.62,0,-.08)}},
 'ref-papaya-pyjamas-new-wide':{wall:'#3a2418',backdrop:false,leaves:false,sun:[-1.5,1.1,1.5],sunPower:265,fill:.62,exposure:.92,cam:[0,2.75,8.4],look:[0,2.72,0],fov:19.5,fStop:3,build(S){split(S,woodMat('#8a5233','#5c341d',2,3),'#b9adb1');bar(S,0,4.12,-.05,9,'#b8935a');
  hung(S,nightwear({m:cotton(PRINT.fern(),1.15,{roughness:.5,sheen:.4}),trim:'#d98a3c',button:'#e8c79a',legs:false,seed:7,len:.62}),-1.12,4.12,-.05,.14,1.22);
  hung(S,nightwear({kind:'robe',m:velvet('#5c2a48'),lapelM:cotton(PRINT.stripe({bg:'#d59ba0',a:'#a35a68',n:12,r:.5}),1.2),trim:'#a35a68',seed:8}),1.12,4.12,-.05,-.12,1.22)}},
 'ref-papaya-pyjamas-men-wide':{wall:'#2a1d14',backdrop:false,leaves:false,sun:[-1.5,1.1,1.5],sunPower:255,fill:.62,exposure:.92,cam:[0,2.75,8.4],look:[0,2.72,0],fov:19.5,fStop:3,build(S){split(S,woodMat('#70503a','#4a3324',2,3),'#737852');bar(S,0,4.12,-.05,9,'#b8935a');
  hung(S,nightwear({m:cotton(PRINT.frond(),1.35),trim:'#c98a4a',button:'#e9dcc4',legs:false,seed:9,len:.60}),-1.12,4.12,-.05,.12,1.22);
  hung(S,nightwear({m:cotton(PRINT.check(),1.05),trim:'#2f7a4a',lapel:'#2c6a45',button:'#e9b23c',legs:false,seed:10,len:.56}),1.12,4.12,-.05,-.12,1.22);
  // a paper star on a ribbon
  const s=new T.Shape();for(let k=0;k<10;k++){const a=Math.PI/2+k/10*Math.PI*2,r=k%2?.155:.33;k?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}s.closePath();const st=mesh(new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.03,bevelThickness:.04,bevelSegments:5}),mat({color:'#e8662c',roughness:.38,metalness:.25,clearcoat:.4}),[1.62,3.05,.42],[0,-.15,.12]);S.add(st);S.add(mesh(new T.CylinderGeometry(.018,.018,1.5,16),mat({color:'#c8502a',roughness:.5}),[1.70,2.12,.44],[0,0,.10]))}},
 'ref-papaya-pyjamas-hero-wide':{wall:'#3a2a20',backdrop:false,leaves:false,sun:[-1.6,1.25,1.2],sunPower:300,fill:.55,exposure:.86,cam:[-1.15,2.55,9.6],look:[-1.02,1.72,0],fov:24,fStop:3.2,focus:[.4,1.3,1.1],build(S){
  const hb=woodMat('#8a5a36','#4c2c18',3,1.2),H=(w,h,d,x,y,z,m=hb)=>S.add(mesh(new RoundedBoxGeometry(w,h,d,4,.05),m,[x,y,z]));S.add(mesh(new T.PlaneGeometry(24,12),mat({color:'#b7a98c',roughness:.92}),[0,5,-1.75]));
  H(11,2.5,.16,0,1.7,-1.45);H(11.3,.16,.34,0,2.98,-1.42);for(const x of[-5.0,-2.5,0,2.5,5.0])H(.12,2.4,.26,x,1.7,-1.40);
  const w=plain('#efe9e2');S.add(linen(13,7,w,{amp:.26,f:.8,n:420,seed:3}));
  const pl=(x,y,z,rx,rz,W=2.5,m=w,sd=1)=>{const p=pillow(W,1.6,.72,m,sd);p.position.set(x,y,z);p.rotation.set(rx,0,rz,'ZXY');S.add(p)};pl(-3.5,1.02,-.95,-.32,.05,2.6,w,2);pl(3.45,1.02,-.95,-.32,-.06,2.6,w,4);pl(-2.55,.86,-.35,-.42,-.05,2.2,w,6);
  hung(S,nightwear({m:cotton(PRINT.night(),1.25,{roughness:.6,sheen:.4}),trim:'#e88f9e',button:'#f4d9c8',legs:false,seed:12,len:.6}),.62,3.95,-1.12,-.03,1.28);S.add(mesh(new T.SphereGeometry(.05,20,14),mat({color:'#c9a25a',metalness:1,roughness:.3}),[.62,3.97,-1.4]));
  const pp=cotton(PRINT.party(),1.5,{roughness:.55,sheen:0}),rb=plain('#1f5a3c',{roughness:.45,sheen:.7});
  put(S,gift({w:1.75,h:.92,d:1.3,paper:pp,rib:rb,bow:0}),[.72,.12,.75],.10);put(S,gift({w:1.45,h:.72,d:1.15,paper:pp,rib:rb,bow:1.0,drop:true}),[.55,1.05,.75],-.16);put(S,gift({w:1.05,h:.62,d:.95,paper:pp,rib:rb,bow:.8}),[2.0,.13,1.15],-.35);put(S,gift({w:1.1,h:.55,d:.95,paper:pp,rib:rb,bow:.85}),[-.72,.14,1.25],.32)}},
 'ref-papaya-pyjamas-gift-wide':{wall:'#3a241a',backdrop:false,leaves:false,sun:[-1.4,1.35,1.4],sunPower:300,fill:.50,exposure:.86,cam:[0,1.8,9.3],look:[0,1.58,0],fov:24,fStop:4,focus:[-1.4,1,.4],build(S){
  // left: gifts in a dim room. right: voucher on linen, seen from the front
  S.add(mesh(new T.PlaneGeometry(9,12),mat({color:'#33291d',roughness:.9}),[-4.5,3,-2.3]));S.add(mesh(new T.PlaneGeometry(9,9),woodMat('#6b4229','#371d10',2,2),[-4.5,0,0],[-Math.PI/2,0,0]));
  const red=plain('#5f1420',{roughness:.5,sheen:.8}),gr=plain('#23402c',{roughness:.5,sheen:.8}),ro=mat({color:'#b8636a',roughness:.75}),cr=mat({color:'#efe3cf',roughness:.8}),st=cotton(PRINT.stripe({bg:'#f0d5cb',a:'#a83038',n:14,r:.52}),1.0,{roughness:.7,sheen:0});
  const name=mat({color:'#fff',roughness:.8});
  put(S,gift({w:1.35,h:.86,d:1.15,paper:ro,rib:red,bow:1,rw:.13,drop:true}),[-2.15,0,.55],.10);put(S,gift({w:1.15,h:.74,d:1.05,paper:cr,rib:gr,bow:.9,rw:.12,drop:true}),[-.78,0,.75],-.14);put(S,gift({w:1.6,h:.74,d:1.15,paper:st,rib:red,bow:1.05,rw:.13,drop:true}),[-1.66,1.13,.15],.07);S.add(mesh(new RoundedBoxGeometry(1.7,.27,1.2,4,.02),cr,[-1.66,.995,.15]));put(S,gift({w:1.1,h:.98,d:.95,paper:cr}),[-1.86,1.87,.0],-.06);
  const lb=mesh(new T.PlaneGeometry(.78,.36),mat({color:'#fff',roughness:.8,map:(()=>{const c=document.createElement('canvas');c.width=1024;c.height=472;const g=c.getContext('2d');g.fillStyle='#efe3cf';g.fillRect(0,0,1024,472);text(g,'Nalar',512,300,'500 260px "Didot","Bodoni 72",serif','#3a2f45','0px','center');const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})()}));lb.position.set(-1.86-.03,2.38,.482);lb.rotation.y=-.06;S.add(lb);
  // baubles and warm lights behind
  for(const[x,y,z,r,c]of[[-3.3,3.5,-1.5,.2,'#8c1f26'],[-2.75,2.95,-1.6,.15,'#d9a34a'],[-3.2,2.3,-1.4,.17,'#c86f6a'],[-.6,3.7,-1.6,.17,'#8c1f26'],[-1.0,3.2,-1.8,.13,'#d9a34a']]){S.add(mesh(new T.SphereGeometry(r,40,28),mat({color:c,roughness:.25,metalness:.35,clearcoat:.5}),[x,y,z]));S.add(mesh(new T.CylinderGeometry(.008,.008,4,8),mat({color:'#b08a4e'}),[x,y+2+r,z]))}
  for(let i=0;i<26;i++){const a=i*2.39;S.add(mesh(new T.SphereGeometry(.035,12,8),mat({color:'#000',emissive:new T.Color('#ffb45a'),emissiveIntensity:9}),[-2.0+1.9*Math.sin(a*1.7)*.95,2.0+((i*.37)%2.2),-1.95]))}
  const l=linen(5,7,plain('#ece5da'),{amp:.13,f:1.5,n:360,seed:8}),W=new T.Group();l.rotation.x=Math.PI/2;W.add(l);W.position.set(2.52,1.8,.0);S.add(W);
  const card=voucher({w:2.05,h:1.24,paint:(g,w,h)=>{g.fillStyle='#4a1224';g.fillRect(0,0,w,h);g.save();g.beginPath();g.moveTo(0,0);g.lineTo(w*.60,0);g.quadraticCurveTo(w*.42,h*.42,w*.34,h);g.lineTo(0,h);g.closePath();g.clip();PRINT.night({bg:'#4a1224',a:'#d9695c',b:'#f3b3a0',a2:'#f0c3b4',b2:'#c2566a',leaf:'#5f7a48',leaf2:'#96a35c'})(g,w*.72);g.setTransform(1,0,0,1,0,w*.72);PRINT.night({bg:'#4a1224',a:'#d9695c',b:'#f3b3a0',a2:'#f0c3b4',b2:'#c2566a',leaf:'#5f7a48',leaf2:'#96a35c'})(g,w*.72);g.restore();text(g,'Nalar',w*.93,h*.27,`500 ${h*.19}px "Didot","Bodoni 72",serif`,'#f3d9cd','0px','right');text(g,'Gift voucher',w*.93,h*.86,`400 ${h*.125}px "Didot","Bodoni 72",serif`,'#f3d9cd','0px','right')}});card.position.set(1.32,1.72,.24);card.rotation.set(-.03,-.05,0);S.add(card)}},
 // the collar of the papaya set from near, for its product page
 'ref-papaya-pyjamas-close':{...rail,cam:[-.12,3.78,9],look:[-.05,3.72,0],fov:11.5,fStop:5,focus:[0,3.8,.3],build(S){railStage(S);hung(S,nightwear({kind:'short',m:cotton(PRINT.papaya(),1.15),trim:'#d9553f',button:'#f3e6d3',seed:1,wide:1.1}),0,4.62,0,.10)}},
 // three full-width scenes, each one room with one light
 'ref-papaya-pyjamas-room-wide':{wall:'#6b4030',backdrop:false,leaves:false,sun:[-1.6,1.35,1.7],sunPower:250,fill:.62,exposure:.86,cam:[0,2.3,12],look:[0,2.32,0],fov:24.8,fStop:5,focus:[0,2.5,.2],build(S){
  S.add(panelWall({plainWall:true,color:'#8a5140',z:-.75,off:.5}));S.add(mesh(new T.PlaneGeometry(30,12),woodMat('#7a4d30','#40240f',3,2),[0,0,0],[-Math.PI/2,0,0]));bar(S,0,4.34,0,14,'#b8935a');
  hung(S,nightwear({kind:'robe',m:velvet('#5a2745'),lapelM:cotton(PRINT.stripe({bg:'#c98a90',a:'#8f4a58',n:12,r:.5}),1.2),trim:'#8f4a58',seed:8}),-3.12,4.34,0,.22,1.25);
  hung(S,nightwear({m:cotton(PRINT.fern(),1.15,{roughness:.5,sheen:.4}),trim:'#d98a3c',button:'#e8c79a',seed:7,wide:1.1}),.06,4.34,0,-.04);
  hung(S,nightwear({kind:'dress',m:cotton(PRINT.lemon(),1.3),trim:'#fbf7ee',seed:5}),-1.52,4.34,0,.12,1.14);
  hung(S,nightwear({m:cotton(PRINT.stripe(),1.5),trim:'#c9737c',button:'#f9f3ee',seed:4,wide:1.1}),1.62,4.34,0,-.10);
  hung(S,nightwear({kind:'short',m:cotton(PRINT.argyle(),1.35),trim:'#fbeee4',button:'#fbeee4',seed:6,wide:1.1}),3.16,4.34,0,-.20)}},
 'ref-papaya-pyjamas-match-wide':{wall:'#b98272',backdrop:false,leaves:false,sun:[-1.6,1.3,1.5],sunPower:270,fill:.60,exposure:.86,cam:[-.2,2.6,11],look:[-.05,2.22,0],fov:25,fStop:4.5,focus:[0,2.5,-.6],build(S){
  S.add(panelWall({plainWall:true,color:'#c08a78',z:-1.6,off:.9}));bar(S,0,4.36,-1.05,14,'#b8935a');
  const F=()=>PRINT.frond({bg:'#24553f',a:'#c3d3bd',b:'#7fa68c',eye2:'#143a2c',eye3:'#d9b45a'}),M=k=>cotton(F(),1.35*k),o={trim:'#d08a52',button:'#e9dcc4',wide:1.1};
  hung(S,nightwear({...o,m:M(1),seed:9}),-2.45,4.36,-1.05,.10,1.06);hung(S,nightwear({...o,kind:'short',m:M(1.1),seed:14}),-.62,4.36,-1.05,.03,.98);hung(S,nightwear({...o,m:M(1.45),seed:15}),1.05,4.36,-1.05,-.05,.74);hung(S,nightwear({...o,kind:'short',m:M(1.75),seed:16}),2.42,4.36,-1.05,-.10,.60);
  const w=plain('#efe6dc');S.add(linen(14,7,w,{amp:.22,f:.8,n:420,seed:3}));
  const pl=(x,y,z,rx,rz,W,m,sd)=>{const p=pillow(W,1.5,.70,m,sd);p.position.set(x,y,z);p.rotation.set(rx,0,rz,'ZXY');S.add(p)};
  pl(-3.7,.92,-.55,-.36,.06,2.5,w,2);pl(3.6,.92,-.55,-.36,-.06,2.5,w,4);pl(-2.45,.78,.0,-.46,-.05,1.9,M(1),6);pl(2.5,.78,.05,-.46,.07,1.9,M(1),7)}},
 'ref-papaya-pyjamas-band-wide':{wall:WALL,backdrop:false,leaves:false,sun:[-1.5,1.3,1.7],sunPower:220,fill:.80,exposure:.82,cam:[-.15,2.9,11],look:[-.15,2.86,0],fov:22,fStop:5,focus:[1.4,3,.2],build(S){
  S.add(panelWall({plainWall:true,color:'#d9b9a2',z:-.95,off:.2,rail:1.1}));bar(S,0,4.08,0,14);
  const h=(o,x,s=1.12)=>hung(S,nightwear({wide:1.1,...o}),x,4.08,0,-.92,s);
  h({m:cotton(PRINT.stripe(),1.5),trim:'#c9737c',seed:4},-.35);h({kind:'short',m:cotton(PRINT.papaya(),1.15),trim:'#d9553f',button:'#f3e6d3',seed:1},.25);h({m:cotton(PRINT.kamboja(),1.15),trim:'#c9503e',seed:2},.85);h({kind:'short',m:cotton(PRINT.koi(),1.0,{roughness:.42,sheen:.5}),trim:'#5a1637',button:'#f6d5dc',seed:3},1.45);h({m:cotton(PRINT.argyle(),1.35),trim:'#fbeee4',button:'#fbeee4',seed:6},2.05);h({kind:'dress',m:cotton(PRINT.lemon(),1.3),trim:'#fbf7ee',seed:5},2.65,1.2)}},
});
