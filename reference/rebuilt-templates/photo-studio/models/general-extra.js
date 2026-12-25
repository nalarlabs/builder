// Products and props for the general shops (tidy-shelf, big-deal, corner-shop). Every function returns an object standing on y=0, front to +z. Colours are options.
import { T, RoundedBoxGeometry, R, rr, mat, mesh, lathe, prof, canvas, normalFrom, noise, text, SANS, stoneN, weave } from '../kit.js';
export const SLAB='"Superclarendon","Rockwell",serif', ROUND='"Arial Rounded MT Bold","Avenir Next",sans-serif';
const V=T.Vector3, PI=Math.PI, TAU=PI*2, sm=T.MathUtils.smoothstep, gauss=(x,s)=>Math.exp(-x*x/(s*s));
export const at=(S,o,x,y,z,ry=0,s=1)=>{const g=new T.Group();g.add(o);g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);S.add(g);return g};
export const rest=(o,y=0)=>{o.updateMatrixWorld(true);o.position.y+=y-new T.Box3().setFromObject(o,true).min.y;return o};
const tint=(c,k)=>'#'+new T.Color(c).convertLinearToSRGB().lerp(k<0?new T.Color(0,0,0):new T.Color(1,1,1),Math.abs(k)).convertSRGBToLinear().getHexString();
// Run fn while every canvas word `from` is written as `to` (the shared models print fixed brand lines).
export function reword(from,to,fn){const P=CanvasRenderingContext2D.prototype,f=P.fillText;P.fillText=function(s,...a){return f.call(this,s===from?to:s,...a)};try{return fn()}finally{P.fillText=f}}
// Same for words that are set letter by letter around a rim: to may be shorter than from.
export function reletter(from,to,fn){const P=CanvasRenderingContext2D.prototype,f=P.fillText,m=P.measureText;let i=0,j=0;const n=from.length;
 P.measureText=function(s){if(s.length>1||i>=n)return m.call(this,s);const c=to[i++];return c?m.call(this,c):{width:-9}};
 P.fillText=function(s,...a){if(s.length>1)return f.call(this,s,...a);const c=to[Math.floor(j++/2)%n];if(c)f.call(this,c,...a)};try{return fn()}finally{P.fillText=f;P.measureText=m}}
function grid(nu,nv,f,uvf=(u,v)=>[u,v],closeU=false){const pos=[],uv=[],idx=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=f(i/nu,j/nv);pos.push(p.x,p.y,p.z);uv.push(...uvf(i/nu,j/nv,p))}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;idx.push(a,b,c,b,d,c)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 if(closeU){const n=g.attributes.normal;for(let j=0;j<=nv;j++){const a=j*(nu+1),b=a+nu,v=new V(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}}return g}

// ---------- filled bags (the cloth-blowing idea of models/food.js, with flat side seams added) ----------
const hsh=(x,y,z)=>{let n=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(z,2147483647-1000003);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295};
function n3(x,y,z){const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=t=>t*t*(3-2*t),u=f(x-i),v=f(y-j),w=f(z-k);let r=0;
 for(let c=0;c<8;c++){const a=c&1,b=c>>1&1,d=c>>2&1;r+=hsh(i+a,j+b,k+d)*(a?u:1-u)*(b?v:1-v)*(d?w:1-w)}return r*2-1}
const fbm=(x,y,z,o=3)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*n3(x,y,z);x*=2.03;y*=2.03;z*=2.03;a*=.5}return s};

