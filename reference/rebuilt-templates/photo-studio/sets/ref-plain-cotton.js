// Layout study "blanks": plain garments, the mill, the dye house, the sewing room. The garments are the same height maps as the flat cut-outs.
import { T, RoundedBoxGeometry, mat, mesh, lathe, prof, canvas, normalFrom, noise, boot, rr, R, text } from '../kit.js';
import { garment, vn, fbm } from '../models/ref-plain-cotton.js';
import { foldedTee } from '../models/clothes.js';
const PI=Math.PI,V=(...a)=>new T.Vector3(...a),put=(S,o,p,r=[0,0,0],s=1)=>{o.position.set(...p);o.rotation.set(...r);o.scale.setScalar(s);S.add(o);return o};
const rep=(t,x,y=x)=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y);return t};
const box=(w,h,d,m,r=.02)=>mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.1,h/2.1,d/2.1)),m);
const cyl=(r,h,m,r2=r,n=48)=>mesh(new T.CylinderGeometry(r2,r,h,n),m);
const pipe=(pts,r,m,n=160)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),n,r,14),m);
const steel=(c='#3a3d42',r=.45)=>mat({color:c,metalness:.85,roughness:r});
const jersey=()=>rep(normalFrom(512,512,(g,w,h)=>{noise(g,w,h,[[7000,1,3,.5]]);for(let i=0;i<64;i++){g.fillStyle=`rgba(${i%2?255:0},${i%2?255:0},${i%2?255:0},.16)`;g.fillRect(i*8,0,4,h)}},1.1),2.2);
// one garment as cloth. at(x,y) -> [place, normal]
function wear(kind,{color,n=380,size=2.4,at,seed=1,heather=0,relief=1,inkC='#262223'}){const g=garment(kind,n,seed),pos=[],uv=[],col=[],idx=[],C=new T.Color(color),L=new T.Color('#e4e2dc'),M=new T.Color('#9a9a9c'),map=new Int32Array(g.n*g.m).fill(-1);let k=0;
 for(let j=0;j<g.m;j++)for(let i=0;i<g.n;i++){const q=j*g.n+i;if(g.a[q]<.35)continue;const x=(i/n-.5)*size,y=(g.asp/2-j/n)*size,[p,nn]=at(x,y);p.addScaledVector(nn,g.h[q]*size*relief+.004);map[q]=k++;pos.push(p.x,p.y,p.z);uv.push(i/g.n,1-j/g.m);const c=g.id[q]===4?L:g.id[q]===6?M:C,t=(g.id[q]===3?.8:1)*(1+heather*(.6*vn(i*.35,j*.9)+.4*vn(i*.8,j*1.7))*.5);col[q]=[c.r*t,c.g*t,c.b*t]}
 const tex=new Uint8Array(g.n*g.m*4),enc=v=>255*Math.pow(Math.min(1,Math.max(0,v)),1/2.2);for(let j=0;j<g.m;j++)for(let i=0;i<g.n;i++){const c=col[j*g.n+i]||[C.r,C.g,C.b],o=((g.m-1-j)*g.n+i)*4;for(let k=0;k<3;k++)tex[o+k]=enc(c[k]);tex[o+3]=255}const cv=canvas(g.n,g.m,c=>{const im=c.createImageData(g.n,g.m);for(let j=0;j<g.m;j++)for(let i=0;i<g.n*4;i++)im.data[j*g.n*4+i]=tex[(g.m-1-j)*g.n*4+i];c.putImageData(im,0,0)});
 for(let j=0;j<g.m-1;j++)for(let i=0;i<g.n-1;i++){const a=map[j*g.n+i],b=map[j*g.n+i+1],c=map[(j+1)*g.n+i],d=map[(j+1)*g.n+i+1];if(a>=0&&b>=0&&c>=0)idx.push(a,c,b);if(b>=0&&c>=0&&d>=0)idx.push(b,c,d)}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.setIndex(idx);G.computeVertexNormals();
 return mesh(G,mat({color:'#fff',map:cv,roughness:.93,sheen:.35,sheenRoughness:.6,sheenColor:new T.Color(color).lerp(new T.Color('#fff'),.4),side:T.DoubleSide,normalMap:rep(jersey(),5)}))}
