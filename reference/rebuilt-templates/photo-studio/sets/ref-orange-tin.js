// Pictures for the orange-tin page: cups in the air, two sheets of products, a banner bottle, gifts and soap.
import { T, SIZE, R, rr, mat, mesh, canvas, boot } from '../kit.js';
import { garden, tin, cup, cupLid, powder, shower, goldBox, sachet, oilCarton, silverJar, amber, tape, cube, stone, pear, bomb, heartBox, teaSprig, at, LIDS } from '../models/ref-orange-tin.js';
import { smear } from '../models/beauty-extra.js';
import { lavender } from '../models/beauty.js';
import { citrus, disc, ORANGE } from '../models/ref-tilted-can.js';
import { normalFrom, noise } from '../kit.js';
const size=(w,h,sc)=>({get seed(){SIZE.wide=[w,h];return 7},...sc});
// far camera with a long lens, so every product in the sheet is seen from the same side
const E=.36,D=64,sheetCam={leaves:false,backdrop:false,sunPower:60,sun:[-.7,1.6,.9],fill:1.05,exposure:1.02,wall:'#ffffff',fov:6,cam:[0,Math.sin(E)*D,Math.cos(E)*D],look:[0,0,0],fStop:60,focus:[0,0,0]};
const VH=2*D*Math.tan(3*Math.PI/180),VW=VH*1.5;
const cells=(S,nx,ny,list,lift=.8,floor='#ffffff',e=E,VW=VH*1.5)=>{if(floor)S.add(mesh(new T.PlaneGeometry(400,400),mat({color:floor,roughness:1}),[0,0,0],[-Math.PI/2,0,0]));list.forEach((o,i)=>{if(!o)return;const x=(i%nx+.5)/nx*VW-VW/2,sy=VH/2-(Math.floor(i/nx)+.5)/ny*VH-lift;const g=new T.Group();g.add(o);const z=-sy/Math.sin(e),k=(D-z*Math.cos(e))/D;g.position.set(x*k,0,z*k);g.scale.setScalar(k);S.add(g)})};
// cups in the air, shared by the opening and the smaller card picture
const air=o=>({wall:'#dcd9d6',cam:[0,1.75,9.4],look:[.1,1.98,0],fov:24.5,sun:[-1.15,1.0,1.25],sunPower:560,fill:.6,exposure:.86,leafScale:1.1,leafDist:6,fStop:4,...o});
const cups=S=>{
  S.add(mesh(new T.BoxGeometry(5.2,.06,2.6),mat({color:'#fff',roughness:.03,transmission:.85,ior:1.5,attenuationColor:new T.Color('#2f9a94'),attenuationDistance:.8,thickness:1}),[-1.6,.14,0]));
  S.add(at(cup(),-.42,.171,.1,.12,.93));const t=new T.Group(),c=cup({lid:false});c.position.y=-.7;t.add(c);t.position.set(.5,2.5,.25);t.rotation.set(.2,.1,.27);t.scale.setScalar(.93);S.add(t);
  const l=cupLid();l.position.set(1.02,3.74,.1);l.rotation.set(.35,.4,-.28);l.scale.setScalar(.95);S.add(l);
  S.add(powder([[.3,3.14,.2,.2],[.04,3.2,.2,.22],[-.24,3.34,.15,.2],[-.44,3.58,.1,.17],[-.5,3.86,0,.16],[-.58,4.2,0,.1]],6000));};
