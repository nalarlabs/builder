// Food models: products sambal(), kacang(), kopi(), keripik() and props chilli, shallot, shallotHalf, sambalDish, peanuts, shellNut, beans, crackers.
// Every function returns an object standing on y=0, centred. Colours are CSS strings.
import { T, R, rr, mat, mesh, lathe, prof, canvas, normalFrom, noise, text, SANS } from '../kit.js';
const SLAB='"Superclarendon","Rockwell",serif', V=T.Vector3, PI=Math.PI, sm=T.MathUtils.smoothstep, lerp=(a,b,t)=>a+(b-a)*t;
const C=h=>new T.Color(h), mix=(a,b,t)=>C(a).lerp(C(b),t), pick=a=>a[Math.floor(R()*a.length)];

// ---- noise ----
const hsh=(x,y,z)=>{let n=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(z,2147483647-1000003);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295};
function n3(x,y,z){const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=t=>t*t*(3-2*t),u=f(x-i),v=f(y-j),w=f(z-k);let r=0;
 for(let c=0;c<8;c++){const a=c&1,b=c>>1&1,d=c>>2&1;r+=hsh(i+a,j+b,k+d)*(a?u:1-u)*(b?v:1-v)*(d?w:1-w)}return r*2-1}
const fbm=(x,y,z,o=3)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*n3(x,y,z);x*=2.03;y*=2.03;z*=2.03;a*=.5}return s};

// ---- many small pieces merged into one mesh, coloured per vertex ----
class Batch{constructor(){this.p=[];this.n=[];this.c=[];this.i=[]}
 add(g,m,col,tint){const P=g.attributes.position,N=g.attributes.normal,K=g.attributes.color,b=this.p.length/3,v=new V,nm=new T.Matrix3().getNormalMatrix(m);const c=col?C(col):C('#fff');
  for(let k=0;k<P.count;k++){v.fromBufferAttribute(P,k).applyMatrix4(m);this.p.push(v.x,v.y,v.z);v.fromBufferAttribute(N,k).applyMatrix3(nm).normalize();this.n.push(v.x,v.y,v.z);
   if(K)this.c.push(K.getX(k)*c.r,K.getY(k)*c.g,K.getZ(k)*c.b);else this.c.push(c.r,c.g,c.b);this.c.push(1)}
  if(g.index)for(let k=0;k<g.index.count;k++)this.i.push(g.index.getX(k)+b);else for(let k=0;k<P.count;k++)this.i.push(k+b)}
 mesh(m){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,4));g.setIndex(this.i);m.vertexColors=true;return new T.Mesh(g,m)}}
const M4=(p,q,s=[1,1,1])=>new T.Matrix4().compose(new V(...p),q,new V(...s));
const quat=(x,y,z)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z));
const rq=()=>quat(R()*7,R()*7,R()*7);
// sphere grid -> f(dir)->{p:[x,y,z],c:Color}; the seam and poles share normals
function blob(nu,nv,f){const pos=[],col=[],idx=[],d=new V;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const a=(i%nu)/nu*PI*2,b=j/nv*PI;d.set(Math.cos(b),Math.sin(b)*Math.cos(a),Math.sin(b)*Math.sin(a));const r=f(d,a,j/nv);pos.push(...r.p);const c=r.c||{r:1,g:1,b:1};col.push(c.r,c.g,c.b,1)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+nu+1;if(j)idx.push(a,b,a+1);if(j<nv-1)idx.push(a+1,b,b+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,4));g.setIndex(idx);g.computeVertexNormals();
 const N=g.attributes.normal;for(let j=0;j<=nv;j++){const a=j*(nu+1),b=a+nu;const v=new V(N.getX(a)+N.getX(b),N.getY(a)+N.getY(b),N.getZ(a)+N.getZ(b)).normalize();if(j==0)v.set(1,0,0);if(j==nv)v.set(-1,0,0);for(const k of j==0||j==nv?Array.from({length:nu+1},(_,q)=>a+q):[a,b])N.setXYZ(k,v.x,v.y,v.z)}
 const P=pos;const u=new V(P[3*(nu+2)]-P[0],P[3*(nu+2)+1]-P[1],P[3*(nu+2)+2]-P[2]);return g}

// ---- drop small capsules (two balls each) until they rest ----
function settle(items,collide,{steps=260,iters=5,g=.0011}={}){const n=items.length,N=n*2,P=new Float64Array(N*3),Q=new Float64Array(N*3),r=new Float64Array(N);
 items.forEach((it,k)=>{for(let e=0;e<2;e++){const a=(k*2+e)*3,s=e?1:-1;P[a]=it.p.x+it.d.x*it.h*s;P[a+1]=it.p.y+it.d.y*it.h*s;P[a+2]=it.p.z+it.d.z*it.h*s;r[k*2+e]=it.r}});Q.set(P);const cs=Math.max(...r)*2,v=new V;
 for(let s=0;s<steps;s++){for(let a=0;a<N*3;a++){const d=(P[a]-Q[a])*(s>steps*.75?.8:.965);Q[a]=P[a];P[a]+=d+(a%3==1?-g:0)}
  const H=new Map,key=(x,y,z)=>(x+512)*1048576+(y+512)*1024+z+512;for(let a=0;a<N;a++){const k=key(Math.floor(P[a*3]/cs),Math.floor(P[a*3+1]/cs),Math.floor(P[a*3+2]/cs));const l=H.get(k);l?l.push(a):H.set(k,[a])}
  const prs=[];for(let a=0;a<N;a++){const X=Math.floor(P[a*3]/cs),Y=Math.floor(P[a*3+1]/cs),Z=Math.floor(P[a*3+2]/cs);for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++){const l=H.get(key(X+x,Y+y,Z+z));if(l)for(const b of l)if(b>a&&(b>>1)!=(a>>1))prs.push(a,b)}}
  for(let t=0;t<iters;t++){for(let q=0;q<prs.length;q+=2){const a=prs[q]*3,b=prs[q+1]*3,dx=P[b]-P[a],dy=P[b+1]-P[a+1],dz=P[b+2]-P[a+2],l2=dx*dx+dy*dy+dz*dz,m=r[prs[q]]+r[prs[q+1]];if(l2<m*m){const l=Math.sqrt(l2)||1e-6,k=(m-l)/l*.5;P[a]-=dx*k;P[a+1]-=dy*k;P[a+2]-=dz*k;P[b]+=dx*k;P[b+1]+=dy*k;P[b+2]+=dz*k}}
   for(let k=0;k<n;k++){const a=k*6,b=a+3,dx=P[b]-P[a],dy=P[b+1]-P[a+1],dz=P[b+2]-P[a+2],l=Math.hypot(dx,dy,dz)||1e-6,e=(l-items[k].h*2)/l*.5;P[a]+=dx*e;P[a+1]+=dy*e;P[a+2]+=dz*e;P[b]-=dx*e;P[b+1]-=dy*e;P[b+2]-=dz*e}
   for(let a=0;a<N;a++){v.set(P[a*3],P[a*3+1],P[a*3+2]);const y=v.y;collide(v,r[a]);if(v.y!=y){Q[a*3]+=(P[a*3]-Q[a*3])*.35;Q[a*3+2]+=(P[a*3+2]-Q[a*3+2])*.35}P[a*3]=v.x;P[a*3+1]=v.y;P[a*3+2]=v.z}}}
 return items.map((it,k)=>{const a=k*6,A=new V(P[a],P[a+1],P[a+2]),B=new V(P[a+3],P[a+4],P[a+5]);return {...it,p:A.clone().add(B).multiplyScalar(.5),d:B.sub(A).normalize()}})}
