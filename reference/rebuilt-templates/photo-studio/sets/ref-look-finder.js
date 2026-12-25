// Reference study "lookfinder": one sheet of clothes, shoes and bags cut out on nothing, two pictures with three outfits each
// (an outfit on a slim stand in front of its own place), and one long rail. No people.
import { T, mat, mesh, boot, SIZE, canvas, R, rr, reseed, RoundedBoxGeometry } from '../kit.js';
import { surf, top, pants, boot as shoe1, bag, stand, CLOTH as C } from '../models/ref-turning-row.js';
import { shoe, pair, leather, suede } from '../models/ref-quiet-navy.js';
import { flap, tote, bucket, cards, sandal, hobo } from '../models/ref-ochre-saddle.js';
import { cap } from '../models/street-extra.js';
const PI=Math.PI,memo={},M=(k,f)=>memo[k]||(memo[k]=f()),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
/* cloth with a drawn pattern: draw(ctx,size), repeated rx by ry times over the piece */
const print=(k,kind,draw,rx,ry,o={})=>M(k,()=>{const c=C[kind]('#ffffff');const t=canvas(1024,1024,g=>draw(g,1024));t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);c.m.map=t;c.hi=new T.Color('#ffffff');c.lo=new T.Color('#b9b9bd');Object.assign(c,o);return c});
const den=(k,c,o={})=>M(k,()=>Object.assign(C.denim(c),o)),cot=(c,o={})=>M('c'+c,()=>Object.assign(C.cotton(c),o)),jer=(c,o={})=>M('j'+c,()=>Object.assign(C.jersey(c),o)),tec=c=>M('t'+c,()=>C.tech(c));
const stripes=(bg,fg,n,w,v)=>(g,W)=>{g.fillStyle=bg;g.fillRect(0,0,W,W);g.fillStyle=fg;for(let i=0;i<n;i++)v?g.fillRect(i*W/n,0,W/n*w,W):g.fillRect(0,i*W/n,W,W/n*w)};
const ragged=(g,W)=>{g.fillStyle='#e6ebf0';g.fillRect(0,0,W,W);for(let i=0;i<16;i++)for(let k=0;k<420;k++){const y=R()*W;g.fillStyle=['#33517f','#46689b','#27406a'][k%3];g.fillRect(i*W/16+R()*12,y,W/32+R()*16-6,3+R()*16)}};
const flowers=(bg,P,leaf,n=46,z=1)=>(g,W)=>{g.fillStyle=bg;g.fillRect(0,0,W,W);for(let i=0;i<n;i++){const x=R()*W,y=R()*W,r=(12+R()*20)*z,a=R()*6;for(const dx of [-W,0,W])for(const dy of [-W,0,W]){g.save();g.translate(x+dx,y+dy);g.rotate(a);g.fillStyle=leaf;for(const s of [-1,1]){g.beginPath();g.ellipse(s*r*1.5,r*.5,r*.9,r*.34,s*.5,0,7);g.fill()}g.fillStyle=P[i%P.length];for(let k=0;k<5;k++){g.rotate(PI*2/5);g.beginPath();g.ellipse(0,-r*.62,r*.46,r*.62,0,0,7);g.fill()}g.fillStyle='#f2c14e';g.beginPath();g.arc(0,0,r*.26,0,7);g.fill();g.restore()}}};
const batik=(bg,a,b)=>(g,W)=>{g.fillStyle=bg;g.fillRect(0,0,W,W);const n=8,s=W/n;for(let y=0;y<n;y++)for(let x=0;x<n;x++){g.save();g.translate((x+.5)*s,(y+.5)*s);for(let k=0;k<4;k++){g.rotate(PI/2);g.save();g.rotate(PI/4);g.fillStyle=a;g.beginPath();g.ellipse(0,-s*.35,s*.15,s*.29,0,0,7);g.fill();g.fillStyle=b;g.beginPath();g.ellipse(0,-s*.35,s*.055,s*.18,0,0,7);g.fill();g.restore()}g.fillStyle=a;g.beginPath();g.arc(0,0,s*.06,0,7);g.fill();g.restore()}};
const plaid=(bg,L)=>(g,W)=>{g.fillStyle=bg;g.fillRect(0,0,W,W);for(const [c,p,w] of L)for(let i=0;i<4;i++){g.fillStyle=c;g.fillRect((i+p)*W/4,0,w*W/4,W);g.fillRect(0,(i+p)*W/4,W,w*W/4)}for(let i=0;i<W;i+=6){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,i,W,3)}};
const blue='#40638f',light='#a9c4dc';
/* skirt: waist y 1.03, own folds */
function skirt({cloth,hem=.45,flare=.10,pleats=0,sd=1,sway=.012}){const G=new T.Group(),W=1.03,f=y=>ss(W,hem,y)**.9;const s=surf((u,v)=>{const y=hem+(W-hem)*v,t=u*2*PI,k=f(y);return[(.137+.035*ss(W,.9,y)+flare*k)*Math.cos(t),y,(.092+.022*ss(W,.9,y)+flare*.8*k)*Math.sin(t)]},(u,v)=>{const y=hem+(W-hem)*v;if(y>W-.035)return .002;const k=ss(W-.035,W-.12,y);if(pleats){const p=((u*pleats)%1+1)%1;return(.35+f(y))*k*(p<.82?p*.017:(1-p)/.18*.014)+Math.sin(u*31+sd)*.004*f(y)}return k*f(y)*(Math.sin(u*2*PI*7+sd)*sway+Math.sin(u*2*PI*11+sd*3+v*2)*sway*.6)+Math.sin(u*40+v*9+sd)*.0012*k},900,150);
 const n=s.D.length,K=new Float32Array(n*3),a=new T.Color(cloth.c),lo=cloth.lo,x=new T.Color();let mn=9,mx=-9;for(const d of s.D){mn=Math.min(mn,d);mx=Math.max(mx,d)}for(let i=0;i<n;i++){const q=(s.D[i]-mn)/(mx-mn);x.copy(a).lerp(new T.Color(lo),.5*(1-q));K.set([x.r,x.g,x.b],i*3)}s.g.setAttribute('color',new T.BufferAttribute(K,3));G.add(mesh(s.g,cloth.m));
 const b=surf((u,v)=>[(.1405)*Math.cos(u*2*PI),W-.036+v*.036,(.0955)*Math.sin(u*2*PI)],(u,v)=>.0016*Math.sin(v*PI),160,10);const B=new Float32Array(b.D.length*3);for(let i=0;i<b.D.length;i++)B.set([a.r*.94,a.g*.94,a.b*.94],i*3);b.g.setAttribute('color',new T.BufferAttribute(B,3));G.add(mesh(b.g,cloth.m));return G}
