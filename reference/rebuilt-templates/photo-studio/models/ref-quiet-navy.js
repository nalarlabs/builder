// Men's shoes for the ref-quiet-navy page. Length runs along x (heel -1, toe +1), rests on y=0.
import { T, mat, mesh, lathe, prof, canvas, normalFrom, noise, text, SANS, R, rr } from '../kit.js';
import { cord, cordMat, stitches, geo, up, solid, rep, tint, vn, fbm, clamp, ss } from './clothes.js';
const PI=Math.PI,V=(...a)=>new T.Vector3(...a);
const grainN=(k=1.1)=>normalFrom(1024,1024,(g,w,h)=>{noise(g,w,h,[[14000,2,6,.5],[2500,5,12,.25]])},k),napN=()=>normalFrom(1024,1024,(g,w,h)=>noise(g,w,h,[[60000,.6,1.8,.5],[900,20,60,.12]]),1.4);
const blotch=(c,a)=>canvas(1024,1024,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<420;i++){g.fillStyle=`rgba(${R()<.55?'0,0,0':'255,240,220'},${a*R()})`;g.beginPath();g.ellipse(R()*w,R()*h,rr(20,120),rr(20,120),R()*3,0,7);g.fill()}});
export const leather=(c,o={})=>mat({color:'#fff',map:rep(blotch(c,.022),.7),roughness:.42,normalMap:rep(grainN(.9),2.6),clearcoat:.22,clearcoatRoughness:.42,side:T.DoubleSide,...o});
export const suede=(c)=>mat({color:'#fff',map:rep(blotch(c,.028),.9),roughness:1,sheen:.75,sheenRoughness:.5,sheenColor:tint(c,'#fff',.35),normalMap:rep(napN(),2),side:T.DoubleSide});
const KIND={
 chukka:{oc:-.50,oa:.41,ob:.235,oy:.84,back:.10,front:-.08,p1:.30,vx:.50,vy:.40,q:1,eye:3,laces:1,sole:.20,heel:.10},
 derby:{oc:-.47,oa:.46,ob:.235,oy:.52,back:.13,front:.08,p1:.27,vx:.54,vy:.37,q:1,eye:4,laces:1,sole:.19,heel:.10},
 moc:{oc:-.44,oa:.45,ob:.255,oy:.53,back:.10,front:.10,p1:.27,vx:.60,vy:.42,q:1,eye:2,laces:1,sole:.17,heel:0,apron:1},
 loafer:{oc:-.36,oa:.52,ob:.25,oy:.42,back:.16,front:.06,p1:.24,vx:.60,vy:.37,q:0,strap:1,sole:.18,heel:.09,apron:1},
 boat:{oc:-.38,oa:.50,ob:.25,oy:.43,back:.10,front:.08,p1:.25,vx:.60,vy:.38,q:0,sole:.16,heel:0,apron:1,eye:2,laces:1,cuff:1}};
