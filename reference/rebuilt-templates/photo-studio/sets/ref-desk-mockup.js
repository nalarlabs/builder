// Reference study "desk-mockup": screen on an oak sideboard, papers on a table, a canvas bag, a small studio, a card on a glass block, a phone in hard light.
import { T, RoundedBoxGeometry, mat, mesh, lathe, prof, canvas, normalFrom, noise, text, stoneN, weave, rr, SIZE, boot } from '../kit.js';
import { timber, grain } from '../models/c-new.js';
import { sheet, photoCamera, tripod } from '../models/a-new.js';
import { toteFlat } from '../models/clothes-extra.js';
import * as D from '../models/ref-desk-mockup.js';
SIZE.product=[1200,1600];SIZE.wide=[1800,1080];SIZE.hero=[1400,1400];
const PI=Math.PI,I={};for(const k of Object.keys(D)){I[k]=new Image();I[k].src=D[k]}
const pic=k=>(g,w,h)=>g.drawImage(I[k],0,0,w,h);
const tex=(k,w=1500)=>canvas(w,Math.round(w*I[k].naturalHeight/I[k].naturalWidth),pic(k));
const put=(S,o,x,y,z,rx=0,ry=0,rz=0)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz);S.add(o);return o};
const bx=(w,h,d,m,r=.02)=>mesh(new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2.1,h/2.1,d/2.1)),m);
const board=(w,h,d,m,ax,r=.02)=>mesh(grain(new RoundedBoxGeometry(w,h,d,4,r),ax,4.6),m);
const flat=(c,r=.6)=>mat({color:c,roughness:r});
const rep=(t,x,y=x)=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y);return t};
// screen on a bent metal foot, foot on y=0, screen middle at y=h
function monitor(k,w=4.7,h=2.45){const G=new T.Group(),H=w*9/16,al=mat({color:'#cfcdc8',metalness:.85,roughness:.34}),t=tex(k,1500);
 const s=new T.Group();s.add(bx(w+.2,H+.2,.13,mat({color:'#0a0a0b',roughness:.28}),.06));s.add(mesh(new T.PlaneGeometry(w,H),mat({map:t,emissive:new T.Color('#fff'),emissiveMap:t,emissiveIntensity:.42,roughness:.35}),[0,0,.0705]));s.position.set(0,h,0);G.add(s);
 const f=bx(1.35,1.75,.07,al,.03);f.position.set(0,.8,-.32);f.rotation.x=.24;G.add(f);const b=bx(2,.07,1.5,al,.03);b.position.set(0,.036,.05);G.add(b);return G}
