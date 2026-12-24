// Rooms with tiles for the reference page "tilelibrary": bath, kitchen, pool, hall, facade, basin, installing.
import { T, RoundedBoxGeometry, mat, mesh, lathe, prof, canvas, normalFrom, noise, R, rr, boot } from '../kit.js';
import { floor, plasterMat, merge, M4, pipe } from '../models/home-extra.js';
import { shade, cloud } from '../models/home.js';
import { terrazzo, marble, slab, stamp, softbox, at, group, timber } from '../models/c-new.js';
const PI=Math.PI,box=(w,h,d,m,p,r)=>mesh(new T.BoxGeometry(w,h,d),m,p,r),rbox=(w,h,d,m,p,r,q=.02)=>mesh(new RoundedBoxGeometry(w,h,d,3,q),m,p,r);
const metal=(c='#c4c0b8',r=.22)=>mat({color:c,metalness:1,roughness:r}),plain=(c,r=.9)=>mat({color:c,roughness:r,side:T.DoubleSide});
const glazeN=()=>normalFrom(512,512,(g,w,h)=>{noise(g,w,h,[[60,40,120,.3],[200,8,30,.12]]);g.filter='blur(6px)';g.drawImage(g.canvas,0,0);g.filter='none'},1.6);
const clayN=()=>normalFrom(512,512,(g,w,h)=>noise(g,w,h,[[4000,1,3,.3],[200,6,20,.12]]),1);
const tones=(c,v=[0,.07,-.07,.13,-.13],o={})=>{const n=o.clay?clayN():glazeN();return v.map(k=>mat({map:canvas(256,256,(g,w,h)=>{g.fillStyle=shade(c,k);g.fillRect(0,0,w,h);cloud(g,w,h,10,[shade(c,k+.12),shade(c,k-.12)],30,110,.3)}),normalMap:n,roughness:o.clay?.62:.16,clearcoat:o.clay?0:.8,clearcoatRoughness:.12}))};
// a field of tiles in the XY plane, lower left corner at 0,0, face towards +z
function field(w,h,tw,th,ms,{gap=.02,grout='#cfc6b8',t=.05,wob=.004,off=0,round=.012}={}){const L=ms.map(()=>[]),nx=Math.ceil(w/tw-.05),ny=Math.ceil(h/th-.05);
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)L[Math.floor(R()*ms.length)].push(M4([(i+.5+(j%2)*off)*tw,(j+.5)*th,rr(-wob,wob)],[rr(-wob,wob)*2,rr(-wob,wob)*2,0]));
 const g=new RoundedBoxGeometry(tw-gap,th-gap,t,1,round),G=group(ms.map((m,i)=>L[i].length&&mesh(merge(g,L[i]),m)));G.add(mesh(new T.PlaneGeometry(nx*tw,ny*th),plain(grout),[nx*tw/2,ny*th/2,t*.28]));return G}
function leafy(n=26,h=1.5,c='#4d8247'){const G=new T.Group(),s=new T.Shape();s.moveTo(0,0);s.bezierCurveTo(.2,.18,.62,.17,1,0);s.bezierCurveTo(.62,-.17,.2,-.18,0,0);const g=new T.ShapeGeometry(s,10),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,-.28*x*x+Math.abs(p.getY(i))*.3)}g.computeVertexNormals();
 const ms=[0,.12,-.12].map(k=>mat({color:shade(c,k),roughness:.42,side:T.DoubleSide})),st=mat({color:shade(c,-.1),roughness:.6});for(let i=0;i<n;i++){const a=i*2.4,q=(i+1)/n,y=h*(.25+.75*q),l=rr(.5,.85)*h*.55,x=Math.cos(a)*.08*h,z=Math.sin(a)*.08*h,ex=Math.cos(a)*(.18+.35*(1-q))*h,ez=Math.sin(a)*(.18+.35*(1-q))*h;
  G.add(mesh(pipe([[0,0,0],[x,y*.6,z],[ex,y,ez]],()=>.012*h,10,6),st));const m=mesh(g,ms[i%3],[ex,y,ez]);m.rotation.set(0,-a,rr(-.2,.5),'YZX');m.scale.setScalar(l);G.add(m)}return G}
