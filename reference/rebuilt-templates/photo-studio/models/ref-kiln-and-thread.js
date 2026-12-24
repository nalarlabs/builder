// Layered (3D-printed) stoneware: waves in the wall are real geometry, the fine print layers are a normal map.
import { T, mat, mesh, canvas, normalFrom, R, rr, stoneN, noise } from '../kit.js';
const TAU=Math.PI*2,V=(...a)=>new T.Vector3(...a);
export const spline=(pts)=>{const c=new T.SplineCurve(pts.map(p=>new T.Vector2(...p)));return t=>c.getPoint(Math.min(1,Math.max(0,t)))};
const layerCache={};
const layers=(n,k=1.5)=>layerCache[n+'-'+k]??=(()=>{const N=16,h=N*32,t=normalFrom(64,h,(g,w,H)=>{for(let y=0;y<H;y++){const q=(y%32)/32,v=Math.round(255*Math.pow(Math.sin(Math.PI*q),.55));g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(0,y,w,1)}},k);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1,n/N);return t})();
// glaze(g,w,h) paints the wall: y=0 is the rim, y=h the foot
export function clay({color='#d9bd93',tone='#b8925f',paint=null,rough=.42,coat=.25,n=90,k=1.6}={}){
 const map=canvas(1024,1024,(g,w,h)=>{g.fillStyle=color;g.fillRect(0,0,w,h);for(let i=0;i<60;i++){const x=R()*w,y=R()*h,r=rr(40,220),q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,tone+'30');q.addColorStop(1,tone+'00');g.fillStyle=q;g.fillRect(0,0,w,h)}
  if(paint)paint(g,w,h);for(let i=0;i<900;i++){g.fillStyle=`rgba(60,35,15,${R()*.35})`;g.beginPath();g.arc(R()*w,R()*h,rr(.6,1.8),0,7);g.fill()}});
 return mat({map,normalMap:layers(n,k),roughness:rough,clearcoat:coat,clearcoatRoughness:.28,side:T.DoubleSide})}
