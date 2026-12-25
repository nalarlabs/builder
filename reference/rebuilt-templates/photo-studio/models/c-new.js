// Models for slow-deck (furniture), tile-house (building samples) and pastel-plan (styling and party). Everything stands on y=0, front to +z, unless noted.
import { T, RoundedBoxGeometry, mat, mesh, lathe, prof, canvas, normalFrom, noise, text, stoneN, weave, SANS, R, rr } from '../kit.js';
import { V, grid, shade, speck, cloud, sm, MARK } from './home.js';
import { pipe, merge, M4 } from './home-extra.js';
const PI=Math.PI, TAU=PI*2;
const rep=(t,x,y=x)=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y);return t};
export const group=(...a)=>{const G=new T.Group();a.flat().forEach(o=>o&&G.add(o));return G};
export const at=(o,p=[0,0,0],r=[0,0,0],s=1)=>{const g=new T.Group();g.add(o);g.position.set(...p);g.rotation.set(...r);g.scale.setScalar(s);return g};

// ---------- timber ----------
// wood with the grain along u
export function timber(color='#c88a4a',dark='#7d4a1e',{rough=.46,n=240,knots=0,light=.25}={}){const K=[...Array(knots)].map(()=>[rr(.15,.85),rr(.2,.8),rr(10,20)]);const sd=[...Array(n)].map((_,i)=>[i/n+rr(-.004,.004),rr(.05,.34),rr(1,5),R()]),c=rr(.35,.65),f=[...Array(2600)].map(()=>[R(),R(),rr(12,90),rr(1,2.2),rr(.05,.25)]);
 const draw=b=>(g,w,h)=>{g.fillStyle=b?'#909090':color;g.fillRect(0,0,w,h);if(!b)cloud(g,w,h,26,[shade(color,light),shade(color,-.22)],100,420,.32);
  for(const [y,a,l,q] of sd){const e=Math.exp(-(((y-c)/.16)**2)),y0=y*h;g.strokeStyle=b?'#000':(q<.8?dark:shade(color,.4));g.globalAlpha=b?a*.6:a;g.lineWidth=l;g.beginPath();for(let x=0;x<=w;x+=20){let yy=y0+12*Math.sin(x/w*4+1)+6*Math.sin(x/w*11)+e*(y-c)*h*1.2*Math.cos(x/w*5.2+.7);for(const [kx,ky,kr] of K){const dx=(x/w-kx)*w,dy=yy-ky*h;yy+=(dy>=0?1:-1)*kr*2.2*Math.exp(-(dx*dx)/(kr*kr*14)-Math.abs(dy)/(kr*4))}g.lineTo(x,yy)}g.stroke()}
  for(const [x,y,l,t,a] of f){g.globalAlpha=b?.5:a;g.fillStyle=b?'#000':dark;g.fillRect(x*w,y*h,l,t)}
  for(const [kx,ky,kr] of K){const q=g.createRadialGradient(kx*w,ky*h,0,kx*w,ky*h,kr*1.5);q.addColorStop(0,b?'#000':shade(dark,-.35));q.addColorStop(.7,b?'#555':dark);q.addColorStop(1,dark+'00');g.globalAlpha=.85;g.fillStyle=q;g.beginPath();g.ellipse(kx*w,ky*h,kr*2,kr*1.2,0,0,7);g.fill()}g.globalAlpha=1};
 return mat({map:rep(canvas(2048,1024,draw(0)),1),normalMap:rep(normalFrom(2048,1024,draw(1),.5),1),roughness:rough})}
// board-like uv: grain along `axis` (0 x, 1 y, 2 z)
export function grain(g,axis=0,S=3.2,o=R(),ou=o*.37){const p=g.attributes.position,u=g.attributes.uv,a=(axis+1)%3,b=(axis+2)%3;for(let i=0;i<p.count;i++){const q=[p.getX(i),p.getY(i),p.getZ(i)];u.setXY(i,.5+q[axis]/S+ou,o+(q[a]+q[b]*.8)/(S*.5))}return g}
// timber member swept along points: rounded-rectangle section w (sideways) x h (along `up`), rounded ends
export function limb(pts,w,h,m,{up=[0,1,0],n=4,round=.03,N=30,M=32}={}){const c=pts.length==2?new T.LineCurve3(V(...pts[0]),V(...pts[1])):new T.CatmullRomCurve3(pts.map(p=>V(...p)),false,'centripetal'),L=c.getLength(),vs=[],W=v=>typeof w=='function'?w(v):w,H=v=>typeof h=='function'?h(v):h;
 const r=round;vs.push([0,1]);for(let k=0;k<=5;k++){const a=k/5*PI/2;vs.push([r*(1-Math.cos(a))/L,1-Math.sin(a)])}for(let k=1;k<N;k++)vs.push([r/L+(1-2*r/L)*k/N,0]);for(let k=5;k>=0;k--){const a=k/5*PI/2;vs.push([1-r*(1-Math.cos(a))/L,1-Math.sin(a)])}vs.push([1,1]);
 const off=R(),fr=vs.map(([v])=>{const t=c.getTangentAt(v),s=V(...up).cross(t).normalize(),u=t.clone().cross(s);return [c.getPointAt(v),s,u]}),q=(x)=>Math.sign(x)*Math.pow(Math.abs(x),2/n);
 const g=grid(M,vs.length-1,(a,b)=>{const j=Math.round(b*(vs.length-1)),[v,k]=vs[j],[p,s,u]=fr[j],e=j==0||j==vs.length-1,t=a*TAU,hw=e?0:Math.max(.001,W(v)/2-k*r),hh=e?0:Math.max(.001,H(v)/2-k*r);return p.clone().addScaledVector(s,q(Math.cos(t))*hw).addScaledVector(u,q(Math.sin(t))*hh)},(a,b)=>{const v=vs[Math.round(b*(vs.length-1))][0];return [v*L/3.2+off,off+a*.35]},true);
 if(!g.userData.f){g.userData.f=1;const p=g.attributes.position,i=g.index.array,A=V(),B=V(),C=V();const k=(M+1)*8*6;let s=0;for(let t=k;t<k+M*6;t+=3){A.fromBufferAttribute(p,i[t]);B.fromBufferAttribute(p,i[t+1]);C.fromBufferAttribute(p,i[t+2]);const nn=B.clone().sub(A).cross(C.clone().sub(A)),j=8;s+=nn.dot(A.clone().sub(fr[j][0]))}
  if(s<0){for(let t=0;t<i.length;t+=3){const x=i[t+1];i[t+1]=i[t+2];i[t+2]=x}const nr=g.attributes.normal;for(let t=0;t<nr.count;t++)nr.setXYZ(t,-nr.getX(t),-nr.getY(t),-nr.getZ(t))}}
 return mesh(g,m)}
