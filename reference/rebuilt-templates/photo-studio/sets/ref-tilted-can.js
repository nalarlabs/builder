// Slim cans, cartons and bright tile tables for the ref-tilted-can page.
import { T, RoundedBoxGeometry, mat, mesh, boot, rr, R } from '../kit.js';
import { can, citrus, disc, cherry, seal, wide, slice, blade, sheetOf, DR, ORANGE, LEMON, LIME, BLOOD, FAT, MID, H } from '../models/ref-tilted-can.js';
import { tileWall, table, board, windowLight } from '../models/food-extra.js';
import { drink, ice, mint, leaf } from '../models/b-new.js';
const PI=Math.PI,ALL=['cherry','lime','ginger','orange','lychee'];
const cut={leaves:false,backdrop:false,fStop:60,wall:'#0000ff',sun:[-1.25,.95,1.5],sunPower:300,fill:.6,exposure:.88};
const strips=(S,k=1)=>{for(const[x,w,p]of[[-9,3,9],[10,1.6,7]]){const l=new T.RectAreaLight('#fffaf0',p*k,w,12);l.position.set(x,3,9);l.lookAt(0,1.3,0);S.add(l)}};
const put=(S,o,x,y,z,r=[0,0,0],s=1)=>{o.position.set(x,y,z);o.rotation.set(...r);o.scale.setScalar(s);S.add(o);return o};
const box=(G,w,h,d,c,p,o={})=>G.add(mesh(new RoundedBoxGeometry(w,h,d,3,.012),mat({color:c,roughness:.6,...o}),p));
function carton(keys,{cols=2,rows=2}={}){const G=new T.Group,g=1.1,W=cols*g+.06,D=rows*g+.06,h=1.32,C='#0a6a66';
 keys.forEach((k,i)=>{const c=can(k,{wet:0,turn:rr(-.12,.12)});c.position.set((i%cols-(cols-1)/2)*g,.03,((rows-1)/2-Math.floor(i/cols))*g);G.add(c)});
 box(G,W,.03,D,C,[0,.015,0]);for(const s of[-1,1]){box(G,W,h,.035,C,[0,h/2,s*D/2]);box(G,.035,h,D,C,[s*W/2,h/2,0])}
 const front=(w2,h2,big)=>(c,w,e)=>{c.fillStyle=C;c.fillRect(0,0,w,e);c.globalAlpha=.55;slice(c,w*.92,e*.95,e*.62,'#07504e',C);slice(c,w*.12,e*.02,e*.4,'#138c86',C);c.globalAlpha=1;wide(c,big[0],w*.05,e*.3,FAT,e*.235,'#fff8b5',1.12);wide(c,big[1],w*.05,e*.52,FAT,e*.235,'#fff8b5',1.12);c.save();c.translate(0,e*.655);c.rotate(-.02);c.fillStyle='#ff258e';c.fillRect(-20,-e*.055,w+60,e*.1);wide(c,'SPARKLING MOCKTAILS WITH REAL FRUIT',w*.05,e*.022,FAT,e*.062,'#fff8b5',1.05,'left',.02);c.restore();
  const L=['cherry','lime','ginger','orange'];L.forEach((k,i)=>{const d=DR[k],x=w*(.05+(i%2)*.29),y=e*(.76+Math.floor(i/2)*.11);c.fillStyle=k==='lime'?'#138c86':d.bg;c.fillRect(x,y,w*.275,e*.095);wide(c,d.name.join(' '),x+w*.014,y+e*.066,FAT,e*.054,d.ink,1.02)});wide(c,big[2],w*.66,e*.835,MID,e*.07,'#fff8b5',1.05);wide(c,'250 ml each',w*.66,e*.93,MID,e*.052,'#ffa1ce',1.05)};
 const f=sheetOf(W-.02,h-.02,2000,Math.round(2000*h/W),front(W,h,keys.length>4?['Party','Twelve','12 cans']:['Mixed','Four','4 cans']));f.position.set(0,h/2,D/2+.022);G.add(f);
 const s=sheetOf(D-.02,h-.02,1600,Math.round(1600*h/D),(c,w,e)=>{c.fillStyle=C;c.fillRect(0,0,w,e);c.globalAlpha=.6;slice(c,w*.1,e*1.0,e*.6,'#07504e',C);c.globalAlpha=1;seal(c,w*.5,e*.48,e*.37,'#ff258e','#fff8b5')});s.position.set(W/2+.022,h/2,0);s.rotation.y=PI/2;G.add(s);const s2=s.clone();s2.position.x=-W/2-.022;s2.rotation.y=-PI/2;G.add(s2);
 // handle board in the middle
 const q=new T.Shape,HW=W*.98/2,T0=3.72;q.moveTo(-HW,0);q.lineTo(HW,0);q.lineTo(HW,2.0);q.quadraticCurveTo(HW*.95,2.75,HW*.62,2.95);q.lineTo(HW*.55,T0-.2);q.quadraticCurveTo(HW*.52,T0,HW*.36,T0);q.lineTo(-HW*.36,T0);q.quadraticCurveTo(-HW*.52,T0,-HW*.55,T0-.2);q.lineTo(-HW*.62,2.95);q.quadraticCurveTo(-HW*.95,2.75,-HW,2.0);const o=new T.Path,hw=Math.min(.42,HW*.32);o.absarc(hw,3.42,.12,-PI/2,PI/2,false);o.absarc(-hw,3.42,.12,PI/2,PI*1.5,false);q.holes.push(o);
 G.add(mesh(new T.ExtrudeGeometry(q,{depth:.035,bevelEnabled:false,curveSegments:24}),mat({color:C,roughness:.6}),[0,.03,rows%2?g/2-.0175:-.0175]));return G}
