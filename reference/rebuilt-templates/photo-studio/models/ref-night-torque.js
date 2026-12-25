// Truck wheels, tyre and a plain pickup body for the page "ref-night-torque". Shapes are written as distance functions and meshed with surface nets.
import { T, mat, mesh, canvas, text, normalFrom, noise, RoundedBoxGeometry as RB } from '../kit.js';
const {min,max,abs,hypot,cos,sin,atan2,PI,floor}=Math,clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,mixf=(a,b,t)=>a+(b-a)*t;
export const smax=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return max(a,b)+h*h*k*.25},smin=(a,b,k)=>-smax(-a,-b,k),ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
/** Mesh of f<0 in a box. tint(x,y,z)->[r,g,b] adds vertex colours. */
export function nets(f,lo,hi,h,tint){const n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/h)+1),[X,Y,Z]=n,V=new Float32Array(X*Y*Z),at=(i,j,k)=>(k*Y+j)*X+i;
 for(let k=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++)V[at(i,j,k)]=f(lo[0]+i*h,lo[1]+j*h,lo[2]+k*h);
 const id=new Int32Array(X*Y*Z).fill(-1),P=[],N=[],C=[],I=[],e=h*.35,g=(x,y,z)=>{const a=f(x+e,y,z)-f(x-e,y,z),b=f(x,y+e,z)-f(x,y-e,z),c=f(x,y,z+e)-f(x,y,z-e),l=hypot(a,b,c)||1;return[a/l,b/l,c/l,l/(2*e)]};
 const co=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],ed=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];let c=0;
 for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){const v=co.map(o=>V[at(i+o[0],j+o[1],k+o[2])]);let s=0;for(const q of v)if(q<0)s++;if(!s||s==8)continue;let x=0,y=0,z=0,m=0;
  for(const[a,b]of ed)if((v[a]<0)!==(v[b]<0)){const t=v[a]/(v[a]-v[b]);x+=mixf(co[a][0],co[b][0],t);y+=mixf(co[a][1],co[b][1],t);z+=mixf(co[a][2],co[b][2],t);m++}
  x=lo[0]+(i+x/m)*h;y=lo[1]+(j+y/m)*h;z=lo[2]+(k+z/m)*h;const x0=x,y0=y,z0=z;for(let q=0;q<3;q++){const G=g(x,y,z),d=clamp(f(x,y,z)/max(G[3],.3),-h,h);x-=G[0]*d;y-=G[1]*d;z-=G[2]*d}
  if(hypot(x-x0,y-y0,z-z0)>h){x=x0;y=y0;z=z0}const G=g(x,y,z);P.push(x,y,z);N.push(G[0],G[1],G[2]);if(tint)C.push(...tint(x,y,z,G));id[at(i,j,k)]=c++}
 const quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?I.push(a,c,b,a,d,c):I.push(a,b,c,a,c,d)};
 for(let k=1;k<Z-1;k++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const s=V[at(i,j,k)]<0;
  if(s!==(V[at(i+1,j,k)]<0))quad(id[at(i,j-1,k-1)],id[at(i,j,k-1)],id[at(i,j,k)],id[at(i,j-1,k)],!s);
  if(s!==(V[at(i,j+1,k)]<0))quad(id[at(i-1,j,k-1)],id[at(i-1,j,k)],id[at(i,j,k)],id[at(i,j,k-1)],!s);
  if(s!==(V[at(i,j,k+1)]<0))quad(id[at(i-1,j-1,k)],id[at(i,j-1,k)],id[at(i,j,k)],id[at(i-1,j,k)],!s)}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(N,3));if(tint)G.setAttribute('color',new T.Float32BufferAttribute(C,3));G.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(P.length/3*2),2));G.setIndex(I);return G}
