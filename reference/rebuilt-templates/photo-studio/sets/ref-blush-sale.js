// Reference study "blush-sale": two full outfits on pale grey, loafers and a black holdall on sage, red wallets on cobalt,
// and one sheet of cut-out goods (scarves, wallets, holdalls, jeans, jackets) drawn by averaging many shadowed lights.
import { T, mat, mesh, boot, SIZE, RoundedBoxGeometry, canvas, normalFrom, noise, rr, reseed, text } from '../kit.js';
import { top, pants, boot as shoe1, CLOTH as C } from '../models/ref-turning-row.js';
import { shoe, leather, suede } from '../models/ref-quiet-navy.js';
import { fbm } from '../models/clothes.js';
const PI=Math.PI,V=(...a)=>new T.Vector3(...a),memo={},M=(k,f)=>memo[k]||(memo[k]=f()),ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
SIZE.product=[1200,1800];SIZE.wide=[2000,1125];
const steel=(r=.24)=>M('st'+r,()=>mat({color:'#c9cbce',metalness:1,roughness:r}));
const FONT='"Avenir Next","Futura",sans-serif';
const grain=(k=.8,r=5)=>M('g'+k+r,()=>{const t=normalFrom(1024,1024,(g,w,h)=>noise(g,w,h,[[16000,2,5,.5],[2500,5,11,.25]]),k);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(r,r);return t});
const hide=(c,o={})=>mat({color:c,roughness:.36,normalMap:grain(.75,4),clearcoat:.3,clearcoatRoughness:.35,side:T.DoubleSide,...o});
const patent=c=>mat({color:c,roughness:.34,normalMap:grain(.06,2),clearcoat:1,clearcoatRoughness:.03,sheen:0,side:T.DoubleSide});
const curve=(p,closed=false)=>new T.CatmullRomCurve3(p.map(q=>q.isVector3?q:V(...q)),closed);
const tube=(p,r,m,n=160,closed=false)=>mesh(new T.TubeGeometry(curve(p,closed),n,r,12,closed),m);
const rbox=(w,h,d,r,m,p=[0,0,0],q=[0,0,0])=>mesh(new RoundedBoxGeometry(w,h,d,6,r),m,p,q);
// flat strap: a tube squeezed along one world direction
function band(pts,w,t,m,up=V(0,1,0),n=200){const c=curve(pts),pos=[],uv=[],idx=[];const F=[];for(let i=0;i<=n;i++){const p=c.getPointAt(i/n),d=c.getTangentAt(i/n),s=d.clone().cross(up).normalize(),u=s.clone().cross(d).normalize();F.push([p,s,u]);const L=c.getLength()*i/n;
  const ring=[[-1,-1],[-.94,1],[.94,1],[1,-1]];for(const[a,b]of ring){const q=p.clone().addScaledVector(s,a*w/2).addScaledVector(u,b*t/2);pos.push(q.x,q.y,q.z);uv.push(a*w/2,L)}if(i){const k=(i-1)*4;for(let j=0;j<4;j++){const a=k+j,b=k+(j+1)%4;idx.push(a,b,a+4,b,b+4,a+4)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);const h=g.toNonIndexed();h.computeVertexNormals();h.setIndex(Array.from({length:h.attributes.position.count},(_,i)=>i));return mesh(h,m)}
const label=(w,h,color,o={})=>mesh(new T.PlaneGeometry(w,h),mat({map:canvas(1024,256,(g,W,H)=>{g.clearRect(0,0,W,H);g.textBaseline='middle';text(g,'Nalar',W/2,H/2,`700 190px ${FONT}`,color,'2px','center')}),transparent:true,alphaTest:.45,roughness:.3,...o}));

/* ---------- holdall ---------- */
const sp=(x,e)=>Math.sign(x)*Math.pow(Math.abs(x),e);
function pillow({a,b,c,e1=.34,e2=.36,deform=p=>p,nu=320,nv=200},m){
 const f=(th,ph)=>deform(V(a*sp(Math.cos(ph),e1)*sp(Math.cos(th),e2),b*sp(Math.sin(ph),e1),c*sp(Math.cos(ph),e1)*sp(Math.sin(th),e2)));
 // spread the points evenly over the rounded box instead of bunching them at the corners
 const un=(t,e)=>{const k=Math.round(t/(PI/2)),d=t-k*PI/2;return k*PI/2+sp(d/(PI/4),1/e*.55+.45)*(PI/4)};
 const pos=[],uv=[],idx=[],W=nu+1;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=f(un(i/nu*2*PI,e2),un(-PI/2+PI*j/nv,e1));pos.push(p.x,p.y,p.z);uv.push((p.x+p.z)*.55,p.y*.55+p.z*.2)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const k=j*W+i;idx.push(k,k+W,k+1,k+1,k+W,k+W+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const at=(th,ph,o=0)=>{const E=.004,p=f(th,ph),n=f(th-E,ph).sub(f(th+E,ph)).cross(f(th,ph+E).sub(f(th,ph-E))).normalize();if(n.dot(p)<0)n.negate();return p.addScaledVector(n,o)};
 return{o:mesh(g,m),at}}
function zip(G,at,ph,t0,t1,{w=.05,tm}={}){const p=[];for(let i=0;i<=60;i++)p.push(at(t0+(t1-t0)*i/60,ph,.004));const c=curve(p);
 G.add(mesh(new T.TubeGeometry(c,240,w*.5,8),tm));const n=Math.round(c.getLength()/.026),tooth=new T.BoxGeometry(.013,.030,.02);const q=[];for(let i=0;i<=60;i++)q.push(at(t0+(t1-t0)*i/60,ph,.004+w*.48));const d=curve(q);for(let i=0;i<=n;i++){const x=mesh(tooth,steel(.3));x.position.copy(d.getPointAt(i/n));x.lookAt(x.position.clone().add(d.getTangentAt(i/n)));x.rotateY(PI/2);G.add(x)}return d}
export function holdall(color='#0d0d0f',{strap=true}={}){reseed(5);const G=new T.Group(),m=hide(color),dark=mat({color:'#0a0a0b',roughness:.8});
 const A=1.55,B=.86,D=.62,sag=p=>{const x=p.x/A,y=p.y/B;const t=ss(-.2,1,y);p.x*=1-.10*t*Math.abs(y);p.z*=1-.26*t;p.y-=.075*t*Math.cos(x*PI)*(x*x<1?1:0)*-1+.05*t*x*x;
   const k=.030*(fbm(p.x*2.1+3,p.y*2.6+p.z*1.7)-.0)+.016*Math.sin(p.x*7+fbm(p.x*3,p.y*3)*5)*ss(.1,.8,y)*ss(1.05,.5,Math.abs(x));p.z+=k*Math.sign(p.z||1);p.y+=k*.7*t;p.x+=.018*fbm(p.y*4,p.z*3+7);return p};
 const main=pillow({a:A,b:B,c:D,deform:sag},m);main.o.position.y=B;G.add(main.o);const up=(f)=>(t,p,o)=>f(t,p,o).add(V(0,B,0)),at=up(main.at);
 // piping round the top and the two big zips
 for(const[ph,r]of[[.62,.020]]){const p=[];for(let i=0;i<200;i++)p.push(at(i/200*2*PI,ph,.004));G.add(tube(p,r,m,500,true))}
 zip(G,at,.50,.02,PI-.02,{w:.055,tm:dark});
 const py=.50,pk=pillow({a:1.36,b:.50,c:.17,e1:.3,e2:.3,deform:p=>{const y=p.y/.5,k=.03*fbm(p.x*2.4+9,p.y*3)+.013*Math.sin(p.x*5+p.y*6);p.z+=(p.z>0?k:0)+.05*(1-y)*.4;p.y+=.03*Math.sin(p.x*1.2+1)*ss(0,1,y);p.x*=1+.03*(1-y);return p}},m);
 const g=new T.Group();g.add(pk.o);zip(g,pk.at,.55,.04,PI-.04,{w:.05,tm:dark});{const p=[];for(let i=0;i<200;i++)p.push(pk.at(i/200*2*PI,-.0,.0))}g.position.set(0,py+.04,D+.02);g.rotation.x=-.03;G.add(g);
 // pulls
 for(const[x,y,z]of[[-1.36,.86,D+.12],[.52,1.42,.56]]){const r=mesh(new T.TorusGeometry(.036,.009,12,40),steel());r.position.set(x,y-.03,z+.03);G.add(r,rbox(.065,.24,.018,.008,m,[x,y-.19,z+.03],[.05,0,.06]))}
 // handle
 const top=x=>1.70-.03*x*x;G.add(tube([[-.50,top(.5)-.04,.02],[-.47,1.86,.02],[-.30,2.09,.02],[0,2.17,.02],[.30,2.09,.02],[.47,1.86,.02],[.50,top(.5)-.04,.02]],.043,m,200));
 for(const s of[-1,1]){const r=mesh(new T.TorusGeometry(.062,.013,14,50),steel());r.position.set(s*.5,1.75,.03);G.add(r);G.add(rbox(.20,.035,.24,.014,m,[s*.53,1.70,.06],[.28,0,-s*.1]));for(const q of[-.06,.06]){G.add(mesh(new T.SphereGeometry(.016,20,14),steel(),[s*.53+q,1.715,.13]))}}
 const lb=label(.40,.10,'#bfc1c5',{metalness:.9,roughness:.3});lb.position.set(.0,.98+.17,D+.215);if(0)G.add(lb);
 for(const s of[-1,1]){G.add(rbox(.14,.30,.05,.02,m,[s*1.50,1.15,.05],[0,PI/2,0]));const r=mesh(new T.TorusGeometry(.075,.015,14,50),steel());r.position.set(s*1.55,.98,.05);r.rotation.y=.3*s;G.add(r)}
 if(strap){const S=(p,...a)=>G.add(band(p,...a));S([[1.56,.95,.05],[1.72,.72,.20],[1.86,.34,.55],[1.75,.06,.98],[1.45,.022,1.12],[1.1,.022,1.22],[1.0,.03,1.34],[1.35,.022,1.52],[2.1,.022,1.62],[3.0,.022,2.0],[4.2,.022,2.9]],.21,.026,hide(color,{roughness:.55}),V(0,1,0),400);
  S([[-1.55,.95,.05],[-1.66,.70,.05],[-1.74,.35,-.05],[-1.72,.08,-.35],[-1.5,.022,-.8]],.21,.026,hide(color,{roughness:.55}),V(0,1,0));
  const fr=(w,h,t,p,ry)=>{const s=new T.Shape();s.moveTo(-w/2,-h/2);s.lineTo(w/2,-h/2);s.lineTo(w/2,h/2);s.lineTo(-w/2,h/2);s.closePath();const o=new T.Path(),k=.03;o.moveTo(-w/2+k,-h/2+k);o.lineTo(-w/2+k,h/2-k);o.lineTo(w/2-k,h/2-k);o.lineTo(w/2-k,-h/2+k);o.closePath();s.holes.push(o);const q=mesh(new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:3}),steel(),p,[-PI/2,0,ry]);G.add(q)};fr(.20,.25,.012,[1.62,.038,1.55],PI/2-.1)}
 return G}

/* ---------- small leather goods (lying flat, seen from above; y is up) ---------- */
const stitchLine=(G,pts,m,y,gap=.045)=>{const c=curve(pts.map(([x,z])=>V(x,y,z)));c.curveType='catmullrom';c.tension=0;const n=Math.round(c.getLength()/gap);for(let i=0;i<n;i++){const a=c.getPointAt((i+.18)/n),b=c.getPointAt((i+.82)/n),x=mesh(new T.CapsuleGeometry(.0045,a.distanceTo(b)*.8,4,8),m);x.position.copy(a).add(b).multiplyScalar(.5);x.quaternion.setFromUnitVectors(V(0,1,0),b.sub(a).normalize());G.add(x)}};
function plate(draw,t,m,bev=.012){const s=new T.Shape();draw(s);const g=new T.ExtrudeGeometry(s,{depth:t-2*bev,bevelEnabled:true,bevelSize:bev,bevelThickness:bev,bevelSegments:5,curveSegments:30});g.rotateX(-PI/2);g.translate(0,bev,0);const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)*.6,p.getZ(i)*.6);return mesh(g,m)}
const round=(s,x0,y0,x1,y1,a,b=a)=>{s.moveTo(x0+b,y0);s.lineTo(x1-b,y0);s.quadraticCurveTo(x1,y0,x1,y0+b);s.lineTo(x1,y1-a);s.quadraticCurveTo(x1,y1,x1-a,y1);s.lineTo(x0+a,y1);s.quadraticCurveTo(x0,y1,x0,y1-a);s.lineTo(x0,y0+b);s.quadraticCurveTo(x0,y0,x0+b,y0)};
const lay=(o,x,y,z)=>{o.rotation.x=-PI/2;o.position.set(x,y,z);return o};
// one puffed piece of shiny leather: a fine grid with rolled edges and a slight dome, so one large light makes one soft blob on it
const gloss=(c)=>mat({color:c,roughness:.17,ior:1.9,normalMap:grain(.035,1.3),clearcoat:1,clearcoatRoughness:.05,side:T.DoubleSide});
function pad({w,top,bot,t,bev=.06,dome=.03,y0=0,sd=1},m,nx=150,nz=110){const sp=u=>{const k=Math.sign(u),a=Math.abs(u);return k*(1-Math.pow(1-a,1.7))},pos=[],uv=[],idx=[];
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const u=sp(i/nx*2-1),v=sp(j/nz*2-1),x=u*w,zt=top(x),zb=bot(x),z=(zt+zb)/2+v*(zt-zb)/2,e=Math.min(1,Math.min(w-Math.abs(x),(1-Math.abs(v))*Math.abs(zt-zb)/2)/bev),h=t*Math.sqrt(Math.max(0,1-(1-e)**2))+dome*(1-u*u)*(1-v*v)+.0022*(fbm(x*1.6+sd,z*1.6+4)-.4)*e;pos.push(x,y0+h,-z);uv.push(x*.5,z*.5);if(i&&j){const a=(j-1)*(nx+1)+i-1;idx.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return mesh(g,m)}
const cnr=(w,r)=>x=>{const d=Math.max(0,Math.abs(x)-(w-r));return r-Math.sqrt(Math.max(0,r*r-d*d))};
const sew=c=>mat({color:new T.Color(c).multiplyScalar(.55),roughness:.6});
export function cardCase(c='#a00009'){const G=new T.Group(),m=gloss(c),th=sew(c),k=cnr(1,.46),sm=cnr(1,.03);
 const back=x=>.76-k(x)-.24*Math.sqrt(Math.max(0,1-Math.pow(Math.min(1,Math.abs(x)/.30),2.6)))*(Math.abs(x)<.3?1:0);G.add(pad({w:1,top:back,bot:x=>-.70+sm(x),t:.05,bev:.035,dome:.012},m,260,120));
 const lip=q=>x=>{const a=ss(.52,.80,Math.abs(x));return q-.12*(1-a)};for(const[i,q]of[.42,.20].entries())G.add(pad({w:1.012,top:lip(q),bot:x=>-.71+sm(x),t:.032,bev:.03,dome:.02+.012*i,y0:.045+i*.028,sd:i+3},m));
 for(const x of[-.95,.95])stitchLine(G,[[x,.62],[x,.2],[x,-.36]],th,.112,.05);const l=lay(label(.62,.155,'#f3efee',{roughness:.35}),0,.137,.12);G.add(l);return G}
export function fold(c='#a00009'){const G=new T.Group(),m=gloss(c),th=sew(c),k=cnr(1,.04);G.add(pad({w:1,top:x=>.60-k(x),bot:x=>-.70+k(x),t:.12,bev:.06,dome:.0},m));G.add(pad({w:1.02,top:x=>.63-k(x),bot:x=>-.61+k(x),t:.075,bev:.07,dome:.035,y0:.10,sd:5},m));
 for(const x of[-.96,.96])stitchLine(G,[[x,-.55],[x,0],[x,.54]],th,.176,.05);G.add(lay(label(.62,.155,'#f3efee',{roughness:.35}),0,.203,.36));return G}
export function flapWallet(c='#a00009'){const G=new T.Group(),m=gloss(c),th=sew(c),k=cnr(1.02,.07),f=cnr(1.04,.05);G.add(pad({w:1.02,top:x=>.72-k(x),bot:x=>-.80+k(x),t:.24,bev:.11,dome:.02},m));G.add(pad({w:1.04,top:x=>.78-f(x),bot:x=>-.36+f(x)*.4,t:.10,bev:.06,dome:.055,y0:.215,sd:9},m));
 stitchLine(G,[[-.98,-.66],[-.98,-.2],[-.98,.25],[-.4,.29],[.4,.29],[.98,.25],[.98,-.2],[.98,-.66]],th,.326,.05);G.add(lay(label(.62,.155,'#f6f2f1',{roughness:.35}),0,.368,.13));return G}

/* ---------- slim penny loafer, made to be seen from above and in front (toe is +z) ---------- */
export function slim({c='#5f534e',lining='#5b2f1b',mir=1}={}){const G=new T.Group(),m=mat({color:c,roughness:.40,normalMap:grain(.30,3),clearcoat:.18,clearcoatRoughness:.4,side:T.DoubleSide}),edge=mat({color:new T.Color(c).multiplyScalar(.72),roughness:.5}),lin=mat({color:lining,roughness:.75,normalMap:grain(.4,3),side:T.DoubleSide}),sole=mat({color:'#141110',roughness:.45}),th=mat({color:new T.Color(c).multiplyScalar(.42),roughness:.8});
 const HW=[[-1.5,.0],[-1.44,.20],[-1.3,.305],[-1,.36],[-.5,.355],[0,.40],[.45,.485],[.8,.505],[1.1,.455],[1.32,.355],[1.45,.235],[1.5,.0]];
 // outline as a smooth closed curve, given by angle; a little more room on the inside of the foot, square at the toe
 const loop=new T.CatmullRomCurve3([[0,1.5],[.17,1.49],[.30,1.41],[.41,1.18],[.485,.85],[.47,.5],[.385,.05],[.335,-.45],[.345,-.95],[.30,-1.28],[.17,-1.46],[0,-1.5],[-.17,-1.46],[-.30,-1.28],[-.345,-.95],[-.35,-.45],[-.42,.05],[-.50,.5],[-.50,.85],[-.42,1.18],[-.31,1.41],[-.17,1.49]].map(([x,z])=>V(mir*(x+.05*ss(.2,1.5,z)),0,z)),true,'centripetal');
 const out=(f,o=0)=>{const u=((f/(2*PI))%1+1)%1,p=loop.getPoint(u);if(o){const d=loop.getTangent(u),n=V(d.z,0,-d.x).normalize();if(n.dot(V(p.x,0,p.z*.3))<0)n.negate();p.addScaledVector(n,o)}return p};
 // opening: long and narrow, pointed towards the back, round at the throat
 // low topline: the front edge is a tongue that arches back over the foot, with a corner on each side
 const RP=[[0,0,.60,-.30],[.5,.10,.588,-.265],[.95,.190,.535,-.13],[1.25,.243,.465,.02],[1.5,.280,.425,.075],[1.75,.292,.415,-.03],[2.1,.282,.415,-.35],[2.5,.250,.455,-.85],[2.85,.155,.52,-1.19],[PI,0,.56,-1.30]],rim=f=>{f=((f%(2*PI))+2*PI)%(2*PI);const s=f>PI?-1:1;f=s>0?f:2*PI-f;const at=i=>i<0?[-RP[-i][0],-RP[-i][1],RP[-i][2],RP[-i][3]]:i>=RP.length?(q=>[2*PI-q[0],-q[1],q[2],q[3]])(RP[2*RP.length-2-i]):RP[i];let i=0;while(i<RP.length-2&&f>RP[i+1][0])i++;const A=at(i-1),B=at(i),C=at(i+1),D=at(i+2),h=C[0]-B[0],u=(f-B[0])/h,r=k=>{const m1=(C[k]-A[k])/(C[0]-A[0])*h,m2=(D[k]-B[k])/(D[0]-B[0])*h;return(2*u**3-3*u*u+1)*B[k]+(u**3-2*u*u+u)*m1+(3*u*u-2*u**3)*C[k]+(u**3-u*u)*m2};return V(mir*s*r(1),r(2),r(3))};
 const P=(f,v)=>{const B=out(f),O=rim(f),c=Math.cos(f),fr=ss(-.25,.95,c),n=V(B.x,0,(B.z+.6)*.4).normalize(),p1=B.clone().addScaledVector(n,.035),p2=O.clone();p1.y=.30-.09*fr;const s2=V(O.x*1.22,O.y*.72,O.z-.04*(1-fr)),t2=B.clone().lerp(O,.42);t2.y=.37+.05*Math.abs(c);p2.copy(s2).lerp(t2,fr);
  const a=(1-v)**3,b=3*v*(1-v)**2,d=3*v*v*(1-v),e=v**3,p=B.clone().multiplyScalar(a).addScaledVector(p1,b).addScaledVector(p2,d).addScaledVector(O,e);p.y+=.075+.006*fbm(p.x*3+mir,p.z*3)-.007*Math.pow(.5+.5*Math.sin(p.z*30+p.x*5*mir),3)*ss(.30,.45,p.z)*ss(.72,.55,p.z);return p};
 const sheet=(fn,nu,nv,mm)=>{const pos=[],uv=[],idx=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=fn(i/nu,j/nv);pos.push(p.x,p.y,p.z);uv.push(p.x*.6,p.z*.6+p.y*.4);if(i&&j){const a=(j-1)*(nu+1)+i-1;idx.push(a,a+nu+1,a+1,a+1,a+nu+1,a+nu+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return mesh(g,mm)};
 const up=sheet((u,v)=>P(u*2*PI,v),320,90,m);G.add(up);
 // inside: walls down to the footbed
 G.add(sheet((u,v)=>{const f=u*2*PI,O=rim(f),B=out(f,-.05);O.y+=.075;const q=O.clone().lerp(V(B.x*.9,.14,Math.min(B.z,.6)),Math.pow(v,.8));if(v<.06)q.x*=.985;return q},160,30,lin));
 {const s=new T.Shape();for(let i=0;i<=100;i++){const p=out(i/100*2*PI,-.03);i?s.lineTo(p.x,-p.z):s.moveTo(p.x,-p.z)}G.add(mesh(new T.ShapeGeometry(s),lin,[0,.145,0],[-PI/2,0,0]))}
 {const p=[];for(let i=0;i<180;i++){const q=rim(i/180*2*PI);q.y+=.077;p.push(q)}G.add(tube(p,.013,edge,400,true))}
 // thin even sole
 {const s=new T.Shape();for(let i=0;i<=260;i++){const p=out(i/260*2*PI,.004);i?s.lineTo(p.x,-p.z):s.moveTo(p.x,-p.z)}G.add(mesh(new T.ExtrudeGeometry(s,{depth:.045,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:3}),sole,[0,.012,0],[-PI/2,0,0]))}
 // everything on the front is drawn from above and dropped onto the leather
 up.updateMatrixWorld();const rc=new T.Raycaster(),dn=V(0,-1,0),H=(x,z)=>{rc.set(V(x,3,z),dn);const h=rc.intersectObject(up)[0];return h?h.point.y:.2},cx=z=>mir*.05*ss(.2,1.5,z);
 const drop=(pts,n,o)=>{const c=curve(pts.map(([x,z])=>V(x+cx(z),0,z)));return Array.from({length:n+1},(_,i)=>{const p=c.getPointAt(i/n);p.y=H(p.x,p.z)+o;return p})};
 const seam=(pts,n=90,e=0)=>{const q=curve(drop(pts,n,.001+e)),L=q.getLength(),k=Math.round(L/.036);G.add(tube(drop(pts,n,-.002+e),.0045,th,n*2));for(let i=0;i<k;i++){const a=q.getPointAt((i+.2)/k),b=q.getPointAt((i+.8)/k),x=mesh(new T.CapsuleGeometry(.005,a.distanceTo(b)*.7,4,8),edge);x.position.copy(a).add(b).multiplyScalar(.5);x.position.y+=.004;x.quaternion.setFromUnitVectors(V(0,1,0),b.sub(a).normalize());G.add(x)}};
 const strip=(z0,z1,w,h)=>{G.add(sheet((u,v)=>{const x=(u*2-1)*w,z=z0(x)+(z1(x)-z0(x))*v,e=Math.min(1,Math.min(v,1-v)/.07);return V(x+cx(z),H(x+cx(z),z)-.004+h*Math.sqrt(e*(2-e)),z)},90,26,m))};
 const ax=x=>Math.abs(x);strip(x=>.21+.42*x*x,x=>.50+.32*x*x-.05*Math.exp(-((x/.09)**2)),.395,.013);
 seam([[-.37,.50],[-.2,.465],[0,.45],[.2,.465],[.37,.50]],90,.012);seam([[-.36,.31],[-.2,.262],[0,.25],[.2,.262],[.36,.31]],90,.012);
 // the penny slot, only drawn with stitches
 for(const s of[-1,1])seam([[-.19,.375],[-.09,.37+s*.030],[0,.37+s*.044],[.09,.37+s*.030],[.19,.375]],60,.012);
 // apron: a raised U near the toe
 const U=[[-.36,.60],[-.355,.80],[-.32,1.0],[-.24,1.13],[-.10,1.18],[0,1.185],[.10,1.18],[.24,1.13],[.32,1.0],[.355,.80],[.36,.60]];G.add(tube(drop(U,120,-.003),.012,m,300));seam(U.map(([x,z])=>[x*.93,z-.035*(z>1?1:.2)]),120);
 return G}

/* ---------- scarves: a flat cloth with soft waves and a fringe (upright, facing +z) ---------- */
const CHECK={
 tartan:{w:.62,h:3.4,bg:'#d9cdb6',rows:[['#7b3a25',.10,.05],['#7b3a25',.20,.05],['#3f5a5c',.42,.12],['#3f5a5c',.58,.05],['#e9e0cc',.72,.03],['#8a6a3a',.86,.08]],tile:.31,fr:'#a4764f'},
 mono:{w:.62,h:3.4,bg:'#e9e9ea',rows:[['#16181f',.06,.34],['#16181f',.52,.06],['#6c7484',.66,.10],['#16181f',.86,.05]],tile:.31,fr:'#3b3f49'},
 brown:{w:1.30,h:2.9,bg:'#cdbda4',rows:[['#4a2e1d',.0,.34],['#8c6a4a',.34,.16],['#2a1d18',.66,.10]],tile:.65,fr:'#8c6f55',hair:1},
 aqua:{w:1.30,h:2.9,bg:'#d7dbd8',rows:[['#7fc4c8',.0,.30],['#a9b7bd',.38,.12],['#f0ebe4',.62,.10],['#5fb0b8',.82,.05]],tile:.65,fr:'#a8cfd1',hair:1},
 pink:{w:1.30,h:2.9,bg:'#e8a79c',rows:[['#c8574f',.0,.26],['#f6d5cb',.40,.16],['#8c2b2f',.74,.05]],tile:.65,fr:'#d98a80',hair:1}};
export function scarf(k){const K=CHECK[k];reseed(8);const G=new T.Group(),px=1024,tx=canvas(px,px,(g,w)=>{g.fillStyle=K.bg;g.fillRect(0,0,w,w);for(const d of[0,1])for(const[c,a,b]of K.rows){g.fillStyle=c;g.globalAlpha=.62;d?g.fillRect(0,a*w,w,b*w):g.fillRect(a*w,0,b*w,w)}g.globalAlpha=1;
  for(let i=0;i<w;i+=4){g.fillStyle=`rgba(0,0,0,${.05+.05*rr(0,1)})`;g.fillRect(i,0,1.6,w);g.fillStyle=`rgba(255,255,255,${.04+.05*rr(0,1)})`;g.fillRect(0,i,w,1.6)}
  if(K.hair)for(let i=0;i<9000;i++){g.strokeStyle=`rgba(${rr(0,1)<.5?'255,250,240':'40,25,15'},${rr(.05,.20)})`;g.lineWidth=rr(.6,1.6);const x=rr(0,w),y=rr(0,w),a=rr(0,7),l=rr(10,34);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l,y+Math.sin(a)*l,x+Math.cos(a+.8)*l*1.4,y+Math.sin(a+.8)*l*1.4);g.stroke()}});tx.wrapS=tx.wrapT=T.RepeatWrapping;
 const nm=normalFrom(1024,1024,(g,w,h)=>{noise(g,w,h,[[K.hair?26000:12000,1,3,.5],[500,20,60,.10]])},K.hair?1.6:1);nm.wrapS=nm.wrapT=T.RepeatWrapping;
 const m=mat({color:'#fff',map:tx,normalMap:nm,roughness:.95,sheen:.6,sheenRoughness:.6,sheenColor:new T.Color('#fff'),side:T.DoubleSide});
 const wave=(x,y)=>.035*fbm(x*2.2+4,y*1.3+K.w)+.012*Math.sin(x*9+y*1.4),edge=(x,y)=>x+.012*fbm(y*3,K.w*7)*(x>0?1:-1);
 for(const L of K.hair?[0]:[0,1]){const nx=60,ny=200,pos=[],uv=[],idx=[],h=K.h-L*.10,z=-L*.05,ox=L*.012;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=(i/nx-.5)*K.w,y=(.5-j/ny)*h+L*.05;pos.push(edge(x,y)+ox,y,wave(x,y)+z);uv.push(x/K.tile+.5,y/K.tile);if(i&&j){const a=(j-1)*(nx+1)+i-1;idx.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();G.add(mesh(g,m));
  // twisted fringe at the bottom
  const n=K.hair?17:13,cols=[K.fr,K.bg,K.rows[0][0]];for(let i=0;i<n;i++){const x=(i+.5)/n*K.w-K.w/2,y=-h/2+L*.05+.02,l=(K.hair?.50:.20)*rr(.88,1.1),d=rr(-.05,.05);G.add(tube([[x+ox,y,wave(x,y)+z],[x+d*.3+ox,y-l*.35,z+.01],[x+d+ox,y-l*.7,z+.02],[x+d*1.4+ox,y-l,z]],(K.hair?.021:.014),mat({color:new T.Color(cols[i%3]).lerp(new T.Color(K.fr),.5),roughness:1,normalMap:nm}),30))}}
 return G}

/* ---------- clothes ---------- */
const den=(c,k)=>M('d'+c,()=>k?{...C.denim(c),hi:new T.Color(c).lerp(new T.Color('#8a8d94'),k),lo:new T.Color(c).lerp(new T.Color('#000'),.4)}:C.denim(c)),knit=c=>M('j'+c,()=>C.jersey(c)),cot=c=>M('c'+c,()=>C.cotton(c)),lac=()=>M('lac',()=>C.leather('#b00513',{hi:new T.Color('#e3202c'),lo:new T.Color('#5c0008'),r:.20}));
const W={
 blouson:()=>top({cloth:cot('#a89c80'),hem:.93,fit:.036,waist:.03,band:.05,zip:true,collar:'stand',sleeveW:.010,princess:1,pockets:1,teeth:'#d0d2d6',sd:21}),
 bomber:()=>top({cloth:cot('#141416'),hem:.965,fit:.028,waist:.02,band:.05,zip:true,collar:'stand',sleeveW:.008,pockets:1,teeth:'#d0d2d6',sd:8}),
 charcoal:()=>top({cloth:cot('#3b3c41'),hem:.965,fit:.028,waist:.02,band:.05,zip:true,collar:'stand',sleeveW:.008,pockets:1,teeth:'#d0d2d6',sd:8}),
 puffer:()=>top({cloth:lac(),hem:.94,fit:.034,waist:.03,band:.04,quilt:.105,collar:'stand',zip:true,sleeveW:.010,teeth:'#7a0a10',sd:6}),
 blue:()=>top({cloth:knit('#1c37a8'),hem:.905,fit:.006,waist:.006,nk:.004,sd:12}),
 shirt:()=>top({cloth:den('#7f98b3'),hem:.90,fit:.010,waist:.012,nk:.004,collar:'shirt',sd:13}),
 jean:()=>pants({cloth:den('#4f6f96'),thigh:.088,knee:.076,hemW:.086,seam:'#a98a58',back:1,sd:4}),
 faded:()=>pants({cloth:den('#6f879f'),knee:.074,hemW:.108,seam:'#b79a6c',back:1,sd:14}),
 flare:()=>pants({cloth:den('#55749a'),knee:.068,hemW:.102,seam:'#a98a58',back:1,sd:3}),
 black:()=>pants({cloth:den('#19191c',.05),knee:.064,hemW:.098,seam:'#0f0f10',back:1,sd:5}),
 wide:()=>pants({cloth:den('#1e1e21',.05),thigh:.096,knee:.092,hemW:.104,slouch:.008,seam:'#101012',back:1,sd:11})};
const even=f=>function(S,o){f(S,o);S.traverse(m=>{if(!m.isMesh)return;let g=m.geometry;if(!g.index){g=m.geometry=g.clone();g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))}const n=g.attributes.position.count;if(!g.attributes.color)g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*4).fill(1),4));if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(n*2),2));for(const k of Object.keys(g.attributes))if(!['position','normal','uv','color'].includes(k))g.deleteAttribute(k)})};
const at=(S,o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
function outfit(list,boots,ry){const G=new T.Group();list.forEach(k=>G.add(W[k]()));for(const d of[-1,1]){const x=shoe1(boots,d);x.position.set(d*.112,0,-.004);x.rotation.y=d*.20;G.add(x)}G.rotation.y=ry;return G}
const pale0={wall:'#e6e6e7',leaves:false,sun:[-1.2,1.5,1.6],sunPower:260,fill:.95,exposure:.78,cam:[0,2.35,17],look:[0,1.68,0],fov:12.9,fStop:9};
const slimPair=(o={},gap=.60)=>{const G=new T.Group();for(const s of[1,-1]){const x=slim({mir:s,...o});x.position.set(s*gap,0,0);x.rotation.y=s*.055;x.scale.x=.92;G.add(x)}return G};
const pair=(m,o={})=>{const G=new T.Group();for(const s of[1,-1]){const x0=shoe({kind:'loafer',m,sole:'#1b1614',welt:'#2c2320',lining:'#a8541c',thread:'#6d625b',mir:s,seed:s+3,...o});const x=low(x0);x.rotation.y=-PI/2+s*.10;x.position.set(-s*.52,0,s*.03);G.add(x)}return G};
// flatten the shoe to a low slip-on with a square toe
function low(o){const I=o.children[0].children[0];for(const c of I.children.slice(52,56))I.remove(c);o.updateMatrixWorld(true);const G=new T.Group(),v=V();o.traverse(q=>{if(!q.isMesh)return;const g=q.geometry.clone().applyMatrix4(q.matrixWorld),p=g.attributes.position;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const x=v.x/1.09;v.z*=1+.24*ss(-.1,1.0,x)-.06*ss(-.2,-1,x);v.x+=-.05*ss(.55,1.1,x);v.y=v.y*(.62-.06*ss(-.9,.2,x))+.02*ss(.55,1,x);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();G.add(mesh(g,q.material))});return G}
const sage='#c3ddcf';

/* ---------- cut-outs: average of many shadowed lights on a see-through ground ---------- */
const ham=(i,n)=>{let b=0,f=.5,k=i;while(k){b+=f*(k&1);k>>=1;f/=2}return[(i+.5)/n,b]};
function lights(N){const L=[],nk=Math.round(N*.42),nr=Math.max(2,Math.round(N*.12)),nd=N-nk-nr;for(let i=0;i<nk;i++){const[a,b]=ham(i,nk);L.push([V(-.8+(a-.5)*1.1,1.15+(b-.5)*.9,1.35).normalize(),8.3])}for(let i=0;i<nr;i++){const[a,b]=ham(i,nr);L.push([V(1.5,.5+(b-.5)*1.1,-.2+(a-.5)*.9).normalize(),6.9])}for(let i=0;i<nd;i++){const[a,b]=ham(i,nd),y=1-1.35*a,r=Math.sqrt(1-y*y),p=b*2*PI;L.push([V(r*Math.cos(p),y,r*Math.sin(p)+.25).normalize(),5.65])}return L}
function envScene(front){const S=new T.Scene(),b=(x,y,z,w,h,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);S.add(m)};S.background=new T.Color(.42,.42,.43);b(-5,4,5,5,6,5.5);b(6,2,1,1.6,7,5);b(-6,1,-3,1.2,7,3);b(0,8,0,6,5,3);b(0,-6,0,14,14,.3);if(front)b(-.30,.62,6,1.7,.55,5);return S}
let Rr,env,OUT;const setup=()=>{if(Rr)return;Rr=new T.WebGLRenderer({antialias:false,alpha:true,preserveDrawingBuffer:true,premultipliedAlpha:true});Rr.setPixelRatio(1);Rr.shadowMap.enabled=true;Rr.shadowMap.type=T.PCFShadowMap;env=new T.PMREMGenerator(Rr).fromScene(envScene(),.02).texture};
const quad=(frag,u,add)=>{const m=new T.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:frag,depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:add?T.OneFactor:T.ZeroFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:add?T.OneFactor:T.ZeroFactor,toneMapped:false}),s=new T.Scene();s.add(new T.Mesh(new T.PlaneGeometry(2,2),m));return s},OC=new T.OrthographicCamera(-1,1,1,-1,0,1);
function snap(G,w,h,N,cy,hh,elev=.05){setup();const S=new T.Scene();S.add(G);S.environment=env;S.environmentIntensity=.6;const l=new T.DirectionalLight('#fff',1);l.castShadow=true;l.shadow.mapSize.set(2048,2048);const r=hh*.62;Object.assign(l.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:.05*hh,far:r*6});l.shadow.bias=-.0006;l.shadow.normalBias=hh*.0014;l.target.position.set(0,cy,0);S.add(l,l.target);G.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});
 const D=hh/2/Math.tan(9*PI/180),cam=new T.PerspectiveCamera(18,w/h,D*.3,D*2);cam.position.set(0,cy+Math.sin(elev)*D,Math.cos(elev)*D);cam.lookAt(0,cy,0);
 const rt=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,format:T.RGBAFormat,samples:4}),ac=new T.WebGLRenderTarget(w,h,{type:T.FloatType,format:T.RGBAFormat,depthBuffer:false});
 const add=quad('uniform sampler2D t;uniform float k;varying vec2 v;void main(){vec4 c=min(texture2D(t,v),vec4(12.));gl_FragColor=c*k;}',{t:{value:rt.texture},k:{value:1/N}},true),out=quad('uniform sampler2D t;varying vec2 v;vec3 f(vec3 x){x*=.95;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec4 c=texture2D(t,v);vec3 r=c.a>.002?c.rgb/c.a:vec3(0.);r=f(r*.8);r=mix(12.92*r,1.055*pow(r,vec3(1./2.4))-.055,step(.0031308,r));gl_FragColor=vec4(r*c.a,c.a);}',{t:{value:ac.texture}},false);
 Rr.toneMapping=T.NoToneMapping;Rr.autoClear=false;Rr.setClearColor(0,0);Rr.setRenderTarget(ac);Rr.clear();lights(N).forEach(([d,p],i)=>{const[a,b]=ham(i,N);cam.setViewOffset(w,h,a-.5,b-.5,w,h);l.position.set(0,cy,0).addScaledVector(d,r*3);l.intensity=p*.42;Rr.setRenderTarget(rt);Rr.clear();Rr.render(S,cam);Rr.setRenderTarget(ac);Rr.render(add,OC)});
 Rr.setRenderTarget(null);Rr.setSize(w,h);Rr.clear();Rr.render(out,OC);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(Rr.domElement,0,0);rt.dispose();ac.dispose();l.shadow.map?.dispose();return c}
