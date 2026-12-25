import * as T from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { WebGLPathTracer, PhysicalCamera, DenoiseMaterial } from 'three-gpu-pathtracer';
export { T, RoundedBoxGeometry };
let seed=7; export const reseed=n=>{seed=n}; export const R=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646}; export const rr=(a,b)=>a+(b-a)*R();
export const mat=o=>{const m=new T.MeshPhysicalMaterial({roughness:.6,metalness:0,...o});window.onMat?.(m);return m}; // onMat: cycles/page.js notes which model a material belongs to
export const mesh=(g,m,p=[0,0,0],r=[0,0,0])=>{const x=new T.Mesh(g,m);x.position.set(...p);x.rotation.set(...r);return x};
export const lathe=(pts,n=160)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),n);
// rounded profile: corners [r,y,radius]
export function prof(c,seg=10){const o=[];for(let i=0;i<c.length;i++){const [x,y,rad=0]=c[i];if(!rad||i==0||i==c.length-1){o.push([x,y]);continue}
 const a=new T.Vector2(c[i-1][0]-x,c[i-1][1]-y).normalize().multiplyScalar(rad),b=new T.Vector2(c[i+1][0]-x,c[i+1][1]-y).normalize().multiplyScalar(rad);
 for(let k=0;k<=seg;k++){const t=k/seg,u=1-t;o.push([x+a.x*u*u+b.x*t*t,y+a.y*u*u+b.y*t*t])}}return o}
export function canvas(w,h,f,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=8;return t}
export function normalFrom(w,h,draw,k){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const s=g.getImageData(0,0,w,h).data;
 return canvas(w,h,g2=>{const im=g2.createImageData(w,h);const H=(x,y)=>s[(((y+h)%h)*w+((x+w)%w))*4]/255;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(H(x-1,y)-H(x+1,y))*k,dy=(H(x,y+1)-H(x,y-1))*k,l=Math.hypot(dx,dy,1),i=(y*w+x)*4;im.data[i]=(dx/l*.5+.5)*255;im.data[i+1]=(dy/l*.5+.5)*255;im.data[i+2]=(1/l*.5+.5)*255;im.data[i+3]=255}g2.putImageData(im,0,0)},false)}
export const noise=(g,w,h,layers)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);for(const [n,r0,r1,a] of layers)for(let i=0;i<n;i++){g.fillStyle=`rgba(${R()<.5?'0,0,0':'255,255,255'},${a*R()})`;g.beginPath();g.ellipse(R()*w,R()*h,rr(r0,r1),rr(r0,r1),R()*3,0,7);g.fill()}};
export const text=(g,s,x,y,font,color,ls='0px',al='left')=>{g.font=font;g.fillStyle=color;g.letterSpacing=ls;g.textAlign=al;g.fillText(s,x,y)};
export const SANS='"Avenir Next","Helvetica Neue",sans-serif';
export const stoneN=()=>normalFrom(1024,1024,(c,w,h)=>noise(c,w,h,[[9000,1,3,.35],[500,4,14,.12]]),1.3);
export function plinth(r,h,c){return mesh(lathe(prof([[0,0],[r,0,.03],[r,h,.045],[0,h]]),200),mat({color:c,roughness:.88,normalMap:stoneN()}))}
export function orange(r=.52){const G=new T.Group();
 const face=(bump)=>(c,w)=>{const m=w/2;c.fillStyle=bump?'#777':'#ee8d12';c.fillRect(0,0,w,w);c.fillStyle=bump?'#999':'#fdeecb';c.beginPath();c.arc(m,m,m*.925,0,7);c.fill();
  for(let i=0;i<10;i++){const a0=i/10*Math.PI*2+.035+rr(-.01,.02),a1=(i+1)/10*Math.PI*2-.035,r1=m*.85,mid=(a0+a1)/2,ox=m+Math.cos(mid)*m*.09,oy=m+Math.sin(mid)*m*.09;
   c.save();c.beginPath();c.moveTo(ox,oy);c.lineTo(m+Math.cos(a0)*r1*.94,m+Math.sin(a0)*r1*.94);c.quadraticCurveTo(m+Math.cos(a0)*r1,m+Math.sin(a0)*r1,m+Math.cos(a0+.07)*r1,m+Math.sin(a0+.07)*r1);c.arc(m,m,r1,a0+.07,a1-.07);c.quadraticCurveTo(m+Math.cos(a1)*r1,m+Math.sin(a1)*r1,m+Math.cos(a1)*r1*.94,m+Math.sin(a1)*r1*.94);c.closePath();c.fillStyle=bump?'#808080':'#ee7606';c.fill();c.clip();
   for(let k=0;k<130;k++){const a=rr(a0,a1),d=rr(.15,.86)*m,L=rr(.08,.2)*m;c.save();c.translate(m+Math.cos(a)*d,m+Math.sin(a)*d);c.rotate(a);const v=R();c.fillStyle=bump?`rgba(${v<.5?0:255},${v<.5?0:255},${v<.5?0:255},.3)`:(v<.4?'rgba(255,186,70,.42)':v<.75?'rgba(228,98,4,.35)':'rgba(255,214,120,.35)');c.beginPath();c.ellipse(0,0,L,m*.018,0,0,7);c.fill();c.restore()}c.restore()}};
 const fm=mat({map:canvas(1024,1024,face(0)),normalMap:normalFrom(1024,1024,face(1),2.2),roughness:.2,clearcoat:.7,clearcoatRoughness:.12});
 G.add(mesh(new T.CircleGeometry(r*.985,120),fm,[0,0,.002]));
 const peel=mat({color:'#f08a14',roughness:.42,normalMap:normalFrom(1024,1024,(c,w,h)=>noise(c,w,h,[[7000,2,5,.4]]),1.4)});
 const s=new T.SphereGeometry(r,120,80,0,Math.PI*2,0,Math.PI/2);G.add(mesh(s,peel,[0,0,0],[-Math.PI/2,0,0]));return G}
