// ref-jar-wall: a sweet shop. Jar wall, twelve sweets from above, loose heaps, a lolly wheel, big jellies and a party tower.
import { T, R, rr, mat, mesh, lathe, prof, canvas, text, boot, RoundedBoxGeometry } from '../kit.js';
import { World, heap, lolly, S as SW, quat, M4, puff, OUT, MATS, pick } from '../models/ref-jar-wall.js';
const PI=Math.PI;
const RAIN=['#e8263a','#ff8a1c','#ffce1a','#3fae49','#2d8fdc','#8a4fc4'],GUM=['#e0142c','#ff7a10','#f8c400','#2f9e2f','#c01060'];
const P={
 bricks:{n:75,mix:[['brick',.3,['#ee3b45','#f2525a','#e42f44']]]},
 berries:{n:105,mix:[['berry',.3,['#d00a26','#e01838','#f0304a']]]},
 peach:{n:190,mix:[['ball',.21,['#f08a50','#ea7a42','#f49c68']]]},
 rainbow:{n:235,mix:[['ball',.19,RAIN]]},
 blocks:{n:80,mix:[['blox',.31,['#ef4a5a','#4aa6e0','#ffd447','#f58fb4','#64c08a']]]},
 bears:{n:85,mix:[['bear',.36,GUM]]},
 worms:{n:105,mix:[['worm',.33,[['#e0142c','#f8c400'],['#2f9e2f','#ff7a10'],['#c01060','#2d8fdc'],['#ff7a10','#e0142c']]]]},
 rings:{n:85,mix:[['ring',.36,[['#36b7e6','#ffffff'],['#ffffff','#36b7e6']]]]},
 belts:{n:54,mix:[['belt',.42,['#fff']]],flat:.8},
 clouds:{n:80,mix:[['mallow',.35,['#fff']]]},
 cream:{n:100,mix:[['cream',.31,['#e8263a','#3aa655','#2d8fdc','#ffb81c','#b0387e']]]},
 wrapped:{n:62,mix:[['wrap',.36,[['#e8263a'],['#ff9a1c'],['#2d8fdc'],['#3fae49'],['#d0439a']]]]}};