const hw=x=>{const p=[[-1,.27],[-.75,.285],[-.4,.262],[-.1,.265],[.2,.325],[.45,.355],[.7,.33],[1,.27]];let i=0;while(i<p.length-2&&x>p[i+1][0])i++;const t=clamp((x-p[i][0])/(p[i+1][0]-p[i][0])),s=t*t*(3-2*t);return p[i][1]+(p[i+1][1]-p[i][1])*s};
// outline of the last. f in -PI..PI, 0 = toe. mir = left or right foot
const outline=(f,mir,o=0)=>{const c=Math.cos(f),s=Math.sin(f),x=c*1.0,z=Math.sign(s)*Math.pow(Math.abs(s),.86)*hw(x)+mir*(.05*ss(.1,1,x)-.03*ss(.4,-.4,x)*ss(-1,-.3,x)),n=V(c*.8,0,s*1).normalize();return [x+n.x*o,z+n.z*o]};
export function shoe({kind='chukka',m,quarter=null,sole='#1c1a19',welt='#6b4a2c',lace='#1a1817',lining='#b98d5f',thread='#cbb48e',mir=1,seed=1,crepe=false}={}){
 const K=KIND[kind],G=new T.Group(),I=new T.Group(),qm=quarter||m,S0=K.sole;
 const surf=(f,v)=>{const [bx,bz]=outline(f,mir),c=Math.cos(f),s=Math.sin(f),fr=Math.pow(clamp((c+.35)/1.35),1.5),bk=ss(.1,-1,c);
  const oy=K.oy+(c<0?K.back*c*c*.6:0)+(c>0?K.front*c*c:0)-.03*s*s,O=V(K.oc+K.oa*c,oy,K.ob*s*(1-.12*c)+mir*.01);
  const B=V(bx,0,bz),P1=V(bx+.035*c,(K.p1+(.35-K.p1)*fr)*(1-.12*Math.abs(s)),bz*(1.04));
  const side=V(O.x+.02*c-(bk*.05),oy*(.60-.05*bk),O.z*(1.10+.12*(1-bk))),toe=V(K.vx+.10*c,K.vy,bz*.62*(.35+.65*Math.abs(s)));
  const P2=side.lerp(toe,fr);const a=(1-v)**3,b=3*v*(1-v)**2,d=3*v*v*(1-v),e=v**3,p=V(0,0,0).addScaledVector(B,a).addScaledVector(P1,b).addScaledVector(P2,d).addScaledVector(O,e);
  // soft creases where the foot bends, and hand-made unevenness
  const cr=ss(.10,.32,p.x)*ss(.62,.40,p.x)*ss(.3,.6,v)*ss(1.3,.5,Math.abs(f));p.y+=-.010*cr*Math.pow(.5+.5*Math.sin(p.x*46+p.z*6+seed),2);
  const k=.010*fbm(p.x*2.3+seed*3,p.z*2.3+p.y*2);p.x+=k*c;p.z+=k*s;p.y+=k*.6*v;p.y+=S0;return p};
 const nor=(f,v)=>{const e=.004,a=surf(f+e,v).sub(surf(f-e,v)),b=surf(f,Math.min(1,v+e)).sub(surf(f,v-e));return b.cross(a).normalize()};
 const on=(f,v,h)=>surf(f,v).addScaledVector(nor(f,v),h);
 const sg=nor(PI/2,.4).z>0?1:-1;const lift=(f,v,h)=>surf(f,v).addScaledVector(nor(f,v),h*sg);
 const sheetOf=(fn,nu,nv,t,h,mm)=>{const A=[];for(let j=0;j<=nv;j++){const r=[];for(let i=0;i<=nu;i++){const [f,v]=fn(i/nu,j/nv),p=lift(f,v,h);r.push([p.x,p.y,p.z,f*.5,v*1.1])}A.push(r)}const g=solid(A,t,false);return mesh(g,Object.assign(mm.clone(),{side:T.DoubleSide}))};
 // upper
 I.add(sheetOf((u,v)=>[-PI+2*PI*u,v],300,110,-.012,.0,m));
 // lining: same shape, a little inside
 const lin=mat({color:lining,roughness:.8,side:T.DoubleSide,normalMap:rep(grainN(.5),3)});{const A=[];for(let j=0;j<=40;j++){const r=[];for(let i=0;i<=160;i++){const f=-PI+2*PI*i/160,v=.25+.755*j/40,p=lift(f,v,-.022);r.push(p.x,p.y,p.z)}A.push(r)}const P=[],u=[],x=[];A.forEach((r,j)=>{for(let i=0;i<=160;i++){P.push(r[i*3],r[i*3+1],r[i*3+2]);u.push(i/40,j/40);if(j&&i<160){const a=(j-1)*161+i;x.push(a,a+161,a+1,a+1,a+161,a+162)}}});I.add(mesh(geo(P,u,x),lin));
  const s=new T.Shape();for(let i=0;i<=80;i++){const [x,z]=outline(-PI+2*PI*i/80,mir,-.05);i?s.lineTo(x,-z):s.moveTo(x,-z)}I.add(mesh(new T.ShapeGeometry(s),lin,[0,S0+.05,0],[-PI/2,0,0]))}
 // rolled top edge
 {const p=[];for(let i=0;i<160;i++)p.push(lift(-PI+2*PI*i/160,1,-.010));const c=new T.CatmullRomCurve3(p,true);I.add(mesh(new T.TubeGeometry(c,320,.019,12,true),qm))}
 const th=mat({color:thread,roughness:.8}),line=(fn,h,n=70,len=.024,gap=.037)=>{const p=[];for(let i=0;i<=n;i++){const [f,v]=fn(i/n);p.push(lift(f,v,h))}I.add(stitches(p,th,len,gap,.0048))};
 // quarters: the two back pieces that lace over the tongue
 const E=kind==='chukka'?v=>.115+.95*Math.pow(1-ss(0,.80,v),1.25):v=>.17+1.0*Math.pow(1-ss(0,.74,v),1.15);
 if(K.q)for(const s of [1,-1]){I.add(sheetOf((u,v)=>[s*(E(v*.999)+(PI-E(v*.999))*u),v*.999],150,90,-.004,.024,qm));for(const d of [.045,.075])line(t=>{const v=.04+t*.93;return [s*(E(v)+d*(1+.8*v)),v]},.028,90);line(t=>[s*(.3+t*(PI-.35)),.955],.028,90)}
 // heel strip
 I.add(sheetOf((u,v)=>[PI+(u-.5)*.22,.03+v*.93],24,60,-.03,.030,qm));
 if(kind==='chukka'){const a=lift(PI,.93,.03);I.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(a.x+.01,a.y-.1,0),V(a.x-.02,a.y+.05,0),V(a.x-.01,a.y+.17,0),V(a.x+.035,a.y+.17,0),V(a.x+.05,a.y+.03,0)]),60,.017,10),qm))}
 // moccasin seam
 if(K.apron){const av=f=>.44+.04*Math.cos(f),fm=1.12,pts=[];for(let i=0;i<=120;i++){const f=-fm+2*fm*i/120;pts.push(lift(f,av(f)+.10*ss(.8,1.12,Math.abs(f)),-.004))}const c=new T.CatmullRomCurve3(pts);I.add(mesh(new T.TubeGeometry(c,260,.015,12),m));
  for(let i=0;i<46;i++){const t=.03+.94*i/45,p=c.getPointAt(t),d=c.getTangentAt(t),x=mesh(new T.CylinderGeometry(.0045,.0045,.046,8),th);x.position.copy(p).add(V(0,.008,0));const o=V(p.x-.15,0,p.z).normalize();x.quaternion.setFromUnitVectors(V(0,1,0),o.addScaledVector(d,.45).add(V(0,.55,0)).normalize());I.add(x)}}
 if(K.strap){const w=.10;I.add(sheetOf((u,v)=>{const f=-1.42+2.84*u;return [f,.76-.70*ss(.25,1.42,Math.abs(f))+(v-.5)*w*2*(1-.25*Math.cos(f*2))]},140,24,-.03,.030,qm));for(const e of [.9,-.9])line(t=>{const f=-1.36+2.72*t;return [f,.76-.70*ss(.25,1.42,Math.abs(f))+e*.5*w*2*(1-.25*Math.cos(f*2))]},.034,90);const s=sheetOf((u,v)=>[(u-.5)*.62*(1-.5*Math.abs(v-.5)*2),.765+(v-.5)*.06],40,10,-.002,.034,mat({color:'#0c0a09',roughness:1}));I.add(s)}
 if(K.cuff){I.add(sheetOf((u,v)=>[.62+(2*PI-1.24)*u,.66+v*.335],220,30,-.004,.026,qm));line(t=>[.66+(2*PI-1.32)*t,.69],.031,220)}
 // laces
 if(K.laces){const lm=cordMat(lace),n=K.eye,boat=kind==='boat',ey=i=>{const v=boat?.80+.13*i:kind==='chukka'?.72+.105*i:kind==='moc'?.80+.12*i:.60+.115*i;return [boat?.42+.12*i:(E(v)+.115+.03*i),v]},r=.017,ring=mat({color:'#3a2c20',metalness:.9,roughness:.35});
  for(let i=0;i<n;i++){const [f,v]=ey(i),L=lift(f,v,.034),Rr=lift(-f,v,.034),M=lift(0,v+.015,.062);const mid=L.clone().add(Rr).multiplyScalar(.5);M.y=Math.max(M.y,mid.y+.03);
   const D=lift(f,v,.0),D2=lift(-f,v,.0);I.add(cord([D,L.clone().lerp(M,.12),L.clone().lerp(M,.5).add(V(0,.012,0)),M,Rr.clone().lerp(M,.5).add(V(0,.012,0)),Rr.clone().lerp(M,.12),D2],r,lm,80));
   for(const q of [L,Rr]){const t=mesh(new T.TorusGeometry(.024,.007,10,28),ring);t.position.copy(q).addScaledVector(nor(q===L?f:-f,v),-.006*sg);t.lookAt(q.clone().add(nor(q===L?f:-f,v)));I.add(t)}}
  const [f,v]=ey(n-1),c=lift(0,v+.02,.085);const [fa]=[f];const kn=mesh(new T.SphereGeometry(.036,24,18),lm);kn.position.copy(c);kn.scale.set(1.2,.8,1);I.add(kn);
  // bow: two loops and two ends resting on the shoe
  const rest=(x,z,h)=>{let y=-1;for(let a=-1.5;a<=1.5;a+=.06)for(let b=.25;b<=1;b+=.03){const p=surf(a,b);if(Math.abs(p.x-x)<.05&&Math.abs(p.z-z)<.05)y=Math.max(y,p.y)}return (y<0?S0+.3:y)+h};
  for(const s of [1,-1]){const q=(dx,dz,h)=>{const x=c.x+dx,z=c.z+s*dz;return V(x,Math.min(c.y+.05,rest(x,z,h)),z)};I.add(cord([c,q(.05,.10,.075),q(.13,.21,.055),q(.20,.25,.045),q(.21,.19,.05),q(.13,.09,.07),c],r*.92,lm,140));I.add(cord([c,q(.10,.045,.06),q(.24,.09,.036),q(.34+.05*s,.17,.034),q(.40,.24+.03*s,.03)],r*.92,lm,120))}}
 // sole: welt, midsole and heel
 const slab=(off,y0,y1,mm,rf=[-PI,PI],bev=.012,x0=null)=>{const s=new T.Shape(),N=200;let st=0;for(let i=0;i<=N;i++){const f=-PI+2*PI*i/N;let [x,z]=outline(f,mir,off);if(x0!=null&&x>x0)continue;st++?s.lineTo(x,-z):s.moveTo(x,-z)}const g=new T.ExtrudeGeometry(s,{depth:y1-y0-2*bev,bevelEnabled:true,bevelSize:bev,bevelThickness:bev,bevelSegments:4,curveSegments:8});return mesh(g,mm,[0,y0+bev,0],[-PI/2,0,0])};
 const sm=mat({color:sole,roughness:crepe?.85:.6,normalMap:crepe?rep(normalFrom(512,512,(g,w,h)=>noise(g,w,h,[[1600,4,14,.5]]),2.4),2):null}),wm=mat({color:welt,roughness:.62});
 if(K.heel){I.add(slab(.055,S0-.045,S0+.012,wm));I.add(slab(.048,K.heel,S0-.043,sm));I.add(slab(.045,0,K.heel+.002,sm,0,.008,-.40));I.add(slab(.047,K.heel*.55,K.heel*.55+.012,mat({color:'#0b0a0a',roughness:.9}),0,.003,-.398));const p=[];for(let i=0;i<=200;i++){const [x,z]=outline(-PI+2*PI*i/200,mir,.040);p.push(V(x,S0+.015,z))}I.add(stitches(p,th,.026,.042,.006));
  // front rests lower: tilt like a real shoe with a heel
  I.rotation.z=-.05}
 else{I.add(slab(.05,0,S0+.01,sm,0,.03));const p=[];for(let i=0;i<=200;i++){const [x,z]=outline(-PI+2*PI*i/200,mir,.030);p.push(V(x,S0+.013,z))}I.add(stitches(p,th,.026,.042,.006))}
 G.add(I);let b=new T.Box3().setFromObject(G,true);G.position.y=-b.min.y;const O=new T.Group();O.add(G);O.scale.x=1;G.scale.x=1.09;return O}
export function pair(o,gap=.42){const G=new T.Group(),a=shoe({...o,mir:1,seed:(o.seed||1)}),b=shoe({...o,mir:-1,seed:(o.seed||1)+3});a.position.set(0,0,gap*.95);b.position.set(.16,0,-gap);b.rotation.y=.05;a.rotation.y=-.02;G.add(a);G.add(b);return G}
