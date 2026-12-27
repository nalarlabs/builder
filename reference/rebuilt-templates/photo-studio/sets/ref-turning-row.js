// Reference study "turningrow": 27 hollow garments and 11 turning outfits, cut out on nothing (sheets with see-through ground),
// drawn by averaging many shadowed lights, plus two story pictures made with the normal studio.
import { T, mat, mesh, boot, SIZE, RoundedBoxGeometry, canvas, rr, stoneN, reseed } from '../kit.js';
import { top, pants, boot as shoe, helmet, bag, clip, stand, CLOTH as C } from '../models/ref-turning-row.js';
import { cap } from '../models/street-extra.js';
const PI=Math.PI,memo={},M=(k,f)=>memo[k]||(memo[k]=f());
const brown=()=>M('br',()=>C.leather('#38170f',{hi:new T.Color('#74301c'),lo:new T.Color('#160806'),r:.38})),black=()=>M('bk',()=>C.leather('#0e0e10',{hi:new T.Color('#2b2b2f'),r:.33})),wool=()=>M('wo',()=>C.cotton('#121214')),
 denim=()=>M('de',()=>C.denim('#4a6a99')),sand=()=>M('sa',()=>C.cotton('#cdb27c')),olive=()=>M('ol',()=>C.cotton('#4e4a34')),coal=()=>M('co',()=>C.cotton('#2c2d30')),fleece=()=>M('fl',()=>C.jersey('#2b2b2e')),sage=()=>M('sg',()=>C.jersey('#7c806a')),grey=()=>M('gy',()=>C.jersey('#a5a6ac')),
 t=(k,c)=>M(k,()=>C.tech(c)),RED='#c00d22',ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const body=(c,ink,o={})=>()=>top({cloth:c(),body:true,fit:.0,zip:true,collar:'stand',zipFrom:1.10,zipW:.010,ink,inkAt:[.165,1.30,.06],folds:.3,crease:.45,...o});