const top={leaves:false,backdrop:false,cam:[0,40,.01],look:[0,0,0],fov:8.58,sun:[-1.0,1.35,-.8],sunPower:620,fill:.72,exposure:.7,fStop:40,focus:[0,.6,0],wall:'#7a3148'};
const six=(names,seed)=>({...top,seed,build(S){S.add(mesh(new T.PlaneGeometry(20,20),mat({color:'#7a3148',roughness:.9}),[0,0,0],[-PI/2,0,0]));names.forEach((k,i)=>{const w=new World;heap(w,{...P[k],x:(i%3-1)*3,z:(i<3?-1.5:1.5),W:1.49,D:1.49});w.to(S)})}});
// front view on a plain colour, cut out afterwards. 1 unit = 100 px in the full picture
const cut={leaves:false,backdrop:false,fStop:60,wall:'#ffe9f0',sun:[-1.1,1.3,1.5],sunPower:560,fill:.8,exposure:.8,cam:[0,0,60],look:[0,0,0],focus:[0,0,0],fov:10.286};
const mound=(w,cx,cy,mix,n,seed)=>heap(w,{x:cx,y:cy-3.3,z:0,W:3.98,D:.75,n:Math.round(n*1.75),top:16,mix,steps:300,keep:(p,r,e)=>p.y+e<3.2+.5*Math.cos(p.x*1.1+seed)+.42*Math.sin(p.x*2.3+seed*2)});
const box=(w,x,y,z,c,o)=>w.add(mesh(new RoundedBoxGeometry(x,y,z,3,.03),mat({color:c,roughness:.55}),...o));
// keeps the scene within reach so a cut-out shape can be drawn from the same view
const B=L=>{for(const k in L){const f=L[k].build;L[k].build=(S,o)=>{f(S,o);window.__cut={S,o,T}}}boot(L)};
B({
 'ref-jar-wall-a-wide':six(['bricks','berries','peach','rainbow','blocks','bears'],7),
 'ref-jar-wall-b-wide':six(['worms','rings','belts','clouds','cream','wrapped'],23),
 'ref-jar-wall-jars-wide':{leaves:false,backdrop:false,wall:'#1a0d10',seed:5,cam:[0,0,30],look:[0,0,0],fov:16.4,focus:[0,0,.3],fStop:30,sun:[-.5,.75,1.7],sunPower:700,fill:.85,exposure:.95,build(S){
  const wood=mat({color:'#4a1f22',roughness:.6}),CW=2.35,CH=2.45;S.add(mesh(new T.PlaneGeometry(20,14),mat({color:'#7a3530',roughness:1,emissive:new T.Color('#5a2220'),emissiveIntensity:.5}),[0,0,-1.3]));
  for(let j=-2;j<=3;j++)S.add(mesh(new RoundedBoxGeometry(20,.17,2.5,2,.02),wood,[0,(j-.5)*CH-.05,-.1]));for(let i=-4;i<=3;i++)S.add(mesh(new RoundedBoxGeometry(.17,14,2.45,2,.02),wood,[(i+.5)*CW,0,-.1]));
  const F=[['bricks',1.2],['rainbow',1.1],['clouds',1],['berries',1.1],['peach',1.2],['cream',1.1],['blocks',1.1],['bears',1.1],['rings',.95],['wrapped',.9],['worms',1]],yel=['ball',.2,['#ffd21e','#ffc400']],wh=['cream',.26,['#ffffff']],pk=['ball',.17,['#ff8fb4','#ffb3cb']],bl=['brick',.27,['#37a9d8','#9fdcf0','#ffffff']],or=['ball',.24,['#ff5a14','#ff7a1c']];
  const X=[yel,wh,pk,bl,or].map(m=>[[m]]);const glass=mat({roughness:.03,transmission:1,ior:1.32,thickness:1,color:'#f4fbfa'}),lidm=mat({color:'#dfe9e6',roughness:.18,transmission:.35,ior:1.4}),wire=mat({color:'#d8d4cc',metalness:1,roughness:.25});
  const order=[0,8,2,9,1,4,6, 3,11,7,13,5,14,10, 12,15,1,8,11,2,6, 14,4,9,12,0,7,13, 5,3,11,8,14,1,12];let k=0;
  for(let j=2;j>=-1;j--)for(let i=-3;i<=3;i++){const t=order[k++%order.length],w=new World,x=i*CW,y=(j-.5)*CH+.04,H=1.62,q=t<11?{mix:P[F[t][0]].mix.map(m=>[m[0],m[1]*.8,m[2],m[3]])}:{mix:X[t-11][0]};const s=q.mix[0][1];
   heap(w,{x,y:y+.06,z:0,W:.76,D:.62,n:Math.min(230,Math.round(3.3/(s*s*s*3.2)*(['ball'].includes(q.mix[0][0])?.8:1.1))),mix:q.mix,top:7,steps:190,keep:p=>p.y<H*.86&&p.z>-.32});w.to(S);
   S.add(mesh(new RoundedBoxGeometry(1.74,H,1.42,6,.24),glass,[x,y+H/2,0]));S.add(mesh(lathe(prof([[0,0],[.6,0,.04],[.6,.14,.05],[.72,.16,.03],[.72,.26,.05],[0,.3]],6),48),lidm,[x,y+H-.01,0]));
   S.add(mesh(new T.TorusGeometry(.63,.022,8,60),wire,[x,y+H+.07,0],[PI/2,0,0]));S.add(mesh(new T.TorusGeometry(.14,.018,8,30),wire,[x,y+H-.02,.72],[.2,0,0]))}}},
 'ref-jar-wall-heaps-wide':{...cut,seed:31,build(S){const G=c=>GUM.map(x=>x);const w=new World;
  mound(w,-4.05,2.7,[['bear',.62,GUM,3],['heart',.5,['#d00a26','#e0142c'],1.4],['ring',.58,[['#ffd21e','#ff7a1c'],['#ff8fb4','#ffffff']],1.4],['berry',.5,['#d00a26'],1.5],['worm',.5,[['#2f9e2f','#f8c400'],['#2d8fdc','#ffffff']],1.4]],100,1);
  mound(w,4.05,2.7,[['brick',.5,['#ee3b45','#ffd21e','#59b947'],2],['ring',.58,[['#36b7e6','#ffffff'],['#a5d84a','#ffffff']],2],['belt',.58,['#fff'],1.6],['star',.5,['#f8c400','#2f9e2f'],1]],100,2.4);
  mound(w,-4.05,-2.7,[['mallow',.62,['#fff'],3],['ball',.36,['#a8c8f4','#ffd0e0','#fff2c4'],2.4]],112,4);
  mound(w,4.05,-2.7,[['wrap',.6,[['#e8263a'],['#ff9a1c'],['#2d8fdc'],['#d0439a']],3],['humbug',.5,['#c81e3c','#3aa655','#6a3fb0'],1.6],['ball',.34,RAIN,1.2]],100,5.4);w.to(S)}},
 'ref-jar-wall-wheel-wide':{...cut,seed:9,build(S){const w=new World,K=[['#f0a800',0],['#e02848',1],['#a04a90',0],['#7a9a08',0],['#d01024',0],['#f2c22a',0],['#ff9a6a',0],['#2d8fdc',1],['#5aa030',0],['#f0507a',0]];
  K.forEach(([c,k],i)=>lolly(w,{p:[-2.7-Math.sin(i/10*2*PI)*.55,Math.cos(i/10*2*PI)*.55],a:i/10*2*PI,color:c,kind:k,L:2.35,r:.92}));w.to(S);
  const b=new T.Group,c='#820263',W=4.3,D=3.3,h=1.0;box(b,W,.1,D,c,[[0,.05,0]]);box(b,W,h,.1,c,[[0,h/2,D/2]]);box(b,W,h,.1,c,[[0,h/2,-D/2]]);box(b,.1,h,D,c,[[W/2,h/2,0]]);box(b,.1,h,D,c,[[-W/2,h/2,0]]);
  for(const x of [-.72,.72])box(b,.05,h*.8,D,'#f1c1db',[[x,h*.4,0]]);box(b,W,h*.8,.05,'#f1c1db',[[0,h*.4,0]]);
  const names=['bears','rings','rainbow','clouds','bricks','cream'];names.forEach((k,i)=>{const v=new World;heap(v,{x:(i%3-1)*1.42,z:i<3?-.82:.76,y:.12,W:.62,D:.66,n:Math.round(P[k].n*.33),mix:P[k].mix,top:3});v.to(b)});
  const lid=new T.Group;box(lid,W+.1,.1,D+.1,'#d21d6b',[[0,0,0]]);const lab=canvas(1400,1000,(g,a,e)=>{g.clearRect(0,0,a,e);text(g,'Nalar',a/2,e*.6,'800 330px "Arial Rounded MT Bold","Avenir Next",sans-serif','#f1c1db','0px','center')});lid.add(mesh(new T.PlaneGeometry(3.6,2.57),mat({map:lab,transparent:true,roughness:.6}),[0,.056,0],[-PI/2,0,0]));
  lid.position.set(0,h+.02+D/2*Math.sin(1.35),-D/2-.05-D/2*Math.cos(1.35));lid.rotation.x=1.35;b.add(lid);b.rotation.set(.68,-.3,0,'XYZ');b.position.set(5.25,-1.35,0);b.scale.setScalar(.86);S.add(b)}},
 'ref-jar-wall-jellies-wide':{...cut,seed:15,build(S){const put=(i,g,c,r,s=1.55)=>{const m=mesh(g,MATS.gum(c));m.position.set((i%4-1.5)*4.05,i<4?2.7:-2.7,0);m.rotation.set(...r,'ZYX');m.scale.setScalar(s);S.add(m)};const o={n:160,m:24};
  put(0,puff(OUT.heart,.62,o),'#ff5a0a',[-.25,.3,1.75],1.7);put(1,puff(OUT.star,.5,o),'#0a8fe0',[.2,-.3,.3],1.65);put(3,puff(OUT.flower,.5,o),'#f4c400',[-.2,-.25,.1],1.6);put(4,puff(OUT.heart,.62,o),'#7a2cc4',[.25,-.3,1.3],1.7);
  put(5,SW.bean.g(),'#e00a22',[.1,.2,-.6],1.5);put(7,puff(OUT.drop,.62,o),'#2f9e2f',[-.2,.3,1.1],1.7);
  const w=new World;w.put('ring',[2.02,2.7,0],quat(.35,.4,0),1.62,['#ff8a1c','#ffd21e']);w.to(S);const b=mesh(SW.bear.g(),MATS.gum('#d00a4a'));b.position.set(2.02,-2.9,0);b.rotation.set(-.15,.35,PI/2+.15,'YXZ');b.scale.setScalar(1.6);S.add(b)}},
 'ref-jar-wall':{...cut,seed:12,fov:9.4,cam:[0,8.5,58],look:[0,4.38,0],build(S){const w=new World,H=6.0,R0=1.75;const L=[];for(let y=.32,k=0;y<H-.35;k++){const f=1-y/H,r=R0*f+.12,s=.27+.17*f,n=Math.max(3,Math.floor(2*PI*r/(s*2.0)));for(let i=0;i<n;i++){const a=(i+(k%2)*.5)/n*2*PI;const t=(k*3+i)%7,p=[Math.sin(a)*r,y+1.75,Math.cos(a)*r],q=quat(0,a,0);
    if(k%3===0)w.put('ball',p,q,s,k%2?'#d21d6b':'#ff9ac0');else if(k%3===1)w.put('humbug',p,quat(0,a,0),s*1.12,'#c81e3c');else w.put('ball',p,q,s,['#ffd21e','#fff2dc'][i%2])}y+=s*1.62}
  w.to(S);S.add(mesh(new T.ConeGeometry(R0*.93,H,60),mat({color:'#8c1446',roughness:.8}),[0,H/2+1.72,0]));const st=mesh(puff(OUT.star,.36,{n:150,m:20}),mat({color:'#ffc21a',roughness:.25,clearcoat:1}),[0,H+2.2,0],[0,.15,PI/2]);st.scale.setScalar(.78);S.add(st);
  S.add(mesh(lathe(prof([[0,0],[1.35,0,.05],[1.3,.12,.06],[.35,.26,.2],[.24,.9,.2],[.4,1.4,.2],[2.35,1.52,.06],[2.42,1.75,.05],[0,1.75]],12),160),mat({color:'#ffffff',roughness:.14,clearcoat:1})));
  const v=new World;for(const [x,z,k,c] of [[-2.2,1.2,'wrap',['#d21d6b']],[-1.45,1.9,'humbug','#c81e3c'],[1.9,1.6,'wrap',['#ff9a1c']],[2.5,.7,'humbug','#3aa655'],[1.2,2.2,'ball','#ffd21e']])v.put(k,[x,.32,z],k==='humbug'?quat(-PI/2+.3,0,.4):quat(0,x*2,0),k==='ball'?.3:.5,c);v.to(S)}},
});
