// Tins with our own labels, a cactus in a red pot, screw jars, a tray box and an enamel bowl for the "tinparade" study.
import { T, R, rr, mat, mesh, lathe, prof, canvas, normalFrom, noise, RoundedBoxGeometry } from '../kit.js';
import { Batch, M4 as M4a, quat, blob, fbm, jarGlass, lid, lidM, curvedLabel, paperN, PI, C, mix, pick } from './food.js';
import '../../sites/tin-parade/labels.js';
const M4=(p,q,s)=>M4a(p,q,Array.isArray(s)?s:[s,s,s]);
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export const label=(k,w=2048,h=912)=>canvas(w,h,(g)=>window.TIN.draw(g,w,h,k));
const steel=(o={})=>mat({color:'#d9dadb',metalness:1,roughness:.24,...o});
// r .5, about 1.45 tall. ry turns the label.
export function tin(k,{open=false,H=1.36}={}){const G=new T.Group,r=.5,m=steel(),t=label(k);t.wrapS=T.RepeatWrapping;
 G.add(mesh(lathe(prof([[0,.05],[r-.05,.05,.01],[r-.035,0,.012],[r+.012,0,.014],[r+.014,.05,.014],[r-.004,.075]],8),180),m));
 const g=new T.CylinderGeometry(r,r,H-.13,200,1,true);const b=mesh(g,mat({map:t,roughness:.3,clearcoat:.45,clearcoatRoughness:.18}),[0,H/2,0],[0,PI,0]);G.add(b);
 G.add(mesh(lathe(prof([[r-.004,H-.072],[r+.014,H-.05,.014],[r+.012,H,.014],[r-.03,H,.012],[r-.04,H-.06,.01],[r-.12,H-.06,.006],[r-.13,H-.052,.004],[r-.16,H-.06,.006],...(open?[[r-.05,H-.3]]:[[0,H-.06]])],8),180),steel({side:T.DoubleSide})));
 if(!open){const ring=mesh(new T.TorusGeometry(.1,.018,16,60),m,[0,H-.035,.16],[PI/2,0,0]);ring.scale.set(.8,1.25,1);G.add(ring);G.add(mesh(new T.CylinderGeometry(.05,.05,.02,30),m,[0,H-.045,-.02]))}
 return G}
// a ribbed arm along a curve, with small tufts of spines
export function arm(pts,r,{ribs=11,color=['#3f6a4a','#6f9a68'],seed=1,sp=1}={}){const c=new T.CatmullRomCurve3(pts.map(p=>V(...p)),false,'centripetal'),N=150,M=ribs*12,f=c.computeFrenetFrames(N,false),L=c.getLength(),pos=[],col=[],idx=[],pp=V(),B=new Batch,cone=new T.ConeGeometry(.0042,.075,4);cone.translate(0,.0375,0);
 const G=new T.Group,rad=(t)=>{const e=(1-t)*L,k=Math.min(1,e/(r*1.15));return r*Math.sqrt(Math.max(0,1-(1-k)**2))*(.93+.07*Math.sin(t*9+seed))*(1-.16*Math.pow(1-Math.min(1,t*4),2))};
 const at=(t,i,a)=>{const q=rad(t),w=Math.pow(Math.abs(Math.cos(a*ribs/2)),.75),R0=q*(.84+.17*w);c.getPointAt(t,pp);const n=f.normals[i],b=f.binormals[i],d=V().addScaledVector(n,Math.cos(a)).addScaledVector(b,Math.sin(a));return[pp.clone().addScaledVector(d,R0),d,w]};
 for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){const t=i/N,[p,,w]=at(t,i,j/M*PI*2);pos.push(p.x,p.y,p.z);const k=mix(color[0],color[1],Math.min(1,Math.max(0,w*.75+fbm(p.x*6+seed,p.y*6,p.z*6,2)*.8)));col.push(k.r,k.g,k.b,1);if(i<N&&j<M){const a=i*(M+1)+j,b=a+M+1;idx.push(a,b,a+1,a+1,b,b+1)}}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,4));g.setIndex(idx);g.computeVertexNormals();G.add(new T.Mesh(g,mat({vertexColors:true,roughness:.62,side:T.DoubleSide,normalMap:null})));
 const up=V(0,1,0),st=Math.max(6,Math.round(L/.085));for(let s=1;s<st;s++)for(let k=0;k<ribs;k++){const t=(s+(k%2)*.5)/st;if(t>.985)continue;const i=Math.round(t*N),[p,d]=at(t,i,k/ribs*PI*2+PI*0);for(let q=0;q<5;q++){const e=d.clone().add(V(rr(-.75,.75),rr(-.75,.75),rr(-.75,.75))).normalize();B.add(cone,M4(p.toArray(),new T.Quaternion().setFromUnitVectors(up,e),[1,rr(.6,1.15)*sp,1]),pick(['#f3ead2','#e7d8b4','#fff8e6']))}}
 G.add(B.mesh(mat({roughness:.6})));return G}