export const PIECES={
 'body-olive':body(()=>t('to','#8a8f73'),'#f2f2ec',{seam:'#c3c8ae'}),'body-sand':body(()=>t('ts','#dccfae'),'#1a1a1a'),'body-black':body(()=>t('tk','#15161c'),'#f2f2ec'),'body-bare':body(()=>t('tk','#15161c'),'#f2f2ec',{sleeve:0,sd:4}),
 'road-jacket':()=>top({cloth:brown(),hem:.955,fit:.024,waist:.018,band:.045,zip:true,collar:'shirt',yoke:1,princess:1,pockets:1,seam:'#7a2a14',ink:'#8a3a22',inkAt:[.165,1.27,.06],teeth:'#a98f6a',sd:3}),
 'road-coat':()=>top({cloth:brown(),hem:.36,fit:.024,flare:.075,zip:true,collar:'shirt',yoke:1,princess:1,seam:'#7a2a14',teeth:'#a98f6a',sd:5}),
 'puffer':()=>top({cloth:denim(),hem:.95,fit:.032,waist:.03,band:.04,quilt:.085,collar:'stand',buttons:1,sleeveW:.007,seam:'#2b4a7c',sd:6}),
 'flare-denim':()=>pants({cloth:denim(),knee:.064,hemW:.108,kneeSeam:1,seam:'#2f5288',back:1,sd:3}),
 'short-jacket':()=>top({cloth:wool(),hem:.965,fit:.020,waist:.014,band:.04,zip:true,collar:'shirt',princess:1,pockets:1,teeth:'#d0d2d6',sd:8}),
 'flare-black':()=>pants({cloth:wool(),knee:.064,hemW:.104,sd:5}),
 'cargo-sand':()=>pants({cloth:sand(),thigh:.10,knee:.094,hemW:.094,slouch:.012,cargo:true,elastic:true,sd:6}),
 'cargo-olive':()=>pants({cloth:olive(),thigh:.10,knee:.092,hemW:.090,slouch:.012,cargo:true,elastic:true,sd:9}),
 'wide-coal':()=>pants({cloth:coal(),thigh:.094,knee:.086,hemW:.100,slouch:.008,sd:11}),
 'hoodie':()=>top({cloth:fleece(),hem:.89,fit:.040,waist:.026,band:.045,collar:'hood',kanga:1,sleeveW:.008,ink:'#e6e6e2',inkAt:[.25,1.30,.06],sd:10}),
 'long-sleeve':()=>top({cloth:t('lk','#0f0f12'),hem:.90,fit:.010,waist:.010,nk:.008,ink:'#f2f2ec',inkAt:[.175,1.30,.06],stripeSleeve:'#b9bcc2',sd:12}),
 'tee-sage':()=>top({cloth:sage(),hem:.76,fit:.044,waist:.018,nk:.018,neck:1.450,sleeve:'short',sleeveW:.012,ink:'#f2f2ec',inkAt:[.25,1.31,.05],sd:13}),
 'tee-grey':()=>top({cloth:grey(),hem:.76,fit:.044,waist:.018,nk:.018,neck:1.450,sleeve:'short',sleeveW:.012,ink:'#3a3a3e',inkAt:[.25,1.31,.05],sd:15}),
 'cap':()=>{reseed(5);const g=cap({color:'#55555a',thread:'#7c7c82',curve:.42});g.scale.setScalar(.16);g.position.y=.02;const G=new T.Group();G.add(g);return G},
 'clip':()=>clip(),'bag-red':()=>bag('#b8142a','#efe9df'),'bag-black':()=>bag('#141416','#4a4a4e'),
 'track-black':()=>top({cloth:black(),hem:.955,fit:.022,waist:.018,band:.045,zip:true,collar:'stand',yoke:1,princess:1,pockets:1,zipPocket:1,teeth:'#d6d8dc',sd:16}),
 'track-two':()=>top({cloth:black(),hem:.955,fit:.022,waist:.018,band:.045,zip:true,collar:'stand',collarCloth:C.leather('#e8e4da'),yoke:1,princess:1,teeth:'#d6d8dc',sd:16,panel:{c:RED,torso:(u,v)=>{const y=v<.72?0.955+.415*v/.72:1.37+.108*(v-.72)/.28;return Math.max(ss(1.335,1.341,y+.03*Math.abs(Math.cos(u*6.283)))*1,1-ss(.998,1.003,y))},sleeve:(u,v)=>1-ss(.20,.21,v)}}),
 'pant-two':()=>pants({cloth:black(),knee:.066,hemW:.094,kneeSeam:1,sd:17,panel:{c:RED,leg:(u,v)=>{const y=.045+.985*v,c=Math.abs(((u-.25+.5+1)%1)-.5);return Math.max((1-ss(.105,.112,c+Math.abs(y-.47)*1.1))*ss(.36,.364,y)*(1-ss(.575,.58,y)),(1-ss(.062,.066,Math.abs(((u+.5)%1)-.5)))*ss(.6,.61,y),1-ss(.10,.104,y))}}}),
 'pant-black':()=>pants({cloth:black(),knee:.064,hemW:.090,kneeSeam:1,sd:18}),
 'body-two':body(()=>t('tk','#15161c'),'#f2f2ec',{sd:7,collarCloth:C.tech(RED),panel:{c:RED,torso:(u,v)=>{const c=Math.abs(Math.cos(u*6.283));return ss(.80,.815,c-.10*Math.sin(v*4.2))},sleeve:()=>0}}),
 'body-red':body(()=>t('tr',RED),'#f2f2ec',{sd:9})};
// outfits on the slim stand: [name, pieces, helmet, bag, shoe colour]
export const LOOKS=[['body-bare','pant-black',0,0,'#17130f'],['body-olive','cargo-olive','#0d0f12',0,'#141414'],['road-coat','flare-black',0,0,'#1c1310'],['puffer','flare-denim',0,0,'#1a1a1c'],['body-sand','flare-black',0,'#141416','#1a1a1c'],['road-jacket','flare-black','#0d0f12',0,'#8a5a2c'],['track-two','pant-two',0,0,'#141414'],['hoodie','wide-coal',0,'#b8142a','#141414'],['short-jacket','cargo-olive',0,0,'#17130f'],['tee-sage','cargo-sand','#e9e7e1',0,'#1a1410'],['tee-grey','flare-denim',0,0,'#26190f']];
// a body goes inside the trousers: pull it in below the waist
function tuck(G){G.updateMatrixWorld(true);G.traverse(m=>{if(!m.isMesh||m.userData.arm)return;const p=m.geometry.attributes.position,v=new T.Vector3(),I=m.matrixWorld.clone().invert();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);if(v.y<1.12&&Math.abs(v.x)<.153){const k=1-.11*ss(1.11,1.03,v.y);v.x*=k;v.z*=k;v.applyMatrix4(I);p.setXYZ(i,v.x,v.y,v.z)}}p.needsUpdate=true;m.geometry.computeVertexNormals()});return G}
function look([a,b,h,g,s]){const G=new T.Group();G.add(PIECES[b](),/^body/.test(a)?tuck(PIECES[a]()):PIECES[a](),stand(h?1.60:1.545,!h));if(/^body/.test(a)){const b=G.children[2].children[2];b.position.y=-.035;b.scale.x=.8}if(h){const x=helmet(h);x.position.set(0,1.665,.005);G.add(x)}for(const d of [-1,1]){const x=shoe(s,d);x.position.set(d*.108,0,-.004);x.rotation.y=d*.16;G.add(x)}
 if(g){const x=bag(g,g==='#141416'?'#4a4a4e':'#efe9df');x.scale.setScalar(.9);x.position.set(-.262,.585,.03);x.rotation.y=PI/2-.2;G.add(x);}return G}

