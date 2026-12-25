import { T, mat, mesh, orange, rice, R, rr, boot } from '../kit.js';
import { at, leaf, petal, rose, lay, teaSprig } from '../models/beauty.js';
import { cucumber } from '../models/b-new.js';
import { pump, tall, dropper, jar, lie, carton, smear, gel, dew, peel, sheet, blockW, gold, openNeck, pipette, hangDrop, openJar, coconut, oats, aloe, aloeSlice, riceBowl } from '../models/ref-amber-shelf.js';
const top={backdrop:false,leaves:false,fov:11,cam:[0,31,.02],look:[0,0,0],fStop:40,sun:[1.25,1.5,-.35],sunPower:900,fill:.85,exposure:.72};
const H=(a,b)=>(x,z)=>a*(Math.sin(x*.9+Math.sin(z*1.1)*1.1)*.5+Math.sin(z*1.3-x*.6+Math.sin(x*.7)*1.4)*.35)+b*Math.sin((x+z*.5)*9+Math.sin(z*2.2+x)*2.2)*(.5+.5*Math.sin(x*1.1+z));
const spread=(n,w,d,a,b)=>Array.from({length:n},()=>[rr(-w,w),rr(-d,d),a+(b-a)*Math.pow(R(),3)]);
const hs=(a,b)=>{const n=Math.sin(a*127.1+b*311.7)*43758.5453;return n-Math.floor(n)},vn=(x,z)=>{const a=Math.floor(x),b=Math.floor(z),u=x-a,v=z-b,p=u*u*(3-2*u),q=v*v*(3-2*v);return (hs(a,b)*(1-p)+hs(a+1,b)*p)*(1-q)+(hs(a,b+1)*(1-p)+hs(a+1,b+1)*p)*q-.5};
const pores=(x,z)=>.03*vn(x*5+z*2,z*5-x*2)+.016*vn(x*12-z*5,z*12+x*5)+.007*vn(x*26,z*26);
// soft folds of cream or gel: long waves, a few fine brush lines, no grain
const silk=(a,t=0)=>(x,z)=>{const q=x*.62+z*.8+Math.sin(x*.55+t)*.75+Math.sin(z*.7-x*.3+t)*.4;return a*(Math.sin(q*1.25+t)*.6+Math.sin(q*2.3+1.3+t)*.2)+a*.017*Math.sin(q*13+Math.sin(x*.8+z*.5)*2)*(.4+.6*Math.sin(x*.9+z*1.1+t))+.0035*vn(x*9,z*9)};
boot({
 'ref-amber-shelf-still-wide':{backdrop:false,leaves:false,fov:12.5,cam:[0,2.9,21],look:[0,2.3,0],fStop:4,sun:[-1.25,1.1,1.0],sunPower:700,fill:.8,exposure:.76,build(S){S.add(mesh(new T.PlaneGeometry(24,18),mat({color:'#efcfae',roughness:.95}),[0,5,-4.5]));
  S.add(at(openNeck(),-.12,.35,0,.4,1));const p=new T.Group();p.add(pipette());p.rotation.z=-.62;p.position.set(-.06,2.98,.1);S.add(p);const d=hangDrop(.15);d.position.set(-.08,2.76,.1);S.add(d)}},
 'ref-amber-shelf-items-wide':{...top,sun:[1.15,1.5,-.25],build(S){S.add(sheet(40,40,'#ffffff'));const X=[-3,0,3];
  S.add(lie(pump(),X[0]+.1,-1.45,0,.4),lie(tall(),X[2]+.1,-1.5,0,.36));{const j=jar();j.position.set(0,0,0);const q=lie(j,X[1]+.1,-1.9,0,.61);S.add(q)}
  S.add(lie(dropper(),X[0]+.1,1.35,0,.4),lie(jar(['Day','Cream'],'50 ml','#a8340a','silver'),X[1]+.1,1.05,0,.61),lie(tall(['Rice','Essence'],'100 ml'),X[2]+.1,1.5,.0,.36))}},
 'ref-amber-shelf-cut-wide':{...top,sun:[.9,1.4,-.8],sunPower:700,build(S){S.add(sheet(40,40,'#0000ff'));S.add(smear([[-1.6,-2.6,.4],[-1.45,-1.6,.8],[-1.75,-.4,.98],[-2.6,.75,.95],[-3.7,1.45,.7]],'#c22f33',{seed:2,t:.2}));
  S.add(smear([[2.35,-2.1,.62],[1.35,-1.65,.95],[.6,-.55,.88],[.45,.7,.72],[.75,1.8,.55],[1.2,2.55,.25]],'#c4843f',{seed:5,t:.2}));
  const l=leaf({size:1.9,tone:0,bend:.15});l.position.set(3.55,.05,2.55);l.rotation.y=-.35;S.add(l);const p=peel();p.position.set(3.6,0,-1.35);p.rotation.y=.35;S.add(p)}},
 'ref-amber-shelf-lilac-wide':{...top,sun:[-1.1,1.35,-.75],build(S){S.add(sheet(40,40,'#c39be8'));
  const o=jar(['Day','Cream']);o.position.set(-3.95,0,-1.2);o.scale.setScalar(1.35);S.add(o);
  S.add(at(new T.Group().add(mesh(new T.CylinderGeometry(.62,.62,.06,160),mat({color:0xffffff,roughness:.03,transmission:1,ior:1.5,attenuationColor:new T.Color('#e06a08'),attenuationDistance:.12,thickness:1}),[0,.03,0])),-2.35,.0,-1.9,0,1.5));
  S.add(lie(pump(['Daily','Cleanser']),-.35,-2.6,1.75,.4).add(new T.Group()));const j=lie(jar(['Eye','Cream']),2.85,-1.0,.62,.61);j.scale.setScalar(1.35);S.add(j);
  const b=(w,h,d,n,x,z,r,c)=>{const g=new T.Group(),k=carton(w,h,d,n,c);k.rotation.x=-Math.PI/2;k.position.set(0,d/2,h/2);g.add(k);g.position.set(x,0,z);g.rotation.y=r;S.add(g)};
  b(1.35,4.3,1.0,['Rose','Toner'],.0,.95,1.95+Math.PI,'#f4e8f6');b(1.25,3,1,['Eye','Cream'],3.9,2.3,-.35,'#f1e2f4');b(1.2,3.4,1,['Body','Oil'],-4.1,2.6,-.12,'#ecdcf3')}},
 'ref-amber-shelf-halves-wide':{...top,sun:[1.2,1.0,-.9],sunPower:800,fill:.7,build(S){const h1=silk(.2,.6),h2=silk(.3,2.4);const a=gel(4.6,6.6,'#d99a70',h1,{roughness:.42,clearcoat:.6,clearcoatRoughness:.22});a.position.x=-2.3;S.add(a);const b=gel(4.6,6.6,'#bd6f58',h2,{roughness:.4,clearcoat:.7,clearcoatRoughness:.2});b.position.set(2.3,-.28,0);S.add(b);
  const s=smear([[-.75,-.9,.18],[-1.3,-.5,.58],[-2.1,.1,.72],[-2.9,.75,.55],[-3.5,1.25,.2]],'#fbf3ea',{seed:3,t:.17});s.position.y=.27;S.add(s);
  const o=orange(.95);o.rotation.x=-Math.PI/2;o.position.set(-3.3,.42,-2.05);S.add(o);dew(S,spread(70,2.1,2.9,.02,.12).map(([x,z,r])=>[x-2.3,z,r]).filter(p=>p[1]>.7||p[0]>-1.6&&p[1]<-1.4),(x,z)=>h1(x+2.3,z));
  dew(S,spread(230,2.15,2.95,.015,.2).map(([x,z,r])=>[x+2.3,z,r]).filter(p=>p[0]>.25),(x,z)=>h2(x-2.3,z)-.28,'#ffd9b8');
  for(const [x,z,r,k] of [[1.35,1.5,.4,1],[2.2,2.05,2,1.1],[3.35,-1.7,4,1.2]]){const p=petal({size:.85*k,color:'#e8a095'});p.position.set(x,h2(x-2.3,z)-.22,z);p.rotation.z=r;S.add(p)}}},
 'ref-amber-shelf-pair-wide':{backdrop:false,leaves:false,fov:15,cam:[0,2.9,21],look:[0,2.15,0],fStop:6,sun:[-1.0,1.35,1.5],sunPower:760,fill:.75,exposure:.74,build(S){
  S.add(mesh(new T.PlaneGeometry(9,14),mat({color:'#e6d6c1',roughness:.95}),[-4.5,5,-3]),mesh(new T.PlaneGeometry(9,14),mat({color:'#ecdfd1',roughness:.95}),[4.5,5,-3]));S.add(sheet(9,16,'#b993d8',-4.5,4),sheet(9,16,'#efe3d6',4.5,4));
  const w=mesh(new T.CircleGeometry(3.1,160),mat({color:'#a978cf',roughness:.95}),[-3.7,.2,-2.9]);S.add(w);
  S.add(at(new T.Group().add(blockW(1.35,1.15,1.2)),-1.95,0,-.6),at(new T.Group().add(blockW(1.8,.5,1.2)),-2.35,1.15,-.6));S.add(at(jar(['Eye','Cream']),-2.3,1.65,-.5,.12,1.22));S.add(at(carton(1.1,1.75,.75,['Eye','Cream'],'#e6cdf0','#6f5585'),-.92,0,.7,-.12));
  S.add(at(new T.Group().add(blockW(1.5,1.5,1.3,'#f4e7da')),2.95,0,-1.1));S.add(at(new T.Group().add(blockW(2.0,.45,1.3,'#f4e7da')),1.6,0,-.7));S.add(at(pump(),1.75,.45,-.7,.12,1.42));S.add(at(jar(['Night','Mask']),2.95,1.5,-1.0,-.1,1.0));S.add(at(dropper(),.85,0,.55,.1,1.15));
  const o=orange(.66);o.position.set(3.0,.66,.35);o.rotation.set(-.12,-.3,.4);S.add(o);const o2=orange(.46);o2.rotation.x=-Math.PI/2;o2.position.set(1.95,.46,1.0);S.add(o2);const l=leaf({size:.8});l.position.set(1.35,.05,1.35);S.add(l)}},
 'ref-amber-shelf-hero-wide':{backdrop:false,leaves:false,fov:24,cam:[0,9.5,8.2],look:[0,0,-.2],focus:[0,0,1.1],fStop:.55,sun:[-1.3,1.0,-1.25],sunPower:700,fill:.55,exposure:.74,build(S){const h=silk(.5,.2);S.add(gel(16,13,'#c07c68',h,{roughness:.42,clearcoat:.75,clearcoatRoughness:.2,sheen:.4,sheenColor:new T.Color('#ffc9b0')},1000));dew(S,spread(420,4.6,3.6,.012,.11).filter(p=>p[0]*.5+p[1]*.9>.9+Math.sin(p[0]*1.7)*.5||p[0]<-3&&p[1]>-1),h,'#ffe9dc')}},
 'ref-amber-shelf-hello-wide':{backdrop:false,leaves:false,fov:11.6,cam:[0,2.7,21],look:[.05,1.72,0],fStop:5,sun:[-1.2,1.15,1.2],sunPower:620,fill:.85,exposure:.78,build(S){S.add(mesh(new T.PlaneGeometry(9,16),mat({color:'#efe3d8',roughness:.95}),[-5.3,5,-3]),mesh(new T.PlaneGeometry(12,16),mat({color:'#f2bfa8',roughness:.95}),[5.2,5,-3.0]));S.add(sheet(20,16,'#f4d0bd',0,4));
  S.add(at(new T.Group().add(mesh(new T.CylinderGeometry(1.45,1.45,.34,200),mat({color:'#f6d9c9',roughness:.9}),[0,.17,0])),.1,.0,-.6));S.add(at(tall(['Rose','Toner']),-.62,.34,-.75,.12,1.12));S.add(at(openJar(),.55,.34,-.25,-.1,1.05));const r=rose({size:.72,color:'#eaa79a'});r.position.set(-1.35,.32,1.05);S.add(r);
  for(const [x,z,q] of [[1.55,1.35,.4],[.95,1.75,2.3]]){const k=petal({size:.55,color:'#eaa79a'});k.position.set(x,.03,z);k.rotation.z=q;S.add(k)}}},
 'ref-amber-shelf-bits-wide':{...top,sun:[1.1,1.5,-.6],sunPower:760,build(S){S.add(sheet(40,40,'#ffffff'));const X=[-3.36,-1.12,1.12,3.36],a=-1.45,b=1.5,put=(o,x,z,ry=0)=>{o.position.x+=x;o.position.z+=z;o.rotation.y+=ry;S.add(o)};
  put(riceBowl(),X[0],a);rice(S,X[0]+.35,a+.85,70,.32);{const o=orange(.78);o.rotation.x=-Math.PI/2;o.position.set(X[1],.72,a);S.add(o)}
  for(const [x,z,t] of [[-.34,-.38,.12],[.42,-.12,-.2],[-.12,.5,.1]]){const g=new T.Group();g.add(cucumber(.46));g.position.set(X[2]+x,.05+(x>0?.09:0),a+z);g.rotation.z=t;S.add(g)}put(coconut(),X[3],a);
  for(const [x,z,r,s] of [[-.15,.75,.12,1.35],[.3,.8,-.25,1.0]]){const g=new T.Group(),t=teaSprig({size:s});t.rotation.x=-Math.PI/2;g.add(t);g.position.set(X[0]+x,.1,b+z);g.rotation.y=r;S.add(g)}
  for(let i=0;i<8;i++){const p=petal({size:rr(.6,.8),color:'#e8a095'}),c=i*2.4,d=.18+.075*i;p.position.set(X[1]+Math.cos(c)*d,.04+.02*i,b+Math.sin(c)*d*1.1);p.rotation.z=c;S.add(p)}
  put(oats(),X[2],b);put(aloe(2),X[3]-.38,b,-.12);put(aloeSlice(.34),X[3]+.42,b+.62,.4);put(aloeSlice(.28),X[3]+.5,b+.05,-.5)}},
});