let shine;const upright=o=>{setup();shine??=new T.PMREMGenerator(Rr).fromScene(envScene(1),.03).texture;o.traverse(q=>{if(q.material?.clearcoat===1){q.material.envMap=shine;q.material.envMapIntensity=.75}});const g=new T.Group();o.rotation.x=PI/2;g.add(o);return g};
const jeanIn=c=>pants({cloth:den(c,.12),thigh:.088,knee:.076,hemW:.086,seam:c==='#1f2c47'?'#a98a58':new T.Color(c).multiplyScalar(.6).getStyle(),back:1,sd:4});
export const GOODS=[['scarf-tartan',()=>scarf('tartan')],['scarf-mono',()=>scarf('mono')],['scarf-brown',()=>scarf('brown')],['scarf-aqua',()=>scarf('aqua')],['scarf-pink',()=>scarf('pink')],
 ['jacket-sand',W.blouson],['jacket-black',W.bomber],['puffer-red',W.puffer],['jean-blue',W.jean],['jean-blue-back',W.jean,PI],
 ['jean-black',W.black],['jean-wide',W.wide],['jean-wide-back',W.wide,PI],['case-red',()=>upright(cardCase())],['fold-red',()=>upright(fold())],
 ['flap-red',()=>upright(flapWallet())],['flap-black',()=>upright(flapWallet('#101012'))],['holdall-black',()=>holdall('#0f0f11',{strap:false}),0,.10],['holdall-brown',()=>holdall('#3a160d',{strap:false}),0,.10],['loafer-taupe',()=>slimPair(),0,.75],
 ['jean-indigo',()=>jeanIn('#1f2c47')],['jean-pale',()=>jeanIn('#8ba3ba')],['jean-grey',()=>jeanIn('#6d6e71')],['jean-ecru',()=>jeanIn('#d6cdb8')]];
