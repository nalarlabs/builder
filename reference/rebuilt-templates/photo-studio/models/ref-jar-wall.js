// Loose sweets for ref-jar-wall: many small shapes, one mesh per material. Long side of every shape lies along x, about 2 units long.
import { T, R, rr, mat, mesh, lathe, prof, canvas, normalFrom, noise, text, RoundedBoxGeometry } from '../kit.js';
import { V, PI, lerp, C, pick, fbm, blob, settle, along, quat, M4 } from './food.js';
const TAU=PI*2;
/** Like food.js Batch, but keeps texture positions so sugar can sparkle. */
export class Bin{constructor(){this.p=[];this.n=[];this.c=[];this.u=[];this.i=[]}
 add(g,m,col){const P=g.attributes.position,N=g.attributes.normal,K=g.attributes.color,b=this.p.length/3,v=new V,q=new V,nm=new T.Matrix3().getNormalMatrix(m),c=C(col||'#fff'),o=R();
  for(let k=0;k<P.count;k++){v.fromBufferAttribute(P,k);q.fromBufferAttribute(N,k);const a=Math.abs(q.x),d=Math.abs(q.y),e=Math.abs(q.z);this.u.push(...(a>d&&a>e?[v.y,v.z]:d>e?[v.x,v.z]:[v.x,v.y]).map(t=>t*.42+o));
   v.applyMatrix4(m);this.p.push(v.x,v.y,v.z);q.applyMatrix3(nm).normalize();this.n.push(q.x,q.y,q.z);K?this.c.push(K.getX(k)*c.r,K.getY(k)*c.g,K.getZ(k)*c.b,1):this.c.push(c.r,c.g,c.b,1)}
  if(g.index)for(let k=0;k<g.index.count;k++)this.i.push(g.index.getX(k)+b);else for(let k=0;k<P.count;k++)this.i.push(k+b)}
 mesh(m){const g=new T.BufferGeometry;for(const [k,a,n] of [['position',this.p,3],['normal',this.n,3],['color',this.c,4],['uv',this.u,2]])g.setAttribute(k,new T.Float32BufferAttribute(a,n));g.setIndex(this.i);m.vertexColors=true;return new T.Mesh(g,m)}}
let sugN,sugC;const sug=()=>{sugN=sugN||normalFrom(1024,1024,(g,w,h)=>noise(g,w,h,[[26000,2,5,.75]]),2.6);sugN.wrapS=sugN.wrapT=T.RepeatWrapping;sugC=sugC||canvas(1024,1024,(g,w,h)=>{g.fillStyle='#e6e6e6';g.fillRect(0,0,w,h);for(let i=0;i<15000;i++){g.fillStyle=R()<.55?`rgba(255,255,255,${.4+.6*R()})`:`rgba(150,150,150,${.35*R()})`;g.fillRect(R()*w,R()*h,rr(2,6),rr(2,6))}});sugC.wrapS=sugC.wrapT=T.RepeatWrapping;return {normalMap:sugN,map:sugC}};
export const MATS={
 gloss:()=>mat({roughness:.3,clearcoat:1,clearcoatRoughness:.08}),satin:()=>mat({roughness:.5,clearcoat:.25,clearcoatRoughness:.35}),matte:()=>mat({roughness:.85}),
 sugar:()=>mat({roughness:.55,...sug()}),metal:()=>mat({roughness:.22,metalness:1}),
 gum:c=>{const k=C(c);return mat({color:k,roughness:.2,clearcoat:1,clearcoatRoughness:.05,emissive:k,emissiveIntensity:.1,sheen:.4,sheenColor:k,sheenRoughness:.4})}};
// puffy shape from an outline: r(angle) = distance to the edge
export function puff(r,h=.5,{n=72,m=9,pow=2.4,flat=.75}={}){const pos=[],idx=[];const N=n*2;for(const s of [1,-1])for(let j=0;j<=m;j++)for(let i=0;i<n;i++){const a=i/n*TAU,t=Math.sin(j/m*PI/2),q=r(a)*t;pos.push(Math.cos(a)*q,Math.sin(a)*q,s*h*(s<0?flat:1)*Math.pow(Math.max(0,1-Math.pow(t,pow)),1/2))}
 const W=(m+1)*n;for(let s=0;s<2;s++)for(let j=0;j<m;j++)for(let i=0;i<n;i++){const o=s*W,a=o+j*n+i,b=o+j*n+(i+1)%n,c=a+n,d=b+n;s?idx.push(a,b,c,b,d,c):idx.push(a,c,b,b,c,d)}
 // the two rims are the same points: join them so the edge is smooth and closed
 for(let k=0;k<idx.length;k++)if(idx[k]>=W+m*n)idx[k]-=W;const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g}