// ---- many small pieces merged into one mesh, coloured per vertex ----
function blow({pinT,pucker,press,bar,zmax=0,Nu,Nv,init,du,dv,pressure,steps=260,iters=14,sealB=0,sealT=0,mirror,pinB=false,bend=.12,slack=.012,sf=5,gravity=0,U,V:VV,zig=0,thick=.004,ply=()=>1,side=0,nf=0}){
 const N=Nu*Nv,P=new Float32Array(N*3),Q=new Float32Array(N*3),F=new Float32Array(N*3),id=(i,j)=>j*Nu+((i%Nu)+Nu)%Nu;
 for(let j=0;j<Nv;j++)for(let i=0;i<Nu;i++){const p=init(i,j),a=id(i,j)*3;P[a]=p[0]+rr(-1,1)*.0006;P[a+1]=p[1];P[a+2]=p[2]+rr(-1,1)*.0006}Q.set(P);const X0=P.slice();
 const L=[],Ln=[],K=[],D=(a,b)=>Math.hypot(P[a*3]-P[b*3],P[a*3+1]-P[b*3+1],P[a*3+2]-P[b*3+2]);
 const lk=(i,j,x,y,k)=>{const a=id(i,j),b=id(i+x,j+y);let l=du?Math.hypot(x*du,y*dv):D(a,b);const f=1+slack*fbm(i/Nu*sf*2.3+3,j/Nv*sf,1.7,2)*2;L.push(a*3,b*3);Ln.push(l*f);K.push(k)};
 for(let j=0;j<Nv;j++)for(let i=0;i<Nu;i++){lk(i,j,1,0,1);if(j<Nv-1){lk(i,j,0,1,1);lk(i,j,1,1,.35);lk(i,j,-1,1,.35)}if(bend){lk(i,j,2,0,bend);if(j<Nv-2)lk(i,j,0,2,bend)}}
 const La=new Int32Array(L),Lb=new Float32Array(Ln),Kb=new Float32Array(K),n=Lb.length;const hold=()=>{
  if(pinT)for(let a=(Nv-1)*Nu*3;a<N*3;a++)P[a]=X0[a];
  if(pinB)for(let i=0;i<Nu;i++){const a=i*3;P[a]=Q[a];P[a+1]=0;P[a+2]=Q[a+2]}
  for(let j=0;j<Nv;j++)if(j<sealB||j>=Nv-sealT)for(let i=0;i<Nu;i++){const m=mirror(i);if(m<i)continue;const a=id(i,j)*3,b=id(m,j)*3;const x=(P[a]+P[b])/2,y=(P[a+1]+P[b+1])/2,z=(P[a+2]+P[b+2])/2,s=m==i?0:thick;P[a]=P[b]=x;P[a+1]=P[b+1]=y;P[a+2]=z+s;P[b+2]=z-s}
  if(bar)for(let j=Nv-sealT;j<Nv;j++){let y=0;for(let i=0;i<Nu;i++)y+=P[id(i,j)*3+1];y/=Nu;for(let i=0;i<Nu;i++){const a=id(i,j)*3;P[a]=X0[a];P[a+1]=y;P[a+2]*=.8;const m=mirror(i);P[a+2]=(i<m?thick:i>m?-thick:0)*ply(i)}}   // ply: folded-in sides lie between front and back
  if(side)for(let j=0;j<Nv;j++)for(let i=-side;i<=nf+side;i++){if(i>side&&i<nf-side)continue;const a=id(i,j)*3,e=Math.min(Math.abs(i),Math.abs(nf-i));P[a+2]=(i>0&&i<nf?1:-1)*(e?thick:0)}
  if(zmax)for(let a=2;a<N*3;a+=3){const q=Math.abs(P[a]);if(q>zmax*.7)P[a]=Math.sign(P[a])*(zmax*.7+zmax*.3*Math.tanh((q-zmax*.7)/(zmax*.3)))}};
 for(let s=0;s<steps;s++){const pr=pressure*Math.min(1,s/40);F.fill(0);
  for(let j=0;j<Nv;j++)for(let i=0;i<Nu;i++){const a=id(i+1,j)*3,b=id(i-1,j)*3,c=id(i,Math.min(Nv-1,j+1))*3,d=id(i,Math.max(0,j-1))*3,ux=P[a]-P[b],uy=P[a+1]-P[b+1],uz=P[a+2]-P[b+2],vx=P[c]-P[d],vy=P[c+1]-P[d+1],vz=P[c+2]-P[d+2],q=id(i,j)*3;let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=Math.hypot(x,y,z)||1,pp=pr*(press?press(i,j):1);F[q]=x/l*pp;F[q+1]=y/l*pp-gravity;F[q+2]=z/l*pp}
  const dm=s>steps*.8?.85:.95;for(let a=0;a<N*3;a++){const d=(P[a]-Q[a])*dm;Q[a]=P[a];P[a]+=d+F[a]}
  for(let t=0;t<iters;t++){for(let q=0;q<n;q++){const e=t%2?q:n-1-q,a=La[e*2],b=La[e*2+1],dx=P[b]-P[a],dy=P[b+1]-P[a+1],dz=P[b+2]-P[a+2],l=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-6,k=(l-Lb[e])/l*.5*Kb[e];P[a]+=dx*k;P[a+1]+=dy*k;P[a+2]+=dz*k;P[b]-=dx*k;P[b+1]-=dy*k;P[b+2]-=dz*k}hold()}}
 let mn=1e9;for(let a=1;a<N*3;a+=3)mn=Math.min(mn,P[a]);
 const pos=[],uv=[],idx=[];for(let j=0;j<Nv;j++)for(let i=0;i<=Nu;i++){const a=id(i,j)*3;let y=P[a+1]-mn;if(!pinB)y-=(P[id(i,0)*3+1]-mn)*(1-sm(j/Nv,0,.3));if(zig&&i%2){if(j==0)y+=zig;if(j==Nv-1)y-=zig}pos.push(P[a],y,P[a+2]);uv.push(U(i),VV(j))}
 for(let j=0;j<Nv-1;j++)for(let i=0;i<Nu;i++){const a=j*(Nu+1)+i,b=a+Nu+1;idx.push(a,a+1,b,b,a+1,b+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const M=g.attributes.normal;for(let j=0;j<Nv;j++){const a=j*(Nu+1),b=a+Nu,v=new V(M.getX(a)+M.getX(b),M.getY(a)+M.getY(b),M.getZ(a)+M.getZ(b)).normalize();M.setXYZ(a,v.x,v.y,v.z);M.setXYZ(b,v.x,v.y,v.z)}
 if(pucker){const P2=g.attributes.position;for(let j=0;j<Nv;j++)for(let i=0;i<=Nu;i++){const a=j*(Nu+1)+i,d=pucker(i%Nu,j,P2.getX(a),P2.getY(a));P2.setXYZ(a,P2.getX(a)+M.getX(a)*d,P2.getY(a)+M.getY(a)*d,P2.getZ(a)+M.getZ(a)*d)}g.computeVertexNormals()}
 return g}
const ridge=v=>1-2*Math.min(1,Math.abs(v)*3.2);

// gusseted, block-bottomed bag; front face is u .02 to .72, drawn in 1200 x 2250 units by front(c)
function gusset(W,D,H,{pressure=.00007}={}){const nW=84,nD=46,Nu=2*(nW+nD),Nv=130,dv=H/(Nv-1),hs=[],ds=[];let y=0,pd=D/2;for(let j=0;j<Nv;j++){const s=j/(Nv-1),d=D/2*(1-sm(s,.56,.93)*.5-T.MathUtils.clamp((s-.56)/.37,0,1)*.5)+.0001;if(j)y+=Math.sqrt(Math.max(dv*dv*.2,dv*dv-(d-pd)**2));pd=d;hs.push(y);ds.push(d)}
 const init=(i,j)=>{const d=ds[j],g=Math.sqrt(Math.max(0,D*D/4-d*d))*.98,y=hs[j];let k=i;if(k<=nW)return [(k/nW-.5)*W,y,d];k-=nW;if(k<=nD){const t=k/nD*2-1;return [W/2-g*(1-Math.abs(t)),y,-t*d]}k-=nD;if(k<=nW)return [(.5-k/nW)*W,y,-d];k-=nW;const t=k/nD*2-1;return [-W/2+g*(1-Math.abs(t)),y,t*d]};
 return blow({Nu,Nv,init,pressure,press:(i,j)=>i<nW||(i>nW+nD&&i<2*nW+nD)?1:(j<34?.7:j<70?.15:-.12),bar:true,ply:i=>i<=nW||(i>=nW+nD&&i<=2*nW+nD)?1:.35,pucker:(i,j,x,y)=>{if(i>nW||j>Nv-11)return 0;const e=(Nv-11-j)*dv,s=Math.min(i,nW-i)*W/nW;return (.014*ridge(fbm(x*5,e*.8,1,2))*Math.exp(-e/.22)*sm(e,0,.06)+.011*ridge(fbm(y*3.2+(x>0?7:0),s*2.5,2,2))*Math.exp(-s/.2)+.01*ridge(fbm(x*1.3+y*1.1+3,y*1.7-x*.7,6,2))*sm(y,.1,.4)*.6)*sm(s,0,.04)*sm(y,0,.12)},steps:200,iters:14,sealT:10,mirror:i=>{if(i<=nW)return 2*nW+nD-i;if(i>=nW+nD&&i<=2*nW+nD)return 2*nW+nD-i;const m=i<nW+nD?2*nW+nD-i:Nu+2*nW+nD-i;return m},pinB:true,bend:.2,slack:.014,sf:4,gravity:.00012,U:i=>i<=nW?.02+i/nW*.7:.72+(i-nW)/(Nu-nW)*.28,V:j=>j/(Nv-1)})}
const front=(c,w,h,f)=>{c.save();c.translate(.02*w,0);c.scale(.7*w/1200,h/2250);f(c);c.restore()};
// painted loose rice; bump=true gives the height picture
function ricePaint(c,w,h,n,L,bump,rnd){c.fillStyle=bump?'#404040':'#b79f73';c.fillRect(0,0,w,h);for(let k=0;k<n;k++){const x=rnd()*w,y=rnd()*h,a=rnd()*7,l=L*(.8+.35*rnd()),q=l*.165,v=rnd();c.save();c.translate(x,y);c.rotate(a);
  if(bump){const g=c.createLinearGradient(0,-q,0,q);g.addColorStop(0,'#505050');g.addColorStop(.5,'#d8d8d8');g.addColorStop(1,'#505050');c.fillStyle=g}else{c.fillStyle='rgba(110,82,40,.45)';c.beginPath();c.ellipse(1.5,2.5,l/2+2,q+2,0,0,7);c.fill();c.fillStyle=v<.3?'#f3e9d0':v<.7?'#ece0c2':v<.93?'#f8f1de':'#e2d2ab'}
  c.beginPath();c.ellipse(0,0,l/2,q,0,0,7);c.fill();if(!bump){c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(-l*.05,-q*.3,l*.3,q*.3,0,0,7);c.fill()}c.restore()}}
const lcg=s=>()=>(s=(s*16807)%2147483647)/2147483647;
// Rice refill bag: clear bag, rice showing, printed band and label. About 1.55 wide, 2.15 tall, .8 deep.
export function riceBag({band='#20603d',label='#fbf4e2',ink='#20603d',accent='#d9741c',top='WARUNG',name='Nalar',what='Beras',size='isi ulang 2 kg'}={}){const W=1.5,g=gusset(W,.8,2.3),w=2048;
 const shape=(c,o=0)=>{c.beginPath();c.roundRect(150-o,700-o,900+2*o,1130+2*o,90+o)};
 const paint=c=>{ricePaint(c,w,w,9000,50,false,lcg(77));c.fillStyle=band;c.fillRect(0,0,w,w*.2);c.fillRect(0,w*.93,w,w*.07);c.fillStyle=accent;c.fillRect(0,w*.2,w,w*.012);c.fillRect(0,w*.918,w,w*.012);
  front(c,w,w,c=>{c.fillStyle=band;shape(c,22);c.fill();c.fillStyle=label;shape(c);c.fill();
   text(c,top,608,870,`700 92px ${SLAB}`,accent,'16px','center');text(c,name,600,1105,`900 246px ${SLAB}`,ink,'-6px','center');
   c.fillStyle=accent;c.beginPath();c.roundRect(150,1215,900,300,0);c.fill();text(c,what,600,1443,`900 224px ${SLAB}`,label,'0px','center');
   text(c,size,600,1695,`700 98px ${SLAB}`,ink,"0px","center")})};
 const bump=c=>{ricePaint(c,w,w,9000,50,true,lcg(77));c.fillStyle='#909090';c.fillRect(0,0,w,w*.212);c.fillRect(0,w*.918,w,w*.09);front(c,w,w,c=>{shape(c,22);c.fill()});for(let y=6;y<.075*w;y+=16){const q=c.createLinearGradient(0,y,0,y+16);q.addColorStop(0,'#606060');q.addColorStop(.5,'#b0b0b0');q.addColorStop(1,'#606060');c.fillStyle=q;c.fillRect(0,y,w,16)}};
 const G=new T.Group;G.add(new T.Mesh(g,mat({map:canvas(w,w,paint),normalMap:normalFrom(w,w,bump,.9),roughness:.42,clearcoat:.55,clearcoatRoughness:.2,side:T.DoubleSide})));return G}

const bubble=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=r*.12;c.lineCap='round';c.beginPath();c.arc(x,y,r*.68,3.5,4.5);c.stroke()};
// Detergent refill pouch: stands on its bottom fold, flat seams, screw cap in the top seam. About 1.6 wide, 2.4 tall.
export function soapPouch({bag='#ef9a2e',light='#fff6e0',ink='#1f5c3b',cap='#1f5c3b',bubbles=['#f7b961','#fbd08c'],top='WARUNG',name='Nalar',what='Sabun Cuci',size='isi ulang 700 ml'}={}){const W=1.62,H=2.1,n=120,Nu=2*n,Nv=140,dv=H/(Nv-1);
 const dep=s=>.36*Math.pow(1-s,.75);
 const g=blow({Nu,Nv,init:(i,j)=>{const f=i<=n,t=f?i/n:2-i/n,s=j/(Nv-1);return [(t-.5)*W,s*H,(f?1:-1)*(.003+dep(s)*Math.pow(Math.sin(PI*t),.8))]},mirror:i=>i==0?0:Nu-i,pressure:.0002,press:(i,j)=>1-.35*j/Nv,zmax:.43,steps:240,iters:14,sealT:13,side:4,nf:n,pinB:true,bar:true,bend:.12,slack:.014,sf:5,gravity:.0001,thick:.005,
  pucker:(i,j,x,y)=>{if(i>n)return 0;const e=(Nv-14-j)*dv,s=(Math.min(i,n-i)-4)*W/n;if(e<0||s<0)return 0;return .016*ridge(fbm(x*5+3,e*.8,1,2))*Math.exp(-e/.28)*sm(e,0,.06)*sm(s,0,.06)+.012*ridge(fbm(y*3.6+(x>0?7:0),s*2.2,2,2))*Math.exp(-s/.22)*sm(s,0,.05)*sm(y,.02,.15)+.008*ridge(fbm(x*1.6+y+3,y*1.8-x*.8,6,2))*sm(s,0,.2)*sm(e,0,.3)},
  U:i=>i<=n?i/n*.8:.8+(i-n)/n*.2,V:j=>j/(Nv-1)});
 const paint=(c,w,h)=>{c.fillStyle=bag;c.fillRect(0,0,w,h);c.save();c.scale(.8*w/1620,h/2100);
  for(const [x,y,r,k] of [[260,420,120,0],[1330,330,160,1],[1150,560,64,0],[480,300,60,1],[180,1560,150,1],[1430,1480,170,0],[1290,1760,80,1],[420,1800,90,0],[1480,980,60,1],[130,1000,70,0]])bubble(c,x,y,r,bubbles[k]);
  c.fillStyle=light;c.beginPath();c.roundRect(215,690,1190,800,120);c.fill();
  text(c,top,822,835,`400 96px ${ROUND}`,ink,'20px','center');text(c,name,810,1125,`400 360px ${ROUND}`,ink,'-6px','center');text(c,what,810,1360,`400 194px ${ROUND}`,'#d9741c','-2px','center');
  text(c,size,810,1660,`400 104px ${ROUND}`,ink,'0px','center');c.restore()};
 const seam=(c,w,h)=>{c.fillStyle='#808080';c.fillRect(0,0,w,h);for(let y=0;y<h*.085;y+=15){const q=c.createLinearGradient(0,y,0,y+15);q.addColorStop(0,'#686868');q.addColorStop(.5,'#989898');q.addColorStop(1,'#686868');c.fillStyle=q;c.fillRect(0,y,w,15)}};
 const G=new T.Group;G.add(new T.Mesh(g,mat({map:canvas(2048,2048,paint),roughness:.36,clearcoat:.45,clearcoatRoughness:.25,side:T.DoubleSide,normalMap:normalFrom(2048,2048,seam,1)})));
 g.computeBoundingBox();const y=g.boundingBox.max.y,white=mat({color:light,roughness:.35});
 G.add(mesh(new RoundedBoxGeometry(.5,.2,.085,6,.04),white,[0,y-.06,0]));G.add(mesh(new T.CylinderGeometry(.1,.1,.2,60),white,[0,y+.08,0]));G.add(mesh(new T.CylinderGeometry(.185,.185,.022,80),white,[0,y+.1,0]));
 G.add(mesh(screwCap(.17,.23),mat({color:cap,roughness:.38,clearcoat:.3}),[0,y+.122,0]));return G}
export function screwCap(r,h,n=44){const g=lathe(prof([[0,h],[r*.93,h,.035],[r,0,.008],[0,0]],8).reverse(),n*8),p=g.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=p.getY(k),q=Math.hypot(x,z)>r*.8?sm(y,.01,.03)*(1-sm(y,h-.05,h-.025)):0,s=1+q*.035*Math.cos(Math.atan2(z,x)*n);p.setX(k,x*s);p.setZ(k,z*s)}g.computeVertexNormals();return g}