/** pts: [radius,height] from foot to rim. wave(a,t)->-1..1. amp in units. th = wall thickness */
export function printed({pts=[[.4,0],[.7,.8],[.5,1.8]],wave=()=>0,amp=.05,th=.055,m,rows=150,cols=420,rimWave=0}){
 const f=spline(pts),P=[],U=[],I=[],line=[];
 for(let i=0;i<=rows;i++){const p=f(i/rows);line.push([p.x,p.y,i/rows,1])}
 const top=f(1);for(let k=1;k<=5;k++){const a=k/5*Math.PI;line.push([top.x-th/2+Math.cos(a)*th/2,top.y+Math.sin(a)*th/2,1,1])}
 for(let i=1;i<=60;i++){const p=f(1-i/60*.97);line.push([Math.max(.02,p.x-th),Math.max(.06,p.y),1-i/60*.97,.8])}
 line.push([.001,.06,0,0]);line.unshift([.001,.0,0,0]);
 line.forEach(([r,y,t,w],j)=>{for(let i=0;i<=cols;i++){const a=i/cols*TAU,q=wave(a,t)*amp*w,rr_=Math.max(.001,r+q);P.push(Math.cos(a)*rr_,y+(t>.97?rimWave*wave(a,t)*w:0),Math.sin(a)*rr_);U.push(i/cols,j<=rows+1?t:1-(1-t)*.4)}});
 const C=cols+1;for(let j=0;j<line.length-1;j++)for(let i=0;i<cols;i++){const a=j*C+i;I.push(a,a+C,a+1,a+1,a+C,a+C+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();
 const n=g.attributes.normal;for(let j=0;j<line.length;j++){const a=j*C,b=a+cols,v=V(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}
 return mesh(g,m)}
// ---- wall patterns
const S=Math.sin,A=Math.abs;
export const W={
 rib:(n,tw=0)=>(a,t)=>1-2*Math.pow(A(S((a*n+tw*t*TAU)/2)),.7),
 pleat:(n,tw=0)=>(a,t)=>S(a*n+tw*t*TAU),
 wavy:(n,tw=0,m=5,k=.9)=>(a,t)=>S(a*n+tw*t*TAU+k*S(t*TAU*m)),
 scale:(n,m)=>(a,t)=>{const r=t*m,i=Math.floor(r),q=r-i,x=i%2?Math.PI:0,s=a=>S(a);return (s(a*n+x)*(1-q)*S(Math.PI*Math.min(1,q+.5))+s(a*n+x+Math.PI)*q*S(Math.PI*Math.min(1,1.5-q)))},
 basket:(n,m)=>(a,t)=>.62*(1-2*Math.pow(A(S(a*n/2)),1.4))+.38*S(a*n*.5)*S(t*Math.PI*m)};
// ---- shapes
export const SH={
 shoulder:[[.46,0],[.47,.1],[.52,.3],[.78,.95],[.9,1.45],[.8,1.85],[.5,2.18],[.42,2.32],[.46,2.42]],
 tulip:[[.5,0],[.48,.3],[.5,.8],[.6,1.3],[.86,1.75]],
 barrel:[[.52,0],[.68,.4],[.75,1.0],[.74,1.6],[.64,2.1],[.62,2.3]],
 pot:[[.42,0],[.6,.35],[.85,.9],[.84,1.25],[.66,1.5],[.7,1.62]],
 moon:[[.5,0],[.95,.4],[1.15,.95],[1.0,1.5],[.55,1.85],[.5,2.0],[.58,2.1]],
 cup:[[.46,0],[.56,.12],[.6,.5],[.6,1.05]],
 column:[[.5,0],[.54,.3],[.53,1.2],[.54,2.2],[.52,2.5]],
 wide:[[.8,0],[1.05,.5],[1.12,1.1],[1.1,1.7],[1.16,1.95]],
 bowl:[[.35,0],[.7,.12],[1.02,.42],[1.15,.75]],
 dish:[[.8,0],[1.05,.05],[1.18,.16]]};
export const dip=(c,at=.5,soft=40,c2)=>(g,w,h)=>{const e=[];for(let x=0;x<=w;x+=8)e.push([x,h*(1-at)+14*S(x/w*TAU*3)+8*S(x/w*TAU*7+1)]);g.fillStyle=c;g.save();g.filter=`blur(${soft/6}px)`;g.beginPath();g.moveTo(-20,-20);for(const p of e)g.lineTo(...p);g.lineTo(w+20,-20);g.fill();g.restore();
 for(let i=0;i<500;i++){const x=R()*w,y=h*(1-at)+rr(-soft,soft);g.fillStyle=(c2||c)+'50';g.beginPath();g.ellipse(x,y,rr(1,5),rr(4,soft*.6),0,0,7);g.fill()}};
export const rust=(edge='#6b3d28',body='#8b8176')=>(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,edge);q.addColorStop(.1,'#8d5a40');q.addColorStop(.26,body);q.addColorStop(.62,body);q.addColorStop(.86,'#7c5238');q.addColorStop(1,'#4a2a1b');g.globalAlpha=.92;g.fillStyle=q;g.fillRect(0,0,w,h);g.globalAlpha=1};
/** plate or low bowl with a painted top. pts from foot to rim, r = outer radius */
export function thrown(pts,{glaze='#8a5a34',c2='#4d2d1c',c3='#b98a55',rim='#4a3022',rough=.32,seed=0,marble=0}={}){const f=spline(pts),r=f(1).x,W=1024,m=W/2;
 const map=canvas(W,W,g=>{g.fillStyle=glaze;g.fillRect(0,0,W,W);const q=g.createRadialGradient(m,m,0,m,m,m);q.addColorStop(0,c3);q.addColorStop(.5,glaze);q.addColorStop(.88,c2);q.addColorStop(1,rim);g.globalAlpha=.8;g.fillStyle=q;g.fillRect(0,0,W,W);g.globalAlpha=1;
  for(let i=0;i<130;i++){const a=R()*7,d=Math.sqrt(R())*m,x=m+Math.cos(a)*d,y=m+S(a)*d,s=rr(20,120),c=[c2,c3,glaze][i%3],k=g.createRadialGradient(x,y,0,x,y,s);k.addColorStop(0,c+'50');k.addColorStop(1,c+'00');g.fillStyle=k;g.fillRect(0,0,W,W)}
  if(marble>1){g.save();for(let i=0;i<90;i++){let x=R()*W,y=R()*W;const c=(i%4?'#e9dfd0':c2)+(i%3?'70':'a0');for(let k=0;k<26;k++){x+=rr(-26,26);y+=rr(-20,20);g.fillStyle=c;g.beginPath();g.ellipse(x,y,rr(3,22),rr(2,13),R()*3,0,7);g.fill()}}g.restore()}else if(marble){g.save();g.filter='blur(7px)';for(let i=0;i<30;i++){g.strokeStyle=(i%2?'#efe6d6':c2)+'b0';g.lineWidth=rr(30,90);g.lineCap='round';g.beginPath();let x=R()*W,y=R()*W,a=R()*7;g.moveTo(x,y);for(let k=0;k<7;k++){a+=rr(-.9,.9);x+=Math.cos(a)*60;y+=S(a)*60;g.lineTo(x,y)}g.stroke()}g.restore()}
  for(let i=0;i<34;i++){g.strokeStyle=`rgba(${i%2?'255,230,190':'30,15,8'},.07)`;g.lineWidth=2;g.beginPath();g.arc(m,m,i/34*m,0,7);g.stroke()}
  for(let i=0;i<1700;i++){g.fillStyle=`rgba(45,25,12,${R()*.5})`;g.beginPath();g.arc(R()*W,R()*W,rr(.5,2.4),0,7);g.fill()}
  g.strokeStyle=rim;g.lineWidth=16;g.globalAlpha=.8;g.beginPath();g.arc(m,m,m-6,0,7);g.stroke();g.globalAlpha=1});
 const o=printed({pts,m:mat({map,roughness:rough,normalMap:stoneN(),normalScale:new T.Vector2(.35,.35),clearcoat:.35,clearcoatRoughness:.2,side:T.DoubleSide}),wave:(a,t)=>S(2*a+seed)*.6+S(5*a+seed*2)*.3,amp:.012,th:.06,rows:40,cols:200});
 const p=o.geometry.attributes.position,u=o.geometry.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,.5+p.getX(i)/(2.06*r),.5+p.getZ(i)/(2.06*r));return o}
// ---- workshop things
export function nozzle(){const G=new T.Group(),br=mat({color:'#a8793f',metalness:.9,roughness:.3}),st=mat({color:'#9a9da0',metalness:.95,roughness:.25}),dk=mat({color:'#4a3a2c',metalness:.6,roughness:.5});
 const cyl=(r0,r1,h,y,m,n=48)=>G.add(mesh(new T.CylinderGeometry(r1,r0,h,n),m,[0,y,0]));cyl(.06,.2,.34,.17,st);cyl(.3,.3,.2,.44,st,6);cyl(.2,.2,.14,.6,dk);cyl(.27,.3,.5,.92,st);for(let i=0;i<6;i++)G.add(mesh(new T.TorusGeometry(.285,.022,10,60),dk,[0,.75+i*.07,0],[Math.PI/2,0,0]));cyl(.42,.42,.12,1.22,dk);cyl(.46,.46,1.9,2.2,br);return G}
export function lump(r=.6,c='#c9b59a',seed=1,flat=.62){const g=new T.SphereGeometry(r,90,60),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.05*S(3*x/r+seed)*S(2.6*z/r+seed*2)+.035*S(7*y/r+2*x/r+seed);p.setXYZ(i,x*k,Math.max(-r*.42,y*k*flat+(y>0?0:.0)),z*k)}g.computeVertexNormals();return mesh(g,mat({color:c,roughness:.6,normalMap:stoneN(),clearcoat:.2,clearcoatRoughness:.5}),[0,r*.42,0])}
export function slabClay(w=1.6,d=1.1,h=.09,c='#d3c0a4'){const s=new T.Shape(),N=60;for(let i=0;i<=N;i++){const a=i/N*TAU,q=Math.pow(Math.pow(A(Math.cos(a)),4)+Math.pow(A(S(a)),4),-.25),k=1+.035*S(5*a+1)+.02*S(9*a);s[i?'lineTo':'moveTo'](Math.cos(a)*q*w/2*k,S(a)*q*d/2*k)}const g=new T.ExtrudeGeometry(s,{depth:h,bevelSize:.02,bevelThickness:.02,bevelSegments:4});g.rotateX(-Math.PI/2);return mesh(g,mat({color:c,roughness:.75,normalMap:stoneN()}))}
export function pin(L=2.6,m,r=.13){const G=new T.Group();const c=(r,h,x)=>{const g=new T.CylinderGeometry(r,r,h,48,1);g.rotateZ(Math.PI/2);G.add(mesh(g,m,[x,r_,0]))};const r_=r;c(r,L*.66,0);c(r*.45,L*.17,L*.41);c(r*.45,L*.17,-L*.41);return G}
export function rib(m,w=.7,h=.42){const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.quadraticCurveTo(w/2,h,0,h);s.quadraticCurveTo(-w/2,h,-w/2,0);const g=new T.ExtrudeGeometry(s,{depth:.035,bevelSize:.012,bevelThickness:.012,bevelSegments:3});g.rotateX(-Math.PI/2);return mesh(g,m)}
export function wheel(){const G=new T.Group();G.add(mesh(new T.CylinderGeometry(1.35,1.35,.12,120),mat({color:'#5a534b',roughness:.45,metalness:.5}),[0,.06,0]));for(let i=1;i<7;i++)G.add(mesh(new T.TorusGeometry(i*.2,.006,6,120),mat({color:'#2f2a25',roughness:.6}),[0,.121,0],[Math.PI/2,0,0]));return G}
export function brush(m,c='#3a241a'){const G=new T.Group();const g=new T.CylinderGeometry(.025,.045,1.3,24);g.rotateZ(Math.PI/2);G.add(mesh(g,m,[0,.05,0]));const f=new T.CylinderGeometry(.055,.05,.16,24);f.rotateZ(Math.PI/2);G.add(mesh(f,mat({color:'#b8a070',metalness:.9,roughness:.3}),[-.7,.05,0]));const b=new T.ConeGeometry(.055,.36,24);b.rotateZ(Math.PI/2);G.add(mesh(b,mat({color:c,roughness:.95}),[-.95,.05,0]));return G}
// ---- contact sheet: cells of c x c units, each a small set of its own, seen from straight ahead and very far away
export function sheet(S_,cells,{cols=3,c=3.2,D=420,step=7}={}){const rows=Math.ceil(cells.length/cols);cells.forEach((q,i)=>{const cx=((i%cols)-(cols-1)/2)*c,cy=((rows-1)/2-Math.floor(i/cols))*c,d=((i*4)%cells.length+(i>2?1:0))*step,k=(D-d)/D,t=(q.tilt??14)*Math.PI/180,G=new T.Group(),h=c/2/(q.zoom??1),yf=-(q.up??1),B=Math.max(q.back??-2.2,(yf*Math.cos(t)-h)/Math.sin(t));
  G.position.set(cx*k,cy*k,d);G.scale.setScalar(k*(q.zoom??1));G.rotation.x=t;const ct=Math.cos(t),st=S(t),zf=(yf*ct+h)/st,yw=(h+B*st)/ct;
  const fl=new T.PlaneGeometry(2*h,zf-B);fl.rotateX(-Math.PI/2);const fm=q.floor||mat({color:q.color||'#cfd6d2',roughness:.9});const u=fl.attributes.uv,p=fl.attributes.position;for(let j=0;j<u.count;j++)u.setXY(j,p.getX(j)/4+(q.u??.3*i),p.getZ(j)/4);G.add(mesh(fl,fm,[0,yf,(zf+B)/2]));
  if(yw>yf)G.add(mesh(new T.PlaneGeometry(2*h,yw-yf),q.wall||mat({color:q.color||'#cfd6d2',roughness:.95}),[0,(yw+yf)/2,B]));
  const O=new T.Group();O.position.y=yf;G.add(O);q.build(O);S_.add(G)})}