// four tins, large, on a white table: sheet a and b
const TINS=[['birds','salt body scrub','with sea salt'],['peony','body cream','rich and slow'],['mango','body yoghurt','light and quick'],['iris','sugar body scrub','fine sugar'],['hibiscus','sugar body scrub','red flowers'],['citrus','body cream','orange and lime'],['batik','body butter','thick, for heels'],['wave','salt body scrub','coarse salt']];
const TE=.44,TU=5.8,TV=TU*1840/2400,four=n=>size(2400,1840,{...sheetCam,fill:.72,sun:[-1.1,1.5,.9],sunPower:95,exposure:1,fov:2*Math.atan(TV/2/D)*180/Math.PI,cam:[0,Math.sin(TE)*D,Math.cos(TE)*D],build(S){
  S.add(mesh(new T.PlaneGeometry(400,400),mat({color:'#ffffff',roughness:1}),[0,0,0],[-Math.PI/2,0,0]));
  TINS.slice(n,n+4).forEach(([k,t,s],i)=>{const o=tin(k,{t,s});o.rotation.y=.12+.05*(i%3);const x=(i%2-.5)*TU/2,sy=(i<2?.25:-.25)*TV-.52,z=-sy/Math.sin(TE),q=(D-z*Math.cos(TE))/D,g=new T.Group();g.add(o);g.position.set(x*q,0,z*q);g.scale.setScalar(q);S.add(g)})}});
