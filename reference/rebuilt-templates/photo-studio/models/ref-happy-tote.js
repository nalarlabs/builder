// Soft bags in plain white cloth. Every mesh carries userData {o: object name, t: 'main'|'strap'|'zip'|'tag'|'metal'|'keep'} so prints can be laid over the finished light later.
import {T,mat,mesh,normalFrom,noise} from '../kit.js';
const PI=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)},lerp=(a,b,t)=>a+(b-a)*t;
const hs=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
export const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*f*(f*(f*6-15)+10),v=g*g*g*(g*(g*6-15)+10);return lerp(lerp(hs(i,j),hs(i+1,j),u),lerp(hs(i,j+1),hs(i+1,j+1),u),v)};
export const fbm=(x,y)=>vn(x,y)*.55+vn(x*2.1+7,y*2.1+3)*.28+vn(x*4.3+1,y*4.3+9)*.17;
const ridge=(x,y,p=3)=>Math.pow(1.03-Math.sqrt((2*vn(x,y)-1)**2+.0036),p);
/** thin-nylon creases: long soft folds plus small sharp ones */
export const crease=(x,y,s=0)=>{const a=fbm(x*1.3+s,y*1.3)*2.4,b=fbm(x*1.1,y*1.4+s)*2.4;return ridge(x*1.7+a+s,y*1.5+b,4)*.6+ridge(x*3.6-b,y*3.1+a+s,4)*.34+ridge(x*7.5+a*2,y*7+b*2+s,3)*.13};
let grain,web;const nylon=()=>{if(!grain){grain=normalFrom(1024,1024,(g,w,h)=>{noise(g,w,h,[[2600,2,9,.16],[500,8,40,.12]]);g.globalAlpha=.10;for(let i=0;i<w;i+=8){g.fillStyle=i%16?'#fff':'#000';g.fillRect(i,0,2,h);g.fillRect(0,i,w,2)}},1.1);grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(2.4,2.4)}return grain};
const webbing=()=>{if(!web){web=normalFrom(256,256,(g,w,h)=>{g.fillStyle='#777';g.fillRect(0,0,w,h);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const v=(x+y)%2?200:70;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x*16,y*16,14,14)}},1.4);web.wrapS=web.wrapT=T.RepeatWrapping;web.repeat.set(8,8)}return web};
let CL,WB,ZP,MT;export const M={
 get cloth(){return CL||(CL=mat({color:'#dedede',roughness:.5,normalMap:nylon(),sheen:.3,sheenRoughness:.5,sheenColor:new T.Color('#fff'),side:T.DoubleSide}))},
 get web(){return WB||(WB=mat({color:'#dedede',roughness:.6,normalMap:webbing(),side:T.DoubleSide}))},
 get zip(){return ZP||(ZP=mat({color:'#dedede',roughness:.4,side:T.DoubleSide}))},
 get metal(){return MT||(MT=mat({color:'#c9cbcc',metalness:1,roughness:.25}))}};
const tagd=(m,o,t)=>{m.userData={o,t};return m};
/** A stuffed cloth shape seen from the front. L/R(y): outer sides. scoop:{y,x(y)} opens the top in the middle (vest shape, horns of a half moon).
 T: thickness, r: how far the edge takes to swell, top:true keeps the top edge open, seams:[[x1,y1,x2,y2]] pulled-in stitch lines, extra(x,y): own shape */
