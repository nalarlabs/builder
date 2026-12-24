// More home products, for the templates calm-home-living, primary-room and garden-corner. Each is a T.Group standing on y=0, centred, unless noted.
// brand option as in home.js: {main, sub, top, font, weight, k, m, y}.
import { T, RoundedBoxGeometry, mat, mesh, lathe, prof, canvas, normalFrom, noise, text, stoneN, R, rr } from '../kit.js';
import { V, grid, thrown, mark, shade, hex2, speck, cloud, glazeN, gauss, sm, lockup } from './home.js';
const TAU=Math.PI*2;
export const WARNA={main:'Nalar',sub:'WARNA',font:'"Futura","Avenir Next",sans-serif',weight:700,k:.27,m:.55,y:.52};
export const KEBUN={top:'KEBUN',main:'Nalar',sub:'',font:'"Rockwell","American Typewriter",serif',weight:700,k:.25,m:.56,y:.84};
// ---------- tools ----------
// tube along a curve; rad(v)->[in-plane radius, sideways radius]
export function pipe(pts,rad,N=60,M=24){const c=pts.getPointAt?pts:new T.CatmullRomCurve3(pts.map(p=>V(...p)),false,'centripetal'),f=c.computeFrenetFrames(N);
 return grid(M,N,(u,v)=>{const k=Math.round(v*N),p=c.getPointAt(v),[a,b]=[].concat(rad(v)),t=u*TAU;return p.addScaledVector(f.normals[k],Math.cos(t)*a).addScaledVector(f.binormals[k],-Math.sin(t)*(b??a))},(u,v)=>[u,v],true)}
export function merge(geo,list){const p=geo.attributes.position,n=geo.attributes.normal,u=geo.attributes.uv,ix=geo.index?geo.index.array:[...Array(p.count).keys()],P=[],N=[],U=[],I=[],v=V();for(const m of list){const o=P.length/3,nm=new T.Matrix3().getNormalMatrix(m);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);P.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();N.push(v.x,v.y,v.z);U.push(u?u.getX(i):0,u?u.getY(i):0)}for(const i of ix)I.push(i+o)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);return g}
export const M4=(p,r=[0,0,0],s=1)=>new T.Matrix4().compose(V(...p),new T.Quaternion().setFromEuler(new T.Euler(...r)),Array.isArray(s)?V(...s):V(s,s,s));
const rep=(t,x,y=x)=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y);return t};
const pebbleGeo=(k=0,n=16)=>{const g=new T.SphereGeometry(1,n,Math.round(n*.7)),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=1+.13*Math.sin(2.3*x+k)+.1*Math.sin(3.1*z+2*k)+.08*Math.sin(2.7*y+x+k);p.setXYZ(i,x*q,y*q*.62,z*q*.84)}g.computeVertexNormals();return g};

// ---------- light shapes: put between sun and subject. at = point the shadow is centred on, sun = the scene's sun ----------
const gobo=(o,at,sun,dist,roll)=>{const D=V(...sun).normalize();o.position.set(...at).addScaledVector(D,dist);o.lookAt(o.position.clone().add(D));o.rotateZ(roll);return o};
export function windowLight(at,sun,{cols=2,rows=2,w=1.9,h=1.7,bar=.17,dist=5,roll=0,edge=1.6}={}){const G=new T.Group(),m=mat({color:'#8a8478'}),W=cols*w,H=rows*h,b=(x,y,sx,sy)=>G.add(mesh(new T.BoxGeometry(sx,sy,.05),m,[x,y,0]));
 for(let i=1;i<cols;i++)b(-W/2+i*w,0,bar,H);for(let j=1;j<rows;j++)b(0,-H/2+j*h,W,bar);b(-W/2-edge/2,0,edge,H+2*edge);b(W/2+edge/2,0,edge,H+2*edge);b(0,H/2+edge/2,W,edge);b(0,-H/2-edge/2,W,edge);return gobo(G,at,sun,dist,roll)}
export function dapple(at,sun,{n=150,size=4.5,leaf=.62,dist=6.5,roll=.4}={}){const s=new T.Shape();s.moveTo(0,0);s.quadraticCurveTo(.45,.3,1,0);s.quadraticCurveTo(.45,-.3,0,0);const L=[];for(let i=0;i<n;i++){const x=rr(-size,size),y=rr(-size,size);if(Math.sin(1.7*x+1)+Math.sin(1.9*y+x)<rr(-1.1,.7))continue;L.push(M4([x,y,rr(-.5,.5)],[rr(-.5,.5),rr(-.5,.5),R()*7],leaf*rr(.6,1.4)))}
 return gobo(mesh(merge(new T.ShapeGeometry(s,8),L),mat({color:'#3d5a2a',side:T.DoubleSide})),at,sun,dist,roll)}