/* a cloth belt tied at the front */
function sash(G,y,c,w=.034){const {S,V}=G.userData,m=c.m.clone();m.vertexColors=false;m.color=new T.Color(c.c).multiplyScalar(.93);const pos=[],uv=[],idx=[],n=140;for(let i=0;i<=n;i++)for(const k of [0,.12,.88,1]){const e=k===0||k===1?-.002:.0075,p=S.at(i/n,V(y+(k-.5)*w),e).p;pos.push(p.x,p.y,p.z);uv.push(i/n*2,k*.1)}for(let i=0;i<n;i++)for(let j=0;j<3;j++){const q=i*4+j;idx.push(q,q+1,q+4,q+1,q+5,q+4)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();m.side=T.DoubleSide;G.add(mesh(g,m));
 const f=S.at(.25,V(y),.013).p;const kn=mesh(new RoundedBoxGeometry(.040,.044,.022,5,.010),m);kn.position.copy(f);G.add(kn);const rib=(pts,ww)=>{const c3=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q))),P=[],I=[],U=[];for(let i=0;i<=40;i++){const p=c3.getPoint(i/40),t=c3.getTangent(i/40),s=new T.Vector3(-t.y,t.x,0).normalize();for(const k of [-1,1]){P.push(p.x+s.x*ww/2*k,p.y+s.y*ww/2*k,p.z+k*.002);U.push(k*.05,i/40)}if(i){const a=i*2;I.push(a-2,a-1,a,a-1,a+1,a)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();G.add(mesh(g,m))};
 for(const d of [-1,1]){rib([[f.x,f.y,f.z+.006],[f.x+d*.035,f.y-.07,f.z+.022],[f.x+d*.058,f.y-.19,f.z+.020]],w*.85);rib([[f.x,f.y,f.z+.008],[f.x+d*.055,f.y+.022,f.z+.020],[f.x+d*.088,f.y-.012,f.z+.016],[f.x+d*.045,f.y-.018,f.z+.018],[f.x,f.y,f.z+.012]],w*.7)}return G}

