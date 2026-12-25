// Nalar clothes models. Every product returns a T.Group resting on y=0, centred on x/z. 1 unit = about 15 cm (hanging tee: 33 cm).
// detail: 2 = close-up, 1 = lighter mesh for group pictures.
import { T, RoundedBoxGeometry, mat, mesh, lathe, prof, canvas, normalFrom, text, SANS, R, rr, underCloth } from '../kit.js';
export const SERIF='"Didot","Bodoni 72",serif';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const tint=(c,to,k)=>new T.Color(c).lerp(new T.Color(to),k);
// ---- smooth value noise, about -1..1
const h2=(i,j)=>{let n=Math.imul(i,374761393)+Math.imul(j,668265263)|0;n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/2147483648-1};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return (h2(i,j)*(1-u)+h2(i+1,j)*u)*(1-v)+(h2(i,j+1)*(1-u)+h2(i+1,j+1)*u)*v};
const fbm=(x,y)=>vn(x,y)*.6+vn(x*2.1+7,y*2.1+3)*.28+vn(x*4.3+1,y*4.3+9)*.12;

// ---- cloth solver on typed arrays. L: flat [a,b,rest,k,...]
function solve(P,L,{steps=200,iters=10,g=.0006,damp=.98,force,collide}){const N=P.length/3,Q=P.slice(),m=L.length/4,A=new Int32Array(m),B=new Int32Array(m),D=new Float32Array(m),K=new Float32Array(m);
 for(let i=0;i<m;i++){A[i]=L[i*4]*3;B[i]=L[i*4+1]*3;D[i]=L[i*4+2];K[i]=L[i*4+3]*.5}
 for(let s=0;s<steps;s++){const f=s/steps;for(let i=0;i<N*3;i++){const v=(P[i]-Q[i])*damp;Q[i]=P[i];P[i]+=v;if(i%3==1)P[i]-=g}
  if(force)force(P,f,s);
  for(let t=0;t<iters;t++){for(let i=0;i<m;i++){const a=A[i],b=B[i],x=P[b]-P[a],y=P[b+1]-P[a+1],z=P[b+2]-P[a+2],l=Math.sqrt(x*x+y*y+z*z)||1e-6,e=(l-D[i])/l*K[i];P[a]+=x*e;P[a+1]+=y*e;P[a+2]+=z*e;P[b]-=x*e;P[b+1]-=y*e;P[b+2]-=z*e}
   if(collide&&(t%3==2||t==iters-1))collide(P,Q,f)}}
 return P}
const link=(L,P,a,b,k,s=1)=>L.push(a,b,Math.hypot(P[a*3]-P[b*3],P[a*3+1]-P[b*3+1],P[a*3+2]-P[b*3+2])*s,k);
function normals(P,idx){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));g.setIndex(idx);g.computeVertexNormals();return g.attributes.normal.array}
function geo(pos,uv,idx){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
// smooth a grid up k times (Catmull-Rom)
function up(A,k){if(k<2)return A;const cr=(a,b,c,d,t)=>a.map((_,i)=>.5*((2*b[i])+(c[i]-a[i])*t+(2*a[i]-5*b[i]+4*c[i]-d[i])*t*t+(3*b[i]-a[i]-3*c[i]+d[i])*t*t*t));
 const line=r=>{const o=[],n=r.length,ex=(p,q)=>p.map((v,i)=>2*v-q[i]);for(let i=0;i<n-1;i++){const a=i?r[i-1]:ex(r[0],r[1]),d=i<n-2?r[i+2]:ex(r[n-1],r[n-2]);for(let t=0;t<k;t++)o.push(cr(a,r[i],r[i+1],d,t/k))}o.push(r[n-1]);return o};
 const H=A.map(line),W=H[0].length,cols=[];for(let i=0;i<W;i++)cols.push(line(H.map(r=>r[i])));return cols[0].map((_,j)=>cols.map(c=>c[j]))}
// grid of [x,y,z,u,v] -> cloth with thickness t (grows to the inside). lift(u,v) raises the outside, for hems
function solid(A,t,flip=false,lift){const ny=A.length,nx=A[0].length,P=[],uv=[],idx=[],n=nx*ny;for(const r of A)for(const p of r){P.push(p[0],p[1],p[2]);uv.push(p[3],p[4])}
 const quad=(a,b,c,d,f)=>f?idx.push(a,c,b,b,c,d):idx.push(a,b,c,b,d,c);
 for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i;quad(a,a+1,a+nx,a+nx+1,flip)}
 const N=normals(P,idx),O=P.slice();for(let i=0;i<n;i++){const l=lift?lift(uv[i*2],uv[i*2+1]):0;for(let c=0;c<3;c++){O[i*3+c]=P[i*3+c]-N[i*3+c]*t;P[i*3+c]+=N[i*3+c]*l}}
 const m=idx.length;for(let i=0;i<m;i+=3)idx.push(idx[i]+n,idx[i+2]+n,idx[i+1]+n);
 const ring=[];for(let i=0;i<nx;i++)ring.push(i);for(let j=1;j<ny;j++)ring.push(j*nx+nx-1);for(let i=nx-2;i>=0;i--)ring.push((ny-1)*nx+i);for(let j=ny-2;j>=0;j--)ring.push(j*nx);
 for(let k=0;k<ring.length-1;k++){const a=ring[k],b=ring[k+1];quad(a,a+n,b,b+n,flip)}
 return geo([...P,...O],[...uv,...uv],idx)}
// patch that follows a surface: f(u,v 0..1)->[x,y,z]
const patch=(f,m,nx=60,ny=40,h=.014,t=-.002)=>{const G=[];for(let j=0;j<=ny;j++){const r=[];for(let i=0;i<=nx;i++)r.push([...f(i/nx,j/ny),i/nx,j/ny]);G.push(r)}return mesh(solid(G,t,false,()=>h),m)};

