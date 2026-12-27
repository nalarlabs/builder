// Skincare still life for ref-fjord-glass: 12 packs on a pale ice ground, wet stones, a misty lake, glass pipettes, stones and paper bags.
import { T, mat, mesh, SIZE, boot, canvas, normalFrom, noise, lathe, prof, R, rr, text, stoneN, RoundedBoxGeometry } from '../kit.js';
import { sky } from '../models/ref-low-light.js';
SIZE.product=[3600,900];SIZE.wide=[2240,1400];
const F='"Futura","Avenir Next",sans-serif',AV='"Avenir Next","Helvetica Neue",sans-serif',C=c=>new T.Color(c);
const BLUE='#557382',WHITE='#eef0f0',TEAL='#1f4350',TAUPE='#8c7d70';
const plastic=(c,r=.42)=>mat({color:c,roughness:r,clearcoat:.12,clearcoatRoughness:.4}),steel=()=>mat({color:'#cfd3d6',metalness:1,roughness:.16});
// label drawn in units of 1000 px per world unit; x0 = left edge of the words
const label=(g,x,y,u,ink,name,note,ml,one)=>{text(g,'NALAR',x,y,`700 ${u*1.15}px ${AV}`,ink,u*.02+'px');g.fillStyle=ink;g.fillRect(x,y+u*.38,u*.05,u*.62);
 name.forEach((n,i)=>text(g,n.toUpperCase(),x,y+u*1.75+i*u*.72,`700 ${u*.64}px ${AV}`,ink));const y2=y+u*1.75+name.length*u*.72+u*.55;note.forEach((n,i)=>text(g,n,x,y2+i*u*.5,`500 ${u*.42}px ${AV}`,ink));
 if(one){const y4=y2+note.length*u*.5+u*.55;text(g,ml,x,y4,`600 ${u*.4}px ${AV}`,ink);g.fillRect(x,y4+u*.16,u*3.9,u*.035);return}
 const y3=y2+note.length*u*.5+u*1.5;for(let i=0;i<3;i++)g.fillRect(x,y3+i*u*.62,u*3.9,u*.035);text(g,'Morning',x,y3-u*.14,`600 ${u*.36}px ${AV}`,ink);text(g,'Evening',x,y3+u*.48,`600 ${u*.36}px ${AV}`,ink);text(g,ml,x,y3+u*1.1,`500 ${u*.36}px ${AV}`,ink)};