const along=(d,roll)=>new T.Quaternion().setFromUnitVectors(new V(1,0,0),d).multiply(new T.Quaternion().setFromAxisAngle(new V(1,0,0),roll));

// ---- filled bags: a ring of cloth blown up from inside ----
function blow({pinT,pucker,press,bar,zmax=0,Nu,Nv,init,du,dv,pressure,steps=260,iters=14,sealB=0,sealT=0,mirror,pinB=false,bend=.12,slack=.012,sf=5,gravity=0,U,V:VV,zig=0,thick=.004,ply=()=>1}){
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
// ---- jars ----
function curvedLabel(r,h,a,map,rad=.05,normalMap){const nx=120,ny=80,pos=[],uv=[],nor=[],idx=[];for(let j=0;j<=ny;j++){const e=j/ny,y=h/2-(1-Math.cos(e*PI))/2*h,q=h/2-Math.abs(y),c=q<rad?rad-Math.sqrt(Math.max(0,rad*rad-(rad-q)**2)):0,hw=a/2-c/r;for(let i=0;i<=nx;i++){const t=(i/nx*2-1)*hw;pos.push(Math.sin(t)*r,y,Math.cos(t)*r);nor.push(Math.sin(t),0,Math.cos(t));uv.push(t/a+.5,y/h+.5)}}
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i,b=k+nx+1;idx.push(k,b,k+1,k+1,b,b+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);return new T.Mesh(g,mat({map,roughness:.6,side:T.DoubleSide,...(normalMap?{normalMap}:{})}))}
const paperN=()=>normalFrom(1024,1024,(c,w,h)=>noise(c,w,h,[[9000,1,3,.25],[300,10,40,.08]]),.7);
// fill = height up to which the inside is solid: contents sit straight in the glass, as a jar full of liquid looks
function jarGlass(r,h,nk,wall=.045,fill=0){const o=prof([[0,.02],[r*.72,.02,.02],[r*.8,0,.02],[r,0,.09],[r,h-.2,.17],[nk,h-.1,.04],[nk,h+.04]],14),i=prof([[nk-wall,h+.04],[nk-wall,h-.1,.04],...(fill?[[lerp(nk-wall,r-wall,.75),fill],[0,fill]]:[[r-wall,h-.22,.15],[r-wall,.07,.08],[0,.07]])],14);
 return mesh(lathe([...o,...i],200),mat({color:0xffffff,roughness:.01,transmission:1,ior:1.5,attenuationColor:C('#d8efe6'),attenuationDistance:3,thickness:1}))}
function lid(r,h,m,n=0){const G=new T.Group,g=lathe(prof([[0,h-.018],[r-.075,h-.018,.01],[r-.06,h,.012],[r,h,.045],[r,.07,.012],[r+.012,.05,.012],[r+.012,0,.014],[r-.02,0]],10).reverse(),480),p=g.attributes.position;
 if(n)for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=p.getY(k),q=sm(y,.07,.1)*(1-sm(y,h-.08,h-.045)),a=Math.atan2(z,x),s=1+q*.011*Math.pow(Math.abs(Math.cos(a*n/2)),.7);if(Math.hypot(x,z)>r*.9){p.setX(k,x*s);p.setZ(k,z*s)}}g.computeVertexNormals();G.add(mesh(g,m));return G}
const lidM=(c,metal)=>mat({color:c,metalness:metal?1:0,roughness:metal?.26:.33,clearcoat:metal?0:.6,clearcoatRoughness:.2,normalMap:normalFrom(1024,1024,(c,w,h)=>noise(c,w,h,[[600,6,40,.06]]),.6)});

// ---- label drawings ----
function dChilli(g,x,y,s,rot,red='#d42a1c',green='#3f7a3a'){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle=red;g.beginPath();g.moveTo(-10,-16);g.bezierCurveTo(60,-34,150,-10,210,62);g.bezierCurveTo(130,42,60,46,-6,22);g.closePath();g.fill();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(24,-10);g.quadraticCurveTo(80,-14,126,14);g.stroke();
 g.fillStyle=green;g.beginPath();g.ellipse(-12,2,20,25,0,0,7);g.fill();g.strokeStyle=green;g.lineWidth=11;g.beginPath();g.moveTo(-24,0);g.quadraticCurveTo(-56,-8,-66,-40);g.stroke();g.restore()}
function dShallot(g,x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle='#a8446a';g.beginPath();g.moveTo(0,-95);g.bezierCurveTo(8,-60,62,-46,62,10);g.bezierCurveTo(62,52,28,66,0,66);g.bezierCurveTo(-28,66,-62,52,-62,10);g.bezierCurveTo(-62,-46,-8,-60,0,-95);g.fill();g.strokeStyle='#e6a9bd';g.lineWidth=5;for(const k of [-.55,0,.55]){g.beginPath();g.moveTo(0,-62);g.quadraticCurveTo(k*105,0,k*30,56);g.stroke()}g.restore()}
function dPeanut(g,x,y,s,rot,c='#c98a43',l='#8a5320'){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle=c;g.beginPath();g.moveTo(0,-46);g.bezierCurveTo(26,-46,44,-70,80,-68);g.bezierCurveTo(122,-66,142,-34,142,0);g.bezierCurveTo(142,36,120,66,78,68);g.bezierCurveTo(44,70,26,46,0,46);g.bezierCurveTo(-26,46,-44,64,-76,62);g.bezierCurveTo(-116,60,-134,32,-134,0);g.bezierCurveTo(-134,-34,-112,-62,-74,-62);g.bezierCurveTo(-42,-62,-26,-46,0,-46);g.fill();g.strokeStyle=l;g.lineWidth=5;g.lineCap='round';for(const [a,b] of [[-104,-14],[-92,24],[-54,-34],[-46,4],[-14,-16],[-6,22],[30,-24],[36,20],[76,-38],[74,2],[70,40]]){g.beginPath();g.moveTo(a,b);g.lineTo(a+22,b);g.stroke()}g.restore()}