export const sheetView=(D=420,H=6.4)=>({cam:[0,0,D],look:[0,0,0],focus:[0,0,0],fStop:900,fov:2*Math.atan(H/2/D)*180/Math.PI,backdrop:false,leaves:false});

// ---- table top: one wide board, long fine grain, knots and small cracks (plane, grain along x)
export function board(w=11,d=6.4,z=.3){const W_=2048,H=2048,kn=[[.09,.30,9],[.23,.74,11],[.47,.33,8],[.53,.56,14],[.72,.36,8],[.86,.22,15],[.46,.78,10],[.80,.86,20],[.34,.47,7],[.93,.62,10]];
 const bend=(x,y)=>{let q=y+16*S(x/W_*5+y/H*9)+8*S(x/W_*13+y/H*21);for(const [kx,ky,r] of kn){const dx=x-kx*W_,dy=y-ky*H;q+=(dy>=0?1:-1)*r*1.5*Math.exp(-(dx*dx)/(r*r*60)-A(dy)/(r*5))}return q};
 const ln=[...Array(420)].map((_,i)=>[i/420*H+rr(-4,4),rr(.04,.2),rr(1.5,6),R(),rr(-.4,.7),rr(.3,1.1)]);
 const cr=[...Array(26)].map(()=>[R()*W_,R()*H,rr(120,620)]),fl=[...Array(2600)].map(()=>[R()*W_,R()*H,rr(30,220),rr(1,3),rr(.03,.12)]);
 const draw=b=>(g,w,h)=>{g.fillStyle=b?'#a0a0a0':'#c2ae96';g.fillRect(0,0,w,h);if(!b)for(let i=0;i<70;i++){const x=R()*w,y=R()*h,r=rr(120,420),q=g.createRadialGradient(0,0,0,0,0,r);const c=['#d9c8b2','#a8967f','#cdb094'][i%3];q.addColorStop(0,c+'66');q.addColorStop(1,c+'00');g.save();g.translate(x,y);g.scale(2.6,.5);g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.restore()}
  for(const [y,a,l,q,s,e] of ln){g.strokeStyle=b?'#000':q<.72?'#7d6850':'#e6d8c4';g.globalAlpha=b?a*.7:a*1.3;g.lineWidth=l;g.beginPath();for(let x=Math.max(0,s*w);x<=Math.min(w,(s+e)*w);x+=16)g.lineTo(x,bend(x,y));g.stroke()}
  for(const [x,y,l,t,a] of fl){g.globalAlpha=a;g.fillStyle=b?'#000':'#6d5a45';g.fillRect(x,bend(x,y),l,t)}
  for(const [x,y,l] of cr){g.globalAlpha=b?.8:.5;g.strokeStyle=b?'#000':'#5c4735';for(let k=0;k<2;k++){g.lineWidth=4-k*2;g.beginPath();for(let i=k?.2*l:0;i<=(k?.8:1)*l;i+=16)g.lineTo(x+i,bend(x+i,y));g.stroke()}}
  for(const [kx,ky,r] of kn){const x=kx*w,y=ky*h,q=g.createRadialGradient(0,0,0,0,0,r*2.4);q.addColorStop(0,b?'#000':'#54402f');q.addColorStop(.25,b?'#222':'#8a6a4a');q.addColorStop(.7,b?'#777':'#ab8a64');q.addColorStop(1,(b?'#a0a0a0':'#b8966c')+'00');g.globalAlpha=.9;g.save();g.translate(x,y);g.scale(1.5,1);g.fillStyle=q;g.fillRect(-r*3,-r*3,r*6,r*6);g.restore()}g.globalAlpha=1};
 const n=normalFrom(W_,H,draw(1),.5),p=new T.PlaneGeometry(w,d);p.rotateX(-Math.PI/2);return mesh(p,mat({map:canvas(W_,H,draw(0)),normalMap:n,roughness:.58}),[0,0,z])}