// ---- fabrics (uv is in world units, so repeat = tiles per unit)
const rep=(t,x,y=x)=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y);return t};
const jerseyN=(k=1.5)=>normalFrom(1024,1024,(g,w)=>{g.fillStyle='#4a4a4a';g.fillRect(0,0,w,w);const n=64,s=w/n;g.lineCap='round';for(let y=-1;y<=n;y++)for(let x=0;x<n;x++){const v=150+rr(-40,60);g.strokeStyle=`rgb(${v},${v},${v})`;g.lineWidth=s*.36;const X=x*s,Y=y*s;g.beginPath();g.moveTo(X+s*.22,Y);g.lineTo(X+s*.44,Y+s*1.05);g.moveTo(X+s*.78,Y);g.lineTo(X+s*.56,Y+s*1.05);g.stroke()}},k);
const weaveN=()=>normalFrom(1024,1024,(g,w)=>{const n=96,s=w/n;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=(x+y)%2,v=(u?165:100)+rr(-28,28);g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x*s,y*s,s+1,s+1);g.fillStyle='rgba(0,0,0,.35)';u?g.fillRect(x*s,y*s,s*.2,s):g.fillRect(x*s,y*s,s,s*.2)}},1.5);
const heather=(c,a=.1)=>canvas(1024,1024,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<26000;i++){g.fillStyle=`rgba(${R()<.5?'0,0,20':'255,255,255'},${a*R()})`;g.fillRect(R()*w,R()*h,rr(1,3),rr(3,12))}});
// stripes repeat every 2.8 units; n stripes in that height, `ratio` = share of the coloured stripe
const stripeTex=({bg='#f5efe3',fg='#c4553a',n=22,ratio=.42})=>canvas(2048,2048,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);const p=h/n;g.fillStyle=fg;for(let i=0;i<n;i++)g.fillRect(0,i*p,w,p*ratio);for(let i=0;i<60000;i++){g.fillStyle=`rgba(${R()<.5?'0,0,0':'255,255,255'},${R()*.05})`;g.fillRect(R()*w,R()*h,2,rr(2,7))}});
const fabric=(c,o={})=>mat({roughness:.93,sheen:.5,sheenRoughness:.55,sheenColor:tint(c,'#fff',.35),side:T.DoubleSide,...o});
const teeMat=(color,stripe)=>stripe?fabric(stripe.bg||'#f5efe3',{color:'#fff',map:rep(stripeTex(stripe),1/2.8),normalMap:rep(jerseyN(1.3),1.3),sheen:.3}):fabric(color,{color:'#fff',map:rep(heather(color,.14),.9),normalMap:rep(jerseyN(1.5),1.3)});
const printMat=print=>{const m=mat({map:canvas(2048,2048,print),transparent:true,roughness:.8,normalMap:rep(jerseyN(.7),1.6),side:T.DoubleSide});return m};

// ---- band with real ribs along a path. pts:[pos,inward dir,up]
function ribBand(pts,w,t,pitch,m,amp=.0045){const seg=22,pos=[],uv=[],idx=[];let L=0;pts.forEach(([c,d,u],i)=>{if(i)L+=c.distanceTo(pts[i-1][0]);const r=Math.cos(L/pitch*Math.PI*2);
  for(let k=0;k<=seg;k++){const a=k/seg*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a),x=Math.sign(ca)*Math.pow(Math.abs(ca),.5)*w/2,y=Math.sign(sa)*Math.pow(Math.abs(sa),.75)*t/2*(1-.25*ca*ca)+(sa>0?1:-1)*amp*r*Math.min(1,Math.abs(sa)*2.5);
   const p=c.clone().addScaledVector(d,x).addScaledVector(u,y);pos.push(p.x,p.y,p.z);uv.push(L,x)}
  if(i)for(let k=0;k<seg;k++){const a=(i-1)*(seg+1)+k,b=a+seg+1;idx.push(a,b,a+1,a+1,b,b+1)}});return mesh(geo(pos,uv,idx),Object.assign(m.clone(),{side:T.DoubleSide}))}
function stitches(pts,m,len=.024,gap=.036,r=.0042){const G=new T.Group(),c=new T.CatmullRomCurve3(pts),n=Math.floor(c.getLength()/gap),g=new T.SphereGeometry(1,8,6);for(let i=0;i<n;i++){const p=c.getPointAt((i+.5)/n),x=mesh(g,m);x.position.copy(p);x.scale.set(r,r*.8,len/2);x.lookAt(p.clone().add(c.getTangentAt((i+.5)/n)));G.add(x)}return G}
const twist=()=>rep(normalFrom(256,256,(g,w)=>{g.fillStyle='#333';g.fillRect(0,0,w,w);g.strokeStyle='#ddd';g.lineWidth=52;for(let k=-3;k<6;k++){g.beginPath();g.moveTo(k*85-128,-20);g.lineTo(k*85+128,w+20);g.stroke()}},2.5),1);
// round cord through points ([x,y,z] or Vector3), radius r
export const cord=(pts,r,m,seg=200)=>{const c=new T.CatmullRomCurve3(pts.map(p=>p.isVector3?p:new T.Vector3(...p)));const g=new T.TubeGeometry(c,seg,r,12);const uv=g.attributes.uv,L=c.getLength();for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*L/r/6,uv.getY(i));return mesh(g,m)};
export const cordMat=(c='#f4ead8')=>mat({color:c,roughness:.85,normalMap:twist()});

// ---- tags
// Paper hang tag, stands on y=0 facing +z, .62 x .98, thin. lines: small text under the name. userData.hole = string point
export function hangTag({name='Nalar',lines=[],bg='#f6f0e4',fg='#2b2a33',w=.62,h=.98,font=SERIF,size=330}={}){const G=new T.Group(),s=new T.Shape(),r=.05,c=.13;s.moveTo(-w/2+r,0);s.lineTo(w/2-r,0);s.quadraticCurveTo(w/2,0,w/2,r);s.lineTo(w/2,h-c);s.lineTo(w/2-c,h);s.lineTo(-w/2+c,h);s.lineTo(-w/2,h-c);s.lineTo(-w/2,r);s.quadraticCurveTo(-w/2,0,-w/2+r,0);
 const ho=new T.Path();ho.absarc(0,h-.11,.032,0,7);s.holes.push(ho);const g=new T.ExtrudeGeometry(s,{depth:.012,bevelEnabled:true,bevelSize:.003,bevelThickness:.003,bevelSegments:2,curveSegments:24});const uv=g.attributes.uv,p=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/w+.5,p.getY(i)/h);
 G.add(mesh(g,mat({roughness:.8,map:canvas(1024,1618,(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);for(let i=0;i<9000;i++){g.fillStyle=`rgba(90,60,20,${R()*.05})`;g.fillRect(R()*W,R()*H,rr(1,8),2)}text(g,name,W/2,H*.56,`600 ${size}px ${font}`,fg,'0px','center');g.fillStyle=fg;g.fillRect(W/2-70,H*.64,140,6);lines.forEach((t,i)=>text(g,t,W/2,H*.745+i*110,`500 82px ${SANS}`,fg,'1px','center'))})})));
 G.add(mesh(new T.TorusGeometry(.04,.009,12,40),mat({color:'#b08a4e',metalness:1,roughness:.3}),[0,h-.11,.016]));G.userData.hole=[0,h-.11,.016];return G}
// texture for a woven label, 2:1
export const wovenTex=({bg='#f3ede0',fg='#252c58',name='Nalar',size=330,font=SERIF,sub,stitch=true}={})=>canvas(1024,512,g=>{const W=1024,H=512;g.fillStyle=bg;g.fillRect(0,0,W,H);text(g,name,W/2,(sub?H*.44:H/2)+size*.31,`600 ${size}px ${font}`,fg,'4px','center');if(sub)text(g,sub,W/2,H*.87,`600 84px ${SANS}`,fg,'16px','center');if(stitch){g.strokeStyle=fg;g.globalAlpha=.55;g.lineWidth=7;g.setLineDash([26,15]);g.strokeRect(24,24,W-48,H-48);g.setLineDash([])}g.globalAlpha=.1;for(let y=0;y<H;y+=6){g.fillStyle=y%12?'#000':'#fff';g.fillRect(0,y,W,3)}});
const wovenN=()=>normalFrom(1024,512,(g,w,h)=>{for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8){const v=((x+y)/8%2?165:95)+rr(-15,15);g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,8,8)}},1.2);
const labelMat=o=>mat({map:wovenTex(o),normalMap:wovenN(),roughness:.8,side:T.DoubleSide});