export const brass=()=>mat({color:'#c99a4c',metalness:1,roughness:.28});
// small brass plate with the name, w x h, face +z, back at z=0
export function plate(w=.34,h=.12,o={}){const G=group(mesh(new RoundedBoxGeometry(w,h,.014,3,.006),brass(),[0,0,.007]));const m=mat({color:o.ink??'#3a240c',roughness:.6,transparent:true,alphaMap:canvas(1024,Math.round(1024*h/w),(g,W,H)=>{g.fillStyle='#000';g.fillRect(0,0,W,H);text(g,'Nalar',W/2,H*.7,`600 ${H*.66}px ${MARK}`,'#fff','6px','center')},false)});G.add(mesh(new T.PlaneGeometry(w*.92,h*.92),m,[0,0,.0185]));return G}

// ---------- cushions ----------
export function linen(c,s=3){const t=canvas(1024,1024,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<5200;i++){g.globalAlpha=rr(.03,.17);g.fillStyle=R()<.5?shade(c,.4):shade(c,-.4);const L=rr(20,140),q=rr(1,3);if(R()<.5)g.fillRect(R()*w,R()*h,L,q);else g.fillRect(R()*w,R()*h,q,L)}g.globalAlpha=1});const n=weave(1024,110,1.3);rep(n,s);return mat({map:rep(t,s*.6),normalMap:n,roughness:.95,sheen:.35,sheenRoughness:.6,sheenColor:new T.Color(c)})}
function smooth(g){g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,M=new Map,k=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(x=>Math.round(x*2e4)).join();for(let i=0;i<p.count;i++){const q=k(i),a=M.get(q)||[0,0,0];a[0]+=n.getX(i);a[1]+=n.getY(i);a[2]+=n.getZ(i);M.set(q,a)}for(let i=0;i<p.count;i++){const a=M.get(k(i)),l=Math.hypot(...a)||1;n.setXYZ(i,a[0]/l,a[1]/l,a[2]/l)}return g}
// soft cushion w (x) x h (y, thickness) x d (z), centred on the origin. top/bottom = how much it bulges. label:[x,y on the front face,width,height]
export function cushion(w,h,d,m,{r=.09,top=.07,bottom=.02,seed=1,pipeM=m,label,labelC='#f4ecdc',ink='#2e4a62',pinch=.05}={}){
 const D=(p,e=0)=>{const i=V(T.MathUtils.clamp(p.x,-w/2+r,w/2-r),T.MathUtils.clamp(p.y,-h/2+r,h/2-r),T.MathUtils.clamp(p.z,-d/2+r,d/2-r)),n=p.clone().sub(i);if(n.length()>1e-6)n.normalize();const q=i.addScaledVector(n,r+e),x=q.x/(w/2),z=q.z/(d/2),y=q.y/(h/2),dome=Math.max(0,1-x*x)**.6*Math.max(0,1-z*z)**.6;
  q.y+=y>0?y*top*dome:y*bottom*dome;q.x-=x*pinch*(z**4)*.35+x*.02*z*z;q.z-=z*pinch*(x**4)*.35;const k=.007*Math.min(w,d);q.y+=k*(Math.sin(5.1*q.x+seed)*Math.sin(4.3*q.z+seed*2)+.6*Math.sin(9*q.x-6*q.z+seed*3))*(y>0?1:.2);return q};
 const g=new T.BoxGeometry(w,h,d,56,14,56),p=g.attributes.position,u=g.attributes.uv,nn=g.attributes.normal;for(let i=0;i<p.count;i++){const a=V().fromBufferAttribute(p,i),N=V().fromBufferAttribute(nn,i);if(Math.abs(N.y)>.5)u.setXY(i,a.x/1.5,a.z/1.5);else if(Math.abs(N.x)>.5)u.setXY(i,a.z/1.5,a.y/1.5);else u.setXY(i,a.x/1.5,a.y/1.5);const q=D(a);p.setXYZ(i,q.x,q.y,q.z)}smooth(g);
 const G=group(mesh(g,m));for(const s of [1,-1]){const c=[],rc=r*1.15,y=s*(h/2-r*.3);const pt=(x,z)=>D(V(x,s*h/2-s*r*.29,z).clone()),Q=[[1,1],[-1,1],[-1,-1],[1,-1]];
   const P=[];for(let k=0;k<4;k++){const [a,b]=Q[k],[a2,b2]=Q[(k+1)%4],cx=a*(w/2-rc),cz=b*(d/2-rc);const a0=Math.atan2(b,a)-PI/4;for(let j=0;j<=4;j++){const t=a0+j/4*PI/2;P.push([cx+Math.cos(t)*rc,cz+Math.sin(t)*rc])}const ex=a2*(w/2-rc),ez=b2*(d/2-rc),t=a0+PI/2,ox=Math.cos(t)*rc,oz=Math.sin(t)*rc;for(let j=1;j<10;j++)P.push([cx+(ex-cx)*j/10+ox,cz+(ez-cz)*j/10+oz])}
   const C=new T.CatmullRomCurve3(P.map(([x,z])=>{const q=D(V(x,s*h/2,z));const o=V(x,0,z);q.addScaledVector(V(Math.sign(x)*(Math.abs(x)>w/2-rc?1:0),0,Math.sign(z)*(Math.abs(z)>d/2-rc?1:0)).normalize(),-.012);q.y-=s*.012;return q}),true,'centripetal');G.add(mesh(new T.TubeGeometry(C,260,.0115,8,true),pipeM))}
 if(label){const [lx,ly,lw,lh]=label,t=canvas(1024,Math.round(1024*lh/lw),(c,W,H)=>{c.fillStyle=labelC;c.fillRect(0,0,W,H);for(let i=0;i<1500;i++){c.globalAlpha=.08;c.fillStyle=R()<.5?'#000':'#fff';c.fillRect(R()*W,R()*H,40,2)}c.globalAlpha=1;text(c,'Nalar',W/2,H*.7,`600 ${H*.62}px ${MARK}`,ink,'4px','center')});
  const gg=grid(20,10,(a,b)=>{const q=D(V(lx+(a-.5)*lw,ly+(b-.5)*lh,d/2),.006);return q},(a,b)=>[a,b]);G.add(mesh(gg,mat({map:t,roughness:.85,side:T.DoubleSide})))}
 return G}