const wrap=(r,h,y,u,ink,name,note,ml,o={})=>{const a=o.a||2.2,w=r*a,t=canvas(Math.round(w*1100),Math.round(h*1100),(g,W,H)=>label(g,W*(o.x??.27),u*1100*1.2,u*1100,ink,name,note,ml,o.one));const m=mesh(new T.CylinderGeometry(r+.004,r+.004,h,140,1,true,-a/2,a),mat({map:t,transparent:true,roughness:.45,side:T.DoubleSide}),[0,y+h/2,0]);m.material.castShadow=false;return m};
const grp=(...a)=>{const G=new T.Group();G.add(...a);return G},put=(S,o,x,y,z,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
function tube({c=BLUE,ink='#ffffff',name=['Daily','Cream'],note=['Light gel cream'],ml='100 ml',H=1.72,rb=.4,wide=.13,cap=c,u=.1}={}){const G=new T.Group(),N=220,M=150,pos=[],uv=[],idx=[];
 for(let j=0;j<=M;j++){const v=j/M,s=Math.min(1,v/.94),e=Math.pow(s,1.3);const rx=rb+wide*e+(v>.94?.012:0),rz=rb*Math.sqrt(Math.max(0,1-Math.pow(s,2.1)))+.014;
  for(let i=0;i<=N;i++){const q=i/N,a=q*Math.PI*2-Math.PI,cr=v>.945?.008*Math.sin(Math.sin(a)*rx*170):0;pos.push(Math.sin(a)*rx,v*H,Math.cos(a)*(rz+cr));uv.push(q,v)}}
 for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+N+1;idx.push(a,a+1,b,b,a+1,b+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const m=canvas(2048,2048,(k,w,h)=>{k.fillStyle=c;k.fillRect(0,0,w,h);const px=h/H,sx=w/(2*Math.PI*(rb+wide*.55));k.save();k.translate(w/2,0);k.scale(sx/px,1);label(k,-u*px*1.9,h*.24,u*px,ink,name,note,ml);k.restore()});
 const y=.24;G.add(mesh(g,mat({map:m,roughness:.4,clearcoat:.2,clearcoatRoughness:.35,side:T.DoubleSide}),[0,y,0]));
 G.add(mesh(lathe(prof([[0,0],[rb-.012,0,.05],[rb+.004,.225,.02],[0,.225]])),plastic(cap)));
 const n=mesh(new T.CylinderGeometry(.13,.13,.02,60,1,false),plastic(C(cap).offsetHSL(0,0,-.05).getStyle()),[0,.23,rb-.004],[Math.PI/2,0,0]);n.scale.set(1.15,1,.72);G.add(n);return G}
const cyl=(r,h,rad=.04,top=.03)=>lathe(prof([[0,0],[r,0,rad],[r,h,top],[0,h]]),200);
function foam({name=['Foam','Cleanser'],note=['Soft foam wash'],ml='150 ml',ink='#54646b'}={}){const c=plastic(WHITE,.34);return grp(mesh(lathe(prof([[0,0],[.285,0,.04],[.285,1.42,.07],[.2,1.47]]),200),c),mesh(cyl(.27,.17,.01,.02),c,[0,1.46,0]),mesh(cyl(.13,.34,.01,.03),c,[0,1.62,0]),mesh(new RoundedBoxGeometry(.2,.1,.32,6,.04),c,[0,1.92,.1]),
 mesh(lathe([...prof([[.268,0],[.268,.5,.06],[0,.51]]),...prof([[0,.49],[.25,.48,.05],[.25,0]])],160),mat({roughness:.04,transmission:1,ior:1.45,thickness:.05,color:0xffffff}),[0,1.64,0]),wrap(.285,1.2,.1,.074,ink,name,note,ml,{a:2,x:.22}))}
function dropper({c='#d84a78',c2='#f6d3dc',ink='#ffffff',name=['Rose','Serum'],note=['Thin, quick serum'],ml='30 ml'}={}){const r=.37,h=1.06,t=canvas(64,1024,(g,w,H)=>{const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,c);q.addColorStop(.66,c);q.addColorStop(1,c2);g.fillStyle=q;g.fillRect(0,0,w,H)});
 const pts=prof([[0,0],[r,0,.09],[r,h,.2],[.17,h+.07,.04],[.17,h+.14]],14),g=lathe(pts,200),uv=g.attributes.uv,p=g.attributes.position;for(let i=0;i<p.count;i++)uv.setY(i,Math.min(1,p.getY(i)/h));
 return grp(mesh(g,mat({map:t,color:'#ffffff',roughness:.32,clearcoat:.9,clearcoatRoughness:.12})),mesh(cyl(.19,.44,.015,.02),steel(),[0,h+.09,0]),mesh(cyl(.165,.42,.01,.07),steel(),[0,h+.535,0]),wrap(r,.92,.1,.082,ink,name,note,ml,{a:2,x:.24}))}
function jar({name=['Overnight','Paste'],note=['Thick cream'],ml='50 ml',ink='#4d7180'}={}){const r=.56;return grp(mesh(lathe([...prof([[0,0],[r,0,.08],[r,.56,.05],[r-.05,.58]]),...prof([[r-.07,.58],[r-.07,.12,.08],[0,.12]])],200),mat({color:0xffffff,roughness:.05,transmission:1,ior:1.48,thickness:.1})),mesh(lathe(prof([[0,.125],[r-.075,.125,.08],[r-.075,.57],[0,.57]]),200),plastic('#ece4d6',.6)),mesh(cyl(r+.008,.25,.015,.035),plastic(WHITE,.3),[0,.59,0]),
 (()=>{const a=2,w=r*a,t=canvas(Math.round(w*1100),520,(g,W,H)=>{text(g,'NALAR',W*.2,150,`700 118px ${AV}`,ink);g.fillStyle=ink;g.fillRect(W*.2,190,5,66);text(g,name.join(' ').toUpperCase(),W*.2,335,`700 74px ${AV}`,ink);text(g,note[0]+', '+ml,W*.2,410,`500 46px ${AV}`,ink)});const m=mesh(new T.CylinderGeometry(r+.004,r+.004,.472,140,1,true,-a/2,a),mat({map:t,transparent:true,roughness:.4,side:T.DoubleSide}),[0,.3,0]);m.material.castShadow=false;return m})())}
const stick=({c=BLUE,name=['Cool','Stick'],note=['For tired mornings'],ml='15 g',ink='#ffffff'}={})=>grp(mesh(cyl(.33,.62,.03,.02),plastic(c)),mesh(cyl(.35,.05,.015,.015),plastic(c),[0,.615,0]),mesh(cyl(.33,.62,.012,.05),plastic(c),[0,.66,0]),wrap(.33,1.14,.08,.078,ink,name,note,ml,{a:2.1,x:.22,one:1}));
const pump=({c=BLUE,name=['Gel','Cleanser'],note=['Clear gel wash'],ml='200 ml',ink='#ffffff'}={})=>{const w=plastic(WHITE,.3);return grp(mesh(lathe(prof([[0,0],[.31,0,.05],[.31,1.42,.1],[.17,1.46]]),200),plastic(c)),mesh(cyl(.17,.19,.01,.02),w,[0,1.45,0]),mesh(cyl(.06,.16,.01,.01),w,[0,1.63,0]),mesh(cyl(.15,.12,.02,.03),w,[0,1.77,0]),mesh(new RoundedBoxGeometry(.38,.075,.13,6,.03),w,[-.2,1.84,0]),wrap(.31,1.22,.12,.078,ink,name,note,ml,{a:2.1,x:.24}))};
const airless=({c=TEAL,h=1.08,ch=.52,r=.27,name=['Night','Serum'],note=['For after dark'],ml='30 ml',ink='#ffffff',band}={})=>{const G=grp(mesh(cyl(r,h,.02,.015),plastic(c,.3)),mesh(cyl(r-.004,ch,.01,.03),plastic(c,.3),[0,h+.015+(band?.13:0),0]),wrap(r,h-.05,.03,.07,ink,name,note,ml,{a:2.1,x:.22}));if(band)G.add(mesh(cyl(r-.002,.13,.008,.008),plastic(band,.35),[0,h+.008,0]));return G};
function sachet({name=['Sheet','Mask'],note=['One quiet evening'],ml='1 piece'}={}){const w=1.16,h=1.5,nu=200,nv=240,pos=[],uv=[],idx=[],b=(u,v)=>{const x=Math.min(u,1-u)*w,y=Math.min(v,1-v)*h,e=Math.min(1,Math.max(0,(Math.min(x,y)-.07)/.22));return .055*Math.sin(e*Math.PI/2)+(e>0?.010*Math.sin(u*13+v*9)*Math.sin(v*17-u*5)*e:0)+(Math.min(x,y)<.07?.0025*Math.sin((x<y?v*h:u*w)*330):0)};
 for(const s of[1,-1])for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv;pos.push((u-.5)*w,v*h,s*(.008+b(u,v)));uv.push(u,v)}const n=(nu+1)*(nv+1);for(const s of[0,1])for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=s*n+j*(nu+1)+i,c=a+nu+1;s?idx.push(a,c,a+1,c,c+1,a+1):idx.push(a,a+1,c,c,a+1,c+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const t=canvas(1160,1500,(k,W,H)=>{k.fillStyle='#c3c8cb';k.fillRect(0,0,W,H);label(k,150,290,112,'#3b505a',name,note,ml)});const G=grp(mesh(g,mat({map:t,metalness:.72,roughness:.34})));G.children[0].rotation.x=-.05;return G}
const lip=({c=BLUE}={})=>{const G=tube({c,H:1.05,rb:.15,wide:.035,u:.036,name:['Lip','Balm'],note:['Unscented'],ml:'10 ml'});G.children[2].visible=false;G.remove(G.children[2]);G.children[1].geometry=cyl(.15,.42,.02,.02);G.children[0].position.y=.42;return G};
// ---- stones
const hs=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)},n3=(x,y,z)=>{const a=Math.floor(x),b=Math.floor(y),c=Math.floor(z),f=t=>t*t*(3-2*t),u=f(x-a),v=f(y-b),w=f(z-c),L=(p,q,t)=>p+(q-p)*t;return L(L(L(hs(a,b,c),hs(a+1,b,c),u),L(hs(a,b+1,c),hs(a+1,b+1,c),u),v),L(L(hs(a,b,c+1),hs(a+1,b,c+1),u),L(hs(a,b+1,c+1),hs(a+1,b+1,c+1),u),v),w)*2-1},fbm=(x,y,z,o=4)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*n3(x,y,z);x=x*2.03+7;y=y*2.03+3;z=z*2.03+5;a*=.5}return s};
function stone([w,h,d],{c='#b79d84',c2,seed=1,rough=.72,wet=0,bump=.16,grain=.012}={}){const nu=420,nv=260,g=new T.SphereGeometry(1,nu,nv),p=g.attributes.position,col=new Float32Array(p.count*4),A=C(c),B=C(c2||C(c).offsetHSL(.01,-.04,-.16).getStyle()),q=new T.Color();
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const e=2.5,k=1/Math.pow(Math.pow(Math.abs(x),e)+Math.pow(Math.abs(y),e)+Math.pow(Math.abs(z),e),1/e);const f=1+bump*fbm(x*1.1+seed*9,y*1.1,z*1.1,4)+grain*fbm(x*14+seed,y*14,z*14,3);p.setXYZ(i,x*k*f*w,y*k*f*h,z*k*f*d);const t=Math.max(0,Math.min(1,.45+1.1*fbm(x*2.2+seed,y*4+x,z*2.2,5)+.5*fbm(x*22,y*22+seed,z*22,2)));q.copy(A).lerp(B,t);col.set([q.r,q.g,q.b,1],i*4)}
 g.setAttribute('color',new T.BufferAttribute(col,4));g.computeVertexNormals();g.computeBoundingBox();const m=mesh(g,mat({vertexColors:true,roughness:rough,clearcoat:wet,clearcoatRoughness:.16}));const G=new T.Group();m.position.y=-g.boundingBox.min.y;G.add(m);G.userData.top=g.boundingBox.max.y-g.boundingBox.min.y;return G}
