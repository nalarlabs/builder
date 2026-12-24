// Leather goods for the "ochresaddle" layout study: bucket bag, hobo, zip bag with chain, pouch, flap bag, tote, slide sandal, belt, card holder.
import { T, RoundedBoxGeometry, mat, mesh, canvas, normalFrom, noise, text, R, rr } from '../kit.js';
const V=(...a)=>new T.Vector3(...a),TAU=Math.PI*2,ss=T.MathUtils.smoothstep,lerp=T.MathUtils.lerp;
export const SLAB='"American Typewriter","Rockwell","Courier New",serif';
const rep=(t,x,y=x)=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y);return t};
const sm=(x)=>Math.sin(x*1.7+.6)+.6*Math.sin(x*3.9+2.1)+.35*Math.sin(x*7.3+.4);
const fb=(x,y)=>(sm(x+.7*Math.sin(y*1.3))*sm(y*.9+.6*Math.sin(x*1.1)+3))/3.4;
/* ---- leathers ---- */
let GN,SN,MO;const grain=()=>GN||(GN=normalFrom(1024,1024,(g,w,h)=>{noise(g,w,h,[[500,10,40,.10]]);for(let i=0;i<15000;i++){const x=R()*w,y=R()*h,r=rr(3,7);g.fillStyle=`rgba(255,255,255,${rr(.05,.22)})`;g.beginPath();g.ellipse(x,y,r,r*rr(.6,1),R()*3,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.20)';g.lineWidth=1.2;g.stroke()}},1.0));
const nap=()=>SN||(SN=normalFrom(1024,1024,(g,w,h)=>noise(g,w,h,[[26000,.8,2.4,.4],[260,30,110,.10]]),.8));
const mottle=()=>MO||(MO=canvas(1024,1024,(g,w,h)=>{g.fillStyle='#ececec';g.fillRect(0,0,w,h);for(let i=0;i<420;i++){const x=R()*w,y=R()*h,r=rr(30,150),k=R()<.5?'90,60,30':'255,255,255',q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${k},.13)`);q.addColorStop(1,`rgba(${k},0)`);for(const dx of[-w,0,w])for(const dy of[-h,0,h]){g.save();g.translate(dx,dy);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}}for(let i=0;i<30000;i++){g.fillStyle=`rgba(${R()<.5?'60,40,20':'255,255,255'},${R()*.14})`;g.fillRect(R()*w,R()*h,rr(1,3),rr(1,5))}}));
export const leather=(c,o={})=>mat({color:c,roughness:.47,normalMap:rep(grain(),1.1),normalScale:new T.Vector2(.55,.55),clearcoat:.12,clearcoatRoughness:.45,side:T.DoubleSide,...o});
export const suede=(c,o={})=>mat({color:c,map:rep(mottle(),.5),normalMap:rep(nap(),.9),roughness:.96,sheen:.55,sheenRoughness:.5,sheenColor:new T.Color(c).lerp(new T.Color('#fff'),.35),side:T.DoubleSide,...o});
export const brass=(c='#c9a050',r=.2)=>mat({color:c,metalness:1,roughness:r});
/* ---- a sheet with thickness. f(u,v)->[x,y,z]; closed joins u=1 to u=0; lids closes nothing at v=0 when skip0 ---- */
export function shell(f,nu,nv,t,{closed=false,skip0=false,su=1,sv=1}={},m){const P=[],o=[],uv=[],idx=[],n=nu+1;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=V(...f(i/nu,j/nv));P.push(p)}
 const N=P.map((p,k)=>{const i=k%n,j=Math.floor(k/n),a=closed?P[j*n+(i+1)%nu]:P[j*n+Math.min(nu,i+1)],b=closed?P[j*n+(i-1+nu)%nu]:P[j*n+Math.max(0,i-1)],c=P[Math.min(nv,j+1)*n+i],d=P[Math.max(0,j-1)*n+i];const q=a.clone().sub(b).cross(c.clone().sub(d));return q.lengthSq()<1e-16?null:q.normalize()});
 for(let k=0;k<N.length;k++)if(!N[k])N[k]=N[k+n]||N[k-n]||V(0,-1,0);
 const add=(s)=>{const b=o.length/3;for(let k=0;k<P.length;k++){const p=P[k].clone().addScaledVector(N[k],s*t/2);o.push(p.x,p.y,p.z);uv.push((k%n)/nu*su,Math.floor(k/n)/nv*sv)}return b};const A=add(1),B=add(-1);
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*n+i;idx.push(A+a,A+a+1,A+a+n,A+a+1,A+a+n+1,A+a+n,B+a,B+a+n,B+a+1,B+a+1,B+a+n,B+a+n+1)}
 // rounded edges
 const edge=(L,out)=>{const S=6,b=o.length/3;for(const[k,k2]of L){const e=P[k].clone().sub(P[k2]).normalize();for(let s=0;s<=S;s++){const a=(s/S-.5)*Math.PI,p=P[k].clone().addScaledVector(N[k],Math.sin(a)*t/2).addScaledVector(e,Math.cos(a)*t/2);o.push(p.x,p.y,p.z);uv.push((k%n)/nu*su,.5)}}for(let i=0;i<L.length-1;i++)for(let s=0;s<S;s++){const a=b+i*(S+1)+s,c=a+S+1;out?idx.push(a,c,a+1,a+1,c,c+1):idx.push(a,a+1,c,a+1,c+1,c)}};
 const row=[...Array(n).keys()];edge(row.map(i=>[nv*n+i,(nv-1)*n+i]),true);if(!skip0)edge(row.map(i=>[i,n+i]),false);if(!closed){const col=[...Array(nv+1).keys()];edge(col.map(j=>[j*n,j*n+1]),true);edge(col.map(j=>[j*n+nu,j*n+nu-1]),false)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return mesh(g,m)}
/* flat strap along points; side = direction of its width */
export function strap(pts,w,t,m,{side=V(0,0,1),seg=160,taper=()=>1}={}){const c=new T.CatmullRomCurve3(pts.map(p=>V(...p))),L=c.getLength();return shell((u,v)=>{const p=c.getPointAt(v);const s=typeof side==='function'?side(v):side;return p.addScaledVector(s,(u-.5)*w*taper(v)).toArray()},8,seg,t,{su:w,sv:L},m)}
export const tube=(pts,r,m,seg=120,closed=false)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p)),closed),seg,r,14,closed),m);
export function stitch(pts,m,{gap=.05,len=.034,r=.0062}={}){const G=new T.Group(),c=new T.CatmullRomCurve3(pts.map(p=>V(...p))),n=Math.max(2,Math.floor(c.getLength()/gap)),g=new T.SphereGeometry(1,8,6);for(let i=0;i<n;i++){const t=(i+.5)/n,p=c.getPointAt(t),x=mesh(g,m);x.position.copy(p);x.scale.set(r,r,len/2);x.lookAt(p.clone().add(c.getTangentAt(t)));G.add(x)}return G}
export function chain(pts,m,{r=.05,t=.013,gap=.078}={}){const G=new T.Group(),c=new T.CatmullRomCurve3(pts.map(p=>V(...p))),k=Math.round(c.getLength()/gap),g=new T.TorusGeometry(r,t,10,28);for(let i=0;i<=k;i++){const p=c.getPointAt(i/k),d=c.getTangentAt(i/k),o=mesh(g,m);o.position.copy(p);o.quaternion.setFromUnitVectors(V(1,0,0),d);o.rotateX(i%2?1.25:.1);o.scale.set(1.25,.85,1);G.add(o)}return G}
const ring=(r,t,m,p,rot=[0,0,0])=>mesh(new T.TorusGeometry(r,t,14,48),m,p,rot);
const pw=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e);
/* bag body: prof = [half width, half depth, height] from the middle of the base up to the rim. e: squareness. rim(q)= extra height at q=-1..1 across. wob = softness */
export function body(prof,m,{e=.62,rim=()=>0,wob=.02,t=.035,rimFrom=.55,seed=0,push=null}={}){const c=new T.CatmullRomCurve3(prof.map(p=>V(...p)),false,'centripetal'),W=Math.max(...prof.map(p=>p[0])),L=c.getLength();
 const at=(u,v)=>{const p=c.getPointAt(v),a=u*TAU,C=Math.cos(a),S=Math.sin(a),q=pw(C,e),x=p.x*q,k=ss(v,rimFrom,1);let z=p.y*pw(S,e),y=p.z+rim(q,S)*k;const w=wob*ss(p.z,.02,.4)*fb(x*2.6+seed,y*2.4+(S>0?0:5)+seed);z+=w*Math.sign(S)*Math.abs(S);if(push)[z,y]=push(x,y,z,S,v);return[x,y,z]};
 const M=shell((u,v)=>at(-u,v),260,150,t,{closed:true,skip0:true,su:W*4.6,sv:L},m);M.userData.at=at;return M}
const alongRim=(b,v,off=.02,n=90,a0=0,a1=1)=>{const L=[];for(let i=0;i<=n;i++){const u=lerp(a0,a1,i/n),p=b.userData.at(u,v),a=u*TAU;L.push([p[0]+Math.cos(a)*off*.4,p[1],p[2]+Math.sign(Math.sin(a)||1)*Math.pow(Math.abs(Math.sin(a)),.3)*off])}return L};
/* debossed name, laid on the front of a body */
export function stamp(b,y,{w=.5,ink='rgba(40,20,5,.75)',x0=0,v=.6,off=.026}={}){const h=w*.24,g=new T.PlaneGeometry(w,h,30,6),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)+x0,yy=p.getY(i)+y;let best=.5,bu=.25;for(let it=0;it<4;it++){let bd=9,bx=9;for(let k=0;k<=400;k++){const q=b.userData.at(bu,k/400);if(Math.abs(q[1]-yy)<bd){bd=Math.abs(q[1]-yy);best=k/400}}for(let k=20;k<=480;k++){const q=b.userData.at(k/1000,best);if(Math.abs(q[0]-x)<bx){bx=Math.abs(q[0]-x);bu=k/1000}}}p.setXYZ(i,x,yy,b.userData.at(bu,best)[2]+off)}g.computeVertexNormals();
 return mesh(g,mat({transparent:true,roughness:.7,map:canvas(1024,246,(c,W,H)=>text(c,'NALAR',W/2+12,H*.72,`400 170px ${SLAB}`,ink,'24px','center'))}))}
/* ---- 1 bucket bag with a drawstring and a round handle ---- */
export function bucket({color='#b4651c',trim=null,soft=true,metal='#cfae6a',stampInk}={}){const G=new T.Group(),m=soft?suede(color):leather(color),tr=trim?leather(trim):m,au=brass(metal);
 const b=body([[0,0,0],[.5,.3,0],[.79,.46,.02],[.84,.5,.12],[.84,.5,.5],[.82,.47,1.0],[.80,.40,1.42],[.83,.36,1.62]],m,{e:.66,wob:.075,rim:(q,S)=>-.09*(1-q*q)+.03*Math.sin(q*7+(S>0?0:2)),push:(x,y,z,S,v)=>[z*(1-.16*Math.exp(-Math.pow((y-1.33)/.12,2))*(1-Math.pow(x/.85,4)))+.02*Math.sin(x*15)*ss(y,1.0,1.35)*Math.sign(S),y]});G.add(b);
 G.add(shell((u,v)=>{const p=b.userData.at(-u,.0+v*.225+.12);const a=-u*TAU;return[p[0]*1.012,p[1],p[2]*1.02]},200,26,.02,{closed:true,su:7,sv:.4},trim?tr:m));
 // drawstring through eyelets, tied in the middle
 const y=1.33,zf=x=>{let q=.5;for(let k=8;k<=42;k++){const p=b.userData.at(k/100,.86);if(Math.abs(p[0]-x)<.03)q=p[2]}return q};const E=[-.52,-.2,.2,.52];for(const x of E){const z=zf(x)+.022;G.add(ring(.052,.014,au,[x,y,z],[-.08,0,0]))}
 const cm=leather(trim||color,{roughness:.6}),z=x=>zf(x)+.05;const s=(p)=>G.add(strap(p,.075,.022,cm,{side:V(0,1,0),seg:60}));s([[-.52,y,z(-.52)-.03],[-.42,y+.005,z(-.4)+.02],[-.3,y,z(-.3)+.02],[-.2,y,z(-.2)-.02]]);s([[.2,y,z(.2)-.02],[.3,y,z(.3)+.02],[.42,y+.005,z(.4)+.02],[.52,y,z(.52)-.03]]);s([[-.2,y,z(-.2)-.02],[-.08,y-.01,z(0)+.06],[.08,y-.01,z(0)+.06],[.2,y,z(.2)-.02]]);
 const knot=mesh(new RoundedBoxGeometry(.13,.15,.09,6,.04),cm,[.0,y-.01,z(0)+.075],[0,0,.18]);G.add(knot);
 for(const[d,l]of[[-1,.74],[1,.5]])G.add(strap([[0,y-.04,z(0)+.09],[d*.03-.03,y-.2,z(0)+.11],[d*.1-.05,y-.2-l*.4,.56],[d*.16-.06,y-.2-l,.565]],.075,.022,cm,{side:V(1,0,0),seg:70}));
 // handle
 const hp=[];for(let i=0;i<=40;i++){const a=Math.PI*(i/40);hp.push([Math.cos(a)*.80,1.72+Math.pow(Math.sin(a),.92)*1.28,-.02])}G.add(tube(hp,.043,tr,220));for(const x of[-1,1]){G.add(ring(.075,.017,au,[x*.815,1.62,-.02],[0,Math.PI/2,0]));G.add(mesh(new T.CylinderGeometry(.055,.055,.13,32),au,[x*.80,1.735,-.02]));G.add(strap([[x*.838,1.62,-.02],[x*.846,1.5,-.02],[x*.848,1.28,-.02]],.15,.03,tr,{side:V(0,0,1),seg:40}))}
 G.add(stamp(b,.24,{ink:stampInk||'rgba(50,22,4,.6)',off:.03,w:.4,x0:.42}));return G}
/* ---- 2 soft shoulder bag, round base ---- */
export function hobo({color='#a77646',metal='#cfae6a',soft=false}={}){const G=new T.Group(),m=soft?suede(color):leather(color),au=brass(metal);
 const b=body([[0,0,0],[.4,.16,.0],[.64,.26,.06],[.80,.33,.25],[.86,.34,.55],[.80,.29,.95],[.70,.2,1.25],[.62,.12,1.42]],m,{e:.8,wob:.045,rimFrom:.6,rim:(q,S)=>-.34*Math.pow(1-q*q,1.3)+(S>0?0:.03)});G.add(b);
 G.add(stitch(alongRim(b,.965,.022,120,.02,.48),mat({color:new T.Color(color).lerp(new T.Color('#fff'),.25),roughness:.8})));
 const seam=[];for(let k=8;k<=60;k++){const p=b.userData.at(.25,k/64);seam.push([p[0],p[1],p[2]+.018])}for(const d of[-.075,.075])G.add(tube(seam.map(p=>[p[0]+d,p[1],p[2]]),.007,m,160));
 G.add(strap([[-.61,1.33,0],[-.6,1.56,0],[-.5,2.0,0],[-.26,2.42,0],[.03,2.58,0],[.3,2.42,0],[.52,2.0,0],[.61,1.56,0],[.61,1.33,0]],.15,.035,m,{seg:220}));
 for(const p of[[-.53,1.9,0,.38],]){const f=new T.Group();f.add(mesh(new RoundedBoxGeometry(.03,.02,.24,4,.008),au,[0,.07,0]),mesh(new RoundedBoxGeometry(.03,.02,.24,4,.008),au,[0,-.07,0]),mesh(new RoundedBoxGeometry(.03,.16,.02,4,.008),au,[0,0,.11]),mesh(new RoundedBoxGeometry(.03,.16,.02,4,.008),au,[0,0,-.11]));f.position.set(p[0]-.03,p[1],p[2]);f.rotation.z=-p[3]*.8;G.add(f)}
 // short chain and bar at the opening
 const q=b.userData.at(.25,.985);G.add(chain([[0,q[1]-.02,q[2]+.05],[.005,q[1]-.2,q[2]+.1],[0,q[1]-.36,q[2]+.13]],au,{r:.034,t:.009,gap:.052}));const bar=mesh(new T.CapsuleGeometry(.022,.2,8,20),au,[0,q[1]-.4,q[2]+.14],[0,0,Math.PI/2]);G.add(bar);return G}
/* ---- 3 flat zip bag; chain:true hangs a chain over the front, side strap ---- */
export function zipBag({color='#dd9a1c',soft=true,metal='#cfae6a',W=.98,H=1.02,chainOn=true,flare=1,loop=chainOn}={}){const G=new T.Group(),m=soft?suede(color):leather(color),au=brass(metal);
 const b=body([[0,0,0],[W*.7,.1,0],[W*.95,.2,.025],[W*.985,.21,.12],[W,.2,H*.45],[W*1.01*flare,.11,H*.8],[W*1.02*flare,.035,H]],m,{e:.78,wob:.05,rimFrom:.45,rim:(q)=>-.17*Math.pow(1-q*q,1.5)+.025*Math.sin(q*5)});G.add(b);
 const zy=x=>{const q=x/(W*1.02*flare);return H-.17*Math.pow(Math.max(0,1-q*q),1.5)+.025*Math.sin(q*5)+.012};const zp=[];for(let i=0;i<=80;i++){const x=(i/80-.5)*1.92*W*flare;zp.push([x,zy(x),0])}for(let i=0;i<110;i++){const x=(i/109-.5)*1.9*W*flare;G.add(mesh(new RoundedBoxGeometry(.012,.02,.05,2,.004),au,[x,zy(x)+.006,0]))}
 G.add(tube([[W*flare*.78,zy(W*flare*.78)+.02,.02],[W*flare*.7,zy(W*.7)+.03,.06],[W*flare*.58,zy(W*.6)-.02,.1]],.016,au,30));
 G.add(stitch(alongRim(b,.93,.022,140,.02,.48),mat({color:new T.Color(color).lerp(new T.Color('#fff'),.25),roughness:.8}),{gap:.045,len:.03,r:.005}));
 if(loop){for(const x of[-1,1]){G.add(ring(.06,.015,au,[x*W*1.05*flare,H*.93,0],[0,.5,0]));G.add(strap([[x*W*1.07,H*.88,-.02],[x*W*1.17,H*.6,0],[x*W*1.18,H*.25,.03],[x*W*1.1,.035,.05],[x*W*.95,.02,-.12]],.11,.03,m,{side:V(.2*x,0,1).normalize(),seg:90}))}}
 if(chainOn){const p=[];for(let i=0;i<=20;i++){const q=i/20*2-1;p.push([q*W*1.03,H*.92-.52*(1-q*q),.075+.2*Math.pow(1-q*q,.6)])}G.add(chain(p,au,{r:.044,t:.0125,gap:.07}))}
 else G.add(stamp(b,H*.42,{w:.42}));return G}
/* ---- 4 structured flap bag with a top handle ---- */
export function flap({color='#1d1b1a',metal='#cfae6a',soft=false}={}){const G=new T.Group(),m=soft?suede(color):leather(color,{roughness:.4}),au=brass(metal);
 const b=body([[0,0,0],[.6,.16,0],[.86,.27,.02],[.9,.3,.12],[.88,.29,.5],[.82,.24,.9],[.76,.17,1.12]],m,{e:.55,wob:.022});G.add(b);
 const P=new T.CatmullRomCurve3([V(0,.85,-.27),V(0,1.1,-.2),V(0,1.185,-.06),V(0,1.18,.1),V(0,1.08,.235),V(0,.86,.315),V(0,.6,.35),V(0,.42,.362)]);
 G.add(shell((u,v)=>{const p=P.getPointAt(v),q=u*2-1,k=ss(v,.72,1),w=lerp(.80,.9,ss(v,.2,.9))*(1-.0*k),y=p.y+.0+ (v>.72?Math.pow(Math.abs(q),4)*.2*k:0);return[q*w,y,p.z-.05*Math.pow(Math.abs(q),6)]},120,120,.04,{su:1.8,sv:1.5},m));
 const st=[];for(let i=0;i<=60;i++){const q=i/60*2-1;st.push([q*.84,.47+Math.pow(Math.abs(q),4)*.2,.385-.05*Math.pow(Math.abs(q),6)])}G.add(stitch(st,mat({color:new T.Color(color).lerp(new T.Color('#fff'),.22),roughness:.8})));
 G.add(mesh(new RoundedBoxGeometry(.17,.12,.045,6,.02),au,[0,.56,.395]));
 const hp=[];for(let i=0;i<=30;i++){const a=Math.PI*i/30;hp.push([Math.cos(a)*.46,1.2+Math.pow(Math.sin(a),.8)*.52,0])}G.add(tube(hp,.05,m,140));for(const x of[-1,1]){G.add(ring(.062,.016,au,[x*.46,1.2,0],[0,0,0]))}return G}
/* ---- 5 long tote, two tall handles ---- */
export function tote({color='#96683d',soft=false}={}){const G=new T.Group(),m=soft?suede(color):leather(color),li=new T.Color(color).lerp(new T.Color('#fff'),.25);
 const b=body([[0,0,0],[.6,.2,0],[.86,.32,.02],[.9,.34,.1],[.95,.33,.5],[1.03,.27,.92],[1.09,.2,1.2]],m,{e:.62,wob:.035,rim:(q)=>-.1*(1-q*q)});G.add(b);const s=mat({color:li,roughness:.8});G.add(stitch(alongRim(b,.95,.022,140,.02,.48),s));
 for(const z of[1,-1]){const h=[[-.42,.42,.375],[-.42,.8,.35],[-.42,1.12,.29],[-.4,1.7,.16],[-.28,2.2,.08],[0,2.42,.06],[.28,2.2,.08],[.4,1.7,.16],[.42,1.12,.29],[.42,.8,.35],[.42,.42,.375]].map(p=>[p[0],p[1]-(z<0?.0:.05),p[2]*z]);G.add(strap(h,.11,.035,m,{side:V(1,0,0),seg:10}));const c=new T.CatmullRomCurve3(h.map(p=>V(...p)));G.remove(G.children[G.children.length-1]);G.add(strap(h,.12,.035,m,{side:v=>{const t=c.getTangentAt(Math.min(1,v));return V(0,0,1).cross(t).normalize()},seg:220}))}
 G.add(stamp(b,.62,{ink:'rgba(40,20,5,.6)'}));return G}
/* ---- 6 slide sandal with two crossing bands. toe points +x, length about 2.9, width 1.1 ---- */
export function sandal({band='#8f5a24',foot='#1c1c20',sole='#141416',left=false,name=true,softBand=false}={}){const G=new T.Group(),O=[[-1.42,0],[-1.33,.3],[-1.0,.43],[-.4,.41],[.2,.47],[.75,.58],[1.2,.5],[1.45,.2],[1.46,-.12],[1.2,-.42],[.7,-.52],[.1,-.42],[-.5,-.36],[-1.05,-.42],[-1.35,-.28]];
 const c=new T.CatmullRomCurve3(O.map(([x,z])=>V(x,z,0)),true,'centripetal'),shape=k=>{const n=160,p=[];for(let i=0;i<n;i++){const q=c.getPointAt(i/n);const t=c.getTangentAt(i/n);p.push(new T.Vector2(q.x+t.y*-k*-1,q.y-t.x*-k*-1))}return p};
 const inset=k=>{const p=shape(0),q=shape(k);let a=0,b=0;for(const s of p)a+=s.lengthSq();for(const s of q)b+=s.lengthSq();return(b<a)===(k>0)?q:shape(-k)};
 const lay=(k,h,y,m,bv=.03)=>{const g=new T.ExtrudeGeometry(new T.Shape(inset(k+bv)),{depth:h-2*bv,bevelEnabled:true,bevelSize:bv,bevelThickness:bv,bevelSegments:6,curveSegments:4});const x=mesh(g,m,[0,y+h-bv,0],[Math.PI/2,0,0]);G.add(x);return x};
 lay(0,.13,0,mat({color:sole,roughness:.75,normalMap:rep(nap(),1)}));lay(.012,.09,.13,leather(new T.Color(foot).lerp(new T.Color('#000'),.2).getStyle(),{roughness:.5}),.02);
 lay(.05,.05,.205,leather(foot,{roughness:.42,normalScale:new T.Vector2(.3,.3)}),.02);const st=inset(.105).map(p=>[p.x,.262,p.y]);st.push(st[0]);G.add(stitch(st,mat({color:new T.Color(foot).lerp(new T.Color('#c8a878'),.35),roughness:.8}),{gap:.062,len:.042,r:.007}));
 const m=softBand?suede(band):leather(band,{roughness:.42}),e=mat({color:new T.Color(band).lerp(new T.Color('#fff'),.35),roughness:.8});
 const ed=[...Array(200).keys()].map(i=>c.getPointAt(i/200)),half=(x,s)=>{let b=9,z=.4;for(const p of ed)if(p.y*s>0&&Math.abs(p.x-x)<b){b=Math.abs(p.x-x);z=Math.abs(p.y)}return z};
 const bandAt=(x0,x1,h,w)=>{const f=(u,v)=>{const a=v*Math.PI,q=Math.cos(a),W=w*(1-.1*Math.sin(a)),x=lerp(x0,x1,v)+(u-.5)*W*1.12,H=lerp(half(x-.03,1),half(x-.03,-1),v)*.5+lerp(half(x+.03,1),half(x+.03,-1),v)*.5;return[x,.16+Math.pow(Math.sin(a),.62)*(h-.03)-(u-.5)*.15*Math.sin(a),q*(H-.012)]};G.add(shell((u,v)=>f(u,v),40,120,.042,{su:w,sv:1.8},m));for(const u of[.07,.93]){const L=[];for(let i=4;i<=56;i++){const p=f(u,i/60);L.push([p[0],p[1]+.022,p[2]])}G.add(stitch(L,e,{gap:.055,len:.036,r:.006}))}};
 bandAt(.86,.12,.46,.4);bandAt(.12,.86,.53,.4);
 if(name)G.add(mesh(new T.PlaneGeometry(.66,.16),mat({transparent:true,roughness:.5,map:canvas(1024,248,(g,W,H)=>text(g,'NALAR',W/2+10,H*.72,`400 170px ${SLAB}`,'rgba(190,170,140,.55)','26px','center'))}),[-.92,.262,0],[-Math.PI/2,0,0]));
 if(left)G.scale.z=-1;return G}
/* ---- 7 rolled belt standing on its edge, brass buckle ---- */
export function belt({color='#7b4a22',metal='#cfae6a'}={}){const G=new T.Group(),m=leather(color,{roughness:.42}),au=brass(metal),p=[],N=260,turns=3.4;for(let i=0;i<=N;i++){const a=i/N*turns*TAU,r=.22+.082*a/TAU*1.35+.02*Math.sin(a*.7);p.push([Math.cos(a+.9)*r*1.12,.16,Math.sin(a+.9)*r])}const e=p[N],d=V(e[0]-p[N-4][0],0,e[2]-p[N-4][2]).normalize();for(let k=1;k<=6;k++)p.push([e[0]+d.x*k*.13,.16,e[2]+d.z*k*.13+k*k*.006]);G.add(strap(p,.3,.04,m,{side:V(0,1,0),seg:520}));
 const q=p[p.length-1],B=new T.Group();for(const[w,h,x,y]of[[.38,.035,0,.2],[.38,.035,0,-.2],[.035,.4,.18,0],[.035,.4,-.18,0]])B.add(mesh(new RoundedBoxGeometry(w,h,.045,5,.014),au,[x,y,0]));B.add(mesh(new T.CapsuleGeometry(.014,.34,6,16),au,[0,0,.035],[0,0,Math.PI/2]));B.position.set(q[0]+d.x*.1,.215,q[2]+d.z*.1);B.rotation.y=-Math.atan2(d.z,d.x);G.add(B);return G}
/* ---- 8 folded card holder, standing a little open ---- */
export function cards({color='#8d2f1f'}={}){const G=new T.Group(),m=leather(color);for(const[z,r]of[[.03,.13],[-.03,-.13]]){const g=new T.Group();g.add(mesh(new RoundedBoxGeometry(1.0,.74,.035,8,.017),m,[0,.37,0]));for(const h of[.56,.44])if(z>0)g.add(mesh(new RoundedBoxGeometry(.97,h,.022,6,.01),m,[0,h/2+.004,.022+(.56-h)*.13]));g.position.z=z;g.rotation.x=r;G.add(g);if(z>0){const s=mat({color:new T.Color(color).lerp(new T.Color('#fff'),.35),roughness:.8});g.add(stitch([[-.46,.04,.052],[-.46,.42,.052]],s),stitch([[.46,.04,.052],[.46,.42,.052]],s),stitch([[-.46,.03,.052],[.46,.03,.052]],s));g.add(mesh(new T.PlaneGeometry(.34,.082),mat({transparent:true,roughness:.6,map:canvas(1024,246,(c,W,H)=>text(c,'NALAR',W/2+12,H*.72,`400 170px ${SLAB}`,'rgba(255,225,190,.75)','24px','center'))}),[0,.2,.0545]))}}return G}
/* ---- props ---- */
export function hide({color='#a4702f',w=2.2,d=1.6,y=.02,seed=1,t=.035,soft=false}={}){return shell((u,v)=>{const x=(u-.5)*w,z=(.5-v)*d,k=.035*Math.sin(x*3+seed*2)*Math.sin(z*2.2+seed);return[x+.05*Math.sin(v*9+seed),y+.03+Math.abs(k),z+.04*Math.sin(u*8+seed*3)]},90,70,t,{su:w,sv:d},soft?suede(color):leather(color))}
export function spool({thread='#d9b377',wood='#b98a57'}={}){const G=new T.Group(),w=mat({color:wood,roughness:.6}),n=mat({color:thread,roughness:.7});for(const y of[.05,.77])G.add(mesh(new T.CylinderGeometry(.27,.27,.09,64),w,[0,y,0]));const g=new T.CylinderGeometry(.21,.21,.62,64,240,true),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),k=1+.045*Math.sin(y*150);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}g.computeVertexNormals();G.add(mesh(g,n,[0,.41,0]));return G}
export function awl({wood='#8a4f24'}={}){const G=new T.Group(),p=[[0,0],[.08,.01],[.13,.08],[.135,.22],[.1,.4],[.075,.52],[.085,.58],[0,.58]].map(q=>new T.Vector2(...q));G.add(mesh(new T.LatheGeometry(p,48),mat({color:wood,roughness:.35,clearcoat:.4})));G.add(mesh(new T.CylinderGeometry(.004,.022,.62,24),mat({color:'#d6d3cc',metalness:1,roughness:.2}),[0,.88,0]));G.add(mesh(new T.CylinderGeometry(.075,.08,.1,32),brass(),[0,.58,0]));return G}