export const PIECES={
 'safari':()=>sash(top({cloth:den('d1',blue),hem:.84,fit:.026,waist:.008,flare:.018,band:.04,collar:'shirt',buttons:1,chest:1,yoke:1,seam:'#c49a5c',sd:3}),1.075,den('d1',blue)),
 'raincoat':()=>top({cloth:tec('#d3b995'),hem:.50,fit:.050,waist:.04,flare:.05,collar:'hood',zip:true,zipTape:'#bda27d',teeth:'#c9b28e',pockets:1,sleeveW:.012,sd:6}),
 'polo':()=>top({cloth:jer('#f0dcb4'),hem:.94,fit:.024,waist:.020,sleeve:'short',collar:'shirt',band:.04,sd:8,folds:.7}),
 'slim-jeans':()=>pants({cloth:den('d2',light),thigh:.082,knee:.060,hemW:.060,seam:'#b98f58',sd:4,folds:.7,stack:.5}),
 'fringe':()=>top({cloth:print('rag','denim',ragged,2,2),hem:.97,fit:.030,waist:.016,collar:'shirt',buttons:1,chest:1,seam:'#33517f',sd:9}),
 'navy-coat':()=>top({cloth:cot('#22253f'),hem:.50,fit:.034,waist:.03,flare:.075,collar:'shirt',buttons:1,sleeveW:.012,princess:1,sd:5,folds:.6}),
 'rollneck':()=>top({cloth:jer('#f3f3f0'),hem:.93,fit:.006,waist:.004,collar:'stand',sd:12,folds:.6}),
 'dark-jeans':()=>pants({cloth:den('d3','#232a3a'),thigh:.084,knee:.062,hemW:.092,seam:'#8a6a44',sd:7,folds:.7}),
 'wide-jeans':()=>pants({cloth:den('d4','#9dbdd8'),thigh:.104,knee:.112,hemW:.138,slouch:.014,seam:'#c49a5c',sd:10,folds:.7}),
 'garden-dress':()=>top({cloth:print('fl','cotton',flowers('#fbf4e4',['#d9576b','#f0a07c','#7a9ad0'],'#7d9b68',34,1.7),3,3),hem:.34,fit:.012,waist:-.012,flare:.13,sleeve:'short',collar:'crew',sd:4,folds:.7}),
 'rust-skirt':()=>skirt({cloth:cot('#8f4430'),hem:.24,flare:.17,sd:2,sway:.017}),
 'plaid-skirt':()=>skirt({cloth:print('pl','cotton',plaid('#5b1f24',[['#1f2f2a',.05,.22],['#1f2f2a',.55,.16],['#d8b45a',.38,.03],['#e9e0cf',.86,.025]]),5,2.4),hem:.42,flare:.085,pleats:26,sd:3}),
 'blouse':()=>top({cloth:cot('#faf6ec'),hem:.90,fit:.030,waist:.03,collar:'shirt',buttons:0,sleeveW:.018,band:.04,sd:14}),
 'linen-shirt':()=>top({cloth:cot('#eceae2'),hem:.82,fit:.050,waist:.05,collar:'shirt',buttons:1,chest:1,sleeveW:.010,band:.045,sd:15}),
 'stripe-tee':()=>top({cloth:print('st','jersey',stripes('#f6f3ea','#28335e',9,.38,0),1,1.5),hem:.86,fit:.042,waist:.045,sleeve:'short',collar:'crew',sd:16}),
 'batik-shirt':()=>top({cloth:print('ba','cotton',batik('#3a2418','#d9a866','#3a2418'),3,2.4),hem:.82,fit:.050,waist:.055,sleeve:'short',sleeveW:.010,collar:'shirt',buttons:1,sd:17}),
 'overshirt':()=>top({cloth:cot('#6c6b4b'),hem:.84,fit:.054,waist:.05,collar:'shirt',buttons:1,chest:1,yoke:1,sleeveW:.012,band:.045,sd:18}),
 'chinos':()=>pants({cloth:cot('#bfa27c'),thigh:.092,knee:.076,hemW:.076,sd:19,folds:.7}),
 'cardigan':()=>top({cloth:jer('#8b9683'),hem:.90,fit:.036,waist:.03,collar:'crew',buttons:1,band:.05,sleeveW:.010,sd:20}),
 'crop-top':()=>top({cloth:tec('#a9cdf0'),hem:1.015,fit:-.016,waist:-.004,sleeve:0,collar:'stand',sd:21,folds:.6}),
 'bomber':()=>top({cloth:tec('#6d7257'),hem:.95,fit:.052,waist:.035,band:.05,collar:'stand',zip:true,pockets:1,sleeveW:.014,sd:22}),
 'hoodie':()=>top({cloth:jer('#b5b6b8'),hem:.92,fit:.050,waist:.03,band:.05,collar:'hood',kanga:1,sleeveW:.014,sd:23}),
 'blazer':()=>top({cloth:print('bz','cotton',plaid('#5a4332',[['#46331f',.1,.35],['#7c614a',.6,.05],['#2f2318',.3,.03]]),4,4),hem:.80,fit:.040,waist:.012,collar:'shirt',buttons:1,pockets:1,princess:1,seam:'#2f2318',sleeveW:.008,sd:24}),
 'baggy-jeans':()=>pants({cloth:den('d5','#3d4c66'),thigh:.108,knee:.104,hemW:.104,slouch:.016,seam:'#a8824e',sd:25}),
 'satin-dress':()=>{const c=M('sat',()=>{const c=C.tech('#8c2f3b');c.m.roughness=.34;return c});return sash(top({cloth:c,hem:.30,fit:.004,waist:-.016,flare:.10,sleeve:0,collar:'crew',sd:26,folds:.8}),1.10,c,.026)},
 'loafer':()=>shoe({kind:'loafer',m:leather('#131214'),sole:'#1a1412',thread:'#2c2a2a',welt:'#241c18',seed:3}),
 'loafer-red':()=>shoe({kind:'loafer',m:leather('#5a1a22'),sole:'#2a1a14',thread:'#7a4a3a',welt:'#4a2a1c',seed:5}),
 'suede-shoe':()=>shoe({kind:'chukka',m:suede('#a5764a'),lace:'#5a4226',thread:'#d1b088',welt:'#8a6a48',sole:'#4a3824',seed:4}),
 'slide':()=>{const g=new T.Group(),s=sandal({band:'#c08a54',name:false});s.rotation.y=-.35;g.add(s);return g},
 'pink-bag':()=>flap({color:'#e5a3ab'}),'tote-bag':()=>tote({color:'#cbb497'}),'hobo-bag':()=>hobo({color:'#7a4a2a'}),'card-case':()=>cards({color:'#dba99b'}),
 'cap-navy':()=>{reseed(5);const g=new T.Group(),c=cap({color:'#2b3558',thread:'#5a6484',curve:.42});c.rotation.y=-.62;g.add(c);return g},
 'bag-black':()=>bag('#141416','#4a4a4e')};