// Print the label of a home.js towel again: own words and colours.
export function relabel(t,{bg='#20603d',fg='#fdf3dc',name='Nalar',sub='WARUNG'}={}){t.traverse(o=>{const m=o.material;if(!m)return;const c=m.map&&m.map.image;if(c&&c.width==1024&&c.height==512){const g=c.getContext('2d'),W=1024,H=512;g.globalAlpha=1;g.fillStyle=bg;g.fillRect(0,0,W,H);text(g,name,W/2,H*.62,`900 310px ${SLAB}`,fg,'0px','center');text(g,sub,W/2+10,H*.86,`700 86px ${SLAB}`,fg,'24px','center');for(let y=0;y<H;y+=6){g.fillStyle='rgba(0,0,0,.1)';g.fillRect(0,y,W,2)}m.map.needsUpdate=true}else if(!m.map&&m.color.getHexString()=='2b4660')m.color.set(bg)});return t}
// Words in the middle of a home.js plate (child of the plate, reads upright when the plate stands).
export function plateMark(p,{ink='#1f5c46',name='Nalar',sub='TOKO'}={}){p.add(mesh(new T.PlaneGeometry(1.22,.68),mat({color:ink,roughness:.25,transparent:true,alphaMap:canvas(1024,571,(c,w,h)=>{c.fillStyle='#000';c.fillRect(0,0,w,h);text(c,name,w/2,h*.6,`700 370px ${SANS}`,'#fff','0px','center');text(c,sub,w/2+14,h*.86,`700 96px ${SANS}`,'#fff','36px','center')},false)}),[0,.1175,0],[-PI/2,0,0]));return p}