const seg=(x,y,s)=>{const[ax,ay,aw,bx,by,bw]=s,dx=bx-ax,dy=by-ay,t=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy));return hypot(x-ax-dx*t,y-ay-dy*t)-mixf(aw,bw,t)};
/* Designs. n = repeats round the wheel, s = spokes in one repeat (mirrored) as [r,side,half width, r,side,half width], ring = [radius, half width], win = little openings in an outer ring, cut = milled groove. */
export const DESIGNS={
 caldera:{n:10,depth:.34,s:[[.2,0,.066,.5,0,.056],[.46,0,.044,.88,.2,.036],[.45,0,.034,.88,0,.026]],vent:36,lugs:6,cut:[]},
 monsoon:{n:12,depth:.24,s:[[.2,0,.05,.4,0,.046],[.38,0,.046,.56,.078,.032],[.56,.078,.032,.95,.088,.038]],arc:[.68,.02],lugs:6,cut:[]},
 tempest:{n:10,depth:.3,s:[[.2,0,.07,.95,0,.058]],lugs:6,cut:[[.4,0,.02,.86,0,.014]]},
 outrun:{n:6,depth:.28,s:[[.2,0,.11,.4,0,.1],[.4,.03,.058,.93,.24,.066]],bead:24,lugs:6,cut:[[.52,.077,.016,.85,.208,.016]]},
 anvil:{n:8,depth:.2,s:[[.2,0,.09,.94,0,.105]],lugs:8,cut:[[.45,0,.05,.84,0,.06]],bead:16},
 delta:{n:6,depth:.34,s:[[.2,0,.13,.45,0,.095],[.43,.03,.066,.95,.25,.07]],lugs:6,cut:[]},
 dune:{n:7,depth:.22,s:[[.2,0,.13,.95,0,.085]],lugs:6,cut:[[.45,0,.036,.82,0,.026]]},
 quarry:{n:9,depth:.16,s:[[.2,0,.065,.45,0,.056],[.45,0,.05,.95,.16,.046]],lugs:5,bead:27,cut:[],flat:1}};
const P={ // finishes: [spoke colour, edge colour, lip colour, roughness, clearcoat]
 black:['#0b0b0c','#0b0b0c','#0b0b0c',.34,1],milled:['#0a0a0b','#d4d6d8','#0a0a0b',.3,1],bronze:['#8a5a2c','#8a5a2c','#8a5a2c',.42,.25],grey:['#55575a','#55575a','#1a1a1b',.42,.3],matte:['#141415','#141415','#141415',.55,0]};
const lin=c=>{const k=new T.Color(c);return[k.r,k.g,k.b]};
export function faceSDF(d){const N=d.n,A=2*PI/N,rh=.27,L=d.lugs,LA=2*PI/L,dep=d.depth,lip=.045,rl=d.vent?.95:.94;
 const zf=r=>{const s=clamp((r-rh)/(rl-rh));return -lip-dep*(1-(d.flat?s:Math.pow(s,1.55)))};
 const plan=(x,y,r,a)=>{const q=a-A*Math.round(a/A),u=r*cos(q),v=abs(r*sin(q));let m=r-rh;for(const s of d.s)m=smin(m,seg(u,v,s),.035);
  if(d.arc)m=smin(m,abs(r-d.arc[0])-d.arc[1],.02);m=smin(m,abs(r-.955)-.03,.03);
  if(d.vent){const VA=2*PI/d.vent,w=a-VA*Math.round(a/VA);m=smin(m,abs(r-.9)-.085,.03);const bx=abs(r-.9)-.034,by=abs(r*sin(w))-.05;m=smax(m,-(hypot(max(bx,0),max(by,0))+min(max(bx,by),0)-.012),.01)}return m};
 let cutAt=(r,a)=>{const q=a-A*Math.round(a/A),u=r*cos(q),v=abs(r*sin(q));let m=9;for(const s of d.cut)m=min(m,seg(u,v,s));return m};
 const f=(x,y,z)=>{const r=hypot(x,y);if(r>1.02)return r-.985;const a=atan2(y,x),t=zf(r),p=plan(x,y,r,a),th=mixf(.3,.15,clamp((r-.25)/.6));
  let s=smax(p,z-t,.018);s=smax(s,(p+(z-t)+.022)*.7071,.006);s=smax(s,t-th-z-p*.0,.03);s=smax(s,(p+(t-th*.4-z)*.45),.05); // back of the spoke gets narrower
  if(d.cut.length){const c=cutAt(r,a);s=smax(s,-smax(c-(z-t)*.35,(t-.03)-z,.012),.014)}
  {const q=a-LA*Math.round(a/LA)-0,u=r*cos(q)-.175,v=r*sin(q);s=smax(s,-(hypot(u,v)-.036),.012)}
  s=smax(s,-max(r-.105,-(z+lip+dep+.12)),.01);return smax(s,r-mixf(.975,.885,ss(-.09,-.3,z)),.006)};
 const paint=(x,y,z)=>{const r=hypot(x,y),a=atan2(y,x),t=zf(r),p=plan(x,y,r,a);let e=0;if(d.cut.length){const c=cutAt(r,a);e=max(e,1-ss(.003,.009,abs(c)))}else e=max(e,(1-ss(.007,.013,abs(p+.012)))*(r>.32?1:0)*(r<.88?1:0));return e};
 return{f,paint,zf,dep,lip}}