// ---------- furniture ----------
// Lounge chair: 1.76 wide, 1.8 tall, 1.95 deep.
export function lounge({wood=timber(),seat='#2e4a62',back=seat,label=true}={}){const G=new T.Group(),X=.81,L=(a,b,w,h,o)=>G.add(limb([a,b],w,h,wood,o));
 for(const s of [1,-1]){const x=s*X,Z=[0,0,1];L([x,0,.8],[x,1.0,.62],v=>.052+.03*v,v=>.062+.045*v,{up:Z});L([x,0,-1.0],[x,.94,-.62],v=>.052+.03*v,v=>.06+.05*v,{up:Z});
  G.add(limb([[x,1.045,.9],[x,1.05,.4],[x,1.0,-.3],[x-s*.02,.955,-.86]],v=>.2-.09*sm(v,.35,1)-.03*sm(1-v,.8,1),.052,wood,{n:3.2,round:.026,N:40}));
  L([x-s*.02,.5,.66],[x-s*.02,.34,-.8],.045,.1);L([s*.69,.36,-.56],[s*.69,1.78,-1.07],.05,.075,{up:Z})}
 L([-X,.47,.655],[X,.47,.655],.05,.105);L([-X,.36,-.74],[X,.36,-.74],.05,.1);
 for(let i=0;i<5;i++){const z=.45-i*.26;L([-.78,.455+(z-.4)*.1,z],[.78,.455+(z-.4)*.1,z],.09,.022)}
 for(const y of [.72,1.0,1.28]){const z=-.56-(y-.36)*.359;L([-.7,y,z],[.7,y,z],.022,.09)}
 G.add(limb([[-.76,1.7,-1.045],[-.35,1.735,-1.1],[.35,1.735,-1.1],[.76,1.7,-1.045]],.034,.17,wood,{n:3.4,round:.016}));
 const sc=cushion(1.44,.27,1.36,linen(seat),{seed:2,top:.075,label:label?[-.36,.0,.3,.115]:null});sc.position.set(0,.625,.05);sc.rotation.x=-.105;G.add(sc);
 const bc=cushion(1.42,.25,1.06,linen(back),{seed:5,top:.09,bottom:.03,r:.1});bc.position.set(0,1.27,-.655);bc.rotation.set(PI/2-.345,0,0);G.add(bc);return G}
// Round side table: 1.6 across, 1.05 tall.
export function sideTable({wood=timber(),r=.8,h=1.05,name=true}={}){const G=new T.Group(),t=lathe(prof([[0,h-.075],[r-.09,h-.075,.02],[r,h-.035,.03],[r,h,.018],[0,h]],8),180),p=t.attributes.position,u=t.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/3.2+.5,p.getZ(i)/1.75+.5);G.add(mesh(t,wood));
 const ar=r*.7,ap=new T.CylinderGeometry(ar,ar,.15,160,1,true),q=ap.attributes.uv;for(let i=0;i<q.count;i++)q.setXY(i,q.getX(i)*1.4,q.getY(i)*.08+.3);G.add(mesh(ap,wood,[0,h-.145,0]));
 for(const a of [PI/6,PI*5/6,-PI/2])G.add(limb([[Math.sin(a+PI/2)*r*.62,h-.08,Math.cos(a+PI/2)*r*.62],[Math.sin(a+PI/2)*r*.92,0,Math.cos(a+PI/2)*r*.92]],v=>.105-.05*v,v=>.105-.05*v,wood,{up:[0,1,.001],n:2.2}));
 if(name){const b=plate(.34,.105);b.position.set(0,h-.145,ar-.004);G.add(b)}return G}
// Bench with a woven cord seat: L long, .78 deep, .88 tall.
export function bench({wood=timber(),L=2.5,D=.78,h=.88,cord='#e6d6b4'}={}){const G=new T.Group(),y=h-.06,X=L/2,Z=D/2;
 for(const a of [1,-1])for(const b of [1,-1])G.add(limb([[a*(X-.05),h-.0,b*(Z-.03)],[a*(X+.03),0,b*(Z+.05)]],v=>.1-.045*v,v=>.1-.045*v,wood,{up:[0,0,1],n:2.6,round:.02}));
 for(const b of [1,-1]){G.add(limb([[-X,y,b*(Z-.03)],[X,y,b*(Z-.03)]],.06,.07,wood,{n:2.4}));G.add(limb([[-X+.02,y-.33,b*(Z-.0)],[X-.02,y-.33,b*(Z-.0)]],.035,.05,wood,{n:2.4}))}
 for(const a of [1,-1])G.add(limb([[a*(X-.05),y,-Z],[a*(X-.05),y,Z]],.06,.09,wood,{n:3}));
 const cm=mat({color:'#fff',map:canvas(256,256,(g,w,hh)=>{g.fillStyle=cord;g.fillRect(0,0,w,hh);for(let i=0;i<700;i++){g.globalAlpha=rr(.05,.3);g.fillStyle=R()<.5?shade(cord,-.35):shade(cord,.5);g.fillRect(R()*w,R()*hh,rr(4,24),2)}g.globalAlpha=1}),roughness:.85}),rc=.0145,x0=-X+.12,x1=X-.12,nc=Math.floor((x1-x0)/(rc*2.02)),gr=7,A=.012,top=y+.05,bands=8,bw=(D-.14)/bands;
 // cords across: over the front rail, waving over and under the long bands
 for(let i=0;i<nc;i++){const x=x0+(i+.5)*(x1-x0)/nc,ph=Math.floor(i/gr)%2?1:-1,pts=[];const e=Z+.012;for(const [yy,zz] of [[y-.05,e-.035],[y-.02,e],[y+.02,e-.002]])pts.push([x,yy,zz]);for(let k=0;k<=bands*3;k++){const z=Z-.05-(D-.1)*k/(bands*3);pts.push([x,top+ph*A*Math.sin(k/3*PI)*.95,z])}for(const [yy,zz] of [[y+.02,-e+.002],[y-.02,-e],[y-.05,-e+.035]])pts.push([x,yy,zz]);G.add(mesh(pipe(pts,()=>rc,64,7),cm))}
 for(let b=0;b<bands;b++)for(let k=0;k<4;k++){const z=Z-.05-(D-.1)*(b+.5)/bands+(k-1.5)*rc*1.95,ph=b%2?1:-1,pts=[],n=nc/gr;for(let s=0;s<=n*4;s++){const f=s/(n*4),i=f*nc;pts.push([x0+f*(x1-x0),top+ph*A*Math.sin(i/gr*PI),z])}G.add(mesh(pipe(pts,()=>rc,260,7),cm))}
 return G}