// ---------- rooms ----------
export function plasterMat(c,r=5,amt=.5){const map=canvas(2048,2048,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);cloud(g,w,h,120,[shade(c,.18),shade(c,-.1),shade(c,.08)],90,420,.16*amt*2)});
 const n=normalFrom(1024,1024,(g,w,h)=>{noise(g,w,h,[[900,6,40,.10*amt*2],[5000,1,4,.28]]);g.filter='blur(2.5px)';g.drawImage(g.canvas,0,0);g.filter='none'},1.1);return mat({map:rep(map,1/r),normalMap:rep(n,1/3),roughness:.93,side:T.DoubleSide})}
const plane=(w,h,m,p,r)=>{const g=new T.PlaneGeometry(w,h),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*w,u.getY(i)*h);return mesh(g,m,p,r)};
export const wall=(m,z)=>plane(24,16,m,[0,3,z]);
export const floor=(m,y=0)=>plane(24,24,m,[0,y,0],[-Math.PI/2,0,0]);
// oak board along x: len, d deep, top at y=0, t thick. planks = boards side by side.
export function oak({len=9,d=2.2,t=.16,planks=2,color='#d9b98c',dark='#a57a48'}={}){const G=new T.Group();for(let k=0;k<planks;k++){const pd=d/planks,draw=b=>(g,w,h)=>{g.fillStyle=b?'#808080':shade(color,rr(-.04,.05));g.fillRect(0,0,w,h);const c=rr(.25,.75)*h,wv=x=>18*Math.sin(x/w*5+k*2)+9*Math.sin(x/w*13+k);
   for(let i=0;i<150;i++){const y0=i/150*h,e=gauss((y0-c)/h,.17);g.strokeStyle=b?`rgba(0,0,0,${rr(.05,.3)})`:dark;g.globalAlpha=b?1:rr(.05,.32);g.lineWidth=rr(1,b?3:4.5);g.beginPath();for(let x=0;x<=w;x+=24)g.lineTo(x,y0+wv(x)*(1+e)+e*(y0-c)*1.3*Math.cos(x/w*6.3+k));g.stroke()}
   for(let i=0;i<1600;i++){g.globalAlpha=b?.5:rr(.05,.22);g.fillStyle=b?'#000':dark;g.fillRect(R()*w,R()*h,rr(10,60),rr(1,2))}g.globalAlpha=1};
  const m=mat({map:canvas(2048,1024,draw(0)),normalMap:normalFrom(1024,512,draw(1),.7),roughness:.55}),g=new RoundedBoxGeometry(len,t,pd-.006,6,.022),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/len+.5,(p.getZ(i)+p.getY(i))/(pd+t)*.96+.5);G.add(mesh(g,m,[0,-t/2,-d/2+pd*(k+.5)]))}return G}
// square clay tiles, s wide, top at y=0
export function tileFloor({s=1.3,color='#b9663c',grout='#a99478',n=9}={}){const G=new T.Group(),g=new RoundedBoxGeometry(s-.045,.1,s-.045,4,.022),nm=stoneN();const ms=[0,.08,-.08,.04,-.14].map(k=>mat({map:canvas(512,512,(c,w,h)=>{c.fillStyle=shade(color,k);c.fillRect(0,0,w,h);cloud(c,w,h,30,[shade(color,.25),shade(color,-.3),'#c98a5c'],40,170,.28);speck(c,w,h,500,[shade(color,-.45),shade(color,.35)],.6,2.4,.5)}),normalMap:nm,roughness:.82}));
 for(let i=-n;i<=n;i++)for(let j=-7;j<=5;j++)G.add(mesh(g,ms[Math.floor(R()*5)],[(i+.5)*s,-.05+rr(-.006,.004),j*s],[rr(-.004,.004),0,rr(-.004,.004)]));G.add(floor(mat({color:grout,roughness:.95}),-.03));return G}