// broken rock: a ball cut by random flat planes, then roughened, so it has faces and edges
function crag([w,h,d],{c='#c9beae',c2='#7d7468',seed=1,n=17}={}){const pl=[];for(let i=0;i<n;i++){const y=hs(seed,i,1)*2-1,a=hs(i,seed,2)*6.283,r=Math.sqrt(1-y*y);pl.push([Math.cos(a)*r,y,Math.sin(a)*r,.62+.3*hs(seed+i,3,i)])}
 const g=new T.SphereGeometry(1,900,600),p=g.attributes.position,col=new Float32Array(p.count*4),A=C(c),B=C(c2),q=new T.Color();
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);let r=1.05;const ux=x+.12*fbm(x*3+seed,y*3,z*3,3),uy=y+.12*fbm(x*3,y*3+seed,z*3,3),uz=z+.12*fbm(x*3,y*3,z*3+seed,3);for(const[a,b,e,k]of pl){const s=a*ux+b*uy+e*uz;if(s>.05)r=Math.min(r,k/s)}
  const cr=Math.pow(1-Math.abs(fbm(x*2.6+seed,y*2.6,z*2.6,4)),9);r*=1+.05*fbm(x*6+seed,y*6,z*6,5)+.018*fbm(x*30,y*30+seed,z*30,3)-.05*cr;p.setXYZ(i,x*r*w,y*r*h,z*r*d);
  const t=Math.max(0,Math.min(1,.3+.9*fbm(x*3+seed,y*3,z*3,5)+.7*fbm(x*26,y*26,z*26+seed,3)+.45*cr));q.copy(A).lerp(B,t);col.set([q.r,q.g,q.b,1],i*4)}
 g.setAttribute('color',new T.BufferAttribute(col,4));g.computeVertexNormals();return mesh(g,mat({vertexColors:true,roughness:.92}))}
const ripples=(w,d,f,o)=>{const g=new T.PlaneGeometry(w,d,700,Math.round(700*d/w));g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,f(p.getX(i),p.getZ(i)));g.computeVertexNormals();return mesh(g,mat(o))};
const lens=(r=.5)=>grp(mesh(lathe(prof([[0,-.03],[r-.04,-.03,.03],[r-.02,0,.02],[r-.04,.03,.03],[0,.05]],8),160),mat({color:0xffffff,roughness:.0,transmission:1,ior:1.5,thickness:.1}),[0,r,0],[Math.PI/2,0,0]),mesh(new T.TorusGeometry(r,.022,20,200),steel(),[0,r,0]));
const wet=m=>mat({color:'#ffffff',roughness:0,transmission:1,ior:1.33,thickness:.1,...m});
function bag(w,h,d,c='#6f8fae'){const m=mat({color:c,roughness:.78}),dk=mat({color:C(c).offsetHSL(0,0,-.12).getStyle(),roughness:.8,side:T.DoubleSide}),G=new T.Group();const t=canvas(Math.round(w*900),Math.round(h*900),(g,W,H)=>{g.fillStyle=c;g.fillRect(0,0,W,H);text(g,'NALAR',W*.3,H*.62,`700 ${W*.12}px ${AV}`,'#ffffff');g.fillStyle='#fff';g.fillRect(W*.3,H*.645,W*.007,H*.045)});
 const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h);s.lineTo(-w/2,h);s.lineTo(-w/2,0);const o=new T.Path();const hw=w*.17,hy=h*.86,hh=h*.035;o.moveTo(-hw,hy-hh);o.lineTo(hw,hy-hh);o.absarc(hw,hy,hh,-Math.PI/2,Math.PI/2);o.lineTo(-hw,hy+hh);o.absarc(-hw,hy,hh,Math.PI/2,Math.PI*1.5);s.holes.push(o);
 const g=new T.ExtrudeGeometry(s,{depth:.012,bevelEnabled:false,curveSegments:20}),uv=g.attributes.uv,p=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/w+.5,p.getY(i)/h);G.add(mesh(g,mat({map:t,roughness:.78}),[0,0,d/2]),mesh(g.clone(),m,[0,0,-d/2]));
 for(const x of[-1,1])G.add(mesh(new T.BoxGeometry(.012,h*.985,d),dk,[x*(w/2-.007),h*.49,0]));G.add(mesh(new T.BoxGeometry(w,.012,d),m,[0,.006,0]));return G}