const INNER={'dress-in':()=>top({cloth:print('fl','cotton',flowers('#fbf4e4',['#d9576b','#f0a07c','#7a9ad0'],'#7d9b68',34,1.7),3,3),hem:.34,fit:.004,waist:-.012,flare:.13,sleeve:0,collar:'crew',sd:4,folds:.6}),
 'neck-in':()=>top({cloth:jer('#f3f3f0'),hem:.95,fit:-.002,waist:.0,sleeve:0,collar:'stand',sd:12,folds:.5})};
/* tapes (button strips, zips) can be wound against their own normals, which turns them black: turn those triangles round */
const wind=G=>{G.traverse(o=>{const g=o.isMesh&&o.geometry;if(!g||!g.index||!g.attributes.normal)return;const P=g.attributes.position,N=g.attributes.normal,I=g.index.array;let q=0;const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),n=new T.Vector3();for(let i=0;i<I.length;i+=3*Math.max(1,Math.floor(I.length/900))){a.fromBufferAttribute(P,I[i]);b.fromBufferAttribute(P,I[i+1]);c.fromBufferAttribute(P,I[i+2]);n.fromBufferAttribute(N,I[i]);q+=Math.sign(b.sub(a).cross(c.sub(a)).dot(n))}if(q<0){for(let i=0;i<I.length;i+=3){const t=I[i+1];I[i+1]=I[i+2];I[i+2]=t}g.index.needsUpdate=true}});return G};
const piece=n=>wind((PIECES[n]||INNER[n])()),TALL=/safari|raincoat|polo|fringe|coat|rollneck|blouse|linen|tee|batik|over|cardigan|crop|bomber|hoodie|blazer/;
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
const free=G=>G.traverse(o=>o.isMesh&&o.geometry.dispose());
const sheet=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const box=G=>{const b=new T.Box3().setFromObject(G);return[(b.min.y+b.max.y)/2,b.max.y-b.min.y,b.max.x-b.min.x,(b.min.x+b.max.x)/2]};
const same=S=>{const seen={},tex={},tk=t=>t?[t.source.uuid,t.repeat.x,t.repeat.y,t.wrapS].join():'';S.traverse(o=>{if(!o.isMesh)return;const m=o.material;const k=[m.color?.getHexString(),m.roughness,m.metalness,m.clearcoat,m.clearcoatRoughness,m.sheen,m.side,m.transparent,m.alphaTest,m.vertexColors,m.emissive?.getHexString(),m.emissiveIntensity,m.transmission,m.opacity,m.normalScale?.x,tk(m.map),tk(m.normalMap),tk(m.emissiveMap),tk(m.roughnessMap)].join('|');if(seen[k])o.material=seen[k];else{seen[k]=m;for(const q of ['map','normalMap','emissiveMap','roughnessMap'])if(m[q])m[q]=tex[tk(m[q])]||(tex[tk(m[q])]=m[q])}});};
/* shoes and bags turn black in the first trio: there they share one leather, and carry their colour in the shape itself */
const oneLeather=S=>{const L=mat({color:'#ffffff',vertexColors:true,roughness:.42,side:T.DoubleSide});S.traverse(o=>{const m=o.isMesh&&o.material;if(!m||m.vertexColors||m.map||m.emissiveMap||m.metalness>.3||m.transparent)return;const g=o.geometry=o.geometry.clone(),n=g.attributes.position.count,K=new Float32Array(n*3);for(let i=0;i<n;i++)K.set([m.color.r,m.color.g,m.color.b],i*3);g.setAttribute('color',new T.BufferAttribute(K,3));o.material=L})};
const even=f=>function(S,o){f(S,o);if(S.userData.plain)oneLeather(S);same(S);S.traverse(m=>{if(!m.isMesh)return;let g=m.geometry;if(!g.index){g=m.geometry=g.clone();g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))}const n=g.attributes.position.count;if(!g.attributes.color)g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3).fill(1),3));if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(n*2),2));for(const k of Object.keys(g.attributes))if(!['position','normal','uv','color'].includes(k))g.deleteAttribute(k)})};


