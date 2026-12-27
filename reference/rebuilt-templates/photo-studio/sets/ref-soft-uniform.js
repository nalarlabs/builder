// Everyday activewear and basics, no people: 25 hanging garments cut out on nothing (front and back), one snowy rail, three wall pictures and a folded pile.
import { T, mat, mesh, boot, SIZE, RoundedBoxGeometry, canvas, normalFrom, noise, rr, R, stoneN, reseed, lathe, prof } from '../kit.js';
import { top, pants, stand, CLOTH as C } from '../models/ref-turning-row.js';
import { cap, sock } from '../models/street-extra.js';
import { foldedKnit, foldedTee } from '../models/clothes.js';
const PI=Math.PI,memo={},M=(k,f)=>memo[k]||(memo[k]=f()),tech=c=>M('t'+c,()=>{const t=C.tech(c);t.m.roughness=.86;t.m.sheen=.25;t.m.sheenRoughness=.7;t.amp=.26;return t}),jer=c=>M('j'+c,()=>C.jersey(c)),cot=c=>M('c'+c,()=>C.cotton(c));
const X={mul:'#4a1c2a',navy:'#1d2538',pink:'#cda8ae',black:'#121214',white:'#e2ddd1',coffee:'#3a2e29',oat:'#b8a68f',mauve:'#8c6a7a',sea:'#4a5456',cherry:'#2e0c17',grey:'#a9aaac',red:'#8f1420'};
/* ---------- hangers ---------- */
const steel=()=>M('st',()=>mat({color:'#c3c6ca',metalness:1,roughness:.24}));
const hook=y=>mesh(new T.TorusGeometry(.021,.0034,14,50,PI*1.45),steel(),[0,y+.045,-.006],[0,0,-PI*.42]);
const topHanger=()=>{const G=new T.Group();G.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[-.165,1.372,-.004],[-.09,1.418,-.004],[0,1.452,-.006],[.09,1.418,-.004],[.165,1.372,-.004]].map(p=>new T.Vector3(...p))),60,.0065,12),mat({color:'#e6e3dc',roughness:.5})));G.add(mesh(new T.CylinderGeometry(.0034,.0034,.085,14),steel(),[0,1.492,-.006]),hook(1.51));return G};
const clipHanger=y=>{const G=new T.Group();G.add(mesh(new T.CylinderGeometry(.0042,.0042,.29,16),steel(),[0,y+.03,0],[0,0,PI/2]));for(const d of [-1,1]){G.add(mesh(new RoundedBoxGeometry(.026,.052,.022,3,.004),mat({color:'#e6e3dc',roughness:.5}),[d*.1,y+.006,.088]));G.add(mesh(new RoundedBoxGeometry(.018,.012,.1,3,.003),steel(),[d*.1,y+.03,.04]))}G.add(mesh(new T.CylinderGeometry(.0036,.0036,.06,14),steel(),[0,y+.058,0]),hook(y+.07));return G};