boot({
 'ref-orange-tin-one-wide':size(1200,1104,{...sheetCam,fill:.72,sun:[-1.1,1.5,.9],sunPower:95,exposure:1,fov:2*Math.atan(1.334/D)*180/Math.PI,cam:[0,Math.sin(TE)*D,Math.cos(TE)*D],build(S){
  S.add(mesh(new T.PlaneGeometry(400,400),mat({color:'#ffffff',roughness:1}),[0,0,0],[-Math.PI/2,0,0]));const o=tin('citrus',{t:'mini body cream',s:'for your bag',small:true}),z=.66/Math.sin(TE),q=(D-z*Math.cos(TE))/D,g=new T.Group();o.rotation.y=.12;g.add(o);g.position.set(0,0,z*q);g.scale.setScalar(q);S.add(g)}}),
 'ref-orange-tin-four-a-wide':four(0),'ref-orange-tin-four-b-wide':four(4),
 // lids seen straight from above
 'ref-orange-tin-lids-wide':size(2160,1440,{...sheetCam,sunPower:40,sun:[-.5,2,.6],cam:[0,D,.02],build(S){cells(S,4,2,Object.keys(LIDS).map(k=>{const o=tin(k,{t:'body cream',s:'rich and slow'});o.scale.setScalar(1.08);const g=new T.Group();g.add(o);return g}),0,null,Math.PI/2)}}),
 // three card pictures side by side, with air around each
 'ref-orange-tin-cards-wide':size(2400,900,{...sheetCam,sunPower:300,sun:[-1.1,2.3,.9],fill:.8,build(S){const g=o=>{const x=new T.Group();x.add(o);return x};
  const hb=heartBox();hb.rotation.x=-.3;const a=g(at(hb,0,.02,0,-.2,1.55));
  const c=new T.Group(),lid=tin('mango');lid.scale.setScalar(1.22);lid.rotation.set(1.02,.1,-.16,'YXZ');lid.position.set(.72,1.1,-.5);c.add(lid);const s=smear({l:2.5,w:.62,color:'#e2a860',t:.26,curve:.4});s.rotation.y=1.0;s.position.set(-1.0,0,.6);c.add(s);
  const b=new T.Group();[['#f7d9c0',.52,-.62,.1],['#ef6a3a',.46,.42,-.25],['#fbf3e6',.4,.05,.85],['#8d7cc0',.34,.95,.6]].forEach(([k,q,x,z],i)=>b.add(at(bomb(k,q),x,0,z,i)));b.scale.setScalar(1.5);
  cells(S,3,1,[a,c,b],1.35,'#f4f4f4',E,VH*2400/900)}}),
 // orange slices and a gel patch on wet black stone
 'ref-orange-tin-wet':{get seed(){SIZE.hero=[1280,1280];return 11},backdrop:false,leaves:false,wall:'#050404',cam:[0,8.2,3.1],look:[0,0,0],fov:27,sun:[1.25,.95,-.9],sunPower:620,fill:.2,exposure:.86,fStop:3.2,focus:[.3,.1,-.5],build(S){
  const n=normalFrom(2048,2048,(g,w,h)=>noise(g,w,h,[[9000,2,9,.3],[260,14,40,.1]]),1.5);n.wrapS=n.wrapT=T.RepeatWrapping;
  S.add(mesh(new T.PlaneGeometry(14,14),mat({color:'#0b0908',roughness:.5,normalMap:n,clearcoat:.9,clearcoatRoughness:.22}),[0,0,0],[-Math.PI/2,0,0]));
  const lay=(o,x,y,z,rx,ry,rz)=>{const h=new T.Group();o.rotation.x=-Math.PI/2;h.add(o);h.position.set(x,y,z);h.rotation.set(rx,ry,rz);S.add(h)};
  lay(disc(1.12,.15,...ORANGE),.72,.17,-.92,.1,.4,-.06);lay(disc(.72,.13,...ORANGE),1.78,.34,.42,.0,1.2,.2);
  // gel patch: a soft crescent, see-through orange with dark seeds
  const q=new T.Shape();q.moveTo(-1.0,.1);q.bezierCurveTo(-.95,-.62,.35,-.8,1.0,-.12);q.bezierCurveTo(1.16,.1,.98,.34,.74,.22);q.bezierCurveTo(.3,.0,-.2,.02,-.56,.34);q.bezierCurveTo(-.78,.52,-1.02,.4,-1.0,.1);
  const gel=new T.Group();gel.add(mesh(new T.ExtrudeGeometry(q,{depth:.05,bevelEnabled:true,bevelSize:.05,bevelThickness:.045,bevelSegments:8,curveSegments:60}),mat({color:'#ff5c0c',roughness:.05,transmission:.3,ior:1.38,attenuationColor:new T.Color('#ff6a10'),attenuationDistance:.2,thickness:1,clearcoat:1,clearcoatRoughness:.03}),[0,.05,0],[-Math.PI/2,0,0]));
  const seed=mat({color:'#1a0d06',roughness:.4}),sg=new T.SphereGeometry(1,10,8);for(let i=0;i<150;i++){const a=rr(-.85,.9),t=rr(-.4,.12),m=mesh(sg,seed,[a,.148,-(t+.3*a*a-.1)]);const e=rr(.006,.017);m.scale.set(e*1.6,e*.7,e);m.rotation.y=R()*3;gel.add(m)}
  gel.position.set(-.86,.0,-1.12);gel.rotation.y=.42;gel.scale.setScalar(1.12);S.add(gel);
  const w=mat({color:'#fff',roughness:0,transmission:1,ior:1.33,thickness:.2}),dg=new T.SphereGeometry(1,36,20);for(let i=0;i<210;i++){const x=rr(-2.4,2.4),z=rr(-2.4,2.4),e=R()<.12?rr(.05,.1):rr(.012,.04),d=mesh(dg,w,[x,e*.12,z]);d.scale.set(e*rr(.9,1.2),e*.55,e);S.add(d)}
  for(let i=0;i<26;i++){const a=R()*7,d=Math.sqrt(R())*.95,e=rr(.02,.055),m=mesh(dg,w,[.72+Math.cos(a)*d,.27+Math.cos(a)*d*-.06,-.92+Math.sin(a)*d]);m.scale.set(e,e*.6,e);S.add(m)}}},
 'ref-orange-tin-air':{get seed(){SIZE.hero=[1000,1124];return 7},...air({look:[.12,1.62,0],fov:33}),build(S){cups(S)}},
 'ref-orange-tin':{get seed(){SIZE.hero=[1280,1280];return 7},...air(),build(S){cups(S)}},
 'ref-orange-tin-tins-wide':size(2160,1440,{...sheetCam,sunPower:70,cam:[0,Math.sin(.44)*D,Math.cos(.44)*D],build(S){const w=[['birds','salt body scrub','with sea salt'],['peony','body cream','rich and slow'],['mango','body yoghurt','light and quick'],['iris','sugar body scrub','fine sugar'],['hibiscus','sugar body scrub','red flowers'],['citrus','body cream','orange and lime'],['batik','body butter','thick, for heels'],['wave','salt body scrub','coarse salt']];cells(S,4,2,w.map(([k,t,s],i)=>{const o=tin(k,{t,s});o.rotation.y=.12+.06*(i%3);return o}),.52,null,.44)}}),
 'ref-orange-tin-goods-wide':size(2160,1440,{...sheetCam,build(S){const y=(o,a,s=1)=>{o.rotation.y=a;o.scale.setScalar(s);return o};cells(S,4,2,[y(shower(garden),0,1.12),y(shower('birds'),0,1.12),y(goldBox(),-.5,1.05),y(sachet(),0,1.15),y(silverJar(),0,1.05),y(oilCarton(),-.35,1.12),y(tin('citrus',{t:'mini body cream',s:'for your bag',small:true}),.1,.72),(()=>{const g=new T.Group(),t=tape();t.position.set(-.42,0,.2);t.rotation.y=.42;t.scale.setScalar(.66);g.add(t);return g})()],.95)}}),
 'ref-orange-tin-oil-wide':size(2160,864,{wall:'#c6c7ca',cam:[0,1.5,10],look:[0,1.42,0],fov:17.5,sun:[2.2,1.15,1.35],sunPower:400,fill:.62,exposure:.9,leaves:false,fStop:5,build(S){S.add(at(amber(),1.34,0,0,-.1,1))}}),
 'ref-orange-tin-gifts-wide':size(2160,1440,{...sheetCam,sunPower:240,fill:.85,build(S){const a=new T.Group(),hb=heartBox();hb.rotation.x=-.22;a.add(at(hb,0,.02,0,-.18,1.12));
  const b=new T.Group();[['#f7d9c0',.52,-.62,.1],['#ef6a3a',.46,.42,-.25],['#fbf3e6',.4,.05,.85],['#8d7cc0',.34,.95,.6]].forEach(([c,r,x,z],i)=>b.add(at(bomb(c,r),x,0,z,i)));b.scale.setScalar(1.22);
  const c=new T.Group(),lid=tin('mango');lid.scale.setScalar(.86);lid.rotation.set(1.05,.1,0,'YXZ');lid.position.set(.42,.78,-.62);c.add(lid);const s=smear({l:1.7,w:.34,color:'#f7d9ac',t:.12,curve:.3});s.rotation.y=.9;s.position.set(-.72,0,.5);c.add(s);
  const st=new T.Group();st.add(at(cube('plum',.95),-.6,0,0,.3));st.add(at(cube('violet',.95),.55,0,.1,-.25));st.add(at(cube('pink',.95),0,.95,.05,.75));
  cells(S,3,2,[a,b,c,at(cube('orange',1.6),0,0,0,.78),at(cube('violet',1.6),0,0,0,.78),st],.95,'#f4f3f2')}}),
 'ref-orange-tin-soap-wide':size(1800,1440,{wall:'#ecebea',cam:[0,2.1,11],look:[.1,.95,0],fov:30,sun:[-1.3,1.2,1.0],sunPower:520,fill:.62,exposure:.86,leafAt:[3.4,2.2,-3],fStop:4,build(S){
  const p=(o,x,z,y=0,r=0)=>{const h=new T.Group();h.add(o);S.add(at(h,x,y,z,r))};p(stone(.82,.82),-1.05,0,0,.25);p(cube('milk',.68),-1.08,0,.82,.1);p(cube('amber',.72),-1.02,.02,1.5,.45);p(stone(.86,1.0,'#7c746d'),.05,-.25,0,.1);p(pear(),.05,-.25,1.0,.4);p(stone(.7,.46,'#a39b92'),.98,.1,0,-.3);p(cube('plum',.74),.98,.1,.46,.2);p(cube('pink',.78),.2,.95,0,-.35);p(cube('orange',.6),-.72,1.0,0,.5);
  const v=new T.Group();for(let i=0;i<5;i++){const l=lavender({size:rr(1.9,2.4)});l.rotation.set(rr(-.12,.12),i,rr(-.16,.16));v.add(l)}p(v,1.35,-.5);const s=teaSprig({size:1.6});p(s,1.7,-.6,0,.4)}})
});