// ---- folded sheet: a flat rounded slab, bent along a [z,y] path, then given real buckled wrinkles by the solver
function bend(path){const c=new T.CatmullRomCurve3(path.map(([z,y])=>new T.Vector3(0,y,z)),false,'centripetal');c.arcLengthDivisions=800;const len=c.getLength();return {L:len,at:s=>{const t=clamp(s/len),p=c.getPointAt(t),d=c.getTangentAt(t);return {z:p.z,y:p.y,nz:-d.y,ny:d.z}}}}
// from the bottom layer's back, round the front, to the top layer's back
const cpath=(back0,front,back1,y0,y1)=>{const r=(y1-y0)/2,o=[];for(let i=0;i<=5;i++)o.push([back0+(front-r-back0)*i/6,y0]);for(let k=0;k<=8;k++){const a=-Math.PI/2+k/8*Math.PI;o.push([front-r+Math.cos(a)*r,y0+r+Math.sin(a)*r])}for(let i=1;i<=6;i++)o.push([front-r+(back1-front+r)*i/6,y1]);return o};
function sheet({w,path,t,nt=120,nb=40,nr=9,ns=170,wob=.012,sd=0,grow=0,tail,lump=.1,steps=90,lim=.045,crease=0,calm}){const B=bend(path),r=t/2,a=w-r,X=[];
 const seg=(n,f)=>{for(let i=0;i<n;i++)X.push(f(i/n))};seg(nt,k=>[-a+2*a*k,r,-a+2*a*k]);seg(nr,k=>[a+Math.sin(k*Math.PI)*r,Math.cos(k*Math.PI)*r,a+k*Math.PI*r]);seg(nb,k=>[a-2*a*k,-r,a+Math.PI*r+2*a*k]);seg(nr,k=>[-a-Math.sin(k*Math.PI)*r,-Math.cos(k*Math.PI)*r,3*a+Math.PI*r+k*Math.PI*r]);
 const nq=X.length,per=4*a+2*Math.PI*r,P=new Float32Array(nq*(ns+1)*3),S=[];
 const at=(x,n,s)=>{const e=clamp(Math.min(s,B.L-s)/r),k=Math.sqrt(1-(1-e)*(1-e))+.02,b=B.at(s),side=x>0?1:-1,wx=x+side*wob*fbm(s*2.2+sd,side*5+sd)*Math.min(1,Math.abs(x)/a),nn=n*k*(1+lump*fbm(x*2+sd,s*2-sd));let z=b.z+nn*b.nz;const y=b.y+nn*b.ny;if(tail)z=tail(wx,z,y,s/B.L);return [wx,y,z]};
 for(let j=0;j<=ns;j++){const s=B.L*j/ns;S.push(s);for(let i=0;i<nq;i++)P.set(at(X[i][0],-X[i][1],s),(j*nq+i)*3)}
 const idx=[];for(let j=0;j<ns;j++)for(let i=0;i<nq;i++){const a0=j*nq+i,b0=j*nq+(i+1)%nq;idx.push(a0,b0,a0+nq,b0,b0+nq,a0+nq)}
 if(grow){const N0=normals(P,idx),P0=P.slice(),L=[];
  for(let j=0;j<=ns;j++)for(let i=0;i<nq;i++){const a0=j*nq+i,i1=(i+1)%nq,gx=X[i][0],G=1+grow*clamp(.35+1.1*fbm(gx*1.5+sd+4,S[j]*1.5+sd),0,1.2);
   link(L,P,a0,j*nq+i1,1,G);link(L,P,a0,j*nq+(i+2)%nq,.12,G);if(j<ns){link(L,P,a0,a0+nq,1,G);link(L,P,a0,a0-i+nq+i1,.5,G);link(L,P,j*nq+i1,a0+nq,.5,G)}if(j<ns-1)link(L,P,a0,a0+2*nq,.12,G)}
  for(let j=0;j<=ns;j++)for(let i=0;i<nq;i++){const k=(j*nq+i)*3,x=X[i][0],q=S[j],c=.5+.5*fbm(x*.9+sd,q*.9),h=.022*grow/.03*c*Math.pow(1-Math.abs(vn(x*2.1+q*1.3+sd*3+.6*vn(x*2,q*2),q*1.1-x*.7)),3)+rr(0,.0008);for(let c=0;c<3;c++)P[k+c]+=N0[k+c]*h}
  solve(P,L,{steps,iters:8,g:.00025,damp:.9,collide:P=>{for(let i=0;i<P.length;i+=3){const d=(P[i]-P0[i])*N0[i]+(P[i+1]-P0[i+1])*N0[i+1]+(P[i+2]-P0[i+2])*N0[i+2],e=d<0?-d:d>lim?lim-d:0;if(e){P[i]+=N0[i]*e;P[i+1]+=N0[i+1]*e;P[i+2]+=N0[i+2]*e}if(P[i+1]<.003)P[i+1]=.003}}})
  // creases: soft dents plus a few sharper, bent ridges
  if(crease)for(let j=0;j<=ns;j++)for(let i=0;i<nq;i++){const k=(j*nq+i)*3,x=X[i][0],q=S[j],wx=x+.22*vn(x*1.7+sd,q*1.7),wq=q+.22*vn(x*1.6+9,q*1.6+sd);
   const rd=(a,f,o)=>{const u=wx*Math.cos(a)+wq*Math.sin(a),v=-wx*Math.sin(a)+wq*Math.cos(a);return Math.pow(1-Math.abs(vn(u*f+o,v*f*.32+o*2)),3.6)*clamp(.2+1.3*vn(u*1.1+o*3,v*1.1-o))};
   const h=crease*(calm?calm(P0[k],P0[k+2],q/B.L):1)*(.02*fbm(wx*2.4+sd,wq*2.4)+.038*rd(.45,2.7,sd+1)+.034*rd(-.6,3.1,sd+5)+.022*rd(1.35,4.4,sd+8)+.012*rd(.1,7,sd+3));for(let c=0;c<3;c++)P[k+c]+=N0[k+c]*h;if(P[k+1]<.003)P[k+1]=.003}}
 return {P,nq,ns,X,S,per,nt,L:B.L,at,
  geo(){const pos=[],uv=[],ix=[],N=normals(P,idx),nn=[];for(let j=0;j<=ns;j++)for(let i=0;i<=nq;i++){const k=(j*nq+i%nq)*3;pos.push(P[k],P[k+1],P[k+2]);nn.push(N[k],N[k+1],N[k+2]);uv.push(i==nq?per:X[i][2]+a,S[j])}for(let j=0;j<ns;j++)for(let i=0;i<nq;i++){const a0=j*(nq+1)+i,b0=a0+nq+1;ix.push(a0,a0+1,b0,a0+1,b0+1,b0)}const g=geo(pos,uv,ix);g.setAttribute('normal',new T.Float32BufferAttribute(nn,3));return g},
  top(x,z){let W=0,y=0;for(let j=Math.floor(ns*.45);j<=ns;j++)for(let i=0;i<nt;i++){const k=(j*nq+i)*3,d=(P[k]-x)**2+(P[k+2]-z)**2;if(d<.002){const q=1/(d*d+1e-8);W+=q;y+=q*P[k+1]}}return W?y/W:0}}}