// some trims are drawn inside out: turn their triangles round so they catch the light
const right=G=>{G.traverse(m=>{if(!m.isMesh||!m.geometry.index)return;const g=m.geometry,p=g.attributes.position,n=g.attributes.normal,I=g.index.array,a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),q=new T.Vector3();let s=0;for(let i=0;i<I.length;i+=3*Math.max(1,Math.floor(I.length/900))){a.fromBufferAttribute(p,I[i]);b.fromBufferAttribute(p,I[i+1]);c.fromBufferAttribute(p,I[i+2]);b.sub(a);c.sub(a);b.cross(c);q.fromBufferAttribute(n,I[i]);s+=Math.sign(b.dot(q))}if(s<0)for(let i=0;i<I.length;i+=3){const t=I[i+1];I[i+1]=I[i+2];I[i+2]=t}});return G};
// cut a real neck and real armholes out of a sleeveless piece
const cutOut=(G,{neck=1.30,back=1.37,w=.064,arm=1.235,strap=.098}={})=>{const m=G.children[0],g=m.geometry,p=g.attributes.position,I=[...g.index.array],n=p.count,out=new Uint8Array(n),edge=y=>{const t=Math.min(1,Math.max(0,(y-arm)/(1.43-arm)));return .165-(.165-strap)*Math.pow(t,.42)},nk=(x,z)=>(z>0?neck:back)+Math.pow(Math.abs(x)/w,3)*(1.44-(z>0?neck:back));
 for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(y>arm&&Math.abs(x)>edge(y))out[i]=1;else if(Math.abs(x)<w*1.02&&y>nk(x,z))out[i]=2;else if(y>1.437)out[i]=2}
 const J=[];for(let i=0;i<I.length;i+=3)if(!(out[I[i]]&&out[I[i+1]]&&out[I[i+2]]))J.push(I[i],I[i+1],I[i+2]);
 for(let i=0;i<n;i++){if(out[i]===1)p.setX(i,Math.sign(p.getX(i))*edge(p.getY(i)));else if(out[i]===2){const x=p.getX(i),z=p.getZ(i),y=p.getY(i);p.setY(i,Math.min(y,1.437,Math.abs(x)<w*1.02?nk(x,z):9))}}
 g.setIndex(J);const keep=[m,...G.children.slice(1).filter(c=>{const b=new T.Box3().setFromObject(c);return b.max.y<arm})];G.children.length=0;keep.forEach(c=>G.add(c));return G};