// ---- sambal ----
const flake=k=>{const o=k*7.3;return blob(12,8,(d)=>{const q=1+.38*fbm(d.x*1.5+o,d.y*1.5,d.z*1.5,2)*2;return {p:[d.x*q,d.y*q*.8,d.z*q*.42]}})};
const RED=['#b0180a','#bf210b','#a01407','#c9300c','#a81607','#c93a10','#b81c09'],BWN=['#b8641f','#d18a3a','#8a3d12','#c77430','#7a2f10'];
const sambalM=()=>mat({roughness:.28,clearcoat:1,clearcoatRoughness:.06});
function sambalBits(B,n,place,F,size=1){for(let k=0;k<n;k++){const t=R(),[p,q]=place(k);if(t<.13){const s=.012*size*rr(.8,1.2);B.add(F.seed,M4(p,q,[s,s*.8,s*.3]),pick(['#f0cf7a','#e8b95a','#f5dc98']))}else{const s=(.012+.034*Math.pow(R(),1.8))*size,sh=t>.8;B.add(pick(F.fl),M4(p,q,[s*rr(.9,1.5),s,s]),sh?pick(BWN):pick(RED))}}}
// Extra options on every product: font (lettering), simple:true (only Nalar + a bigger product name).
// Sambal also takes wet:true (oily, with an oil layer on top), kind 'merah'|'ijo', name.
// 1.24 wide x 1.29 tall. lid colour, lidMetal true/false, label paper, accent (brand + band), ink (product name), brand top line.
export function sambal({lid:lc='#d9a94e',lidMetal=true,label='#fbf1dc',accent='#c8231a',ink='#3b1a12',wet=false,kind='merah',name='Sambal Bawang',simple=false,font=SLAB}={}){const G=new T.Group,r=.62,h=1.12,inn=r-.045,top=wet?.8:.93,ijo=kind=='ijo';G.add(jarGlass(r,h,.5,.045,wet?.905:0));
 const F={fl:[1,2,3,4,5,6].map(flake),seed:new T.SphereGeometry(1,10,7)};
 const ri=y=>{const c=.09;let q=inn;if(y<.07+c)q=inn-c+Math.sqrt(Math.max(0,c*c-(c-(y-.07))**2));if(y>.84)q=inn-Math.pow((y-.84)/.2,1.8)*.12;return q-.008};
 // core
 const nu=300,nv=110,pos=[],col=[],idx=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const a=(i%nu)/nu*PI*2,y=.08+(top-.08)*Math.min(1,j/(nv-14)),k=j>nv-14?1-(j-nv+14)/14:1;const X=Math.sin(a),Z=Math.cos(a),n=fbm(X*9,y*14,Z*9,3),m=fbm(X*22+5,y*34,Z*22,2),q=(wet?ri(y)-.012-.022*Math.max(0,-n*2-.1)-.004*(m+.5):ri(y)-.003-.03*Math.max(0,-n*2-.15)-.007*(m+.5))*k;pos.push(X*q,y+(k<1?.03*n:0),Z*q);const c=mix('#7a0d04','#c22a08',T.MathUtils.clamp(.5+n*1.2+m*.9,0,1));if(m>.3)c.lerp(C('#c9601a'),.4);if(wet)c.copy(ijo?mix('#1c3006','#4d6a12',T.MathUtils.clamp(.4+n+m*.8,0,1)):mix('#4a0602','#a01c05',T.MathUtils.clamp(.4+n+m*.8,0,1)));col.push(c.r,c.g,c.b,1)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+nu+1;idx.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,4));g.setIndex(idx);g.computeVertexNormals();const cm=sambalM();cm.vertexColors=true;G.add(new T.Mesh(g,cm));
 if(!wet){const B=new Batch;sambalBits(B,2600,()=>{const a=rr(-2.2,2.2),y=rr(.1,top),q=ri(y)-rr(.008,.022);const e=quat(0,a+rr(-.3,.3),0).multiply(quat(rr(-.25,.25),0,R()*7));return [[Math.sin(a)*q,y,Math.cos(a)*q],e]},F);G.add(B.mesh(sambalM()));}else{const B=new Batch,A=ijo?['#4f7a18','#668f22','#3c6312','#7a9c2e','#557f1a']:['#a81306','#bd1c08','#8f0e04','#c92c0a','#b01806'],D=ijo?['#a8a850','#c2bb6a','#8a9a3a']:['#b0561a','#c97a30','#8a3510'];
  for(let k=0;k<2300;k++){const up=k<260,t=R(),a=up?R()*7:rr(-2.3,2.3),sd=t<.09,s=sd?.0125:.012+.036*Math.pow(R(),1.6);let y,q;if(up){q=Math.sqrt(R())*(ri(.8)-.04);y=top+.03*fbm(Math.sin(a)*9,11,Math.cos(a)*9,3)+rr(-.004,.012)}else{y=rr(.095,top);q=ri(y)-.007-s*.28}
   const e=up?quat(-PI/2+rr(-.4,.4),rr(-.4,.4),R()*7):quat(0,a+rr(-.1,.1),0).multiply(quat(rr(-.12,.12),0,R()*7));B.add(sd?F.seed:pick(F.fl),M4([Math.sin(a)*q,y,Math.cos(a)*q],e,sd?[s,s*.8,s*.3]:[s*rr(1,1.8),s,s*.62]),sd?pick(ijo?['#e6dfa0','#d8d28a']:['#f0c96a','#e6b452']):t>.82?pick(D):pick(A))}G.add(B.mesh(sambalM()));
  // the oil everything swims in, up to a clear layer on top
  const ot=.9,op=[[0,.078]];for(let y=.08;y<ot;y+=.012)op.push([ri(y)+.0045,y]);op.push([ri(ot)+.0045,ot],[ri(ot)-.03,ot-.005],[0,ot-.005]);G.add(mesh(lathe(op,160),mat({roughness:0,transmission:1,ior:1.02,specularIntensity:0,attenuationColor:C(ijo?'#98a010':'#e04806'),attenuationDistance:.2,thickness:1})))}
 const lab=canvas(2048,1200,(g,w,h)=>{g.fillStyle=label;g.fillRect(0,0,w,h);g.fillStyle=accent;g.fillRect(0,0,w,50);g.fillRect(0,h-230,w,230);
  if(simple){g.fillStyle=label;g.fillRect(0,50,w,h);g.fillStyle=accent;g.fillRect(0,h-50,w,50);text(g,'Nalar',w/2,600,`900 520px ${font}`,accent,'-6px','center');text(g,name,w/2,925,`900 ${name.length>11?184:236}px ${font}`,ink,'-3px','center');return}
  text(g,'Dapur',w/2,190,`700 128px ${font}`,ink,'2px','center');text(g,'Nalar',w/2,585,`900 410px ${font}`,accent,'-6px','center');text(g,name,w/2,800,`700 162px ${font}`,ink,'0px','center');
  text(g,'pedas gurih  ·  150 g',w/2,h-82,`700 98px ${font}`,label,'2px','center');dChilli(g,190,165,.85,.12,accent);g.save();g.translate(w,0);g.scale(-1,1);dChilli(g,190,165,.85,.12,accent);g.restore()});
 const L=curvedLabel(r+.005,wet?.56:.6,1.72,lab,.04,paperN());L.position.y=wet?.41:.47;G.add(L);
 const l=lid(.545,.24,lidM(lc,lidMetal),0);l.position.y=h-.075;G.add(l);return G}