const base={backdrop:false,leaves:false,fov:26,bounces:7};
const TERRA='#b0613a',CREAM='#cfc3b0';

boot({
'ref-tile-library-bath-wide':{...base,wall:'#d8cbb8',cam:[.1,2.5,9.3],look:[.1,2.32,0],focus:[.2,1.4,-.4],sun:[-1.2,1.25,1.3],sunPower:620,fill:.5,exposure:.74,build(S){
 const X=-2,Z=-1.6,H=2.04,ter=tones('#b06b43',[0,.04,-.04,.07],{clay:1}),cr=tones(CREAM,[0,.04,-.04,.07,-.07]);
 S.add(at(field(7.4,H,.82,.68,ter,{grout:'#8c5a3e',gap:.018}),[X,0,Z]));S.add(at(field(7.4,3.6,.27,.27,cr,{grout:'#a4988a',gap:.024,wob:.009}),[X,H+.09,Z]));S.add(rbox(7.6,.09,.13,cr[0],[X+3.7,H+.045,Z+.03]));
 S.add(at(field(6,H,.82,.68,ter,{grout:'#8c5a3e',gap:.018}),[X,0,Z+6],[0,PI/2,0]));S.add(at(field(6,3.6,.27,.27,cr,{grout:'#a4988a',gap:.024,wob:.009}),[X,H+.09,Z+6],[0,PI/2,0]));S.add(rbox(.13,.09,6,cr[0],[X+.03,H+.045,Z+3]));
 S.add(floor(plasterMat('#a98d73',5,.4)));
 const tub=mesh(lathe(prof([[0,.02],[.74,.02,.2],[.93,.6,.5],[.97,1.03,.03],[1,1.07,.02],[.965,1.085,.012],[.93,1.05,.03],[.86,.5,.3],[.66,.2,.16],[0,.17]],12),200),mat({color:'#f1ede5',roughness:.24,clearcoat:.5,side:T.DoubleSide}),[.75,0,.1]);tub.scale.set(1.95,1.08,.86);S.add(tub);
 const m=metal(),cy=(r,l,p,rot=[PI/2,0,0])=>S.add(mesh(new T.CylinderGeometry(r,r,l,48),m,p,rot)),zf=Z+.06;
 for(const x of [.42,.8,1.18]){cy(.095,.03,[x,1.62,zf]);cy(.05,.2,[x,1.62,zf+.1]);cy(.012,.2,[x,1.72,zf+.17],[0,0,0])}
 cy(.03,.62,[.02,1.72,zf+.16],[0,0,0]);cy(.07,.03,[.02,1.5,zf]);cy(.026,.18,[.02,1.5,zf+.09]);S.add(mesh(pipe([[.02,1.42,zf+.16],[.03,1.2,zf+.2],[.18,1.02,zf+.25],[.35,1.15,zf+.15],[.4,1.5,zf+.05]],()=>.013,50,10),metal('#aaa69e',.35)));
 for(const y of [2.35,2.75]){cy(.1,.04,[2.15,y,zf]);cy(.045,.14,[2.15,y,zf+.08])}S.add(box(.025,5,.02,metal('#5b534a',.4),[1.78,2.5,-.5]));
 // towel over the front edge
 const g=new T.PlaneGeometry(.62,1.15,40,60),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)+.575;p.setXYZ(i,p.getX(i)*(1+.05*y),1.13-Math.pow(y,1.15)*.8,(y<.08?.8+y*1.2:.9-.035*y-.1*y*y)+.05+.022*y*Math.sin(p.getX(i)*17+1)+.012*y*Math.sin(p.getX(i)*31))}g.computeVertexNormals();S.add(mesh(g,mat({color:'#8a6f58',roughness:1,side:T.DoubleSide,normalMap:(()=>{const t=normalFrom(512,512,(c,w,h)=>{c.fillStyle='#444';c.fillRect(0,0,w,h);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const q=c.createRadialGradient(x*32+16,y*32+16,2,x*32+16,y*32+16,17);q.addColorStop(0,'#fff');q.addColorStop(1,'#444');c.fillStyle=q;c.fillRect(x*32,y*32,32,32)}},2.4);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1,2);return t})()}),[.1,-.02,.06]));
 const D=new T.Vector3(-1.2,1.25,1.3).normalize(),b=box(9,3,.05,plain('#888'));b.position.set(-1.2,5.2,-1.2).addScaledVector(D,4);b.lookAt(b.position.clone().add(D));b.rotateZ(.95);S.add(b)}},