const smallHanger=()=>{const G=topHanger();G.children[0].scale.set(.62,1,1);G.children[0].position.y=-.018;return G};
const T1=o=>()=>{const G=new T.Group(),t=top(o);if(!o.sleeve&&o.sleeve!==undefined)cutOut(t,o.cut);G.add(t);if(o.collar!=='hood')G.add(o.slim||o.sleeve===0?smallHanger():topHanger());return right(G)},P1=(o)=>()=>{const G=new T.Group(),p=pants(o);if(o.plain){const k=p.children;[0,1,3,4,6].map(i=>k[i]).forEach((c,i,a)=>{if(!i)p.children=[];p.children.push(c)})}G.add(p,clipHanger(1.03));return right(G)};
const leg=(c,sd)=>P1({cloth:tech(c),thigh:.079,knee:.048,hemW:.036,len:.10,folds:.6,stack:.5,sd,noside:1,plain:1});
const sweat=(c,sd,o={})=>P1({cloth:jer(c),thigh:.098,knee:.094,hemW:.108,len:.03,slouch:.010,elastic:true,sd,...o});
const ink=(c,at=[.175,1.29,.055])=>({ink:c,inkAt:at});
const stripes=(c,h=.105)=>({c,torso:(u,v)=>{const y=v<.72?.90+.47*v/.72:1.37+.108*(v-.72)/.28;return((y-.90)%h)/h>.5?1:0},sleeve:(u,v)=>((v*.72+.02)%h)/h>.5?1:0});
const PIECES={
 'leggings-mulberry':leg(X.mul,2),'leggings-black':leg(X.black,5),'leggings-pink':leg(X.pink,7),'leggings-navy':leg(X.navy,9),'leggings-coffee':leg(X.coffee,12),
 'zip-mulberry':T1({cloth:tech(X.mul),hem:.98,fit:-.004,waist:-.002,zip:true,collar:'stand',teeth:'#6d3445',zipTape:X.mul,princess:1,folds:.6,slim:1,sd:3}),
 'zip-navy':T1({cloth:tech(X.navy),hem:.98,fit:-.004,waist:-.002,zip:true,collar:'stand',teeth:'#40495e',zipTape:X.navy,princess:1,folds:.6,slim:1,sd:6}),
 'funnel-navy':T1({cloth:jer(X.navy),hem:.95,fit:.046,waist:.034,band:.05,sleeveW:.012,zip:true,zipFrom:1.27,collar:'stand',teeth:'#c9ccd2',zipTape:X.navy,...ink('#e8e8e4'),sd:4}),
 'tank-white':T1({cloth:tech(X.white),hem:.99,fit:-.006,waist:-.004,sleeve:0,folds:.6,cut:{neck:1.285,back:1.33},sd:8}),
 'bra-pink':T1({cloth:tech(X.pink),hem:1.165,fit:-.006,waist:.0,band:.03,sleeve:0,folds:.45,cut:{neck:1.275,back:1.31,arm:1.22,strap:.088},sd:9}),
 'bra-mulberry':T1({cloth:tech(X.mul),hem:1.165,fit:-.006,waist:.0,band:.03,sleeve:0,folds:.45,cut:{neck:1.275,back:1.31,arm:1.22,strap:.088},sd:11}),
 'hoodie-pink':T1({cloth:jer(X.pink),hem:.93,fit:.044,waist:.030,band:.05,sleeveW:.010,collar:'hood',zip:true,teeth:'#d9d2cf',zipTape:'#c08e9a',pockets:1,sd:10}),
 'hoodie-grey':T1({cloth:jer(X.grey),hem:.93,fit:.044,waist:.030,band:.05,sleeveW:.010,collar:'hood',zip:true,teeth:'#e4e4e2',zipTape:'#8d8e90',pockets:1,...ink('#f4f4f0'),sd:13}),
 'hoodie-sea':T1({cloth:jer(X.sea),hem:.93,fit:.044,waist:.030,band:.05,sleeveW:.010,collar:'hood',zip:true,teeth:'#c9cfcf',zipTape:X.sea,pockets:1,...ink('#eef0ee'),sd:15}),
 'hoodie-cherry':T1({cloth:jer(X.cherry),hem:.90,fit:.046,waist:.034,band:.05,sleeveW:.012,collar:'hood',kanga:1,sd:17}),
 'crew-oat':T1({cloth:jer(X.oat),hem:.92,fit:.046,waist:.034,band:.055,sleeveW:.012,nk:.008,...ink('#f3ecdf',[.25,1.29,.055]),sd:19}),
 'henley-mauve':T1({cloth:jer(X.mauve),hem:.93,fit:.044,waist:.034,band:.05,sleeveW:.012,collar:'stand',zip:true,zipFrom:1.29,teeth:'#efe6ea',zipTape:X.mauve,...ink('#f6eef2'),sd:21}),
 'cardigan-grey':T1({cloth:jer('#b3b5b6'),hem:.95,fit:.046,waist:.036,band:.05,sleeveW:.012,nk:.014,buttons:1,sd:23}),
 'stripe-coffee':T1({cloth:jer('#dccfbf'),hem:.90,fit:.044,waist:.034,sleeveW:.012,collar:'shirt',panel:stripes('#33261f'),sd:25}),
 'track-red':T1({cloth:tech(X.red),hem:.93,fit:.042,waist:.034,band:.045,sleeveW:.012,zip:true,collar:'stand',teeth:'#d6d8dc',panel:{c:'#451019',torso:(u,v)=>v>.60?1:0,sleeve:(u,v)=>v<.36?1:0},sd:27}),
 'sweats-mulberry':sweat(X.mul,3),'sweats-coffee':sweat(X.coffee,6),'sweats-oat':sweat(X.oat,8),
 'tee-white':T1({cloth:jer('#e6e4de'),hem:.86,fit:.030,waist:.016,nk:.014,neck:1.455,sleeve:'short',sleeveW:.006,...ink('#2a2a2c'),sd:29}),
 'tee-navy':T1({cloth:jer(X.navy),hem:.86,fit:.030,waist:.016,nk:.014,neck:1.455,sleeve:'short',sleeveW:.006,...ink('#e8e8e4'),sd:31}),
 'socks-cream':()=>socks('#e6dcc8','#33261f'),'socks-black':()=>socks('#17171a',null),'socks-white':()=>socks('#efeeea','#1d2538'),
 'cap-black':()=>{reseed(5);const g=cap({color:'#1b1b1d',thread:'#3a3a3d',curve:.42});g.scale.setScalar(.16);g.rotation.y=-.62;const G=new T.Group();G.add(g);return G}};