// ---------- primary-room ----------
// Round vase: 1.5 across, 1.72 tall. color, ink, mouth open (inside is `inside`).
export function vase({color='#ffc91f',ink='#1746d1',inside=null,gloss=.16,brand=WARNA}={}){const G=new T.Group(),pr=[[0,.03],[.36,.03],[.38,0],[.42,0],[.43,.03]],c=.75,r=.75;for(let i=0;i<=44;i++){const a=-.94+i/44*(1.27+.94);pr.push([Math.cos(a)*r,c+Math.sin(a)*r-.145+.0])}
 const [x,y]=pr[pr.length-1];pr.push(...prof([[x,y],[x-.0,y+.05,.04],[.215,y+.27,.05],[.262,y+.345,.012],[.252,y+.362,.01],[.228,y+.355,.012],[.18,y+.26,.05],[.18,y-.03,.03],[.5,y-.3]],8).slice(1));
 const wob=(a,y)=>.0025*Math.sin(2*a+1)+.0018*Math.sin(y*20+a),t=thrown(pr,wob,200);const m=mat({map:canvas(1024,1024,(g,w,h)=>{g.fillStyle=color;g.fillRect(0,0,w,h);cloud(g,w,h,40,[shade(color,.12),shade(color,-.08)],60,200,.3)}),roughness:gloss,normalMap:glazeN(),side:T.DoubleSide});G.add(mesh(t.geo,m));
 G.add(mark(t,t.vOf(.4,.6),t.vOf(.93,.6),-.62,.62,ink,gloss,.0045,brand));return G}
// Prop: ball flower (billy button). stem from the origin upward, H tall, leaning by lx,lz.
export function ballFlower({H=1.6,r=.17,color='#e2332b',stem='#6f8f4e',lx=0,lz=0}={}){const G=new T.Group(),top=[lx,H,lz];G.add(mesh(pipe([[0,0,0],[lx*.2,H*.4,lz*.2],[lx*.65,H*.78,lz*.65],top],()=>.017,30,10),mat({color:stem,roughness:.6})));
 const L=[],n=420,up=V(0,1,0),q=new T.Quaternion();for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,a=i*2.39996,s=Math.sqrt(1-y*y),d=V(Math.cos(a)*s,y,Math.sin(a)*s);q.setFromUnitVectors(up,d);L.push(new T.Matrix4().compose(d.clone().multiplyScalar(r*rr(.95,1.02)).add(V(...top)),q,V(r*.085,r*.16,r*.085)))}
 G.add(mesh(new T.SphereGeometry(r*.96,40,28),mat({color:shade(color,-.3),roughness:.8}),top));G.add(mesh(merge(new T.SphereGeometry(1,8,6),L),mat({color,roughness:.75})));return G}
// Framed poster: 1.8 wide, 2.4 tall, .09 deep, upright, face +z. frame, paper, c = the colours used in the shapes.
export function poster({frame='#ffffff',paper='#fbf7ec',c=['#1746d1','#ffd02e','#e2332b','#15171f'],main='NALAR',sub='WARNA'}={}){const G=new T.Group(),W=1.8,H=2.4,b=.085,d=.09,m=mat({color:frame,roughness:.38});
 for(const x of [-1,1])G.add(mesh(new RoundedBoxGeometry(b,H,d,5,.014),m,[x*(W-b)/2,H/2,0]));for(const y of [b/2,H-b/2])G.add(mesh(new RoundedBoxGeometry(W-2*b+.02,b,d-.002,5,.014),m,[0,y,0]));G.add(mesh(new T.BoxGeometry(W-.04,H-.04,.02),mat({color:'#c9b28d',roughness:.8}),[0,H/2,-.03]));
 const art=canvas(1467,2010,(g,w,h)=>{g.fillStyle=paper;g.fillRect(0,0,w,h);const mx=110,u=(w-2*mx)/3,X=i=>mx+i*u,Y=j=>mx+j*u,B=(i,j,k)=>{g.fillStyle=k;g.fillRect(X(i),Y(j),u,u)};
  const circ=(x,y,r,k,a=0,e=TAU)=>{g.fillStyle=k;g.beginPath();g.moveTo(x,y);g.arc(x,y,r,a,e);g.fill()},tri=(p,k)=>{g.fillStyle=k;g.beginPath();p.forEach(q=>g.lineTo(...q));g.fill()};
  circ(X(1),Y(1),u,c[2]);B(2,0,c[0]);circ(X(3),Y(0),u,c[1],Math.PI/2,Math.PI);B(2,1,c[1]);circ(X(2.5),Y(1.5),u*.3,c[0]);
  for(let i=0;i<5;i++){g.fillStyle=c[3];g.fillRect(X(0),Y(2)+i*u/5+4,u,u/10)}tri([[X(1),Y(3)],[X(2),Y(3)],[X(2),Y(2)]],c[0]);tri([[X(1),Y(2)],[X(2),Y(2)],[X(1),Y(3)]],c[1]);circ(X(2),Y(3),u,c[2],-Math.PI/2,0);
  const F='"Futura","Avenir Next",sans-serif';g.font=`700 300px ${F}`;g.letterSpacing='0px';const k=(w-2*mx)/g.measureText(main).width;g.textBaseline='alphabetic';text(g,main,mx-6,Y(3)+80+300*k*.76,`700 ${300*k}px ${F}`,c[3]);if(sub){g.font=`700 100px ${F}`;g.letterSpacing='24px';text(g,sub,mx,Y(3)+80+300*k*.76+150,`700 100px ${F}`,c[0],'24px')}});
 G.add(mesh(new T.PlaneGeometry(W-2*b+.01,H-2*b+.01),mat({map:art,roughness:.55,clearcoat:.5,clearcoatRoughness:.05}),[0,H/2,.012]));return G}