// ---- shade with openings: strokes [from, to, width] are points in the room where the sun should land
export function openings(strokes,sun,at=[0,2,-2.6],dist=9){const D=V(...sun).normalize(),X=V(0,1,0).cross(D).normalize(),Y=D.clone().cross(X),O=V(...at),q=p=>{const v=V(...p).sub(O);return [v.dot(X),v.dot(Y)]};
 const w=10.4,h=9.1,cy=-.15,k=180,al=canvas(w*k,h*k,g=>{g.fillStyle='#fff';g.fillRect(0,0,w*k,h*k);g.fillStyle='#000';for(const [a,b,wd] of strokes){const [x0,y0]=q(a),[x1,y1]=q(b),px=(x0+x1)/2,py=(y0+y1)/2,l=Math.hypot(x1-x0,y1-y0)/2,t=Math.atan2(y1-y0,x1-x0);g.beginPath();for(let i=0;i<=60;i++){const u=i/60*TAU,ex=Math.cos(u)*l,ey=S(u)*wd/2*(1+.4*Math.cos(u))+.09*l*S(u*.5)*S(u*.5);const x=px+ex*Math.cos(t)-ey*S(t),y=py+ex*S(t)+ey*Math.cos(t);g.lineTo((x+w/2)*k,(h/2+cy-y)*k)}g.fill()}},false);
 const g=mesh(new T.PlaneGeometry(w,h).translate(0,cy,0),mat({color:'#8f9a92',roughness:1,side:T.DoubleSide,alphaMap:al,alphaTest:.5}));g.position.copy(O).addScaledVector(D,dist);g.setRotationFromMatrix(new T.Matrix4().makeBasis(X,Y,D));return g}

