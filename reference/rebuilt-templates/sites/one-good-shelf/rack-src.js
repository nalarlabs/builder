// Live 3D of the rack: the assembly film on the home page, the size chooser on the item page, and the cut-out part pictures.
// Build: from photo-studio/  npx esbuild ../sites/one-good-shelf/rack-src.js --bundle --minify --alias:three=./node_modules/three --outfile=../sites/one-good-shelf/rack.js   (three.js, MIT licence)
import * as T from 'three';
import { rackKit } from '../../photo-studio/models/ref-one-good-shelf.js';
const K=rackKit(T),ease=t=>t<0?0:t>1?1:1-Math.pow(1-t,3),io=t=>t<0?0:t>1?1:t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
const FIN={raw:'#d3d5d6',black:'#1d1e1f',orange:'#ff7430',blue:'#2c5a8f',sand:'#cdbd9f',green:'#3f6a52'};
function brushed(){const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,1024,1024);let s=9;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<7000;i++){const v=r()<.5?0:255;g.fillStyle=`rgba(${v},${v},${v},${r()*.16})`;g.fillRect(r()*1200-200,r()*1024,60+r()*400,.6+r()*1.2)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
// soft light-to-dark sweep over a plate, like a big lamp from one side
function sheen(){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),l=g.createLinearGradient(20,10,236,250);l.addColorStop(0,'#fff');l.addColorStop(.3,'#cfcfcf');l.addColorStop(.52,'#f1f1f1');l.addColorStop(.78,'#b4b4b4');l.addColorStop(1,'#8c8c8c');g.fillStyle=l;g.fillRect(0,0,256,256);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.offset.set(.5,.5);t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return t}
// a small photo studio: white tent with dark strips, so the metal gets clear light and dark edges
function studio(r){const S=new T.Scene();S.background=new T.Color(.5,.51,.52);const b=(c,k,p,s)=>{const m=new T.Mesh(new T.PlaneGeometry(...s),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);S.add(m)};
 b('#fff',2.3,[0,6,1],[7,3]);b('#fff',2.6,[-6,2.5,3],[2.6,7]);b('#fff',1.5,[6,1,4],[1.6,7]);b('#fff',.95,[.2,1,8],[4.6,7]);b('#000',1,[2.9,1,6],[2,9]);b('#0b0b0c',1,[-2.8,.4,6.5],[1.3,9]);b('#050505',1,[6.5,1,-.5],[4,8]);b('#111',1,[-6.5,0,-2],[3,9]);b('#0c0c0c',1,[0,-6,0],[9,9]);b('#000',1,[1,5.5,-4],[9,2.4]);b('#fff',1.6,[0,1,-7],[9,6]);
 const p=new T.PMREMGenerator(r),t=p.fromScene(S,.015).texture;p.dispose();return t}