const row={wall:'#cfd7dd',leaves:false,sun:[-1.15,1.9,1.5],sunPower:330,fill:.96,exposure:.82,cam:[0,3.4,40],look:[0,1.18,0],fov:4.75,fStop:22,seed:3};
const X=i=>(i-2.5)*2.2;
// ---- misty lake
const ridge=(g,w,h,y,amp,s,c1,c2,jag=1,floor=h)=>{const f=x=>y-amp*(.5+.5*fbm(x/w*3.1*s+s*7,s*3,1,3)*1.6)-amp*.18*jag*fbm(x/w*26*s,s,2,4);const q=g.createLinearGradient(0,y-amp*1.3,0,y+amp*.5);q.addColorStop(0,c1);q.addColorStop(1,c2);g.fillStyle=q;g.beginPath();g.moveTo(0,floor);for(let x=0;x<=w;x+=3)g.lineTo(x,f(x));g.lineTo(w,floor);g.fill();return f};
const mist=(g,w,y,n,sp,a,c='232,238,242')=>{for(let i=0;i<n;i++){const r=rr(70,300);g.save();g.translate(R()*w,y+rr(-sp,sp));g.scale(rr(2,4.6),.3);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,`rgba(${c},${rr(a*.3,a)})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.restore()}};
const pinesOn=(g,w,f,n,c,s0,s1)=>{for(let i=0;i<n;i++){const x=R()*w,y=f(x)+rr(0,26),k=rr(s0,s1);g.fillStyle=c[Math.floor(R()*c.length)];for(let j=0;j<16;j++){const t=j/16,b=(1-Math.pow(1-t,1.05))*k*.21*rr(.75,1.2);g.beginPath();g.moveTo(x,y-k+t*k-k*.03);g.lineTo(x+b,y-k+t*k+k*.085*rr(.7,1.2));g.lineTo(x+b*.2,y-k+t*k+k*.05);g.lineTo(x-b*.2,y-k+t*k+k*.05);g.lineTo(x-b,y-k+t*k+k*.085*rr(.7,1.2));g.fill()}g.fillRect(x-1.5,y-k*.95,3,k)}};
const lake=(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#5d86ad');q.addColorStop(.35,'#a9c1d4');q.addColorStop(.62,'#dfe6e9');q.addColorStop(1,'#e8e9e6');g.fillStyle=q;g.fillRect(0,0,w,h);mist(g,w,h*.3,120,h*.2,.32,'255,255,255');mist(g,w,h*.5,60,h*.08,.3,'255,250,244');
 ridge(g,w,h,h*.62,h*.15,1,'#7f97a8','#b9c7cf',1.5);mist(g,w,h*.62,90,h*.035,.4);ridge(g,w,h,h*.72,h*.17,1.7,'#4d6676','#93a6b0',1.6);mist(g,w,h*.71,120,h*.04,.42);const a=ridge(g,w,h,h*.82,h*.13,2.3,'#2f454d','#5b6f74',1.2);pinesOn(g,w,a,700,['#2b4044','#33494c','#263a3e'],22,60);mist(g,w,h*.8,110,h*.035,.4);
 const b=ridge(g,w,h,h*.93,h*.07,3.1,'#18282a','#1a2b2c',1);pinesOn(g,w,b,620,['#142123','#1a2a2a','#101b1d'],60,170);mist(g,w,h*.9,26,h*.02,.22)};
const water=(o,k=.5)=>{const n=normalFrom(1024,1024,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);for(let i=0;i<1500;i++){const x=R()*w,y=R()*h,l=rr(30,190);g.fillStyle=`rgba(${R()<.5?'0,0,0':'255,255,255'},${rr(.03,.12)})`;for(const X of [x,x-w]){g.beginPath();g.ellipse(X,y,l,rr(2,7),0,0,7);g.fill()}}g.filter='blur(3px)';g.drawImage(g.canvas,0,0);g.filter='none'},1.1);n.wrapS=n.wrapT=T.RepeatWrapping;n.repeat.set(9,16);return mesh(new T.PlaneGeometry(120,60),mat({roughness:.05,normalMap:n,normalScale:new T.Vector2(k,k),...o}),[0,0,-14],[-Math.PI/2,0,0])};
// one shared material: more than about 18 materials in a scene renders black
const BUB=mat({color:0xffffff,roughness:0,transmission:1,ior:.72,thickness:.1});
const pip=(L=9,r=.42,fill=5,c='#c9d08a')=>{const G=new T.Group(),gl=mat({color:0xffffff,roughness:.0,transmission:1,ior:1.5,attenuationColor:C('#c4d3c4'),attenuationDistance:2.2,thickness:.1});
 G.add(mesh(lathe([...prof([[.07,0],[.13,0,.03],[.2,.42,.14],[r,1.15,.34],[r,L]],16),...prof([[r-.07,L],[r-.07,1.2,.3],[.13,.46,.12],[.055,0]],16)],200),gl));G.add(mesh(lathe([...prof([[0,.02],[.05,.02],[.122,.47,.1],[r-.075,1.22,.28],[r-.075,fill]],14),[0,fill]],200),mat({roughness:0,transmission:1,ior:1.4,attenuationColor:C(c),attenuationDistance:1.5,thickness:1})));
 for(let i=0;i<9;i++){const b=mesh(new T.SphereGeometry(rr(.03,.12),30,20),BUB,[rr(-.2,.2),rr(1.6,fill-.2),rr(-.1,.2)]);G.add(b)}return G};
const drop=(r,c='#d3da9a')=>{const p=[];for(let i=0;i<=60;i++){const t=i/60*Math.PI,y=-Math.cos(t);p.push([Math.sin(t)*r*(y>0?Math.pow(1-y*.6,1.2):1),y>0?y*r*1.9:y*r])}return mesh(lathe(p),mat({roughness:0,transmission:1,ior:1.42,attenuationColor:C(c),attenuationDistance:.7,thickness:1}))};
// ---- glass pipettes
const glass=()=>mat({color:0xffffff,roughness:0,transmission:1,ior:1.47,attenuationColor:C('#cdd2a4'),attenuationDistance:4.2,thickness:1});
// r = radius, fill = height of the liquid, lean = angle, so the liquid stays level. The end is a rounded bulb on a short neck, with a drop.
const pipette=(m,r,fill,lean,L=9)=>{const G=new T.Group();
 G.add(mesh(lathe([...prof([[0,-.1],[r*.42,-.1,r*.4],[r*.5,r*.62,.12],[r*.45,r*.9,.1],[r*.74,r*1.2,.1],[r,r*2.2,r*.7],[r,L,.05],[0,L]],14)],128),m));
 const g=lathe(prof([[0,L-.12],[r*.74,L-.12,.05],[r*.74,fill,r*.5],[0,fill-r*.16]],14),128),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),k=Math.max(0,1-(y-fill)/2.4);p.setY(i,y+p.getX(i)*Math.tan(lean)*k*1.35)}g.computeVertexNormals();G.add(mesh(g,AIR));
 for(let i=0;i<5;i++)G.add(mesh(new T.SphereGeometry(rr(.03,.075),16,12),AIR,[rr(-.4,.4)*r,rr(r*2.2,fill-r),rr(-.3,.3)*r]));return G};
const AIR=mat({color:0xffffff,roughness:0,transmission:1,ior:1/1.47,thickness:1});
const pipes={wall:'#a19f9a',leaves:false,sun:[-.25,1.5,1.7],sunPower:130,fill:.98,exposure:.86,fStop:8,focus:[0,8.6,.5],seed:17,bounces:10};
const cards=S=>{const k=mat({color:'#101413',roughness:1,side:T.DoubleSide}),w=mat({color:'#ffffff',roughness:1,emissive:'#ffffff',emissiveIntensity:2.2,side:T.DoubleSide});for(const s of[-1,1]){S.add(mesh(new T.PlaneGeometry(5,26),k,[s*5.5,9,1.9],[0,Math.PI/2,0]),mesh(new T.PlaneGeometry(1.1,20),w,[s*4.9,9,5.6],[0,s*-1.0,0]))}};
// each pipette: [tip x, tip y, lean, radius, liquid height]
const pair=(S,[x1,y1,a1,r1,f1],[x2,y2,a2,r2,f2])=>{const m=glass(),a=pipette(m,r1,f1,a1),b=pipette(m,r2,f2,a2);a.rotation.z=-a1;a.position.set(x1,y1,.6);b.rotation.z=-a2;b.position.set(x2,y2,-.8);S.add(a,b)};
const SCENES={
 'ref-fjord-glass-1':{...row,build(S){[tube(),foam(),dropper(),dropper({c:'#24478f',c2:'#dbe4f2',name:['Lake','Serum'],note:['Rich, slow serum']}),jar(),stick()].forEach((o,i)=>put(S,o,X(i),0,0,.0))}},
 'ref-fjord-glass-2':{...row,seed:5,build(S){[pump(),airless({h:1.16}),sachet(),tube({c:WHITE,ink:'#54646b',name:['Balance','Cream'],note:['Everyday cream'],ml:'50 ml'}),lip(),airless({c:TAUPE,h:1.12,ch:.5,r:.27,band:'#d08a2c',name:['Day','Fluid'],note:['Light day cream'],ml:'50 ml'})].forEach((o,i)=>put(S,o,X(i),0,0))}},
 // opening: tube resting against wet stones at the edge of still water, grey-blue wall
 'ref-fjord-glass-hero-wide':{wall:'#a9b2bf',leaves:false,sun:[-1.3,1.35,1.5],sunPower:560,fill:.8,exposure:.8,cam:[0,1.9,13],look:[0,1.72,0],fov:21,fStop:5,focus:[1.6,1.6,.6],seed:9,build(S){
  const A=stone([1.55,.5,1.15],{c:'#8f7a68',seed:2,wet:.5,rough:.5}),B=stone([.92,1.15,.7],{c:'#b89f88',seed:5}),D=stone([.62,.27,.5],{c:'#5d6468',seed:8,wet:.7,rough:.4}),E=stone([.34,.17,.3],{c:'#cfc4b6',seed:11});
  put(S,A,1.85,-.12,-.1,.3);put(S,B,2.75,.66,-.45,.5);put(S,D,.55,-.12,1.05,.2);put(S,E,3.45,-.06,1.0,.6);
  const t=tube({name:['Daily','Cream']});t.scale.setScalar(1.18);t.rotation.set(-.1,-.12,-.2);t.position.set(1.42,.83,.35);S.add(t);
  S.add(ripples(26,9,(x,z)=>{const r=Math.hypot(x-.6,z-1.3);return .015+.012*Math.sin(r*9)*Math.exp(-r*.55)+.006*Math.sin(x*2.1+z*3.3)+.004*Math.sin(x*5-z*4)},{color:'#8e9aa8',roughness:.04,clearcoat:1,clearcoatRoughness:.02}))}},
 'ref-fjord-glass-lake-wide':{wall:'#8fa3ad',backdrop:false,leaves:false,sun:[-.6,1.2,.8],sunPower:60,fill:.5,exposure:.92,cam:[0,2.1,10],look:[0,2.3,-10],fov:36,fStop:14,focus:[0,2,-20],seed:21,bounces:4,build(S){S.add(sky(lake,.95,[84,38],[0,17.6,-42],[4096,1853]),water({color:'#0c1518'},.34));
  for(const[x,z,w,h,s]of[[-3.6,3.4,.9,.34,3],[-2.4,4.1,.5,.2,5],[3.5,2.6,1.2,.4,7],[2.5,4,.4,.16,9],[.4,1.2,.5,.12,12]])put(S,stone([w,h,w*.8],{c:'#4d5356',seed:s,wet:.6,rough:.45}),x,-h*.7,z,s)}},
 // two pictures in one: left stones, bottle and lens under a pale sky; right paper bags and packs on warm stone
 'ref-fjord-glass-pair-wide':{wall:'#c3d1dc',leaves:false,sun:[-1.2,1.1,1.5],sunPower:640,fill:.66,exposure:.8,cam:[0,2.0,17],look:[0,1.85,0],fov:17,fStop:7,focus:[-1,1.8,.6],seed:14,build(S){
  const a=stone([1.35,.62,.95],{c:'#4a3526',c2:'#1f1712',seed:4,wet:.35,rough:.5}),b=stone([1.1,.52,.8],{c:'#d9b79a',c2:'#b98c6b',seed:7}),c=stone([.62,.3,.5],{c:'#7f8c90',seed:3});
  put(S,a,-2.05,-.1,0,.2);put(S,b,-2.2,1.04,-.05,1.2);put(S,c,-2.62,2.02,0,.4);
  const d=dropper({c:'#1d5563',c2:'#3d7f8d',name:['Teal','Serum'],note:['Thin, quick serum']});put(S,d,-1.62,2.0,.12,.12,.82);put(S,lens(.52),-1.35,1.92,.72,.16);
  const p=stone([1.75,.5,1.1],{c:'#c79f7f',c2:'#a87c5c',seed:15});put(S,p,2.1,-.1,-.1,.1);
  const h=.86;put(S,bag(1.12,1.5,.42,'#6485a8'),1.72,h,-.25,.22);put(S,bag(.8,1.02,.34,'#7c9bba'),2.62,h-.03,.12,-.2);put(S,tube({}),1.35,h-.02,.62,.1,.44);put(S,foam({}),2.02,h-.02,.62,-.08,.42)}},
 // two hollow glass pipettes crossing in front of a warm grey wall. Glass and liquid are one closed shape with an air space above the liquid; dark and white cards beside the frame draw the rims.
 'ref-fjord-glass-pipette-wide':{...pipes,cam:[0,9,15],look:[0,9,0],fov:21,build(S){cards(S);pair(S,[-.59,7.7,.42,.6,2.45],[.84,6.85,-.31,.55,4.5])}},
 get 'ref-fjord-glass-pipette-tall'(){SIZE.hero=[1040,2240];return{...pipes,cam:[0,9,15],look:[0,8.1,0],fov:34,build(S){cards(S);pair(S,[-.55,7.05,.4,.52,2.7],[.8,6.2,-.34,.48,5.1])}}},
 // phone opening: the same tube on a tall pile of wet stones that reaches the water at the bottom edge
 get 'ref-fjord-glass-hero-tall'(){SIZE.hero=[1000,3240];return{wall:'#a9b2bf',leaves:false,sun:[-1.3,1.35,1.5],sunPower:560,fill:.8,exposure:.8,cam:[0,4.5,15],look:[0,2.72,0],fov:33.4,fStop:9,focus:[0,3,1],seed:9,build(S){
  put(S,stone([1.95,1.12,1.3],{c:'#5b5f61',c2:'#33393d',seed:8,wet:.7,rough:.42}),-.25,-.15,.1,.25);
  put(S,stone([1.6,.86,1.1],{c:'#8f7a68',seed:2,wet:.5,rough:.5}),.22,1.95,0,.3);
  put(S,stone([.86,1.2,.6],{c:'#b89f88',seed:5}),.86,3.45,-.5,.5);
  put(S,stone([.62,.3,.5],{c:'#cfc4b6',seed:11}),1.12,-.1,1.75,.6);put(S,stone([.8,.36,.6],{c:'#7d6a5a',seed:21,wet:.7,rough:.4}),-1.05,-.14,2.15,.2);put(S,stone([.4,.18,.34],{c:'#4d5356',seed:31,wet:.7,rough:.4}),.25,-.07,2.55,.9);put(S,stone([.24,.12,.2],{c:'#b89f88',seed:41,wet:.5}),.72,-.05,3.0,.4);
  const t=tube({name:['Daily','Cream']});t.scale.setScalar(1.12);t.rotation.set(-.08,-.1,-.17);t.position.set(-.42,3.62,.5);S.add(t);
  S.add(ripples(16,14,(x,z)=>{const r=Math.hypot(x-.2,z-2.4);return .02+.016*Math.sin(r*9)*Math.exp(-r*.45)+.008*Math.sin(x*2.1+z*3.3)+.005*Math.sin(x*5-z*4)},{color:'#7f8c9a',roughness:.04,clearcoat:1,clearcoatRoughness:.02}))}}},
 // about page: pale broken rock in a hard low light, almost black around it
 get 'ref-fjord-glass-rock-tall'(){SIZE.hero=[1400,1898];return{wall:'#0b1214',leaves:false,sun:[-1.5,1.5,.75],sunPower:900,fill:.035,exposure:.8,cam:[0,2.6,15],look:[0,2.2,0],fov:25,fStop:11,focus:[0,1.8,1],seed:19,build(S){
  const P=(z,o,x,y,k,r=[0,0,0])=>{const m=crag(z,o);m.position.set(x,y,k);m.rotation.set(...r);S.add(m)};
  P([1.15,1.6,1.0],{seed:4},.35,1.5,.2,[.1,.4,-.28]);P([.95,.7,.8],{seed:9,c:'#bdb2a3'},-1.65,.72,.7,[0,.8,.2]);P([.8,.62,.7],{seed:13},1.95,.5,1.1,[.2,1.4,-.1]);P([.55,.42,.5],{seed:17,c:'#a89c8c'},-.55,.3,1.9,[.1,.3,.1]);P([.32,.24,.3],{seed:23},.75,.18,2.3,[0,2,0]);
  P([1.7,1.5,1],{seed:31,c:'#5c564e',c2:'#2c2a27'},-2.3,1.25,-1.5,[0,.4,.3]);P([1.6,1.9,1],{seed:37,c:'#4f4a44',c2:'#262422'},2.35,1.5,-1.9,[0,1.1,-.2]);P([4.6,.5,3.2],{seed:41,c:'#6a635a',c2:'#2c2925'},.2,-.12,1.6,[0,.3,0]);P([.9,.4,.6],{seed:47,c:'#8f8578'},-1.5,.22,2.9,[0,.4,.1]);P([.7,.35,.5],{seed:53,c:'#a0968a'},1.9,.2,3.1,[0,1,0])}}},
 // pale powder thrown across a warm grey slab, seen from above
 'ref-fjord-glass-powder-wide':{wall:'#a5a29b',backdrop:false,leaves:false,sun:[-1.6,1.15,-.7],sunPower:520,fill:.62,exposure:.78,cam:[.45,10.2,-.39],look:[.45,0,-.4],fov:26,fStop:14,focus:[0,0,0],seed:33,build(S){
  const t=canvas(2240,1400,(g,w,h)=>{g.fillStyle='#a9a69f';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=`rgba(${R()<.5?'120,116,108':'205,202,194'},${rr(.01,.05)})`;g.beginPath();g.ellipse(R()*w,R()*h,rr(30,220),rr(20,120),R()*3,0,7);g.fill()}
   for(let i=0;i<26000;i++){const a=R()*7,d=Math.pow(R(),1.5)*w*.6,x=w*.56+Math.cos(a)*d,y=h*.46+Math.sin(a)*d;g.fillStyle=`rgba(196,168,136,${rr(.15,.6)*Math.exp(-d/w*2.2)})`;g.beginPath();g.arc(x,y,rr(.6,3),0,7);g.fill()}});
  S.add(mesh(new T.PlaneGeometry(12,7.5),mat({map:t,roughness:.9,normalMap:stoneN()}),[0,0,0],[-Math.PI/2,0,0]));
  const crumb=(list,c,det)=>{const b=new T.IcosahedronGeometry(1,det),bp=b.attributes.position,n=bp.count,pos=new Float32Array(list.length*n*3);list.forEach(([x,y,z,r],k)=>{const s=R()*99,q=new T.Euler(R()*6,R()*6,R()*6),v=new T.Vector3(),sx=rr(.7,1.3),sz=rr(.7,1.3);for(let i=0;i<n;i++){v.fromBufferAttribute(bp,i);v.multiplyScalar(r*(1+.7*n3(v.x*1.7+s,v.y*1.7,v.z*1.7)));v.x*=sx;v.z*=sz;v.applyEuler(q);pos.set([v.x+x,v.y+y,v.z+z],(k*n+i)*3)}});
   const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.computeVertexNormals();S.add(mesh(g,c))};
  const m1=mat({color:'#d0ae8b',roughness:.95}),m2=mat({color:'#c09b78',roughness:.95}),X=.75,Z=-.55,A=[],B=[],D=[];
  // the heap: a ragged drift, thickest at the top, running down and out in tongues
  const heap=(x,z)=>{const a=Math.atan2(z,x*1.15),d=Math.hypot(x*1.15,z>0?z*.72:z),edge=.72+.5*fbm(Math.cos(a)*1.9+4,Math.sin(a)*1.9,2,4)*1.7+.12*n3(a*9,3,1);const t=1-d/edge;return t<=0?-.02:.42*Math.pow(t,.8)*(.55+.9*Math.abs(fbm(x*2.3+3,z*2.3,5,4)))+.05*fbm(x*17,z*17,2,3)+.012*fbm(x*60,z*60,9,2)};
  const g=new T.PlaneGeometry(4.4,4.4,460,460);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,heap(p.getX(i),p.getZ(i)));g.computeVertexNormals();S.add(mesh(g,m1,[X,0,Z]));
  for(let i=0;i<9500;i++){const ray=Math.floor(R()*23)/23*6.283+rr(-.1,.1)+(R()<.5?rr(-3,3):0),k=Math.pow(R(),2.3),d=.45+k*5.6,r=(R()<.03?rr(.022,.06):rr(.005,.019))*(1+.6*Math.exp(-d)),x=Math.cos(ray)*d*1.02,z=Math.sin(ray)*d*.88,y=Math.max(0,heap(x,z))+r*.55;(r>.022?D:R()<.6?A:B).push([X+x,y,Z+z,r])}
  for(let i=0;i<2600;i++){const x=rr(-1.3,1.3),z=rr(-1.2,1.7),h=heap(x,z);if(h>0)(R()<.5?A:B).push([X+x,h,Z+z,rr(.008,.032)])}
  // a thick burst close around the heap, so the powder fills the picture from top to bottom
  for(let i=0;i<8200;i++){const ray=Math.floor(R()*17)/17*6.283+rr(-.16,.16),d=.5+Math.pow(R(),1.5)*2.1,r=(R()<.05?rr(.024,.058):rr(.006,.022))*(1.15-.25*d),x=Math.cos(ray)*d*.8,z=Math.sin(ray)*d*1.05,y=Math.max(0,heap(x,z))+r*.5;(r>.028?D:R()<.6?A:B).push([X+x,y,Z+z,r])}
  crumb(A,m1,0);crumb(B,m2,0);crumb(D,m1,2)}}
};
// ---- second round: gift bags, a bag handle, cream on glass, dunes, water beads, three small packs. One light for the pale ones.
const ICE={wall:'#d3dade',leaves:false,sun:[-1.15,1.7,1.5],sunPower:420,fill:.86,exposure:.8};
const more={
 get 'ref-fjord-glass-gift-tall'(){SIZE.hero=[1900,1820];return{...ICE,cam:[0,1.9,17],look:[0,1.02,0],fov:11.6,fStop:9,focus:[0,1,.4],seed:41,build(S){
  put(S,bag(1.12,1.5,.42,'#6485a8'),-.42,0,-.35,.2);put(S,bag(.8,1.02,.34,'#86a4c2'),.62,0,.28,-.2);
  S.add(mesh(new RoundedBoxGeometry(.46,.62,.012,3,.005),mat({color:'#f3f1ec',roughness:.8}),[.02,.29,.62],[-.24,.16,0]))}}},
 get 'ref-fjord-glass-handle-tall'(){SIZE.hero=[900,1216];return{...ICE,wall:'#e2e6ea',sun:[-1.5,1.3,1.1],sunPower:560,cam:[-1.5,3.1,7],look:[.02,1.33,.1],fov:8.6,fStop:4,focus:[0,1.35,.25],seed:42,build(S){
  put(S,bag(1.12,1.5,.42,'#6485a8'),0,0,0,.1);put(S,bag(1.12,1.5,.42,'#8fadca'),.5,0,-.95,-.3)}}},
 // a thick stroke of cream on blue-grey glass, from above
 get 'ref-fjord-glass-cream-tall'(){SIZE.hero=[1400,1750];return{wall:'#8fa5b1',backdrop:false,leaves:false,sun:[-1.7,1.0,-.9],sunPower:520,fill:.62,exposure:.8,cam:[0,10,.01],look:[0,0,0],fov:26,fStop:11,focus:[0,.1,0],seed:43,build(S){
  S.add(mesh(new T.PlaneGeometry(12,12),mat({color:'#7e97a5',roughness:.3,clearcoat:.5,clearcoatRoughness:.2}),[0,0,0],[-Math.PI/2,0,0]));
  const stroke=(pts,w,hgt,sd)=>{const cv=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[0],0,p[1]))),N=900,M=260,pos=[],idx=[];
   for(let i=0;i<=N;i++){const s=i/N,p=cv.getPoint(s),t=cv.getTangent(s),nx=-t.z,nz=t.x;
    const end=Math.min(1,Math.sqrt(Math.max(0,s/.07)))*Math.pow(Math.min(1,Math.max(0,(1-s)/.2)),.55),W=w*(.82+.3*fbm(s*5+sd,2,1,3))*(.35+.65*end);
    for(let j=0;j<=M;j++){const q=j/M*2-1,e=Math.pow(Math.max(0,1-Math.pow(Math.abs(q),5)),.55),lip=Math.exp(-Math.pow((Math.abs(q)-.78)/.15,2)),r=fbm(q*3.1+sd*3,s*2.2,3,2)+.16*n3(q*9+sd,s*1.8,8);
     const pile=Math.exp(-Math.pow((s-.12)/.1,2)),y=hgt*e*end*(.34+.5*lip*(.7+.6*n3(s*9,q>0?3:9,sd))+.62*r+pile*(1.2+1.3*fbm(q*1.8+sd,s*11,5,2)));
     const jag=W*(1+.02*n3(s*22,q>0?5:11,sd)+.08*n3(s*7,q>0?6:12,sd));pos.push(p.x+nx*q*jag,Math.max(-.02,y)-.004,p.z+nz*q*jag)}}
   for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j,b=a+M+1;idx.push(a,a+1,b,b,a+1,b+1)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g};
  S.add(mesh(stroke([[-1.35,-2.2],[.2,-1.5],[.75,-.1],[-.1,1.3],[-.9,2.4]],.82,.42,2),mat({color:'#faf9f7',roughness:.3,clearcoat:.35,clearcoatRoughness:.25,side:T.DoubleSide})))}}},
 // sand ripples in the last low light
 'ref-fjord-glass-dune-wide':{wall:'#3a2115',backdrop:false,leaves:false,sun:[-1.6,.4,-.75],sunPower:600,fill:.1,exposure:.8,cam:[0,4.6,7],look:[0,0,.2],fov:32,fStop:8,focus:[0,0,.6],seed:44,bounces:4,build(S){
  const big=(x,z)=>1.0*fbm(x*.16+3,z*.2+1,2,3)+.5*Math.exp(-Math.pow((z+5+x*.25)/2.6,2));
  const f=(x,z)=>{const wob=1.5*fbm(x*.28,z*.35,4,3),u=(z*1.05+x*.32+wob)*2.3,t=u-Math.floor(u),k=.55+.6*n3(x*.5,z*.6,7);return big(x,z)+.085*k*(t<.7?t/.7:(1-t)/.3)+.004*fbm(x*9,z*9,1,2)};
  const g=new T.PlaneGeometry(22,16,1500,1100);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,f(p.getX(i),p.getZ(i)-2));g.computeVertexNormals();
  const n=stoneN();n.wrapS=n.wrapT=T.RepeatWrapping;n.repeat.set(9,7);S.add(mesh(g,mat({color:'#a4663e',roughness:.95,normalMap:n}),[0,0,-2]));
  for(const[x,z,r,s]of[[2.1,2.0,.2,3],[2.55,1.6,.1,5],[-1.2,-.6,.13,9],[3.6,-.4,.24,12]])put(S,stone([r*1.3,r*.8,r],{c:'#7a5a48',seed:s}),x,big(x,z)-.02,z,s)}},
 // water beads on dark blue
 get 'ref-fjord-glass-beads-tall'(){SIZE.hero=[1100,1484];return{wall:'#33505f',backdrop:false,leaves:false,sun:[-1.4,1.2,-1.1],sunPower:620,fill:.8,exposure:.8,cam:[0,9,1.6],look:[0,0,0],fov:18,fStop:7,focus:[0,.1,0],seed:45,build(S){
  const t=canvas(1024,1400,(g,w,h)=>{const q=g.createLinearGradient(0,0,w*.6,h);q.addColorStop(0,'#5f8496');q.addColorStop(.5,'#2f5262');q.addColorStop(1,'#152f3a');g.fillStyle=q;g.fillRect(0,0,w,h)});
  S.add(mesh(new T.PlaneGeometry(3.6,4.9),mat({map:t,roughness:.38}),[0,0,0],[-Math.PI/2,0,0]));
  const gm=mat({color:0xffffff,roughness:0,transmission:1,ior:1.36,thickness:.2}),L=[];let k=0;while(L.length<130&&k++<9000){const r=L.length<7?rr(.22,.38):L.length<32?rr(.08,.17):rr(.02,.06),x=rr(-1.5,1.5),z=rr(-2,2);if(L.every(q=>Math.hypot(q[0]-x,q[1]-z)>q[2]+r+.03))L.push([x,z,r])}
  for(const[x,z,r]of L){const g=new T.SphereGeometry(1,r>.07?120:40,r>.07?70:24),p=g.attributes.position,s=R()*50;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i),f=1+.13*n3(a*1.3+s,1,c*1.3);p.setXYZ(i,a*r*f,b*r*(b<0?.12:.52),c*r*f)}g.computeVertexNormals();S.add(mesh(g,gm,[x,r*.125,z]))}}}},
 // three small sizes and the bag they come in
 get 'ref-fjord-glass-small-tall'(){SIZE.hero=[1900,1820];return{...ICE,cam:[0,1.7,17],look:[0,.92,0],fov:10.8,fStop:9,focus:[0,.8,.4],seed:46,build(S){
  const b=bag(1.3,1.62,.44,'#6485a8');b.children[0].material=b.children[1].material;put(S,b,.05,0,-.75,.08);put(S,foam({}),-.66,0,.25,.1,.52);put(S,dropper(),.02,0,.5,.03,.54);put(S,tube({}),.66,0,.3,-.1,.54)}}}
};
Object.defineProperties(SCENES,Object.getOwnPropertyDescriptors(more));
boot(SCENES);
// glass is slow: draw it in small tiles and wait for each, so the graphics chip is never busy too long and gives up
{const go=window.start;window.start=async(n,s)=>{await go(n,s);if(!/pipette/.test(n))return;const p=window.p,g=window.r.getContext(),f=p.renderSample.bind(p),b=new Uint8Array(4);window.r.domElement.addEventListener('webglcontextlost',()=>console.error('context lost after',p.samples));p.tiles.set(8,6);p.renderSample=()=>{for(let i=0;i<6;i++){f();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,b)}}}}