const union=L=>a=>{let r=.05;const x=Math.cos(a),y=Math.sin(a);for(const [cx,cy,q] of L){const b=x*cx+y*cy,d=b*b-(cx*cx+cy*cy-q*q);if(d>0)r=Math.max(r,b+Math.sqrt(d))}return r};
const soft=(f,w=.09)=>a=>{let s=0;for(let k=-4;k<=4;k++)s+=f(a+k*w/4);return s/9};
export const OUT={bear:soft(union([[.78,0,.4],[1.02,.52,.21],[1.02,-.52,.21],[0,0,.56],[-.25,0,.6],[.3,.55,.24],[.3,-.55,.24],[-.8,.4,.29],[-.8,-.4,.29]]),.07),
 heart:soft(union([1,-1].flatMap(y=>Array.from({length:22},(_,i)=>{const t=i/21;return [.34-1.2*t,y*.4*(1-t),.5-.36*t]}))),.05),
 flower:a=>.78+.2*Math.cos(a*6),star:soft(a=>{const k=((a/TAU*5)%1+1)%1;return .52+.5*Math.pow(Math.abs(k*2-1),1.15)},.16),drop:soft(union(Array.from({length:22},(_,i)=>{const t=i/21;return [-.2+1.15*t,0,.68-.58*t]})),.08)};