export function puff(o,{y0,y1,L,R,scoop,T:th=.2,r=.35,top=false,wr=.03,seed=0,seams=[],extra=()=>0,shift=()=>[0,0],nu=90,nv=190,back=.6,t='main',uv=1}){
 const G=new T.Group(),out=[],n=170;for(let i=0;i<=n;i++){const y=lerp(y0,y1,.5-.5*Math.cos(PI*i/n));out.push([L(y),y],[R(y),y]);if(scoop&&y>=scoop.y){const x=scoop.x(y);out.push([-x+(scoop.c||0),y],[x+(scoop.c||0),y])}}
 for(let i=0;i<=80;i++){const k=i/80;out.push([lerp(L(y0),R(y0),k),y0]);if(!top){if(scoop){const x=scoop.x(y1),c=scoop.c||0;out.push([lerp(L(y1),c-x,k),y1],[lerp(c+x,R(y1),k),y1])}else out.push([lerp(L(y1),R(y1),k),y1])}}
 const ds=new Float32Array(out.length),D=(x,y)=>{let d=9;for(let i=0;i<out.length;i++){const e=ds[i]=Math.hypot(out[i][0]-x,out[i][1]-y);if(e<d)d=e}if(d<.004)return d;let a=0,b=0;const k=9/(d+.05);for(let i=0;i<out.length;i++){const w=Math.exp(-k*(ds[i]-d));a+=w*ds[i];b+=w}return lerp(d,a/b,.5)*(.9+.1*Math.min(1,d/.1))};
 const seam=(x,y)=>{let h=0;for(const[a,b,c,d,k=.02]of seams){const dx=c-a,dy=d-b,q=cl(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)),e=Math.hypot(x-a-dx*q,y-b-dy*q);h-=k*Math.exp(-((e/.018)**2))+k*.5*Math.exp(-((e/.07)**2))*(.6+.8*vn((a+dx*q)*14,(b+dy*q)*14))}return h};
 const prof=d=>{const q=cl(d/r);return Math.sqrt(Math.max(0,1-(1-q)*(1-q)))};
 const build=(xa,xb,f)=>{const P=[],U=[],I=[],mu=f>0?nu:20,mv=nv;for(let j=0;j<=mv;j++){const y=lerp(y0,y1,.5*(j/mv)+.5*(.5-.5*Math.cos(PI*j/mv)));for(let i=0;i<=mu;i++){const k=i/mu,x=lerp(xa(y),xb(y),scoop&&f>0?k:.4*k+.6*(.5-.5*Math.cos(PI*k)));const d=D(x,y),p=prof(d);let z;
   if(f>0){const pk=(1-ss(0,.12,d))*.5+1;z=th*p*(.86+.28*fbm(x*1.6+seed,y*1.6))+wr*p*(crease(x+seed*3.1,y+seed,seed)-.3)*1.7*Math.min(1,.35+p)+wr*.35*(1-ss(0,.10,d))*Math.sin((x*17+y*23)+4*vn(x*6,y*6))*ss(0,.02,d)*pk+seam(x,y)*p+extra(x,y)*p}else z=-th*back*p-.002;
   const[sx,sy]=shift(x,y);P.push(x+sx,y+sy,z);const w=.05;U.push((x+w*(fbm(x*2+seed,y*2)-.5)+seed*.37)*uv,(y+w*(fbm(x*2,y*2+5+seed)-.5)+seed*.21)*uv)}}
  for(let j=0;j<mv;j++)for(let i=0;i<mu;i++){const a=j*(mu+1)+i,b=a+mu+1;f>0?I.push(a,a+1,b,a+1,b+1,b):I.push(a,b,a+1,a+1,b,b+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();G.add(tagd(mesh(g,M.cloth),o,t));return g};
 for(const f of[1,-1]){if(scoop){const c=scoop.c||0,x=y=>y<scoop.y?0:scoop.x(y);const a=build(L,y=>c-x(y),f).attributes,b=build(y=>c+x(y),R,f).attributes;if(f>0)for(let j=0;j<=nv;j++){const p=j*(nu+1)+nu,q=j*(nu+1);if(a.position.getY(p)>scoop.y)break;const v=new T.Vector3().fromBufferAttribute(a.normal,p).add(new T.Vector3().fromBufferAttribute(b.normal,q)).normalize();a.normal.setXYZ(p,v.x,v.y,v.z);b.normal.setXYZ(q,v.x,v.y,v.z)}}else build(L,R,f)}
 // joins the two sides of a split shape: same height on both sides of the line, so smooth the normals there
 return G}
/** strap or handle along points; w half width, b half thickness, ruche: gathered cloth, flat: webbing */
export function strap(o,pts,{w=.05,b=.018,ruche=0,t='strap',n=260,face=[0,0,1],seed=1,web:wb=false,uv=1}={}){const C=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),false,'centripetal');C.arcLengthDivisions=600;const len=C.getLength(),P=[],U=[],I=[],m=28,F=new T.Vector3(...face);
 for(let j=0;j<=n;j++){const s=j/n,p=C.getPointAt(s),d=C.getTangentAt(s),side=new T.Vector3().crossVectors(d,F).normalize(),up=new T.Vector3().crossVectors(side,d).normalize();for(let i=0;i<=m;i++){const a=i/m*2*PI,ca=Math.cos(a),sa=Math.sin(a),e=wb?.35:.8,x=Math.sign(ca)*Math.pow(Math.abs(ca),e),y=Math.sign(sa)*Math.pow(Math.abs(sa),wb?.5:.9);
  const k=1+ruche*(.5*ridge(s*len*9+seed+ca*.6,a*.9+seed,2)-.2+.35*(vn(s*len*26+seed,a*1.3)-.5)),q=p.clone().addScaledVector(side,x*w*k).addScaledVector(up,y*b*k);P.push(q.x,q.y,q.z);U.push((a/(2*PI)*(w+b)*4+seed*.3)*uv,s*len*uv)}}
 for(let j=0;j<n;j++)for(let i=0;i<m;i++){const a=j*(m+1)+i,c=a+m+1;I.push(a,a+1,c,a+1,c+1,c)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return tagd(mesh(g,wb?M.web:M.cloth),o,t)}