// ---------- shop props ----------
// wood picture, grain along x
export function wood(a='#b97f49',dark='#7d4c25',light='#d9a86d',w=2048,h=512,knots=1){return canvas(w,h,g=>{g.fillStyle=a;g.fillRect(0,0,w,h);const K=[];for(let k=0;k<knots;k++)K.push([rr(.1,.9)*w,rr(.2,.8)*h,rr(12,26)]);
 const ph=R()*9,bend=(x,y)=>{let d=0;for(const [a,b,r] of K){const t=y-b;d+=Math.sign(t||1)*r*2.2*gauss(x-a,r*7)*Math.exp(-Math.abs(t)/(r*4))}return y+d+h*.03*Math.sin(x/w*4+ph)+h*.012*Math.sin(x/w*13+y*.02)};
 for(let i=0;i<h*1.1;i++){const y=rr(-.1,1.1)*h,x0=R()<.6?0:rr(0,w*.7),x1=R()<.6?w:x0+rr(.1,.5)*w;g.strokeStyle=R()<.62?dark:light;g.globalAlpha=rr(.04,.3)*(R()<.12?1.8:1);g.lineWidth=rr(.6,3.4);g.beginPath();for(let x=x0;x<=x1;x+=28){const q=bend(x,y);x==x0?g.moveTo(x,q):g.lineTo(x,q)}g.stroke()}
 for(const [x,y,r] of K){for(let q=r;q>2;q-=3){g.globalAlpha=.3;g.strokeStyle=dark;g.lineWidth=2.4;g.beginPath();g.ellipse(x,y,q*1.7,q,0,0,7);g.stroke()}g.globalAlpha=.75;g.fillStyle=tint(dark,-.35);g.beginPath();g.ellipse(x,y,r*.6,r*.4,0,0,7);g.fill()}
 g.globalAlpha=.25;g.fillStyle=tint(dark,-.4);for(let i=0;i<900;i++)g.fillRect(R()*w,R()*h,rr(6,30),1.3);g.globalAlpha=1})}