'ref-tile-library-kitchen-wide':{...base,wall:'#d9d2bf',cam:[2.7,5.1,6.6],look:[.1,1.55,-.1],focus:[0,1.8,.4],fov:27,sun:[-1.5,1.5,1.1],sunPower:700,fill:.55,exposure:.74,build(S){
 const red=tones('#7c1f1c',[0,.06,-.06,.1]);S.add(at(field(9,2.5,.25,.25,red,{grout:'#efe3cf',gap:.024}),[-4.5,1.8,1.25],[-PI/2,0,0]));S.add(at(field(9,.25,.25,.25,red,{grout:'#efe3cf',gap:.024}),[-4.5,1.55,1.27]));S.add(at(field(9,2.4,.25,.25,tones('#e9dfca',[0,.04,-.04]),{grout:'#c9bca4',gap:.02}),[-4.5,1.85,-1.2]));
 const cab=mat({color:'#e8dfc9',roughness:.5});S.add(box(9,1.5,2.3,cab,[0,.78,0]));for(let i=0;i<7;i++){const x=-3.9+i*1.3;S.add(rbox(1.22,1.36,.05,cab,[x,.8,1.17]));S.add(rbox(.86,1.0,.03,mat({color:'#ddd2b8',roughness:.55}),[x,.8,1.19]));S.add(mesh(new T.SphereGeometry(.045,30,20),metal('#b98d4a',.3),[x+(i%2?-.5:.5),1.18,1.24]))}
 S.add(floor(terrazzo('#ddd6c8',['#b9a992','#8a8075','#f7f3ea','#c79a72'],{n:1300,big:34})));
 const v=mesh(lathe(prof([[0,0],[.26,0,.05],[.36,.42,.2],[.15,.72,.12],[.2,.86,.02],[.17,.86],[.12,.72]],10),120),mat({color:'#d9a441',roughness:.15,clearcoat:1,side:T.DoubleSide}),[-1.75,1.83,-.35]);S.add(v);S.add(at(leafy(24,1.35),[-1.75,2.55,-.35]));
 S.add(mesh(lathe(prof([[0,0],[.22,0,.03],[.24,.05,.02],[.62,.3,.05],[.6,.33,.01],[.22,.1,.05],[0,.09]],10),140),mat({color:'#f3ecdd',roughness:.25,clearcoat:.6,side:T.DoubleSide}),[.35,1.83,.1]));const og=mat({color:'#e08a1c',roughness:.45,normalMap:clayN()});for(const [x,y,z,r] of [[.2,2.1,.05,.18],[.55,2.1,.18,.18],[.42,2.1,-.14,.17],[.38,2.33,.06,.17]])S.add(mesh(new T.SphereGeometry(r,50,40),og,[x,y,z]));
 S.add(rbox(.95,.07,.6,timber('#a8652b','#5e2f0f'),[1.95,1.865,-.35],[0,.25,0],.03));S.add(mesh(lathe(prof([[0,0],[.15,0,.02],[.17,.34,.02],[.15,.34],[.13,.04],[0,.03]],6),90),mat({color:'#e9dfca',roughness:.2,clearcoat:1,side:T.DoubleSide}),[1.8,1.9,-.4]))}},