// ---- plaster mould: block with n flat sides and a round hollow (seen from above)
export function mould({r=1.2,h=1.1,n=8,hole=.62,deep=.9,m,seam=true}={}){const G=new T.Group(),P=[],I=[],K=96;const oct=a=>{const s=TAU/n,q=((a%s)+s)%s-s/2;return Math.min(r,r*Math.cos(s/2)/Math.cos(q)*1.0)};
 const rings=[[a=>oct(a),0],[a=>oct(a),h-.05],[a=>oct(a)-.05,h],[()=>hole+.03,h],[()=>hole,h-.03],[()=>hole*.97,h-deep*.5],[()=>hole*.8,h-deep*.92],[()=>.001,h-deep]];
 for(const [f,y] of rings)for(let i=0;i<=K*2;i++){const a=i/(K*2)*TAU,q=f(a);P.push(Math.cos(a)*q,y,S(a)*q)}const C=K*2+1;for(let j=0;j<rings.length-1;j++)for(let i=0;i<K*2;i++){const a=j*C+i;I.push(a,a+C,a+1,a+1,a+C,a+C+1)}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));const u=[];for(let i=0;i<P.length;i+=3)u.push(P[i]/3+.5+P[i+1]*.2,P[i+2]/3+.5);g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(I);g=g.toNonIndexed();g.computeVertexNormals();G.add(mesh(g,m));
 if(seam){const d=mat({color:'#3a291c',roughness:1});for(const s of[-1,1])G.add(mesh(new T.BoxGeometry(r-hole-.12,.012,.014),d,[s*(hole+(r-hole)/2-.02),h,0]))}return G}