// Counter top made of planks along x; its top is y=0 and it runs from z0 (back) to z1 (front).
export function counter({w=9,z0=-1.6,z1=2.6,n=5,th=.16,cols=['#b97f49','#7d4c25','#d9a86d']}={}){const G=new T.Group,d=(z1-z0)/n;for(let i=0;i<n;i++){const m=mat({map:wood(tint(cols[0],rr(-.07,.07)),cols[1],cols[2],2048,256,i%2),roughness:.55,normalMap:stoneN()});m.normalScale=new T.Vector2(.35,.35);G.add(mesh(new RoundedBoxGeometry(w,th,d-.014,4,.018),m,[(i%2)*.3,-th/2,z0+d*(i+.5)]))}return G}
// Painted board wall, its face at z.
export function boardWall({color='#3c7d5a',z=-1.6,w=9,h=7,bw=.46,y=-.5,x=0}={}){const G=new T.Group,nm=normalFrom(512,1024,(c,w,h)=>{noise(c,w,h,[[300,10,40,.1]]);for(let i=0;i<700;i++){c.fillStyle=`rgba(${R()<.5?'0,0,0':'255,255,255'},${rr(.03,.14)})`;c.fillRect(R()*w,R()*h,rr(1,4),rr(60,500))}},.8);
 for(let a=-w/2;a<w/2;a+=bw){const m=mat({color:tint(color,rr(-.05,.05)),roughness:.62,normalMap:nm});G.add(mesh(new RoundedBoxGeometry(bw-.008,h,.1,4,.03),m,[a+bw/2+x,y+h/2,z-.05]))}G.add(mesh(new T.PlaneGeometry(w,h),mat({color:tint(color,-.5)}),[x,y+h/2,z-.06]));return G}
const enamelM=c=>mat({color:c,roughness:.16,clearcoat:.8,clearcoatRoughness:.08});
// Enamel cup: 0.9 across (without ear), .8 tall.
export function enamelCup({color='#f6efdd',rim='#20603d',r=.45,h=.78,fill=null}={}){const G=new T.Group;G.add(mesh(lathe(prof([[0,.02],[r*.8,.02,.01],[r*.86,0,.02],[r*.94,.06,.05],[r,h-.03,.02],[r-.028,h-.03,.02],[r*.92-.03,.09,.05],[0,.05]],10),160),enamelM(color)));
 const m=enamelM(rim);G.add(mesh(new T.TorusGeometry(r-.012,.026,20,160),m,[0,h-.02,0],[PI/2,0,0]));
 const c=new T.CatmullRomCurve3([[r*.97,h*.82,0],[r*1.25,h*.86,0],[r*1.5,h*.66,0],[r*1.42,h*.38,0],[r*1.12,h*.22,0],[r*.94,h*.24,0]].map(p=>new V(...p)));const e=mesh(new T.TubeGeometry(c,80,.04,16),m);e.scale.z=1.5;G.add(e);if(fill)G.add(fill);return G}
// Enamel tin with lid: r, h.
export function enamelTin({color='#f6efdd',rim='#20603d',r=.5,h=1.1,band=true}={}){const G=new T.Group,a=enamelM(color),b=enamelM(rim);G.add(mesh(lathe(prof([[0,0],[r,0,.05],[r,h,.03],[r-.05,h]],10),180),a));G.add(mesh(new T.TorusGeometry(r+.002,.022,16,160),b,[0,.045,0],[PI/2,0,0]));
 G.add(mesh(lathe(prof([[r+.03,h-.14],[r+.035,h+.02,.03],[r*.5,h+.13,.2],[0,h+.15]],12),180),a));G.add(mesh(new T.TorusGeometry(r+.032,.024,16,160),b,[0,h-.135,0],[PI/2,0,0]));G.add(mesh(lathe(prof([[0,.0],[.06,0],[.05,.05,.02],[.105,.1,.05],[.07,.18,.05],[0,.185]],10),90),b,[0,h+.14,0]));
 if(band){G.add(mesh(new T.CylinderGeometry(r+.003,r+.003,.05,160,1,true),b,[0,h*.62,0]));G.add(mesh(new T.CylinderGeometry(r+.003,r+.003,.018,160,1,true),b,[0,h*.55,0]))}return G}
// Wooden clothes peg lying closed, .98 long along x, .3 high, side view to +z.
export function peg({cols=['#d8ab72','#9a6a38','#f0cf9c']}={}){const G=new T.Group(),m=mat({map:wood(...cols,512,128,0),roughness:.7}),s=new T.Shape;s.moveTo(-.48,.006);s.lineTo(-.33,.006);s.quadraticCurveTo(-.28,.05,-.22,.006);s.lineTo(.0,.006);s.quadraticCurveTo(.05,.055,.1,.006);s.lineTo(.47,.085);s.quadraticCurveTo(.505,.11,.47,.135);s.lineTo(.08,.135);s.lineTo(-.38,.1);s.quadraticCurveTo(-.5,.07,-.48,.006);
 const g=new T.ExtrudeGeometry(s,{depth:.13,bevelEnabled:true,bevelSize:.01,bevelThickness:.012,bevelSegments:3,curveSegments:12}),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)+.5,u.getY(i)*3);g.translate(0,.012,-.065);
 const lo=g.clone().rotateX(PI);for(const x of [g,lo])G.add(new T.Mesh(x,m));
 const w=mat({color:'#c9c6bf',metalness:1,roughness:.3}),pts=[];for(let i=0;i<=120;i++){const a=i/120*TAU*3;pts.push(new V(.05+Math.cos(a)*.05,Math.sin(a)*.05,-.085+i/120*.17))}G.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),200,.013,8),w));
 for(const k of [1,-1]){const c=new T.CatmullRomCurve3([[.05,0,k*.088],[0,k*.09,k*.09],[-.06,k*.128,k*.075],[-.06,k*.135,0],[-.06,k*.135,-k*.05]].map(p=>new V(...p)));G.add(mesh(new T.TubeGeometry(c,40,.013,8),w))}return rest(G)}
// Loose dry rice: heap of radius s at the origin, h high.
export function riceHeap(s=.5,h=.16,n=1500,stray=60){const G=new T.Group,g=new T.SphereGeometry(1,9,7),f=(r)=>h*Math.pow(Math.max(0,1-r/s),1.1);const pos=[],nor=[],col=[],idx=[],A=new T.Matrix4,q=new T.Quaternion,v=new V,cols=['#f4ead2','#ece0c4','#faf4e4','#e6d8b8'].map(c=>new T.Color(c)),P=g.attributes.position;
 for(let k=0;k<n+stray;k++){const a=R()*7,st=k>=n,r=st?s*rr(.95,1.55):s*Math.sqrt(R()),y=st?.0165:Math.max(.016,f(r)-rr(0,.03)+.012),L=rr(.042,.054),w=rr(.0145,.018);q.setFromEuler(new T.Euler(0,R()*7,st?0:rr(-.45,.45)));A.compose(new V(Math.cos(a)*r,y,Math.sin(a)*r*.8),q,new V(L,w,w));const c=cols[Math.floor(R()*4)],o=pos.length/3;
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(A);pos.push(v.x,Math.max(.001,v.y),v.z);v.set(P.getX(i)/L,P.getY(i)/w,P.getZ(i)/w).normalize().applyQuaternion(q);nor.push(v.x,v.y,v.z);col.push(c.r,c.g,c.b,1)}for(const i of g.index.array)idx.push(i+o)}
 const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(pos,3));b.setAttribute('normal',new T.Float32BufferAttribute(nor,3));b.setAttribute('color',new T.Float32BufferAttribute(col,4));b.setIndex(idx);const m=mat({roughness:.38});m.vertexColors=true;G.add(new T.Mesh(b,m));
 if(n>0){const b=lathe([[s*.93,0],[s*.7,f(s*.7)-.02],[s*.4,f(s*.4)-.03],[0,h-.04]].map(p=>[p[0],Math.max(0,p[1])]),60),u=mesh(b,mat({color:'#d9c9a4',roughness:.8,side:T.DoubleSide}));u.scale.z=.8;G.add(u)}return G}