function socks(c,s){const G=new T.Group();[0,1].forEach(i=>{const k=sock({color:c,seed:3+i*4,paint:s?(g,w,h)=>{g.fillStyle=s;for(const y of [.045,.085])g.fillRect(0,h*(y+.02),w,h*.022)}:null});k.scale.setScalar(.19);k.rotation.set(PI/2,0,0);const q=new T.Group();q.add(k);q.position.set(i*.13-.12,i*.035,i*.03);q.rotation.z=-.10+i*.16;G.add(q)});return G}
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
function snap(G,w,h,N,cy,hh,{elev=.06,exposure=.92}={}){setup();const S=new T.Scene();S.add(G);S.environment=env;S.environmentIntensity=.55;const l=new T.DirectionalLight('#fff',1);l.castShadow=true;l.shadow.mapSize.set(1536,1536);const r=hh*.62;Object.assign(l.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:.05,far:r*6});l.shadow.bias=-.0006;l.shadow.normalBias=hh*.0014;l.target.position.set(0,cy,0);S.add(l,l.target);
 G.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 const fov=18,D=hh/2/Math.tan(fov*PI/360),cam=new T.PerspectiveCamera(fov,w/h,D*.3,D*2);cam.position.set(0,cy+Math.sin(elev)*D,Math.cos(elev)*D);cam.lookAt(0,cy,0);
 const o={type:T.HalfFloatType,format:T.RGBAFormat,samples:4},rt=new T.WebGLRenderTarget(w,h,o),ac=new T.WebGLRenderTarget(w,h,{type:T.FloatType,format:T.RGBAFormat,depthBuffer:false});
 const add=quad('uniform sampler2D t;uniform float k;varying vec2 v;void main(){vec4 c=min(texture2D(t,v),vec4(12.));gl_FragColor=c*k;}',{t:{value:rt.texture},k:{value:1/N}},true);
 const out=quad(`uniform sampler2D t;uniform float e;varying vec2 v;vec3 f(vec3 x){x*=e;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec4 c=texture2D(t,v);vec3 r=c.a>.002?c.rgb/c.a:vec3(0.);r=f(r*.8);r=mix(12.92*r,1.055*pow(r,vec3(1./2.4))-.055,step(.0031308,r));gl_FragColor=vec4(r*c.a,c.a);}`,{t:{value:ac.texture},e:{value:exposure}},false);
 Rr.toneMapping=T.NoToneMapping;Rr.autoClear=false;Rr.setClearColor(0,0);Rr.setRenderTarget(ac);Rr.clear();lights(N).forEach(([d,p],i)=>{const[a,b]=ham(i,N);cam.setViewOffset(w,h,a-.5,b-.5,w,h);l.position.set(0,cy,0).addScaledVector(d,r*3);l.intensity=p*.42*.42/.42;Rr.setRenderTarget(rt);Rr.clear();Rr.render(S,cam);Rr.setRenderTarget(ac);Rr.render(add,OC)});
 Rr.setRenderTarget(null);Rr.setSize(w,h);Rr.clear();Rr.render(out,OC);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(Rr.domElement,0,0);rt.dispose();ac.dispose();l.shadow.map?.dispose();return c}