const merge=(...L)=>{const b=new Bin;for(const [g,m,c] of L)b.add(g,m||new T.Matrix4(),c);const x=new T.BufferGeometry;for(const [k,a,n] of [['position',b.p,3],['normal',b.n,3],['color',b.c,4]])x.setAttribute(k,new T.Float32BufferAttribute(a,n));x.setIndex(b.i);return x};
const I=quat(0,0,0),tube=(pts,r,n=40,k=10)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new V(...p))),n,r,k);
const G={};const geo=(k,f)=>G[k]=G[k]||f();
const tint=(g,f)=>{const p=g.attributes.position,c=[];for(let k=0;k<p.count;k++){const q=C(f(p.getX(k),p.getY(k),p.getZ(k)));c.push(q.r,q.g,q.b,1)}g.setAttribute('color',new T.Float32BufferAttribute(c,4));return g};
/** name -> {s size, h half length, r radius, put(world,matrix,colour)} */
const W1='#fffaf0';
export const S={
 ball:{h:.02,r:1,g:()=>geo('ball',()=>new T.SphereGeometry(1,22,14)),m:'satin'},
 brick:{h:.45,r:.62,g:()=>geo('brick',()=>new RoundedBoxGeometry(2,1.25,1.15,3,.24)),m:'sugar'},
 blox:{h:.45,r:.62,g:()=>geo('blox',()=>{const L=[[new RoundedBoxGeometry(2,1.05,.95,2,.1)]];for(const x of [-.5,.5])for(const y of [-.26,.26])L.push([new T.CylinderGeometry(.19,.2,.24,14),M4([x,y,.55],quat(PI/2,0,0))]);return merge(...L)}),m:'satin'},
 berry:{h:.15,r:.72,g:()=>geo('berry',()=>{const L=[],s=new T.SphereGeometry(1,9,7);for(const [x,q,n] of [[.72,.05,1],[.55,.4,6],[.2,.6,9],[-.18,.66,10],[-.52,.55,9]])for(let i=0;i<n;i++){const a=(i+x)/n*TAU;L.push([s,M4([x,Math.cos(a)*q,Math.sin(a)*q],I,[.24,.24,.24])])}L.push([new T.SphereGeometry(1,18,12),M4([0,0,0],I,[.72,.68,.68])]);return merge(...L)}),gum:1,d:.5},
 bear:{h:.5,r:.5,g:()=>geo('bear',()=>merge([puff(OUT.bear,.42)],[new T.SphereGeometry(1,16,10),M4([.74,0,.34],I,[.2,.2,.15])],[new T.SphereGeometry(1,18,12),M4([-.12,0,.22],I,[.42,.38,.3])])),gum:1,d:.5},
 heart:{h:.2,r:.62,g:()=>geo('heart',()=>puff(OUT.heart,.5)),gum:1,d:.5},star:{h:.2,r:.6,g:()=>geo('star',()=>puff(OUT.star,.42)),gum:1,d:.5},
 worm:{h:1.05,r:.36,g:()=>geo('worm',()=>merge([tube([[-1.7,.1,0],[-1.1,-.35,.1],[-.4,.3,0],[.05,.12,0]],.3)],[new T.SphereGeometry(.3,12,8),M4([-1.7,.1,0],I)])),g2:()=>geo('worm2',()=>merge([tube([[.0,.14,0],[.6,-.3,.12],[1.2,.3,0],[1.7,-.05,0]],.3)],[new T.SphereGeometry(.3,12,8),M4([1.7,-.05,0],I)])),gum:1,d:.4},
 ring:{h:.36,r:.58,g:()=>geo('ring',()=>{const g=new T.TorusGeometry(.68,.36,14,34);return tint(g,(x,y,z)=>z>.04?'#ffffff':'#fff')}),m:'sugar'},
 bean:{h:.45,r:.55,g:()=>geo('bean',()=>merge([tube([[-.55,-.12,0],[-.2,.08,0],[.2,.08,0],[.55,-.12,0]],.5,16,16)],[new T.SphereGeometry(.5,16,12),M4([-.55,-.12,0],I)],[new T.SphereGeometry(.5,16,12),M4([.55,-.12,0],I)])),m:'gloss'},
 cream:{h:.45,r:.55,g:()=>geo('cream',()=>blob(26,24,d=>({p:[d.x*1.05,d.y*.62,d.z*.6],c:d.x>.02?C('#ffffff'):C('#fff')}))),m:'gloss'},
 mallow:{h:.5,r:.56,g:()=>geo('mallow',()=>blob(40,30,(d,a,v)=>{const x=Math.sign(d.x)*Math.pow(Math.abs(d.x),.45)*1.05,q=Math.pow(1-Math.pow(Math.abs(d.x),5),.4),t=a+x*1.7,r=q*(.52+.09*Math.cos(t*4));return {p:[x,Math.cos(a)*r,Math.sin(a)*r],c:C(Math.cos(t*2)>0?'#ffffff':'#ffb9d3')}})),m:'matte'},
 belt:{h:1.3,r:.42,g:()=>geo('belt',()=>{const n=60,m=16,pos=[],idx=[],col=[],K=['#e8203c','#ff8a1e','#ffd21e','#36b24a','#2b8fe0'].map(C);for(const s of [1,-1])for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const x=lerp(-1.9,1.9,i/n),y=lerp(-.55,.55,j/m);pos.push(x,y,.2*Math.sin(x*3.2)+s*.05*(j%m?1:.2));const c=K[Math.min(4,Math.floor(j/m*5))];col.push(c.r,c.g,c.b,1)}
   const q=(n+1)*(m+1);for(let s=0;s<2;s++)for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=s*q+i*(m+1)+j,b=a+m+1;s?idx.push(a,a+1,b,b,a+1,b+1):idx.push(a,b,a+1,a+1,b,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,4));g.setIndex(idx);g.computeVertexNormals();return g}),m:'sugar',two:1},
 wrap:{h:.6,r:.6,g:()=>geo('wrap',()=>blob(60,34,(d,a)=>{const x=d.x;const u=x*1.75,b=Math.abs(u);let r;if(b<.8)r=.6*Math.sqrt(1-Math.pow(b/.86,2)*.86);else{const t=(b-.8)/.95;r=.2+.62*Math.pow(t,.8)}const f=b>.75?(1+.22*Math.sin(a*9)*Math.min(1,(b-.75)*2)):1,z=b>.95?.42:1;const e=Math.min(1,(1-Math.abs(x))*30);return {p:[u,Math.cos(a)*r*f*e,Math.sin(a)*r*f*z*e],c:C(b<.7&&Math.sin(a*3+u*2.4)>.35?'#ffffff':'#fff')}})),m:'gloss'},
 humbug:{h:.25,r:.7,g:()=>geo('humbug',()=>blob(112,72,(d,a)=>{const p=v=>Math.sign(v)*Math.pow(Math.abs(v),.7),t=Math.atan2(d.y,d.x)+Math.hypot(d.x,d.y)*.9;return {p:[p(d.x)*.86,p(d.y)*.86,d.z*.58],c:C(Math.sin(t*6)>0?'#fffaf0':'#fff')}})),m:'gloss'},
 pebble:{h:.25,r:.66,g:()=>geo('pebble'+Math.floor(R()*5),()=>{const o=R()*50;return blob(20,14,d=>{const f=1+.35*fbm(d.x*1.6+o,d.y*1.6,d.z*1.6,2);return {p:[d.x*.95*f,d.y*.68*f,d.z*.62*f]}})}),m:'gloss'}};