// one chilli lying down, about L long along x, r thick, curve = sideways bend
export function chilli(L=1,r=.075,bendy=.5,col='#c4140c'){const G=new T.Group,n=90,m=36,pos=[],idx=[],cc=[];const P=t=>new V((t-.5)*L,0,bendy*L*(t-.4)*(t-.4)*(1+.4*Math.sin(t*4)));const rad=t=>r*Math.pow(Math.sin(PI*Math.min(1,.5+t*.0+.5*0))*1,1)*(t<.1?.72+.28*sm(t,0,.1):1)*Math.pow(Math.max(0,1-Math.pow(t,2.6)),.72)+.0015;
 for(let j=0;j<=n;j++){const t=j/n,p=P(t),d=P(Math.min(1,t+.01)).sub(P(Math.max(0,t-.01))).normalize(),s=new V(-d.z,0,d.x),q=rad(t);for(let i=0;i<=m;i++){const a=(i%m)/m*PI*2,w=q*(1+.09*fbm(t*7,Math.cos(a)*1.2+bendy*9,Math.sin(a)*1.2,2)*2);pos.push(p.x+s.x*Math.cos(a)*w,Math.max(0,q+Math.sin(a)*w),p.z+s.z*Math.cos(a)*w);const c=mix(col,'#7e0a08',T.MathUtils.clamp(.25+fbm(t*5,Math.cos(a),bendy*5,2),0,1));if(t<.05)c.lerp(C('#d8601c'),.3);cc.push(c.r,c.g,c.b,1)}}
 for(let j=0;j<n;j++)for(let i=0;i<m;i++){const a=j*(m+1)+i,b=a+m+1;idx.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(cc,4));g.setIndex(idx);g.computeVertexNormals();
 G.add(new T.Mesh(g,mat({vertexColors:true,roughness:.22,clearcoat:.9,clearcoatRoughness:.07,side:T.DoubleSide})));
 const gm=mat({color:'#4f7a26',roughness:.5}),p0=P(0),d0=P(.02).sub(p0).normalize(),yaw=Math.atan2(-d0.z,d0.x);
 const cal=mesh(lathe([[.0,-.05],[.018,-.048],[r*.5,-.03],[r*.8,0],[r*.84,.03],[r*.77,.034]],40),gm);cal.position.set(p0.x,rad(0)*1.0,p0.z);cal.rotation.set(0,yaw,-PI/2,'YXZ');G.add(cal);
 const cv=new T.CatmullRomCurve3([p0.clone().addScaledVector(d0,-.03),p0.clone().addScaledVector(d0,-.13).add(new V(0,.01,.02)),p0.clone().addScaledVector(d0,-.25).add(new V(0,-.01,.09))]);const st=mesh(new T.TubeGeometry(cv,30,.017,14),gm,[0,rad(0),0]);G.add(st);const e=cv.getPoint(1);G.add(mesh(new T.SphereGeometry(.021,16,12),mat({color:'#7d8a3a'}),[e.x,e.y+rad(0),e.z]));return G}
function shallotGeo(s=1,o=0,half=false){return blob(96,72,(d,a,v)=>{let rad=Math.pow(Math.sin(v*PI),.8),x=-Math.cos(v*PI);x=d.x;let q=.2*rad*(x>0?Math.pow(1-x*.72,.55):1)*(1+.05*Math.cos(a*3+o)+.018*Math.sin(a*17+3*fbm(v*2,a,o)));let X=x>0?x*.2+Math.pow(x,5)*.12:x*.17;if(x>.93)q=Math.max(q,.012);
  const st=fbm(Math.cos(a)*9+o,Math.sin(a)*9,v*1.6,3),st2=fbm(Math.cos(a)*30+o,Math.sin(a)*30,v*1.2,2);const c=mix('#8e2f4c','#c9788a',T.MathUtils.clamp(.45+st*1.2+st2*.7,0,1));if(x>.5)c.lerp(C('#b98a55'),sm(x,.55,.97));if(x<-.8)c.lerp(C('#c9a878'),sm(-x,.86,1));if(st>.25)c.lerp(C('#b0663c'),.45);return {p:[X*s,Math.cos(a)*q*s*1,Math.sin(a)*q*s],c}})}
const shM=()=>mat({vertexColors:true,roughness:.3,clearcoat:.35,clearcoatRoughness:.25});
// whole shallot on its side, about .5*s long
export function shallot(s,yaw,o=0,tilt=.12){const G=new T.Group,m=mesh(shallotGeo(s,o),shM());m.position.y=.185*s;m.rotation.set(o,yaw,tilt,'YZX');G.add(m);return G}
// cut shallot, face towards +z, centre at 0 (lean it yourself)
export function shallotHalf(s=1){const g=shallotGeo(s,2),p=g.attributes.position;for(let k=0;k<p.count;k++)if(p.getZ(k)>0)p.setZ(k,p.getZ(k)*.03);g.computeVertexNormals();const G=new T.Group;G.add(mesh(g,shM()));
 // cut face follows the outline
 const n=100,ps=[];const out=x=>{let q=.2*Math.pow(Math.sqrt(1-x*x),.8)*(x>0?Math.pow(1-x*.72,.55):1);return [(x>0?x*.2+Math.pow(x,5)*.12:x*.17)*s,q*s]};for(let i=0;i<=n;i++){const x=-Math.cos(i/n*PI)*.97;ps.push(out(x))}
 const sh=new T.Shape();ps.forEach(([x,y],i)=>i?sh.lineTo(x,y*.985):sh.moveTo(x,y*.985));[...ps].reverse().forEach(([x,y])=>sh.lineTo(x,-y*.985));const f=new T.ShapeGeometry(sh),P=f.attributes.position,u=f.attributes.uv;for(let k=0;k<P.count;k++)u.setXY(k,P.getX(k)/(.7*s)+.5,P.getY(k)/(.7*s)+.5);
 const draw=b=>(c,w)=>{c.fillStyle=b?'#999':'#f6e6e6';c.fillRect(0,0,w,w);c.translate(w/2,w/2);for(let k=0;k<7;k++){const e=1-k*.135;c.beginPath();for(let i=0;i<=n;i++){const [x,y]=ps[i];const X=((x+.17*s)*(.55+.45*e)-.17*s+.012*s*k)/(.7*s)*w,Y=y*e/(.7*s)*w;i?c.lineTo(X,-Y):c.moveTo(X,-Y)}for(let i=n;i>=0;i--){const [x,y]=ps[i];c.lineTo(((x+.17*s)*(.55+.45*e)-.17*s+.012*s*k)/(.7*s)*w,y*e/(.7*s)*w)}c.closePath();c.fillStyle=b?(k%2?'#aaa':'#888'):(k%2?'#f3dfe4':'#fdf4f1');c.fill();c.strokeStyle=b?'#333':k<1?'#8e2f4c':'#c98aa4';c.lineWidth=k<1?20:7;c.stroke()}};
 G.add(mesh(f,mat({map:canvas(1024,1024,draw(0)),normalMap:normalFrom(1024,1024,draw(1),1.2),roughness:.25,clearcoat:.6,clearcoatRoughness:.15}),[0,0,.012*s]));return G}