// Rattan lampshade: 1.9 across, 1.3 tall, open mouth at y=0, cord going up to y=H.
export function rattan({H=5,name=true,glow=2,cane='#c8954f',dark='#8f5f2a'}={}){const G=new T.Group(),pr=new T.SplineCurve([[.9,0],[.96,.2],[.93,.45],[.8,.74],[.56,1.02],[.3,1.2],[.13,1.27]].map(a=>new T.Vector2(...a))),cm=[0,.1,-.1].map(k=>mat({map:canvas(512,64,(g,w,h)=>{const c=shade(cane,k);g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.globalAlpha=rr(.05,.35);g.fillStyle=R()<.6?dark:shade(c,.4);g.fillRect(R()*w,R()*h,rr(20,160),rr(1,3))}g.globalAlpha=1}),roughness:.5}));
 const NR=44,n=30;for(let i=0;i<NR;i++){const a=(i+.5)/NR*TAU,pts=[];for(let k=0;k<=14;k++){const q=pr.getPointAt(k/14);pts.push([Math.sin(a)*q.x,q.y,Math.cos(a)*q.x])}G.add(mesh(pipe(pts,()=>.0125,36,7),cm[i%3]))}
 for(let j=1;j<n;j++){const q=pr.getPointAt(j/n*.97),am=Math.min(.02,q.x*.03),ph=j%2?1:-1,pts=[];for(let k=0;k<NR*4;k++){const a=k/(NR*4)*TAU,r=q.x+ph*am*Math.cos(a*NR/2);pts.push(V(Math.sin(a)*r,q.y,Math.cos(a)*r))}G.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),NR*6,.0145,6,true),cm[j%3]))}
 // bound rim: core ring wrapped with a flat strip
 G.add(mesh(new T.TorusGeometry(.9,.034,16,220),cm[2],[0,0,0],[PI/2,0,0]));const wr=[];for(let k=0;k<=220*10;k++){const a=k/2200*TAU,b=k/10*TAU,r=.9+Math.cos(b)*.036;wr.push(V(Math.sin(a)*r,Math.sin(b)*.036,Math.cos(a)*r))}G.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(wr,false),4400,.0085,5,false),cm[1]));
 const b=brass();G.add(mesh(lathe(prof([[.17,1.24],[.17,1.29,.012],[.06,1.31,.02],[.05,1.4,.02],[0,1.4]])),b));G.add(mesh(new T.CylinderGeometry(.016,.016,H-1.38,12),mat({color:'#3a3128',roughness:.8}),[0,(H+1.38)/2,0]));G.add(mesh(new T.CylinderGeometry(.06,.06,.5,40),b,[0,1.05,0]));
 G.add(mesh(new T.SphereGeometry(.2,50,40),mat({color:'#fff3dc',roughness:.4,emissive:new T.Color('#ffd9a0'),emissiveIntensity:glow}),[0,.68,0]));
 if(name){const p=plate(.36,.13);p.position.set(0,.0,.942);G.add(p)}return G}

// ---------- building samples ----------
const boxUV=(g,S=1,o=[R(),R()])=>{const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++){const a=[n.getX(i),n.getY(i),n.getZ(i)].map(Math.abs),k=a.indexOf(Math.max(...a)),q=[p.getX(i),p.getY(i),p.getZ(i)];const [x,y]=k==0?[q[2],q[1]]:k==1?[q[0],q[2]]:[q[0],q[1]];u.setXY(i,x/S+o[0],y/S+o[1])}return g};
// slab w x h x d centred on x, bottom at y=0, back at z=0; pattern repeats every S units
export function slab(w,h,d,m,{S=2.6,r=.014,wood=false}={}){const g=new RoundedBoxGeometry(w,h,d,4,r);if(wood)grain(g,h>w?1:0,Math.max(w,h)*1.06,rr(.32,.5),0);else boxUV(g,S);g.translate(0,h/2,d/2);return mesh(g,m)}
// the name printed or burnt on a surface: w x h, faces +z
export function stamp(color='#231a16',w=.5,h=.2,{font=SANS,weight=700,word='NALAR',frame=false,ls='14px',rough=.7}={}){const m=mat({color,roughness:rough,transparent:true,alphaMap:canvas(1024,Math.round(1024*h/w),(g,W,H)=>{g.fillStyle='#000';g.fillRect(0,0,W,H);if(frame){g.strokeStyle='#fff';g.lineWidth=16;g.strokeRect(20,20,W-40,H-40)}g.textBaseline='middle';text(g,word,W/2+7,H*.54,`${weight} ${H*(frame?.52:.74)}px ${font}`,'#fff',ls,'center')},false)});return mesh(new T.PlaneGeometry(w,h),m)}
export function terrazzo(bg='#efe8dc',chips=['#b5402a','#2a2624','#d8a24c','#5d7d66','#a59a8c','#ffffff'],{n=1500,big=60,rough=.24}={}){const P=2048,L=[];const cell=new Map,key=(x,y)=>Math.floor(x/100)+','+Math.floor(y/100);
 for(let i=0;i<n*8&&L.length<n;i++){const t=L.length/n,r=(t<.12?rr(.6,1)*big:t<.4?rr(.28,.5)*big:rr(.07,.22)*big),x=R()*P,y=R()*P;let ok=true;for(let a=-1;a<=1&&ok;a++)for(let b=-1;b<=1&&ok;b++)for(const q of cell.get(key(x+a*100,y+b*100))||[])if(Math.hypot(q[0]-x,q[1]-y)<(q[2]+r)*1.02){ok=false;break}if(!ok)continue;const v=5+Math.floor(R()*3),o=R()*7,pts=[];for(let k=0;k<v;k++){const a=o+(k+rr(-.3,.3))/v*TAU,d=r*rr(.7,1.05);pts.push([Math.cos(a)*d,Math.sin(a)*d*rr(.8,1)])}const e=[x,y,r,pts,chips[Math.floor(R()*chips.length)]];L.push(e);const k=key(x,y);cell.has(k)?cell.get(k).push(e):cell.set(k,[e])}
 return mat({roughness:rough,clearcoat:.25,clearcoatRoughness:.2,map:rep(canvas(P,P,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);cloud(g,w,h,40,[shade(bg,.3),shade(bg,-.12)],80,300,.25);speck(g,w,h,3500,[shade(bg,-.3),shade(bg,.4)],.8,2.6,.6);for(const [x,y,r,p,c] of L)for(const X of [x,x-P,x+P])for(const Y of [y,y-P,y+P]){if(X<-80||X>P+80||Y<-80||Y>P+80)continue;g.fillStyle=shade(c,rr(-.08,.1));g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(X+a,Y+b):g.moveTo(X+a,Y+b));g.closePath();g.fill();g.globalAlpha=.16;g.fillStyle=shade(c,.5);g.beginPath();g.ellipse(X-r*.15,Y,r*.35,r*.16,R()*3,0,7);g.fill();g.globalAlpha=1}}),1)})}