export function rice(G,cx,cz,n,s){const m=mat({color:'#e6d9ba',roughness:.42}),g=new T.SphereGeometry(1,20,14);for(let i=0;i<n;i++){const a=R()*7,d=Math.pow(R(),.75)*s,x=mesh(g,m,[cx+Math.cos(a)*d*1.5,.0165+(d<s*.4?R()*.045:0),cz+Math.sin(a)*d],[0,R()*7,rr(-.1,.1)]);x.scale.set(rr(.062,.08),.0165,.018);G.add(x)}}
export function drops(G,y,list){const m=mat({roughness:0,transmission:1,ior:1.4,attenuationColor:new T.Color('#f0981e'),attenuationDistance:.25,thickness:.2});for(const [x,z,r] of list){const g=new T.SphereGeometry(r,64,40);const d=mesh(g,m,[x,y+r*.18,z]);d.scale.y=.36;G.add(d)}}
export function palm(){const G=new T.Group(),m=mat({color:'#244a22',side:T.DoubleSide});const s=new T.Shape();s.moveTo(0,0);s.quadraticCurveTo(.5,.13,1,0);s.quadraticCurveTo(.5,-.13,0,0);const g=new T.ShapeGeometry(s,20);
 for(let i=0;i<15;i++){const t=i/15;for(const d of [1,-1]){const L=1.9*Math.sin(Math.PI*(t*.8+.15))+.2,x=mesh(g,m,[0,t*4,0],[0,0,d>0?.55:Math.PI-.55]);x.scale.set(L,1.1,1);G.add(x)}}return G}
function env(sun,pow,fill){const w=2048,h=1024,d=new Float32Array(w*h*4),v=new T.Vector3(),S=sun.clone().normalize(),B=new T.Vector3(1,.35,.35).normalize();
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const th=(1-(y+.5)/h)*Math.PI,ph=((x+.5)/w-.5)*Math.PI*2;v.set(Math.cos(ph)*Math.sin(th),Math.cos(th),Math.sin(ph)*Math.sin(th));const i=(y*w+x)*4;
  const up=v.y*.5+.5;let r=fill*(.55+.55*up),g=fill*(.53+.54*up),b=fill*(.5+.56*up);const k=T.MathUtils.smoothstep(v.dot(B),.86,.93)*2.6;r+=k;g+=k*.98;b+=k*.94;
  const a=v.dot(S);const q=T.MathUtils.smoothstep(a,Math.cos(.031),Math.cos(.025))*pow*2.5;r+=q;g+=q*.88;b+=q*.72;d[i]=r;d[i+1]=g;d[i+2]=b;d[i+3]=1}
 const t=new T.DataTexture(d,w,h,T.RGBAFormat,T.FloatType);t.mapping=T.EquirectangularReflectionMapping;t.minFilter=t.magFilter=T.LinearFilter;t.wrapS=T.RepeatWrapping;t.needsUpdate=true;return t}