// white dish with sambal, .91 wide x .28 tall
export function sambalDish(){const G=new T.Group;G.add(mesh(lathe(prof([[0,.03],[.2,.03,.01],[.22,0,.01],[.25,0,.01],[.27,.03,.03],[.44,.15,.06],[.455,.2,.012],[.435,.2,.012],[.4,.15,.06],[.24,.06,.06],[0,.055]],10),200),mat({color:'#f6f1e7',roughness:.16,clearcoat:.5})));
 const H=(x,z)=>{const d=Math.hypot(x,z);return .135+.12*Math.pow(Math.max(0,1-d/.42),.8)+.035*fbm(x*9,z*9,2,3)*2*(1-sm(d,.34,.4))};
 const nu=140,nr=60,pos=[],col=[],idx=[];for(let j=0;j<=nr;j++)for(let i=0;i<=nu;i++){const a=(i%nu)/nu*PI*2,q=j/nr*(.398),x=Math.cos(a)*q,z=Math.sin(a)*q;pos.push(x,H(x,z)+.008*fbm(x*50,z*50,1,2),z);const c=mix('#8a0e05','#cc330c',T.MathUtils.clamp(.5+fbm(x*14,z*14,4,3)*1.4,0,1));col.push(c.r,c.g,c.b,1)}
 for(let j=0;j<nr;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+nu+1;idx.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,4));g.setIndex(idx);g.computeVertexNormals();const cm=sambalM();cm.vertexColors=true;cm.side=T.DoubleSide;G.add(new T.Mesh(g,cm));
 const F={fl:[1,2,3,4,5,6].map(flake),seed:new T.SphereGeometry(1,10,7)},B=new Batch;sambalBits(B,620,()=>{const a=R()*7,q=Math.sqrt(R())*.37,x=Math.cos(a)*q,z=Math.sin(a)*q;return [[x,H(x,z)+.008,z],quat(-PI/2+rr(-.5,.5),rr(-.5,.5),R()*7)]},F);G.add(B.mesh(sambalM()));return G}

// ---- peanuts ----
function kernel(o,half){return blob(32,16,(d,a)=>{let x=d.x,s=(x>0?1-.1*x:1+.02*x),q=(1+.05*fbm(d.x*2+o,d.y*2,d.z*2,2)*2)*s;const f=Math.pow(Math.max(.02,1-x*x),-.13),seam=Math.exp(-((Math.sin(a)/.13)**2))*.09*Math.sqrt(1-x*x);let y=d.y*f*q*.57*(1-seam),z=d.z*f*q*.53*(1-seam);const tip=x>.93?(x-.93)*1.1:0;if(half&&z>0){z*=.06;if(x>.55)z-=.05}
  const c=mix('#ffffff','#b87a48',T.MathUtils.clamp((Math.abs(Math.sin(a))<.1?.35:.1)+fbm(d.x*1.7+o*3,d.y*1.7,d.z*1.7,2)*1.5,0,.85));return {p:[x*(1+tip),y,z],c}})}
const NUT=['#e6b878','#dfa966','#ecc78e','#d69a55','#e3b06e','#cc8b48'],nutM=()=>mat({roughness:.52,clearcoat:.12,clearcoatRoughness:.4});
let NK;const nutK=()=>NK||(NK={w:[1,2,3,4].map(k=>kernel(k)),h:[5,6].map(k=>kernel(k,true))});
function nutsTo(B,list){const K=nutK();for(const q of list){const s=q.r/.57;B.add(R()<.13?pick(K.h):pick(K.w),M4(q.p.toArray(),along(q.d,R()*7),[s*q.k,s,s]),pick(NUT))}}
const nut=(p)=>{const r=rr(.056,.066);return {p,d:new V(rr(-1,1),rr(-.6,.6),rr(-1,1)).normalize(),r,h:r*.62,k:rr(.95,1.1)}};
// open:true = no lid, nuts heaped over the rim (1.6 tall).
// 1.16 wide x 1.69 tall. lid, lidMetal, label paper, ink (brand), accent (product name, drawing).
export function kacang({lid:lc='#2c5f52',lidMetal=false,label='#f6bf3c',ink='#5a2d14',accent='#a83a1a',open=false,simple=false,font=SLAB}={}){const G=new T.Group,r=.58,h=1.5,inn=r-.045;G.add(jarGlass(r,h,.47));
 const L=[];for(let y=.16;y<(open?4.1:2.9);y+=.13)for(let a=0;a<12;a++)L.push(nut(new V(Math.cos(a/12*PI*2+y)*.4,y,Math.sin(a/12*PI*2+y)*.4)));
 const col=(v,q)=>{const y=v.y;let R0=inn-.006;if(y<.17)R0=inn-.09+Math.sqrt(Math.max(0,.0081-(.16-Math.max(.07,y))**2));if(open&&y>h-.28)R0=lerp(R0,.42,sm(y,h-.28,h-.12));const l=Math.hypot(v.x,v.z)||1e-6;let m=R0-q;if(l>m){v.x*=m/l;v.z*=m/l}else if(l<.26+q&&y<1.0){const k=(.26+q)/l;v.x*=k;v.z*=k}if(v.y<.075+q)v.y=.075+q};
 const done=settle(L,col,{steps:420}).filter(q=>q.p.y<(open?h+.02+.12*(1-Math.hypot(q.p.x,q.p.z)/.42):1.2));const B=new Batch;nutsTo(B,done);G.add(B.mesh(nutM()));G.add(mesh(new T.CylinderGeometry(.24,.24,.95,40),mat({color:'#8a5528'}),[0,.56,0]));
 const lab=canvas(2048,1360,(g,w,h)=>{g.fillStyle=label;g.fillRect(0,0,w,h);g.strokeStyle=ink;g.lineWidth=12;g.beginPath();g.roundRect(46,46,w-92,h-92,60);g.stroke();
  if(simple){text(g,'Nalar',w/2,600,`900 500px ${font}`,ink,'-6px','center');text(g,'Kacang',w/2,880,`900 260px ${font}`,accent,'0px','center');text(g,'Panggang',w/2,1150,`900 260px ${font}`,accent,'0px','center');return}
  text(g,'Nalar',w/2,540,`900 460px ${font}`,ink,'-6px','center');text(g,'Kacang Panggang',w/2,790,`700 156px ${font}`,accent,'0px','center');dPeanut(g,w/2,1050,1.5,-.12,accent,label);text(g,'renyah',430,1090,`700 110px ${font}`,ink,'0px','center');text(g,'200 g',w-430,1090,`700 110px ${font}`,ink,'0px','center')});
 const l=curvedLabel(r+.005,.68,1.76,lab,.06,paperN());l.position.y=.6;G.add(l);const c=lid(.52,.27,lidM(lc,lidMetal),90);c.position.y=h-.085;if(!open)G.add(c);return G}