// value noise that repeats every per cells
function vnoise(seed){const H=(x,y,p)=>{x=((x%p)+p)%p;y=((y%p)+p)%p;const s=Math.sin(x*127.1+y*311.7+seed*74.7)*43758.5453;return s-Math.floor(s)};const n=(x,y,p)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,f=u*u*(3-2*u),g=v*v*(3-2*v);return (H(a,b,p)*(1-f)+H(a+1,b,p)*f)*(1-g)+(H(a,b+1,p)*(1-f)+H(a+1,b+1,p)*f)*g};
 return (x,y,p,o=5)=>{let s=0,a=.5,t=0;for(let k=0;k<o;k++){s+=a*n(x*p,y*p,p);t+=a;a*=.5;p*=2}return s/t}}
// polished stone with veins. c base, c2 cloudy second tone, vein colour
export const softbox=(p,w,h,k=8)=>{const m=mat({color:'#000',emissive:new T.Color('#fffaf2'),emissiveIntensity:k}),x=mesh(new T.PlaneGeometry(w,h),m,p);x.lookAt(0,1,0);return x};
export function marble(c='#f0ece6',c2='#d9d3cb',vein='#7d7871',{seed=1,k=26,fine=.5,rough=.12,band=0,strength=.9,glow=.45}={}){const P=1024,N=vnoise(seed),h2=x=>{const q=new T.Color(x).convertLinearToSRGB();return [q.r*255,q.g*255,q.b*255]},A=h2(c),B=h2(c2),C=h2(vein);
 return mat({roughness:rough,clearcoat:.4,clearcoatRoughness:.06,map:rep(canvas(P,P,g=>{const im=g.createImageData(P,P);for(let j=0;j<P;j++)for(let i=0;i<P;i++){const x=i/P,y=j/P,w=N(x+.3,y+.7,3,4),w2=N(x+.6,y+.2,3,4);let t=T.MathUtils.smoothstep(N(x+w*.25,y+w2*.25,3,5),.35,.7);if(band)t=.5+.5*Math.sin((y+.06*(w-.5)*4)*TAU*band+w2*3)*(.5+N(x,y*6,4,3));
   const r1=Math.abs(N(x+w*.35,y+w2*.35+.13,2,5)-.5),r2=Math.abs(N(x+w2*.3+.5,y+w*.3,4,5)-.5);const m=N(x+.9,y+.4,4,3);const r3=Math.abs(N(x*1+w2*.4+.2,y+w*.4+.6,3,5)-.52);let v=Math.exp(-r1*k*3)*T.MathUtils.smoothstep(m,.22,.5)+glow*Math.exp(-r1*k*.9)*m+fine*Math.exp(-r2*k*4)*T.MathUtils.smoothstep(1-m,.25,.55)+.8*Math.exp(-r3*k*4.5)*T.MathUtils.smoothstep(N(x+.1,y+.8,3,3),.35,.6);v=Math.min(1,v*strength);const q=(j*P+i)*4;for(let z=0;z<3;z++){const b=A[z]+(B[z]-A[z])*t;im.data[q+z]=b+(C[z]-b)*v+(R()-.5)*3}im.data[q+3]=255}g.putImageData(im,0,0)}),1)})}
// handmade glazed tile material set: a few shades of one glaze
export function glazes(cols=['#0f3d2a','#14492f','#0b3222','#1b5638','#0f4232']){const nm=normalFrom(1024,1024,(g,w,h)=>{g.filter='blur(22px)';noise(g,w,h,[[200,40,130,.7]]);g.filter='blur(3px)';for(let i=0;i<260;i++){g.fillStyle=`rgba(${R()<.6?0:255},${R()<.6?0:255},${R()<.6?0:255},${R()*.3})`;g.beginPath();g.arc(R()*w,R()*h,rr(2,7),0,7);g.fill()}g.filter='none'},1.5);
 return cols.map(c=>mat({map:canvas(512,512,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);cloud(g,w,h,14,[shade(c,.1),shade(c,-.25)],120,300,.35);g.filter='blur(7px)';g.strokeStyle=shade(c,.3);g.globalAlpha=.45;g.lineWidth=12;g.strokeRect(2,2,w-4,h-4);g.filter='none';g.globalAlpha=1;speck(g,w,h,60,['#0d2219',shade(c,.6)],1,3.5,.6)}),normalMap:nm,normalScale:new T.Vector2(1,1),roughness:.1,clearcoat:1,clearcoatRoughness:.04}))}