// Desk clock: 1.6 wide, 1.78 tall, .55 deep, face +z, showing 10:09. body, face, hands [hour, minute, second], base, ball, ink, word.
export function clock({body='#1746d1',face='#fffdf6',hands=['#15171f','#15171f','#e2332b'],base='#ffd02e',ball='#e2332b',ink='#15171f',brand='Nalar',lite=false}={}){const G=new T.Group(),Rr=.78,dp=.5,cy=Rr+.17,C=new T.Group();C.position.y=cy;G.add(C);
 C.add(mesh(lathe(prof([[0,0],[Rr,0,.07],[Rr,dp,.06],[Rr-.085,dp,.03],[Rr-.105,dp-.07,.01],[0,dp-.07]],12),200),mat({color:body,roughness:.22,normalMap:null}),[0,0,-dp/2],[Math.PI/2,0,0]));
 const f=canvas(2048,2048,(g,w)=>{const m=w/2;g.fillStyle=face;g.fillRect(0,0,w,w);for(let i=0;i<60;i++){const a=i/60*TAU,big=i%5==0;g.save();g.translate(m,m);g.rotate(a);g.fillStyle=ink;if(big)g.fillRect(-(i%15?16:27),-m*.93,i%15?32:54,m*(i%15?.13:.18));else g.fillRect(-5,-m*.93,10,m*.05);g.restore()}
  g.textBaseline='alphabetic';text(g,brand,m,m*1.52,`700 330px "Futura","Avenir Next",sans-serif`,ink,'0px','center')});
 const z=dp/2-.066;C.add(mesh(new T.CircleGeometry(Rr-.1,120),mat({map:f,roughness:.5}),[0,0,z]));
 const hand=(ang,l,w,k,col,back=.09)=>{const h=new T.Group();h.add(mesh(new RoundedBoxGeometry(w,l+back,.014,3,.006),mat({color:col,roughness:.35}),[0,(l-back)/2,0]));h.rotation.z=-ang;h.position.z=z+k;C.add(h)};
 hand((10+9/60)/12*TAU,.33,.062,.02,hands[0]);hand(9/60*TAU,.5,.042,.042,hands[1]);hand(18/60*TAU,.42,.016,.062,hands[2],.14);C.add(mesh(new T.CylinderGeometry(.045,.045,.075,40),mat({color:hands[2],roughness:.3}),[0,0,z+.035],[Math.PI/2,0,0]));
 G.add(mesh(new RoundedBoxGeometry(1.5,.18,.55,6,.02),mat({color:base,roughness:.5}),[0,.09,0]));const r=.12,x=Math.sqrt((Rr+r)**2-(cy-.18-r)**2);for(const s of [-1,1])if(x<.75)G.add(mesh(new T.SphereGeometry(r,48,32),mat({color:ball,roughness:.35}),[s*x,.18+r,0]));return G}