// lay a hang tag flat on a model at x,z, turned by rot; string goes to point `to` [x,z]
export function layTag(G,tag,x,z,rot,to,strc='#f4ead8'){const H=[[-.2,0],[.2,0],[-.2,.8],[.2,.8],[0,.4]].map(([a,b])=>{const c=Math.cos(rot),s=Math.sin(rot);return G.userData.top(x+a*c-b*s,z-a*s-b*c)}),y=Math.max(...H)+.006;
 const o=new T.Group();tag.rotation.x=-Math.PI/2;o.add(tag);o.rotation.y=rot;o.position.set(x,y,z);G.add(o);const [,h]=tag.userData.hole,c=Math.cos(rot),s=Math.sin(rot),hx=x-h*s,hz=z-h*c;
 if(to){const m=cordMat(strc),pt=(k,o)=>{const X=hx+(to[0]-hx)*k+o,Z=hz+(to[1]-hz)*k;return [X,G.userData.top(X,Z)+.014,Z]};for(const d of [-1,1])G.add(cord([[hx,y-.004,hz+.02],[hx+d*.006,y+.026,hz-.01],[hx+(to[0]-hx)*.18,Math.max(y+.012,pt(.18,0)[1]),hz+(to[1]-hz)*.18],pt(.4,d*.03),pt(.7,d*.035),pt(.92,d*.012),[to[0],G.userData.top(...to)-.01,to[1]]],.008,m,120))}return o}

// Shop-folded t-shirt lying flat, collar at the back (-z). About 1.8 wide x 2.1 deep x .33 high; look from above.
// color | stripe {bg,fg,n,ratio} | collar colour | label {bg,fg,name,sub} | print(ctx,w,h): drawn on a clear 2048 square, 1.2 units wide on the chest | tag = hangTag options or null | wrinkle 0..1.5, seed changes the creases | foldLabel = woven label on the front fold, for stacks
export function foldedTee({color='#28355f',stripe=null,collar=null,label={},print=null,tag=null,wrinkle=1,seed=3,foldLabel=null}={}){const G=new T.Group(),W=.86,F=1.02,B=-1.02,nw=.5,D=.6,y1=.285,cc=collar||(stripe?stripe.bg||'#f5efe3':color);
 const m=teeMat(color,stripe),zE=B,A=sheet({w:W,t:.056,path:cpath(B+.12,F,zE,.185,y1),grow:.02*wrinkle+.0001,crease:wrinkle,calm:(x,z,q)=>q<.5?1:ss(.9,1.35,Math.hypot(x/nw,Math.max(0,z-zE)/D)),sd:seed,nt:170,ns:230,tail:(x,z,y,q)=>q<.5?z:z+ss(.2,-1,z)*.13*ss(nw-.08,W,Math.abs(x))});
 for(let j=Math.floor(A.ns*.5);j<=A.ns;j++)for(let i=0;i<A.nt;i++){const k=(j*A.nq+i)*3,e=Math.hypot(A.P[k]/nw,Math.max(0,A.P[k+2]-zE-.03)/D);A.P[k+1]-=.05*(1-ss(.8,.93,e))}
 G.add(mesh(A.geo(),m));
 G.add(mesh(sheet({w:W-.012,t:.054,path:cpath(B+.1,F-.035,B+.1,.032,.128),grow:.02,lim:.014,sd:11,nt:60,ns:140,wob:.03,steps:40}).geo(),m));
 G.add(mesh(sheet({w:W-.04,t:.04,path:[[B+.12,.08],[0,.08],[F-.12,.08]],sd:21,nt:40,ns:50,wob:.03}).geo(),m));
 const rib=fabric(cc,{color:'#fff',map:rep(heather(cc,.12),.9)}),U=new T.Vector3(0,1,0),front=[],s1=[],s2=[],bw=.125,N=760;
 for(let i=0;i<=N;i++){const th=Math.PI*((i/N)*1.02-.01),x=-Math.cos(th)*nw,z=zE+.03+Math.sin(th)*D,n=new T.Vector3(Math.cos(th)/nw,0,-Math.sin(th)/D).normalize();front.push([new T.Vector3(x,0,z).addScaledVector(n,bw/2-.01),n,U,new T.Vector3(x,0,z).addScaledVector(n,-.03)])}
 const base=front.map(f=>A.top(f[3].x,Math.max(f[3].z,zE+.06)));front.forEach((f,i)=>{let s=0;for(let q=-14;q<=14;q++)s+=base[clamp(i+q,0,N)];const end=Math.min(i,N-i)/N;f[0].y=s/29+.008-.045*(1-ss(0,.07,end));f[1].y=-.1;f[1].normalize();
  if(i%6==0&&end>.03)for(const [S,d] of [[s1,.002],[s2,-.016]]){const p=f[3].clone().addScaledVector(new T.Vector3(f[1].x,0,f[1].z),d);p.y=A.top(p.x,p.z)+.002;S.push(p)}});
 G.add(ribBand(front,bw,.04,.0235,rib));const th=mat({color:tint(cc,'#fff',.18),roughness:.7});G.add(stitches(s1,th),stitches(s2,th));
 const back=[];for(let i=0;i<=560;i++){const x=(-1+2*i/560)*(nw+.0),q=x/nw;back.push([new T.Vector3(x,y1+.012+.018*(1-q*q),zE-.035*(1-q*q)+.045),new T.Vector3(q*.25,-.12,-1).normalize(),U])}G.add(ribBand(back,bw,.04,.0235,rib));
 G.add(patch((u,v)=>[(u-.5)*.46,y1+.012+.012*Math.cos((u-.5)*3.2),zE+.35-v*.23],labelMat(label),40,10,.006));
 if(print){const q=1.2,z1=F-.1;const f=(u,v)=>{const x=(u-.5)*q,z=z1-v*q;return [x,A.top(x,z),z]};const pm=patch(f,printMat(print),110,110,.004,.003);G.add(pm)}
 if(foldLabel){const f=A.L*.5-.0;G.add(patch((u,v)=>{const p=A.at(-.4+(u-.5)*.36,-.05,f+(v-.5)*.085);return p},labelMat(foldLabel),30,14,.012,.004))}
 G.userData.top=(x,z)=>A.top(x,z);if(tag)layTag(G,hangTag({w:.5,h:.8,...tag}),.46,.66,-.22,[.36,-.43]);return G}