let capTex;const cap=()=>capTex||(capTex=canvas(512,512,(g,w)=>{g.fillStyle='#0c0c0d';g.fillRect(0,0,w,w);g.strokeStyle='#55565a';g.lineWidth=7;g.beginPath();g.arc(w/2,w/2,w*.44,0,7);g.stroke();g.save();g.translate(w/2,w/2);g.transform(1,0,-.16,1,0,0);text(g,'NALAR',0,38,'900 112px "Avenir Next","Helvetica Neue",sans-serif','#e9eaec','2px','center');g.restore()}));
/** Wheel facing +z, radius 1, back at z=-1.05. finish = name in P or an array like the ones there. */
export function wheel({design='caldera',finish='black',h=.011,bolt='#c9cbcf',back=false}={}){const d=DESIGNS[design],F=Array.isArray(finish)?finish:P[finish],G=new T.Group(),S=faceSDF(d);
 const g=nets(S.f,[-1.01,-1.01,-.8],[1.01,1.01,.02],h);{const u=g.attributes.uv,q=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,q.getX(i)/2.04+.5,q.getY(i)/2.04+.5)}
 const map=F[0]===F[1]?null:canvas(1536,1536,(k,w)=>{const im=k.createImageData(w,w),A=new T.Color(F[0]).convertLinearToSRGB(),B=new T.Color(F[1]).convertLinearToSRGB();for(let y=0;y<w;y++)for(let x=0;x<w;x++){const X=(x/w-.5)*2.04,Y=(.5-y/w)*2.04,e=S.paint(X,Y,S.zf(hypot(X,Y))-.012),i=(y*w+x)*4;im.data[i]=mixf(A.r,B.r,e)*255;im.data[i+1]=mixf(A.g,B.g,e)*255;im.data[i+2]=mixf(A.b,B.b,e)*255;im.data[i+3]=255}k.putImageData(im,0,0)});
 const m=mat({color:map?'#fff':F[0],map,metalness:.72,roughness:F[3],clearcoat:F[4],clearcoatRoughness:.06}),lipM=mat({color:F[2],metalness:.72,roughness:F[3]*.8,clearcoat:max(F[4],.3),clearcoatRoughness:.06,side:T.DoubleSide});
 const q=mesh(g,m);q.name='face';G.add(q);
 const prof=[[.955,-.1],[.957,-.03],[.968,-.004],[.985,.004],[1,-.004],[1.004,-.022],[1.004,-.055],[.99,-.075],[.965,-.09],[.95,-.12],[.945,-.2],[.925,-.27],[.905,-.33],[.9,-.4],[.905,-.6],[.915,-.8],[.925,-.92],[.95,-.96],[.99,-.975],[1.002,-.99],[1.004,-1.03],[.99,-1.045],[.96,-1.045],[.93,-1.02],[.9,-.96],[.88,-.8],[.872,-.6],[.87,-.4],[.9,-.28],[.93,-.2],[.955,-.1]];
 const cv=new T.CatmullRomCurve3(prof.map(p=>new T.Vector3(p[0],p[1],0)),false,'centripetal').getPoints(220);const lg=new T.LatheGeometry(cv.map(p=>new T.Vector2(p.x,p.y)),240);lg.rotateX(PI/2);const lm=mesh(lg,lipM);lm.name='lip';G.add(lm);
 const met=mat({color:bolt,metalness:1,roughness:.24}),hub=-S.lip-S.dep;
 if(d.bead){const bg=new T.CylinderGeometry(.0165,.0165,.03,6);bg.rotateX(PI/2);const wg=new T.CylinderGeometry(.024,.026,.012,28);wg.rotateX(PI/2);for(let i=0;i<d.bead;i++){const a=(i+.5)/d.bead*2*PI;for(const[k,z]of[[bg,.012],[wg,-.004]]){const b=mesh(k,met,[cos(a)*.955,sin(a)*.955,z-.012],[0,0,a]);b.name='bolt';G.add(b)}}}
 const lug=new T.CylinderGeometry(.021,.024,.12,6);lug.rotateX(PI/2);for(let i=0;i<d.lugs;i++){const a=(i)/d.lugs*2*PI,b=mesh(lug,mat({color:'#1b1b1d',metalness:.9,roughness:.3}),[cos(a)*.175,sin(a)*.175,hub-.05]);b.name='lug';G.add(b)}
 const cg=new T.CylinderGeometry(.098,.112,.12,80);cg.rotateX(PI/2);const cb=mesh(cg,mat({color:'#0c0c0d',metalness:.6,roughness:.3,clearcoat:1}),[0,0,hub-.03]);cb.name='cap';G.add(cb);const cf=mesh(new T.CircleGeometry(.094,80),mat({map:cap(),metalness:.3,roughness:.35,clearcoat:.6}),[0,0,hub+.0315]);cf.name='cap';G.add(cf);
 if(back){G.add(mesh(new T.CircleGeometry(.87,80),mat({color:'#08080a',roughness:.9}),[0,0,-.78]));const disc=new T.CylinderGeometry(.72,.72,.05,100);disc.rotateX(PI/2);G.add(mesh(disc,mat({color:'#6b6c70',metalness:.9,roughness:.45}),[0,0,-.66]));const cal=new T.BoxGeometry(.3,.62,.22);G.add(mesh(cal,mat({color:'#2a2a2c',roughness:.5}),[.5,.05,-.55]))}
 return G}