const glassOf=(o,n)=>{const g=drink({h:1.5,r0:.42,r1:.5,top:1.12,iceN:9,...o}).G;return g};
boot({
 'ref-tilted-can-front-wide':{...cut,cam:[0,1.34,60],look:[0,1.34,0],fov:3.18,focus:[0,1.34,.5],seed:4,build(S){strips(S);ALL.forEach((k,i)=>put(S,can(k,{wet:360}),(i-2)*1.0*1.0,0,0,[0,0,0],.86))}},
 'ref-tilted-can-top-wide':{...cut,cam:[0,22,56],look:[0,1.3,0],fov:3.18,focus:[0,1.6,.5],seed:9,build(S){strips(S);ALL.forEach((k,i)=>put(S,can(k,{wet:360,turn:-.1}),(i-2)*1.0,.18,0,[0,0,0],.82))}},
 'ref-tilted-can-pack-wide':{...cut,cam:[0,9,34],look:[0,1.72,0],fov:7.4,focus:[0,1.6,1],seed:3,build(S){strips(S,.8);put(S,carton(['cherry','lime','ginger','orange']),-1.78,.1,0,[0,-.5,0],.86);put(S,carton(['cherry','lime','ginger','orange','lime','orange','cherry','ginger','ginger','cherry','orange','lime'],{cols:4,rows:3}),1.68,.35,-1.0,[0,-.42,0],.6)}},
 'ref-tilted-can-table-wide':{leaves:false,backdrop:false,wall:'#f3b21c',sun:[-1.5,1.15,1.2],sunPower:620,fill:.6,exposure:.82,cam:[0,2.0,12],look:[0,1.45,0],fov:19,focus:[0,1.3,.6],fStop:3,seed:5,build(S){
  S.add(tileWall({z:-1.7,size:.72,w:9,h:5,colors:['#f2ac14','#f6b622','#eea40c'],grout:'#d98a08'}));S.add(table({color:'#f7e3b4',w:12}));put(S,board({r:1.38,h:.12}),-1.12,0,.18);
  put(S,can('ginger',{wet:500}),-1.75,.12,.1,[0,.1,0],.86);put(S,can('orange',{wet:500}),-.46,.12,-.22,[0,.16,0],.86);
  put(S,glassOf({milk:'#e86a12',mid:'#f6952a',dark:'#ffc061',split:.5,swirl:.4}),1.0,0,.25,[0,.4,0],1);put(S,disc(.4,.07,...ORANGE),1.42,1.32,.42,[0,.25,.2]);
  put(S,citrus(.42,...ORANGE),-2.72,.378,.80,[-.15,.25,0],.9);put(S,citrus(.42,...ORANGE),2.15,.4,.55,[-.3,.2,.4]);put(S,mesh(new T.SphereGeometry(.46,90,60),mat({color:'#f08a14',roughness:.42,clearcoat:.2})),2.35,.45,-.5);put(S,mesh(new T.SphereGeometry(.46,90,60),mat({color:'#f08a14',roughness:.42,clearcoat:.2})),-3.05,.45,-.35);
  put(S,disc(.3,.06,...LIME),-1.35,.16,1.05,[-PI/2,0,0]);put(S,disc(.3,.06,...LIME),-1.05,.24,1.15,[-PI/2+.22,.15,0]);put(S,mint(1.3),1.05,1.2,.15,[0,.6,0])}},
 'ref-tilted-can-teal-wide':{leaves:false,backdrop:false,wall:'#0a6a66',sun:[1.4,1.1,1.25],sunPower:620,fill:.62,exposure:.9,cam:[0,2.0,12],look:[0,1.42,0],fov:19,focus:[0,1.3,.6],fStop:3,seed:8,build(S){
  S.add(tileWall({z:-1.7,size:.5,w:9,h:5,colors:['#0b8178','#0f8f84','#08726c','#149a8c'],grout:'#075a55'}));S.add(table({color:'#d9efe2',w:12}));
  put(S,can('lime',{wet:500}),-1.5,0,0,[0,.15,0],.86);put(S,can('cherry',{wet:500}),1.6,0,-.2,[0,.15,0],.86);
  put(S,glassOf({milk:'#a9c81e',mid:'#d3dc4a',dark:'#eeeb9a',split:.45,swirl:.35}),0,0,.3,[0,.2,0],1.05);put(S,disc(.36,.07,...LIME),.42,1.36,.5,[0,-.25,-.15]);put(S,mint(1.3),-.08,1.25,.25,[0,1,0]);
  put(S,citrus(.36,...LIME),-.75,.36,1.15,[-.2,.2,0]);put(S,citrus(.4,...LEMON),2.35,.4,-.35,[-.2,-.3,.3]);put(S,citrus(.36,...LIME),-2.5,.36,.5,[-.3,.5,0]);
  for(const[x,z,r,q]of[[2.35,.75,.2,0],[2.68,.55,.21,1.8],[2.1,1.1,.19,3],[-2.35,-.5,.2,.5]])put(S,cherry(r),x,0,z,[0,q,0],1.15);for(const[x,z]of[[.75,1.25],[1.05,1.4],[-1.7,1.35]])put(S,ice(.3,x),x,.14,z,[0,x*3,0])}},
 'ref-tilted-can-fruit-wide':{leaves:false,backdrop:false,wall:'#e2430a',sun:[-1.2,1.5,.9],sunPower:560,fill:.8,exposure:.85,cam:[0,14,.01],look:[0,0,0],fov:16.5,focus:[0,.2,0],fStop:6,seed:6,build(S){S.add(mesh(new T.PlaneGeometry(14,10),mat({color:'#e2430a',roughness:.8}),[0,-.01,0],[-PI/2,0,0]));
  const F=[ORANGE,BLOOD,LEMON,ORANGE,LIME,BLOOD,ORANGE,LEMON];let k=0;for(let j=0;j<4;j++)for(let i=0;i<5;i++){const c=F[(i*3+j*5)%8],r=c===LIME?.52:c===LEMON?.6:.72;put(S,disc(r,.1,...c),(i-2+(j%2?.5:0))*1.36+rr(-.08,.08)-.3,.06+(k++%3)*.11,(j-1.5)*1.12+rr(-.08,.08),[-PI/2+rr(-.05,.05),rr(-.05,.05),rr(0,6)])}
  for(const[x,z]of[[-2.3,.55],[1.05,-1.0],[.45,1.25],[2.4,.1],[-.85,-.2]])put(S,cherry(.24),x,.42,z,[rr(-.3,.3),rr(0,6),rr(-.2,.2)])}},
 // big slices lit from behind on black, dark in the middle row where words sit
 'ref-tilted-can-glow-wide':{leaves:false,backdrop:false,wall:'#000000',sun:[-.4,1,.6],sunPower:0,fill:.015,exposure:1,cam:[0,0,30],look:[0,0,0],fov:18.2,fStop:3,focus:[0,0,0],seed:12,build(S){
  for(const[x,y,r,q,tx,ty,k]of[[-7.75,.5,2.95,.2,0,.12,1],[0,3.95,2.9,1.1,-.1,0,1.15],[.1,-3.8,2.9,.5,.1,0,1.2],[7.95,-.25,2.95,.8,0,-.12,1]]){const d=disc(r,.12,'#6f9a2c','#a6bf62','#86ad34','#33580c','#dcec94');d.traverse(m=>{if(!m.isMesh)return;m.material=m.material.clone();m.material.emissive=new T.Color('#ffffff');m.material.emissiveIntensity=.5*k;if(m.material.map)m.material.emissiveMap=m.material.map;else m.material.emissive=new T.Color('#4c7a14');m.material.clearcoat=.25;m.material.roughness=.45});put(S,d,x,y,0,[tx,ty,q])}}},
});