// lay cloth over things: rays from a tilted plane, smoothed
function over(objs,{o,X,Y,N=84,w=3,h=3,blur=5}){objs.forEach(m=>m.updateMatrixWorld(true));const D=V().crossVectors(X,Y).negate().normalize(),rc=new T.Raycaster(),z=new Float32Array(N*N);
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){rc.set(o.clone().addScaledVector(X,(i/(N-1)-.5)*w).addScaledVector(Y,(j/(N-1)-.5)*h),D);const t=rc.intersectObjects(objs,true)[0];z[j*N+i]=t?t.distance:NaN}
 let mx=0;for(const v of z)if(v>mx)mx=v;for(let i=0;i<z.length;i++)if(isNaN(z[i]))z[i]=mx;
 // cloth cannot go into narrow gaps: open the gaps, then smooth
 for(let k=0;k<blur;k++){const c=z.slice();for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const q=j*N+i,a=(c[q-1]+c[q+1]+c[q-N]+c[q+N])/4;z[q]=Math.min(c[q],a)*.65+a*.35}}
 const zz=(x,y)=>{const u=Math.min(N-1.001,Math.max(0,(x/w+.5)*(N-1))),v=Math.min(N-1.001,Math.max(0,(y/h+.5)*(N-1))),i=u|0,j=v|0,f=u-i,g=v-j,q=j*N+i;return(z[q]*(1-f)+z[q+1]*f)*(1-g)+(z[q+N]*(1-f)+z[q+N+1]*f)*g};
 const P=(x,y)=>o.clone().addScaledVector(X,x).addScaledVector(Y,y).addScaledVector(D,zz(x,y)-.012);
 return(x,y)=>{const e=.03,p=P(x,y),n=P(x+e,y).sub(P(x-e,y)).cross(P(x,y+e).sub(P(x,y-e))).normalize();return[p,n]}}
// padded cushion with creases that run in from the seams
function puffy(w,h,d,m,{k=.42,sd=1,wr=.05,n=90}={}){const g=new T.BoxGeometry(2,2,2,n,n,n),p=g.attributes.position,q=V();for(let i=0;i<p.count;i++){q.fromBufferAttribute(p,i);const{x,y,z}=q,ax=Math.abs(x),ay=Math.abs(y),az=Math.abs(z);
  const f=(a,b,c)=>a*Math.sqrt(Math.max(.05,1-k*b*b*.55-k*c*c*.55+k*k*b*b*c*c*.3));let X=f(x,y,z)*w/2,Y=f(y,x,z)*h/2,Z=f(z,x,y)*d/2;
  const e=[ax,ay,az].sort((a,b)=>b-a)[1],s=Math.pow(e,3),c=(1-Math.abs(vn((X+sd)*5.2+vn(Y*2,Z*2)*.6,(Z*1.2+Y*1.2)*1.3+sd)))**3,c2=(1-Math.abs(vn((Z+Y)*4.6+sd,X*1.1+sd*3)))**3,t=wr*(s*(c*.8+c2*.6)-.35*s)+.018*fbm(X*2.2+sd,Y*2.2+Z*2),l=Math.hypot(X/w,Y/h,Z/d)||1;p.setXYZ(i,X+X/w/l*t*1.6,Y+Y/h/l*t*1.6,Z+Z/d/l*t*1.6)}
 g.computeVertexNormals();
 return mesh(g,m)}
const woodM=(c='#c9812f',d='#8a4f16',s=1)=>mat({color:'#fff',roughness:.5,map:rep(canvas(1024,512,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<340;i++){g.globalAlpha=R()*.22;g.strokeStyle=R()<.65?d:'#f2bd77';g.lineWidth=rr(.6,3);const y=R()*h;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+rr(-9,9),w*.7,y+rr(-9,9),w,y+rr(-5,5));g.stroke()}}),s)});
/* ---- things from the mill ---- */
const yarnN=()=>rep(normalFrom(1024,1024,(g,w,h)=>{g.fillStyle='#777';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){const s=i%2?1:-1,y=R()*h*1.4-h*.2,v=120+R()*110;g.strokeStyle=`rgba(${v},${v},${v},.85)`;g.lineWidth=rr(2.5,4.5);g.beginPath();g.moveTo(0,y);g.lineTo(w,y+s*w*.16);g.stroke()}},2.4),4,1.5);
let yN;const yarnMat=(c='#e6e0d3')=>mat({color:c,roughness:.95,normalMap:yN||(yN=yarnN()),sheen:.3,sheenColor:new T.Color('#fff')});
function cone(c,{r=.62,r2=.46,h=1.35,m}={}){const G=new T.Group(),y=m||yarnMat(c);G.add(mesh(lathe(prof([[.17,.05],[r*.9,0,.05],[r,.12,.1],[r2,h-.08,.09],[r2*.8,h,.05],[.15,h-.05]]),120),y));
 // wound rings on the ends
 for(let i=0;i<9;i++){const t=.2+i*.032;G.add(mesh(new T.TorusGeometry(t,.012,8,80),y,[0,h-.028,0],[PI/2,0,0]))}
 const tb=mat({color:'#6b513c',roughness:.8,side:T.DoubleSide});G.add(mesh(lathe([[.13,-.16],[.105,h+.16],[.085,h+.16],[.11,-.16]],60),tb));return G}