// Simple cloth: a grid that falls under gravity, keeps its size, and is pushed out of things by collide(p).
// place(u,v)->[x,y,z] start position. pin(u,v)->true keeps a point still. No self-collision.
export function cloth({w,h,nx=80,ny=80,place,collide=()=>{},pin=()=>false,steps=400,iters=14,gravity=.0016,damp=.985,bend=.25}){
 const N=(nx+1)*(ny+1),P=[],Q=[],K=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const p=new T.Vector3(...place(i/nx,j/ny));P.push(p);Q.push(p.clone());K.push(pin(i/nx,j/ny))}
 const L=[],id=(i,j)=>j*(nx+1)+i,dx=w/nx,dy=h/ny,link=(a,b,d,k)=>L.push([a,b,d,k]);
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){if(i<nx)link(id(i,j),id(i+1,j),dx,1);if(j<ny)link(id(i,j),id(i,j+1),dy,1);if(i<nx&&j<ny){link(id(i,j),id(i+1,j+1),Math.hypot(dx,dy),.6);link(id(i+1,j),id(i,j+1),Math.hypot(dx,dy),.6)}if(i<nx-1)link(id(i,j),id(i+2,j),dx*2,bend);if(j<ny-1)link(id(i,j),id(i,j+2),dy*2,bend)}
 const d=new T.Vector3();for(let s=0;s<steps;s++){for(let k=0;k<N;k++){if(K[k])continue;const p=P[k],q=Q[k];d.subVectors(p,q).multiplyScalar(damp);q.copy(p);p.add(d);p.y-=gravity}
  for(let t=0;t<iters;t++)for(const [a,b,l,k] of L){d.subVectors(P[b],P[a]);const e=d.length()||1e-6;d.multiplyScalar((e-l)/e*.5*k);if(!K[a])P[a].add(d);if(!K[b])P[b].sub(d)}
  for(let k=0;k<N;k++)if(!K[k])collide(P[k])}
 const pos=[],uv=[],idx=[];P.forEach(p=>pos.push(p.x,p.y,p.z));for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)uv.push(i/nx,1-j/ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=id(i,j);idx.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
// Woven-fabric normal map (tile it with texture.repeat).
export function weave(px=1024,threads=128,k=1.6){const t=normalFrom(px,px,(g,w)=>{const s=w/threads;for(let y=0;y<threads;y++)for(let x=0;x<threads;x++){const up=(x+y)%2,v=(up?170:95)+rr(-22,22);g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x*s,y*s,s,s);g.fillStyle='rgba(0,0,0,.35)';if(up)g.fillRect(x*s,y*s,s*.18,s);else g.fillRect(x*s,y*s,s,s*.18)}},k);t.wrapS=t.wrapT=T.RepeatWrapping;return t}