export const arc=(x1,y1,x2,y2,h,z=0,n=14,pow=.62,lean=0)=>Array.from({length:n+1},(_,i)=>{const k=i/n,s=Math.sin(PI*k);return[lerp(x1,x2,.5-.5*Math.sign(Math.cos(PI*k))*Math.pow(Math.abs(Math.cos(PI*k)),1.0))+lean*s,lerp(y1,y2,k)+h*Math.pow(s,pow),z]});
const box=(o,t,w,h,d,p,r=[0,0,0])=>{const g=new T.BoxGeometry(w,h,d);return tagd(mesh(g,t==='metal'?M.metal:M.zip,p,r),o,t)};
export const label=(o,x,y,z,s=1,rz=0)=>{const g=new T.PlaneGeometry(.17*s,.075*s);return tagd(mesh(g,M.zip,[x,y,z],[0,0,rz]),o,'tag')};
const rr=(w,h,r,y0=0)=>y=>{const a=y-y0,b=y0+h-y;if(a<r)return w-r+Math.sqrt(Math.max(0,r*r-(r-a)**2));if(b<r)return w-r+Math.sqrt(Math.max(0,r*r-(r-b)**2));return w};
const put=(...a)=>{const G=new T.Group();a.forEach(x=>G.add(x));return G};

/** thin shopping bag with two loop handles. full: how stuffed */
export function shopper(o,{full=.12,seed=1,W=.62,H=1.95,wr=.04,hang=false}={}){const yb=1.18,bot=rr(W,9,hang?.34:.10),L=y=>{const k=ss(yb-.15,yb+.32,y),q=lerp(bot(y),W*.93,k)-(hang?.20*ss(yb-.75,yb+.5,y)*W:0);return q+.012*(vn(y*7,seed)-.5)+(hang?.05*Math.sin(PI*cl(y/1.0)):0)};
 const inn=y=>{const k=cl((y-yb)/.62);return (hang?.30:.355)*Math.pow(k,.42)*(1-.10*ss(1.75,1.95,y))-(hang?.05*ss(1.2,1.9,y):0)};
 const pull=hang?(x,y)=>[-x*.93*Math.pow(ss(yb-.1,H,y),1.3)+Math.sign(x)*.012*ss(yb,H,y),0]:()=>[0,0];
 return put(puff(o,{y0:0,y1:H,L:y=>-L(y)+(hang?0:.015*Math.sin(y*5+seed)),R:y=>L(y),scoop:{y:yb,x:inn},T:full,r:hang?.42:.14,wr,seed,shift:pull,extra:(x,y)=>(hang?.055:.02)*ss(yb-.7,yb+.1,y)*Math.sin(x*34+3*vn(x*4,y*3)+seed)*(1-ss(yb+.3,H,y)*.5),uv:1}),label(o,W-.17,.9,full+.05,.9,PI/2))}