// ---- hanger bar shape
const hy=x=>-.02-.30*Math.pow(Math.abs(x),1.25)+.03*Math.exp(-x*x*40),hz=x=>.10*x*x,HW=.6;
// Wooden hanger, 1.2 wide. Origin = middle of the bar; the hook's inside top is at y=.44 (centre of the hook .335)
export function hanger({wood='#c98f55',metal='#d8d3ca'}={}){const G=new T.Group(),pos=[],uv=[],idx=[],N=120,M=28,dk=tint(wood,'#000',.45).getStyle(),lt=tint(wood,'#fff',.4).getStyle();
 const wm=mat({roughness:.42,clearcoat:.35,clearcoatRoughness:.3,side:T.DoubleSide,map:canvas(1024,256,(g,w,h)=>{g.fillStyle=wood;g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.globalAlpha=R()*.25;g.strokeStyle=R()<.6?dk:lt;g.lineWidth=rr(.5,3);g.beginPath();const y=R()*h;g.moveTo(0,y);g.bezierCurveTo(w*.3,y+rr(-14,14),w*.6,y+rr(-14,14),w,y+rr(-10,10));g.stroke()}})});
 for(let i=0;i<=N;i++){const x=(-1+2*i/N)*HW,k=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(x)/HW,14)))*.98+.02;for(let j=0;j<=M;j++){const a=j/M*Math.PI*2,c=Math.cos(a),s=Math.sin(a);pos.push(x,hy(x)-.035+Math.sign(s)*Math.pow(Math.abs(s),.8)*.05*k,hz(x)+Math.sign(c)*Math.pow(Math.abs(c),.8)*.034*k);uv.push(i/N,j/M)}if(i)for(let j=0;j<M;j++){const a=(i-1)*(M+1)+j,b=a+M+1;idx.push(a,b,a+1,b,b+1,a+1)}}
 G.add(mesh(geo(pos,uv,idx),wm));
 const steel=mat({color:metal,metalness:1,roughness:.22}),p=[[0,-.04,0],[0,.1,0],[0,.19,0]];for(let k=0;k<=12;k++){const a=-Math.PI*.4+k/12*Math.PI*1.36;p.push([Math.cos(a)*.115,.335+Math.sin(a)*.115,0])}const hk=cord(p,.0125,steel);hk.rotation.y=Math.PI/3;G.add(hk); // the hook swivels: it goes over a rail, not through it
 G.add(mesh(lathe(prof([[0,0],[.028,0,.006],[.028,.03,.008],[0,.03]]),40),steel,[0,.022,0]));return G}