export function glazedTile(ms,s=.36,d=.055){const g=new RoundedBoxGeometry(s*rr(.975,1.0),s*rr(.975,1.0),d,4,.016),p=g.attributes.position,u=g.attributes.uv,n=g.attributes.normal,q=Math.floor(R()*4);const b=[rr(-.006,.006),rr(-.006,.006),rr(-.007,.007)];for(let i=0;i<p.count;i++){const x=p.getX(i)/s,y=p.getY(i)/s;if(Math.abs(n.getZ(i))>.5){const [a,c]=[[x,y],[y,-x],[-x,-y],[-y,x]][q];u.setXY(i,a*.98+.5,c*.98+.5)}else u.setXY(i,.5+x*.1,.5+y*.1);p.setXY(i,p.getX(i)+b[0]*y,p.getY(i)+b[1]*x)}g.translate(0,s/2,d/2);const G=mesh(g,ms[Math.floor(R()*ms.length)]);return G}
// panel of nx x ny glazed tiles set in mortar on a board; bottom at y=0, back at z=0
export function tilePanel(nx=4,ny=5,{ms=glazes(),s=.36,gap=.022,board='#c9beb0',special,tilt=.03}={}){const G=new T.Group(),W=nx*(s+gap)+gap,H=ny*(s+gap)+gap;G.add(slab(W,H,.07,mat({color:board,roughness:.95,normalMap:stoneN()}),{r:.008}));for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const t=special&&special[0]==i&&special[1]==j?special[2](s):glazedTile(ms,s);G.add(at(t,[-W/2+gap+s/2+i*(s+gap),gap+j*(s+gap),.04],[rr(-tilt,tilt),rr(-tilt,tilt),rr(-.006,.006)]))}G.userData={W,H,d:.095};return G}
// stand things (bottom y=0, back z=0) leaning back by a against a wall at z=wz. off = distance already taken by things behind
export function leanOn(S,o,x,h,a,wz,off=0,ry=0){const g=new T.Group();o.rotation.x=-a;g.add(o);g.position.set(x,.001,wz+h*Math.sin(a)+.004+off/Math.cos(a));g.rotation.y=ry;S.add(g);return g}
// lay a slab (made with slab/tilePanel) flat, face up, its picture-top pointing to -z; centre at x,z; underside at y
export function lay(S,o,h,x,y,z,ry=0){const i=new T.Group();o.position.y-=h/2;i.add(o);const g=new T.Group();i.rotation.x=-PI/2;g.add(i);g.position.set(x,y,z);g.rotation.y=ry;S.add(g);return g}

// ---------- flowers ----------
const petal=(w,cup,curl,nu=6,nv=8,tip=.62)=>grid(nu,nv,(u,q)=>{const v=Math.sin(q*PI/2)**.9,a=(u-.5)*2,wd=w*.5*(v>tip?Math.sqrt(Math.max(0,1-((v-tip)/(1-tip))**2))+.02:.32+.68*Math.sin(v/tip*PI/2));return V(a*wd,v*(1-.06*a*a),cup*(a*a)*wd+curl*v*v*v)},(u,v)=>[u,v]);
const PET={rose:petal(1.12,-.62,.1),daisy:petal(.3,.25,-.12,4,5),leaf:petal(.42,.5,-.25,6,8,.35)};
const Y=V(0,1,0);
// flowers in one go. list: {t:'rose'|'daisy'|'leaf'|'bud', c, p:[x,y,z], d:[direction], s:size}
export function blooms(list){const G=new T.Group(),B=new Map,add=(k,c,m)=>{const q=k+'|'+c;B.has(q)?B.get(q).push(m):B.set(q,[m])};
 for(const f of list){const d=V(...f.d).normalize(),F=new T.Matrix4().compose(V(...f.p),new T.Quaternion().setFromUnitVectors(Y,d).multiply(new T.Quaternion().setFromAxisAngle(Y,R()*7)),V(f.s,f.s,f.s)),P=(k,c,a,tilt,s,y=0,out=0)=>add(k,c,F.clone().multiply(M4([0,y,0],[0,a,0])).multiply(M4([0,0,out],[tilt,0,0],s)));
  if(f.t=='rose'){const n=24;for(let i=0;i<n;i++){const t=i/n,k=Math.sqrt(t);P('rose',i<8?shade(f.c,-.1):f.c,i*2.39996+rr(-.15,.15),-.12+1.12*t+rr(-.05,.05),[.55+.42*k,.52+.4*k,.5+.5*k],.12*(1-t),.02+.12*k)}}
  else if(f.t=='daisy'){for(let i=0;i<15;i++)P('daisy',f.c,i/15*TAU,1.25+rr(-.1,.12),[1,.95,1],0,.1);add('ball','#e0a526',F.clone().multiply(M4([0,.05,0],[0,0,0],[.2,.13,.2])))}
  else if(f.t=='leaf')add('leaf',f.c,F);else add('ball',f.c,F)}
 const ball=new T.SphereGeometry(1,16,12);for(const [q,L] of B){const [k,c]=q.split('|');G.add(mesh(merge(k=='ball'?ball:PET[k],L),mat({color:c,roughness:k=='leaf'?.5:.72,side:T.DoubleSide,sheen:k=='rose'?.3:0,sheenColor:new T.Color(c)})))}return G}
// flower garland along path(t)->[x,y,z], radius rad(t), n blossoms; cols for roses/daisies
export function garland(path,{n=70,rad=()=>.2,size=.17,cols=['#c4472b','#efb23e','#f3e3cf','#e59a7c'],leaves=['#5f8a6c','#7da887','#42694f'],leafN=2.2}={}){const L=[],pt=t=>V(...path(T.MathUtils.clamp(t,0,1)));
 for(let i=0;i<n;i++){const t=(i+rr(.1,.9))/n,p=pt(t),r=rad(t),a=rr(-1.9,1.9)*.8,tg=pt(t+.01).sub(pt(t-.01)).normalize(),out=V(0,0,1).applyAxisAngle(tg,a),c=cols[Math.floor(R()*cols.length)],k=R();const q=p.clone().addScaledVector(out,r*.72);L.push({t:k<.62?'rose':'daisy',c:k<.62?c:'#f6efe2',p:q.toArray(),d:out.clone().add(V(rr(-.35,.35),rr(-.1,.45),.35)).toArray(),s:size*rr(.7,1.35)*(k<.62?1:.8)})}
 for(let i=0;i<n*leafN;i++){const t=(i+R())/(n*leafN),p=pt(t),r=rad(t),tg=pt(t+.01).sub(pt(t-.01)).normalize(),out=V(0,0,1).applyAxisAngle(tg,rr(-2.6,2.6)),d=out.clone().multiplyScalar(.8).addScaledVector(tg,rr(-1,1)).add(V(0,rr(-.3,.3),0));L.push({t:'leaf',c:leaves[Math.floor(R()*leaves.length)],p:p.addScaledVector(out,r*.35).toArray(),d:d.toArray(),s:size*rr(1.2,2.1)})}
 return blooms(L)}