const dark={leaves:false,backdrop:false};
/* ---- dye house ---- */
const glassM=()=>mat({color:'#fff',roughness:.02,transmission:1,ior:1.47,attenuationColor:new T.Color('#e4f0ec'),attenuationDistance:3,thickness:1});
const liq=(c,d=1.0)=>mat({color:'#fff',roughness:.04,transmission:1,ior:1.33,attenuationColor:new T.Color(c),attenuationDistance:d,thickness:1});
function flask(c,{r=.5,h=1.35,f=.42,neck=.15}={}){const G=new T.Group(),t=.022,o=[[0,0],[r-.05,0,.03],[r,.07,.08],[neck,h*.72,.12],[neck,h-.03,.02],[neck+.045,h]],i=[[neck+.03,h+.004],[neck-t,h-.05,.02],[neck-t,h*.72,.12],[r-t*1.6,.09,.07],[r-.09,t*1.3,.03],[0,t*1.3]];G.add(mesh(lathe(prof([...o,...i]),110),glassM()));
 if(c){const y1=h*f,rr1=r+(neck-r)*(y1-.07)/(h*.72-.07)-t*1.9;G.add(mesh(lathe(prof([[0,t*1.6],[r-.1,t*1.6,.03],[r-t*2.1,.1,.06],[rr1,y1,.01],[0,y1]]),90),liq(c)))}return G}
function beaker(c,{r=.36,h=.95,f=.5}={}){const G=new T.Group(),t=.02;G.add(mesh(lathe(prof([[0,0],[r,0,.05],[r,h-.02,.01],[r+.03,h],[r+.01,h+.01],[r-t,h-.03,.01],[r-t,t,.04],[0,t]]),90),glassM()));if(c)G.add(mesh(lathe(prof([[0,t*1.3],[r-t*1.4,t*1.3,.04],[r-t*1.4,h*f,.01],[0,h*f]]),80),liq(c)));return G}
/* ---- sewing machine ---- */
function sewing(){const G=new T.Group(),w=mat({color:'#dcdad2',roughness:.35}),s=steel('#b9bcc0',.25),k=mat({color:'#23262b',roughness:.5});
 const add=(m,p,r=[0,0,0])=>{m.position.set(...p);m.rotation.set(...r);G.add(m);return m};
 add(box(4.3,.34,1.5,w,.08),[0,.17,0]);add(box(1.5,.02,1.0,s,.005),[-1.35,.35,0]);
 add(box(.95,2.0,1.1,w,.2),[1.55,1.3,0]);add(box(3.3,.82,.92,w,.2),[.1,2.02,0]);add(box(.72,1.12,.86,w,.17),[-1.5,1.86,0]);
 add(box(.56,.7,.03,k,.01),[-1.5,1.95,.44]);add(cyl(.05,.9,s),[-1.5,1.05,0]);add(cyl(.018,.6,s),[-1.5,.66,0]);add(box(.24,.05,.46,s,.02),[-1.5,.41,.05]);add(box(.06,.5,.06,s,.01),[-1.44,.66,-.05]);
 add(cyl(.55,.18,k),[2.18,1.95,0],[0,0,PI/2]);add(cyl(.44,.2,s),[2.2,1.95,0],[0,0,PI/2]);add(cyl(.12,.3,k),[2.24,1.95,0],[0,0,PI/2]);
 for(const[x,y,r]of[[-.95,2.05,.13],[-.55,2.18,.09]]){add(cyl(r,.12,s),[x,y,.5],[PI/2,0,0]);add(cyl(r*.45,.22,k),[x,y,.54],[PI/2,0,0])}
 for(let i=0;i<3;i++)add(cyl(.03,.16,s),[-.4+i*.5,2.5,.1]);add(box(.95,.42,.02,k,.006),[.72,2.05,.462]);
 const name=mesh(new T.PlaneGeometry(.78,.24),mat({roughness:.6,map:canvas(780,240,(g,w,h)=>{g.fillStyle='#23262b';g.fillRect(0,0,w,h);text(g,'NALAR',w/2,h*.7,'700 170px "Helvetica Neue"','#e8e6df','6px','center')})}),[.72,2.05,.476]);G.add(name);
 add(pipe([[.9,2.45,-.1],[.8,3.5,-.4],[-.2,3.2,-.2],[-.4,2.6,.1],[-.95,2.12,.58],[-1.5,2.6,.48],[-1.5,1.2,.2],[-1.5,.75,.02]],.006,mat({color:'#f2efe6'})),[0,0,0]);return G}
