// Nalar streetwear extras: cap, folded hoodie, canvas tote, socks, enamel pins, stickers, key ring, raw concrete.
// Every product returns a T.Group on y=0 (hanging ones: see userData). 1 unit = about 15 cm, pins and stickers are shown larger.
// Part 1 = private helpers copied from clothes.js (that file keeps changing); part 2 = the products.
import { T, RoundedBoxGeometry, mat, mesh, lathe, prof, canvas, normalFrom, text, SANS, R, rr } from '../kit.js';
const SERIF='"Didot","Bodoni 72",serif';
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
function stitches(pts,m,len=.024,gap=.036,r=.0042){const G=new T.Group(),c=new T.CatmullRomCurve3(pts),n=Math.floor(c.getLength()/gap),g=new T.SphereGeometry(1,6,4);for(let i=0;i<n;i++){const p=c.getPointAt((i+.5)/n),x=mesh(g,m);x.position.copy(p);x.scale.set(r,r*.8,len/2);x.lookAt(p.clone().add(c.getTangentAt((i+.5)/n)));G.add(x)}return G}
const twist=()=>rep(normalFrom(256,256,(g,w)=>{g.fillStyle='#333';g.fillRect(0,0,w,w);g.strokeStyle='#ddd';g.lineWidth=52;for(let k=-3;k<6;k++){g.beginPath();g.moveTo(k*85-128,-20);g.lineTo(k*85+128,w+20);g.stroke()}},2.5),1);
// round cord through points ([x,y,z] or Vector3), radius r
const cord=(pts,r,m,seg=200)=>{const c=new T.CatmullRomCurve3(pts.map(p=>p.isVector3?p:new T.Vector3(...p)));const g=new T.TubeGeometry(c,seg,r,12);const uv=g.attributes.uv,L=c.getLength();for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*L/r/6,uv.getY(i));return mesh(g,m)};
const cordMat=(c='#f4ead8')=>mat({color:c,roughness:.85,normalMap:twist()});

// ---- tags
// Paper hang tag, stands on y=0 facing +z, .62 x .98, thin. lines: small text under the name. userData.hole = string point
function hangTag({name='Nalar',lines=[],bg='#f6f0e4',fg='#2b2a33',w=.62,h=.98,font=SERIF,size=330}={}){const G=new T.Group(),s=new T.Shape(),r=.05,c=.13;s.moveTo(-w/2+r,0);s.lineTo(w/2-r,0);s.quadraticCurveTo(w/2,0,w/2,r);s.lineTo(w/2,h-c);s.lineTo(w/2-c,h);s.lineTo(-w/2+c,h);s.lineTo(-w/2,h-c);s.lineTo(-w/2,r);s.quadraticCurveTo(-w/2,0,-w/2+r,0);
 const ho=new T.Path();ho.absarc(0,h-.11,.032,0,7);s.holes.push(ho);const g=new T.ExtrudeGeometry(s,{depth:.012,bevelEnabled:true,bevelSize:.003,bevelThickness:.003,bevelSegments:2,curveSegments:24});const uv=g.attributes.uv,p=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/w+.5,p.getY(i)/h);
 G.add(mesh(g,mat({roughness:.8,map:canvas(1024,1618,(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);for(let i=0;i<9000;i++){g.fillStyle=`rgba(90,60,20,${R()*.05})`;g.fillRect(R()*W,R()*H,rr(1,8),2)}text(g,name,W/2,H*.56,`600 ${size}px ${font}`,fg,'0px','center');g.fillStyle=fg;g.fillRect(W/2-70,H*.64,140,6);lines.forEach((t,i)=>text(g,t,W/2,H*.745+i*110,`500 82px ${SANS}`,fg,'1px','center'))})})));
 G.add(mesh(new T.TorusGeometry(.04,.009,12,40),mat({color:'#b08a4e',metalness:1,roughness:.3}),[0,h-.11,.016]));G.userData.hole=[0,h-.11,.016];return G}
// texture for a woven label, 2:1
const wovenTex=({bg='#f3ede0',fg='#252c58',name='Nalar',size=330,font=SERIF,sub,stitch=true}={})=>canvas(1024,512,g=>{const W=1024,H=512;g.fillStyle=bg;g.fillRect(0,0,W,H);text(g,name,W/2,(sub?H*.44:H/2)+size*.31,`600 ${size}px ${font}`,fg,'4px','center');if(sub)text(g,sub,W/2,H*.87,`600 84px ${SANS}`,fg,'16px','center');if(stitch){g.strokeStyle=fg;g.globalAlpha=.55;g.lineWidth=7;g.setLineDash([26,15]);g.strokeRect(24,24,W-48,H-48);g.setLineDash([])}g.globalAlpha=.1;for(let y=0;y<H;y+=6){g.fillStyle=y%12?'#000':'#fff';g.fillRect(0,y,W,3)}});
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


// ==================== part 2: products ====================
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
const PI=Math.PI,V3=(...a)=>new T.Vector3(...a);
const lerp=(a,b,t)=>a+(b-a)*t;
export const DIN='"DIN Alternate","Helvetica Neue",sans-serif',FAT='"Arial Black","Avenir Next",sans-serif',ROUND='"Arial Rounded MT Bold","Avenir Next",sans-serif';
// one word stretched to an exact box
export const fit=(g,s,x,y,w,h,c,font=FAT,ls=-12,wt=900)=>{g.save();g.font=`${wt} 400px ${font}`;g.letterSpacing=ls+'px';g.textAlign='left';g.textBaseline='alphabetic';const m=g.measureText(s),a=m.actualBoundingBoxAscent,d=m.actualBoundingBoxDescent,l=m.actualBoundingBoxLeft,r=m.actualBoundingBoxRight;g.translate(x,y);g.scale(w/(l+r),h/(a+d));g.fillStyle=c;g.fillText(s,l,a);g.restore()};
// closed shell from f(u,v)->[x,y,z] (u to the right, v up, seen from outside)
const shell=(f,nu,nv,t,uvf,m,lift)=>{const A=[];for(let j=0;j<=nv;j++){const r=[];for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv;r.push([...f(u,v),...uvf(u,v)])}A.push(r)}return mesh(solid(A,t,false,lift),m)};
// raised embroidery / puff print on f(u,v): draw(g,w,h) on a clear canvas; the letters really stand up
function raised(f,draw,{px=1024,py=512,nx=240,ny=110,h=.022,thread=true,rough=.62}={}){
 const c=document.createElement('canvas');c.width=px;c.height=py;const g=c.getContext('2d');draw(g,px,py);
 const b=document.createElement('canvas');b.width=px;b.height=py;const q=b.getContext('2d');q.filter=`blur(${px/170}px)`;q.drawImage(c,0,0);const D=q.getImageData(0,0,px,py).data;
 const al=(u,v)=>{const x=clamp(Math.round(u*(px-1)),0,px-1),y=clamp(Math.round((1-v)*(py-1)),0,py-1);return D[(y*px+x)*4+3]/255};
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 const nm=normalFrom(px,py,(k,w,hh)=>{k.fillStyle='#777';k.fillRect(0,0,w,hh);if(thread)for(let i=-hh;i<w+hh;i+=5){const a=80+rr(0,120);k.strokeStyle=`rgb(${a},${a},${a})`;k.lineWidth=3;k.beginPath();k.moveTo(i,0);k.lineTo(i+hh*.25,hh);k.stroke()}},1.1);
 return shell(f,nx,ny,-.002,(u,v)=>[u,v],mat({map:tex,transparent:true,normalMap:nm,roughness:rough,sheen:thread?.5:0,sheenRoughness:.4,side:T.DoubleSide}),(u,v)=>.005+h*ss(.35,.95,al(u,v)))}