// ---------- tidy-shelf products ----------
// words wrapped round an upright cylinder (or cone: r1 bottom, r2 top), centred on +z. draw(c,w,h) paints white on black.
function wrapInk(r1,r2,h,a,color,draw,o={}){return mesh(new T.CylinderGeometry(r2,r1,h,120,1,true,-a/2,a),mat({color,roughness:.4,transparent:true,side:T.DoubleSide,alphaMap:canvas(1024,Math.round(1024*h/((r1+r2)/2*a)),(c,w,h)=>{c.fillStyle='#000';c.fillRect(0,0,w,h);draw(c,w,h)},false),...o}))}
const powderN=()=>normalFrom(1024,1024,(c,w,h)=>noise(c,w,h,[[14000,1,2.2,.4]]),.8);
// Steel drinking bottle, 1 across, 2.55 tall, with carry loop.
export function bottle({color='#1f7a5c',cap='#f4b942',ink='#ffffff',sub='TOKO'}={}){const G=new T.Group,r=.5,H=1.95;
 G.add(mesh(lathe(prof([[0,.0],[r-.03,0,.03],[r-.03,.07,.01],[r,.075,.02],[r,H-.12,.26],[.36,H+.1,.08],[.36,H+.17]],14),220),mat({color,roughness:.5,normalMap:powderN(),clearcoat:.12,clearcoatRoughness:.5})));
 const st=mat({color:'#d3d5d4',metalness:1,roughness:.24});G.add(mesh(new T.CylinderGeometry(.352,.352,.07,120),st,[0,H+.185,0]));
 const cm=mat({color:cap,roughness:.42});G.add(mesh(screwCap(.385,.3,60),cm,[0,H+.215,0]));
 const s=new T.CatmullRomCurve3([[-.3,0],[-.31,.12],[-.24,.27],[0,.33],[.24,.27],[.31,.12],[.3,0]].map(([x,y])=>new V(x,H+.47+y,0)));const e=mesh(new T.TubeGeometry(s,90,.045,20),cm);e.scale.z=2.4;G.add(e);
 G.add(mesh(new T.CylinderGeometry(r+.0,r+.0,.001,8),cm,[0,.3,0]));
 G.add((m=>{m.position.y=1.02;return m})(wrapInk(r+.004,r+.004,.75,1.85,ink,(c,w,h)=>{text(c,'Nalar',w/2,h*.6,`700 ${w*.36}px ${SANS}`,'#fff','0px','center');if(sub)text(c,sub,w/2+w*.02,h*.86,`700 ${w*.1}px ${SANS}`,'#fff',`${w*.04}px`,'center')})));return G}
// Folding umbrella standing on its handle, 2.45 tall, .66 across; belly band with the name runs up the side (reads left to right when it lies down).
export function umbrella({color='#f4b942',handle='#1f7a5c',band='#ffffff',ink='#1f7a5c',name='Nalar',sub='Payung lipat',seed=1}={}){const G=new T.Group,y0=.6,L=1.7,N=8,st=mat({color:'#d3d5d4',metalness:1,roughness:.24});
 const pts=(u,v)=>{const a=u*TAU,y=y0+v*L,end=v>.93?Math.sqrt(Math.max(0,1-((v-.93)/.07)**2)):1,base=T.MathUtils.lerp(.25,.215,v)*(.35+.65*end),tie=gauss(v-.5,.3),A=.062*(1-.6*tie)*(1-.35*v)*end;const f=((u*N+v*1.7+seed*.3+.12*fbm(v*3,seed+Math.floor(0),1,2))%1+1)%1,k=f<.93?Math.pow(f/.93,1.1):1-sm(f,.93,1);
  const w=.02*fbm(Math.cos(a)*3+seed,y*1.3,Math.sin(a)*3,3)*end,hem=v<.03?.03*Math.sin(f*PI)*(1-v/.03):0,r=base+A*k+w;return new V(Math.sin(a)*r,y-hem,Math.cos(a)*r)};
 const wv=weave(1024,128,.6);wv.repeat.set(4,4);const m=mat({color,roughness:.55,sheen:.4,sheenRoughness:.4,normalMap:wv,side:T.DoubleSide});G.add(mesh(grid(800,150,pts,undefined,true),m));
 G.add(mesh(lathe([[.0,y0+.03],[.25,y0+.03]],60),mat({color:tint(color,-.6),side:T.DoubleSide})));for(let i=0;i<N;i++){const a=(i+.6-seed*.3)/N*TAU,r=.275;G.add(mesh(new T.CapsuleGeometry(.014,.05,6,14),st,[Math.sin(a)*r,y0-.03,Math.cos(a)*r]))}
 const hm=mat({color:handle,roughness:.38,clearcoat:.25});G.add(mesh(lathe(prof([[0,0],[.15,0,.06],[.165,.2,.2],[.14,.44,.1],[.1,.48,.02],[.1,.5]],12),120),hm));G.add(mesh(new T.CylinderGeometry(.055,.055,.2,40),st,[0,.55,0]));G.add(mesh(new T.CylinderGeometry(.142,.142,.03,80),st,[0,.43,0]));
 const cd=new T.CatmullRomCurve3([[.1,.02,0],[.17,-.02,.03],[.26,.12,.1],[.33,.4,.13],[.36,.62,.1],[.3,.5,.02],[.24,.2,-.04],[.15,-.01,-.02],[.09,.02,0]].map(p=>new V(...p)));G.add(mesh(new T.TubeGeometry(cd,120,.018,10),mat({color:tint(color,-.1),roughness:.8})));
 G.add(mesh(lathe(prof([[.0,0],[.11,0,.02],[.1,.05,.03],[.045,.07,.02],[.04,.15,.02],[0,.15]],10),80),st,[0,y0+L-.02,0]));
 // belly band
 if(band){const h=1.12,r=.322,a=TAU,tx=canvas(2048,Math.round(2048*h/(r*TAU)),(c,w,hh)=>{c.fillStyle=band;c.fillRect(0,0,w,hh);c.fillStyle=ink;c.fillRect(0,0,w,hh*.03);c.fillRect(0,hh*.97,w,hh*.03);c.save();c.translate(w/2,hh/2);c.rotate(-PI/2);const e=hh/1000;text(c,name,0,60*e,`700 ${330*e}px ${SANS}`,ink,'0px','center');if(sub)text(c,sub,0,205*e,`600 ${112*e}px ${SANS}`,ink,'0px','center');c.restore()});
  G.add(mesh(new T.CylinderGeometry(r-.03,r,h,160,1,true,-PI,a),mat({map:tx,roughness:.7,side:T.DoubleSide}),[0,y0+L*.5,0]));}
 return G}