/** half-moon bag with a long strap. path: strap points */
export function moon(o,{W=.80,H=1.02,T:th=.22,seed=2,path,wide=.05,wr=.035,buckle}={}){const top=H,yb=H*.70,side=y=>{const k=cl(y/H);return W*Math.pow(Math.sin(PI*.5*Math.pow(cl(k*1.06+.0),.52)),.9)*(1-.10*ss(.8,1,k))};
 const inn=y=>W*.86*Math.pow(cl((y-yb)/(top-yb)),.55);const G=put(puff(o,{y0:0,y1:top,L:y=>-side(y),R:side,scoop:{y:yb,x:inn},T:th,r:.34,wr,seed,seams:[[-W*.55,yb-.05,W*.55,yb-.05,.014]]}));
 // zip band along the opening
 G.add(strap(o,Array.from({length:17},(_,i)=>{const k=i/8-1,x=k*W*.80;return[x,yb+(top-yb)*Math.pow(Math.abs(k)*.93,1/.55)-.012,.05+th*.28*(1-k*k)]}),{w:.016,b:.012,t:'zip',n:120}));
 if(path)G.add(strap(o,path,{w:wide,b:.014,web:true,seed}));G.add(label(o,W*.36,.42*H,th+(wr>.04?.10:.07),1,.12));if(buckle)for(const[x,y,z,r]of buckle)G.add(ring(o,x,y,z,r));return G}
const ring=(o,x,y,z,r=0,w=.07)=>{const g=new T.TorusGeometry(w,.013,14,40);const m=tagd(mesh(g,M.metal,[x,y,z],[0,0,r]),o,'metal');m.scale.set(1,.62,1);return m};
/** padded tote: wide top, gathered handles */
export function cloud(o,{W=.78,Wb=.56,H=.98,T:th=.3,seed=3,drop=.92,wr=.035,handle='main'}={}){const S=y=>{const c=rr(0,9,.13)(y)-0;return lerp(Wb,W,Math.pow(y/H,.85))+c+.012*Math.sin(y*7+seed)};
 const G=put(puff(o,{y0:0,y1:H,L:y=>-S(y),R:S,T:th,r:.24,wr,seed,seams:[[-W*.42,H,-Wb*.72,0,.03],[W*.42,H,Wb*.72,0,.03],[-W*.40,H*.60,W*.40,H*.60,.02]],extra:(x,y)=>-.10*ss(H*.8,H,y)}));
 for(const z of[-.10,.10])G.add(strap(o,arc(-W*.42,H*.90,W*.42,H*.90,drop+(z<0?.05:0),z+.06,18,.55),{w:.052,b:.046,ruche:.55,t:handle,seed:seed+z*9,uv:1}));
 G.add(strap(o,[[-W*.86,H-.025,.10],[0,H-.035,.20],[W*.86,H-.025,.10]],{w:.014,b:.012,t:'zip',n:60}));G.add(label(o,W*.62,H*.70,th*.95+.05,1));return G}