'ref-tile-library-pool-wide':{...base,wall:'#dfeaf0',cam:[1.2,3.1,11.5],look:[-.2,1.35,-3],focus:[0,0,2],fov:34,fStop:9,sun:[-1.1,1.6,.7],sunPower:520,fill:.85,exposure:.68,build(S){
 const W=8,D=22,z0=6,wt=canvas(2048,2048,(g,w,h)=>{g.fillStyle='#35b5cb';g.fillRect(0,0,w,h);const wy=(x,y)=>[x+5*Math.sin(y/28+Math.sin(x/60)*2)+3*Math.sin(y/11+x/50),y+5*Math.sin(x/34+y/70)];
   g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=2;for(let i=0;i<=64;i++){for(const v of [0,1]){g.beginPath();for(let k=0;k<=h;k+=12){const [a,b]=v?wy(i*32,k):wy(k,i*32);g.lineTo(a,b)}g.stroke()}}
   for(let l=0;l<4;l++){g.strokeStyle='rgba(12,42,78,.86)';g.lineWidth=52;g.beginPath();for(let k=0;k<=h;k+=8)g.lineTo(wy((l+.5)*w/4,k)[0],k);g.stroke()}
   for(let i=0;i<900;i++){const x=R()*w,y=R()*h;g.strokeStyle=`rgba(255,255,255,${rr(.05,.22)})`;g.lineWidth=rr(1.5,4);g.beginPath();g.ellipse(x,y,rr(16,60),rr(8,26),R()*.6-.3,R()*6,R()*6+2);g.stroke()}});
 const wn=normalFrom(1024,1024,(g,w,h)=>{noise(g,w,h,[[500,20,70,.3],[900,6,20,.12]]);g.filter='blur(7px)';g.drawImage(g.canvas,0,0);g.filter='none'},1.1);wn.wrapS=wn.wrapT=T.RepeatWrapping;wn.repeat.set(3,8);
 S.add(mesh(new T.PlaneGeometry(W,D),mat({map:wt,normalMap:wn,roughness:.07,clearcoat:1,clearcoatRoughness:.03}),[0,-.16,z0-D/2],[-PI/2,0,0]));
 const wh=tones('#eceae4',[0,.03,-.04]),yl=tones('#e3ac22',[0,.05,-.05]);for(const s of [-1,1]){S.add(at(field(3,D,.3,.3,wh,{grout:'#bdbab2'}),[s>0?W/2:-W/2-3,0,z0],[-PI/2,0,0]));S.add(at(field(D,.24,.3,.24,tones('#1d6f8d',[0,.08,-.08]),{grout:'#dcdcd6'}),[s*W/2,-.22,s>0?z0-D:z0],[0,s>0?-PI/2:PI/2,0]))}
 const zb=z0-D;S.add(at(field(14,1.4,.3,.3,wh,{grout:'#bdbab2'}),[-7,0,zb-1.2]));S.add(at(field(14,.75,.18,.75,yl,{grout:'#c79a30'}),[-7,1.4,zb-1.2]));S.add(at(field(14,1.3,.3,.3,wh,{grout:'#bdbab2'}),[-7,0,zb],[-PI/2,0,0]));
 const fr=plain('#f2f1ec',.6);for(let i=0;i<=10;i++)S.add(box(.12,4.2,.14,fr,[-7+i*1.4,4.2,zb-1.2]));S.add(box(14,.1,.14,fr,[0,4,zb-1.2]));S.add(mesh(new T.PlaneGeometry(14,4.2),mat({color:'#cfe2ea',emissive:new T.Color('#cfe4ee'),emissiveIntensity:.7}),[0,4.2,zb-1.4]));
 for(let i=0;i<9;i++)S.add(rbox(14,.5,.28,i%3?fr:plain('#e3ac22',.5),[0,6.1,z0-1-i*2.4]));for(const s of [-1,1]){S.add(at(field(D,2.2,.3,.3,wh,{grout:'#bdbab2'}),[s*7,0,s>0?zb:z0],[0,s>0?-PI/2:PI/2,0]));S.add(box(.3,.3,D,plain('#e3ac22',.5),[s*7,5.8,z0-D/2]));for(let i=0;i<8;i++)S.add(box(.16,4,.16,fr,[s*7,4,z0-i*3]))}
 const bl=mat({color:'#1c4f8c',roughness:.4}),wb=mat({color:'#f4f2ee',roughness:.4}),A=[[],[]];for(const x of [-2,0,2])for(let k=0;k<190;k++)A[Math.floor(k/9)%2].push(M4([x,-.1,z0-1-k*.105],[PI/2,0,0]));const cg=new T.CylinderGeometry(.055,.055,.09,14);S.add(mesh(merge(cg,A[0]),bl),mesh(merge(cg,A[1]),wb));
 for(let i=0;i<4;i++){S.add(rbox(.62,.5,.7,wb,[-3+i*2,.25,zb+.0]));S.add(rbox(.7,.07,.8,mat({color:'#e3ac22',roughness:.5}),[-3+i*2,.53,zb+.02]))}}},