// ---------- party ----------
// balloon: knot at the origin, belly up; r = widest radius, about 2.5 r tall
export function balloon(r=.42,color='#c4472b',{string=0,sway=.05}={}){const G=new T.Group(),pr=[];for(let i=0;i<=60;i++){const a=i/60*PI,y=-Math.cos(a),k=y<0?1-.17*Math.pow(-y,1.6):1;pr.push([Math.max(0,Math.sin(a)*r*k),(y<0?y*1.32:y*1.06)*r+1.36*r])}pr[0]=[.018*r/.42,.02];G.add(mesh(lathe(pr,120),mat({color,roughness:.2,clearcoat:.8,clearcoatRoughness:.08,sheen:.2,sheenColor:new T.Color(color)})));
 G.add(mesh(lathe([[.0,-.035],[.03,-.04],[.036,-.03],[.014,.0],[.02,.03]].map(([a,b])=>[a*r/.42,b*r/.42]),30),mat({color:shade(color,-.12),roughness:.35,side:T.DoubleSide})));
 if(string)G.add(mesh(pipe([[0,-.01,0],[sway,-string*.33,0],[-sway*.6,-string*.7,.01],[0,-string,0]],()=>.0055,50,6),mat({color:'#f4efe2',roughness:.7})));return G}
export const paper=(c)=>mat({color:c,roughness:.9,side:T.DoubleSide,normalMap:stoneN(),normalScale:new T.Vector2(.25,.25)});
// flat shape with thickness, back at z=0
export function cut(shape,d,m,b=.004){const g=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:80});return mesh(g,m,[0,0,b])}
export const archShape=(w,h)=>{const s=new T.Shape(),r=w/2;s.moveTo(-r,0);s.lineTo(-r,h-r);s.absarc(0,h-r,r,PI,0,true);s.lineTo(r,0);s.closePath();return s};
export const halfShape=(r)=>{const s=new T.Shape();s.moveTo(-r,0);s.absarc(0,0,r,PI,0,true);s.closePath();return s};
// paper garland on a cord between two pins; half circles, points down
export function bunting(a,b,sag,n,cols,r=.17){const G=new T.Group(),A=V(...a),B=V(...b),f=t=>A.clone().lerp(B,t).add(V(0,-sag*4*t*(1-t),0));G.add(mesh(pipe([...Array(13)].map((_,i)=>f(i/12).toArray()),()=>.009,80,8),mat({color:'#f4ead8',roughness:.8})));for(const p of [A,B])G.add(mesh(new T.SphereGeometry(.03,24,16),brass(),p.toArray()));
 for(let i=0;i<n;i++){const t=(i+.7)/(n+.4),p=f(t),q=f(t+.01).sub(f(t-.01)),h=cut(halfShape(r),.008,paper(cols[i%cols.length]),0);G.add(at(h,[p.x,p.y+.004,p.z+.004],[rr(-.02,.05),rr(-.12,.12),PI+Math.atan2(q.y,q.x)]))}return G}
// frosted cake with piped dollops and candles, standing on y=0
export function cake({r=.6,h=.5,ice='#f6d98a',drip='#c4472b',dots='#fbf3e2',candles=5}={}){const G=new T.Group(),im=mat({color:ice,roughness:.55,normalMap:stoneN(),normalScale:new T.Vector2(.3,.3),sheen:.2});G.add(mesh(lathe(prof([[0,0],[r,0,.03],[r,h,.07],[0,h]],10),180),im));
 G.add(mesh(grid(260,14,(u,v)=>{const a=u*TAU,L=.1+.07*Math.sin(a*9)+.05*Math.sin(a*14+1),s=v*(.5+L);if(s<.42)return V(Math.sin(a)*(r-.07)*s/.42,h+.014,Math.cos(a)*(r-.07)*s/.42);const k=Math.min(1,(s-.42)/.1),b=k*PI/2,rr0=.084,e=v>.93?(v-.93)/.07*.012:0;return V(Math.sin(a)*(r-.07+Math.sin(b)*rr0-e),h-.07+Math.cos(b)*rr0-Math.max(0,s-.52),Math.cos(a)*(r-.07+Math.sin(b)*rr0-e))},(u,v)=>[u,v],true),mat({color:drip,roughness:.22,clearcoat:.6,side:T.DoubleSide})));
 const dg=(()=>{const g=lathe(prof([[0,0],[.075,0,.02],[.07,.04,.03],[.03,.09,.03],[0,.125]],8),80),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x)+y*9,k=1+.16*Math.cos(a*7);p.setX(i,x*k);p.setZ(i,z*k)}g.computeVertexNormals();return g})(),dm=mat({color:dots,roughness:.5});const top=[],bot=[];for(let i=0;i<12;i++){const a=i/12*TAU+.1;top.push(M4([Math.sin(a)*(r-.13),h+.012,Math.cos(a)*(r-.13)],[0,R()*6,0]))}for(let i=0;i<34;i++){const a=i/34*TAU;bot.push(M4([Math.sin(a)*(r+.012),0,Math.cos(a)*(r+.012)],[0,R()*6,0],.72))}G.add(mesh(merge(dg,top),dm),mesh(merge(dg,bot),dm));
 for(let i=0;i<candles;i++){const a=i/candles*TAU+.5,x=Math.sin(a)*r*.36,z=Math.cos(a)*r*.36;G.add(mesh(new T.CylinderGeometry(.017,.017,.34,20),mat({color:['#8fc7b5','#fbf3e2','#c4472b'][i%3],roughness:.5}),[x,h+.17,z]));G.add(mesh(new T.CylinderGeometry(.004,.004,.04,8),mat({color:'#3a2c22'}),[x,h+.36,z]))}return G}
export function giftBox(w,h,d,c,rib,name=true){const G=new T.Group(),m=paper(c),rm=mat({color:rib,roughness:.35,sheen:.5});G.add(mesh(new RoundedBoxGeometry(w-.03,h,d-.03,4,.012),m,[0,h/2,0]),mesh(new RoundedBoxGeometry(w,h*.28,d,4,.014),m,[0,h*.88,0]));if(name){const s=stamp(rib,w*.72,w*.26,{word:'Nalar',font:'"Futura","Avenir Next",sans-serif',ls:'0px'});s.position.set(0,h*.38,d/2-.015+.004);G.add(s)}return G}