/** zipped pouch, standing */
export function pouch(o,{W=.55,H=.55,T:th=.2,seed=4,loop=-1,wr=.022}={}){const S=y=>W*lerp(.84,1,Math.pow(y/H,.8))-(1-Math.sqrt(1-(1-cl(y/.07))**2))*.07;const G=put(puff(o,{y0:0,y1:H,L:y=>-S(y),R:S,T:th,r:.26,wr,seed,nu:80,nv:110,seams:[[-W,H*.90,W,H*.90,.014]],extra:(x,y)=>-.07*ss(H*.55,H,y)}));
 G.add(strap(o,[[-W*.99,H-.012,0],[0,H-.006,.03],[W*.99,H-.012,0]],{w:.018,b:.03,t:'zip',n:60}));G.add(strap(o,[[loop*W*.96,H-.02,.02],[loop*(W+.07),H-.03,.03],[loop*(W+.085),H-.09,.03],[loop*(W+.03),H-.10,.02],[loop*W*.95,H-.06,.02]],{w:.018,b:.008,t:'strap',n:60}));G.add(label(o,W*.66,H*.24,th*.8+.05,.75));return G}
/** weekend bag with webbing handles and pockets */
export function duffle(o,{W=.92,H=.78,T:th=.36,seed=5,drop=.62,long=true,wr=.032,pocket=true}={}){const S=rr(W,H,.20),px=W*.46,G=put(puff(o,{y0:0,y1:H,L:y=>-S(y),R:S,T:th,r:.30,wr,seed,seams:[[-W,H*.86,W,H*.86,.016],...(pocket?[[-px,H*.62,px,H*.62,.022]]:[])]}));const zf=(y)=>th*.98+.045-.13*ss(H*.72,H,y);
 G.add(strap(o,[[-px,.02,zf(0)-.16],[-px,.16,zf(0)],[-px,H*.5,zf(0)+.01],[-px,H*.82,zf(H*.82)],...arc(-px,H*.92,px,H*.92,drop,.20,14,.55).slice(1,-1),[px,H*.82,zf(H*.82)],[px,H*.5,zf(0)+.01],[px,.16,zf(0)],[px,.02,zf(0)-.16]],{w:.047,b:.012,web:true,n:420}));
 G.add(strap(o,arc(-px,H*.9,px,H*.9,drop+.06,-.16,14,.55),{w:.047,b:.012,web:true}));G.add(strap(o,[[-W*.90,H*.955,.10],[0,H*.985,.13],[W*.90,H*.955,.10]],{w:.018,b:.014,t:'zip',n:60}));
 if(long)G.add(strap(o,[[-W*.99,H*.70,.05],[-W-.09,H*.52,.12],[-W-.06,.20,.30],[-W*.72,.035,.62],[-W*.1,.022,.74],[W*.5,.022,.68],[W*.92,.035,.52],[W+.10,.22,.26],[W+.09,H*.52,.10],[W*.99,H*.70,.05]],{w:.04,b:.011,web:true,n:420,face:[0,.6,1]}));for(const s of[-1,1])G.add(ring(o,s*(W+.01),H*.72,.06,PI/2,.055));G.add(label(o,0,H*.74,th+.055,1.05));return G}
/** boxy travel bag with outer pockets and long gathered handles */
export function carry(o,{W=.74,H=.98,T:th=.34,seed=6,drop=.86,wr=.034}={}){const S=rr(W,H,.10),G=put(puff(o,{y0:0,y1:H,L:y=>-S(y),R:S,T:th,r:.20,wr,seed,seams:[[-W,H*.80,W,H*.80,.018],[-W*.95,H*.52,W*.95,H*.52,.03],[-W*.34,0,-W*.34,H*.52,.026],[W*.34,0,W*.34,H*.52,.026]],extra:(x,y)=>.05*ss(H*.54,H*.50,y)}));
 for(const z of[.24,-.14])G.add(strap(o,arc(-W*.46,H*.86,W*.46,H*.86,drop+(z<0?.07:0),z,18,.6,z<0?.02:0),{w:.05,b:.036,ruche:.45,t:'main',seed:seed+z}));G.add(strap(o,[[-W*.93,H-.02,.10],[0,H-.02,.15],[W*.93,H-.02,.10]],{w:.02,b:.016,t:'zip',n:60}));G.add(label(o,W*.66,H*.44,th+.11,.95));return G}