export const plaster=(c='#d2bfa6',d='#7a5f48',k=1)=>mat({map:canvas(1024,1024,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<90*k;i++){const x=R()*w,y=R()*h,r=rr(20,160),q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,d+'38');q.addColorStop(1,d+'00');g.fillStyle=q;g.fillRect(0,0,w,h)}for(let i=0;i<1500*k;i++){g.fillStyle=`rgba(70,45,28,${R()*.45})`;g.beginPath();g.arc(R()*w,R()*h,rr(.6,3.4),0,7);g.fill()}}),roughness:.95,normalMap:stoneN(),side:T.DoubleSide});

// ---- broken dry clay: flat shards with a rough break, and crumbs
const h3=(x,y,z)=>S(x*3.1+y*5.3+z*2.2)*.5+S(x*7.7-z*6.1+y*3.7)*.3+S(x*17.3+z*13.9-y*11.1)*.2;
export function shard({w=3,d=2,h=.3,seed=1,m}={}){const N=420,L=16,P=[],I=[];const out=a=>{const s=seed*1.7,c=[0,1,2,3,4].map(i=>i/5*TAU+.55*S(s+i*2.3));let r=9;for(const q of c){const k=Math.cos(a-q);if(k>.05)r=Math.min(r,(.78+.2*S(s*3+q*4))/k)}return Math.min(r,1.12)*(1+.03*S(a*7+s)+.018*S(a*17+s*2)+.009*S(a*37+s)+.004*S(a*71))};
 const rings=[];for(let j=0;j<=L;j++){const t=j/L;rings.push([1+(-.05*t),t*h,j>L-2?.02:.05])}for(let j=1;j<=14;j++)rings.push([.95*(1-j/14),h,0]);
 for(const [k,y,j] of rings)for(let i=0;i<=N;i++){const a=i/N*TAU,r=out(a),x=Math.cos(a)*r*w/2*k,z=S(a)*r*d/2*k,q=j?(h3(x*1.6+seed,y*5,z*1.6)+.6*h3(x*4.3,y*9+seed,z*4.3))*j*1.5:0,b=y>=h?.03*h3(x*1.1,seed,z*1.1):0;P.push(x+Math.cos(a)*q,y+b,z+S(a)*q)}
 const C=N+1;for(let j=0;j<rings.length-1;j++)for(let i=0;i<N;i++){const a=j*C+i;I.push(a,a+C,a+1,a+1,a+C,a+C+1)}
 const g=new T.BufferGeometry(),u=[];g.setAttribute('position',new T.Float32BufferAttribute(P,3));for(let i=0;i<P.length;i+=3)u.push(P[i]/4+.5+P[i+1]*.3,P[i+2]/4+.5+P[i+1]*.4);g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(I);g.computeVertexNormals();return mesh(g,m)}
export function crumbs(n,place,m){const P=[],U=[];for(let k=0;k<n;k++){const [x,z,s]=place(k),b=new T.IcosahedronGeometry(1,s>.08?3:1).toNonIndexed(),p=b.attributes.position,r=R()*7,c=Math.cos(r),e=S(r),fy=rr(.45,.85);for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),q=s*(1+.45*h3(X*.9+k,Y*.9,Z*.9+k*2));P.push(x+(X*c-Z*e)*q,s*.35+Y*q*fy,z+(X*e+Z*c)*q);U.push(X*.2+k*.13,Z*.2+Y*.2)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.computeVertexNormals();return mesh(g,m)}