let OUT;const PW=720,PH=900,NAMES=Object.keys(PIECES);
const LOW=/loafer|shoe|slide|bag|case|cap/;
const goods=s=>{const k=s<1?.4:1,cols=9;OUT=sheet(cols*PW*k,Math.ceil(NAMES.length/cols)*PH*k);const g=OUT.getContext('2d');NAMES.forEach((n,i)=>{const G=piece(n),x=new T.Group();if(TALL.test(n))G.scale.y=1.13;x.add(G);const [cy,h,w,cx]=box(G);G.position.x-=cx;const hh=Math.max(h/.94,w/.94*PH/PW);g.drawImage(snap(x,PW*k,PH*k,s<1?24:72,cy,hh,{elev:n==='slide'?.55:LOW.test(n)?.14:.03,exposure:/loafer$|black/.test(n)?1.15:.92}),(i%cols)*PW*k,Math.floor(i/cols)*PH*k);free(x)})};
const R4={'ref-look-finder-items':goods};

/* ---------- three outfits, three places ---------- */
SIZE.wide=[1920,1280];
const pic=(draw,blur,e=0)=>{const t=canvas(640,1280,(g,w,h)=>{const c=document.createElement('canvas');c.width=w+160;c.height=h+160;const q=c.getContext('2d');q.translate(80,80);draw(q,w,h);g.filter=`blur(${blur}px)`;g.drawImage(c,-80,-80);g.filter='none'});return mat({color:'#000',emissive:new T.Color('#fff'),emissiveMap:t,emissiveIntensity:e||1,roughness:1})};
const grad=(g,x0,y0,w,h,S)=>{const q=g.createLinearGradient(0,y0,0,y0+h);S.forEach(([t,c])=>q.addColorStop(t,c));g.fillStyle=q;g.fillRect(x0,y0,w,h)};
const blobs=(g,n,x0,x1,y0,y1,r0,r1,P,a=1)=>{for(let i=0;i<n;i++){g.globalAlpha=a*rr(.5,1);g.fillStyle=P[Math.floor(R()*P.length)];g.beginPath();g.ellipse(rr(x0,x1),rr(y0,y1),rr(r0,r1),rr(r0,r1)*.8,rr(0,3),0,7);g.fill()}g.globalAlpha=1};
const VIEW={
 dunes:(g,w,h)=>{grad(g,-80,-80,w+160,h+160,[[0,'#f0b27a'],[.35,'#f8d9a8'],[.55,'#e9a878']]);for(const [y,c,a] of [[430,'#b8634a',60],[520,'#a4523c',90],[640,'#8c4a38',50]]){g.fillStyle=c;g.beginPath();g.moveTo(-80,h+80);for(let x=-80;x<=w+80;x+=20)g.lineTo(x,y+Math.sin(x*.012+y)*a+Math.sin(x*.04)*12);g.lineTo(w+80,h+80);g.fill()}blobs(g,260,-80,w+80,700,h,14,40,['#b98a5a','#8d6a44','#c9a06a','#7a6a48','#a5764a'])},
 meadow:(g,w,h)=>{grad(g,-80,-80,w+160,h+160,[[0,'#f7efc9'],[.3,'#dfe3a4'],[.5,'#9fb563'],[1,'#6f8c3e']]);blobs(g,60,-80,w+80,-40,330,40,110,['#7d9a55','#93ab62','#6a8748','#b7c47c'],.8);blobs(g,420,-80,w+80,480,h,8,34,['#7f9c47','#9cb45c','#5f7d36','#c8cf7a']);blobs(g,110,-80,w+80,560,h,6,18,['#f4d35e','#fff6df','#f2a0a8','#ffffff'])},
 street:(g,w,h)=>{grad(g,-80,-80,w+160,h+160,[[0,'#aab4bb'],[1,'#7e868b']]);for(let x=-60;x<w+60;x+=78)for(let y=-60;y<720;y+=64){g.fillStyle=['#4d5a64','#5f6d77','#7b8a94','#39444c'][Math.floor(R()*4)];g.fillRect(x,y,58,48)}g.fillStyle='#575c5e';g.fillRect(-80,740,w+160,60);g.fillStyle='#e0a21c';g.fillRect(-60,640,250,130);g.fillStyle='#2b2f31';g.fillRect(-20,655,150,50);g.fillStyle='#2d6f5a';g.fillRect(480,600,240,170);grad(g,-80,790,w+160,600,[[0,'#8a8f91'],[1,'#74797b']])},
 books:(g,w,h)=>{g.fillStyle='#4a2c18';g.fillRect(-80,-80,w+160,h+160);for(let y=-70;y<h;y+=190){g.fillStyle='#2a170c';g.fillRect(-80,y,w+160,170);for(let x=-80;x<w+80;){const b=rr(16,40),t=rr(100,152);g.fillStyle=['#7a2e22','#3f4a34','#a37a3e','#28364a','#c2a878','#5b1f1c','#8a5a34'][Math.floor(R()*7)];g.fillRect(x,y+170-t,b-2,t);x+=b}g.fillStyle='#7a4c2a';g.fillRect(-80,y+168,w+160,22)}const q=g.createRadialGradient(560,360,20,560,360,460);q.addColorStop(0,'rgba(255,196,110,.75)');q.addColorStop(1,'rgba(255,170,80,0)');g.fillStyle=q;g.fillRect(-80,-80,w+160,h+160)},
 villa:(g,w,h)=>{grad(g,-80,-80,w+160,h+160,[[0,'#ead6b2'],[.7,'#d9bf94'],[1,'#c9b18a']]);for(const x of [30,390]){for(const y of [40,420]){g.fillStyle='#f3e6ca';g.fillRect(x-16,y-16,222,300);g.fillStyle='#6f7f74';g.fillRect(x,y,190,270);g.fillStyle='#8c9a8a';g.fillRect(x+90,y,10,270);g.fillRect(x,y+120,190,8)}}blobs(g,90,-80,w+80,740,930,20,60,['#5f7d3e','#7a9550','#48632f']);grad(g,-80,900,w+160,500,[[0,'#dccaa8'],[1,'#cbb48c']])},
 night:(g,w,h)=>{grad(g,-80,-80,w+160,h+160,[[0,'#07080f'],[.6,'#12101c'],[1,'#17141c']]);blobs(g,46,-80,w+80,-40,760,14,52,['#28e070','#ff4fa8','#ffb03a','#4aa8ff','#ff5a3a','#d9d2ff'],.8);g.fillStyle='#ff4fa8';g.fillRect(60,200,190,10);g.fillStyle='#4affb0';g.fillRect(390,300,170,10)}};