// T-shirt hanging on its wooden hanger, draped by a cloth solver. About 2.0 wide x 2.6 high incl. hook, hem at y=0.
// userData.rodY = y for the centre of a rod of radius .04 to hang it on. color | stripe {bg,fg,n,ratio} | collar | label | print(ctx,w,h) on a clear square, 1.0 wide on the chest | wood | tag = hangTag options or null | seed changes the folds
export function hangingTee({color='#f5efe3',stripe=null,collar=null,label={bg:'#23262e',fg:'#f6efe2'},hem=null,print=null,wood,tag=null,seed=2,detail=2}={}){const G=new T.Group(),W=.79,LEN=2.08,nw=.285,arm=.68,nx=100,ny=104,sx=26,cc=collar||(stripe?stripe.bg||'#f5efe3':color);
 const sh=x=>.045+hy(x),topF=x=>{const q=Math.abs(x)/nw;return q<1?sh(nw)-.25*Math.pow(1-Math.pow(q,2.4),.62):sh(x)},topB=x=>{const q=Math.abs(x)/nw;return q<1?sh(nw)-.035*Math.pow(1-q*q,.6):sh(x)},bot=sh(.29)-LEN;
 const P=[],pat=[],L=[],add=(x,y,z)=>{P.push(x,y,z);pat.push(x,y,0);return P.length/3-1},ya=sh(W)-arm,row=(x,j,top)=>bot+(top(x)-bot)*j/ny;let ja=0;for(let j=0;j<=ny;j++)if(row(W,j,topF)<=ya)ja=j;
 const id=[[],[]];for(let j=0;j<=ny;j++)for(const f of [0,1]){id[f][j]=[];for(let i=0;i<=nx;i++){const x=(-1+2*i/nx)*W,y=row(x,j,f?topB:topF),e=(j==ny&&Math.abs(x)>=nw)||((i==0||i==nx)&&j<=ja);if(f&&e){id[1][j][i]=id[0][j][i];continue}const fat=.085*Math.sqrt(Math.max(.02,1-Math.pow(Math.abs(x)/W,4)));id[f][j][i]=add(x,y,(f?-1:1)*(e?0:fat)+.02*x*x)}}
 const sl=[];for(const sd of [0,1]){const I=sd?nx:0,sg=sd?1:-1,m=ny-ja,g=[[],[]];for(const f of [0,1])for(let k=0;k<=m;k++){g[f][k]=[];for(let s=0;s<=sx;s++){if(!s){g[f][k][0]=id[f][ja+k][I];continue}const q=s/sx,v=k/m;if(f&&(k==0||k==m)){g[1][k][s]=g[0][k][s];continue}
   const T0=[W,sh(W)],T1=[W+.50,sh(W)-.30],B0=[W,row(W,ja,topF)],B1=[W+.21,ya-.20],tx=T0[0]+(T1[0]-T0[0])*q,ty=T0[1]+(T1[1]-T0[1])*q,bx=B0[0]+(B1[0]-B0[0])*q,by=B0[1]+(B1[1]-B0[1])*q;
   g[f][k][s]=add(sg*(bx+(tx-bx)*v),by+(ty-by)*v,(f?-1:1)*.075*Math.sqrt(Math.max(.02,1-Math.pow(2*v-1,4)))*(k==0||k==m?0:1)+.02)}}sl.push(g)}
 const grids=[id[0],id[1],...sl[0],...sl[1]],seen=new Set();for(const g of grids)for(let j=0;j<g.length;j++)for(let i=0;i<g[0].length;i++){const l=(a,b,k)=>{const q=a<b?a*1e5+b:b*1e5+a;if(a!=b&&!seen.has(q)){seen.add(q);link(L,pat,a,b,k)}},nI=g[0].length-1,nJ=g.length-1;if(i<nI)l(g[j][i],g[j][i+1],1);if(j<nJ)l(g[j][i],g[j+1][i],1);if(i<nI&&j<nJ){l(g[j][i],g[j+1][i+1],.35);l(g[j][i+1],g[j+1][i],.35)}if(i<nI-1)l(g[j][i],g[j][i+2],.05);if(j<nJ-1)l(g[j][i],g[j+2][i],.05)}
 const S=new Float32Array(P),pair=[];for(let k=0;k<3;k++){const F=grids[k*2],Bk=grids[k*2+1];for(let j=0;j<F.length;j++)for(let i=0;i<F[0].length;i++)if(F[j][i]!=Bk[j][i])pair.push(F[j][i]*3,Bk[j][i]*3)}
 for(let i=0;i<S.length;i+=3)S[i+2]+=.03*fbm(S[i]*3+seed,S[i+1]*1.2);
 // tethers: no point may hang further below its shoulder point than the cloth is long
 const te=[];for(const f of [0,1])for(let i=0;i<=nx;i++){if(Math.abs((-1+2*i/nx)*W)<nw)continue;const a=id[f][ny][i];for(let j=0;j<ny;j++){const b=id[f][j][i];te.push(a*3,b*3,(pat[a*3+1]-pat[b*3+1])*1.006)}}
 solve(S,L,{steps:420,iters:14,g:.00013,damp:.985,force:(P,f)=>{if(f<.35)for(let i=0;i<P.length;i+=3)P[i+2]+=.00012*fbm(P[i]*2.6+seed,f*8)},collide:(P,Q)=>{
  for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1];if(y>-.45){const X=clamp(x,-HW+.03,HW-.03),dy=y-(hy(X)-.03),dz=P[i+2]-hz(X),dx=x-X,d=Math.hypot(dx,dy,dz),r=.066;if(d<r){const k=(r-d)/(d||1);P[i]+=dx*k;P[i+1]+=dy*k;P[i+2]+=dz*k;P[i]=Q[i]+(P[i]-Q[i])*.1;Q[i]=P[i];Q[i+1]=P[i+1];Q[i+2]=P[i+2]}}}
  for(let k=0;k<te.length;k+=3){const a=te[k],b=te[k+1],x=P[b]-P[a],y=P[b+1]-P[a+1],z=P[b+2]-P[a+2],d=Math.hypot(x,y,z);if(d>te[k+2]){const q=te[k+2]/d;P[b]=P[a]+x*q;P[b+1]=P[a+1]+y*q;P[b+2]=P[a+2]+z*q}}
  for(let k=0;k<pair.length;k+=2){const a=pair[k],b=pair[k+1],e=P[a+2]-P[b+2]-.028;if(e<0){P[a+2]-=e/2;P[b+2]+=e/2}}}});
 const v3=i=>new T.Vector3(S[i*3],S[i*3+1],S[i*3+2]),I=new T.Group(),m=teeMat(color,stripe),uo=1.4,vo=2.4,flips=[false,true,true,false,false,true];let F2;
 grids.forEach((g,n)=>{let A=g.map((r,j)=>r.map((i,c)=>{let x=pat[i*3],y=pat[i*3+1];if(n>1){x=2+j/(g.length-1)*.7;y=ya+.02+(1-c/sx)*.52}return [S[i*3],S[i*3+1],S[i*3+2],x+uo,y+vo]}));A=up(A,n==1?1:detail);if(!n)F2=A;
  const y0=(n>1?ya+.02:bot)+vo;I.add(mesh(solid(A,.012,flips[n],(u,v)=>.007*(1-ss(y0+.075,y0+.09,v))),m));
  // twin hem stitching follows the cloth
  if(n%2==0){const th=mat({color:tint(stripe?stripe.bg||'#f5efe3':color,'#000',.16),roughness:.8});for(const dy of [.070,.058]){const pts=[];const nn=n>1?A.length:A[0].length;for(let q=0;q<nn;q+=2){let best=null;const L=n>1?A[q]:A.map(r=>r[q]);for(let z=1;z<L.length;z++){const a=L[z-1],b=L[z],t=(y0+dy-a[4])/(b[4]-a[4]);if(t>=0&&t<=1){best=[0,1,2].map(c=>a[c]+(b[c]-a[c])*t);break}}if(best)pts.push(new T.Vector3(best[0],best[1],best[2]+.0085))}if(pts.length>3)I.add(stitches(pts,th,.018,.027,.003))}}});
 const at=(x,y)=>{const nX=F2[0].length-1,nY=F2.length-1,a=clamp((x/W+1)/2*nX,0,nX-.001),b=clamp((y-bot)/(topF(x)-bot)*nY,0,nY-.001),i=Math.floor(a),j=Math.floor(b),f=a-i,q=b-j;return [0,1,2].map(c=>(F2[j][i][c]*(1-f)+F2[j][i+1][c]*f)*(1-q)+(F2[j+1][i][c]*(1-f)+F2[j+1][i+1][c]*f)*q)};
 if(print)I.add(patch((u,v)=>at((u-.5),-1.42+v),printMat(print),120,120,.004,.003));
 if(hem)I.add(patch((u,v)=>at(.02+u*.36,bot+.14+v*.18),labelMat(hem),36,18,.009));
 const ring=[],i0=id[0][ny].findIndex((_,i)=>Math.abs((-1+2*i/nx)*W)<nw)-1,i1=nx-i0;for(let i=i0;i<=i1;i++)ring.push(v3(id[0][ny][i]));for(let i=i1-1;i>i0;i--)ring.push(v3(id[1][ny][i]));
 for(let k=0;k<4;k++){const s=ring.map((p,i)=>p.clone().add(ring[(i+1)%ring.length]).add(ring[(i+ring.length-1)%ring.length]).divideScalar(3));s.forEach((p,i)=>ring[i].copy(p))}
 const c=new T.CatmullRomCurve3(ring,true),c0=ring.reduce((a,p)=>a.add(p),new T.Vector3()).divideScalar(ring.length),pts=[];for(let k=0;k<=1100;k++){const p=c.getPointAt(k/1100%1),t=c.getTangentAt(k/1100%1),d=new T.Vector3((c0.x-p.x)*1.1,.2,(c0.z-p.z)*.5);d.addScaledVector(t,-d.dot(t)).normalize();pts.push([p.addScaledVector(d,.026),d,new T.Vector3().crossVectors(d,t).normalize()])}
 I.add(ribBand(pts,.082,.026,.0165,fabric(cc,{color:cc}),.003));
 const q=v3(id[1][ny][nx/2]);I.add(mesh(new T.PlaneGeometry(.25,.125),labelMat(label),[q.x,q.y-.06,q.z+.03],[-.1,0,0]));
 if(tag){const t=hangTag({w:.4,h:.62,size:340,...tag}),[hx,hyy]=[.30,-.62],z=Math.max(...[[-.2,0],[.2,0],[0,-.5],[-.2,-.5],[.2,-.5]].map(([a,b])=>at(hx+a,hyy+b)[2]))+.012;t.position.set(hx,hyy-t.userData.hole[1],z);I.add(t);const n0=at(.255,-.165),k=at(.27,-.4)[2]+.014;for(const d of [-1,1])I.add(cord([[n0[0],n0[1],n0[2]-.01],[.255+d*.014,-.28,Math.max(k,at(.26,-.28)[2]+.014)],[.28+d*.02,-.45,Math.max(k,z)],[hx+d*.004,hyy+.03,z+.026],[hx,hyy-.005,z+.004]],.0065,cordMat(),100))}
 {const cl=[...I.children];I.add(underCloth(hanger({wood}),cl))}let low=0;for(let i=1;i<S.length;i+=3)low=Math.min(low,S[i]);I.position.y=-low;G.add(I);G.userData={rodY:-low+.45-.0525};return G}