'ref-tile-library-hall-wide':{...base,wall:'#e9e3d8',cam:[-.8,1.95,10.2],look:[.1,1.85,-1],focus:[0,1.5,1],fov:29,fStop:5,sun:[1.5,1.35,.9],sunPower:760,fill:.55,exposure:.72,build(S){
 S.add(floor(terrazzo('#e6ded0',['#2f5145','#b5673f','#8a8075','#ffffff','#d2b48a'],{n:1400,big:46})));const gr=tones('#2c5a48',[0,.08,-.08,.14,-.12]);
 const col=(x,z,r=.5,H=5.6)=>{const n=Math.round(2*PI*r/.105),L=gr.map(()=>[]),h=.46;for(let j=0;j<H/h;j++)for(let i=0;i<n;i++){const a=i/n*2*PI;L[Math.floor(R()*gr.length)].push(M4([Math.sin(a)*r,(j+.5)*h,Math.cos(a)*r],[0,a,0]))}const g=new RoundedBoxGeometry(.094,h-.016,.05,1,.012);S.add(at(group(gr.map((m,i)=>mesh(merge(g,L[i]),m)),mesh(new T.CylinderGeometry(r,r,H,60),plain('#cfc9ba'),[0,H/2,0])),[x,0,z]))};
 for(const [x,z] of [[-2.6,1.2],[2.75,1.2],[-2.6,-2.4],[2.75,-2.4]])col(x,z);
 const pl=plasterMat('#efe7da',5,.35),s=new T.Shape();s.moveTo(-8,0);s.lineTo(-1.15,0);s.lineTo(-1.15,2.5);s.absarc(.05,2.5,1.2,PI,0,true);s.lineTo(1.25,0);s.lineTo(8,0);s.lineTo(8,6);s.lineTo(-8,6);const wg=new T.ExtrudeGeometry(s,{depth:.5,bevelEnabled:false,curveSegments:60});S.add(mesh(wg,pl,[0,0,-4.6]));
 S.add(at(field(7,1.1,.2,.55,tones('#b0613a',[0,.07,-.07],{clay:1}),{grout:'#d9cbb8'}),[-8.05,0,-4.08]));S.add(at(field(7,1.1,.2,.55,tones('#b0613a',[0,.07,-.07],{clay:1}),{grout:'#d9cbb8'}),[1.28,0,-4.08]));
 S.add(mesh(new T.PlaneGeometry(9,7),plasterMat('#d9b08a',4,.4),[0,3,-7.5]));S.add(at(mesh(lathe(prof([[0,0],[.42,0,.05],[.55,.8,.08],[.5,.82],[.46,.7],[0,.68]],8),110),mat({color:'#a4532f',roughness:.8,side:T.DoubleSide})),[.05,0,-5.9]));S.add(at(leafy(34,2.4),[.05,.7,-5.9]));
 S.add(at(group(rbox(2.3,.16,.7,timber('#b98350','#6b3f1c'),[0,.62,0],[0,0,0],.04),rbox(.34,.55,.58,terrazzo('#38322f',['#f2ede8','#b5673f','#a59a8c'],{n:900,big:30}),[-.75,.275,0]),rbox(.34,.55,.58,terrazzo('#38322f',['#f2ede8','#b5673f','#a59a8c'],{n:900,big:30}),[.75,.275,0])),[.1,0,-1.1]))}},