const oakW=()=>timber('#c08a52','#7a4a22',{rough:.5,n:300,light:.18}),oakT=()=>timber('#cf9f68','#8f5c2c',{rough:.42,n:260,light:.2});
function book(w,h,d,c,p='#ece8de'){const G=new T.Group(),m=flat(c,.55);G.add(mesh(new RoundedBoxGeometry(w,.03,d,3,.01),m,[0,.015,0]),mesh(new RoundedBoxGeometry(w,.03,d,3,.01),m,[0,h-.015,0]),mesh(new RoundedBoxGeometry(.03,h,d,3,.01),m,[-w/2+.015,h/2,0]),mesh(new T.BoxGeometry(w-.08,h-.06,d-.08),flat(p,.95),[0,h/2,0]));return G}
const plaster=(c='#b8a78c')=>mat({roughness:.95,normalMap:rep(stoneN(),2),map:canvas(1600,1600,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<260;i++){const x=rr(0,w),y=rr(0,h),r=rr(40,300),q=g.createRadialGradient(x,y,0,x,y,r),k=rr(0,1)<.5?'70,52,34':'235,222,196';q.addColorStop(0,`rgba(${k},${rr(.03,.13)})`);q.addColorStop(1,`rgba(${k},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}for(let i=0;i<900;i++){g.fillStyle=`rgba(60,42,26,${rr(.05,.3)})`;g.beginPath();g.ellipse(rr(0,w),rr(0,h),rr(1,6),rr(1,4),rr(0,3),0,7);g.fill()}})});
// something out of sight that keeps the sun off a part of the picture
const shade=(S,sun,at,w,h,dist=9,roll=0)=>{const d=new T.Vector3(...sun).normalize(),b=mesh(new T.BoxGeometry(w,h,.05),flat('#222'));b.position.set(...at).addScaledVector(d,dist);b.lookAt(b.position.clone().add(d));b.rotateZ(roll);S.add(b)};
const cane=()=>mat({roughness:.8,side:T.DoubleSide,map:rep(canvas(256,256,(g,w,h)=>{g.fillStyle='#d8b57c';g.fillRect(0,0,w,h);g.fillStyle='#8a6232';for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.beginPath();g.arc(32+i*64,32+j*64,13,0,7);g.fill()}}),5)});
const tube=(p,r,m)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q)),false,'catmullrom',.12),160,r,14),m);
function chair(){const G=new T.Group(),m=mat({color:'#141313',roughness:.4,metalness:.3}),w=flat('#1d1814',.5),c=cane();for(const x of [-.62,.62])G.add(tube([[x,1.95,.72],[x,1.05,.62],[x,.98,.5],[x,.95,-.55],[x,.6,-.62],[x,.08,-.6],[x,.05,-.4],[x,.05,.6]],.035,m));G.add(tube([[-.62,.05,.6],[.62,.05,.6]],.035,m));
 G.add(bx(1.3,.07,1.2,w,.03).translateY(1).translateZ(.02));G.add(mesh(new T.PlaneGeometry(1.08,.98),c,[0,1.042,.02],[-PI/2,0,0]));const b=new T.Group();b.add(bx(1.3,.75,.06,w,.03),mesh(new T.PlaneGeometry(1.08,.54),c,[0,0,.035]),mesh(new T.PlaneGeometry(1.08,.54),c,[0,0,-.035],[0,PI,0]));b.position.set(0,1.78,.7);b.rotation.x=.08;G.add(b);return G}
const sunA=[1.3,1.05,1.5],sunB=[-1.1,1.6,.55],sunE=[1.25,1.0,-.35];
// a photo day with nobody in it: grey paper hung from a bar, two square lamps, a camera on three legs, a stool with a bowl
function studio(S,X=1.55){const blk=mat({color:'#141414',roughness:.45,metalness:.3}),wall=mat({color:'#cfd1cc',roughness:.95,normalMap:rep(stoneN(),3)});
 S.add(mesh(new T.PlaneGeometry(34,18),wall,[0,6,-4.2]),mesh(new T.PlaneGeometry(34,24),mat({color:'#8f918d',roughness:.85,normalMap:rep(stoneN(),6)}),[0,0,6],[-PI/2,0,0]));
 const g=new T.PlaneGeometry(9.6,14,1,200),q=g.attributes.position,R=2,H=7.6;for(let i=0;i<q.count;i++){const l=q.getY(i)+7;let y,z;const up=H-R,arc=R*PI/2;if(l>14-up){y=R+l-(14-up);z=-3.4}else if(l>14-up-arc){const a=(14-up-l)/R;y=R-R*Math.sin(a);z=-3.4+R-R*Math.cos(a)}else{y=0;z=-3.4+R+(14-up-arc-l)}q.setY(i,y+.012);q.setZ(i,z)}g.computeVertexNormals();S.add(mesh(g,mat({color:'#747d80',roughness:.95,side:T.DoubleSide})));
 S.add(mesh(new T.CylinderGeometry(.13,.13,10.6,40),blk,[0,H,-3.42],[0,0,PI/2]));for(const x of [-5.15,5.15])S.add(mesh(new T.CylinderGeometry(.045,.045,H,24),blk,[x,H/2,-3.42]));
 const lamp=(x,y,z,ry,rx,w=2)=>{const G=new T.Group(),c=mesh(new T.CylinderGeometry(w*.72,.22,.95,4,1,true),mat({color:'#121212',roughness:.7,side:T.DoubleSide}));c.rotation.set(PI/2,0,0);const t=new T.Group();c.rotation.y=PI/4;t.add(c);G.add(t);G.add(mesh(new T.PlaneGeometry(w*.98,w*.98),mat({color:'#fff',emissive:new T.Color('#fff4e4'),emissiveIntensity:2.1}),[0,0,.44]));G.add(mesh(new T.CylinderGeometry(.2,.2,.7,40),blk,[0,0,-.75],[PI/2,0,0]));G.rotation.order='YXZ';put(S,G,x,y,z,rx,ry);
  S.add(mesh(new T.CylinderGeometry(.05,.05,y-.2,24),blk,[x-Math.sin(ry)*.75,(y-.2)/2,z-Math.cos(ry)*.75]));for(let i=0;i<3;i++){const a=i*PI*2/3+.4,bx0=x-Math.sin(ry)*.75,bz=z-Math.cos(ry)*.75;S.add(tube([[bx0,1.1,bz],[bx0+Math.cos(a)*.5,.55,bz+Math.sin(a)*.5],[bx0+Math.cos(a)*1,.04,bz+Math.sin(a)*1]],.035,blk))}};
 lamp(-4.3,5.1,-.6,.95,.3);lamp(4.5,4.5,-.9,-.95,.22);
 const oak=timber('#b98652','#7a4a22',{rough:.5});put(S,mesh(grain(new T.CylinderGeometry(.75,.75,.12,90),0,4),oak),0,1.5,-1.1);for(let i=0;i<4;i++){const a=i*PI/2+.6;S.add(tube([[Math.cos(a)*.5,1.46,-1.1+Math.sin(a)*.5],[Math.cos(a)*.58,.7,-1.1+Math.sin(a)*.58],[Math.cos(a)*.68,.03,-1.1+Math.sin(a)*.68]],.045,oak))}
 put(S,mesh(lathe(prof([[0,0],[.22,0,.03],[.42,.35,.2],[.36,.78,.12],[.2,.95,.05],[.24,1.12,.02],[.19,1.12],[.14,.95],[0,.9]]),120),mat({color:'#c56a3a',roughness:.55})),-.12,1.56,-1.1);put(S,mesh(new T.SphereGeometry(.17,60,40),mat({color:'#e2b13c',roughness:.45})),.42,1.73,-.85);
 const tr=tripod({H:3,R:1.05,color:'#1a1a1a',accent:'#2b2b2b'});put(S,tr,X,0,2.5,0,.4);put(S,mesh(lathe(prof([[0,2.24],[.09,2.24,.01],[.13,2.36,.03],[.13,2.56,.03],[.1,2.64,.01],[0,2.64]]),80),blk),X,0,2.5);const c=photoCamera({skin:'#23211f',metal:'#8f887d',dark:'#1c1b1a',ink:'#1a1918'});c.scale.setScalar(.62);put(S,c,X,3,2.5,0,PI+.36,0)}
const ROOM={backdrop:false,leaves:false,wall:'#8f918d',sun:[-1.6,1.5,.9],sunPower:70,fill:.42,exposure:.8,fStop:9,focus:[0,2,-1]};
boot({
 'ref-desk-mockup-desk-wide':{backdrop:false,leaves:false,wall:'#a77747',cam:[0,2.5,12],look:[0,1.62,0],fov:29.4,sun:sunA,sunPower:560,fill:.5,exposure:.72,fStop:8,focus:[0,2,.2],build(S){const G=new T.Group(),W=timber('#c69a69','#8d6038',{rough:.6,n:420,light:.16}),B=timber('#dba774','#9c683c',{rough:.45,n:320,light:.18}),F=timber('#e6b586','#ad7848',{rough:.5,n:320,light:.18});G.rotation.z=-.058;S.add(G);
  // long even grain: one picture of wood per plank, so no seam shows
  const fine=(g,ax,len,wide)=>{const q=g.attributes.position,u=g.attributes.uv,o=rr(0,1);for(let i=0;i<q.count;i++){const v=[q.getX(i),q.getY(i),q.getZ(i)];u.setXY(i,.5+v[ax]/len,o+(v[(ax+1)%3]+v[(ax+2)%3]*.8)/wide)}return g};
  for(let i=-5;i<=5;i++)put(G,mesh(fine(new RoundedBoxGeometry(1.93,11,.3,4,.02),1,11.6,3),W),i*1.96+.35,2,-1.75);
  const L=-3.05,M=L+8;put(G,mesh(fine(new RoundedBoxGeometry(16,.16,4.2,4,.02),0,17,4),B),M,-.08,.2);
  const f=new T.Shape();f.moveTo(-8,-1.5);f.lineTo(8,-1.5);f.lineTo(8,1.5);f.lineTo(-8,1.5);f.closePath();const X=[-.98,-.2];for(const x of X){const h=new T.Path();h.absarc(x-M,1.07,.17,0,PI*2);f.holes.push(h)}
  put(G,mesh(fine(new T.ExtrudeGeometry(f,{depth:.2,bevelEnabled:false,curveSegments:60}),0,17,3.4),F),M,-1.68,2.0);put(G,bx(15.6,2.9,.05,flat('#a8713f',.9),.01),M,-1.72,1.72);for(const x of [-.59,2.95])put(G,bx(.028,3,.02,flat('#3a2210',.9),.004),x,-1.68,2.2);
  put(G,bx(.2,3,4,F,.02),L+.1,-1.68,.1);
  {const m=monitor('style'),al=mat({color:'#eeece6',metalness:.7,roughness:.3});m.remove(m.children[2],m.children[1]);const foot=bx(1.16,1.75,.07,al,.03);foot.position.set(0,.8,-.32);foot.rotation.x=.24;const b=mesh(new RoundedBoxGeometry(1.75,1.2,.07,6,.034),al);const sh=new T.Shape(),r=.12,a=.87,c=.6;sh.moveTo(-a+r,-c);sh.lineTo(a-r,-c);sh.absarc(a-r,-c+r,r,-PI/2,0);sh.lineTo(a,c-r);sh.absarc(a-r,c-r,r,0,PI/2);sh.lineTo(-a+r,c);sh.absarc(-a+r,c-r,r,PI/2,PI);sh.lineTo(-a,-c+r);sh.absarc(-a+r,-c+r,r,PI,PI*1.5);b.geometry=new T.ExtrudeGeometry(sh,{depth:.04,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:4,curveSegments:24});b.rotation.x=-PI/2;b.position.set(0,.013,.05);m.add(foot,b);put(G,m,-.32,0,.15,0,.07)}
  const bk=[[2.75,.2,1.75,'#d9d6cf'],[2.65,.17,1.7,'#8d959b'],[2.45,.15,1.6,'#e9e6df']];let y=0;for(const [a,h,d,c] of bk){put(G,book(a,h,d,c),3.72,y,.5,0,rr(-.05,.05));y+=h+.004}
  put(G,mesh(lathe(prof([[0,0],[.36,0,.02],[.36,.1,.02],[.3,.12]]),100),mat({color:'#8d8478',metalness:.8,roughness:.3})),3.5,y,.5);put(G,mesh(new T.SphereGeometry(1,100,70),mat({color:'#f2efe8',roughness:.32,clearcoat:.3})),3.5,y+1.05,.5);
  shade(S,sunA,[-6.0,2.4,-1.6],3.4,16,24,.35)}},
 'ref-desk-mockup-papers-1':{backdrop:false,leaves:false,wall:'#7a4a3a',cam:[.2,9.4,4.6],look:[.3,0,.05],fov:30,sun:[1.4,1.5,-.7],sunPower:560,fill:.5,exposure:.74,fStop:6,focus:[0,0,0],build(S){const B=timber('#c98d4e','#83501f',{rough:.4,n:300,light:.2});
  const top=grain(new T.CylinderGeometry(4.6,4.6,.18,160),0,6);S.add(mesh(top,B,[1.7,-.09,1.9],[0,.35,0]));S.add(mesh(new T.PlaneGeometry(40,40),mat({color:'#b07a68',roughness:1,normalMap:rep(weave(1024,40,3),10)}),[0,-2.6,0],[-PI/2,0,0]));
  const s=(k,w,h,x,y,z,r,c=1)=>put(S,sheet(w,h,pic(k),{lift:.07,color:k==='green'?'#4e5a2f':'#fbfaf6',corner:c}),x,y,z,0,r);
  s('call',2.5,3.25,.35,.0,.85,-.42);s('green',2.35,3.05,1.15,.025,.62,.62);s('time',2.6,3.4,-.35,.05,.4,.16);s('pics',2.6,3.4,-.72,.08,.1,.42);
  const c=photoCamera({skin:'#4a4640',metal:'#8f887d',dark:'#1c1b1a',ink:'#1a1918'});c.scale.setScalar(.92);put(S,c,1.72,.24,-1.0,-PI/2,0,-.5);
  put(S,mesh(lathe(prof([[0,.0],[.33,0,.02],[.33,.09,.03],[.27,.1,.01],[.26,.075],[0,.075]]),100),flat('#131313',.5)),.55,0,-2.0);
  put(S,bx(.95,.16,.6,mat({color:'#f4f3f0',roughness:.25,clearcoat:.6}),.08),1.9,0,2.5,0,.4)}},
 'ref-desk-mockup-bag-1':{backdrop:false,leaves:false,wall:'#a08f76',cam:[.1,-.25,8.2],look:[0,-.28,0],fov:22.5,sun:[-1.2,1.35,1.5],sunPower:640,fill:.42,exposure:.72,fStop:9,focus:[0,-.3,.1],build(S){S.add(mesh(new T.PlaneGeometry(14,14),plaster(),[0,0,-.06]));
  const t=toteFlat({color:'#6c9fbd',draw:(g,w,h)=>{const c='#efeab8';g.save();text(g,'NALAR',w/2,h*.25,`800 ${w*.27}px "Avenir Next"`,c,'2px','center');text(g,'PAGES',w/2,h*.44,`800 ${w*.27}px "Avenir Next"`,c,'2px','center');text(g,'A SMALL SHELF',w/2,h*.6,`600 ${w*.034}px "Avenir Next"`,c,'2px','center');text(g,'OF USEFUL FILES',w/2,h*.64,`600 ${w*.034}px "Avenir Next"`,c,'2px','center');text(g,'OPEN',w/2,h*.88,`800 ${w*.235}px "Avenir Next"`,c,'2px','center');g.restore()}});t.scale.setScalar(1.12);put(S,t,0,-.35,.02,PI/2,-.12,0);
  put(S,mesh(new T.CylinderGeometry(.05,.05,.35,40),mat({color:'#2a2624',roughness:.4,metalness:.5})),-.02,1.44,.1,PI/2);
  shade(S,[-1.2,1.35,1.5],[2.5,.4,0],1.7,12,17,-.25)}},
 'ref-desk-mockup-room':{backdrop:false,leaves:false,wall:'#c9cdc6',cam:[-.6,3.4,13.5],look:[.2,2.35,0],fov:30,sun:[-.9,1.5,1.2],sunPower:120,fill:.95,exposure:.86,fStop:9,focus:[0,1.5,0],build(S){const w=mat({color:'#d3d6cd',roughness:.95,normalMap:rep(stoneN(),3)}),teal=flat('#4d8080',.45),dk=flat('#15201b',.7),wh=flat('#edeae1',.5),oak=timber('#c79a63','#8a5b2c',{rough:.5});
  S.add(mesh(new T.PlaneGeometry(30,14),w,[0,5,-3]));const ck=rep(canvas(512,512,(g)=>{g.fillStyle='#8a4a24';g.fillRect(0,0,512,512);g.fillStyle='#4a2519';g.fillRect(0,0,256,256);g.fillRect(256,256,256,256);noiseDots(g)}),9);S.add(mesh(new T.PlaneGeometry(24,24),mat({map:ck,roughness:1,normalMap:rep(weave(1024,90,2),14)}),[0,0,5],[-PI/2,0,0]));S.add(mesh(new T.PlaneGeometry(24,2.6),mat({color:'#34463c',roughness:1}),[0,.006,-1.8],[-PI/2,0,0]));
  const cab=(x,z,n,wd=1.15)=>{const G=new T.Group();for(let i=0;i<n;i++){G.add(bx(wd,.4,1.1,teal,.02).translateY(.24+i*.42));G.add(bx(.3,.05,.04,wh,.01).translateY(.32+i*.42).translateZ(.56))}put(S,G,x,0,z)};
  cab(-4.6,-2.1,4);cab(-3.35,-2.1,4);cab(1.3,-2.1,4);
  const desk=(x,wd)=>{put(S,bx(wd,.09,1.5,wh,.02),x,1.92,-1.3);for(const [a,b] of [[-1,-.6],[1,-.6],[-1,.6],[1,.6]])put(S,bx(.07,1.9,.07,wh,.01),x+a*(wd/2-.12),.95,-1.3+b)};desk(-1.05,3.3);desk(4.9,3);
  const m=monitor('style',1.7,1.02);m.scale.setScalar(1);const mm=new T.Group();mm.add(m);m.children[1].scale.setScalar(.42);m.children[1].position.set(0,.34,-.12);m.children[2].scale.setScalar(.42);put(S,mm,-1.1,1.97,-1.55,0,.08);put(S,bx(1,.03,.32,wh,.01),-1.1,1.98,-.85,0,.05);
  put(S,chair(),-1.0,0,.75,0,.32);put(S,chair(),4.8,0,.55,0,-.3);
  put(S,bx(.42,14,.5,dk,.01),2.75,5,-.2);
  for(const x of [-3.3,3.9]){put(S,mesh(new T.SphereGeometry(.16,50,30),mat({color:'#fff3dc',emissive:new T.Color('#ffe3b0'),emissiveIntensity:3.2})),x,3.9,-2.72);put(S,mesh(new T.CylinderGeometry(.12,.12,.08,40),wh),x,3.62,-2.86,PI/2)}
  for(let j=0;j<3;j++){put(S,board(3.6,.08,.7,oak,0),5.6,3+j*.95,-2.6);for(let i=0;i<9;i++){const h=rr(.35,.65),c=['#d9b23c','#e8e4d8','#4d8080','#b5532e','#2c332e','#c9c3b4'][Math.floor(rr(0,6))];put(S,bx(rr(.07,.2),h,.45,flat(c,.6),.01),4.15+i*.25+(j%2)*.6,3.04+j*.95+h/2,-2.6)}}
  put(S,board(1.7,1.15,.05,mat({color:'#b98a5a',roughness:.95}),0),-4.2,3.35,-2.95);['ph1','pics','time','green'].forEach((k,i)=>put(S,mesh(new T.PlaneGeometry(.26,.36),mat({map:tex(k,300),roughness:.8})),-4.75+i*.37,3.4+(i%2)*.16,-2.91,0,0,rr(-.06,.06)));
  put(S,bx(1.1,.9,.9,flat('#9ab7ba',.6),.03),1.35,2.25,-2.1)}},
 'ref-desk-mockup-sun':{backdrop:false,leaves:false,wall:'#6b5a42',cam:[.6,5.6,7.2],look:[.05,1.05,0],fov:28,sun:sunE,sunPower:900,fill:.22,exposure:.8,fStop:7,focus:[0,1,.4],build(S){S.add(mesh(new T.PlaneGeometry(40,40),mat({color:'#a08a68',roughness:.95,normalMap:rep(stoneN(),7)}),[0,0,0],[-PI/2,0,0]));
  const g=new T.CylinderGeometry(1.02,1.22,2.3,10,1).toNonIndexed(),p=g.attributes.position;g.computeVertexNormals();const b=mesh(g,mat({color:'#c9cf8a',roughness:.22,clearcoat:.5,clearcoatRoughness:.15}));put(S,b,.35,1.12,0,.62,.3,.42);
  const card=mesh(new RoundedBoxGeometry(1.75,.012,2.35,3,.005),mat({color:'#fbf8ee',roughness:.8}));put(S,card,-.3,2.33,.62,.52,.42,.12);const l=mesh(new T.PlaneGeometry(1.73,2.33),mat({roughness:.8,map:canvas(1038,1398,(g,w,h)=>{g.fillStyle='#fbf8ee';g.fillRect(0,0,w,h);text(g,'nalar',w/2,h*.5,'500 170px "Avenir Next"','#3a3a30','-6px','center')})}),[0,.0066,0],[-PI/2,0,0]);card.add(l);
  shade(S,sunE,[-2.6,0,5.0],3.2,12,8,.5)}},
 // the same card on the same glass block for the picture door: dark rough stone, sun through a window, the whole card in view
 'ref-desk-mockup-door':{backdrop:false,leaves:false,wall:'#2c231a',cam:[.5,8.6,6.4],look:[.05,1.0,-.42],fov:31,sun:sunE,sunPower:1000,fill:.16,exposure:.74,fStop:8,focus:[0,1.6,.4],build(S){const stone=rep(canvas(1600,1600,(g,w,h)=>{g.fillStyle='#665340';g.fillRect(0,0,w,h);for(let i=0;i<340;i++){const X=rr(0,w),Y=rr(0,h),r=rr(30,260),k=rr(0,1)<.55?'38,27,18':'158,132,102',o=rr(.05,.2);for(const x of [X-w,X,X+w])for(const y of [Y-h,Y,Y+h]){if(x+r<0||y+r<0||x-r>w||y-r>h)continue;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${k},${o})`);q.addColorStop(1,`rgba(${k},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}}for(let i=0;i<9000;i++){g.fillStyle=`rgba(${rr(0,1)<.6?'28,19,12':'196,172,140'},${rr(.08,.4)})`;g.beginPath();g.ellipse(rr(0,w),rr(0,h),rr(.8,4),rr(.8,3),rr(0,3),0,7);g.fill()}}),4);
  S.add(mesh(new T.PlaneGeometry(40,40),mat({color:'#ffffff',map:stone,roughness:1,normalMap:rep(stoneN(),6)}),[0,0,0],[-PI/2,0,0]));
  const g=new T.CylinderGeometry(1.02,1.22,2.3,10,1).toNonIndexed();g.computeVertexNormals();put(S,mesh(g,mat({color:'#b9bd68',roughness:.24,clearcoat:.5,clearcoatRoughness:.15})),.12,1.12,.3,.26,.3,.14);
  const card=mesh(new RoundedBoxGeometry(1.75,.012,2.2,3,.005),mat({color:'#fbf8ee',roughness:.8}));put(S,card,-.38,2.4,.42,.36,.5,.14);card.add(mesh(new T.PlaneGeometry(1.73,2.18),mat({roughness:.8,map:canvas(1038,1308,(g,w,h)=>{g.fillStyle='#fbf8ee';g.fillRect(0,0,w,h);text(g,'nalar',w/2,h*.4,'500 150px "Avenir Next"','#3a3a30','-6px','center')})}),[0,.0066,0],[-PI/2,0,0]));
  // four dark boards leave one window of sun
  shade(S,sunE,[-3.4,0,4.6],9,4.2,9,.5);shade(S,sunE,[1.2,0,-5.2],12,3.4,5.5,.5);shade(S,sunE,[3.6,0,3.8],3.2,3.2,5.5,.5)}},
 'ref-desk-mockup-studio-wide':{...ROOM,cam:[0,2.9,12.6],look:[0,3.05,-1],fov:31,build:S=>studio(S,1.95)},
 'ref-desk-mockup-studio-1':{...ROOM,cam:[.4,2.9,12.6],look:[.75,3.5,-1],fov:34,build:S=>studio(S)},
 'ref-desk-mockup-phone-1':{backdrop:false,leaves:false,wall:'#2c2b1f',cam:[0,8.6,3.2],look:[0,0,.1],fov:25,sun:[-1.3,1.2,-.4],sunPower:760,fill:.22,exposure:.78,fStop:8,focus:[0,.1,0],build(S){S.add(mesh(new T.PlaneGeometry(30,30),mat({color:'#5d5a41',roughness:.95,normalMap:rep(weave(1024,120,1.8),12)}),[0,0,0],[-PI/2,0,0]));
  const G=new T.Group(),t=tex('ph1',780),h=3.3,w=1.66;G.add(bx(w,.16,h,mat({color:'#121212',metalness:.7,roughness:.25}),.075));const sh=new T.Shape(),r=.16,a=w/2-.05,c=h/2-.05;sh.moveTo(-a+r,-c);sh.lineTo(a-r,-c);sh.quadraticCurveTo(a,-c,a,-c+r);sh.lineTo(a,c-r);sh.quadraticCurveTo(a,c,a-r,c);sh.lineTo(-a+r,c);sh.quadraticCurveTo(-a,c,-a,c-r);sh.lineTo(-a,-c+r);sh.quadraticCurveTo(-a,-c,-a+r,-c);const g=new T.ShapeGeometry(sh,20),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)+a)/(2*a),.12+(p.getY(i)+c)/(2*c)*.88);G.add(mesh(g,mat({map:t,emissive:new T.Color('#fff'),emissiveMap:t,emissiveIntensity:.35,roughness:.3}),[0,.0815,0],[-PI/2,0,0]));
  put(S,G,0,.1,.1,0,.5);shade(S,[-1.3,1.2,-.4],[1.9,0,1.4],1.5,12,8,.3);shade(S,[-1.3,1.2,-.4],[-1.9,0,-1.5],1.2,12,8,.3)}}
});
function noiseDots(g){for(let i=0;i<5000;i++){g.fillStyle=`rgba(${rr(0,1)<.5?'0,0,0':'255,220,180'},${rr(.02,.14)})`;g.fillRect(rr(0,512),rr(0,512),2,2)}}