/* ---------- light averaging ---------- */
const ham=(i,n)=>{let b=0,f=.5,k=i;while(k){b+=f*(k&1);k>>=1;f/=2}return[(i+.5)/n,b]};
function lights(N){const L=[],nk=Math.round(N*.42),nr=Math.max(2,Math.round(N*.12)),nd=N-nk-nr,V=(x,y,z)=>new T.Vector3(x,y,z).normalize();
 for(let i=0;i<nk;i++){const[a,b]=ham(i,nk);L.push([V(-.95+(a-.5)*1.1,1.05+(b-.5)*.9,1.25),3.5/.42])}
 for(let i=0;i<nr;i++){const[a,b]=ham(i,nr);L.push([V(1.5,.5+(b-.5)*1.1,-.55+(a-.5)*.9),1.5/.12*.55])}
 for(let i=0;i<nd;i++){const[a,b]=ham(i,nd),y=1-1.35*a,r=Math.sqrt(1-y*y),p=b*2*PI;L.push([V(r*Math.cos(p),y,r*Math.sin(p)+.25),2.6/.46])}return L}
function envScene(){const S=new T.Scene(),b=(x,y,z,w,h,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);S.add(m)};S.background=new T.Color(.34,.34,.35);b(-5,4,5,5,6,5.5);b(6,2,1,1.6,7,5);b(-6,1,-3,1.2,7,3);b(0,8,0,6,5,2.6);b(0,-6,0,14,14,.22);b(2.5,1,8,3,8,.05);return S}
let Rr,A,fsq,env;
function setup(){if(Rr)return;Rr=new T.WebGLRenderer({antialias:false,alpha:true,preserveDrawingBuffer:true,premultipliedAlpha:true});Rr.setPixelRatio(1);Rr.shadowMap.enabled=true;Rr.shadowMap.type=T.PCFShadowMap;const p=new T.PMREMGenerator(Rr);env=p.fromScene(envScene(),.02).texture}
const quad=(frag,u,blend)=>{const m=new T.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:frag,depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:blend?T.OneFactor:T.ZeroFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:blend?T.OneFactor:T.ZeroFactor,toneMapped:false}),s=new T.Scene();s.add(new T.Mesh(new T.PlaneGeometry(2,2),m));return s};
const OC=new T.OrthographicCamera(-1,1,1,-1,0,1);
/** draw G into a w x h canvas with N lights; box = [centre y, height shown] */
function snap(G,w,h,N,cy,hh,{elev=.06,exposure=.92}={}){if(window.onSnap){window.onSnap(G,{w,h,cy,hh,elev});return sheet(1,1)}/* cycles/page.js takes it from here */setup();const S=new T.Scene();S.add(G);S.environment=env;S.environmentIntensity=.55;const l=new T.DirectionalLight('#fff',1);l.castShadow=true;l.shadow.mapSize.set(1536,1536);const r=hh*.62;Object.assign(l.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:.05,far:r*6});l.shadow.bias=-.0006;l.shadow.normalBias=hh*.0014;l.target.position.set(0,cy,0);S.add(l,l.target);
 G.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 const fov=18,D=hh/2/Math.tan(fov*PI/360),cam=new T.PerspectiveCamera(fov,w/h,D*.3,D*2);cam.position.set(0,cy+Math.sin(elev)*D,Math.cos(elev)*D);cam.lookAt(0,cy,0);
 const o={type:T.HalfFloatType,format:T.RGBAFormat,samples:4},rt=new T.WebGLRenderTarget(w,h,o),ac=new T.WebGLRenderTarget(w,h,{type:T.FloatType,format:T.RGBAFormat,depthBuffer:false});
 const add=quad('uniform sampler2D t;uniform float k;varying vec2 v;void main(){vec4 c=min(texture2D(t,v),vec4(12.));gl_FragColor=c*k;}',{t:{value:rt.texture},k:{value:1/N}},true);
 const out=quad(`uniform sampler2D t;uniform float e;varying vec2 v;vec3 f(vec3 x){x*=e;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec4 c=texture2D(t,v);vec3 r=c.a>.002?c.rgb/c.a:vec3(0.);r=f(r*.8);r=mix(12.92*r,1.055*pow(r,vec3(1./2.4))-.055,step(.0031308,r));gl_FragColor=vec4(r*c.a,c.a);}`,{t:{value:ac.texture},e:{value:exposure}},false);
 Rr.toneMapping=T.NoToneMapping;Rr.autoClear=false;Rr.setClearColor(0,0);Rr.setRenderTarget(ac);Rr.clear();lights(N).forEach(([d,p],i)=>{const[a,b]=ham(i,N);cam.setViewOffset(w,h,a-.5,b-.5,w,h);l.position.set(0,cy,0).addScaledVector(d,r*3);l.intensity=p*.42*.42/.42;Rr.setRenderTarget(rt);Rr.clear();Rr.render(S,cam);Rr.setRenderTarget(ac);Rr.render(add,OC)});
 Rr.setRenderTarget(null);Rr.setSize(w,h);Rr.clear();Rr.render(out,OC);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(Rr.domElement,0,0);rt.dispose();ac.dispose();l.shadow.map?.dispose();return c}