'ref-tile-library-facade-wide':{...base,wall:'#a9c6dc',cam:[7.4,1.9,15],look:[-.6,3.5,0],focus:[0,2,2.5],fov:32,fStop:9,sun:[1.3,1.5,1.5],sunPower:820,fill:.62,exposure:.7,build(S){
 S.add(floor(plasterMat('#8d8f8e',5,.5)));S.add(box(30,.14,2.2,plain('#c9c7c1'),[-8,.07,3.4]));S.add(box(2.2,.14,30,plain('#c9c7c1'),[3.6,.07,-10]));
 const oc=tones('#dca832',[0,.04,-.04,.07,-.06]),gl=mat({color:'#26343c',roughness:.05,metalness:.2,clearcoat:1}),fr=plain('#33302d',.5);
 const face=(w)=>{const G=new T.Group(),H=7.2;for(let i=0;i*1.7<w;i++){const x=i*1.7;for(let f=0;f<3;f++){const y=.5+f*2.3;G.add(box(.82,1.75,.1,gl,[x+1.28,y+.95,-.16]));G.add(box(.05,1.75,.12,fr,[x+1.28,y+.95,-.12]));G.add(box(.88,.05,.2,fr,[x+1.28,y+.06,-.05]));G.add(at(field(.85,.5,.17,.5,oc,{grout:'#e6d9bd',gap:.014}),[x+.86,y+1.83,0]))}G.add(at(field(.85,H,.17,.48,oc,{grout:'#e6d9bd',gap:.014}),[x,0,0]));G.add(at(field(.85,.5,.17,.5,oc,{grout:'#e6d9bd',gap:.014}),[x+.86,0,0]))}G.add(box(w+.2,.22,.5,plain('#e9e2d5'),[w/2,H+.35,-.12]));return G};
 S.add(at(face(11.9),[-9.5,.14,2.2]));S.add(at(face(11.9),[2.45,.14,2.2],[0,PI/2,0]));S.add(box(11.4,7.2,11.4,plain('#6f5b3a'),[-3.5,3.7,-3.8]));
 for(const [x,z,h] of [[4.9,3.9,3.2],[-5.5,4.6,3]]){S.add(mesh(new T.CylinderGeometry(.06,.09,h*.6,20),plain('#5a4636'),[x,h*.3,z]));S.add(at(leafy(70,h*.75,'#6b9455'),[x,h*.42,z]))}
 for(let i=0;i<5;i++)S.add(mesh(new T.CylinderGeometry(.08,.08,.8,30),mat({color:'#3a3733',roughness:.5}),[-7+i*2.1,.45,4.2]))}},