const free=G=>G.traverse(o=>o.isMesh&&o.geometry.dispose()),sheet=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const box=G=>{const b=new T.Box3().setFromObject(G);return[(b.min.y+b.max.y)/2,b.max.y-b.min.y,b.max.x-b.min.x,(b.min.x+b.max.x)/2]};let OUT;
// one sheet, 9 across, 720 x 900 each: all fronts, then all backs. The hanger is part of the picture.
const PW=720,PH=900,NAMES=Object.keys(PIECES);
const goods=s=>{const k=s<1?.4:1,cols=9;OUT=sheet(cols*PW*k,Math.ceil(NAMES.length*2/cols)*PH*k);const g=OUT.getContext('2d');NAMES.forEach((n,i)=>{const G=PIECES[n](),[cy,h,w,cx]=box(G),x=new T.Group();G.position.x-=cx;x.add(G);const hh=Math.max(h/.92,w/.92*PH/PW),e=n==='cap-black'?.16:.03;for(const[t,j]of[[0,i],[/sock/.test(n)?0:PI,i+NAMES.length]]){x.rotation.y=t;g.drawImage(snap(x,PW*k,PH*k,s<1?24:72,cy,hh,{elev:e}),(j%cols)*PW*k,Math.floor(j/cols)*PH*k)}free(x)})};
const R4={'ref-soft-uniform-items':goods};SIZE.wide=[2000,1100];
const even=f=>function(S,o){f(S,o);S.traverse(m=>{if(!m.isMesh)return;let g=m.geometry;if(!g.index){g=m.geometry=g.clone();g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))}const n=g.attributes.position.count;if(!g.attributes.color)g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3).fill(1),3));if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(n*2),2));for(const k of Object.keys(g.attributes))if(!['position','normal','uv','color'].includes(k))g.deleteAttribute(k)})};


