// tinparade study: every tin held by the same cactus, on a flat grey or deep blue ground. Each wide picture is cut into two square product photos.
import { boot, mat, mesh, RoundedBoxGeometry, R, rr } from '../kit.js';
import { tin, cactus, jar, enamelBowl, label, T, V, PI, Batch, M4, quat, blob, fbm, pick, mix, C } from '../models/ref-tin-parade.js';
import { sambal, chilli } from '../models/food.js';
const at=(o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);return o};
const GREY='#7c8087',BLUE='#0c0a78',GREEN='#0a8f4e';
const base={leaves:false,backdrop:false,sun:[-1.5,1.5,2.1],sunPower:620,fill:.62,exposure:.74,fov:17.6};
const X=1.375;
const halves=(S,a,b)=>{for(const[c,x]of[[a,-8],[b,8]])S.add(mesh(new T.PlaneGeometry(16,16),mat({color:c,roughness:.95}),[x,2,-1.75]))};
const pair=(a,b,f,g)=>({...base,wall:'#777777',fov:13.8,cam:[0,1.05,15.2],look:[0,.86,0],build(S){halves(S,a,b);S.add(at(cactus({v:0}),-X,0,0,.0));S.add(at(cactus({v:1}),X,0,0,.0));S.add(at(f(),-X,.0,.16,.0,.98));S.add(at(g(),X,.0,.16,0,.98))}});
const topdown={...base,sun:[-1.4,2.2,1.0],sunPower:760};
const board=(S,c)=>S.add(mesh(new T.PlaneGeometry(40,40),mat({color:c,roughness:.8}),[0,0,0],[-PI/2,0,0]));
const sauce=(r,h,o=0)=>{const g=blob(150,100,d=>{const n=fbm(d.x*2.4+o,d.y*2.4,d.z*2.4,4),m=fbm(d.x*9+o,d.y*9,d.z*9,3),q=1+n*.32+m*.07,c=mix('#5e0a05','#c8300e',Math.min(1,Math.max(0,.45+m*1.1+n*.5)));return{p:[d.x*q*r,d.y*q*h,d.z*q*r],c}});return mesh(g,mat({vertexColors:true,roughness:.2,clearcoat:1,clearcoatRoughness:.07}))};
boot({
 'ref-tin-parade-a-wide':pair(BLUE,GREY,()=>tin('tomato'),()=>tin('whole')),
 'ref-tin-parade-b-wide':pair(GREY,BLUE,()=>tin('jackfruit'),()=>tin('corn')),
 'ref-tin-parade-c-wide':pair(GREY,BLUE,()=>tin('lychee'),()=>tin('coconut')),
 'ref-tin-parade-d-wide':pair(BLUE,GREY,()=>jar('beans'),()=>tin('mackerel')),
 // one tin lying next to a pan of sauce, seen from above
 'ref-tin-parade-e-wide':{...topdown,wall:BLUE,cam:[0,12,3.4],look:[0,0,.05],fov:19,build(S){board(S,'#10157a');const t=new T.Group;const i=tin('tomato');i.rotation.y=-.05;i.position.y=-.68;t.add(i);t.rotation.set(-PI/2+.12,0,.62,'YXZ');t.position.set(-.95,.53,.35);t.rotation.y=.0;t.scale.setScalar(1.55);t.position.y=.8;S.add(t);
   const b=enamelBowl({r:1.75,rim:'#0a8f4e',inside:'#1b1c1e'});b.position.set(1.75,0,-.5);S.add(b);const s=sauce(1.42,.3,3);s.position.set(1.75,.72,-.5);S.add(s);
   const B=new Batch,cu=new RoundedBoxGeometry(1,1,1,4,.16);for(let k=0;k<26;k++){const a=R()*7,q=Math.sqrt(R())*1.15;B.add(cu,M4([1.75+Math.cos(a)*q,1.02+rr(-.05,.07),-.5+Math.sin(a)*q],quat(R()*3,R()*3,R()*3),rr(.13,.22)),pick(['#e8a63c','#f0b850','#d98c2a']))}S.add(B.mesh(mat({roughness:.35,clearcoat:.5})));
   const L=new Batch,le=blob(16,10,d=>({p:[d.x,d.y*.12+.18*d.x*d.x,d.z*.5]}));for(let k=0;k<22;k++){const a=R()*7,q=Math.sqrt(R())*1.2;L.add(le,M4([1.75+Math.cos(a)*q,1.14+rr(-.03,.06),-.5+Math.sin(a)*q],quat(rr(-.4,.4),R()*7,rr(-.4,.4)),rr(.07,.12)),pick(['#2f8f3a','#4fae46','#1f6f2c']))}S.add(L.mesh(mat({roughness:.4})));
   for(const[x,z,a,l]of[[-2.6,-1.2,.5,1.1],[-2.2,-1.45,-.2,.95]]){const c=chilli(l,.085,.5);c.position.set(x,.02,z);c.rotation.y=a;S.add(c)}}},
 // golden cubes under a dark red sauce with a spoon of cream, close
 'ref-tin-parade-f':{...topdown,wall:BLUE,cam:[0,7.4,6.6],look:[0,.55,0],fov:25.5,build(S){board(S,'#10157a');S.add(enamelBowl({r:1.55}));const B=new Batch,cu=new RoundedBoxGeometry(1,.82,.9,6,.1);for(let l=0;l<3;l++)for(let k=0;k<(l==2?14:20);k++){const a=k*2.4+l,q=Math.sqrt((k+.5)/20)*[.7,.98,.8][l];B.add(cu,M4([Math.cos(a)*q,.56+l*.27+(1-q)*.1,Math.sin(a)*q],quat(rr(-.7,.7),R()*6,rr(-.7,.7)),rr(.4,.5)),pick(['#e2a13a','#eab04c','#d18f2c','#c97f22']))}S.add(B.mesh(mat({roughness:.42,clearcoat:.45,clearcoatRoughness:.3})));
   const s=sauce(.86,.3,7);s.position.set(.1,1.5,.15);S.add(s);const cr=mesh(blob(110,80,d=>{const q=1+.16*Math.sin(Math.atan2(d.z,d.x)*3+d.y*5)*(1-Math.abs(d.y))+fbm(d.x*1.6,d.y*1.6,d.z*1.6,2)*.5;return{p:[d.x*q*.36,d.y*q*.24+(d.y>.7?(d.y-.7)*.4:0),d.z*q*.36]}}),mat({color:'#fff6e4',roughness:.28,clearcoat:.4}));cr.position.set(-.05,1.86,-.05);S.add(cr);
   const L=new Batch,le=blob(16,10,d=>({p:[d.x,d.y*.12+.18*d.x*d.x,d.z*.5]}));for(let k=0;k<9;k++){const a=R()*7,q=.35+R()*.7;L.add(le,M4([.1+Math.cos(a)*q,1.8-q*.12,.15+Math.sin(a)*q],quat(rr(-.4,.4),R()*7,rr(-.4,.4)),rr(.07,.11)),pick(['#2f8f3a','#4fae46']))}S.add(L.mesh(mat({roughness:.4})))}},
 // shelves full of tins
 'ref-tin-parade-g-wide':{...base,wall:'#0a8f4e',sun:[-1.6,1.3,1.6],cam:[0,2.7,17],look:[0,2.35,0],fov:20,build(S){S.add(mesh(new T.PlaneGeometry(40,40),mat({color:GREEN,roughness:.9}),[0,2,-1.2]));const K=['tomato','coconut','corn','lychee','jackfruit','mackerel','whole','mango','beans'];let k=0;for(let y=0;y<3;y++){S.add(mesh(new RoundedBoxGeometry(12,.12,1.7,4,.03),mat({color:'#d3202a',roughness:.3,clearcoat:.5}),[0,y*1.86-.06,-.3]));for(let x=-4;x<=4;x++){if(y==1&&x==2){k++;continue}const t=tin(K[(k++*4+y)%9]);S.add(at(t,x*1.16+rr(-.02,.02),y*1.86,rr(-.05,.05),y==2&&x==-1?2.3:rr(-.35,.35)))}}}},
});