// Folded umbrella in its fabric sleeve, handle up with a wrist cord, 2.4 tall, .6 across; name runs up the sleeve.
export function sleeved({color='#1f7a5c',handle='#f4b942',ink='#ffffff',cord='#f4b942',name='Nalar'}={}){const G=new T.Group,H=1.72,st=mat({color:'#d3d5d4',metalness:1,roughness:.24}),wv=weave(1024,128,.6);wv.repeat.set(4,4);
 const rad=(a,y)=>{const q=y/H,e=q<.05?Math.sqrt(1-((.05-q)/.05)**2*.75):1;return ((.262+.028*q)+.009*fbm(Math.cos(a)*2.2,y*2.3,Math.sin(a)*2.2,3)*2+.006*Math.sin(a*8+y*2.2)*sm(q,.1,.5))*e};
 const map=canvas(2048,2048,(c,w,h)=>{c.fillStyle=color;c.fillRect(0,0,w,h);const kx=w/(TAU*.278),ky=h/H;c.strokeStyle=tint(color,.3);c.lineWidth=5;c.setLineDash([16,10]);for(const y of [.09,.12]){c.beginPath();c.moveTo(0,y*ky);c.lineTo(w,y*ky);c.stroke()}c.setLineDash([]);
  c.save();c.translate(w/2,h*.34);c.scale(kx/1000,ky/1000);c.rotate(-PI/2);text(c,name,0,118,`700 340px ${SANS}`,ink,'0px','center');c.restore()});
 G.add(mesh(grid(260,160,(u,v)=>{const a=(u-.5)*TAU,r=rad(a,v*H);return new V(Math.sin(a)*r,v*H,Math.cos(a)*r)},undefined,true),mat({map,roughness:.62,sheen:.35,sheenRoughness:.4,normalMap:wv,side:T.DoubleSide})));
 G.add(mesh(new T.CircleGeometry(.14,40),mat({color:tint(color,-.2),roughness:.7}),[0,.003,0],[-PI/2,0,0]));
 G.add(mesh(grid(400,12,(u,v)=>{const a=u*TAU,f=(u*8)%1,r=(.2+.05*Math.pow(f<.92?f/.92:1-(f-.92)/.08,1.1))*(1-.45*sm(v,.55,1));return new V(Math.sin(a)*r,H-.12+v*.26,Math.cos(a)*r)},undefined,true),mat({color:tint(color,-.18),roughness:.6,normalMap:wv,side:T.DoubleSide})));
 G.add(mesh(new T.CylinderGeometry(.06,.06,.2,40),st,[0,H+.18,0]));G.add(mesh(new T.CylinderGeometry(.142,.142,.03,80),st,[0,H+.235,0]));
 const y=H+.25;G.add(mesh(lathe(prof([[0,0],[.13,0,.02],[.16,.22,.2],[.15,.46,.07],[0,.47]],14),120),mat({color:handle,roughness:.38,clearcoat:.25})));G.children.at(-1).position.y=y;
 const m=mat({color:cord,roughness:.8}),c=new T.CatmullRomCurve3([[.06,y+.44,.0],[.12,y+.53,.04],[.24,y+.44,.1],[.34,y+.1,.14],[.38,y-.3,.13],[.42,y-.52,.1],[.46,y-.3,.08],[.4,y+.12,.07],[.26,y+.47,.02],[.12,y+.55,-.03],[.05,y+.44,-.02]].map(p=>new V(...p)));G.add(mesh(new T.TubeGeometry(c,160,.018,10),m));return G}
// Hard-cover notebook standing upright, 1.5 wide, 2.05 tall, .24 deep, elastic band on the right.
export function notebook({color='#1f7a5c',band='#f4b942',ink='#ffffff',name='Nalar',sub='Buku Catatan'}={}){const G=new T.Group,w=1.5,h=2.05,d=.24,wv=weave(1024,170,.9);wv.repeat.set(1.5,2);const m=mat({color,roughness:.72,normalMap:wv});
 for(const z of [-1,1])G.add(mesh(new RoundedBoxGeometry(w,h,.036,6,.016),m,[0,h/2,z*(d/2-.018)]));
 G.add(mesh(new RoundedBoxGeometry(.05,h,d,6,.024),m,[-w/2+.01,h/2,0]));
 const pv=canvas(256,256,(c,W,H)=>{c.fillStyle='#f3ead8';c.fillRect(0,0,W,H);for(let x=0;x<W;x+=2){c.fillStyle=`rgba(120,95,60,${rr(0,.2)})`;c.fillRect(x,0,1,H);c.fillStyle=`rgba(120,95,60,${rr(0,.1)})`;c.fillRect(0,x,W,1)}});
 G.add(mesh(new T.BoxGeometry(w-.09,h-.07,d-.074),mat({map:pv,roughness:.9}),[-.01,h/2,0]));
 G.add(mesh(new T.PlaneGeometry(.012,h-.03),mat({color:tint(color,-.35),roughness:.9}),[-w/2+.13,h/2,d/2+.0015]));
 const bm=mat({color:band,roughness:.75,normalMap:weave(512,40,1)}),bx=w/2-.17;for(const z of [-1,1])G.add(mesh(new RoundedBoxGeometry(.075,h+.02,.012,4,.005),bm,[bx,h/2,z*(d/2+.006)]));for(const y of [-.004,h+.004])G.add(mesh(new RoundedBoxGeometry(.075,.012,d+.02,4,.005),bm,[bx,y,0]));
 G.add(mesh(new T.PlaneGeometry(1.1,.8),mat({color:ink,roughness:.4,transparent:true,alphaMap:canvas(1024,745,(c,W,H)=>{c.fillStyle='#000';c.fillRect(0,0,W,H);text(c,name,W/2,H*.5,`700 370px ${SANS}`,'#fff','-4px','center');text(c,sub,W/2,H*.78,`600 128px ${SANS}`,'#fff','0px','center')},false)}),[-.06,h*.62,d/2+.004]));
 return G}