/* ---------- the pictures ---------- */
const plane=(w,h,m,p,r=[0,0,0])=>mesh(new T.PlaneGeometry(w,h),m,p,r),put=(S,n,x,y,z,ry=0,k=2.6)=>{const o=typeof n==='string'?PIECES[n]():n;o.scale.setScalar(k);o.position.set(x,y,z);o.rotation.y=ry;S.add(o);return o};
const pipe=(S,a,b,r=.022)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),m=mesh(new T.CylinderGeometry(r,r,A.distanceTo(B),24),steel());m.position.copy(A).lerp(B,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize());S.add(m)};
// short soft pile: a bumpy grid with patches where the pile lies the other way
const n2=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,h=(a,b)=>{const q=Math.sin(a*127.1+b*311.7)*43758.5453;return q-Math.floor(q)},s=t=>t*t*(3-2*t);return(h(i,j)*(1-s(f))+h(i+1,j)*s(f))*(1-s(g))+(h(i,j+1)*(1-s(f))+h(i+1,j+1)*s(f))*s(g)};
const ground=(S,a,b,{bump=.05,hill=0,z0=-3,z1=7}={})=>{const nx=420,nz=300,W=20,pos=[],col=[],idx=[],uv=[],A=new T.Color(a),B=new T.Color(b),c=new T.Color();for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=(i/nx-.5)*W,z=z0+(z1-z0)*j/nz,p=n2(x*2.1,z*2.6)*.6+n2(x*6,z*7)*.4;pos.push(x,(R()-.5)*bump*.5+p*bump+hill*n2(x*.45+3,z*.5+7)*(z<1?1:.6)-hill*.5,z);c.copy(A).lerp(B,Math.min(1,Math.max(0,(p-.3)*2.2)));col.push(c.r,c.g,c.b);uv.push(x,z);if(i<nx&&j<nz){const q=j*(nx+1)+i;idx.push(q,q+nx+1,q+1,q+1,q+nx+1,q+nx+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();S.add(mesh(g,mat({color:'#fff',vertexColors:true,roughness:1,sheen:.4,sheenColor:new T.Color('#fff'),sheenRoughness:.8})))};
const wall=(S,c,z=-1.6)=>S.add(plane(34,18,mat({color:c,roughness:.95}),[0,6,z]));
// far mountains: a real height field, snow where it is flat and blue rock where it is steep
const ridge=(x,y)=>{let a=0,k=1,f=1,w=1;for(let o=0;o<6;o++){const r=1-Math.abs(2*n2(x*f+o*7.3,y*f+o*3.1)-1);a+=r*r*k*w;w=Math.min(1,r*1.4);k*=.5;f*=2.07}return a};
const peaks=S=>{const nx=520,nz=330,W=90,z0=-74,z1=-13,pos=[],col=[],idx=[],uv=[],H=(x,z)=>{const t=Math.min(1,Math.max(0,(z1-z)/38));return -1.2+t*t*(3-2*t)*(ridge(x*.055+4.2,z*.06+9)*13.5+1.5)},rock=new T.Color('#4d6a80'),snow=new T.Color('#eaf1f4'),c=new T.Color();for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=(i/nx-.5)*W,z=z0+(z1-z0)*j/nz,h=H(x,z),e=.18,gx=(H(x+e,z)-H(x-e,z))/(2*e),gz=(H(x,z+e)-h)/e,sl=Math.hypot(gx,gz)+(n2(x*3,z*3)-.5)*.9;pos.push(x,h,z);c.copy(snow).lerp(rock,Math.min(1,Math.max(0,(sl-1.15)*1.3))*.85);col.push(c.r,c.g,c.b);uv.push(x,z);if(i<nx&&j<nz){const q=j*(nx+1)+i;idx.push(q,q+nx+1,q+1,q+1,q+nx+1,q+nx+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();S.add(mesh(g,mat({color:'#fff',vertexColors:true,roughness:.95})));
 S.add(plane(190,80,mat({color:'#000',emissive:new T.Color('#9dbdd3'),emissiveIntensity:.95}),[0,20,-80]))};
const base={backdrop:false,leaves:false};
const soft=(S,p,w,h,k,to=[0,2,0],c='#ffffff')=>{const l=new T.RectAreaLight(c,k,w,h);l.position.set(...p);l.lookAt(...to);S.add(l)};
const STORY={
 // opening: a rail of dark red and pale grey against a cold wall
 'ref-soft-uniform-open-wide':{...base,wall:'#c3cbd2',cam:[0,1.9,9.4],look:[0,1.92,0],fov:22,fStop:7,focus:[0,2,.2],sun:[1.2,1.0,1.5],sunPower:520,fill:.80,exposure:.80,seed:4,build(S){wall(S,'#c9d0d6');ground(S,'#7f8a8a','#a9b1ae',{bump:.07});
  const y=3.66;pipe(S,[-9,y,-.25],[9,y,-.25],.026);const k=2.75,at=y-1.512*k,ap=y-1.082*k,ah=y-1.70*k;
  put(S,'crew-oat',-4.05,at,-.25,.45,k);put(S,'zip-mulberry',-2.72,at,-.25,.34,k);put(S,'sweats-mulberry',-1.42,ap,-.25,.20,k);put(S,'hoodie-cherry',-.02,ah,-.25,.06,k);put(S,'leggings-mulberry',1.28,ap,-.25,-.12,k);
  put(S,'cardigan-grey',2.55,at,-.25,-.26,k);put(S,'sweats-coffee',3.98,ap,-.25,-.40,k)}},
 // second opening: brown on warm grey, one long shadow
 'ref-soft-uniform-brown-wide':{...base,wall:'#cfcbc4',cam:[0,2.1,9.2],look:[0,2.0,0],fov:22.5,fStop:7,focus:[0,2,.2],sun:[1.7,.75,1.5],sunPower:620,fill:.62,exposure:.80,seed:6,build(S){wall(S,'#d2cec7',-.75);
  const k=2.75,peg=(x,y)=>S.add(mesh(new T.CylinderGeometry(.045,.045,.55,30),steel(),[x,y,-.5],[PI/2,0,0]));const Y=3.72;
  for(const[n,x,ry,a]of[['sweats-coffee',-2.35,.2,1.082],['stripe-coffee',-.55,.08,1.512],['leggings-coffee',1.12,-.1,1.082],['crew-oat',2.75,-.16,1.512]]){peg(x,Y);put(S,n,x,Y-a*k,-.28,ry,k)}}},
 // the winter picture: a rail left outside in the snow
 'ref-soft-uniform-snow-wide':{...base,wall:'#d5e3ea',cam:[.5,1.5,9.6],look:[.62,2.05,0],fov:21.5,fStop:1.1,focus:[.6,2.2,.1],sun:[-1.3,1.0,1.1],sunPower:640,fill:.78,exposure:.60,seed:9,build(S){peaks(S);ground(S,'#aebfc8','#c9d5da',{bump:.05,hill:.7,z0:-14,z1:7});
  const y=3.66,k=2.6;pipe(S,[-2.0,y,0],[3.4,y,0],.03);for(const x of [-1.95,3.35]){pipe(S,[x,-.4,-.5],[x,y,0],.03);pipe(S,[x,-.4,.6],[x,y,0],.03)}
  const at=y-1.512*k,ap=y-1.082*k;put(S,'track-red',-1.2,at,0,.30,k);put(S,'stripe-coffee',.28,at,0,.10,k);put(S,'leggings-navy',1.42,ap,0,-.2,k);put(S,'hoodie-grey',2.55,y-1.70*k,0,-.22,k)}},
 // calm middle picture: a pink hoodie over navy leggings, one of each
 'ref-soft-uniform-start-wide':{...base,wall:'#dcdad5',cam:[0,2.0,9.4],look:[0,1.95,0],fov:23,fStop:8,focus:[0,2,.2],sun:[-1.5,1.0,1.5],sunPower:420,fill:.78,exposure:.82,seed:12,build(S){wall(S,'#dedcd7',-.7);const k=3.4;S.add(mesh(new T.CylinderGeometry(.045,.045,.5,30),steel(),[0,3.76,-.46],[PI/2,0,0]));const h=PIECES['hoodie-pink'](),l=PIECES['leggings-navy']().children[0];l.position.set(0,-.01,-.02);l.scale.set(.94,1,.86);const G=new T.Group();G.add(h,l);put(S,G,0,3.78-1.70*k,-.24,-.08,k)}},
 // folded pile
 'ref-soft-uniform-fold-wide':{...base,wall:'#d8d9d8',cam:[0,2.3,9.2],look:[0,1.12,0],fov:22,fStop:4,focus:[0,1.2,.9],sun:[-1.35,1.05,1.0],sunPower:560,fill:.72,exposure:.78,seed:15,build(S){wall(S,'#dadbd9',-2.4);ground(S,'#8d9695','#b3bab7',{bump:.07});const L={bg:'#f1efea',fg:'#141414',name:'NALAR',size:215,font:'"Helvetica Neue"'};
  const pile=(x,z,cs,ry=0,s=1)=>{let y=.05;cs.forEach((c,i)=>{const f=foldedKnit({color:c,wide:.94,seed:5+i*3+x,detail:1,label:i===cs.length-1?L:null});f.position.set(x+rr(-.03,.03),y,z);f.rotation.y=ry+rr(-.05,.05);f.scale.setScalar(s);S.add(f);y+=.43*s})};
  pile(-2.45,-.1,[X.navy,X.sea,'#d6d3cb',X.pink],.12);pile(-.1,.1,[X.coffee,X.mul,X.oat],-.04);pile(2.3,-.2,[X.black,X.grey,X.mauve,X.cherry,'#e2ddd1'],-.14);
  for(const[c,s,x,z,ry]of[['#e6dcc8','#33261f',-1.2,1.75,.5],['#e6dcc8','#33261f',-.85,1.9,.72],['#efeeea',X.navy,1.05,1.85,-.3]]){const k=sock({color:c,seed:3+x,paint:(g,w,h)=>{g.fillStyle=s;for(const y of [.065,.105])g.fillRect(0,h*y,w,h*.022)}});k.scale.setScalar(.62);k.position.set(x,.06+(x===-.85?.07:0),z);k.rotation.y=ry;S.add(k)}}}};
for(const k in STORY)STORY[k].build=even(STORY[k].build);
boot(STORY);const st0=window.start,fi0=window.finish;window.names=[...Object.keys(R4),...Object.keys(STORY)];
window.start=async(n,s)=>{if(!R4[n])return st0(n,s);await document.fonts.ready;if(s<.2){window.p={samples:9999};OUT=sheet(8,8);return}R4[n](s);window.p={samples:9999}};
window.finish=()=>OUT?{png:OUT.toDataURL('image/png'),black:0}:fi0();