// ---------- garden-corner ----------
const clayMap=(color,W=2048,H=2048)=>canvas(W,H,(g,w,h)=>{g.fillStyle=color;g.fillRect(0,0,w,h);cloud(g,w,h,110,[shade(color,.22),shade(color,-.16),shade(color,.1)],60,300,.3);cloud(g,w,h,26,['#f3dcc4'],50,210,.3);for(let i=0;i<240;i++){g.fillStyle=shade(color,R()<.5?-.3:.3)+hex2(rr(.03,.12));g.fillRect(R()*w,R()*h,rr(200,1200),rr(1,4))}speck(g,w,h,1800,[shade(color,-.4),shade(color,.45)],.7,2.8,.5)});
// Terracotta pot with saucer: 1.62 across the rim, 1.5 tall. color, ink, soil:true fills it (soil surface at y=1.22, radius .62), saucer.
export function pot({color='#c9714a',ink='#fbeedb',soil=false,saucer=true,brand=KEBUN,shapeR=.8}={}){const G=new T.Group(),y0=saucer?.07:0,P=new T.Group();P.position.y=y0;G.add(P);const s=shapeR/.8;
 const t=thrown(prof([[0,.02],[.47,.02,.01],[.5,0,.02],[.535,.05,.03],[.7,1.03,.02],[.71,1.05,.01],[.785,1.06,.03],[.81,1.4,.03],[.785,1.435,.03],[.715,1.43,.03],[.68,1.05,.05],[.47,.12,.08],[0,.1]].map(([a,b,c])=>[a*s,b,c]),8),(a,y)=>.004*Math.sin(2*a+1)+.003*Math.sin(3*a)+.0025*Math.sin(y*30),200);
 P.add(mesh(t.geo,mat({map:clayMap(color),roughness:.9,normalMap:stoneN()})));P.add(mark(t,t.vOf(.3,.5),t.vOf(.94,.5),-.62,.62,ink,.85,.0045,brand));
 if(saucer)G.add(mesh(thrown(prof([[0,.0],[.62,0,.03],[.76,.17,.03],[.72,.175,.015],[.6,.055,.05],[0,.05]],8),(a)=>.004*Math.sin(2*a),160).geo,mat({map:clayMap(shade(color,-.05),1024,1024),roughness:.9,normalMap:stoneN()})));
 if(soil){const q=dirt(.69*s,900);q.position.y=y0+1.27;G.add(q)}return G}
// soil surface, radius r, centre at the origin
export function dirt(r=.6,n=700){const G=new T.Group(),f=(x,z)=>.03*Math.sin(5*x+1)*Math.sin(6*z)+.05*(1-(x*x+z*z)/r/r);G.add(mesh(grid(50,14,(u,v)=>{const a=u*TAU,q=(1-v)*r;return V(Math.sin(a)*q,f(Math.sin(a)*q,Math.cos(a)*q)-.02,Math.cos(a)*q)},(u,v)=>[u,v],true),mat({color:'#2b1c12',roughness:1,side:T.DoubleSide})));
 for(const [c,k] of [['#3a2617',.5],['#23160d',.35],['#5a3d26',.12],['#d9d2c4',.03]]){const L=[];for(let i=0;i<n*k;i++){const a=R()*7,q=Math.sqrt(R())*r*.97,x=Math.sin(a)*q,z=Math.cos(a)*q;L.push(M4([x,f(x,z)-.004,z],[R()*3,R()*3,R()*3],rr(.012,.04)))}G.add(mesh(merge(pebbleGeo(k*9,7),L),mat({color:c,roughness:.98})))}return G}