// second colour of two-colour sweets, painted into the shape
const twoTone=(k,test,a,b)=>geo(k+a+b,()=>{const g=S[k].g().clone();return tint(g,(x,y,z)=>test(x,y,z)?a:b)});
export class World{constructor(){this.b=new Map}bin(k,f){let e=this.b.get(k);if(!e)this.b.set(k,e={b:new Bin,f});return e.b}
 put(k,p,q,s,col){const d=S[k],m=M4(p,q,[s,s,s]);const cols=Array.isArray(col)?col:[col];
  if(d.gum){this.bin('gum'+cols[0],()=>MATS.gum(cols[0])).add(d.g(),m);if(d.g2){const c=cols[1]||cols[0];this.bin('gum'+c,()=>MATS.gum(c)).add(d.g2(),m)}return}
  const g=k==='ring'?twoTone('ring',(x,y,z)=>z>0,cols[0],cols[1]||cols[0]):k==='cream'?twoTone('cream',x=>x>0,cols[0],W1):k==='humbug'?twoTone('humbug',(x,y)=>Math.sin((Math.atan2(y,x)+Math.hypot(x,y))*6)>0,cols[0],cols[1]||W1):k==='wrap'?twoTone('wrap',(x,y,z)=>Math.abs(x)<.72&&Math.sin(Math.atan2(z,y)*3+x*2.4)>.35,cols[1]||W1,cols[0]):d.g();
  this.bin(d.m,MATS[d.m]).add(g,m,['ring','cream','humbug','wrap','mallow','belt'].includes(k)?null:cols[0])}
 to(S){for(const e of this.b.values())S.add(e.b.mesh(e.f()))}}
/** Drop sweets into a box and let them come to rest. mix=[[shape,size,colours,weight]] */
export function heap(w,{x=0,y=0,z=0,W=1.5,D=1.5,n=90,mix,top=5,steps=240,keep=()=>true,flat=.55}){const L=[],tot=mix.reduce((a,m)=>a+(m[3]||1),0),cell=n;for(let i=0;i<n;i++){let t=R()*tot,m=mix.find(m=>(t-=(m[3]||1))<=0)||mix[0];const d=S[m[0]],a=R()*TAU,e=rr(-.3,.3);L.push({m,p:new V(rr(-W,W)*.85,.4+i/n*top,rr(-D,D)*.85),d:new V(Math.cos(a),e,Math.sin(a)).normalize(),h:d.h*m[1],r:d.r*m[1]*.86})}
 const out=settle(L,(v,r)=>{if(v.y<r)v.y=r;v.x=Math.min(W-r*.4,Math.max(-W+r*.4,v.x));v.z=Math.min(D-r*.4,Math.max(-D+r*.4,v.z))},{steps,iters:5,g:.0022});
 for(const o of out)if(keep(o.p,o.r,Math.abs(o.d.y)*o.h))w.put(o.m[0],[o.p.x+x,o.p.y+y,o.p.z+z],along(o.d,R()<flat?rr(-PI/2-.5,-PI/2+.5):R()*7),o.m[1],pick(o.m[2]));return out}
export function lolly(w,{p=[0,0],a=0,r=.62,L=2.2,color='#e8506a',kind=0}){const q=quat(0,0,a),at=(x,y,z)=>{const v=new V(x,y,z).applyQuaternion(q);return [v.x+p[0],v.y+p[1],v.z]};
 w.bin('stick',()=>mat({roughness:.55})).add(new T.CylinderGeometry(.045,.045,L,14),M4(at(0,L/2,0),q),'#fff6ee');
 const top=[...at(0,L+r*.7,0)];if(kind===1){const g=blob(220,130,(d,b)=>{const t=Math.atan2(d.y,d.x)+Math.hypot(d.x,d.y)*3.2;return {p:[d.x*r,d.y*r,d.z*r*.42],c:C(Math.sin(t*5)>0?color:'#fff6ea')}});w.bin('gloss',MATS.gloss).add(g,M4(top,q));return}
 const g=lathe(prof([[0,-.42],[.8,-.36,.42],[.9,-.09,.05],[1,-.07,.06],[1,.07,.06],[.9,.09,.05],[.8,.36,.42],[0,.42]],12),96);g.computeVertexNormals();
 w.bin('gum'+color+'L',()=>MATS.gum(color)).add(g,M4(top,q.clone().multiply(quat(PI/2,0,0)),[r,r,r]))}
export { quat, M4, pick, along };