/** Tyre round the wheel: outer radius R, chunky tread, raised words on the side. */
export function tyre({R=1.62,w=1.2,nt=1500,ny=190,dust=0,color='#161617',lugsN=46}={}){
 const c=document.createElement('canvas');c.width=4096;c.height=256;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#000';g.fillRect(0,0,4096,256);for(const x of[350,2398]){g.save();g.translate(x,0);text(g,'NALAR',0,196,'900 190px "Avenir Next","Helvetica Neue",sans-serif','#fff','26px');g.restore()}for(const x of[1500,3548])text(g,'ALL TERRAIN',x,170,'700 110px "Avenir Next","Helvetica Neue",sans-serif','#fff','14px');const D=g.getImageData(0,0,4096,256).data;
 // section: s 0..1 from front bead over the tread to the back bead
 const sec=[[1.0,-.03],[1.05,.035],[1.16,.085],[1.32,.1],[1.45,.07],[1.54,.01],[R-.012,-.09],[R,-.24],[R+.008,-.55],[R,-w+.24+.06],[R-.012,-w+.09+.03],[1.54,-w+.03],[1.4,-w-.05],[1.2,-w-.05],[1.05,-w],[1,-w+.1]];
 const cv=new T.CatmullRomCurve3(sec.map(p=>new T.Vector3(p[0],p[1],0)),false,'centripetal'),pts=cv.getSpacedPoints(ny),tan=pts.map((p,i)=>{const a=pts[max(0,i-1)],b=pts[min(ny,i+1)];return new T.Vector2(b.x-a.x,b.y-a.y).normalize()});
 const pos=[],idx=[],uv=[];const box=(u,v,a,b,c,d,e)=>ss(a-e,a+e,u)*(1-ss(b-e,b+e,u))*ss(c-e,c+e,v)*(1-ss(d-e,d+e,v));
 for(let i=0;i<=nt;i++){const th=i/nt*2*PI,q=th/(2*PI)*lugsN;for(let j=0;j<=ny;j++){const p=pts[j],t=tan[j],y=p.y,r=p.x;let h=0;
   if(r>1.44){const across=clamp((-y)/(w-.0));const side=across<.5?0:1,z=side?1-across:across,s=q+(side?.5:0);const fr=s-floor(s),big=floor(s)%2;
    const shoulder=box(fr,z,.1,.9,-.2,big?.23:.2,.045),mid=(()=>{const q2=fr+z*1.1,f2=q2-floor(q2);return box(f2,z,.14,.86,.25,.385,.05)})(),cen=(()=>{const q3=s+.3-z*1.4,f3=q3-floor(q3);return box(f3,z,.1,.9,.41,.6,.05)})();const sipe=1-.35*(1-ss(.012,.03,abs(fr-.5)))*(z<.2?1:0);
    h=max(shoulder,mid,cen)*sipe*.085-.03;if(r<1.56&&z<.12)h*=ss(1.44,1.5,r)*(1)}
   else if(j<ny/2){const v=(r-1.13)/(1.36-1.13);if(v>0&&v<1){const X=floor(((1-th/(2*PI))%1)*4095),Y=floor((1-v)*255);h=D[(Y*4096+X)*4]/255*.009}if(abs(r-1.39)<.008||abs(r-1.1)<.006)h=.007}
   const rr=r+(-t.y)*h*-1*-1,zz=y+t.x*h;const R2=r-t.y*h;pos.push(cos(th)*R2,sin(th)*R2,zz);uv.push(i/nt*12,j/ny*3)}}
 for(let i=0;i<nt;i++)for(let j=0;j<ny;j++){const a=i*(ny+1)+j,b=a+ny+1;idx.push(a,a+1,b,b,a+1,b+1)}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.setIndex(idx);G.computeVertexNormals();
 const nm=normalFrom(1024,1024,(k,a,b)=>noise(k,a,b,[[9000,1,3,.3]]),.8);nm.wrapS=nm.wrapT=T.RepeatWrapping;const m=mesh(G,mat({color:dust?new T.Color(color).lerp(new T.Color('#8a7358'),dust):color,roughness:.82,normalMap:nm,side:T.DoubleSide}));m.name='tyre';return m}