// the holder: a cactus whose arms come round the product. Stands behind z=0, pot top at y=0.
export function cactus({pot='#d3202a',v=0,h=1}={}){const G=new T.Group,A=[
  [[[-.12,-.2,-.62],[-.16,.7,-.66],[-.3,1.5,-.62],[-.36,2.12*h,-.6]],.235],
  [[[.2,-.2,-.6],[.22,.7,-.64],[.3,1.4,-.6],[.27,1.98*h,-.56]],.225],
  [[[-.2,.1,-.62],[-.66,.22,-.42],[-.8,.5,-.12],[-.72,.86,.1]],.17],
  [[[.24,.0,-.6],[.7,.12,-.42],[.84,.42,-.1],[.76,1.02,.06]],.165]];
 A.forEach(([p,r],i)=>G.add(arm(p.map(([x,y,z])=>[v?-x:x,y,z]),r,{seed:i+1+v*4})));
 const P=mesh(lathe(prof([[0,-1.1],[.92,-1.1,.05],[1.12,-.12,.03],[1.2,-.12,.03],[1.22,.02,.035],[1.12,.02,.03],[1.08,-.06]],10),200),mat({color:pot,roughness:.22,clearcoat:.7,clearcoatRoughness:.1}),[0,0,-.12]);G.add(P);
 const B=new Batch,st=[1,2,3,4].map(o=>blob(14,10,d=>{const q=1+.3*fbm(d.x*1.4+o*5,d.y*1.4,d.z*1.4,2)*2;return{p:[d.x*q,d.y*q*.7,d.z*q]}}));for(let i=0;i<1500;i++){const a=R()*7,q=Math.sqrt(R())*1.07,s=rr(.022,.05);B.add(pick(st),M4([Math.cos(a)*q,-.045+rr(-.012,.012),-.12+Math.sin(a)*q],quat(R()*6,R()*6,R()*6),s),pick(['#efe6d6','#d9cdb8','#c4b59c','#fff8ec']))}G.add(B.mesh(mat({roughness:.8})));G.add(mesh(new T.CircleGeometry(1.09,80),mat({color:'#bfb09a',roughness:1}),[0,-.07,-.12],[-PI/2,0,0]));return G}
// jar with whole beans or shallots. 1.0 wide, 1.45 tall
export function jar(k,{lidc='#7a2a86',colors=['#7c1f1f','#96302a','#651818'],size=[.085,.055,.055]}={}){const G=new T.Group,r=.52,h=1.3;G.add(jarGlass(r,h,.42,.045,1.14));const B=new Batch,b=[1,2,3].map(o=>blob(16,10,d=>({p:[d.x,d.y+.35*d.x*d.x,d.z]})));
 for(let i=0;i<620;i++){const a=R()*7,q=r-.05-rr(.05,.1),y=rr(.13,1.08);B.add(pick(b),M4([Math.sin(a)*q,y,Math.cos(a)*q],quat(R()*6,R()*6,R()*6),size.map(v=>v*1.12)),pick(colors))}G.add(B.mesh(mat({roughness:.25,clearcoat:.6})));G.add(mesh(new T.CylinderGeometry(r-.13,r-.13,1.0,60),mat({color:colors[2],roughness:.6}),[0,.6,0]));
 const t=canvas(1400,1180,(g,w,hh)=>{const c=document.createElement('canvas');c.width=2650;c.height=1180;window.TIN.draw(c.getContext('2d'),2650,1180,k);g.drawImage(c,(2650-w)/2,0,w,hh,0,0,w,hh)});const l=curvedLabel(r+.006,.86,1.94,t,.03,paperN());l.position.y=.55;G.add(l);const c=lid(.46,.23,lidM(lidc,false),0);c.position.y=h-.07;G.add(c);return G}
export function enamelBowl({rim='#157a3c',inside='#fbf9f2',r=1}={}){const G=new T.Group;G.add(mesh(lathe(prof([[0,.05],[.42,.05,.01],[.44,0,.012],[.5,0,.02],[.93,.55,.14],[1,.72,.02],[.965,.72,.02],[.9,.56,.14],[.47,.09,.08],[0,.085]],12),220),mat({color:inside,roughness:.16,clearcoat:.6})));G.add(mesh(new T.TorusGeometry(.982,.032,20,220),mat({color:rim,roughness:.2,clearcoat:.6}),[0,.72,0],[PI/2,0,0]));G.scale.setScalar(r);return G}
export { T, V, PI, C, mix, pick, Batch, M4, quat, blob, fbm };