// ---- knits: smooth folded shapes with a deep stockinette relief (two soft strands per stitch, 16 x 20 stitches per tile)
const KS=.046; // stitch width
function stitchArt(g,w,h,shade){const nx=16,ny=20,X=w/nx,Y=h/ny;g.fillStyle='#101010';g.fillRect(0,0,w,h);
 for(let j=ny;j>=-1;j--)for(let i=0;i<nx;i++)for(const d of [-1,1]){const a=(i*7+j*13+d+99)%17/17,cx=(i+.5+d*.235)*X+(a-.5)*X*.04,cy=(j+.5)*Y;g.save();g.translate(cx,cy);g.rotate(d*.36);
  const L=Y*.86,B=X*.268;for(let k=0;k<9;k++){const q=k/8,r=1-q*.93,v=Math.round(255*(.12+.88*Math.sqrt(1-r*r*.985)));g.fillStyle=`rgb(${v},${v},${v})`;g.beginPath();g.ellipse(0,0,B*r,L*(1-q*.35),0,0,7);g.fill()}
  // strand twist
  g.beginPath();g.ellipse(0,0,B,L,0,0,7);g.clip();g.lineWidth=X*.035;for(let k=-5;k<6;k++){g.strokeStyle=`rgba(0,0,0,${shade*(.6+.5*a)})`;g.beginPath();g.moveTo(-B,k*Y*.2-Y*.1*d);g.lineTo(B,k*Y*.2+Y*.16*d);g.stroke()}g.restore()}}
function knitMat(col){const c=new T.Color(col).convertLinearToSRGB(),N=normalFrom(1024,1024,(g,w,h)=>stitchArt(g,w,h,.22),3.2);
 const M=canvas(1024,1024,(g,w,h)=>{stitchArt(g,w,h,.2);const im=g.getImageData(0,0,w,h),d=im.data;for(let i=0;i<d.length;i+=4){const v=d[i]/255,k=.42+.62*Math.pow(v,.55)+rr(-.03,.03);d[i]=clamp(c.r*k+.04*(1-v)*c.r)*255;d[i+1]=clamp(c.g*k)*255;d[i+2]=clamp(c.b*k)*255}g.putImageData(im,0,0)});
 const r=1/(16*KS);return fabric(col,{color:'#fff',map:rep(M,r),normalMap:rep(N,r),roughness:1,sheen:.45,sheenRoughness:.7})}
function knit({w,path,t,sd,col,rib=false,band=0,label=null,detail=2}){const G=new T.Group(),S=sheet({w,path,t,sd,wob:.022,lump:.22,grow:.0001,steps:1,crease:.55,nt:rib?300:150,ns:180,nb:rib?150:50,nr:rib?22:12});
 // 2x2 rib: soft real ridges, four stitches wide, running along the knit
 const g=S.geo(),P=g.attributes.position,N=g.attributes.normal,uv=g.attributes.uv;
 if(rib||band){for(let i=0;i<P.count;i++){const u=uv.getX(i),on=rib||uv.getY(i)>S.L-band,c=Math.cos(u/(KS*4)*Math.PI*2-Math.PI/2),h=on?.013*Math.sign(c)*Math.pow(Math.abs(c),.45):0;P.setXYZ(i,P.getX(i)+N.getX(i)*h,Math.max(.004,P.getY(i)+N.getY(i)*h),P.getZ(i)+N.getZ(i)*h)}g.computeVertexNormals()}
 G.add(mesh(g,knitMat(col)));const r=t/2;
 if(label){const f=S.L*.5+.02;G.add(patch((u,v)=>S.at(-.42+(u-.5)*.46,-(r+.03),f+(v-.5)*.115),labelMat(label),30,16,.012,.004))}G.userData.top=(x,z)=>S.top(x,z)+.012;return G}
// Two folded chunky knits in a stack, soft stitch relief. 2.0 wide x 1.45 deep x .98 high. colors [top,bottom], rib = 2x2 rib on the top one, label = woven patch on the front, tag = hangTag options or null
export function knitSet({colors=['#e8d9c0','#c98a63'],rib=true,label={bg:'#6a3d26',fg:'#f6ead6'},tag={name:'Nalar',lines:['Setelan rajut','Isi 2'],fg:'#6a3d26'},detail=2}={}){const G=new T.Group();
 G.add(foldedKnit({color:colors[1],wide:.98,seed:5,detail}));const b=foldedKnit({color:colors[0],wide:.94,seed:9,rib,detail,label});b.position.set(.01,.465,-.01);b.rotation.y=-.03;G.add(b);G.userData.top=(x,z)=>.465+b.userData.top(x,z);
 if(tag)layTag(G,hangTag({w:.5,h:.8,size:360,...tag}),.42,.42,-.2,[.5,-.5]);return G}
// One folded knit. ~1.9 x 1.4 x .47. color, rib (2x2 rib all over), band (ribbed strip at the back edge), label = woven patch on the front fold or null
export function foldedKnit({color='#e8d9c0',wide=.94,seed=9,rib=false,band=0,label=null,detail=2}={}){return knit({w:wide,t:.2,path:cpath(-.60,.72,-.68,.103,.335),sd:seed,col:color,rib,band,label,detail})}