// Pencil lying along x, 1.7 long.
export function pencil({color='#f4b942',end='#1f7a5c'}={}){const G=new T.Group,r=.055,L=1.35,m=mat({color,roughness:.35,clearcoat:.4});const c=mesh(new T.CylinderGeometry(r,r,L,6),m,[0,r*.87,0],[0,0,PI/2]);m.flatShading=true;c.geometry=c.geometry.toNonIndexed();c.geometry.computeVertexNormals();G.add(c);
 G.add(mesh(new T.CylinderGeometry(.018,r*.95,.17,24),mat({color:'#e6c193',roughness:.7}),[-L/2-.085,r*.87,0],[0,0,PI/2]));G.add(mesh(new T.CylinderGeometry(.002,.018,.05,16),mat({color:'#33302e',roughness:.4}),[-L/2-.195,r*.87,0],[0,0,PI/2]));
 G.add(mesh(new T.CylinderGeometry(r*.98,r*.98,.1,32),mat({color:'#d8d4c8',metalness:1,roughness:.3}),[L/2+.05,r*.87,0],[0,0,PI/2]));G.add(mesh(new RoundedBoxGeometry(.13,.1,.1,8,.045),mat({color:end,roughness:.8}),[L/2+.15,r*.9,0]));return G}
// White shelf bays. xs, ys = edges of the bays; opening faces +z; z from -d to 0; y=ys[0] is the first shelf's top.
export function shelf({xs=[-1.25,1.25],ys=[0,2.75],d=1.7,t=.1,color='#f6f7f3',back='#cfe5d8'}={}){const G=new T.Group,m=mat({color,roughness:.5,normalMap:normalFrom(512,512,(c,w,h)=>noise(c,w,h,[[60,20,80,.05]]),.4)}),X0=xs[0]-t/2,X1=xs.at(-1)+t/2,Y0=ys[0],Y1=ys.at(-1);
 for(const y of ys)G.add(mesh(new RoundedBoxGeometry(X1-X0+t,t,d,4,.012),m,[(X0+X1)/2,y-t/2,-d/2]));for(const x of xs)G.add(mesh(new RoundedBoxGeometry(t,Y1-Y0+t,d-.03,4,.012),m,[x,(Y0+Y1)/2-t/2,-d/2-.01]));
 G.add(mesh(new T.PlaneGeometry(X1-X0,Y1-Y0+t),mat({color:back,roughness:.8}),[(X0+X1)/2,(Y0+Y1)/2,-d+.01]));return G}

// ---------- big-deal products and props ----------
// Carton with a lid, w x h x d.
export function carton({w=2,h=1,d=1.6,color='#b3125f',lid=tint(color,.1),ribbon=null,word=null,ink='#8e0060'}={}){const G=new T.Group,n=normalFrom(512,512,(c,w,h)=>noise(c,w,h,[[2500,1,3,.2]]),.5);G.add(mesh(new RoundedBoxGeometry(w-.05,h-.02,d-.05,5,.02),mat({color,roughness:.6,normalMap:n}),[0,h/2-.01,0]));G.add(mesh(new RoundedBoxGeometry(w,Math.min(.3,h*.36),d,5,.022),mat({color:lid,roughness:.6,normalMap:n}),[0,h-Math.min(.3,h*.36)/2,0]));
 if(ribbon){const m=mat({color:ribbon,roughness:.35,sheen:.5});G.add(mesh(new RoundedBoxGeometry(.2,h+.004,d+.012,4,.01),m,[w*.27,h/2+.002,0]))}
 if(word){const lh=Math.min(.3,h*.36),q=(h-lh)*.86,W=q*3.4;G.add(mesh(new T.PlaneGeometry(W,q),mat({color:ink,roughness:.5,transparent:true,alphaMap:canvas(1024,301,(c,cw,ch)=>{c.fillStyle='#000';c.fillRect(0,0,cw,ch);text(c,word,cw/2,ch*.8,`800 300px ${SANS}`,'#fff','0px','center')},false)}),[ribbon?-w*.13:0,(h-lh)/2,d/2-.025+.004]))}return G}
// Round pedestal with the name on its front, to stand a lamp on. r, h.
export function namedBase({color='#ffb70a',ink='#8e0060',r=.46,h=.36,name='Nalar'}={}){const G=new T.Group;G.add(mesh(lathe(prof([[0,0],[r,0,.03],[r,h,.05],[0,h]],12),160),mat({color,roughness:.38,clearcoat:.4,clearcoatRoughness:.2})));const w=wrapInk(r+.004,r+.004,h*.8,1.9,ink,(c,W,H)=>text(c,name,W/2,H*.8,`800 ${H*.95}px ${SANS}`,'#fff','0px','center'));w.position.y=h/2;G.add(w);return G}
// Paper confetti lying on flat areas [x0,x1,z0,z1,y,n].
export function confetti(areas,cols=['#ffd83d','#ffffff','#ff8fbf','#d61a78']){const G=new T.Group,ms=cols.map(c=>mat({color:c,roughness:.5,side:T.DoubleSide}));
 const strip=(L,w,b)=>grid(14,1,(u,v)=>{const a=(u-.5)*b*2;return new V(Math.sin(a)*L/2/b,(1-Math.cos(a))*L/2/b+.006,(v-.5)*w)}),dot=new T.CylinderGeometry(.055,.055,.008,36);
 for(const [x0,x1,z0,z1,y,n] of areas)for(let k=0;k<n;k++){const m=ms[Math.floor(R()*ms.length)],p=[rr(x0,x1),y+.006,rr(z0,z1)];if(R()<.38)G.add(mesh(dot,m,p));else{const s=mesh(strip(rr(.14,.24),rr(.06,.09),rr(.25,1)),m,p,[0,R()*7,0]);if(R()<.35){s.rotation.x=PI;s.updateMatrixWorld();rest(s,y+.002)}G.add(s)}}return G}