function engine(canvas,{dpr=Math.min(devicePixelRatio||1,1.75),keep=false}={}){
 const r=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:keep});r.setPixelRatio(dpr);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.02;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
 const S=new T.Scene();S.environment=studio(r);const L=new T.DirectionalLight('#fff',1.5);L.position.set(-3,8,4);L.castShadow=true;L.shadow.mapSize.set(1024,1024);Object.assign(L.shadow.camera,{left:-5,right:5,top:6,bottom:-6,near:.5,far:24});L.shadow.bias=-.0006;L.shadow.normalBias=.012;L.shadow.radius=7;S.add(L);
 const tex=brushed(),shade=sheen(),C=new T.PerspectiveCamera(26,1,.05,100);
 // Every surface gets its own unevenness, worked out on the graphics card from its place on the part (millimetres):
 // roughness, a faint normal, colour drift, shade around rods, holes' neighbours and under plates, and a lighter edge at glancing angles.
 const life=(m,{rough=.12,bump=.05,rim=.3,plate=false,seed=0}={})=>{const u=m.userData.rods={value:new T.Vector2(183,133)};m.customProgramCacheKey=()=>'life'+plate;m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uR:u,uK:{value:new T.Vector4(rough,bump,rim,seed)}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO,vON;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;vON=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vO,vON;uniform vec2 uR;uniform vec4 uK;
float hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ns(p)*.55+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.15;}
float contact(){${plate?'vec2 d=abs(vO.xz)-uR;float r=length(d);return 1.-.5*(1.-smoothstep(9.,26.,r))-.18*(1.-smoothstep(-.9,.2,vON.y));':'return 1.;'}}`)
  .replace('#include <color_fragment>','#include <color_fragment>\nvec3 pn=vO+uK.w;float wear=fb(pn*.021),fine=fb(pn*vec3(.05,.6,.6));diffuseColor.rgb*=(.95+.1*wear)*mix(1.,contact(),.55);')
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(wear-.5)*2.*uK.x+(fine-.5)*uK.x,.04,1.);')
  .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{float e=9.,a=ns(pn*.03);vec3 g=vec3(ns((pn+vec3(e,0,0))*.03)-a,ns((pn+vec3(0,e,0))*.03)-a,ns((pn+vec3(0,0,e))*.03)-a);normal=normalize(normal-uK.y*(g-normal*dot(g,normal)));}')
  .replace('#include <opaque_fragment>','outgoingLight*=mix(1.,contact(),.6);\n{float f=pow(1.-saturate(dot(normal,normalize(vViewPosition))),4.);outgoingLight+=f*uK.z*vec3(.95,.98,1.)*(.35+.65*wear);}\n#include <opaque_fragment>')};return m};
 const alu=f=>life(f==='raw'||!f?new T.MeshStandardMaterial({color:FIN.raw,metalness:.95,roughness:.34,map:shade,bumpMap:tex,bumpScale:.5}):new T.MeshStandardMaterial({color:FIN[f]||f,metalness:.12,roughness:.46}),{plate:true,rough:f==='raw'||!f?.09:.045,bump:f==='raw'||!f?.045:.02,rim:f==='raw'||!f?.16:.22,seed:f?f.length*37.7:0});
 const steel=life(new T.MeshStandardMaterial({color:'#b9bcbe',metalness:1,roughness:.13}),{rough:.035,bump:.012,rim:.2,seed:91});
 const size=()=>{const w=canvas.clientWidth||1,h=canvas.clientHeight||1;r.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()};
 return{r,S,C,alu,steel,size,draw:()=>r.render(S,C)}}
const pose=(C,p,l,fov)=>{C.position.set(...p);C.fov=fov;C.updateProjectionMatrix();C.lookAt(...l)};
const LEN=16;
function film(E){const a=E.alu(),st=E.steel,A=new T.Group(),B=new T.Group(),D=new T.Group();
 // 1: the plate faces you, four cap nuts fly in
 const pl=K.mk(K.plateGeo(400,300,false),a);pl.scale.setScalar(.01);pl.rotation.x=Math.PI/2;A.add(pl);const fly=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([x,y])=>{const c=K.cap(st);c.scale.setScalar(.0135);A.add(c);return{c,x,y}});
 // 2: one corner, close
 const cor=new T.Group();cor.scale.setScalar(.01);const cp=K.mk(K.plateGeo(400,300,false,40),a);cp.position.set(-183,0,-133);const rod=K.mk(K.rodGeo(303),st),fl=K.flange(st),cn=K.cap(st);cor.add(cp,rod,fl,cn);B.add(cor);fl.rotation.x=Math.PI;
 // 3: the whole rack comes together
 const R=K.rack({alu:a,steel:st}),P=R.userData.parts;D.add(R);E.S.add(A,B,D);
 return t=>{t%=LEN;const wide=Math.min(1,E.C.aspect/1.5),far=1/Math.max(.36,wide);
  A.visible=t<4.6;B.visible=t>=4.6&&t<9.8;D.visible=t>=9.8;
  if(A.visible){const k=t/4.6;pose(E.C,[0,0,mix(12.6,10.6,k)*Math.max(1,.62*far)],[0,0,0],26);A.rotation.set(mix(-.18,.05,k),mix(.32,-.12,k),wide<.7?Math.PI/2:0);for(const {c,x,y} of fly){const e=ease((t-.2)/4.2);c.position.set(mix(x*3.1,x*1.83,e),mix(y*2.6,y*1.33,e),mix(2.6,.28,e));c.rotation.set(Math.PI/2*e+(1-e)*(3+x),(1-e)*4*y,(1-e)*3*x+t*.4)}}
  if(B.visible){const s=t-4.6,k=s/5.2;pose(E.C,[mix(2.4,1.7,k),mix(1.6,1.95,k),mix(3.4,2.9,k)*Math.max(1,.55*far)],[-.25,-.05,-.12],24);const u=ease(s/2.4),v=io((s-1.7)/2.3);rod.position.y=mix(-420,-294,u);rod.rotation.y=s*.9;fl.position.y=mix(-70,0,ease((s-.7)/2));fl.rotation.y=-s*2;cn.position.y=mix(46,3.6,v);cn.rotation.y=-v*9}
  if(D.visible){const s=t-9.8,k=s/6.2,o=1-io(s/3.6);pose(E.C,[0,mix(3.2,2.7,k),mix(13.4,12,k)*Math.max(1,.8*far)],[0,1.5,0],26);D.position.y=0;D.rotation.set(.1,mix(-1,-.38,ease(k)),-.2);
   P.plates.forEach(m=>m.position.y=m.userData.y+(m.userData.level?95:-75)*o);P.caps.forEach((m,i)=>{m.position.y=m.userData.y+(180+i*16)*o;m.rotation.y=o*8});P.feet.forEach((m,i)=>{m.position.y=m.userData.y-(120+i*10)*o;m.rotation.y=-o*6});P.nuts.forEach(m=>{m.position.y=m.userData.y+(m.userData.level?50:-34)*o;m.rotation.y=o*5})}
  return[4.6,9.8,LEN,0].reduce((m,c)=>Math.min(m,Math.abs(t-c)),9)}}
/** The assembly film in a canvas. Plays only while it is on screen. */
export function assembly(canvas,{still}={}){let E;try{E=engine(canvas)}catch{return null}const f=film(E);E.size();new ResizeObserver(()=>{E.size();if(still){f(15.6);E.draw()}}).observe(canvas);if(still){f(15.6);E.draw();return E}
 let on=false,t=0,last=0,slow=0;const loop=n=>{if(!on)return;const dt=Math.min(.1,(n-last)/1000||0);last=n;t+=dt;const m=f(t);canvas.style.opacity=Math.min(1,.0+m/.22);const q=performance.now();E.draw();if(performance.now()-q>45&&++slow===5){E.r.setPixelRatio(.6);E.r.shadowMap.enabled=false;E.size()}requestAnimationFrame(loop)};
 new IntersectionObserver(([e])=>{const w=e.isIntersecting;if(w&&!on){on=true;last=performance.now();requestAnimationFrame(loop)}else if(!w)on=false},{rootMargin:'80px'}).observe(canvas);return E}
/** The size chooser: set({w,d,h,levels,finish}) redraws, dragging turns the rack. */
export function chooser(canvas,first,{still}={}){let E;try{E=engine(canvas)}catch{return null}let R,o,ry=-.5,rx=.16,vy=0,q=false,grow=1,anim=0;const G=new T.Group();E.S.add(G);
 const fit=()=>{const W=Math.hypot(o.w,o.d)/100,H=o.h/100,a=E.C.aspect,v=Math.tan(13*Math.PI/180);const z=Math.max((H*1.32+W*.35)/(2*v),(W*1.34)/(2*v*a));return z+W/2};let z=0;
 const draw=()=>{q=false;const k=grow<1?ease(grow):1,f=fit();z=z?mix(z,f,.16):f;if(Math.abs(z-f)<.01)z=f;G.rotation.set(0,ry,0);R.scale.set(.01,.01*mix(.94,1,k),.01);const y=o.h/200;pose(E.C,[0,y+Math.sin(rx)*z,Math.cos(rx)*z],[0,y*.96,0],26);E.draw();if(grow<1){grow=Math.min(1,grow+.05);ask()}else if(z!==f)ask();else if(Math.abs(vy)>.0005){ry+=vy;vy*=.93;ask()}};
 const ask=()=>{if(!q){q=true;requestAnimationFrame(draw)}};
 const set=n=>{o={...o,...n};if(R){G.remove(R)}R=K.rack({w:o.w,d:o.d,h:o.h,levels:o.levels,solid:o.solid!==false,alu:E.alu(o.finish),steel:E.steel});R.userData.parts.plates.forEach(p=>p.material.userData.rods.value.set(o.w/2-17,o.d/2-17));G.add(R);grow=still?1:0;if(still)z=0;ask()};
 E.size();set(first);new ResizeObserver(()=>{E.size();ask()}).observe(canvas);let px=null,py;canvas.style.touchAction='pan-y';canvas.addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(px==null)return;vy=(e.clientX-px)*.007;ry+=vy;rx=Math.max(-.02,Math.min(.75,rx+(e.clientY-py)*.004));px=e.clientX;py=e.clientY;ask()});for(const n of ['pointerup','pointercancel'])canvas.addEventListener(n,()=>{px=null;ask()});
 return{set,turn:d=>{vy=d*.05;ask()}}}
/** One cut-out picture (used once to make photos/part-*.webp). */
export function still(what,w,h,o={}){const c=document.createElement('canvas');c.style.cssText=`width:${w}px;height:${h}px;position:absolute`;document.body.append(c);const E=engine(c,{dpr:2,keep:true}),G=new T.Group(),a=E.alu(o.finish),st=E.steel,m=(x,p,r=[0,0,0],s=.01)=>{x.scale.setScalar(s);x.position.set(...p);x.rotation.set(...r);G.add(x);return x};E.S.add(G);E.size();
 const F={plate:()=>{m(K.mk(K.plateGeo(400,300,false,40),a),[0,0,0],[Math.PI/2,0,0]);pose(E.C,[0,0,17],[0,0,0],26)},base:()=>{m(K.mk(K.plateGeo(400,300,true,40),a),[0,0,0],[Math.PI/2,0,0]);pose(E.C,[0,0,17],[0,0,0],26)},
  rods:()=>{for(let i=0;i<4;i++)m(K.mk(K.rodGeo(303),st),[(i-1.5)*.3,-1.5,0]);pose(E.C,[0,0,14],[0,0,0],26)},
  nuts:()=>{const P=[[-1,.62],[0,.62],[1,.62],[-1,-.55],[0,-.55],[1,-.55]];P.forEach(([x,y],i)=>{const n=i<3?K.cap(st):K.flange(st);m(n,[x*.5,y*.5,0],[.75,.35+i*.4,.12],.016)});pose(E.C,[0,0,6.4],[0,0,0],26)},
  feet:()=>{[-1.5,-.5,.5,1.5].forEach((x,i)=>m(K.foot(st),[x*.36,-.22,0],[.42,.5+i*.35,.1],.0135));pose(E.C,[0,0,6.2],[0,0,0],26)},
  rack:()=>{const R=K.rack({alu:a,steel:st,h:o.h||310,levels:o.levels||2,w:o.w||400});G.add(R);const H=(o.h||310)/200;R.position.y=-H;G.rotation.set(0,o.ry??-.55,0);const T0=new T.Group();T0.add(G);T0.rotation.set(.14,0,o.rz??-.17);E.S.add(T0);pose(E.C,[0,o.y??1.5,o.z||21],[0,0,0],26)},
  corner:()=>{const R=K.rack({alu:a,steel:st});G.add(R);pose(E.C,[4.4,4.9,5.2],[1.35,2.72,1.0],24)},
  under:()=>{const R=K.rack({alu:a,steel:st});G.add(R);pose(E.C,[3.8,1.5,5.4],[1.3,.42,1.05],24)},
  joint:()=>{const R=K.rack({alu:a,steel:st});G.add(R);pose(E.C,[4.1,3.25,4.2],[1.82,2.86,1.32],16)}};
 F[what]();E.draw();E.draw();return c.toDataURL('image/png')}
window.Rack={assembly,chooser,still,FIN};