// n roasted peanuts dropped round (cx,cz) within s, same avoid as beans
export function peanuts(cx,cz,n,s,avoid=()=>{}){const L=[];for(let k=0;k<n;k++){const a=R()*7,d=Math.sqrt(R())*s*(k<n*.7?1:.5);L.push(nut(new V(cx+Math.cos(a)*d,.08+k*.03,cz+Math.sin(a)*d*.75)))}const B=new Batch;nutsTo(B,settle(L,(v,q)=>{if(v.y<q)v.y=q;avoid(v,q)},{steps:240+n}).filter(q=>Math.hypot(q.p.x-cx,q.p.z-cz)<s*1.6));return B.mesh(nutM())}
// peanut in its shell, .6*s long along x
export function shellNut(o=0,s=1){const g=blob(150,110,(d,a)=>{const x=d.x,X=x*.3,w=.118*Math.pow(Math.max(0,1-Math.pow(Math.abs(x),3.2)),.5)*(1-.2*Math.exp(-(((x+.02)/.26)**2)))*(x>0?1.03:.97);const rib=Math.pow(Math.abs(Math.sin(a*5.5+.35*Math.sin(x*9+o))),.45),cr=Math.pow(Math.abs(Math.sin(x*17+1.4*Math.sin(a*3+o)+fbm(x*4,a,o)*2)),.4),net=rib*.55+rib*cr*.45,q=w*(.93+.09*net+.03*fbm(x*9+o,d.y*5,d.z*5,2));
  const c=mix('#9c6a35','#e0b87c',T.MathUtils.clamp(net*1.05+fbm(x*5+o,d.y*4,d.z*4,3)*.6,0,1));return {p:[X*s,d.y/Math.hypot(d.y,d.z||1e-6)*q*s||0,d.z/(Math.hypot(d.y,d.z)||1e-6)*q*s],c}});const G=new T.Group;G.add(mesh(g,mat({vertexColors:true,roughness:.85}),[0,.108*s,0],[o,0,0]));return G}