const box3=(x,y,z,cx,cy,cz,a,b,c,r)=>{const X=abs(x-cx)-a+r,Y=abs(y-cy)-b+r,Z=abs(z-cz)-c+r;return hypot(max(X,0),max(Y,0),max(Z,0))+min(max(X,Y,Z),0)-r};
const poly=(pts)=>{const n=pts.length;return(x,y)=>{let m=-9;for(let i=0;i<n;i++){const[a,b]=pts[i],[c,d]=pts[(i+1)%n],dx=c-a,dy=d-b,l=hypot(dx,dy);m=smax(m,((x-a)*dy-(y-b)*dx)/l,.18)}return m}}; // convex, counter-clockwise
export const TRUCK={rear:4.4,front:18.4,axle:1.78,R:1.62,k:1.1,track:4.02};
/** Plain pickup, no real make: tail at x=0, nose at x=22, side at z=4. o.box limits the mesh to one part of it for close-ups. */
export function truck({color='#16281f',h=.055,lo=[-.2,1.6,-4.5],hi=[22.6,8.2,4.5],glass='#0a0d10',trim='#111213',light=1.3,rough=.32}={}){const G=new T.Group(),W=TRUCK;
 const side=y=>3.95-.035*(y-4.5)*(y-4.5)-.1*ss(4.62,4.8,y);
 const cabP=poly([[7.75,5],[17.1,5],[13.6,7.85],[8.35,7.85]]),winR=poly([[8.35,5.55],[10.95,5.55],[10.95,7.3],[8.7,7.3]]),winF=poly([[11.25,5.55],[15.55,5.55],[13.45,7.3],[11.25,7.3]]);
 const cabZ=y=>3.72-.27*(y-5);
 const f=(x,y,z)=>{const Z=abs(z);let b=box3(x,y,z,11.1,3.85,0,10.9,1.62,5,.2);b=smax(b,Z-side(y),.14);b=smax(b,y-(x>16.4?5.42-.035*(x-16.4)*(x-16.4):5.45),.25);b=smax(b,(x-22)+.12*(y-4)*(y-4)*.4+Z*Z*.03,.3);
  b=smax(b,-box3(x,y,z,4.0,6,0,3.35,2.6,3.45,.15),.1);
  let c=smax(cabP(x,y),Z-cabZ(y),.3);
  c=max(c,-max(min(winR(x,y),winF(x,y)),cabZ(y)-.09-Z));
  b=smin(b,c,.12);
  for(const wx of[W.rear,W.front])b=smax(b,-max(hypot(x-wx,y-W.axle-.12)-2.12,2.2-Z),.05);
  return b};
 const body=mesh(nets(f,lo,hi,h),mat({color,metalness:.35,roughness:rough,clearcoat:1,clearcoatRoughness:.05}));body.name='body';G.add(body);
 const gl=mat({color:glass,roughness:.05,metalness:.2,clearcoat:1}),dark=mat({color:trim,roughness:.7}),liner=mat({color:'#070708',roughness:.95,side:T.DoubleSide});
 for(const wx of[W.rear,W.front]){if(wx<lo[0]||wx>hi[0])continue;const y0=W.axle+.12,fl=(x,y,z)=>{const r=hypot(x-wx,y-y0),d=smax(abs(r-2.22)-.13,abs(z-3.86)-.24-.1*ss(2.4,2.1,r),.09);return smax(d,1.62-y,.05)};const m=mesh(nets(fl,[wx-2.5,1.5,3.4],[wx+2.5,y0+2.5,4.3],.045),dark);G.add(m);const m2=m.clone();m2.scale.z=-1;m2.material=dark.clone();m2.material.side=T.DoubleSide;G.add(m2);
  for(const s of[1,-1]){const c=new T.CylinderGeometry(2.06,2.06,2.3,60,1,true,0,PI);c.rotateX(PI/2);c.rotateZ(PI/2*0);const q=mesh(c,liner,[wx,y0,s*2.7],[0,0,PI/2]);G.add(q);G.add(mesh(new T.CircleGeometry(2.7,60,0,PI),liner,[wx,y0,s*2.26]))}}
 const seamM=mat({color:'#020203',roughness:.9,side:T.DoubleSide}),seam=(x,y0,y1)=>{for(const s of[1,-1]){const P=[],I=[];for(let i=0;i<=30;i++){const y=mixf(y0,y1,i/30),z=s*(side(y)+.004);P.push(x-.02,y,z,x+.02,y,z);if(i)I.push(i*2-2,i*2-1,i*2,i*2,i*2-1,i*2+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.setIndex(I);g.computeVertexNormals();G.add(mesh(g,seamM))}};seam(7.5,2.35,5.3);seam(11.1,2.35,5.3);seam(15.9,2.9,5.2);
 for(const s of[1,-1]){const slab=pts=>{const S=new T.Shape(pts.map(p=>new T.Vector2(...p)));const g=new T.ShapeGeometry(S);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,s*(cabZ(p.getY(i))-.075));g.computeVertexNormals();const m=gl.clone();m.side=T.DoubleSide;return mesh(g,m)};G.add(slab([[8.2,5.45],[11.1,5.45],[11.1,7.4],[8.6,7.4]]),slab([[11.1,5.45],[15.8,5.45],[13.4,7.4],[11.1,7.4]]));
  const H=new RoundedBoxGeo(.62,.13,.1);for(const x of[10.5,15.1])G.add(mesh(H,dark,[x,4.95,s*3.93]));
  G.add(mesh(new RoundedBoxGeo(.42,.75,.7,.12),dark,[15.3,5.95,s*4.3]));
  const lamp=mesh(new RoundedBoxGeo(.16,1.15,.62,.07),new T.MeshPhysicalMaterial({color:'#5a0a08',emissive:'#ff2a16',emissiveIntensity:light,emissiveMap:lampMap(),roughness:.2,clearcoat:1}),[.2,4.55,s*3.5]);G.add(lamp);
  G.add(mesh(new RoundedBoxGeo(8.2,.24,.5,.1),dark,[11.4,1.72,s*3.75]))}
 G.add(mesh(new RoundedBoxGeo(.7,.72,7.7,.16),mat({color:'#1b1c1e',metalness:.6,roughness:.4}),[-.02,2.35,0]));G.add(mesh(new T.BoxGeometry(20.6,1.1,4.6),mat({color:'#070708',roughness:.95}),[11,2.3,0]));
 const rw=mesh(new T.PlaneGeometry(5.4,1.7),gl,[8.0,6.5,0],[0,-PI/2,0]);rw.rotation.z=0;rw.rotation.order='ZYX';rw.position.x=8.02;G.add(rw);
 const word=mesh(new T.PlaneGeometry(3.6,.9),mat({transparent:true,alphaMap:canvas(1024,256,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);text(g,'NALAR',w/2,200,'900 200px "Avenir Next","Helvetica Neue",sans-serif','#fff','24px','center')},false),color:'#05070a',roughness:.5}),[.155,4.45,0],[0,-PI/2,0]);G.add(word);
 return G}
class RoundedBoxGeo extends T.BufferGeometry{constructor(a,b,c,r=.05){super();const g=new RB(a,b,c,4,r);this.copy(g)}}
let lampT;const lampMap=()=>lampT||(lampT=canvas(256,512,(g,w,h)=>{g.fillStyle='#2a0503';g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=34;g.strokeRect(46,60,w-92,h-120);g.fillStyle='#7a2018';g.fillRect(80,h*.42,w-160,h*.16)}));