// Prop: pebbles, list of [x,z,size]
export function pebbles(list,cols=['#cfc6b4','#9d9486','#b98a66','#e6dfd0']){const G=new T.Group();cols.forEach((c,k)=>{const L=list.filter((_,i)=>i%cols.length==k).map(([x,z,s])=>M4([x,s*.58,z],[rr(-.1,.1),R()*7,rr(-.1,.1)],[s,s,s]));if(L.length)G.add(mesh(merge(pebbleGeo(k*1.7,28),L),mat({color:c,roughness:.7,normalMap:stoneN()})))});return G}
const leafTex=(c,veins)=>canvas(1024,1024,(g,w)=>{g.fillStyle=c;g.fillRect(0,0,w,w);cloud(g,w,w,40,[shade(c,.18),shade(c,-.25)],60,240,.3);veins(g,w)});
// Round-leaf money plant without pot; stem starts at the origin, about 1.5 tall and wide. n leaves, color.
export function moneyPlant({n=26,color='#4f7d34',size=1}={}){const G=new T.Group(),tex=leafTex(color,(g,w)=>{const q=g.createRadialGradient(w*.5,w*.42,0,w*.5,w*.42,w*.07);q.addColorStop(0,'#e4efb8');q.addColorStop(1,'#e4efb800');g.fillStyle=q;g.fillRect(0,0,w,w);g.strokeStyle='#a9c97a70';for(let i=0;i<9;i++){const a=i/9*TAU+.35;g.lineWidth=5;g.beginPath();g.moveTo(w*.5,w*.42);g.quadraticCurveTo(w*.5+Math.cos(a)*w*.2,w*.42+Math.sin(a)*w*.23,w*.5+Math.cos(a+.12)*w*.42,w*.47+Math.sin(a+.12)*w*.42);g.stroke()}});
 const ms=[0,1].map(k=>mat({map:tex,color:k?'#ffffff':'#d5e4c4',roughness:.3,clearcoat:.25,clearcoatRoughness:.3,side:T.DoubleSide})),sm_=mat({color:'#8d9a4e',roughness:.55});
 G.add(mesh(pipe([[0,-.1,0],[.02,.2,.01],[-.01,.5*size,0]],v=>.05-.02*v,16,14),mat({color:'#7a6240',roughness:.9})));
 for(let i=0;i<n;i++){const k=i/n,a=i*2.39996+rr(-.2,.2),el=1.35-1.25*k+rr(-.08,.08),L=(.52+.35*k)*rr(.85,1.12)*size,b=V(0,(.48-.36*k)*size,0),d=V(Math.sin(a)*Math.cos(el),Math.sin(el),Math.cos(a)*Math.cos(el)),e=b.clone().addScaledVector(d,L);e.y-=.12*k;
  const mid=b.clone().lerp(e,.55);mid.y+=.07;G.add(mesh(pipe([b.toArray(),mid.toArray(),e.toArray()],()=>.0125,16,8),sm_));
  const r=rr(.17,.25)*(1.05-.35*Math.max(0,.35-k)*2)*size,nrm=d.clone().multiplyScalar(.75).add(V(0,.55,.28)).normalize(),down=V(Math.sin(a),-.5,Math.cos(a)).addScaledVector(nrm,-V(Math.sin(a),-.5,Math.cos(a)).dot(nrm)).normalize(),side=V().crossVectors(down,nrm).negate(),ph=R()*6;
  const g=grid(36,9,(u,v)=>{const t=u*TAU,q=v*r,x=Math.cos(t)*q,y=Math.sin(t)*q;return e.clone().addScaledVector(side,x).addScaledVector(down,y+.16*r).addScaledVector(nrm,.02+v*v*r*(-.16+.05*Math.sin(3*t+ph)))},(u,v)=>{const t=u*TAU;return [.5+.49*v*Math.cos(t),.42+(.5*v*Math.sin(t))*(-1)+.08]},true);G.add(mesh(g,ms[i%2]))}return G}