// ---- coffee ----
function bean(o){return blob(30,20,(d,a)=>{const x=d.x;let y=d.y*.62*(d.y<0?.62:1),z=d.z*.72;let c=mix('#ffffff','#8a6a55',T.MathUtils.clamp(.4+fbm(x*3+o,d.y*3,d.z*3,2),0,1));return {p:[x,y,z],c}})}
function beanFull(o){const g=blob(44,30,(d)=>{const x=d.x;let y=d.y>0?d.y*.62:Math.max(d.y*.62,-.26-.05*(1-x*x)),z=d.z*.72;const e=z-.05*Math.sin(x*2.6+o),gr=d.y<0?Math.exp(-((e/.075)**2))*sm(1-Math.abs(x),0,.25):0;y+=gr*.2;const c=mix('#ffffff','#a88a70',T.MathUtils.clamp(.35+fbm(x*3+o,d.y*3,d.z*3,2),0,1));if(gr>.35)c.lerp(C('#e8b890'),.25);return {p:[x,y,z],c}});return g}
const BN=['#4a2814','#3c1e0e','#55301a','#42220f','#5e3519'];
// n coffee beans dropped round (cx,cz) within s; avoid(v,q) pushes a ball of radius q out of your objects
export function beans(cx,cz,n,s,avoid=()=>{},sz=1){const K=[1,2,3].map(beanFull),L=[];for(let k=0;k<n;k++){const a=R()*7,d=Math.sqrt(R())*s*(k<n*.7?1:.5),r=.062*sz*rr(.92,1.08);L.push({p:new V(cx+Math.cos(a)*d,.08+k*.03,cz+Math.sin(a)*d*.75),d:new V(rr(-1,1),0,rr(-1,1)).normalize(),r:r*.86,h:r*.62,q:r})}const B=new Batch;for(const b of settle(L,(v,q)=>{if(v.y<q)v.y=q;avoid(v,q)},{steps:240+n})){if(Math.hypot(b.p.x-cx,b.p.z-cz)>s*1.6)continue;const up=R()<.55?PI:0,low=b.p.y<b.r*1.2;const z=b.q/.72;const y=b.p.y-(low?b.r-(up?.62:.3)*z:0);B.add(pick(K),M4([b.p.x,y,b.p.z],along(b.d,up+rr(-.35,.35)*(low?.4:2)),[z*1.02,z,z]),pick(BN))}return B.mesh(mat({roughness:.34,clearcoat:.35,clearcoatRoughness:.3}))}
// about 1.25 wide x 2.1 tall x .66 deep. bag colour, label panel, ink (brand), accent (product name), sun, hill.
export function kopi({bag:base='#1f4438',label='#f4e6cb',ink='#1f4438',accent='#b2521f',sun='#e9793a',hill='#2f6a55',simple=false,font=SLAB}={}){const W=1.2,D=.66,H=2.25,nW=84,nD=46,Nu=2*(nW+nD),Nv=130,dv=H/(Nv-1),hs=[],ds=[];let y=0,pd=D/2;for(let j=0;j<Nv;j++){const s=j/(Nv-1),d=D/2*(1-sm(s,.56,.93)*.5-T.MathUtils.clamp((s-.56)/.37,0,1)*.5)+.0001;if(j)y+=Math.sqrt(Math.max(dv*dv*.2,dv*dv-(d-pd)**2));pd=d;hs.push(y);ds.push(d)}
 const init=(i,j)=>{const d=ds[j],g=Math.sqrt(Math.max(0,D*D/4-d*d))*.98,y=hs[j];let k=i;if(k<=nW)return [(k/nW-.5)*W,y,d];k-=nW;if(k<=nD){const t=k/nD*2-1;return [W/2-g*(1-Math.abs(t)),y,-t*d]}k-=nD;if(k<=nW)return [(.5-k/nW)*W,y,-d];k-=nW;const t=k/nD*2-1;return [-W/2+g*(1-Math.abs(t)),y,t*d]};
 const U=i=>i<=nW?.02+i/nW*.7:.72+(i-nW)/(Nu-nW)*.28;
 const g=blow({Nu,Nv,init,pressure:.00007,press:(i,j)=>i<nW||(i>nW+nD&&i<2*nW+nD)?1:(j<34?.7:j<70?.15:-.12),bar:true,ply:i=>i<=nW||(i>=nW+nD&&i<=2*nW+nD)?1:.35,pucker:(i,j,x,y)=>{if(i>nW||j>Nv-11)return 0;const e=(Nv-11-j)*dv,s=Math.min(i,nW-i)*W/nW;return (.014*ridge(fbm(x*5,e*.8,1,2))*Math.exp(-e/.22)*sm(e,0,.06)+.011*ridge(fbm(y*3.2+(x>0?7:0),s*2.5,2,2))*Math.exp(-s/.2)+.012*ridge(fbm(x*1.3+y*1.1+3,y*1.7-x*.7,6,2))*sm(y,.1,.4)*.6)*sm(s,0,.04)*sm(y,0,.12)},steps:200,iters:14,sealT:10,mirror:i=>{if(i<=nW)return 2*nW+nD-i;if(i>=nW+nD&&i<=2*nW+nD)return 2*nW+nD-i;const m=i<nW+nD?2*nW+nD-i:Nu+2*nW+nD-i;return m},pinB:true,bend:.2,slack:.014,sf:4,gravity:.00012,U,V:j=>j/(Nv-1)});
 const paint=(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);c.save();c.translate(.02*w,0);c.scale(.7*w/1200,h/2250);c.save();c.translate(0,-130);
  const shape=()=>{c.beginPath();c.roundRect(170,800,860,1180,430)};c.fillStyle=label;shape();c.fill();c.save();shape();c.clip();
  c.fillStyle=sun;c.beginPath();c.arc(600,1130,170,0,7);c.fill();c.fillStyle=hill;c.beginPath();c.moveTo(100,1250);c.quadraticCurveTo(360,1020,640,1210);c.quadraticCurveTo(860,1080,1100,1200);c.lineTo(1100,1320);c.lineTo(100,1320);c.fill();c.fillStyle=ink;c.beginPath();c.moveTo(100,1310);c.quadraticCurveTo(480,1160,800,1260);c.quadraticCurveTo(950,1310,1100,1240);c.lineTo(1100,1330);c.lineTo(100,1330);c.fill();c.fillStyle=label;c.fillRect(100,1325,1000,700);c.restore();
  if(simple){text(c,'Nalar',600,1570,`900 262px ${font}`,ink,'-6px','center');text(c,'Kopi',600,1735,`900 165px ${font}`,accent,'0px','center');text(c,'Bubuk',600,1880,`900 150px ${font}`,accent,'0px','center')}else{text(c,'Nalar',600,1575,`900 236px ${font}`,ink,'-4px','center');text(c,'Kopi Bubuk',600,1710,`700 104px ${font}`,accent,'0px','center');text(c,'200 g',600,1830,`600 64px ${SANS}`,ink,'2px','center');}c.restore();
  // one-way valve
  c.strokeStyle='rgba(255,255,255,.16)';c.lineWidth=6;c.beginPath();c.arc(600,470,52,0,7);c.stroke();c.fillStyle='rgba(0,0,0,.55)';for(let k=0;k<5;k++){c.beginPath();c.arc(600+Math.cos(k*1.257)*20,470+Math.sin(k*1.257)*20,6,0,7);c.fill()}c.restore()};
 const m=mat({map:canvas(2048,2048,paint),roughness:.52,sheen:.15,side:T.DoubleSide,normalMap:normalFrom(2048,2048,(c,w,h)=>{c.fillStyle='#808080';c.fillRect(0,0,w,h);for(let k=0;k<2500;k++){c.fillStyle=`rgba(${R()<.5?'0,0,0':'255,255,255'},.03)`;c.fillRect(R()*w,R()*h,rr(1,4),rr(1,4))}for(let y=6;y<.075*h;y+=16){const q=c.createLinearGradient(0,y,0,y+16);q.addColorStop(0,'#606060');q.addColorStop(.5,'#a8a8a8');q.addColorStop(1,'#606060');c.fillStyle=q;c.fillRect(0,y,w,16)}c.save();c.translate(.02*w,0);c.scale(.7*w/1200,h/2250);for(const [q,v] of [[58,'#6c6c6c'],[54,'#a0a0a0'],[50,'#b4b4b4'],[32,'#8c8c8c'],[28,'#a8a8a8']]){c.fillStyle=v;c.beginPath();c.arc(600,470,q,0,7);c.fill()}c.restore()},1.2)});
 const G=new T.Group;G.add(new T.Mesh(g,m));return G}