const fold=(S,c,W,D,f,m)=>{const nx=220,ny=220,pos=[],uv=[],idx=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=(i/nx-.5)*W,z=(j/ny-.5)*D;pos.push(x,f(x,z),z);uv.push(x,z);if(i<nx&&j<ny){const a=j*(nx+1)+i;idx.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();const x=mesh(g,m||mat({color:c,roughness:.95,side:T.DoubleSide,normalMap:jersey(),sheen:.3}));S.add(x);return x};
const tube=(S,x,y,z,len,ry,k=26)=>{const g=mesh(new T.CylinderGeometry(.045,.045,len,16),mat({color:'#000',emissive:new T.Color('#eaf3ff'),emissiveIntensity:k}),[x,y,z],[0,ry,PI/2],);g.rotation.order='YXZ';S.add(g);const h=box(len*1.02,.06,.26,mat({color:'#c8ccd0',roughness:.5}));h.position.set(x,y+.1,z);h.rotation.y=ry;S.add(h)};
const carton=(w,h,d,c='#b08a5c')=>{const G=new T.Group();G.add(box(w,h,d,mat({color:c,roughness:.9}),.015));G.add(mesh(new T.PlaneGeometry(.16,h*.98),mat({color:'#cdb083',roughness:.5}),[0,0,d/2+.003]));return G};
const SC={
'ref-plain-cotton-sofa-wide':{wall:'#efe9e6',...dark,cam:[-.55,2.8,10.4],look:[-.55,1.72,0],focus:[0,1.7,.5],fStop:9,fov:25.5,sun:[-1.0,1.05,1.6],sunPower:430,fill:.84,exposure:.84,seed:4,build(S){
 const o=mat({color:'#c23c08',roughness:.62,sheen:.25,sheenColor:new T.Color('#ffb27a'),normalMap:rep(normalFrom(512,512,(g,w,h)=>noise(g,w,h,[[9000,1,2,.4]]),.6),3)});
 S.add(mesh(new T.PlaneGeometry(30,16),mat({color:'#f3efec',roughness:.95}),[0,6,-1.9]));S.add(mesh(new T.PlaneGeometry(30,16),mat({color:'#b98a58',roughness:.7}),[0,-.9,3],[-PI/2,0,0]));
 const P=[];const c=(w,h,d,p,r,k)=>{const m=puffy(w,h,d,o,k);m.position.set(...p);m.rotation.set(...r);S.add(m);P.push(m)};
 c(2.75,1.05,2.7,[-1.35,.35,.35],[0,.02,0],{sd:2});c(2.75,1.05,2.7,[1.42,.35,.35],[0,-.02,0],{sd:5});c(2.75,1.05,2.7,[4.15,.35,.35],[0,-.02,0],{sd:15});
 c(2.95,1.95,.95,[-1.45,1.55,-.98],[-.2,.02,0],{sd:3});c(2.95,1.95,.95,[1.38,1.52,-.98],[-.2,-.01,.01],{sd:7});c(2.95,1.95,.95,[4.2,1.5,-.98],[-.2,-.03,0],{sd:9});
 c(1.35,1.75,2.9,[-3.35,.85,.55],[0,.12,.02],{sd:12,wr:.06});
 const X=V(1,.05,0).normalize(),Y=V(-.05,1,-.62).normalize(),X2=V(1,-.07,0).normalize(),Y2=V(.07,1,-.62).normalize();
 S.add(wear('crew',{color:'#0d3a20',size:3.35,n:460,at:over(P,{o:V(-1.1,4.25,4.6),X,Y,w:3.5,h:3.5})}));
 S.add(wear('hoodie',{color:'#c9c3ba',heather:.6,size:3.25,n:460,at:over(P,{o:V(1.85,4.35,4.6),X:X2,Y:Y2,w:3.4,h:3.4})}));
 // folded pile on the arm
 ['#e9e4da','#1a2036','#b0a99c'].forEach((k,i)=>put(S,foldedTee({color:k,label:{bg:'#e4e2dc',fg:'#262223',name:'NALAR',font:'"Menlo"'},seed:3+i}),[-3.38,1.72+i*.2,.62],[0,.2+i*.07,0],.62));
 // wooden window on the left
 const w=mat({color:'#c98a35',roughness:.5}),W=new T.Group(),b=(x,y,a,h)=>{const m=box(a,h,.26,w,.03);m.position.set(x,y,0);W.add(m)};b(-1.7,3.6,.34,6);b(.1,3.6,.34,6);b(1.75,3.6,.4,6);b(0,1.25,3.8,.3);W.add(mesh(new T.PlaneGeometry(3.6,6),mat({color:'#000',emissive:new T.Color('#eef4ff'),emissiveIntensity:1.5}),[0,3.8,-.1]));W.add(mesh(new RoundedBoxGeometry(4.1,.16,.9,3,.03),mat({color:'#f6f3ee',roughness:.5}),[0,1.0,.3]));put(S,W,[-4.75,.1,-.6],[0,1.0,0])}},
'ref-plain-cotton-1':{wall:'#0e0f13',...dark,cam:[.5,2.3,8.2],look:[.1,1.75,0],focus:[.6,1.9,1.9],fStop:1.6,fov:25,sun:[-1.4,1.1,1.0],sunPower:260,fill:.26,exposure:1.0,seed:3,build(S){
 const st=steel('#4b4f57',.5),y=yarnMat('#d9d2c4');S.add(mesh(new T.PlaneGeometry(30,20),mat({color:'#14161b',roughness:.9}),[0,3,-6]));
 const C=(x,yy,z,rx,rz,s)=>put(S,cone(0,{m:y}),[x,yy,z],[rx,0,rz],s);
 C(.35,1.35,.2,1.12,-.22,1.6);C(-1.55,.35,.55,1.5,1.05,1.15);C(-1.7,2.1,-1.6,1.2,-.2,1.15);C(1.3,3.9,-1.8,1.25,-.2,1.1);C(-1.9,4.0,-3.2,1.2,-.2,1.1);C(2.6,.1,-1.6,1.25,-.2,1.1);C(.1,.2,-2.2,1.2,-.2,1.05);C(3.0,2.4,-3,1.2,-.2,1.1);
 for(const x of[-2.5,-.62,1.9,3.4]){S.add(cyl(.07,14,st)).children.at(-1).position.set(x,3,-.9)}for(const[yy,z]of[[.05,-.7],[1.15,-.9],[2.75,-.8],[3.35,-1.1],[4.6,-1]]){const c=cyl(.06,12,st);c.rotation.z=PI/2;c.position.set(0,yy,z);S.add(c)}
 for(let i=0;i<5;i++){S.add(pipe([[-2.5+i*1.3,5.5,-.6],[-2.3+i*1.3,3.6,.2],[-1.9+i*1.2,2.6,-.4]],.03,steel('#8d929a',.3)))}S.add(pipe([[-.1,5.4,.3],[0,4.2,.7],[.5,3.9,1.4],[1.0,3.3,2.0],[.85,2.75,2.3]],.055,steel('#25272c',.4)));
 for(let i=0;i<4;i++)S.add(pipe([[1.0+i*.1,2.5,2.1],[.2-i*.5,3.6,1.2],[-1.2-i*.4,5.4,.4]],.006,mat({color:'#e6e0d3'})));
 const l=new T.RectAreaLight('#dfe9ff',8,3,5);l.position.set(-5,5,4);l.lookAt(0,1.5,0);S.add(l)}},
'ref-plain-cotton-2':{wall:'#1a1c20',...dark,cam:[.1,2.7,9.4],look:[.1,1.42,0],focus:[0,1.6,.6],fStop:2.4,fov:23.5,sun:[1.5,1.2,.7],sunPower:320,fill:.5,exposure:.95,seed:8,build(S){
 S.add(mesh(new T.PlaneGeometry(30,14),mat({color:'#3a3d42',roughness:.8}),[0,4,-3.4]));for(const[x,y,w,h,c]of[[-1.5,3.4,1.1,1.5,'#d6d3c8'],[-.1,3.7,1.2,.9,'#c3cbd0'],[1.7,3.3,1.3,1.8,'#dcd8cc'],[2.9,2.2,.9,1.2,'#8d99a3'],[-3,2.4,1.2,1.9,'#5b646d']])S.add(mesh(new T.PlaneGeometry(w,h),mat({color:c,roughness:.8}),[x,y,-3.35]));
 S.add(put(new T.Group,box(14,.2,7,mat({color:'#2b2c30',roughness:.28}),.03),[0,-.1,0]));
 [['#e8b417',-1.35,1.0,1.1,.36],['#c21a12',-.35,1.25,1.0,.5],['#3a5cd0',.72,.95,1.08,.4],['#c65a10',1.6,.35,.95,.42],['#1f8a66',-.95,-.35,1.0,.45],['#c02a6a',.25,-.45,1.05,.4],['#e8b417',1.35,-.7,1.0,.38],['#2b4aa0',-2.1,-.2,1.05,.42],['#7a1620',2.35,-.3,1.05,.44]].forEach(([c,x,z,s,f])=>put(S,flask(c,{f}),[x,0,z],[0,0,0],s));
 put(S,beaker('#7d1a10',{f:.6}),[-2.0,0,1.15],[0,0,0],.9);put(S,beaker('#d2a016',{f:.45}),[2.35,0,1.1],[0,0,0],.95);
 // stand with a clamp that holds the tilted flask
 const s=steel('#aeb2b8',.25);S.add(box(1.3,.09,.85,steel('#33363c',.5),.03)).children.at(-1).position.set(1.9,.05,-1.1);const p=cyl(.045,4.6,s);p.position.set(1.9,2.3,-1.1);S.add(p);S.add(pipe([[1.9,3.05,-1.1],[1.4,3.02,-.6],[.72,2.92,.15]],.05,s));S.add(mesh(new T.TorusGeometry(.19,.035,14,60),s,[.52,2.86,.35],[1.25,.45,0]));
 put(S,flask('#d9c40a',{r:.52,h:1.5,f:.40}),[.12,1.72,.35],[0,0,-.30],1.05);
 // rack of thin tubes
 for(let i=0;i<8;i++){const c=['#b3161a','#e6b01b','#1f3f8f','#e27a16','#0f5a45','#7b1d4f','#d9c40a','#23262b'][i],g=mesh(lathe(prof([[0,0],[.055,0,.05],[.055,2.0],[.043,2.0],[.043,.03,.03],[0,.03]]),40),glassM());g.position.set(-2.5+i*.23,.6,-1.5);g.rotation.z=rr(-.05,.05);S.add(g);const q=cyl(.04,.5+.5*R(),liq(c,.3),.04,24);q.position.set(-2.5+i*.23,1.0,-1.5);S.add(q)}
 for(const y of[.7,1.6]){const b=box(2.0,.06,.3,mat({color:'#c9a06a',roughness:.6}),.01);b.position.set(-1.7,y,-1.5);S.add(b)}const l=new T.RectAreaLight('#fff4e2',7,4,2.5);l.position.set(-3,6,3);l.lookAt(0,1,0);S.add(l)}},
'ref-plain-cotton-3':{wall:'#22262b',...dark,cam:[-2.3,4.4,8.4],look:[-.55,1.42,.1],focus:[-1.3,1,.7],fStop:3,fov:23,sun:[-1.2,1.5,.9],sunPower:330,fill:.6,exposure:.88,seed:5,build(S){
 S.add(put(new T.Group,box(12,.2,5.6,mat({color:'#cfd0cc',roughness:.45}),.03),[0,-.1,.6]));S.add(mesh(new T.PlaneGeometry(40,20),mat({color:'#2b2f36',roughness:.9}),[0,2,-7]));
 put(S,sewing(),[.1,0,0]);const g='#8f969e';
 fold(S,g,4.4,3.5,(x,z)=>{const n=Math.exp(-((x+.1)**2+(z+1.2)**2)*.8);const e=.42+.05*fbm(x*2,z*2)+.16*Math.pow(1-Math.abs(vn(x*1.5+z*.8,z*.7+3)),3)*(.4+Math.min(1,Math.max(0,z*.6+.4)))+.3*Math.max(0,vn(x*.9+5,z*.9))*Math.min(1,Math.max(0,z+.3));return(e-.02*n)*Math.min(1,.75+(2.2-Math.abs(x))*2)*1-(Math.abs(x)>2.05||z>1.65?.12:0)}).position.set(-2.0,0,1.35);
 S.children.at(-1).rotation.y=.12;
 // fleece roll of a second piece, thread cones behind
 [['#f0ece2',-2.9,-1.7],['#8f969e',-2.0,-2.0],['#1b2a52',-1.05,-2.1],['#f0ece2',2.9,-1.9],['#d9b83c',-3.7,-2.3]].forEach(([c,x,z])=>put(S,cone(c,{r:.36,r2:.24,h:1.15}),[x,0,z]));
 const r=mat({color:'#23262b',roughness:.4});S.add(pipe([[1.2,0,-1.6],[1.2,3.6,-1.6],[.9,4.2,-1.4],[.1,4.2,-.9]],.035,steel('#9a9ea4',.3)));
 put(S,carton(1.6,1.1,1.1),[3.4,.55,-3.2],[0,-.2,0]);for(let i=0;i<4;i++)put(S,foldedTee({color:['#2a4a8a','#c9b23a','#8f969e','#e9e4da'][i],seed:4+i}),[-4.0+i*.02,i*.25,-3.6],[0,.1*i,0],.75);
 const l=new T.RectAreaLight('#eef4ff',9,5,1.2);l.position.set(-1,7,1.5);l.lookAt(-1,0,0);S.add(l)}},
'ref-plain-cotton-cut-wide':{wall:'#14161a',...dark,cam:[-.6,3.5,10],look:[.05,2.0,0],focus:[1.3,1.9,1.2],fStop:2.6,fov:27,sun:[-.5,1.8,1.0],sunPower:120,fill:.3,exposure:1.0,seed:6,build(S){
 S.add(mesh(new T.PlaneGeometry(50,24),mat({color:'#1b1f25',roughness:.9}),[0,4,-13]));S.add(put(new T.Group,box(15,.22,3.4,mat({color:'#d6cec2',roughness:.55}),.03),[1.5,.69,1.6]));S.add(put(new T.Group,box(15,1.2,.1,mat({color:'#3c5866',roughness:.8}),.02),[1.5,0,3.2]));
 for(const[x,y,z,l,r]of[[1.4,4.9,-1,7.5,1.02],[4.6,4.4,-5,6,.05],[-3.4,4.3,-6,6,0],[-1,3.7,-9,8,0],[5,3.5,-9,7,0],[-4.6,4.9,-3,4,1.1],[3.2,3.1,-11,9,0]])tube(S,x,y,z,l,r);
 for(const x of[-7,-3.5,0,3.5,7])S.add(put(new T.Group,box(.16,12,.2,steel('#23272d',.6),.01),[x,4,-8]));for(const y of[5.6,6.3])S.add(put(new T.Group,box(24,.16,.2,steel('#2b3037',.6),.01),[0,y,-5]));
 // cutting machine
 const G=new T.Group,s=steel('#b4b8bd',.28),k=mat({color:'#2a2d33',roughness:.45});const a=(m,p,r=[0,0,0])=>{m.position.set(...p);m.rotation.set(...r);G.add(m)};a(box(.8,.07,1.15,s,.03),[0,.05,0]);for(const x of[-.2,.2])a(box(.05,.09,1.0,k,.01),[x,0,0]);a(box(.13,1.35,.2,s,.03),[0,.75,-.22]);a(box(.03,1.25,.12,steel('#e6e8ea',.12),.008),[0,.7,0]);a(cyl(.42,.62,s),[0,1.75,-.05],[PI/2,0,0]);a(cyl(.32,.72,k),[0,1.75,-.05],[PI/2,0,0]);for(let i=0;i<14;i++){const t=i/14*PI*2;a(box(.05,.05,.5,s,.01),[Math.cos(t)*.42,1.75+Math.sin(t)*.42,-.05],[0,0,t])}a(cyl(.1,.5,k),[0,2.28,-.05]);a(pipe([[-.1,1.45,.2],[-.45,1.3,.45],[-.62,1.0,.5],[-.45,.8,.4],[-.1,.85,.15]],.055,k),[0,0,0]);a(box(.26,.12,.26,mat({color:'#c9382a',roughness:.5}),.03),[0,1.38,.05]);
 put(S,G,[1.55,.86,1.35],[0,-.55,0],.95);S.add(pipe([[1.55,3.0,1.3],[1.95,2.9,1.4],[2.45,2.2,1.5],[2.6,1.9,1.4],[2.62,3.2,1.0],[2.55,9,.6]],.035,mat({color:'#e2c21a',roughness:.45})));S.add(put(new T.Group,box(.17,.42,.17,mat({color:'#e2c21a',roughness:.5}),.04),[2.61,2.55,1.22]));
 // cloth on the table: white paper lifted, dark layers under
 const f=mat({color:'#eeeae2',roughness:.85,side:T.DoubleSide});for(let i=0;i<6;i++)S.add(put(new T.Group,box(5.6-i*.02,.028,2.0,mat({color:i%2?'#17191f':'#20232b',roughness:.95}),.01),[.6+.01*i,.82+i*.03,1.25]));
 fold(S,0,3.4,1.9,(x,z)=>.015+.42*Math.pow(Math.max(0,(x+.2)/2),2)*(1+.3*Math.sin(z*2+x))+.02*vn(x*2,z*2),f).position.set(3.4,1.0,1.35);fold(S,0,2.6,1.7,(x,z)=>.012+.35*Math.pow(Math.max(0,(-x+.1)/1.3),2)+.02*vn(x*2,z*2),mat({color:'#d8d2c6',roughness:.9,side:T.DoubleSide})).position.set(-1.2,1.0,1.3);
 S.add(put(new T.Group,box(18,.1,6,mat({color:'#6d7178',roughness:.7}),.02),[4,.74,-4.4]));
 for(const[x,y,z,w,h,d,r]of[[4.6,1.4,-2.4,1.5,1.1,1.2,.1],[4.7,2.45,-2.4,1.3,.95,1.2,-.08],[6.0,1.4,-2.9,1.4,1.2,1.2,0],[6.0,2.6,-2.9,1.4,1.1,1.2,.1],[3.0,1.3,-3.6,1.4,.9,1.2,-.1],[4.8,3.4,-2.5,1.2,.8,1.1,.1],[1.5,1.2,-5,1.6,1,1.3,.1],[-.2,1.2,-6,1.6,1.2,1.3,-.1]])put(S,carton(w,h,d,['#b08a5c','#a57e50','#bb9668'][(x*7|0)%3]),[x,y,z],[0,r,0]);
 const bar=cyl(.035,6.5,steel('#a4a8ad',.3));bar.rotation.z=PI/2;bar.position.set(-3.2,3.72,-.5);S.add(bar);
 [['tee','#d8b13c'],['crew','#12402a'],['tee','#eeeae2'],['hoodie','#23262b'],['tee','#c9c3ba'],['crew','#1d2a52'],['tee','#e6e0d3'],['crew','#8f969e']].forEach(([kd,c],i)=>{const a=1.0,ca=Math.cos(a),sa=Math.sin(a),x0=-4.75+i*.5,z0=-.5;S.add(wear(kd,{color:c,size:2.4,n:420,seed:i+1,relief:1.3,at:(x,y)=>{const b=.13*Math.sin(x*7+i)*(1-Math.min(1,(y+1.2)/2.2));return[V(x0+x*ca+b*sa,2.62+y+ (kd==='tee'?.05:0),z0+x*sa*.95-b*ca),V(-sa,0,ca).multiplyScalar(-1).negate()]}}))});
 const l=new T.RectAreaLight('#e9f2ff',10,7,.8);l.position.set(1.4,5.2,3.5);l.lookAt(1,0,1);S.add(l)}},
'ref-plain-cotton-mill-wide':{wall:'#17130f',...dark,cam:[-.9,3.3,12.4],look:[-.1,2.45,0],focus:[0,2.6,1],fStop:4,fov:33,sun:[-1.1,1.3,1.1],sunPower:300,fill:.42,exposure:1.0,seed:7,build(S){
 const st=steel('#5a5f66',.5),br=mat({color:'#b97a22',metalness:.7,roughness:.35}),gr=mat({color:'#5d6b62',roughness:.6});S.add(mesh(new T.PlaneGeometry(50,24),mat({color:'#4a3d30',roughness:.95}),[0,4,-8]));S.add(mesh(new T.PlaneGeometry(50,40),mat({color:'#6a5a48',roughness:.55}),[0,-.6,0],[-PI/2,0,0]));
 const b=(w,h,d,m,p,r=[0,0,0])=>{const x=box(w,h,d,m,.03);x.position.set(...p);x.rotation.set(...r);S.add(x)},ro=(y,z,l,r,m,x=0)=>{const c=cyl(r,l,m);c.rotation.z=PI/2;c.position.set(x,y,z);S.add(c)};
 for(const x of[-3.6,3.2]){b(.3,6.2,.35,gr,[x,2.4,0]);b(.3,6.2,.35,gr,[x,2.4,-1.8]);b(.3,.3,2.1,gr,[x,5.2,-.9]);b(.3,.25,2.1,gr,[x,1.2,-.9])}for(const y of[5.3,1.1])b(7,.22,.24,gr,[-.2,y,-1.8]);
 ro(4.65,.25,7.2,.2,br);ro(3.7,.4,7.2,.13,st);ro(3.35,.1,7.2,.13,br);ro(2.5,.35,7.2,.16,st);ro(1.4,.2,7.2,.26,mat({color:'#2b2622',roughness:.7}));
 for(const[y,z]of[[4.65,.25],[3.35,.1],[2.5,.35]])for(const x of[-3.95,3.55]){const c=cyl(.28,.12,br);c.rotation.z=PI/2;c.position.set(x,y,z);S.add(c)}
 // cloth through the rollers
 const path=new T.CatmullRomCurve3([[7,-2.2],[5.6,-.6],[4.86,.28],[4.3,.5],[3.72,.53],[3.3,.27],[2.9,.35],[2.5,.53],[1.9,.5],[1.4,.48],[.6,.55],[0,.8],[-.25,1.3],[-.35,1.9]].map(([y,z])=>V(0,y,z)));const nx=160,ny=320,pos=[],uv=[],idx=[];for(let j=0;j<=ny;j++){const p=path.getPoint(j/ny);for(let i=0;i<=nx;i++){const x=(i/nx-.5)*3.6-.4,w=.03*Math.sin(x*5+j*.02)*Math.min(1,Math.max(0,(j/ny-.62)*4))+.012*vn(x*3,j*.06);pos.push(x,p.y+w,p.z+w);uv.push(x,j/ny*9);if(i<nx&&j<ny){const a=j*(nx+1)+i;idx.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();S.add(mesh(g,mat({color:'#5c6f92',roughness:.92,side:T.DoubleSide,normalMap:jersey(),sheen:.3})));
 // hand wheel
 const W=new T.Group,wm=mat({color:'#d9891a',roughness:.4});W.add(mesh(new T.TorusGeometry(.62,.06,16,90),wm));for(let i=0;i<5;i++){const q=box(.09,1.2,.06,wm,.02);q.position.set(Math.cos(i/5*PI*2)*.31,Math.sin(i/5*PI*2)*.31,0);q.scale.y=.52;q.rotation.z=i/5*PI*2+PI/2;W.add(q)}W.add(mesh(new T.CylinderGeometry(.13,.13,.2,40),wm,[0,0,0],[PI/2,0,0]));put(S,W,[-3.6,3.9,.6],[0,.35,0]);
 // creel of cones right, cloth cart left, cabinet
 for(let r=0;r<5;r++){ro(.15+r*1.12,-1.2,4.4,.04,st,6.2);for(let i=0;i<5;i++)put(S,cone(['#ddd5c6','#ddd5c6','#5c6f92','#ddd5c6'][(r+i*2)%4],{r:.4,r2:.29,h:.95}),[4.4+i*.95,.15+r*1.12,-1.2],[1.1,-.25,0])}for(const x of[4.0,8.3])b(.12,7,.12,st,[x,2.6,-1.3]);
 const cv=mat({color:'#b8a07c',roughness:.95});b(2.9,1.35,.08,cv,[-5.2,.45,2.2]);b(2.9,1.35,.08,cv,[-5.2,.45,.6]);b(.08,1.35,1.6,cv,[-3.75,.45,1.4]);b(.08,1.35,1.6,cv,[-6.65,.45,1.4]);b(3.05,.12,.16,woodM('#9a6a35'),[-5.2,1.15,2.24]);b(.16,.12,1.8,woodM('#9a6a35'),[-3.72,1.15,1.4]);
 fold(S,'#c9c3ba',2.8,1.5,(x,z)=>.5+.35*fbm(x*1.4,z*1.4)+.22*Math.pow(1-Math.abs(vn(x*2,z*2)),3)+.3*(1-x*x/2)).position.set(-5.2,.75,1.4);
 for(const[x,y,l]of[[-1,6.3,5],[5.5,6.4,4]])tube(S,x,y,-2.2,l,0,22);const l=new T.RectAreaLight('#ffe9cc',7,6,1);l.position.set(0,7.5,4);l.lookAt(0,1.5,0);S.add(l)}},
};
boot(SC);