const metal2=(c,r=.25)=>mat({color:c,metalness:1,roughness:r});
const free=G=>G.traverse(o=>o.isMesh&&o.geometry.dispose());
const sheet=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const box=G=>{const b=new T.Box3().setFromObject(G);return[(b.min.y+b.max.y)/2,b.max.y-b.min.y,b.max.x-b.min.x,(b.min.x+b.max.x)/2]};
let OUT;const fast=s=>s<1;
// a scene here is a function (scale) that fills OUT
const FR=36,CW=360,CH=828;
const turn=(from,to)=>s=>{const n=(to-from)*FR,cols=12,k=s<1?.5:1;OUT=sheet(cols*CW*k,Math.ceil(n/cols)*CH*k);const g=OUT.getContext('2d');for(let i=from;i<to;i++){const G=look(LOOKS[i]),st=1;for(let f=0;f<FR;f+=st){G.rotation.y=f/FR*2*PI;const c=snap(G,CW*k,CH*k,s<1?14:26,.905,1.90),q=(i-from)*FR+f;g.drawImage(c,(q%cols)*CW*k,Math.floor(q/cols)*CH*k)}free(G)}};
const PW=720,PH=900,NAMES=window.pieceNames=Object.keys(PIECES);
const goods=s=>{const k=s<1?.4:1,cols=9;OUT=sheet(cols*PW*k,Math.ceil(NAMES.length*2/cols)*PH*k);const g=OUT.getContext('2d');NAMES.forEach((n,i)=>{const G=PIECES[n]();let[cy,h,w,cx]=box(G);const x=new T.Group();G.position.x=-cx;if(/bag|clip/.test(n)){}else if(n==='cap'){G.position.x=0;G.rotation.y=-.62;const b=box(G);G.position.x=-b[3];w=b[2];cy=b[0];h=b[1]}x.add(G);const hh=Math.max(h/.86,w/.86*PH/PW);const c=snap(x,PW*k,PH*k,s<1?24:72,cy,hh,{elev:n==='cap'?.16:.03});g.drawImage(c,(i%cols)*PW*k,Math.floor(i/cols)*PH*k);x.rotation.y=n==='clip'?.9:PI;const c2=snap(x,PW*k,PH*k,s<1?24:72,cy,hh,{elev:n==='cap'?.16:.03}),j=i+NAMES.length;g.drawImage(c2,(j%cols)*PW*k,Math.floor(j/cols)*PH*k);free(x)})};
const R4={'ref-turning-row-looks-a':turn(0,6),'ref-turning-row-looks-b':turn(6,11),'ref-turning-row-items':goods};
SIZE.wide=[1920,1200];
// the path tracer joins all shapes: give every one the same data
const even=f=>function(S,o){f(S,o);S.traverse(m=>{if(!m.isMesh)return;let g=m.geometry;if(!g.index){g=m.geometry=g.clone();g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))}const n=g.attributes.position.count;if(!g.attributes.color)g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3).fill(1),3));if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(n*2),2));for(const k of Object.keys(g.attributes))if(!['position','normal','uv','color'].includes(k))g.deleteAttribute(k)})};

