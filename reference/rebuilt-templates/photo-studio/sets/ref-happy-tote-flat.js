// The same scenes as ref-happy-tote.js drawn without light: only the print of each part. Used to lay prints over the finished light.
import './ref-happy-tote.js';import {T,reseed} from '../kit.js';import {PRINTS} from '../models/ref-happy-tote-prints.js';
const SIZE=n=>n.endsWith('-wide')?[1620,1080]:[960,1280];let r;const cache={},built={};
const tex=(name,k,sock)=>{const id=name+k+(sock||'');if(cache[id])return cache[id];const c=document.createElement('canvas');c.width=c.height=2048;PRINTS[name](c.getContext('2d'),2048);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=16;t.repeat.set(k,k);if(sock)t.repeat.set(2.2,3.4);return cache[id]=t};
let tagT;const tag=()=>{if(!tagT){const c=document.createElement('canvas');c.width=512;c.height=226;const g=c.getContext('2d');g.fillStyle='#17161a';g.fillRect(0,0,512,226);g.fillStyle='#f4f2ee';g.font='800 128px "Helvetica Neue",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('NALAR',256,120);tagT=new T.CanvasTexture(c);tagT.colorSpace=T.SRGBColorSpace;tagT.anisotropy=16}return tagT};
/** crop [x,y,w,h] in picture pixels, out scale; look:{object:{main,strap,zip,k}} ; lit = quick grey preview */
window.flatShot=(name,[x,y,w,h],scale,look={},lit=false)=>{const sc=SC[name],[W,H]=SIZE(name);if(!built[name]){reseed(sc.seed??7);const S=new T.Scene();sc.build(S,{});built[name]=S;S.traverse(m=>{if(m.isMesh)m.userData.m0=m.material})}const S=built[name],ss=2;
 if(!r){r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.toneMapping=T.NoToneMapping}
 const pw=Math.round(w*scale),ph=Math.round(h*scale);r.setPixelRatio(1);r.setSize(pw*ss,ph*ss);r.setClearColor(0,0);
 const C=new T.PerspectiveCamera(sc.fov,W/H,.1,100);C.position.set(...sc.cam);C.lookAt(...sc.look);C.setViewOffset(W,H,x,y,w,h);C.updateProjectionMatrix();C.updateMatrixWorld();
 const lights=[];if(lit){const a=new T.DirectionalLight('#fff',2.2);a.position.set(-3,5,6);const b=new T.HemisphereLight('#fff','#888',1.2);lights.push(a,b);S.add(a,b)}
 S.traverse(m=>{if(!m.isMesh)return;const{o,t}=m.userData;m.visible=true;if(lit){m.material=new T.MeshStandardMaterial({color:m.userData.m0.color,roughness:.8,side:2});return}
  if(t==='wall'){m.visible=false;return}const L=look[o]||look['*']||{},v=t==='sock'?L.main:L[t]??(t==='strap'?L.main:t==='zip'?'#222222':null);
  m.material=t==='tag'?new T.MeshBasicMaterial({map:tag(),side:2}):v&&v[0]!=='#'?new T.MeshBasicMaterial({map:tex(v,L.k||.8,t==='sock'),side:2}):new T.MeshBasicMaterial({color:t==='metal'||t==='keep'||!v?'#ffffff':v,side:2})});
 r.render(S,C);lights.forEach(l=>S.remove(l));const c=document.createElement('canvas');c.width=pw;c.height=ph;const g=c.getContext('2d');g.imageSmoothingQuality='high';if(lit){g.fillStyle='#ddd';g.fillRect(0,0,pw,ph)}g.drawImage(r.domElement,0,0,pw,ph);return c.toDataURL('image/png')};
window.printShot=(n,s)=>{const c=document.createElement('canvas');c.width=c.height=s;PRINTS[n](c.getContext('2d'),s);return c.toDataURL('image/png')};window.printNames=Object.keys(PRINTS);