// ---- rice crackers ----
// open:true = torn open with rice crackers sticking out (2.25 tall). sub = small word under Nalar, name = two words.
// about 1.45 wide x 2.05 tall x .7 deep. bag colour, ray (stripes), label oval, ink (brand), light (words on the bag).
export function keripik({bag:base='#e8562a',ray='#f47a3a',label='#fff2d6',ink='#c7321a',light='#fff2d6',accent='#ffd77a',open=false,simple=false,sub='Snack',name=['Keripik','Beras'],font=SLAB}={}){const W=1.62,H=2.16,n=118,Nu=2*n,Nv=150,dvv=H/(Nv-1);const U=i=>i<=n?i/n*.8:.8+(i-n)/n*.2;
 const g=blow({Nu,Nv,du:W/n,dv:H/(Nv-1),init:(i,j)=>{const f=i<=n,t=f?i/n:2-i/n,q=j/(Nv-1),e=Math.sin(PI*(open?Math.min(.5,q):q));if(open&&q>.5){const k=sm(q,.5,1)*.17,w=W/2*(1-.09*sm(q,.5,1));const a=(t-.5)*PI;return [lerp((t-.5)*W,Math.sin(a)*w,sm(q,.5,1)),q*H*.985,(f?1:-1)*(.004+lerp(.1*Math.sin(PI*t),Math.cos(a)*.2,sm(q,.5,1)))]}return [(t-.5)*W,j/(Nv-1)*H,(f?1:-1)*(.004+.10*Math.sin(PI*t)*e)]},mirror:i=>i==0?0:Nu-i,pressure:.0006,zmax:.31,steps:260,iters:14,sealB:9,sealT:open?0:9,pinT:open,pucker:(i,j,x,y)=>{const b=j-9,t=Nv-10-j;if(b<0||t<0)return 0;const e=Math.min(b,t)*dvv,o=i>n?31:b<t?0:17,side=Math.min(i%n,n-i%n)*W/n;return .017*ridge(fbm(x*7+o,e*.9+o,1,2))*sm(e,0,.05)*Math.exp(-e/.2)+.009*ridge(fbm(y*5+o,side*2,i%n<n/2?3:9,2))*sm(side,0,.05)*Math.exp(-side/.16)*sm(e,.1,.3)+.007*fbm(x*2.6+o,y*2.6,5,2)*sm(e,0,.2)},bend:.05,slack:.012,sf:6,U,V:j=>j/(Nv-1),zig:.016});
 const paint=(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);c.save();c.scale(.8*w/1620,h/2160);
  c.save();c.translate(810,1010);c.fillStyle=ray;for(let k=0;k<20;k++){c.rotate(PI/10);c.beginPath();c.moveTo(0,0);c.lineTo(-90,-1700);c.lineTo(90,-1700);c.fill()}c.restore();
  c.fillStyle=label;c.beginPath();c.ellipse(810,880,520,320,-.06,0,7);c.fill();text(c,'Nalar',810,950,`900 262px ${font}`,ink,'-6px','center');text(c,sub,810,1085,`700 118px ${font}`,ink,'2px','center');
  if(simple){text(c,name[0],810,1420,`900 205px ${font}`,light,'0px','center');text(c,name[1],810,1640,`900 205px ${font}`,light,'0px','center')}else{text(c,name.join(' '),810,1390,`900 124px ${font}`,light,'0px','center');text(c,'gurih & renyah',810,1510,`700 76px ${font}`,accent,'0px','center');text(c,'100 g',810,1800,`700 72px ${SANS}`,light,'2px','center');}c.restore()};
 const m=mat({map:canvas(2048,2048,paint),roughness:.34,clearcoat:.5,clearcoatRoughness:.22,side:T.DoubleSide,normalMap:normalFrom(2048,2048,(c,w,h)=>{c.fillStyle='#808080';c.fillRect(0,0,w,h);for(const y of [0,h*(1-.058)])for(let x=0;x<w;x+=14){const q=c.createLinearGradient(x,0,x+14,0);q.addColorStop(0,'#666');q.addColorStop(.5,'#a0a0a0');q.addColorStop(1,'#666');c.fillStyle=q;c.fillRect(x,y,14,h*.058)}},1.1)});
 const G=new T.Group;G.add(new T.Mesh(g,m));if(open){const gi=g.clone();gi.setIndex(Array.from(g.index.array).slice(Math.floor(Nv*.5)*Nu*6));const li=mesh(gi,mat({color:'#cfcac0',roughness:.35,metalness:.6,side:T.DoubleSide}));li.scale.set(.985,.997,.97);G.add(li);
  // grains that would poke through the foil are left out: compare each with the nearest point of the front and back sheet
  const Q=g.attributes.position,row=Nu+1,near=(x,y,a,b)=>{let d=1e9,z=0;for(let j=Math.floor(Nv*.6);j<Nv;j++)for(let i=a;i<=b;i++){const k=j*row+i,e=(Q.getX(k)-x)**2+(Q.getY(k)-y)**2;if(e<d){d=e;z=Q.getZ(k)}}return [d,z]};let rim=1e9;for(let i=0;i<=Nu;i++)rim=Math.min(rim,Q.getY((Nv-1)*row+i));
  const inside=v=>{const y=Math.min(v.y,rim-.03),f=near(v.x,y,0,n),b=near(v.x,y,n,Nu);return f[0]<.0009&&b[0]<.0009&&v.z<f[1]-.055&&v.z>b[1]+.055};
  G.add(crackers([[-.4,2.06,.03,1.45,.1,.25,.25],[.02,2.0,.1,1.3,.5,0,.27],[.36,2.08,.02,1.5,2,-.2,.26],[-.18,2.17,-.05,1.7,.4,.15,.27],[.2,2.12,-.09,1.75,.9,-.1,.27]],inside))}return G}
// one cracker = many puffed grains pressed into a wavy disc
let GR;function cracker(B,m,r=.27,keep){GR=GR||[1,2,3].map(k=>blob(9,7,d=>{const q=1+.3*fbm(d.x*1.4+k*5,d.y*1.4,d.z*1.4,2)*2;return {p:[d.x*q,d.y*q*.74,d.z*q*.72]}}));const o=R()*50,n=300;
 for(let k=0;k<n;k++){const a=k*2.39996+rr(-.2,.2),d=Math.sqrt((k+.5)/n)*r*(1+.05*fbm(Math.cos(a)*2+o,Math.sin(a)*2,0,2)*2),x=Math.cos(a)*d,z=Math.sin(a)*d,wv=.05*fbm(x*3+o,z*3,1,2)*2+.35*d*d;const y=wv+rr(-.014,.014);const e=T.MathUtils.clamp(d/r+rr(-.35,.25),0,1);const c=mix(pick(['#f6e3b4','#f0d59a','#fbeecb']),pick(['#cf8a3c','#b86f2a','#d99c4c']),Math.min(1,Math.pow(e,2.2)*.8+(R()<.2?.35:.08)));
  const s=rr(.026,.034);const kind=pick(GR),mm=m.clone().multiply(M4([x,y,z],quat(rr(-.5,.5),R()*7,rr(-.5,.5)),[s*1.12,s,s]));if(!keep||keep(new V().setFromMatrixPosition(mm)))B.add(kind,mm,'#'+c.getHexString())}}
// list of [x,y,z,rotX,rotY,rotZ,radius=.27]; a flat cracker rests at y=.03
export function crackers(list,keep){const B=new Batch;for(const [x,y,z,rx,ry,rz,r] of list)cracker(B,M4([x,y,z],quat(rx,ry,rz)),r,keep);return B.mesh(mat({roughness:.5,clearcoat:.12,clearcoatRoughness:.4}))}
export { SLAB, V, PI, sm, lerp, C, mix, pick, fbm, n3, Batch, M4, quat, blob, settle, along, ridge, blow, curvedLabel, paperN, jarGlass, lid, lidM, dChilli, kernel, bean };