const CW=720,CH=900;
const goods=s=>{const k=s<1?.4:1,cols=5;OUT=document.createElement('canvas');OUT.width=cols*CW*k;OUT.height=Math.ceil(GOODS.length/cols)*CH*k;const g=OUT.getContext('2d');GOODS.forEach(([n,f,ry=0,el=.03],i)=>{const o=f(),x=new T.Group(),q=new T.Group();q.add(o);q.rotation.y=ry;x.add(q);const b=new T.Box3().setFromObject(x);q.position.x-=(b.min.x+b.max.x)/2;const h=b.max.y-b.min.y+(el>.3?(b.max.z-b.min.z)*Math.sin(el):0),w=b.max.x-b.min.x,hh=Math.max(h/.86,w/.86*CH/CW);g.drawImage(snap(x,CW*k,CH*k,s<1?20:72,(b.min.y+b.max.y)/2,hh,el),(i%cols)*CW*k,Math.floor(i/cols)*CH*k)})};
boot({
 'ref-blush-sale-3':{wall:sage,leaves:false,sun:[-.5,1.7,.9],sunPower:330,fill:.72,exposure:.76,cam:[0,5.6,6.3],look:[0,.12,.30],fov:26,fStop:9,build:even(S=>{at(S,slimPair({},.52),0,0,.12,0,.86)})},
 'ref-blush-sale-4':{wall:'#2a5bd0',backdrop:false,leaves:false,sun:[-.62,2,.5],sunPower:380,fill:.34,exposure:.74,cam:[0,16.6,3.4],look:[0,0,.02],fov:22.4,fStop:12,build:even(S=>{const f=mat({color:'#4476f2',roughness:.95});S.add(mesh(new T.PlaneGeometry(40,40),f,[0,0,0],[-PI/2,0,0]));const put=(o,x,z,r,k,t)=>{const g=new T.Group();g.add(o);o.rotation.x=t;at(S,g,x,.09,z,r,k)};put(cardCase(),-.06,-1.98,0,1.16,.03);put(fold(),.0,-.06,-.010,1.18,.05);put(flapWallet(),-.02,1.92,.012,1.17,.03);
   // one large soft light, placed where the front flap mirrors it into the camera
   const l=new T.RectAreaLight('#ffffff',10,4.6,2.5);l.position.set(-.1,15,.30);l.lookAt(-.05,.4,1.7);S.add(l)})},
 // a wrapped present on cream
 'ref-blush-sale-5':{wall:'#efe8da',leaves:false,sun:[-.9,1.6,1.1],sunPower:360,fill:.75,exposure:.78,cam:[-1.2,3.6,9.6],look:[0,.52,0],fov:20,fStop:9,build:even(S=>{const G=new T.Group(),p=mat({color:'#f6f3ec',roughness:.7,normalMap:grain(.2,3)}),r=mat({color:'#b00513',roughness:.42,sheen:.5,side:T.DoubleSide});
   G.add(rbox(2.2,1.02,1.7,.02,p,[0,.51,0]),rbox(2.27,.34,1.77,.02,p,[0,1.06,0]));const t=1.236;
   G.add(rbox(.24,.018,1.79,.006,r,[.32,t,0]),rbox(.24,.36,.018,.006,r,[.32,1.06,.892]),rbox(.24,.90,.018,.006,r,[.32,.44,.858]),rbox(2.29,.018,.24,.006,r,[0,t+.004,.1]),rbox(.018,.36,.24,.006,r,[-1.142,1.06,.1]),rbox(.018,.90,.24,.006,r,[-1.108,.44,.1]));
   for(const[s,z]of[[-1,.06],[1,-.06]])G.add(band([[.32,t+.03,.1],[.32+s*.30,t+.24,.1+z],[.32+s*.66,t+.33,.1+z*2],[.32+s*.80,t+.20,.1+z*2],[.32+s*.56,t+.06,.1+z*1.5],[.32,t+.05,.1]],.24,.012,r,V(0,0,1)));
   for(const[s,z]of[[-1,.75],[1,.68]])G.add(band([[.32,t+.05,.1],[.32+s*.22,t+.05,.35],[.32+s*.40,t+.03,z]],.22,.012,r));
   G.add(rbox(.22,.17,.26,.07,r,[.32,t+.085,.1]));at(S,G,0,0,0,.42,.56)})},
 'ref-blush-sale-wide':{wall:'#c3ddcf',leaves:false,sun:[-.9,1.7,1.2],sunPower:420,fill:.62,exposure:.76,cam:[-.5,2.1,9.2],look:[.16,1.0,.2],fov:19,fStop:9,build:even(S=>{at(S,holdall(),-.05,0,0,-.10,1)})},
});
const st0=window.start,fi0=window.finish;
const looks={'ref-blush-sale-1':[['bomber','faded'],'#5a2c14',.24],'ref-blush-sale-2':[['puffer','jean'],'#0d0d0f',-.30]};
const wear=(n,s)=>{const k=s<1?.5:1,w=1200*k,h=1800*k,[l,b,ry]=looks[n];OUT=document.createElement('canvas');OUT.width=w;OUT.height=h;const g=OUT.getContext('2d'),q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#efeff0');q.addColorStop(.72,'#ebebec');q.addColorStop(.86,'#e4e4e5');q.addColorStop(1,'#e9e9ea');g.fillStyle=q;g.fillRect(0,0,w,h);
 for(const[x,y,rx,r2,a]of[[.52,.948,.30,.020,.10],[.415,.950,.085,.009,.34],[.585,.950,.085,.009,.34]]){g.save();g.filter=`blur(${22*k}px)`;g.fillStyle=`rgba(30,30,34,${a})`;g.beginPath();g.ellipse(x*w,y*h,rx*w,r2*h,0,0,7);g.fill();g.restore()}
 g.drawImage(snap(outfit(l,b,ry),w,h,s<1?24:110,.765,1.68,.02),0,0)};
window.names.push('ref-blush-sale',...Object.keys(looks));
window.start=async(n,s)=>{const L=looks[n];if(n!=='ref-blush-sale'&&!L)return st0(n,s);await document.fonts.ready;if(s<.2){OUT=null;window.p={samples:9999};OUT=document.createElement('canvas');OUT.width=OUT.height=8;return}L?wear(n,s):goods(s);window.p={samples:9999}};window.finish=()=>OUT?{png:OUT.toDataURL('image/png'),black:0}:fi0();