// Feather leaf for backgrounds: starts at the origin, arches up and to +x, flat side facing +z; L long.
export function frond({L=3,color='#4c6b2c',n=26,droop=1}={}){const c=new T.CatmullRomCurve3([V(0,0,0),V(.12*L,.38*L,0),V(.38*L,.68*L,0),V(.8*L,(.86-.22*droop)*L,0)]),G=new T.Group(),blades=[];G.add(mesh(pipe(c,v=>.028*(1.1-v),40,10),mat({color:shade(color,.2),roughness:.5})));
 const P=[],I=[],U=[];for(let i=2;i<n;i++)for(const s of [1,-1]){const v=i/n,p=c.getPointAt(v),t=c.getTangentAt(v),up=V(-t.y,t.x,0),l=L*.36*Math.sin(Math.PI*(.18+.8*v))*rr(.9,1.1),dir=t.clone().multiplyScalar(.7).addScaledVector(up,s*.8).add(V(0,0,rr(.0,.45))).normalize(),w=.042*L*(.7+.4*Math.sin(3*v)),o=P.length/3,wd=t.clone();
  for(let j=0;j<=8;j++){const k=j/8,q=p.clone().addScaledVector(dir,l*k);q.y-=.3*l*k*k;const hw=w*Math.sin(Math.PI*Math.min(1,.12+k*.88))*.8;for(const e of [-1,0,1]){const z=q.clone().addScaledVector(wd,e*hw);z.z-=Math.abs(e)*hw*.35;P.push(z.x,z.y,z.z);U.push(k,(e+1)/2)}if(j<8)for(const e of [0,1]){const a=o+j*3+e;I.push(a,a+3,a+1,a+1,a+3,a+4)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();G.add(mesh(g,mat({color,roughness:.45,side:T.DoubleSide})));return G}
// Lemongrass candle in a glazed cup: 1.3 across, 1.25 tall (+ wick). cup, ink, wax, lit.
export function candle({cup='#f0e6cf',ink='#4a5518',wax='#f4e7bd',clay='#b9805a',lit=false,brand=KEBUN}={}){const G=new T.Group(),H=1.25;
 const t=thrown(prof([[0,.02],[.52,.02,.01],[.54,0,.015],[.6,.03,.05],[.65,.2,.1],[.65,H-.02,.02],[.632,H,.012],[.6,H-.02,.02],[.6,.3,.1],[0,.25]],8),(a,y)=>.004*Math.sin(2*a+1)+.003*Math.sin(3*a+2*y)+.002*Math.sin(y*26),200),W=2048;
 G.add(mesh(t.geo,mat({map:canvas(W,W,(g)=>{g.fillStyle=cup;g.fillRect(0,0,W,W);cloud(g,W,W,60,[shade(cup,.4),shade(cup,-.1)],80,260,.25);speck(g,W,W,2200,['#6b4526','#8a6038','#4a2f1c'],1,4.2);const y=(1-t.vOf(.13,.5))*W;g.fillStyle=clay;g.beginPath();g.moveTo(0,W);for(let x=0;x<=W;x+=8)g.lineTo(x,y+9*Math.sin(x/W*TAU*2)+4*Math.sin(x/W*TAU*7));g.lineTo(W,W);g.fill()}),roughness:.28,normalMap:glazeN()})));
 G.add(mark(t,t.vOf(.3,.5),t.vOf(1.0,.5),-.72,.72,ink,.3,.0045,brand));
 G.add(mesh(lathe([...prof([[.602,1.17],[.57,1.145,.03],[.3,1.13,.1],[.1,1.115,.05],[0,1.115]],8)].reverse(),120),mat({color:wax,roughness:.32,clearcoat:.3,side:T.DoubleSide})));
 if(lit)G.add(mesh(new T.CircleGeometry(.24,60),mat({color:shade(wax,-.08),roughness:.03}),[0,1.129,0],[-Math.PI/2,0,0]));
 G.add(mesh(pipe(lit?[[0,1.1,0],[.004,1.19,0],[.022,1.27,.004]]:[[0,1.1,0],[.006,1.25,0],[.012,1.36,.004],[.045,1.45,.01]],v=>.019-.005*sm(v,.9,1),24,12),mat({color:lit?'#2a1a10':'#f3ead6',roughness:.9})));
 if(lit){const f=lathe(prof([[0,0],[.05,.05,.03],[.052,.12,.05],[.018,.26,.05],[0,.33]],10),32),m=mat({color:'#ffb84a',emissive:new T.Color('#ff9a2e'),emissiveIntensity:5,roughness:1});G.add(mesh(f,m,[.018,1.22,.003]));}return G}
// Prop: lemongrass stalk lying along +x from its white bulb at the origin; L long.
export function lemongrass({L=2.2}={}){const G=new T.Group(),m=mat({map:canvas(256,2048,(g,w,h)=>{const q=g.createLinearGradient(0,h,0,0);q.addColorStop(0,'#efe3cf');q.addColorStop(.1,'#e9d3c6');q.addColorStop(.25,'#e4e2b0');q.addColorStop(.55,'#b4c274');q.addColorStop(1,'#7d9a45');g.fillStyle=q;g.fillRect(0,0,w,h);for(let i=0;i<160;i++){g.fillStyle=`rgba(${R()<.5?'90,110,40':'255,255,235'},${rr(.04,.16)})`;g.fillRect(R()*w,R()*h,rr(1,5),rr(200,1200))}for(const y of [.86,.7]){g.fillStyle='#b99a7060';g.fillRect(0,h*y,w,6)}}),roughness:.45});
 const c=new T.CatmullRomCurve3([V(0,0,0),V(L*.3,.01,rr(-.02,.02)),V(L*.62,.02,rr(-.05,.05))]);G.add(mesh(pipe(c,v=>.078*(1-.55*Math.pow(v,.6))*(v<.04?.75+.25*v/.04:1)*(1-.8*sm(v,.8,1))+.002,50,24),m));G.add(mesh(new T.CircleGeometry(.056,30),mat({color:'#e8dcc0',roughness:.8}),[-.001,0,0],[0,-Math.PI/2,0]));
 const bm=mat({color:'#8aa552',roughness:.5,side:T.DoubleSide});for(let k=0;k<4;k++){const a=rr(-.22,.22),b=rr(.0,.12),s=L*rr(.3,.55);G.add(mesh(grid(4,18,(u,v)=>{const x=L*(.36+.05*k)+s*v,w=.045*(1-.75*v*v);return V(x,.02+b*v-.18*v*v*b+Math.abs(u-.5)*.03,a*v*s+(u-.5)*2*w)},(u,v)=>[u,v]),bm))}return G}
// Watering can: body 1.1 across, 1.15 tall (handle top 1.75); spout points to -x (reaches x=-1.75), handle to +x. color, trim, ink.
export function wateringCan({color='#e0a02c',trim='#f6ecd6',ink='#fff6e2',brand=KEBUN}={}){const G=new T.Group(),m=mat({color,roughness:.24,normalMap:glazeN(),side:T.DoubleSide}),tm=mat({color:trim,roughness:.3});
 const t=thrown(prof([[0,.03],[.56,.03,.01],[.58,0,.015],[.605,.03,.02],[.6,.08,.02],[.55,1.12,.02],[.555,1.15,.015],[.53,1.15,.012],[.525,1.1,.02],[.57,.1,.03],[0,.06]],8),(a,y)=>.0015*Math.sin(3*a),200);G.add(mesh(t.geo,m));G.add(mark(t,t.vOf(.24,.6),t.vOf(.9,.6),-.72,.72,ink,.25,.0045,brand));
 for(const [r,y,k] of [[.558,1.145,.02],[.604,.045,.018]])G.add(mesh(new T.TorusGeometry(r,k,14,140),tm,[0,y,0],[Math.PI/2,0,0]));
 const half=new T.Shape();half.absarc(0,0,.54,-Math.PI/2,Math.PI/2,true);half.closePath();const hg=new T.ExtrudeGeometry(half,{depth:.02,bevelEnabled:false,curveSegments:60});G.add(mesh(hg,m,[0,1.13,0],[Math.PI/2,0,0]));
 const a=V(-.5,.26,0),b=V(-1.42,1.22,0),dir=b.clone().sub(a).normalize();G.add(mesh(pipe([[-.5,.26,0],[-.8,.56,0],[-1.12,.9,0],[-1.42,1.22,0]],v=>v<.05?.16+.05*(1-v/.05)**2:.16-.085*Math.pow(v,.8),60,36),m));
 const head=new T.Group();head.position.copy(b);head.quaternion.setFromUnitVectors(V(0,1,0),dir);head.add(mesh(lathe(prof([[.07,-.06],[.09,-.02,.03],[.24,.17,.03],[.24,.22,.02],[.225,.235,.01],[0,.262]],8),90),m));const L=[[0,0]];for(const [n,r] of [[6,.07],[12,.135],[18,.195]])for(let i=0;i<n;i++)L.push([Math.cos(i/n*TAU)*r,Math.sin(i/n*TAU)*r]);head.add(mesh(merge(new T.SphereGeometry(.0115,8,6),L.map(([x,z])=>M4([x,.262-.027*Math.hypot(x,z)/.225,z]))),mat({color:'#2a1c0c',roughness:.8})));G.add(head);
 G.add(mesh(pipe([[-.555,.96,0],[-.98,.775,0]],()=>.018,8,12),m));
 G.add(mesh(pipe([[.575,.38,0],[.72,.36,0],[.98,.62,0],[1.02,1.12,0],[.72,1.56,0],[.2,1.72,0],[-.2,1.5,0],[-.33,1.2,0],[-.34,1.1,0]],()=>[.03,.062],110,22),m));return G}
export const cyl=(r,h,c,o={})=>mesh(lathe(prof([[0,0],[r,0,.02],[r,h,.028],[0,h]]),180),mat({color:c,roughness:.6,...o}));
export const ball=(r,c,o={})=>{const g=new T.Group();g.add(mesh(new T.SphereGeometry(r,90,60),mat({color:c,roughness:.5,...o}),[0,r,0]));return g};
export const cube=(w,h,d,c,o={})=>mesh((()=>{const g=new RoundedBoxGeometry(w,h,d,7,.028);g.translate(0,h/2,0);return g})(),mat({color:c,roughness:.6,...o}));