/* ---------- the story pictures: lamps in the dark ---------- */
const lamp=(S,c,k,w,h,p,to)=>{const l=new T.RectAreaLight(c,k,w,h);l.position.set(...p);l.lookAt(...to);S.add(l)};
const conc=(c,x=3)=>{const t=canvas(1024,1024,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=`rgba(${rr(0,1)<.5?'0,0,0':'255,255,255'},${rr(0,.05)})`;g.beginPath();g.ellipse(rr(0,w),rr(0,h),rr(10,130),rr(6,60),rr(0,3),0,7);g.fill()}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,x);const n=stoneN();n.wrapS=n.wrapT=T.RepeatWrapping;n.repeat.set(x*2,x*2);return t2=>mat({map:t,normalMap:n,roughness:t2,side:T.DoubleSide})};
const K=2.2,scale=(o,x,y,z,ry=0,k=K)=>{o.scale.setScalar(k);o.position.set(x,y,z);o.rotation.y=ry;return o};
const plane=(w,h,m,p,r=[0,0,0])=>mesh(new T.PlaneGeometry(w,h),m,p,r);
const box3=(w,h,d,m,p,r=.02)=>mesh(new RoundedBoxGeometry(w,h,d,3,r),m,p);
function fence(w,h,m,step=.34){const G=new T.Group(),R0=.012;for(let k=0;k*step<w+h;k++)for(const d of [1,-1]){const a=[],x0=-w/2+k*step;const pts=[];for(let t=0;t<=1;t+=1){const y=t*h,x=d>0?x0-h+y:x0-y;pts.push([x,y])}let [p,q]=pts;const cut=(p,q,X)=>{const t=(X-p[0])/(q[0]-p[0]);return[X,p[1]+(q[1]-p[1])*t]};if(Math.min(p[0],q[0])>w/2||Math.max(p[0],q[0])<-w/2)continue;for(const X of [-w/2,w/2]){if((p[0]-X)*(q[0]-X)<0){const c=cut(p,q,X);if((X<0&&p[0]<X)||(X>0&&p[0]>X))p=c;else q=c}}const L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L<.05)continue;const c=mesh(new T.CylinderGeometry(R0,R0,L,8),m,[(p[0]+q[0])/2,(p[1]+q[1])/2,d*.012]);c.rotation.z=Math.atan2(q[1]-p[1],q[0]-p[0])-PI/2;G.add(c)}for(const x of [-w/2,w/2])G.add(mesh(new T.CylinderGeometry(.045,.045,h+.1,24),m,[x,h/2,0]));G.add(mesh(new T.CylinderGeometry(.035,.035,w,24),m,[0,h,0],[0,0,PI/2]));return G}
const STORY={
 'ref-turning-row-night-wide':{backdrop:false,leaves:false,wall:'#020303',sunPower:0,fill:.012,exposure:1.0,cam:[.5,1.75,9.6],look:[.35,1.85,0],fov:27,fStop:4,focus:[.8,2.4,.5],seed:4,build(S){const f=conc('#2b2d2f',4),w=conc('#303434',3);S.add(plane(30,30,f(.34),[0,0,0],[-PI/2,0,0]),plane(30,14,w(.9),[0,7,-3.2]));
  S.add(scale(look(LOOKS[5]),.85,.0,.3,-.42));const rail=metal2('#a9adb0');S.add(mesh(new T.CylinderGeometry(.03,.03,4.4,24),rail,[4.4,3.55,-1.2],[0,0,PI/2]));S.add(mesh(new T.CylinderGeometry(.03,.03,3.55,24),rail,[2.25,1.775,-1.2]));['track-two','puffer','road-coat'].forEach((n,i)=>{const G=new T.Group();G.add(PIECES[n]());G.add(stand(1.468,true));G.children[1].children.splice(0,2);S.add(scale(G,2.85+i*.80,-.05,-1.2,-.85+i*.05,2.1))});
  S.add(box3(1.9,.5,1.0,mat({color:'#1d1f21',roughness:.5}),[-1.55,.25,.1],.03));S.add(scale(helmet('#e9e7e1',RED),-2.0,.5+.142*2.3*.72,.05,.5,2.3));S.add(scale(bag('#c8142a','#efe9df'),-1.05,.5+.028*2.3,.25,.3,2.3));
  lamp(S,'#ffffff',150,.9,.9,[2.2,4.1,5.2],[.8,2.0,.2]);lamp(S,'#35ff9a',26,1.0,3.0,[-5.4,2.4,-.6],[-2.2,2.4,-3.2]);lamp(S,'#4a5cff',130,.8,3.6,[3.9,2.9,-2.4],[.9,2.4,.2]);lamp(S,'#7dffc0',60,.7,3.4,[-2.6,3.0,-1.6],[.7,2.0,.2]);lamp(S,'#fff1e2',60,.8,.8,[-.4,3.4,4.4],[-1.5,.6,.2])}},
 'ref-turning-row-yard-wide':{backdrop:false,leaves:false,wall:'#7db4e6',sun:[-.9,.95,1.3],sunPower:900,fill:.62,exposure:.62,cam:[-.5,.75,7.2],look:[.15,2.15,0],fov:34,fStop:5,seed:9,build(S){const sky=canvas(1024,512,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#1f6fc0');q.addColorStop(.7,'#7fb9ea');q.addColorStop(1,'#cfe4f4');g.fillStyle=q;g.fillRect(0,0,w,h)});S.add(plane(60,30,mat({color:'#000',emissive:new T.Color('#fff'),emissiveMap:sky,emissiveIntensity:.95}),[0,11,-14]));S.add(plane(40,40,conc('#8d8f8e',5)(.9),[0,0,0],[-PI/2,0,0]));
  const br=canvas(1024,1024,(g,w,h)=>{g.fillStyle='#8a7a68';g.fillRect(0,0,w,h);for(let y=0;y<16;y++)for(let x=-1;x<8;x++){const v=rr(-14,14);g.fillStyle=`rgb(${120+v},${64+v*.7},${46+v*.6})`;g.fillRect(x*128+(y%2)*64+4,y*64+4,120,56)}});br.wrapS=br.wrapT=T.RepeatWrapping;br.repeat.set(3,2);const wall=plane(9,5.4,mat({map:br,roughness:.95}),[-6.6,2.7,-5],[0,.55,0]);S.add(wall);
  const wire=metal2('#b9bdc0',.4);const f=fence(9,4.3,wire);f.position.set(1.2,0,-1.0);f.rotation.y=-.12;S.add(f);
  const hang=(n,x,y,z,ry,k=2.6)=>{const G=new T.Group();G.add(PIECES[n]());const h=stand(1.468,true);h.children.splice(0,2);G.add(h);S.add(scale(G,x,y,z,ry,k))};hang('body-olive',2.35,-.45,-.55,-.25,2.9);hang('body-black',.35,-.35,-.5,.12,2.9);hang('body-sand',-1.65,-.15,-.75,.3,2.6)}},
 'ref-turning-row-bags-wide':{leaves:false,wall:'#b3a596',sun:[-1.4,1.15,.9],sunPower:620,fill:.42,exposure:.74,cam:[0,1.55,8.6],look:[.1,1.35,0],fov:25,fStop:3,seed:12,build(S){const m=mat({color:'#a89a8b',roughness:.9,normalMap:stoneN()});S.add(box3(1.9,.95,1.3,m,[-.95,.475,0],.02),box3(1.6,1.75,1.2,m,[1.15,.875,-.5],.02),box3(1.1,.45,1.0,m,[1.75,.225,.75],.02));
  S.add(scale(bag('#b8142a','#e9dccb'),-1.0,.95+.028*6,.1,.28,6),scale(bag('#121212','#3a3a3c'),1.15,1.75+.028*5,-.45,-.35,5));for(const d of [-1,1]){const b=shoe('#c9b79f',d);S.add(scale(b,1.75+d*.17,.45,.75,.45+d*.12,2.9))}const h=helmet('#e9e7e1');S.add(scale(h,-2.05,.142*3.6*.72,1.25,.5,3.6));const c=clip();c.rotation.x=-PI/2;const g=new T.Group();g.add(c);S.add(scale(g,.35,.03,1.35,.5,8))}}};
delete STORY['ref-turning-row-night-wide'];STORY['ref-turning-row-yard-wide'].build=even(STORY['ref-turning-row-yard-wide'].build);boot(STORY);const st0=window.start,fi0=window.finish;window.names=[...Object.keys(R4),...Object.keys(STORY)];
function average(S,cam,W,H,N,move){if(window.onScene)return window.onScene(S,cam,W,H,move);
 const o={type:T.HalfFloatType,format:T.RGBAFormat,samples:4},rt=new T.WebGLRenderTarget(W,H,o),ac=new T.WebGLRenderTarget(W,H,{type:T.FloatType,format:T.RGBAFormat,depthBuffer:false});
 const add=quad('uniform sampler2D t;uniform float k;varying vec2 v;void main(){vec4 c=min(texture2D(t,v),vec4(8.));gl_FragColor=vec4(c.rgb*k,k);}',{t:{value:rt.texture},k:{value:1/N}},true),out=quad(`uniform sampler2D t;varying vec2 v;vec3 f(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec3 r=f(texture2D(t,v).rgb*.8);r=mix(12.92*r,1.055*pow(r,vec3(1./2.4))-.055,step(.0031308,r));gl_FragColor=vec4(r,1.);}`,{t:{value:ac.texture}},false);
 Rr.toneMapping=T.NoToneMapping;Rr.autoClear=false;Rr.setClearColor(0,1);Rr.setRenderTarget(ac);Rr.clear();for(let i=0;i<N;i++){const[a,b]=ham(i,N);cam.setViewOffset(W,H,a-.5,b-.5,W,H);move(a,b);Rr.setRenderTarget(rt);Rr.clear();Rr.render(S,cam);Rr.setRenderTarget(ac);Rr.render(add,OC)}
 Rr.setRenderTarget(null);Rr.setSize(W,H);Rr.clear();Rr.render(out,OC);OUT=sheet(W,H);OUT.getContext('2d').drawImage(Rr.domElement,0,0)}
/* the bags: warm low sun and an open sky, on beige blocks */
function bagsScene(q){setup();const W=1920*q,H=1200*q,N=q<1?32:160,S=new T.Scene();S.environment=env;S.environmentIntensity=.42;
 const wm=mat({color:'#b9a994',roughness:.95,side:T.DoubleSide,envMapIntensity:.5}),c=[];for(let i=0;i<=40;i++){const t=i/40*PI/2;c.push([-2.2-2.2*Math.sin(t),2.2-2.2*Math.cos(t)])}c.unshift([12,0]);c.push([-4.4,14]);const pos=[],idx=[];c.forEach(([z,y],i)=>{pos.push(-20,y,z,20,y,z);if(i){const a=i*2;idx.push(a-2,a-1,a,a,a-1,a+1)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();S.add(mesh(g,wm));
 const m=grit('#ad9c87',1,1,.35);m.envMapIntensity=.5;m.roughness=.92;S.add(box3(1.9,.95,1.3,m,[-.95,.475,0],.02),box3(1.6,1.75,1.2,m,[1.15,.875,-.5],.02),box3(1.1,.45,1.0,m,[1.75,.225,.75],.02));
 S.add(scale(bag('#b8142a','#e9dccb'),-1.0,.95+.028*6,.1,.28,6),scale(bag('#121212','#3a3a3c'),1.15,1.75+.028*5,-.45,-.35,5));for(const d of [-1,1])S.add(scale(shoe('#c9b79f',d),1.75+d*.17,.45,.75,.45+d*.12,2.9));S.add(scale(helmet('#e9e7e1'),-2.05,.142*3.6*.72,1.25,.5,3.6));const k=clip();k.rotation.x=-PI/2;const kg=new T.Group();kg.add(k);S.add(scale(kg,.35,.034,1.35,.5,8));
 S.traverse(o=>{if(!o.isMesh)return;const m=o.material;if(m.color?.getHexString()==='07080a'){m.clearcoat=0;m.roughness=.3}if(m.clearcoat>.1&&m.clearcoat<.3&&m.normalMap)m.normalScale.set(.2,.2)});
 S.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 const cam=new T.PerspectiveCamera(29,W/H,1,60);cam.position.set(-.35,1.75,8.6);cam.lookAt(-.42,1.72,0);
 const mk=(c,i)=>{const l=new T.DirectionalLight(c,i);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:30});l.shadow.bias=-.0005;l.shadow.normalBias=.008;l.target.position.set(0,1.2,0);S.add(l,l.target);return l},sun=mk('#ffe9cf',3.1),sky=mk('#fff6ec',1.5);let n=0;
 average(S,cam,W,H,N,(a,b)=>{const R=Math.sqrt(a)*.45,t=b*2*PI;sun.position.set(-6+R*Math.cos(t),6.4+R*Math.sin(t),6.2);const y=.15+.85*b,e=Math.sqrt(1-y*y),f=(n++*.618034%1)*2*PI;sky.position.set(e*Math.cos(f)*10,1.2+y*10,Math.abs(e*Math.sin(f))*10+1)})}
/* ---------- the night picture: hard flash, green and blue lamps, averaged like the cut-outs ---------- */
function nightEnv(){const S=new T.Scene(),b=(x,y,z,w,h,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);S.add(m)};S.background=new T.Color(.012,.014,.016);b(-7,2,-.5,3,7,'#35ff9a',3.2);b(7,2,-1.5,2.4,7,'#4a62ff',5);b(2.5,5,6,2.2,2.2,'#fff4e8',16);b(-3,6,4,3,1,'#ffffff',4);return S}
const grit=(base,x,y,bump)=>{reseed(21);const t=canvas(1024,1024,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){g.fillStyle=`rgba(${rr(0,1)<.55?'0,0,0':'255,255,255'},${rr(.01,.05)})`;const q=rr(1,9);g.beginPath();g.ellipse(rr(0,w),rr(0,h),q,q*rr(.5,1),rr(0,3),0,7);g.fill()}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y);t.anisotropy=8;const n=stoneN();n.wrapS=n.wrapT=T.RepeatWrapping;n.repeat.set(x*2,y*2);return mat({map:t,normalMap:n,normalScale:new T.Vector2(bump,bump),roughness:.82})};
function night(q){setup();const W=1920*q,H=1200*q,N=q<1?16:72,S=new T.Scene();const p=new T.PMREMGenerator(Rr);S.environment=p.fromScene(nightEnv(),.02).texture;S.environmentIntensity=.75;
 const fl=grit('#33373a',6,6,.5),wl=grit('#3b4142',8,4,.35);fl.roughness=.42;fl.envMapIntensity=.4;wl.envMapIntensity=.12;S.add(plane(30,30,fl,[0,0,0],[-PI/2,0,0]),plane(30,14,wl,[0,7,-3.2]));
 // steel shutter behind: flat slats
 const sl=mat({color:'#3c4446',roughness:.55,metalness:.35});for(let i=0;i<17;i++)S.add(box3(5.6,.25,.06,sl,[-2.0,.16+i*.27,-3.12],.02));for(const x of [-4.9,.9])S.add(box3(.16,4.8,.16,sl,[x,2.4,-3.08],.02));
 S.add(scale(look(LOOKS[5]),.95,0,.3,-.42));const rail=metal2('#a9adb0');S.add(mesh(new T.CylinderGeometry(.03,.03,4.4,24),rail,[4.4,3.55,-1.2],[0,0,PI/2]),mesh(new T.CylinderGeometry(.03,.03,3.55,24),rail,[2.25,1.775,-1.2]));
 ['track-two','puffer','road-coat'].forEach((n,i)=>{const G=new T.Group();G.add(PIECES[n]());G.add(stand(1.468,true));G.children[1].children.splice(0,2);S.add(scale(G,2.85+i*.86,.40,-1.2,-.75+i*.05,2.1))});
 S.add(box3(2.1,.5,1.0,mat({color:'#26292b',roughness:.5}),[-1.55,.25,.1],.03));S.add(scale(helmet('#e9e7e1',RED),-2.08,.5+.142*2.3*.72,.05,.5,2.3));S.add(scale(bag('#c8142a','#efe9df'),-1.02,.5+.028*2.3,.25,.25,2.3));
 S.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 const cam=new T.PerspectiveCamera(27,W/H,1,60);cam.position.set(.5,1.75,9.6);cam.lookAt(.35,1.85,0);
 const L=[['#fff3e6',430,[2.3,4.4,7.4],[.9,1.9,0],.30,.42],['#3dffa0',120,[-5.6,3.2,.4],[-1.6,1.4,-2.6],.55,.8],['#4058ff',380,[5.4,4.2,-1.6],[1.4,1.6,-.6],.55,.8],['#ffeeda',95,[-2.6,3.6,4.2],[-1.5,.7,.1],.3,.30]].map(([c,i,a,t,r,an])=>{const l=new T.SpotLight(c,i,0,an,.75,2);l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.camera.near=.5;l.shadow.camera.far=22;l.shadow.bias=-.0004;l.shadow.normalBias=.006;l.target.position.set(...t);S.add(l,l.target);return{l,a:new T.Vector3(...a),r}});
 average(S,cam,W,H,N,(a,b)=>{const R=Math.sqrt(a),t=b*2*PI;for(const x of L)x.l.position.copy(x.a).add(new T.Vector3(R*Math.cos(t)*x.r,R*Math.sin(t)*x.r,0))})}
R4['ref-turning-row-night-wide']=night;R4['ref-turning-row-bags-wide']=bagsScene;delete STORY['ref-turning-row-bags-wide'];window.names=[...Object.keys(R4),...Object.keys(STORY)];
window.start=async(n,s)=>{if(!R4[n])return st0(n,s);await document.fonts.ready;if(s<.2){window.p={samples:9999};OUT=sheet(8,8);return}R4[n](s);window.p={samples:9999}};
window.finish=()=>OUT?{png:OUT.toDataURL('image/png'),black:0}:fi0();