const FLOOR={dunes:'#b98a60',meadow:'#7d9448',street:'#85898a',books:'#5a3520',villa:'#d2bd96',night:'#1b191f'};
const K=2.2,W3=2.2;
function place(S,i,view,o){const x=(i-1)*W3,b=mesh(new T.PlaneGeometry(W3,W3*2),pic(VIEW[view],o.blur??12,o.glow??.62),[x,2.05,-1.3]);S.add(b);const f=mat({color:FLOOR[view],roughness:.95});const fl=mesh(new T.PlaneGeometry(W3,3.4),f,[x,0,.4],[-PI/2,0,0]);S.add(fl);
 const G=new T.Group();for(const p of o.wear)G.add(piece(p));G.add(stand(1.545,true));for(const d of [-1,1]){const s=shoe1(o.shoe||'#2a1a14',d);s.position.set(d*.108,0,-.004);s.rotation.y=d*.16;G.add(s)}G.scale.set(K*.93,K,K*.95);G.position.set(x,.02,.2);G.rotation.y=o.turn||0;S.add(G);
 if(o.bag){const q=o.bag();q.position.set(x+(o.side||-1)*.56,o.up??.03,.75);S.add(q)}}
const trio=(L)=>({backdrop:false,leaves:false,wall:'#b9b2a6',sun:[-.75,1.5,1.7],sunPower:300,fill:.62,exposure:.86,cam:[0,2.35,30],look:[0,1.86,0],fov:2*Math.atan(2.2/30)*180/PI,fStop:20,seed:4,build(S){S.userData.plain=1;L.forEach(([v,o],i)=>place(S,i,v,o))}});
const hold=(f,s,r=.3)=>()=>{const g=new T.Group(),o=f();o.scale.setScalar(s);o.rotation.y=r;g.add(o);return g};
const STORY={
 'ref-look-finder-a-wide':trio([['dunes',{wear:['rust-skirt','blouse'],shoe:'#6b3a1e',turn:-.12,bag:hold(()=>hobo({color:'#7a4a2a'}),.36)}],['meadow',{wear:['dress-in','cardigan'],shoe:'#e9dcc4',turn:.10,bag:hold(()=>tote({color:'#c9a66a'}),.36,-.2),side:1}],['street',{wear:['baggy-jeans','bomber'],shoe:'#e8e6e0',turn:-.14}]]),
 'ref-look-finder-b-wide':trio([['books',{wear:['plaid-skirt','neck-in','blazer'],shoe:'#2a1410',turn:.10,glow:.5}],['villa',{wear:['chinos','linen-shirt'],shoe:'#7a4a2a',turn:-.10,bag:hold(()=>bucket({color:'#8a4a24'}),.34)}],['night',{wear:['slim-jeans','crop-top'],shoe:'#d9d9de',turn:.12,glow:.95,blur:9,bag:hold(()=>flap({color:'#b79ae0'}),.34,-.2),side:1}]]),
 'ref-look-finder-rail-wide':{backdrop:false,leaves:false,wall:'#e9e7e2',sun:[-1.2,1.3,1.2],sunPower:520,fill:.72,exposure:.80,cam:[0,2.1,13],look:[0,1.95,0],fov:23,fStop:5,seed:8,build(S){S.add(mesh(new T.PlaneGeometry(30,16),mat({color:'#e6e3dd',roughness:.95}),[0,6,-1.5]));S.add(mesh(new T.PlaneGeometry(30,14),mat({color:'#d9d5cd',roughness:.9}),[0,0,5.4],[-PI/2,0,0]));const m=mat({color:'#1b1b1d',metalness:.7,roughness:.35}),y=3.23;S.add(mesh(new T.CylinderGeometry(.028,.028,7.0,24),m,[0,y,0],[0,0,PI/2]));for(const x of [-3.5,3.5]){S.add(mesh(new T.CylinderGeometry(.028,.028,y,24),m,[x,y/2,0]));S.add(mesh(new T.CylinderGeometry(.028,.028,1.2,24),m,[x,.03,0],[PI/2,0,0]))}
  ['raincoat','safari','stripe-tee','garden-dress','polo','navy-coat','linen-shirt','satin-dress','batik-shirt','overshirt'].forEach((n,i)=>{const G=new T.Group();G.add(piece(n));const h=stand(1.468,true);h.children.splice(0,2);G.add(h);G.scale.setScalar(2.15);G.position.set(-2.95+i*.655,.03,0);G.rotation.y=1.02+(i%3)*.06;S.add(G)});
  const p=pair({kind:'loafer',m:leather('#131214'),sole:'#1a1412',thread:'#2c2a2a',welt:'#241c18',seed:3});p.scale.setScalar(.42);p.rotation.y=-.6;p.position.set(-1.2,0,.9);S.add(p);const b=flap({color:'#e5a3ab'});b.scale.setScalar(.6);b.position.set(1.7,0,.7);b.rotation.y=-.25;S.add(b)}}};
for(const k in STORY)STORY[k].build=even(STORY[k].build);boot(STORY);const st0=window.start,fi0=window.finish;window.names=[...Object.keys(R4),...Object.keys(STORY)];
window.start=async(n,s)=>{if(!R4[n])return st0(n,s);await document.fonts.ready;if(s<.2){window.p={samples:9999};OUT=sheet(8,8);return}R4[n](s);window.p={samples:9999}};
window.finish=()=>OUT?{png:OUT.toDataURL('image/png'),black:0}:fi0();