// Padded drawstring pouch, blown up by a cloth solver. About 1.45 wide x 1.75 high x .9 deep. color, cordColor, label {bg,fg,name,sub}, bead colour
export function pouch({color='#d98f86',cordColor='#f4ead8',bead='#b9824f',label={bg:'#f6efe2',fg:'#7c3a34'},detail=2}={}){const G=new T.Group(),W=1.62,H=1.80,ch=1.36,nu=260,nv=128,P=[],L=[],Y=1.12,per=2*W,id=(i,j)=>j*nu+((i%nu)+nu)%nu;
 const nf=25,ph=th=>nf*th+1.6*Math.sin(th*3+1)+1.1*Math.sin(th*5+2),ringR=th=>.20+.058*Math.cos(ph(th))*(1+.3*Math.sin(th*4+.6))+.012*Math.sin(th*9),nar=v=>1-.12*Math.pow(Math.max(0,1-v/.36),2);
 for(let j=0;j<=nv;j++)for(let i=0;i<nu;i++){const u=i/nu*per,front=u<W,x=front?u-W/2:W*1.5-u,v=j/nv*H;P.push(x*nar(v),v*.8+.02,(front?1:-1)*(.03+.12*Math.sqrt(Math.max(0,1-Math.pow(2*x/W,2)))*Math.min(1,v*4)))}
 const S=new Float32Array(P);for(let j=0;j<=nv;j++)for(let i=0;i<nu;i++){const a=id(i,j),w=nar(j/nv*H),put=(di,dj,k)=>{if(j+dj<=nv)L.push(a,id(i+di,j+dj),Math.hypot(di*per/nu*w,dj*H/nv)*(1+.045*clamp(.3+vn(i/nu*9,j/nv*5)+.6*vn(i/nu*21+3,j/nv*11))),k)};put(1,0,1);put(0,1,1);put(1,1,.4);put(-1,1,.4);put(2,0,.1);put(0,2,.1)}
 const jc=Math.round(ch/H*nv),half=nu/2,start=S.slice(),idx=[];for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=id(i,j),b=id(i+1,j);idx.push(a,b,a+nu,b,b+nu,a+nu)}
 let Nn;const thOf=i=>Math.PI-i/nu*Math.PI*2;
 solve(S,L,{steps:420,iters:12,g:.0003,damp:.95,force:(P,f,s)=>{if(s%4==0)Nn=normals(P,idx);const N=Nn,pr=.0011*ss(0,.4,f);for(let j=0;j<jc;j++)for(let i=0;i<nu;i++){const k=id(i,j)*3;P[k]+=N[k]*pr;P[k+1]+=N[k+1]*pr*.6;P[k+2]+=N[k+2]*pr}for(let j=jc+1;j<=nv;j++)for(let i=0;i<nu;i++){const k=id(i,j)*3,q=(j-jc)/(nv-jc),l=Math.hypot(P[k],P[k+2])||1;P[k+1]+=.0003+.0007*(1-q*.6);P[k]+=P[k]/l*.0005*q;P[k+2]+=P[k+2]/l*.0005*q}},
  collide:(P,Q,f)=>{const q=ss(0,.45,f);for(let i=0;i<=half;i++){const a=id(i,0)*3,b=id(nu-i,0)*3;if(a!=b)for(let c=0;c<3;c++)P[a+c]=P[b+c]=(P[a+c]+P[b+c])/2}
   for(let d=-1;d<=1;d++)for(let i=0;i<nu;i++){const k=id(i,jc+d)*3,th=thOf(i),r=ringR(th),g=[Math.cos(th)*r*1.12,Y+d*H/nv+.012*Math.sin(th*2),Math.sin(th)*r*.95];for(let c=0;c<3;c++){const s=start[k+c];P[k+c]=s+(g[c]-s)*q;Q[k+c]=P[k+c]}}
   for(let j=jc+2;j<=nv;j++)for(let i=0;i<nu;i++){const k=id(i,j)*3,r=Math.hypot(P[k],P[k+2]),m=.17+.1*(j-jc)/(nv-jc);if(r<m&&r>1e-4&&q==1){P[k]*=m/r;P[k+2]*=m/r}}
   for(let k=1;k<P.length;k+=3)if(P[k]<.006){P[k]=.006;Q[k-1]=P[k-1];Q[k+1]=P[k+1]}}});
 let A=[];for(let j=0;j<=nv;j++){const r=[];for(let i=0;i<=nu;i++){const k=id(i,j)*3;r.push([S[k],S[k+1],S[k+2],i/nu*per,j/nv*H])}A.push(r)}A=up(A,detail);
 G.add(mesh(solid(A,.014,false,(u,v)=>.006*ss(H-.06,H-.05,v)),fabric(color,{color,normalMap:rep(weaveN(),1.5),map:rep(heather('#ffffff',.1),1.2),sheen:.6})));
 const nU=A[0].length-1,nV=A.length-1,at=(u,v)=>{const a=u/per*nU,b=v/H*nV,i=Math.floor(a),j=Math.floor(b),f=a-i,q=b-j;return [0,1,2].map(c=>(A[j][i][c]*(1-f)+A[j][i+1][c]*f)*(1-q)+(A[j+1][i][c]*(1-f)+A[j+1][i+1][c]*f)*q)};
 if(label)G.add(patch((u,v)=>at(W/2+(u-.5)*.62,.50+v*.31),labelMat(label),48,24,.014));
 const cm=cordMat(cordColor),c=[];for(let k=0;k<=90;k++){const th=k/90*Math.PI*2+Math.PI/2,r=.236+.008*Math.sin(th*7);c.push(new T.Vector3(Math.cos(th)*r*1.12,Y+.012*Math.sin(th*2),Math.sin(th)*r*.97))}G.add(cord(c,.026,cm,400));
 // two ends through a bead, resting on the belly
 const f=(x,y)=>{let b=0;for(let j=0;j<A.length;j+=2)for(let i=0;i<nU/2;i+=2){const p=A[j][i];if(Math.abs(p[0]-x)<.03&&Math.abs(p[1]-y)<.03)b=Math.max(b,p[2])}return b||.24};
 const bp=new T.Vector3(.1,Y-.13,Math.max(f(.1,Y-.13)+.06,.30));G.add(mesh(new T.SphereGeometry(.062,40,30),mat({color:bead,roughness:.45,clearcoat:.3}),[bp.x,bp.y,bp.z]));
 for(const d of [-1,1]){const x1=bp.x+d*.07,x2=bp.x+d*.13,p=[[d*.05+.03,Y+.005,.235],[.06+d*.03,Y-.05,bp.z-.015],[bp.x+d*.012,bp.y+.05,bp.z],[bp.x+d*.012,bp.y-.05,bp.z]];for(const [x,y] of [[x1*.6+.04,bp.y-.13],[x1,bp.y-.22],[x2,bp.y-.33-d*.03]])p.push([x,y,f(x,y)+.032]);G.add(cord(p,.02,cm,120));const e=p[p.length-1];G.add(mesh(new T.SphereGeometry(.034,24,18),cm,e))}
 return G}

// Flat lidded gift box, 1.9 x .5 x 1.4, name on the lid top (reads from the front). color, fg, name, sub
export function giftBox({color='#e9dcc6',fg='#4a2f22',name='Nalar Wear',w=1.9,h=.5,d=1.4,font=SERIF}={}){const G=new T.Group(),m=mat({color,roughness:.75});G.add(mesh(new RoundedBoxGeometry(w-.03,h-.02,d-.03,6,.02),m,[0,h/2-.01,0]));G.add(mesh(new RoundedBoxGeometry(w,h*.42,d,6,.02),m,[0,h*.79,0]));
 G.add(mesh(new T.PlaneGeometry(w*.7,w*.175),mat({transparent:true,roughness:.6,map:canvas(2048,512,(g,W,H)=>text(g,name,W/2,H*.68,`600 330px ${font}`,fg,'6px','center'))}),[0,h+.004,0],[-Math.PI/2,0,0]));return G}
// Metal clothes rod along x, radius .04; put it at hangingTee userData.rodY
export const rod=({color='#b98a4a',len=14}={})=>mesh(new T.CylinderGeometry(.04,.04,len,48),mat({color,metalness:1,roughness:.28}),[0,0,0],[0,0,Math.PI/2]);

export { solve, link, geo, up, solid, patch, fabric, labelMat, ribBand, stitches, teeMat, printMat, rep, heather, weaveN, jerseyN, wovenN, sheet, cpath, fbm, vn, clamp, ss, tint };