// A hanger under cloth. Cloth and hanger are made apart, so the wood can come through a shoulder: this lowers, shortens and slims the arms until every garment mesh lies over them.
// h = hanger group (its first child is the wood), cloth = the garment meshes, all in the same space as h.
export function underCloth(h,cloth,gap=.007){const w=h.children[0],o=h.position,g=w.geometry=w.geometry.clone(),p=g.attributes.position,rings=new Map();
 for(let i=0;i<p.count;i++){p.setXYZ(i,p.getX(i)+o.x,p.getY(i)+o.y,p.getZ(i)+o.z);const k=Math.round(p.getX(i)*1e4);rings.has(k)?rings.get(k).push(i):rings.set(k,[i])}
 const b=new T.Box3().setFromBufferAttribute(p).expandByVector(new T.Vector3(.02,.16,.22)),B=.02,cells=new Map(),a=new T.Vector3(),v=[0,1,2].map(()=>new T.Vector3());
 for(const root of cloth)root.traverse(m=>{if(!m.isMesh)return;m.updateMatrix();const M=new T.Matrix4();for(let q=m;q;q=q===root?null:q.parent){q.updateMatrix();M.premultiply(q.matrix)}
  const c=m.geometry.attributes.position,x=m.geometry.index,n=x?x.count:c.count;for(let i=0;i<n;i+=3){for(let k=0;k<3;k++)v[k].fromBufferAttribute(c,x?x.getX(i+k):i+k).applyMatrix4(M);const X=v.map(q=>q.x),Y=v.map(q=>q.y),Z=v.map(q=>q.z);
   if(Math.max(...X)<b.min.x||Math.min(...X)>b.max.x||Math.max(...Y)<b.min.y||Math.min(...Y)>b.max.y||Math.max(...Z)<b.min.z||Math.min(...Z)>b.max.z)continue;const t=v.map(q=>q.clone());for(let s=Math.floor(Math.min(...X)/B);s<=Math.floor(Math.max(...X)/B);s++)cells.has(s)?cells.get(s).push(t):cells.set(s,[t])}});
 const ray=new T.Ray(),hit=(x,y,z,dy,dz)=>{ray.origin.set(x,y,z);const l=Math.hypot(dy,dz)||1;ray.direction.set(0,dy/l,dz/l);let best=9;for(const t of cells.get(Math.floor(x/B))||[]){const q=ray.intersectTriangle(t[0],t[1],t[2],false,a);if(q)best=Math.min(best,q.distanceTo(ray.origin))}return best};
 const box=r=>{let y0=9,y1=-9,z0=9,z1=-9;for(const i of r){y0=Math.min(y0,p.getY(i));y1=Math.max(y1,p.getY(i));z0=Math.min(z0,p.getZ(i));z1=Math.max(z1,p.getZ(i))}return{y:(y0+y1)/2,z:(z0+z1)/2,hh:(y1-y0)/2}};
 const smooth=(A,n,f)=>A.map((_,i)=>{let s=0,k=0;for(let j=-n;j<=n;j++)if(A[i+j]!==undefined){s+=A[i+j];k++}return f(A.slice(Math.max(0,i-n),i+n+1),s/k)});
 for(let pass=0;pass<3;pass++){const L=[...rings.values()].sort((q,r)=>p.getX(q[0])-p.getX(r[0]));
  // the cloth roof above every ring: followed from the middle of each arm outwards, and inwards until it breaks off at the neck. Inside the neck the wood may be seen, so it only bends along.
  const top=L.map(r=>{const x=p.getX(r[0]),c=box(r);let y=9;for(const z of[c.z-.010,c.z,c.z+.010]){const d=hit(x,c.y+.14,z,-1,0);if(d<.26)y=Math.min(y,c.y+.14-d)}return{x,y,own:c.y+c.hh}}),half0=top.at(-1).x,dy=top.map(()=>0);
  for(const s of[-1,1]){const A=top.map((t,i)=>({...t,i})).filter(t=>t.x*s>=0).sort((a,b)=>Math.abs(a.x)-Math.abs(b.x)),m=A.findIndex(t=>Math.abs(t.x)>half0*.62);let k=m;while(k>0&&A[k-1].y<9&&Math.abs(A[k-1].y-A[k].y)<.022)k--;
   for(let i=k;i<A.length;i++)if(A[i].y<9)dy[A[i].i]=Math.min(0,A[i].y-gap-A[i].own);const e=Math.min(0,...A.slice(k,k+4).map(t=>dy[t.i]));for(let i=0;i<k;i++)dy[A[i].i]=e*T.MathUtils.smoothstep(i/k,0,1)}
  {const lo=dy.map((_,i)=>Math.min(...dy.slice(Math.max(0,i-2),i+3))),so=smooth(lo,3,(_,m)=>m);L.forEach((r,i)=>{for(const k of r)p.setY(k,p.getY(k)+so[i])})}
  // the arms may not be longer than the shoulders
  const half=p.getX(L.at(-1)[0]);let end=half;for(const r of L){const x=p.getX(r[0]),c=box(r);if(Math.abs(x)<half*.6||Math.abs(x)>half*.985)continue;if([[1,0],[0,1],[0,-1]].some(([q,s])=>hit(x,c.y,c.z,q,s)>8))end=Math.min(end,Math.abs(x)-.012)}
  if(end<half&&!pass)for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)*end/half)}
 const L=[...rings.values()].sort((q,r)=>p.getX(q[0])-p.getX(r[0]));let f=L.map(r=>{const x=p.getX(r[0]),c=box(r);return r.map(i=>{const Y=p.getY(i)-c.y,Z=p.getZ(i)-c.z,d=Math.hypot(Y,Z);return d<1e-4?1:Math.max(.12,Math.min(1,(hit(x,c.y,c.z,Y,Z)-gap)/d))})});
 const n=f[0].length;for(let q=0;q<2;q++)f=f.map((r,i)=>r.map((_,j)=>{let m=1;for(let s=-2;s<=2;s++)for(let t=-2;t<=2;t++){const e=f[i+s]?.[(j+t+n)%n];if(e!==undefined)m=q?m:Math.min(m,e)}if(!q)return m;let s=0,k=0;for(let u=-2;u<=2;u++)for(let t=-2;t<=2;t++){const e=f[i+u]?.[(j+t+n)%n];if(e!==undefined){s+=e;k++}}return Math.min(r[j],s/k)}));
 L.forEach((r,i)=>{const c=box(r);r.forEach((k,j)=>{p.setY(k,c.y+(p.getY(k)-c.y)*f[i][j]);p.setZ(k,c.z+(p.getZ(k)-c.z)*f[i][j])})});
 for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)-o.x,p.getY(i)-o.y,p.getZ(i)-o.z);g.computeVertexNormals();return h}