'ref-tile-library-basin':{...base,wall:'#b9b6af',cam:[1.7,3.1,8.6],look:[0,1.3,0],fov:28,sun:[-1.4,1.5,1.3],sunPower:520,fill:.6,exposure:.74,build(S){
 S.add(mesh(new T.PlaneGeometry(20,12),plasterMat('#b4b1aa',5,.5),[0,4,-1.1]));S.add(floor(plasterMat('#a7a49d',5,.5)));const k=mat({color:'#2b2c2d',roughness:.45,metalness:.4}),X=1.25,Z=.62;
 for(const a of [1,-1])for(const b of [1,-1])S.add(rbox(.07,1.45,.07,k,[a*X,.72,b*Z],[0,0,0],.01));for(const y of [.32,1.42]){for(const b of [1,-1])S.add(box(2*X,.06,.06,k,[0,y,b*Z]));for(const a of [1,-1])S.add(box(.06,.06,2*Z,k,[a*X,y,0]))}
 const st=marble('#4b4c4d','#3a3b3c','#8d8d8a',{seed:4,k:26,strength:.35,rough:.4});S.add(at(slab(2.75,1.5,.1,st,{S:2.4}),[0,1.46,.75],[-PI/2,0,0]));S.add(rbox(2.5,.05,1.2,k,[0,.36,0],[0,0,0],.01));
 const b=mesh(lathe(prof([[0,0],[.5,0,.06],[.8,.36,.12],[.82,.42,.015],[.79,.43,.01],[.76,.38,.03],[.45,.08,.12],[0,.06]],12),180),mat({color:'#565a5c',roughness:.55,normalMap:clayN(),side:T.DoubleSide}),[.05,1.56,.08]);b.scale.set(1,1,.66);S.add(b);
 S.add(mesh(pipe([[.05,1.55,-.58],[.05,2.4,-.58],[.05,2.55,-.52],[.05,2.58,-.36],[.05,2.55,-.12]],v=>.045,60,24),k));S.add(mesh(new T.CylinderGeometry(.075,.075,.08,40),k,[.05,1.59,-.58]));S.add(mesh(new T.CylinderGeometry(.04,.04,.3,30),k,[.2,1.95,-.58],[0,0,PI/2]));
 const tw=mat({color:'#e7e0d3',roughness:1});for(let i=0;i<3;i++)S.add(rbox(.85,.13,.6,tw,[-.55,.46+i*.135,.05],[0,rr(-.04,.04),0],.06));S.add(at(mesh(lathe(prof([[0,0],[.2,0,.04],[.24,.42,.1],[.2,.44],[0,.4]],8),80),mat({color:'#b0613a',roughness:.7})),[.65,.39,.05]))}},

'ref-tile-library-install':{...base,wall:'#d8d2c6',cam:[0,11.5,2.6],look:[0,0,.05],focus:[0,0,0],fov:23.5,sun:[-1.5,1.3,-.6],sunPower:760,fill:.5,exposure:.74,build(S){
 S.add(floor(plasterMat('#8b857b',4,.6)));const st=[1,2,3,4].map(i=>marble('#d9d0c1','#cbbfab','#a8987f',{seed:i,k:30,strength:.4,rough:.5}));[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([x,z],i)=>S.add(at(slab(1.96,1.96,.1,st[i],{S:3}),[x*1,.12,z+.98],[-PI/2,0,0])));
 const c=mat({color:'#e3ac22',roughness:.45}),k=mat({color:'#22211f',roughness:.5});for(const [x,z,r] of [[0,-1.35,0],[0,-.45,0],[0,.8,0],[-1.2,0,PI/2],[-.4,0,PI/2],[1.1,0,PI/2]])S.add(at(group(rbox(.5,.09,.17,k,[0,.25,0],[0,0,0],.02),rbox(.16,.18,.1,c,[0,.32,0],[0,0,0],.02)),[0+x,0,z],[0,r,0]));
 const bag=rbox(1.35,.42,1.75,mat({color:'#b0613a',roughness:.7,normalMap:clayN()}),[-1,.44,1.15],[0,.22,0],.14);S.add(bag);const s=stamp('#f6efe3',.95,.26);S.add(at(s,[-1,.655,1.1],[-PI/2,0,.22]));
 const m=metal('#c9c6c0',.3),t=new T.Shape();t.moveTo(-.7,-.28);for(let i=0;i<14;i++){t.lineTo(-.7+i*.1+.05,-.28);t.lineTo(-.7+i*.1+.05,-.2);t.lineTo(-.7+i*.1+.1,-.2);t.lineTo(-.7+i*.1+.1,-.28)}t.lineTo(.7,.28);t.lineTo(-.7,.28);S.add(at(mesh(new T.ExtrudeGeometry(t,{depth:.02,bevelEnabled:false}),m),[1.05,.24,1.0],[-PI/2,0,-.5]));S.add(at(mesh(new T.CapsuleGeometry(.09,.8,12,30),timber('#a8652b','#5e2f0f'),[0,0,0],[0,0,PI/2]),[1.05,.42,1.0],[0,-.5,0]))}},
});