const sub=(f,m,[a,b,c,d],nu,nv,h)=>shell((u,v)=>f(lerp(a,b,u),1-lerp(d,c,v)),nu,nv,-.002,(u,v)=>[lerp(a,b,u),1-lerp(d,c,v)],m,()=>h);

// ---- raw concrete
const concTex=(tone,holes)=>canvas(2048,2048,(g,w,h)=>{g.fillStyle=tone;g.fillRect(0,0,w,h);
 for(let i=0;i<420;i++){const x=R()*w,y=R()*h,r=rr(60,460),d=R()<.5,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${d?'30,34,36':'255,255,252'},${rr(.012,.05)})`);q.addColorStop(1,'rgba(128,128,128,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
 for(let i=0;i<26000;i++){g.fillStyle=`rgba(${R()<.5?'20,22,24':'255,255,255'},${R()*.09})`;g.beginPath();g.arc(R()*w,R()*h,rr(.6,3.2),0,7);g.fill()}
 for(const [x,y,r] of holes){g.fillStyle='rgba(34,36,38,.72)';g.beginPath();g.ellipse(x,y,r,r*rr(.7,1),R()*3,0,7);g.fill()}});
const concHoles=()=>{const o=[];for(let i=0;i<230;i++)o.push([R()*2048,R()*2048,R()<.93?rr(1.2,4):rr(4,8.5)]);return o};
export function concMat(tone='#a9adac'){const hs=concHoles();const nm=normalFrom(2048,2048,(g,w,h)=>{noise2(g,w,h);for(const [x,y,r] of hs){g.fillStyle='#111';g.beginPath();g.arc(x,y,r,0,7);g.fill()}},1.5);
 return mat({color:'#fff',map:rep(concTex(tone,hs),.42),normalMap:rep(nm,.42),roughness:.93})}
const noise2=(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);for(const [n,a,b,k] of [[14000,1,4,.3],[700,8,40,.07]])for(let i=0;i<n;i++){g.fillStyle=`rgba(${R()<.5?'0,0,0':'255,255,255'},${k*R()})`;g.beginPath();g.ellipse(R()*w,R()*h,rr(a,b),rr(a,b),R()*3,0,7);g.fill()}};
// block with slightly worn, chipped edges. Bottom on y=0. m = concMat()
export function block(w,h,d,m,{sd=1,r=.022,chip=1,seg=90}={}){const H=[w/2,h/2,d/2],n=[0,1,2].map(i=>Math.max(14,Math.min(seg,Math.round(H[i]*2/.05)+20))),g=new T.BoxGeometry(2,2,2,...n),p=g.attributes.position,N=g.attributes.normal,uv=g.attributes.uv;
 const E=.12,re=(t,L)=>{const e=Math.min(E,L*.5),k=.42,a=Math.abs(t),s=Math.sign(t);return a<1-k?s*a/(1-k)*(L-e):s*(L-e+e*(a-1+k)/k)};
 for(let i=0;i<p.count;i++){const q=[re(p.getX(i),H[0]),re(p.getY(i),H[1]),re(p.getZ(i),H[2])],f=[N.getX(i),N.getY(i),N.getZ(i)],ax=f.findIndex(v=>Math.abs(v)>.5);
  const s=q[0]*7+q[2]*7+sd*13,c=q[1]*7+q[0]*3-q[2]*4+sd*5,rad=r*(1+.5*fbm(s,c))+chip*.055*Math.pow(clamp(fbm(s*.8+40,c*.8)*2-.75),1.2);
  const cl=q.map((v,k)=>clamp(v,-(H[k]-rad),H[k]-rad)),o=q.map((v,k)=>v-cl[k]),l=Math.hypot(...o)||1;let nn=o.map(v=>v/l);if(l<1e-5||l==1)nn=f;
  const y=cl.map((v,k)=>v+nn[k]*rad);p.setXYZ(i,...y);N.setXYZ(i,...nn);const [a,b]=ax==0?[2,1]:ax==1?[0,2]:[0,1];uv.setXY(i,q[a]+sd*1.37+ax*.7,q[b]+sd*.61+ax*.3)}
 const G=new T.Group();G.add(mesh(g,m,[0,h/2,0]));return G}
// steel peg for the wall, along +z, thickness r
export const peg=(len=.7,r=.045,c='#2c2f30')=>{const G=new T.Group(),m=mat({color:c,metalness:.85,roughness:.38});G.add(mesh(lathe(prof([[0,0],[r,0,.008],[r,len,.012],[0,len]]),64),m,[0,0,0],[PI/2,0,0]));G.add(mesh(lathe(prof([[0,0],[r*2.6,0,.004],[r*2.6,.03,.012],[0,.03]]),64),m,[0,0,0],[PI/2,0,0]));return G};

// ---- five-panel cap. mesh=true gives a trucker with a net back. art(g,w,h) draws the raised front lettering on 1024x512
export function cap({color='#7d99a6',front=null,brim=null,mesh:net=false,art,curve=.36,thread=null,wrinkle=1,btn=null}={}){const G=new T.Group(),I=new T.Group(),rx=.62,rz=.71,H=.80,fr=front||color,br=brim||color,sa=.84,seams=[-sa,sa,-1.95,1.95,PI];
 const base=(th,v)=>{const ph=clamp(v,0,.9999)*PI/2,c=Math.pow(Math.cos(ph),.74),s=Math.pow(Math.sin(ph),.86),fk=ss(1.15,.5,Math.abs(th)),x=Math.sin(th)*rx*c,z=Math.cos(th)*rz*c;return [x*(1-.02*fk),H*s*(1+.13*fk*Math.sin(2*ph)),z+fk*.05*Math.sin(2*ph)]};
 const cr=(th,v)=>{if(th>PI)th-=2*PI;if(th<-PI)th+=2*PI;const p=base(th,v),c=Math.max(.02,Math.cos(v*PI/2));let k=0;for(const s of seams){let d=Math.abs(th-s);d=Math.min(d,2*PI-d)*.66*c;k+=.007*Math.exp(-((d-.035)**2)/.0005)-.013*Math.exp(-(d*d)/.00012)}
  const soft=ss(.6,1.1,Math.abs(th)),w=wrinkle*(.006+.02*soft)*fbm(th*2.2+3,v*3.5+1)*Math.sin(Math.min(1,v*1.4)*PI*.9+.2),e=(1+(k+w));return [p[0]*e+0,p[1]+(k+w)*.7*v,p[2]*e]};
 const cot=c=>fabric(c,{color:'#fff',map:rep(heather(c,.12),.9),normalMap:rep(weaveN(),1.7),sheen:.35});
 const uvC=(a,b)=>(u,v)=>[lerp(a,b,u)*.66,v*1.15];
 const part=(a,b,m,n,t=.016)=>shell((u,v)=>cr(lerp(a,b,u),v*.998),n,84,t,uvC(a,b),m);
 I.add(part(-sa,sa,cot(fr),120));
 if(net){const hx=canvas(1024,1024,(g,w)=>{g.fillStyle='#fff';g.fillRect(0,0,w,w);g.globalCompositeOperation='destination-out';const n=16,s=w/n;for(let y=-1;y<=n;y++)for(let x=-1;x<=n;x++){g.beginPath();g.ellipse((x+(y%2?.5:0)+.25)*s,(y+.5)*s,s*.33,s*.37,0,0,7);g.fill()}});
  const nm=mat({color:new T.Color(color),map:rep(hx,2.6),transparent:true,roughness:.55,side:T.DoubleSide});I.add(part(sa,2*PI-sa,nm,260,.006));
  I.add(shell((u,v)=>cr(lerp(sa,2*PI-sa,u),v*.13),240,10,.012,(u,v)=>[u*3,v*.13],cot(color),()=>.008))}
 else I.add(part(sa,2*PI-sa,cot(color),260));
 // a darker lining so that the inside never glows
 I.add(shell((u,v)=>{const p=base(lerp(-PI,PI,1-u),v*.99);return [p[0]*.955,p[1]*.955-.004,p[2]*.955]},90,40,.004,(u,v)=>[u,v],mat({color:tint(net?fr:color,'#111',.55),roughness:1,side:T.DoubleSide})));
 const th=mat({color:thread||tint(color,'#fff',.35),roughness:.7});
 for(const s of seams)for(const d of [-.034,.034]){if(net&&Math.abs(s)>1)continue;const pts=[];for(let k=0;k<=26;k++){const v=.02+k/26*.86,c=Math.max(.05,Math.cos(v*PI/2)),p=cr(s+d/(.66*c),v);pts.push(V3(p[0]*1.008,p[1]+.004,p[2]*1.008))}I.add(stitches(pts,th,.02,.032,.0036))}
 I.add((()=>{const b=mesh(new T.SphereGeometry(.062,40,24),cot(btn||br),[0,H+.012,0]);b.scale.y=.42;return b})());
 if(!net)for(const s of [-1.4,1.4,-2.55,2.55]){const p=V3(...cr(s,.66)),q=V3(...cr(s+.05,.66)).sub(p),r=V3(...cr(s,.70)).sub(p),n=q.cross(r).normalize(),e=mesh(new T.TorusGeometry(.024,.0095,14,40),cot(color));e.position.copy(p).addScaledVector(n,.006);e.lookAt(e.position.clone().add(n));I.add(e);const k=mesh(new T.CircleGeometry(.018,24),mat({color:'#15171a',roughness:1,side:T.DoubleSide}));k.position.copy(p).addScaledVector(n,.007);k.lookAt(k.position.clone().add(n));I.add(k)}
 // brim
 const ta=1.13,L=.60,bf=(s,v)=>{const i=base(s*ta,0),zc=rz*Math.cos(ta),ox=Math.sin(s*PI/2)*Math.sin(ta)*rx*.985+.085*Math.sin(s*PI),oz=zc-.02+(rz-zc+L)*Math.pow(Math.cos(s*PI/2),.62),x=lerp(i[0]*.985,ox,v),z=lerp(i[2]*.985,oz,v);const dz=z-i[2];return [x,.028-curve*1.25*x*x*ss(0,.32,dz)-.17*dz,z]};
 const bm=cot(br);I.add(shell((u,v)=>bf((u*2-1)*.995,1-v),180,60,.036,(u,v)=>[u*1.7,v*.7],bm));
 const edge=[];for(let k=0;k<=70;k++){const p=bf((k/35-1)*.995,1);edge.push(V3(p[0],p[1]-.016,p[2]))}I.add(cord(edge,.0205,bm,260));
 const tb=mat({color:thread||tint(br,'#fff',.35),roughness:.7});for(const v of [.17,.33,.49,.65,.81,.95]){const pts=[];for(let k=0;k<=44;k++){const p=bf((k/22-1)*.95,v);pts.push(V3(p[0],p[1]+.003,p[2]))}I.add(stitches(pts,tb,.021,.033,.0034))}
 if(art)I.add(raised((u,v)=>cr((u-.5)*1.42,.13+v*.47),art,{h:.024}));
 let low=[0,0];for(let k=0;k<=60;k++)for(const v of [.6,.8,1]){const p=bf(k/30-1,v);if(p[1]-.04<low[0])low=[p[1]-.04,p[2]]}
 const a=Math.atan(low[0]/(rz+low[1]));I.rotation.x=a;I.position.y=rz*-Math.sin(a)*1+.002;G.add(I);return G}

// ---- folded hoodie, hood laid flat at the back. About 1.85 wide x 2.7 deep x .6 high. art on a clear 2048 square, aw units wide on the chest
export function foldedHoodie({color='#34393a',lining=null,cordColor='#d9dcda',art=null,aw=1.3,inked=[0,1,0,1],wrinkle=1,label=null}={}){const G=new T.Group(),W=.94,F=1.04,B=-.86,li=lining||tint(color,'#000',.25).getStyle();
 const m=fabric(color,{color:'#fff',map:rep(heather(color,.22),.9),normalMap:rep(jerseyN(1.2),1.7),sheen:.55});
 const A=sheet({w:W,t:.115,path:cpath(B+.1,F,B,.345,.505),grow:.022*wrinkle+.0001,crease:wrinkle*1.05,sd:7,nt:160,ns:220,wob:.02,calm:(x,z,q)=>q<.5?1:ss(-.85,-.45,z)*(1-.45*Math.exp(-(x*x*1.4+(z-.35)**2*3)))});
 G.add(mesh(A.geo(),m));
 G.add(mesh(sheet({w:W-.015,t:.115,path:cpath(B+.1,F-.05,B+.1,.062,.215),grow:.022,lim:.02,sd:17,nt:60,ns:140,wob:.035,steps:40}).geo(),m));
 G.add(mesh(sheet({w:W-.05,t:.09,path:[[B+.12,.14],[0,.14],[F-.16,.14]],sd:21,nt:40,ns:50,wob:.03}).geo(),m));
 const T0=(x,z)=>A.top(x,z);
 // hood: a soft mound with a drop-shaped opening
 const zc=-1.27,hw=.76,oz=-1.90,ol=1.24,ow=.40,out=a=>{const c=Math.cos(a),s=Math.sin(a);return [Math.sign(c)*Math.pow(Math.abs(c),.78)*hw*(1+.03*Math.sin(a*3+1))*(s<0?1+.06*s:1+.05*s),zc-Math.sign(s)*Math.pow(Math.abs(s),.8)*(s>0?.80:.62)]};
 const open=(x,z)=>{const t=(z-oz)/ol;if(t<=0||t>=1)return 2;const w=ow*Math.pow(Math.sin(PI*Math.pow(t,.72)),.75)*(1-.25*t);return Math.abs(x)/Math.max(w,.001)};
 const mound=(x,z)=>.36+.32*ss(-1.95,-.72,z)+.035*fbm(x*2+5,z*2)+.022*Math.pow(1-Math.abs(vn(x*2.6+3,z*1.8+x)),3);
 const n=300,k=130,H=[];for(let j=0;j<=k;j++){const r=[];for(let i=0;i<=n;i++){const a=-i/n*2*PI,o=out(a),q=1-j/k,x=o[0]*q,z=zc+(o[1]-zc)*q,e=Math.pow(1-Math.pow(q,7),.5);let y=lerp(.06,mound(x,z),e);const w=open(x,z);y-=.30*ss(1,.5,w)*ss(-.60,-.95,z);r.push([x,y,z,x,z])}H.push(r)}
 const lin=mat({color:li,roughness:1,side:T.DoubleSide}),hm=mesh(solid(H,.01,false),m);G.add(hm);
 const D=[];for(let j=0;j<=60;j++){const r=[];for(let i=0;i<=60;i++){const t=.02+.96*j/60,z=oz+ol*t,w=ow*Math.pow(Math.sin(PI*Math.pow(t,.72)),.75)*(1-.25*t),x=(i/30-1)*w*.93;const y=mound(x,z)-.30*ss(1,.5,Math.abs(x)/w)*ss(-.60,-.95,z)+.006;r.push([x,y,z,x,z])}D.push(r)}G.add(mesh(solid(D.reverse(),.002,false),lin));
 // hem round the opening, its two ends cross at the throat
 const hem=[];for(let i=0;i<=420;i++){const s=i/210-1,t=clamp(1.02-(1-s*s)*1.0,0.012,1),sd=Math.sign(s)||1,w=ow*Math.pow(Math.max(0,Math.sin(PI*Math.pow(Math.min(t,.999),.72))),.75)*(1-.25*t);hem.push(V3(sd*w,0,oz+ol*t))}
 const hc=new T.CatmullRomCurve3([...hem.filter((_,i)=>i%7==0)],false,'centripetal'),band=[];for(let i=0;i<=700;i++){const p=hc.getPointAt(i/700),d=hc.getTangentAt(i/700),nn=V3(-d.z,0,d.x);if(nn.dot(V3(-p.x,0,-1.35-p.z))<0)nn.negate();const side=i<350?0:.02*ss(.75,1,i/700);p.addScaledVector(nn,-.045);p.y=Math.max(mound(p.x,p.z),p.z>-.8?T0(p.x,p.z):0)+.012+side;band.push([p,nn,V3(0,1,0)])}
 G.add(ribBand(band,.125,.06,1e6,m,0));const th=mat({color:tint(color,'#fff',.2),roughness:.7});G.add(stitches(band.filter((_,i)=>i%9==0).map(([p,q])=>p.clone().addScaledVector(q,-.045).add(V3(0,.026,0))),th,.022,.034,.0038));
 // seam where the hood meets the body
 const ns=[];for(let i=0;i<=60;i++){const a=PI+(.06+.88*i/60)*PI,o=out(a);if(o[1]>B+.07)ns.push(V3(o[0]*.985,Math.max(T0(o[0],Math.max(o[1],B+.06)),.3)+.006,o[1]))}G.add(cord(ns,.017,m,200));
 // cords
 const cm=cordMat(cordColor),tip=mat({color:'#c9cccb',metalness:1,roughness:.28});for(const s of [-1,1]){const x0=s*.155,z0=-.72,pts=[[x0*.9,mound(x0,z0)+.02,z0-.02],[x0,mound(x0,z0)+.062,z0+.03]],Q=s<0?[[-.19,-.56],[-.235,-.42],[-.225,-.30]]:[[.2,-.58],[.25,-.46],[.24,-.36]];for(const [x,z] of Q)pts.push([x,T0(x,z)+.026,z]);G.add(cord(pts,.0215,cm,200));const e=pts[pts.length-1],p=pts[pts.length-2],d=V3(e[0]-p[0],e[1]-p[1],e[2]-p[2]).normalize(),t=mesh(new T.CylinderGeometry(.025,.025,.13,32),tip);t.position.set(e[0]+d.x*.05,Math.max(e[1],T0(e[0],e[2]+.06)+.027),e[2]+d.z*.05);t.quaternion.setFromUnitVectors(V3(0,1,0),d);G.add(t);
  const ey=mesh(new T.TorusGeometry(.03,.009,12,36),tip,[x0,mound(x0,z0)+.048,z0],[PI/2-.3,0,0]);G.add(ey)}
 if(label)G.add(patch((u,v)=>{const x=(u-.5)*.36+.02,z=-1.36-v*.18;return [x,mound(x,z)-.30*ss(1,.5,open(x,z))*ss(-.6,-.95,z)+.014,z]},labelMat(label),30,16,.006,.004));
 if(art){const z1=F-.16,f=(u,v)=>{const x=(u-.5)*aw,z=z1-v*aw;return [x,T0(x,Math.max(z,B+.05)),z]};G.add(sub(f,Object.assign(printMat(art),{roughness:.7}),inked,120,60,.005))}
 G.userData.top=T0;return G}

// ---- canvas tote hanging by its handles from a peg. Bag 1.7 x 1.85. Origin = centre of the peg (radius .045). userData.low = how far it reaches down
export function tote({color='#e6dfcf',strap=null,art=null,inked=[0,1,0,1],label=null,seed=3,detail=2,drop=.98}={}){const G=new T.Group(),W=.86,H=1.88,nx=74,ny=80,P=[],L=[],id=[[],[]],pat=[];
 for(let j=0;j<=ny;j++)for(const f of [0,1]){id[f][j]=[];for(let i=0;i<=nx;i++){const x=(i/nx*2-1)*W,y=-H+j/ny*H;if(f&&(i==0||i==nx||j==0)){id[1][j][i]=id[0][j][i];continue}const q=(f?-1:1)*(.075*Math.sqrt(Math.max(0,1-(x/W)**4))*Math.min(1,j/10+.15)+.0);id[f][j][i]=P.length/3;P.push(x,y,q+.02*fbm(x*2.2+seed,y*2.2+f*9)*(j&&i&&i<nx?1:0));pat.push(x,y)}}
 const S=new Float32Array(P),ln=(a,b,k)=>{if(a!=b)L.push(a,b,Math.hypot(pat[a*2]-pat[b*2],pat[a*2+1]-pat[b*2+1]),k)};
 for(const g of id)for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){if(i<nx)ln(g[j][i],g[j][i+1],1);if(j<ny)ln(g[j][i],g[j+1][i],1);if(i<nx&&j<ny){ln(g[j][i],g[j+1][i+1],.5);ln(g[j][i+1],g[j+1][i],.5)}for(const [q,k] of [[3,.35],[7,.12]]){if(i<=nx-q)ln(g[j][i],g[j][i+q],k);if(j<=ny-q)ln(g[j][i],g[j+q][i],k)}}
 const px=.40,pull=.93,pins=[];for(const f of [0,1])for(let j=ny-5;j<=ny;j++)for(let i=0;i<=nx;i++){const x=(i/nx*2-1)*W;if(Math.abs(Math.abs(x)-px)<.085){const k=id[f][j][i]*3;pins.push([k,Math.sign(x)*px*pull+(x-Math.sign(x)*px),pat[k/3*2+1],(f?-1:1)*(.05+.0)])}}
 const pair=[];for(let j=1;j<=ny;j++)for(let i=1;i<nx;i++)pair.push(id[0][j][i]*3,id[1][j][i]*3);
 solve(S,L,{steps:360,iters:14,g:.00022,damp:.97,force:(P,f)=>{for(let j=1;j<ny-3;j++)for(let i=1;i<nx;i++){const k=.00009*Math.sin(PI*i/nx)*(1-j/ny*.7);P[id[0][j][i]*3+2]+=k;P[id[1][j][i]*3+2]-=k}},collide:(P,Q,f)=>{for(const [k,x,y,z] of pins){P[k]=Q[k]=x;P[k+1]=Q[k+1]=y;P[k+2]=Q[k+2]=z}for(let q=0;q<pair.length;q+=2){const a=pair[q],b=pair[q+1],e=P[a+2]-P[b+2]-.03;if(e<0){P[a+2]-=e/2;P[b+2]+=e/2}}}});
 const m=fabric(color,{color:'#fff',map:rep(heather(color,.16),.9),normalMap:rep(weaveN(),1.25),sheen:.25}),sm=strap?fabric(strap,{color:strap,normalMap:rep(weaveN(),1.9),sheen:.25}):m;let F;
 const gr=id.map((g,f)=>{let A=g.map(r=>r.map(i=>[S[i*3],S[i*3+1],S[i*3+2],pat[i*2]+1,pat[i*2+1]+3]));A=up(A,detail);if(!f)F=A;return A});
 const Y=drop,I=new T.Group();gr.forEach((A,f)=>I.add(mesh(solid(A,.016,f==1,(u,v)=>.008*ss(2.895,2.9,v)),m)));
 const nX=F[0].length-1,nY=F.length-1,at=(x,y)=>{const a=clamp((x/W+1)/2*nX,0,nX-.001),b=clamp((y+H)/H*nY,0,nY-.001),i=Math.floor(a),j=Math.floor(b),f=a-i,q=b-j;return [0,1,2].map(c=>(F[j][i][c]*(1-f)+F[j][i+1][c]*f)*(1-q)+(F[j+1][i][c]*(1-f)+F[j+1][i+1][c]*f)*q)};
 const th=mat({color:tint(color,'#000',.22),roughness:.8});for(const y of [-.085,-.10]){const p=[];for(let i=1;i<60;i++){const q=at((i/30-1)*W,y);p.push(V3(q[0],q[1],q[2]+.004))}I.add(stitches(p,th,.022,.034,.0038))}
 if(art)I.add(sub((u,v)=>at((u-.5)*1.36,-1.62+v*1.36),Object.assign(printMat(art),{roughness:.85}),inked,100,80,.004));
 if(label)I.add(patch((u,v)=>at(W-.42+u*.3,-H+.12+v*.15),labelMat(label),30,16,.008));
 // handles: flat webbing, twisted to lie over the peg
 for(const f of [1,-1]){const x=px*pull,z=f*.075,zp=f*.095,r=.062,C=new T.CatmullRomCurve3([V3(-x,-.2,z),V3(-x,-.1,z),V3(-x+.01,0,z),V3(-x*.72,Y*.36,lerp(z,zp,.4)),V3(-x*.38,Y*.70,lerp(z,zp,.8)),V3(-r*1.0,Y-.03,zp),V3(-r*.7,Y+r*.72,zp),V3(0,Y+r,zp),V3(r*.7,Y+r*.72,zp),V3(r*1.0,Y-.03,zp),V3(x*.38,Y*.70,lerp(z,zp,.8)),V3(x*.72,Y*.36,lerp(z,zp,.4)),V3(x-.01,0,z),V3(x,-.1,z),V3(x,-.2,z)],false,'centripetal');C.arcLengthDivisions=600;
  const A=[],N=260;for(let j=0;j<=N;j++){const s=j/N,p=C.getPointAt(s),d=C.getTangentAt(s),w1=V3(d.y,-d.x,0).normalize(),k=ss(.30,.47,s<.5?s:1-s),w2=V3(0,0,s<.5?1:1);const wd=w1.multiplyScalar(1-k).addScaledVector(V3(0,0,-1),k).normalize(),row=[];for(let i=0;i<=8;i++){const q=(i/8-.5)*.165;row.push([p.x+wd.x*q,p.y+wd.y*q,p.z+wd.z*q,q+2,s*3.2])}A.push(row)}
  I.add(mesh(solid(A,.02,false,()=>.004),sm));
  if(f>0)for(const s of [-1,1]){const c=s*x,z1=z+.013,p=[[c-.062,-.045],[c+.062,-.045],[c+.062,-.18],[c-.062,-.18],[c-.062,-.045],[c+.062,-.18]].map(([a,b])=>V3(a,b,z1));for(let i=0;i<p.length-1;i++)I.add(stitches([p[i],p[i].clone().lerp(p[i+1],.5),p[i+1]],th,.02,.03,.0036))}}
 I.position.y=-Y-.0;G.add(I);let lo=0;for(let i=1;i<S.length;i+=3)lo=Math.min(lo,S[i]);G.userData.low=Y-lo;return G}

// ---- crew sock lying flat, cuff at the back (-z), toes to the right (flip=true: left). About 1.5 x 2.0 x .17
// paint(g,w,h): 1024 x 2048, the visible side is the left half, cuff at the top
export function sock({color='#fff6e0',paint=null,heel=null,flip=false,seed=1}={}){const G=new T.Group(),leg=1.16,rad=.27,bendA=1.62,foot=.66,L=leg+rad*bendA+foot,k=flip?-1:1;
 const C=s=>{if(s<leg)return [[0,s],[0,1]];if(s<leg+rad*bendA){const a=(s-leg)/rad;return [[rad-Math.cos(a)*rad,leg+Math.sin(a)*rad],[Math.sin(a),Math.cos(a)]]}const a=bendA,d=s-leg-rad*bendA;return [[rad-Math.cos(a)*rad+Math.sin(a)*d,leg+Math.sin(a)*rad+Math.cos(a)*d],[Math.sin(a),Math.cos(a)]]};
 const nu=150,nv=300,A=[];for(let j=0;j<=nv;j++){const v=j/nv,s=v*L,[c,d]=C(s),r=[],mid=leg+rad*bendA/2,toe=clamp((L-s)/.27),tk=Math.sqrt(1-(1-toe)**2)+.01,cu=Math.min(1,s/.03+.72);
  const hw=(.285-.02*ss(.35,1,s)-.012*ss(0,.3,.3-Math.abs(s-.3)))*tk,heel=.15*Math.exp(-(((s-mid)/.25)**2)),inn=.03*Math.exp(-(((s-mid)/.2)**2)),heelP=Math.exp(-(((s-mid)/.24)**2));
  for(let i=0;i<=nu;i++){const a=i/nu*2*PI,ca=Math.cos(a),sa=Math.sin(a),x=Math.sign(ca)*Math.pow(Math.abs(ca),.74),y=Math.sign(sa)*Math.pow(Math.abs(sa),.86);let off=x*hw;off+=x>0?-inn*x:x*heel;
   const rib=(.0018*ss(1.25,1.0,s)+.0075*ss(0,.03,.42-s))*Math.cos(x*hw*2*PI/.045)+.009*Math.exp(-(((L-s-.27)/.012)**2));let t=(.115+.02*fbm(s*1.6+seed,x*1.5)-.022*ss(.3,.42,s)*ss(.75,.5,s)+.045*heelP+.022*ss(1.75,2.0,s))*(tk*.5+.5*Math.sqrt(tk))*cu+rib;const wr=.030*Math.pow(1-Math.abs(vn(s*5+x*1.8+seed*3,x*1.6-s)),3)*ss(.45,.8,s)*ss(2.1,1.5,s);if(y>0)t+=wr*y;
   const nx=d[1],nz=-d[0];r.push([(c[0]+nx*off)*k,y>0?.075+y*t:.075+y*.07,c[1]+nz*off-1.0,flip?a/(2*PI):.5-a/(2*PI),1-v])}A.push(r)}
 const base=canvas(1024,2048,(g,w,h)=>{g.fillStyle=color;g.fillRect(0,0,w,h);if(paint)paint(g,w,h);if(heel){g.fillStyle=heel;for(const c of flip?[.5]:[0,1]){g.beginPath();g.ellipse(c*w,h*(leg+rad*bendA/2)/L,w*.17,h*.105,0,0,7);g.fill()}}for(let i=0;i<30000;i++){g.fillStyle=`rgba(${R()<.5?'0,0,0':'255,255,255'},${R()*.07})`;g.fillRect(R()*w,R()*h,2,rr(3,9))}});base.wrapS=T.RepeatWrapping;
 const nm=rep(jerseyN(1.6),3.2,5);G.add(mesh(solid(A,.008,flip),mat({map:base,normalMap:nm,roughness:.95,sheen:.5,sheenColor:new T.Color('#fff'),sheenRoughness:.6,side:T.DoubleSide})));return G}

// ==================== little drawings: used as enamel pins and as stickers. 200 x 200 box, y down ====================
const poly=(p,r)=>{const n=p.length;let d='';for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),q=Math.min(r,la*.45,lc*.45),A=[b[0]+(a[0]-b[0])*q/la,b[1]+(a[1]-b[1])*q/la],B=[b[0]+(c[0]-b[0])*q/lc,b[1]+(c[1]-b[1])*q/lc];d+=`${i?'L':'M'}${A.map(v=>v.toFixed(2))} Q${b[0].toFixed(2)} ${b[1].toFixed(2)} ${B.map(v=>v.toFixed(2)).join(' ')} `}return d+'Z'};
const circ=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const starP=(x,y,a,b,n=5,rot=-PI/2)=>Array.from({length:n*2},(_,i)=>{const r=i%2?b:a,t=rot+i*PI/n;return [x+Math.cos(t)*r,y+Math.sin(t)*r]});
const wavy=(x,y,r,k,n)=>{let d='';for(let i=0;i<=120;i++){const a=i/120*2*PI,q=r+k*Math.sin(a*n);d+=`${i?'L':'M'}${(x+Math.cos(a)*q).toFixed(2)} ${(y+Math.sin(a)*q).toFixed(2)} `}return d+'Z'};
// own block letters, 100 high
const LET={N:[86,()=>poly([[0,100],[0,0],[25,0],[59,50],[59,0],[86,0],[86,100],[61,100],[27,50],[27,100]],5)],A:[94,()=>poly([[0,100],[32,0],[62,0],[94,100],[66,100],[60,81],[34,81],[28,100]],5)+poly([[47,30],[40,58],[54,58]],2)],L:[64,()=>poly([[0,0],[27,0],[27,75],[64,75],[64,100],[0,100]],5)],R:[88,()=>'M5 0H50C74 0 84 14 84 32C84 47 77 56 65 61L86 94Q89 100 83 100H61Q57 100 55 97L38 66H27V95Q27 100 22 100H5Q0 100 0 95V5Q0 0 5 0ZM27 23V43H46C59 43 59 23 46 23Z']};
const shift=(d,x,y,s)=>{const k=[];d.replace(/([MLHVCQZa])([^MLHVCQZa]*)/g,(_,c,a)=>{const n=(a.match(/-?[\d.]+/g)||[]).map(Number);k.push(c+(c=='H'?n.map(v=>v*s+x):c=='V'?n.map(v=>v*s+y):c=='a'?n.map((v,i)=>i%7<2||i%7>4?v*s:v):n.map((v,i)=>v*s+(i%2?y:x))).map(v=>+v.toFixed(2)).join(' '))});return k.join('')};
export const word=(x,y,h,gap=9)=>{const s=h/100,W='NALAR'.split('').reduce((a,c)=>a+LET[c][0]+gap,-gap)*s;let q=x-W/2;return 'NALAR'.split('').map(c=>{const d=shift(LET[c][1](),q,y-h/2,s);q+=(LET[c][0]+gap)*s;return d})};
const pill=(x,y,w,h,r)=>poly([[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]],r);
// parts: [path, colour, layer]
export const ART={
 star:[[poly(starP(100,106,88,47),16),'#ffa91f',0],[circ(78,100,6.5),'#2a1660',1],[circ(122,100,6.5),'#2a1660',1],['M84 116Q100 134 116 116Q113 138 100 138Q87 138 84 116Z','#e8432f',1]],
 cloud:[['M52 146a33 33 0 0 1 -6 -65a45 45 0 0 1 84 -17a40 40 0 0 1 22 82Z','#bfe3ff',0],[circ(78,106,6),'#2a1660',1],[circ(122,106,6),'#2a1660',1],[circ(62,120,8.5),'#ff8fb4',1],[circ(138,120,8.5),'#ff8fb4',1]],
 chilli:[['M66 56C92 38 122 50 126 82C131 126 100 168 38 180C30 181 28 172 36 168C68 148 72 112 60 80C56 68 58 60 66 56Z','#e23127',0],['M88 40C88 24 98 14 112 10C120 9 123 19 115 22C105 26 101 32 101 42Z','#2f9e57',0],['M56 66C54 44 76 32 96 36C118 40 132 54 131 78C120 66 110 78 100 64C90 78 74 58 56 66Z','#2f9e57',0]],
 cup:[['M136 78C182 72 182 138 129 136L131 120C158 122 158 92 134 94Z','#8fd8c4',0],['M46 58L58 154Q59 162 67 162H117Q125 162 126 154L138 58Q138 54 134 54H50Q46 54 46 58Z','#e9f7f3',0],['M57 82L64 146Q65 152 71 152H113Q119 152 120 146L127 82Z','#7a3f1d',1],['M26 168H162Q168 168 165 175Q158 190 138 190H50Q30 190 23 175Q20 168 26 168Z','#ff6f91',0],['M74 44C62 34 82 26 72 12C86 18 90 32 80 44Z','#ffffff',0],['M104 44C92 34 112 26 102 12C116 18 120 32 110 44Z','#ffffff',0]],
 becak:[['M22 86C20 42 58 22 108 30Q114 31 113 38L112 44C90 46 84 66 84 86Z','#ffb23e',0],['M92 104L150 134L146 146L88 124Z','#2a1660',0],['M133 136L126 82L138 82L148 136Z','#2a1660',0],['M112 68H154Q158 68 156 74Q152 84 144 84H122Q110 84 108 74Q107 68 112 68Z','#7a3f1d',0],['M22 92H86L100 134H46C30 128 22 112 22 92Z','#19a3a0',0],[circ(60,146,28),'#2a1660',0],[circ(60,146,16),'#efeaff',1],[circ(150,144,32),'#2a1660',0],[circ(150,144,19),'#efeaff',1],[circ(150,144,5),'#ff6f91',1]],
 flower:[...[0,1,2,3,4,5].map(i=>[circ(+(100+50*Math.cos(i*PI/3)).toFixed(2),+(100+50*Math.sin(i*PI/3)).toFixed(2),30),'#ff6f91',0]),[circ(100,100,26),'#ffd84f',1]],
 krupuk:[[wavy(100,100,76,6,9),'#fff0c9',0],['M100 60a40 40 0 1 0 40 40a10 10 0 0 0 -14 0a26 26 0 1 1 -26 -26a10 10 0 0 0 0 -14Z','#f3b95c',1],[circ(104,100,9),'#f3b95c',1]],
};
export const nameArt=(bg='#5b2be0',fg='#ffffff',w=330,h=120)=>[[pill(100,100,w,h,h*.42),bg,0],...word(100,100,h*.52).map(d=>[d,fg,1])];
const shapes=d=>{const p=new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths[0];return SVGLoader.createShapes(p)};
const loop=(pts,r,m,y)=>{const c=new T.CatmullRomCurve3(pts.map(p=>V3(p.x,p.y,0)),true,'centripetal');const n=Math.max(60,Math.round(c.getLength()/2.2)),q=c.getSpacedPoints(n);q.pop();const c2=new T.CatmullRomCurve3(q,true,'centripetal');return mesh(new T.TubeGeometry(c2,n*2,r,10,true),m,[0,0,y])};
// Enamel pin / charm lying on y=0. size = units per 200 px. thick = plate height in px
export function pin(art,{size=1,metal='#e2b661',thick=11,line=2.5,rough=.16}={}){const G=new T.Group(),I=new T.Group(),mm=mat({color:metal,metalness:1,roughness:rough}),en={};
 for(const [d,c,l] of art){const e=en[c]=en[c]||mat({color:c,roughness:.12,clearcoat:1,clearcoatRoughness:.04}),z0=l*thick*.92,tk=l?4.5:thick;
  for(const s of shapes(d)){I.add(mesh(new T.ExtrudeGeometry(s,{depth:tk-3,bevelEnabled:true,bevelSize:1.6,bevelThickness:1.5,bevelSegments:4,curveSegments:28}),mm,[0,0,-z0-tk+1.5]));
   I.add(mesh(new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:true,bevelSize:1.6,bevelOffset:-2,bevelThickness:1.1,bevelSegments:4,curveSegments:28}),e,[0,0,-z0-tk-1.6]));
   for(const o of [s,...s.holes])I.add(loop(o.getSpacedPoints(Math.max(40,Math.round(o.getLength()/3))).slice(0,-1),line*(l?.72:1),mm,-z0-tk-.6))}}
 for(const o of I.children)o.position.x=-100,o.position.y=-100;I.rotation.x=PI/2;I.scale.setScalar(size/200);G.add(I);return G}
// draw art on a canvas; k = scale, white die-cut border included
export function drawArt(g,art,x,y,k,rot=0,{border=13,ink='#2a1660',cut=null}={}){g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.translate(-100,-100);g.lineJoin='round';g.lineCap='round';const P=art.map(([d,c,l])=>[new Path2D(d),c,l]);
 if(cut){g.strokeStyle=cut;g.lineWidth=border*2+4;P.forEach(p=>g.stroke(p[0]))}g.strokeStyle=g.fillStyle='#fff';g.lineWidth=border*2;P.forEach(p=>{g.stroke(p[0]);g.fill(p[0],'nonzero')});
 for(const [p,c,l] of P){g.fillStyle=c;g.fill(p,'evenodd');g.strokeStyle=ink;g.lineWidth=l?3:5.5;if(!l||c!='#ffffff')g.stroke(p)}g.restore()}
// loose die-cut vinyl sticker, slightly curled. w = width in units, box = px box [w,h] around the art
export function sticker(art,{w=1,box=[250,250],curl=.05,dir=.6}={}){const G=new T.Group(),h=w*box[1]/box[0],px=1200,t=canvas(px,Math.round(px*box[1]/box[0]),(g,W,H)=>drawArt(g,art,W/2,H/2,W/box[0],0,{border:12}));
 const f=(u,v)=>{const x=(u-.5),y=(v-.5),e=Math.max(0,x*Math.cos(dir)+y*Math.sin(dir)-.05);return [x*w,.012+curl*4*e*e,-y*h]},pm=mat({map:t,transparent:true,roughness:.22,clearcoat:.8,clearcoatRoughness:.12,side:T.DoubleSide});
 for(const o of [-.008,-.004,0]){const m=shell(f,40,40,.001,(u,v)=>[u,v],pm);m.position.y=o;G.add(m)}return G}
// sticker sheet, w x w*1.36, one lifted corner
export function stickerSheet({w=1.9,bg='#ffffff',fg='#5b2be0',title='Nalar Pack',curl=.16,items=null}={}){const G=new T.Group(),h=w*1.36,r=.07;const list=items||[['becak',.275,.30,1.78,-.06],['star',.75,.295,1.62,.12],['chilli',.21,.57,1.62,.0],['cup',.74,.575,1.62,.05],['cloud',.28,.825,1.75,-.05],['flower',.755,.835,1.42,.1],['krupuk',.475,.545,.95,.1]];
 const t=canvas(1506,2048,(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);text(g,title,W/2,H*.128,`400 ${W*.158}px ${ROUND}`,fg,'0px','center');for(const [n,x,y,k,a] of list)drawArt(g,ART[n],x*W,y*H,k*W/790,a,{border:10,cut:'#c9c4d8'})});
 const X=(u,v)=>{const d=Math.max(0,r-Math.min(v,1-v)*h);return .5+(u-.5)*(1-2*(r-Math.sqrt(Math.max(0,r*r-d*d)))/w)},f=(u,v)=>{const x=X(u,v)-.5,y=v-.5,e=Math.max(0,x*.75-y*.66-.40);return [x*w-e*e*.9,.024+curl*18*e*e+.006*fbm(x*3,y*3),-y*h-e*e*.8]};
 G.add(shell(f,70,140,.012,(u,v)=>[X(u,v),v],mat({map:t,roughness:.32,clearcoat:.6,clearcoatRoughness:.16,side:T.DoubleSide})));return G}
// key ring: split ring, chain and one or two charms, lying flat; ring at the back. Total about 1.6 wide x 2.4 deep
export function keyring({metal='#d9dbe2',big=nameArt('#5b2be0','#ffffff'),small=ART.star,bigSize=.92,charmZ=.55}={}){const G=new T.Group(),m=mat({color:metal,metalness:1,roughness:.17});
 const p=[];for(let i=0;i<=170;i++){const a=i/170*PI*3.7;p.push(V3(Math.cos(a)*.36,.035+.05*i/170,Math.sin(a)*.36-.98))}G.add(cord(p,.026,Object.assign(m.clone(),{}),420));
 const link=(x,z,a,up,r=.072,k=.017)=>{const o=new T.Group(),q=mesh(new T.TorusGeometry(r,k,14,48),m);q.scale.set(1.35,.82,1);q.rotation.x=up?.35:PI/2;q.rotation.order='YXZ';o.add(q);o.rotation.y=-a;o.position.set(x,up?.066:k+.014,z);G.add(o)};
 const chain=(a,b,c,n)=>{const q=new T.QuadraticBezierCurve3(V3(...a),V3(...b),V3(...c));for(let i=0;i<n;i++){const t=(i+.5)/n,P=q.getPointAt(t),d=q.getTangentAt(t);link(P.x,P.z,Math.atan2(d.z,d.x),i%2)}};
 const charm=(art,s,x,z,ry,tz,th)=>{const o=pin(art,{size:s,metal,thick:th,line:3}),h=new T.Group();h.add(o);const tab=mesh(new T.TorusGeometry(.075,.026,16,48),m,[0,.036,tz],[PI/2,0,0]);h.add(tab);h.position.set(x,0,z);h.rotation.y=ry;G.add(h);return [x+Math.sin(ry)*(tz-.05),0,z+Math.cos(ry)*(tz-.05)]};
 const a=charm(big,bigSize,-.02,charmZ,.05,-.60*bigSize*.5-.06,18);chain([-.10,0,-.66],[-.16,0,-.3],[a[0],0,a[2]-.02],6);
 if(small){const b=charm(small,.78,.62,-.12,-.35,-.37,16);chain([.27,0,-.76],[.5,0,-.78],[b[0]-.02,0,b[2]-.02],4)}return G}