// ---------- room styling ----------
// dome table lamp, 1.05 tall
export function domeLamp({color='#c4472b',base='#f3ead9',r=.42,glow=3}={}){const G=new T.Group(),m=mat({color,roughness:.28,clearcoat:.5,side:T.DoubleSide}),b=mat({color:base,roughness:.35});G.add(mesh(lathe(prof([[0,0],[.25,0,.02],[.25,.06,.03],[.07,.09,.05],[.055,.66,.02],[0,.66]],10),120),b));const o=[],i=[];for(let k=0;k<=30;k++){const a=k/30*PI/2;o.push([Math.cos(a)*r,.6+Math.sin(a)*r*.95]);i.push([Math.cos(a)*(r-.02),.6+Math.sin(a)*(r*.95-.02)])}o[30][0]=i[30][0]=0;G.add(mesh(lathe([...i.reverse(),...o],140),m));G.add(mesh(new T.SphereGeometry(.1,40,30),mat({color:'#fff3dc',emissive:new T.Color('#ffdba6'),emissiveIntensity:glow}),[0,.72,0]));return G}
// paint card: column of colours on white, w x h, back at z=0
export function paintCard(cols,w=.42,h=1.0,name=false){const m=mat({roughness:.55,map:canvas(512,Math.round(512*h/w),(g,W,H)=>{g.fillStyle='#fbf8f2';g.fillRect(0,0,W,H);const p=26,top=name?H*.2:p,b=(H-top-p)/cols.length;cols.forEach((c,i)=>{g.fillStyle=c;g.fillRect(p,top+i*b,W-2*p,b-14)});if(name)text(g,'Nalar',W/2,H*.165,`700 ${W*.27}px "Futura",${SANS}`,'#c4472b','0px','center')})}),G=new T.Group();G.add(mesh(new RoundedBoxGeometry(w,h,.014,2,.003),mat({color:'#fbf8f2',roughness:.6}),[0,h/2,.007]),mesh(new T.PlaneGeometry(w-.008,h-.008),m,[0,h/2,.018]));return G}
// fabric swatch with a zigzag edge
export function swatch(w,h,m,z=.035){const s=new T.Shape(),P=[],e=(x0,y0,x1,y1)=>{const L=Math.hypot(x1-x0,y1-y0),n=Math.round(L/z),nx=(y1-y0)/L,ny=-(x1-x0)/L;for(let i=0;i<n;i++){P.push([x0+(x1-x0)*i/n,y0+(y1-y0)*i/n]);P.push([x0+(x1-x0)*(i+.5)/n-nx*z*.5,y0+(y1-y0)*(i+.5)/n-ny*z*.5])}};e(-w/2,0,w/2,0);e(w/2,0,w/2,h);e(w/2,h,-w/2,h);e(-w/2,h,-w/2,0);P.forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));s.closePath();return cut(s,.012,m,.002)}
export const pin=(c='#c4472b')=>{const G=new T.Group();G.add(mesh(new T.SphereGeometry(.032,30,20),mat({color:c,roughness:.2,clearcoat:.6}),[0,0,.03]));return G};

// ---------- table ----------
const steel=()=>mat({color:'#d9b06a',metalness:1,roughness:.2});
// cutlery lying on y=0 along z, handle towards +z, 1.7 long
export function knife(m=steel()){const s=new T.Shape();s.moveTo(-.045,-.8);s.quadraticCurveTo(0,-.86,.045,-.8);s.lineTo(.032,.0);s.lineTo(.07,.06);s.quadraticCurveTo(.095,.5,.035,.8);s.quadraticCurveTo(-.03,.86,-.04,.7);s.lineTo(-.035,0);s.closePath();const o=cut(s,.018,m,.012);o.rotation.x=-PI/2;return group(o)}
export function fork(m=steel()){const s=new T.Shape();s.moveTo(-.045,-.8);s.quadraticCurveTo(0,-.86,.045,-.8);s.lineTo(.026,.18);s.quadraticCurveTo(.03,.27,.095,.34);const x=[.095,.041,-.013,-.067];s.lineTo(.1,.78);for(let i=0;i<4;i++){const r=.1-i*.0567,l=r-.03;s.quadraticCurveTo(r-.015,.81,l,.78);s.lineTo(l,.48);if(i<3)s.quadraticCurveTo(l-.0133,.455,r-.0567,.48),s.lineTo(r-.0567,.78)}s.lineTo(-.1,.34);s.quadraticCurveTo(-.03,.27,-.026,.18);s.closePath();const o=cut(s,.016,m,.008);o.rotation.x=-PI/2;return group(o)}
export function spoon(m=steel()){const s=new T.Shape();s.moveTo(-.045,-.8);s.quadraticCurveTo(0,-.86,.045,-.8);s.lineTo(.022,.42);s.lineTo(-.022,.42);s.closePath();const o=cut(s,.016,m,.008);o.rotation.x=-PI/2;const f=k=>(u,v)=>{const a=u*TAU,r=v,q=1-r*r;return V(Math.cos(a)*r*.135,.05-.045*q*k+(k<1?.0:-.002),-.6-Math.sin(a)*r*.21)};m.side=T.DoubleSide;return group(o,mesh(grid(80,14,f(1),(u,v)=>[u,v],true),m))}
export function tumbler({h=.72,r=.27,color='#ffffff',water=true}={}){const G=new T.Group(),t=.022;G.add(mesh(lathe([...prof([[0,0],[r*.8,0,.04],[r,h,.0]],10),...prof([[r-t*.5,h+.006],[r-t,h],[r*.8-t,.06,.04],[0,.06]],10)],160),mat({color:'#fff',roughness:.02,transmission:1,ior:1.5,attenuationColor:new T.Color(color),attenuationDistance:.35,thickness:.1})));return G}
// cloth napkin folded to a long strip, w x l, lying along z
export function napkin(m,w=.5,l=1.5){const G=new T.Group();for(let i=0;i<3;i++){const g=new T.BoxGeometry(w-.012*i,.03,l-.02*i,24,3,50),p=g.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);p.setY(k,p.getY(k)+.016+i*.031+(.006*Math.sin(5*z+i)+.004*Math.sin(9*x+3*z))*(i+1)/3);p.setX(k,x+.006*Math.sin(4*z+i*2))}smooth(g);G.add(mesh(g,m))}return G}