/** small roll bag with one tall handle */
export function roll(o,{W=.80,H=.52,T:th=.25,seed=7,drop=1.0}={}){const S=rr(W,H,.16),G=put(puff(o,{y0:0,y1:H,L:y=>-S(y),R:S,T:th,r:.24,wr:.024,seed,nv:130,seams:[[-W,H*.82,W,H*.82,.014],[-W*.86,0,-W*.86,H,.02],[W*.86,0,W*.86,H,.02]]}));G.add(strap(o,arc(-W*.93,H*.76,W*.93,H*.76,drop,.03,18,.78),{w:.030,b:.026,ruche:.4,t:'main',seed}));G.add(strap(o,[[-W*.8,H-.02,.08],[0,H-.02,.12],[W*.8,H-.02,.08]],{w:.016,b:.014,t:'zip',n:60}));for(const s of[-1,1])G.add(ring(o,s*W*.94,H*.74,.06,0,.05));G.add(label(o,W*.60,H*.30,th+.05,.8));return G}
/** soft bucket with a knotted strap */
export function bucket(o,{W=.60,H=.98,T:th=.36,seed=8}={}){const S=y=>lerp(W,W*.70,ss(.35*H,H,y))-(1-Math.sqrt(1-(1-cl(y/.20))**2))*.2;const G=put(puff(o,{y0:0,y1:H,L:y=>-S(y),R:S,T:th,r:.36,wr:.034,seed,extra:(x,y)=>.035*Math.sin(x*42+4*vn(x*5,y*3))*ss(H*.45,H*.86,y)}));G.add(strap(o,[[-W*.70,H*.86,.12],[0,H*.845,th*.95],[W*.70,H*.86,.12]],{w:.020,b:.018,t:'strap'}));G.add(strap(o,[[.02,H*.85,th*.95],[.10,H*.60,th+.07],[.06,H*.42,th+.10]],{w:.016,b:.014}));G.add(strap(o,[[-.02,H*.85,th*.95],[-.08,H*.64,th+.07],[-.03,H*.50,th+.10]],{w:.016,b:.014}));G.add(strap(o,arc(-W*.62,H*.88,W*.62,H*.88,.92,.02,18,.6),{w:.05,b:.034,ruche:.5,t:'main',seed}));G.add(label(o,W*.40,H*.26,th+.05,.9));return G}
/** quilted sleeve with a flap */
export function sleeve(o,{W=.60,H:hh=.98,seed=9}={}){const S=rr(W,hh,.09),q=[];for(let i=1;i<5;i++)q.push([-W,hh*.74*i/5,W,hh*.74*i/5,.016]);const G=put(puff(o,{y0:0,y1:hh,L:y=>-S(y),R:S,T:.10,r:.12,wr:.012,seed,seams:q}));const F=puff(o,{y0:hh*.70,y1:hh+.02,L:y=>-W*.985+.10*ss(hh*.80,hh*.70,y),R:y=>W*.985-.10*ss(hh*.80,hh*.70,y),T:.055,r:.07,wr:.012,seed:seed+.4,nv:80});F.position.z=.115;G.add(F);G.add(label(o,W*.62,hh*.77,.20,.9));return G}
/** big crumpled sheet that fills the picture */
export function sheet(o,{w=4.4,h=5.6,seed=11}={}){const n=460,P=[],U=[],I=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=(i/n-.5)*w,y=(j/n-.5)*h,a=fbm(x*.7+seed,y*.7)*2,z=.16*fbm(x*.8+3,y*.6+seed)+.12*ridge(x*.55+a,y*.35-a*.7,2.5)+.055*crease(x*.8,y*.8,seed);P.push(x,y,z);U.push(x+.10*fbm(x*1.2,y*1.2+3),y+.10*fbm(x*1.2+8,y*1.2))}
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,c=a+n+1;I.push(a,a+1,c,a+1,c+1,c)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return tagd(mesh(g,M.cloth),o,'main')}
export {box,ring,put,tagd};