export const SIZE={product:[960,1280],hero:[960,1280],wide:[1620,1080]};
// The backdrop curves up from z=-.8. How far must it move back, so that nothing at the back stands inside the curve?
function clearance(S){let k=0;const v=new T.Vector3(),b=new T.Box3();S.updateMatrixWorld(true);S.traverse(m=>{if(!m.isMesh)return;b.setFromObject(m);if(b.min.z>-.8||b.max.x-b.min.x>8||b.min.z<-4.4||b.min.y>2.4)return;const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);if(v.y>-.02&&v.y<2.4)k=Math.max(k,-3.2+2.4*(1-Math.sqrt(Math.max(0,v.y-.004)/2.4))**2-v.z)}});return k>.002?Math.min(k+.01,1.6):0}
function stage(sc,name){reseed(sc.seed??7);const S=new T.Scene(),kind=name.endsWith('-wide')?'wide':/-\d$/.test(name)?'product':'hero';const [W,H]=SIZE[kind];
 const o={wall:'#e9b98a',cam:[0,1.9,9.2],look:[0,1.25,0],fov:24,sun:[-1.05,1.25,1.15],sunPower:700,fill:.62,exposure:.74,leaves:true,leafAt:[2.4,1.7,-3],leafRot:.75,leafScale:.85,leafDist:7.5,fStop:2.2,focus:null,floor:0,...sc};
 sc.build(S,o);
 if(o.backdrop!==false){const bk=-3.2-clearance(S),c=[];for(const [x,y] of prof([[14,0],[bk,0,2.4],[bk,14]],40))c.push(new T.Vector2(x,y));const pos=[],idx=[],uv=[];c.forEach((p,i)=>{for(const s of [-20,20]){pos.push(s,p.y,p.x);uv.push(s/6,i/8)}if(i){const a=i*2;idx.push(a-2,a-1,a,a,a-1,a+1)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();S.add(new T.Mesh(g,mat({color:o.wall,roughness:.92,side:T.DoubleSide})))}
 const sun=new T.Vector3(...o.sun);if(o.leaves){const D=sun.clone().normalize(),p=palm();p.position.set(...o.leafAt).addScaledVector(D,o.leafDist);p.lookAt(p.position.clone().add(D));p.rotateZ(o.leafRot);p.scale.setScalar(o.leafScale);S.add(p)}
 S.environment=window.onMat?null:env(sun,o.sunPower,o.fill);S.background=new T.Color(o.wall);
 const C=new PhysicalCamera(o.fov,W/H,.1,100);C.position.set(...o.cam);C.lookAt(...o.look);C.updateMatrixWorld();C.fStop=o.fStop;C.focusDistance=C.position.distanceTo(new T.Vector3(...(o.focus||[o.look[0],o.look[1],.5])));return {S,C,W,H,o}}
export function boot(scenes){window.names=Object.keys(scenes);window.scene=n=>stage(scenes[n],n);
 window.start=async(name,scale)=>{await document.fonts.ready;const {S,C,W,H,o}=stage(scenes[name],name);const r=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(W*scale,H*scale);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=o.exposure;document.body.appendChild(r.domElement);
  const p=new WebGLPathTracer(r);p.tiles.set(2,2);p.bounces=o.bounces??9;p.transmissiveBounces=14;p.filterGlossyFactor=.6;p.renderDelay=0;p.fadeDuration=0;p.minSamples=1;p.rasterizeScene=false;p.dynamicLowRes=false;p.textureSize.set(2048,2048);p.setScene(S,C);window.p=p;window.r=r;const loop=()=>{if(!window.__halt){p.renderSample();requestAnimationFrame(loop)}};loop()};
 window.finish=()=>{window.__halt=true;const q=new FullScreenQuad(new DenoiseMaterial({map:p.target.texture,sigma:2,threshold:.05,kSigma:1}));r.setRenderTarget(null);q.render(r);
  const c=document.createElement('canvas');c.width=c.height=200;const g=c.getContext('2d');g.drawImage(r.domElement,0,0,200,200);const d=g.getImageData(0,0,200,200).data;let k=0;for(let i=0;i<d.length;i+=4)if(d[i]+d[i+1]+d[i+2]<4)k++;return {png:r.domElement.toDataURL('image/png'),black:k/400}}}
