// Nalar gadget models. Every product function returns a T.Group with its lowest point on y=0, centred on x/z; front faces +z.
// phoneCase, earbuds, earbud, usbCable are products; lean() stands a case against a block, propUp() lays it on one; peach, ball, block are props.
// Real scale if you want it: phoneCase x1, earbuds x0.55, earbud x0.55, usbCable x1.
import { T, RoundedBoxGeometry, mat, mesh, lathe, prof, canvas, normalFrom, noise, text, R, rr, stoneN } from '../kit.js';
const TECH='"Avenir Next","Futura",sans-serif';
// ---------- shape helpers ----------
// Rounded-rectangle outline (half sizes) with outward normals, counter-clockwise.
export function outline(w,h,r,n=16){const o=[];for(const [sx,sy,a0] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const a=(a0+i/n)*Math.PI/2,c=Math.cos(a),s=Math.sin(a);o.push([sx*(w-r)+c*r,sy*(h-r)+s*r,c,s])}return o}
// Sweep a profile of [inset, z] along an outline. Real normals, so flats stay flat. Profile runs bottom -> outside -> top.
export function loft(ol,pr,{start=false,end=false}={}){pr=pr.filter((p,i)=>!i||Math.hypot(p[0]-pr[i-1][0],p[1]-pr[i-1][1])>1e-6);const pos=[],nor=[],uv=[],idx=[],n=ol.length;
 const seg=pr.slice(1).map((p,i)=>{const a=-(p[0]-pr[i][0]),b=p[1]-pr[i][1],l=Math.hypot(a,b);return [b/l,-a/l,l]});
 const ring=(p,nr,nz)=>{const s=pos.length/3;ol.forEach(([x,y,c,q],j)=>{pos.push(x-p[0]*c,y-p[0]*q,p[1]);nor.push(c*nr,q*nr,nz);uv.push(j/n,p[1])});return s};
 const at=(i,side)=>{const a=seg[i-1]||seg[i],b=seg[i]||seg[i-1];if(a[0]*b[0]+a[1]*b[1]<.64)return side?b:a;const u=a[2]**2,v=b[2]**2,x=a[0]*u+b[0]*v,y=a[1]*u+b[1]*v,l=Math.hypot(x,y);return [x/l,y/l]};
 for(let i=0;i<seg.length;i++){const A=ring(pr[i],...at(i,1)),B=ring(pr[i+1],...at(i+1,0));for(let j=0;j<n;j++){const k=(j+1)%n;idx.push(A+j,A+k,B+j,B+j,A+k,B+k)}}
 const cap=(p,z)=>{const s=ring(p,0,z);let cx=0,cy=0;ol.forEach(q=>{cx+=q[0]/n;cy+=q[1]/n});pos.push(cx,cy,p[1]);nor.push(0,0,z);uv.push(0,0);for(let j=0;j<n;j++){const k=(j+1)%n;z>0?idx.push(s+j,s+k,s+n):idx.push(s+k,s+j,s+n)}};
 if(start)cap(pr[0],-1);if(end)cap(pr[pr.length-1],1);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);return g}
export const moved=(ol,x,y)=>ol.map(p=>[p[0]+x,p[1]+y,p[2],p[3]]);
// Flat plate from an outline (inset d) with holes; uv 0..1 over the box W x H.
export function plate(ol,d,holes=[],W=1,H=1){const pt=(o,d)=>o.map(p=>new T.Vector2(p[0]-d*p[2],p[1]-d*p[3]));const s=new T.Shape(pt(ol,d));for(const [o,e] of holes)s.holes.push(new T.Path(pt(o,e)));const g=new T.ShapeGeometry(s),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/W+.5,p.getY(i)/H+.5);return g}
export const decal=(w,h,draw,o={})=>mesh(new T.PlaneGeometry(w,h),mat({map:canvas(1024,Math.round(1024*h/w),draw),transparent:true,roughness:.45,...o}));
// Put an object down so that its lowest point touches y.
export function rest(o,y=0){o.updateMatrixWorld(true);o.position.y+=y-new T.Box3().setFromObject(o,true).min.y;return o}
// Centre an object on x/z.
export function center(o){o.updateMatrixWorld(true);const b=new T.Box3().setFromObject(o,true);o.children.forEach(c=>{c.position.x-=(b.min.x+b.max.x)/2-o.position.x;c.position.z-=(b.min.z+b.max.z)/2-o.position.z});return o}
export const put=(o,x,y,z,ry=0,s=1)=>{const g=new T.Group();g.add(o);g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);return g};
export const block=(w,h,d,c,r=.04)=>{const g=new RoundedBoxGeometry(w,h,d,8,r);g.translate(0,h/2,0);return mesh(g,mat({color:c,roughness:.88,normalMap:stoneN()}))};
// Low round stand, radius r, height h, with an even stone surface on top (the kit's plinth shows streaks from above).
export function disc(r,h,c){const G=new T.Group(),o=outline(r,r,r,50),m=mat({color:c,roughness:.88});G.add(up1(loft(o,prof([[.05,0],[0,0,.03],[0,h,.045],[.06,h]]),{start:true}),m));G.add(up1(plate(o,.06,[],2*r,2*r),mat({color:c,roughness:.88,normalMap:stoneN()}),h));return G}
const up1=(g,m,y=0)=>mesh(g,m,[0,y,0],[-Math.PI/2,0,0]);
export const ball=(r,c,p)=>mesh(new T.SphereGeometry(r,96,64),mat({color:c,roughness:.8,normalMap:stoneN()}),p);

// ---------- phone + cases (back faces +z, centred) ----------
const CW=.48,CH=.97,CR=.165,CAM=[-.15,.715],camO=()=>moved(outline(.245,.13,.128,24),...CAM);
function phone(c,isl){const G=new T.Group(),o=outline(CW-.045,CH-.045,CR-.045,20),metal=mat({color:c,metalness:.85,roughness:.34});
 G.add(mesh(loft(o,prof([[.03,-.05],[0,-.05,.022],[0,.046,.022],[.03,.046]]),{end:true}),metal));
 G.add(mesh(plate(o,.028),mat({color:'#08090b',roughness:.06,clearcoat:1}),[0,0,-.0505],[0,Math.PI,0]));
 const io=camO();G.add(mesh(loft(io,prof([[.018,.04],[.018,.08,.012],[.05,.08]],8),{end:true}),mat({color:isl,metalness:.3,roughness:.3,clearcoat:.8,clearcoatRoughness:.08})));
 const ringM=mat({color:'#b9bdc1',metalness:1,roughness:.22});
 const eye=canvas(512,512,(g,w)=>{const m=w/2,d=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(m,m,r*m,0,7);g.fill()};d(1.42,'#0a0b0d');d(.82,'#1d2025');d(.78,'#0b0c0f');d(.62,'#23262d');d(.59,'#0c0d12');
  const q=g.createRadialGradient(m*.9,m*.85,2,m,m,m*.42);q.addColorStop(0,'#2f4468');q.addColorStop(.5,'#1a2038');q.addColorStop(1,'#08080d');g.fillStyle=q;g.beginPath();g.arc(m,m,m*.4,0,7);g.fill()});
 for(const [x,r] of [[-.12,.09],[.055,.056]]){const L=new T.Group();L.add(mesh(lathe(prof([[r,0],[r,.024,.007],[r-.011,.024,.003],[r-.011,.012]],6),96),ringM));L.add(mesh(new T.CircleGeometry(r-.01,72),mat({map:eye,roughness:.05,clearcoat:1,clearcoatRoughness:.02}),[0,.017,0],[-Math.PI/2,0,0]));L.position.set(CAM[0]+x,CAM[1],.079);L.rotation.x=Math.PI/2;G.add(L)}
 G.add(mesh(lathe(prof([[.022,0],[.022,.005,.003],[0,.005]],4),48),mat({color:'#fff3d2',roughness:.3,clearcoat:1}),[CAM[0]+.158,CAM[1]+.03,.078],[Math.PI/2,0,0]));
 G.add(mesh(new T.CircleGeometry(.008,24),mat({color:'#050505'}),[CAM[0]+.158,CAM[1]-.04,.0805]));return G}
const camRing=(z,h)=>loft(camO(),prof([[-.05,z-.004],[-.036,z+h,.016],[.006,z+h,.014],[.006,.03]],10));
function button(m,y,l,side){const G=new T.Group();G.add(mesh(loft(outline(.028,l,.027,10),prof([[0,-.01],[0,.016,.012],[.018,.016]],8),{end:true}),m));G.position.set(side*CW,y,0);G.rotation.y=side*Math.PI/2;return G}
// Bead loop hanging from the right side of a case.
function beadCharm(cols){const G=new T.Group(),cx=CW+.12,cy=.2,z=-.03,n=22,pt=a=>[cx+Math.sin(a)*(.085+.02*Math.cos(a)),cy+Math.cos(a)*.47,z],P=[];for(let i=0;i<60;i++)P.push(new T.Vector3(...pt(i/60*Math.PI*2)));
 G.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P,true),160,.007,8,true),mat({color:'#f7f3ee',roughness:.7})));G.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(CW-.03,.73,z),new T.Vector3(CW+.07,.735,z),new T.Vector3(cx,cy+.47,z)]),30,.009,8),mat({color:'#f7f3ee',roughness:.7})));
 const c=new T.CatmullRomCurve3(P,true),m=cols.map(k=>mat({color:k,roughness:.18,clearcoat:1}));for(let i=1;i<n;i++){const p=c.getPointAt(i/n),big=i==11;const b=mesh(new T.SphereGeometry(big?.075:.043,40,28),m[i%m.length],[p.x,p.y-(big?.03:0),z]);G.add(b)}return G}
// Phone case on a generic phone, camera side to the front. 0.96 wide x 1.94 tall x 0.2 deep. Stands upright; pose:'flat' lies on its screen, top away from the viewer.
// finish 'soft' (matt silicone) | 'gloss' | 'clear' (glossy back in a see-through bumper). color, ink (lettering), word, frame (bumper tint), phone (phone colour, or false = empty case with lining),
// font: css font list for the lettering, size: lettering size factor (1 = default). screen: function(ctx,w,h) that draws a lit screen (see it with lean(...,{inside:true})).
// island (camera plate), charm: list of bead colours, glow: colour that makes the lettering light up.
export function phoneCase({finish='soft',color=finish=='clear'?'#f58f6c':'#5fa9df',ink=finish=='clear'?'#fff4ea':'#2a70aa',word='Nalar',frame='#ffd9c6',phone:ph='#d8dadd',island='#3b4148',charm=null,glow=null,pose='stand',font=TECH,size=1,screen=null}={}){
 const G=new T.Group(),o=outline(CW,CH,CR,20),soft=finish=='soft',sk=soft?{roughness:.66,sheen:.45,sheenRoughness:.45,sheenColor:new T.Color(color).lerp(new T.Color('#fff'),.6)}:{roughness:.16,clearcoat:1,clearcoatRoughness:.03},m=mat({color,...sk});
 const fs=Math.min(190,190*5.6/word.length)*size,write=(g,w,h,c)=>text(g,word,w/2+6,h*.6,`600 ${fs}px ${font}`,c,'10px','center');
 const art={map:canvas(1024,2048,(g,w,h)=>{g.fillStyle=color;g.fillRect(0,0,w,h);write(g,w,h,ink)}),normalMap:normalFrom(1024,2048,(g,w,h)=>{if(soft)noise(g,w,h,[[26000,.8,2,.16]]);else{g.fillStyle='#808080';g.fillRect(0,0,w,h)}g.filter='blur(1.6px)';write(g,w,h,'#3a3a3a');g.filter='none'},soft?1.1:.25)};
 if(glow)Object.assign(art,{emissive:new T.Color(glow),emissiveIntensity:2.2,emissiveMap:canvas(1024,2048,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);write(g,w,h,'#fff')})});
 if(ph)G.add(phone(ph,island));else{const li=mat({color:new T.Color(color).multiplyScalar(.8),roughness:.95,sheen:.6,sheenColor:new T.Color('#fff')});G.add(mesh(loft(o,prof([[.09,.05],[.05,.05,.03],[.05,-.055]],8)),li));li.normalMap=normalFrom(512,1024,(g,w,h)=>noise(g,w,h,[[30000,.7,1.6,.4]]),1.2);G.add(mesh(plate(o,.09,[[moved(outline(.245,.13,.128,24),-CAM[0],CAM[1]),.006]],CW*2,CH*2),li,[0,0,.05],[0,Math.PI,0]))}
 if(finish!='clear'){G.add(mesh(loft(o,prof([[.05,-.052],[.05,-.075,.01],[0,-.075,.035],[0,.07,.05],[.06,.07]],12)),m));G.add(mesh(plate(o,.06,[[camO(),-.042]],CW*2,CH*2),mat({...art,...sk}),[0,0,.07]));G.add(mesh(camRing(.07,.042),m));G.add(button(m,.42,.085,1),button(m,.18,.085,1),button(m,.36,.12,-1))}
 else{const tpu=mat({color:'#ffffff',roughness:.04,transmission:1,ior:1.46,attenuationColor:new T.Color(frame),attenuationDistance:.5,thickness:.1});
  G.add(mesh(loft(o,prof([[.036,-.05],[.036,-.078,.008],[0,-.078,.025],[0,.076,.022],[.036,.076,.008],[.036,-.05]],10)),tpu));
  G.add(mesh(loft(o,prof([[.039,.048],[.039,.07,.012],[.056,.07]],8)),m));G.add(mesh(plate(o,.056,[[camO(),-.042]],CW*2,CH*2),mat({...art,...sk}),[0,0,.07]));G.add(mesh(camRing(.07,.034),m));G.add(button(tpu,.42,.085,1),button(tpu,.18,.085,1),button(tpu,.36,.12,-1))}
 const dk=mat({color:'#1b1a1a',roughness:.5}),port=(x,w,h)=>G.add(mesh(loft(outline(w,h,h*.98,10),[[0,0],[0,.003]],{end:true}),dk,[x,-CH,0],[Math.PI/2,0,0]));if(ph){port(0,.065,.022);for(let i=0;i<5;i++)for(const s of [-1,1])port(s*(.13+i*.032),.009,.009)}
 if(screen&&ph){const t=canvas(900,1840,screen);G.add(mesh(plate(outline(CW-.045,CH-.045,CR-.045,20),.03,[],2*(CW-.075),2*(CH-.075)),mat({map:t,emissive:new T.Color('#fff'),emissiveMap:t,emissiveIntensity:.35,roughness:.08,clearcoat:1}),[0,0,-.0545],[0,Math.PI,0]))}
 if(charm)G.add(beadCharm(charm===true?['#ffc2d4','#fff3e3','#bfe3d0','#d9c8f2']:charm));
 const W=new T.Group();W.add(G);if(pose=='flat')G.rotation.x=-Math.PI/2;return rest(W)}
// Stand a case (from phoneCase) leaning back by ang radians on a block hb tall; block colour null hides the block. inside:true turns the case round so its inside (or the screen) faces the viewer. Lowest point y=0.
export function lean(ph,{ang=.18,hb=.9,color='#f6e6c8',w=.7,d=.5,inside=false}={}){const G=new T.Group(),q=ph.children[0];ph.position.y=0;q.position.set(0,0,0);q.rotation.set(-ang,inside?Math.PI:0,0);rest(ph);G.add(ph);const b=new T.Vector3(0,0,inside?.071:-.079).applyEuler(q.rotation);b.y+=ph.position.y;const z=b.z-(hb-b.y)*Math.tan(ang);if(color)G.add(put(block(w,hb,d,color),0,0,z-d/2+.004));return G}
// Lay a case face down with its top raised on a low block. Good from above. Lowest point y=0.
export function propUp(ph,{ang=.2,hb=.22,color='#dcece6',w=1.5,d=1.1}={}){const G=new T.Group(),q=ph.children[0];ph.position.y=0;q.position.set(0,0,0);q.rotation.set(-Math.PI/2+ang,0,0);rest(ph);G.add(ph);const b=new T.Vector3(0,0,-.079).applyEuler(q.rotation);b.y+=ph.position.y;const z=b.z-(hb-b.y)/Math.tan(ang);if(color)G.add(put(block(w,hb,d,color),0,0,z-d/2+.02));return G}

// ---------- earbuds ----------
const up=g=>{g.rotateX(-Math.PI/2);return g};
function bud({color:SHELL,accent,tip,face}){const G=new T.Group(),sh=mat({color:SHELL,roughness:.22,clearcoat:.6,clearcoatRoughness:.1}),B=new T.Group();
 B.add(mesh(lathe(prof([[0,-.17],[.1,-.165,.06],[.185,-.03,.1],[.19,.07,.05],[.165,.1,.02],[.16,.1]],14),120),sh));
 B.add(mesh(lathe(prof([[.166,.094],[.166,.106,.004],[.15,.106,.004],[.15,.095]],6),120),mat({color:accent,metalness:1,roughness:.22})));
 B.add(mesh(lathe(prof([[.15,.092],[.149,.106,.012],[.09,.116,.06],[0,.118]],10),120),mat({color:face,roughness:.42})));B.scale.z=1.16;G.add(B);
 const N=new T.Group();N.add(mesh(lathe(prof([[.1,-.08],[.066,.03,.04],[.06,.1],[.05,.1]],8),72),sh));
 N.add(mesh(lathe(prof([[.075,.05],[.118,.055,.012],[.114,.12,.05],[.07,.185,.035],[.045,.185,.012],[.045,.09]],12),96),mat({color:tip,roughness:.55,sheen:.3,sheenColor:new T.Color('#fff')})));
 N.add(mesh(new T.CircleGeometry(.05,40),mat({color:'#55524e',roughness:.6,metalness:.5}),[0,.12,0],[-Math.PI/2,0,0]));
 N.position.set(.05,-.1,.03);N.rotation.set(.25,0,-2.35);G.add(N);return G}
const EAR={color:'#efebe2',accent:'#e0a184',tip:'#d3cdc2',face:'#e6e0d5'};
// Open charging case with earbuds. 1.52 wide x 1.45 tall (open) x 1.2 deep. Sits on its base, lid open to the back so its inside faces the viewer.
// color, inner (tray), accent (metal ring, hinge), tip, face (touch plate), ink, word (front), lidWord, open (radians; 0 = closed), buds: 'one' | 'both' | 'none', light: colour of the small lamp, glow: colour that lights up the lettering.
export function earbuds({color=EAR.color,inner='#e0dacf',accent=EAR.accent,tip=EAR.tip,face=EAR.face,ink='#6f675d',word='Nalar',lidWord='Nalar Audio',open=1.82,buds='one',light='#8fe6b0',glow=null}={}){const SHELL=color,both=buds=='both',lit=glow?{emissive:new T.Color(glow),emissiveIntensity:2.2}:{};const G=new T.Group(),o=outline(.76,.42,.38,28),sh=mat({color:SHELL,roughness:.24,clearcoat:.6,clearcoatRoughness:.12}),inn=mat({color:inner,roughness:.55});
 G.add(mesh(up(loft(o,prof([[.2,0],[0,0,.17],[0,.62,.018],[.04,.62,.014],[.04,.55]],14),{start:true})),sh));
 const wells=[-.33,.33].map(x=>moved(outline(.215,.25,.21,20),x,-.02));
 G.add(mesh(up(plate(o,.038,wells.map(w=>[w,-.018]),2,2)),inn,[0,.56,0]));
 for(const w of wells){G.add(mesh(up(loft(w,prof([[-.02,.56],[0,.56,.015],[.02,.36,.05],[.12,.34]],8),{end:true})),inn));}
 for(const x of [-.33,.33])for(const d of [-.04,.04])G.add(mesh(lathe(prof([[.016,0],[.016,.02,.008],[0,.02]],5),32),mat({color:'#e2b252',metalness:1,roughness:.25}),[x+d,.338,.02]));
 const L=new T.Group();L.add(mesh(up(loft(o,prof([[.04,0],[0,0,.012],[0,.36,.19],[.2,.36]],16),{end:true})),sh));
 L.add(mesh(up(loft(o,prof([[.2,.315],[.04,.315,.16],[.04,0]],14),{start:true})),inn));L.children.forEach(c=>c.position.z=-.42);
 const t=decal(.7,.14,(g,w,h)=>text(g,lidWord,w/2,h*.74,`600 ${Math.min(150,1500/lidWord.length)}px ${TECH}`,ink,'8px','center'),lit);t.position.set(0,.311,-.42);t.rotation.set(Math.PI/2,0,0);
 // lid opens backwards, so its inner face turns to the viewer
 const H=new T.Group();H.add(L);L.position.z=.0;L.children.forEach(c=>c.position.z=.42);t.position.z=.42;t.rotation.set(Math.PI/2,0,0);L.add(t);H.position.set(0,.632,-.42);H.rotation.x=-open;G.add(H);
 G.add(mesh(new T.CapsuleGeometry(.022,.5,8,24),mat({color:accent,metalness:1,roughness:.25}),[0,.628,-.436],[0,0,Math.PI/2]));
 const f=decal(.5,.16,(g,w,h)=>text(g,word,w/2,h*.74,`600 ${Math.min(250,1300/word.length)}px ${TECH}`,ink,'10px','center'),lit);f.position.set(0,.36,.4235);G.add(f);
 G.add(mesh(new T.CircleGeometry(.011,24),mat({color:'#fff',emissive:light,emissiveIntensity:1.3}),[0,.215,.4215]));
 for(const s of buds=='none'?[]:both?[-1,1]:[-1]){const b=bud({color,accent,tip,face});b.position.set(s*.33,.57,.02);b.rotation.set(.12,0,s*-.06);if(s>0)b.scale.x=-1;G.add(b)}return rest(G)}
// One loose earbud lying on its side, touch plate to the front left, silicone tip to the right. About 0.6 wide x 0.45 tall. Options as earbuds.
export function earbud({color=EAR.color,accent=EAR.accent,tip=EAR.tip,face=EAR.face}={}){const b=bud({color,accent,tip,face});b.rotation.set(1.0,.1,.95);const g=new T.Group();g.add(b);return center(rest(g))}

// ---------- cable ----------
function plug(c,ink,word,metal){const G=new T.Group(),h=mat({color:c,roughness:.42,clearcoat:.25,clearcoatRoughness:.3}),steel=mat({color:metal,metalness:1,roughness:.2});
 const o=outline(.078,.043,.04,14);G.add(mesh(loft(o,prof([[.02,0],[0,.004,.014],[0,.29,.012],[.02,.29]],8),{start:true,end:true}),h));
 G.add(mesh(loft(o,prof([[.004,.262],[-.0025,.262,.002],[-.0025,.272,.002],[.004,.272]],3)),steel));
 const t=outline(.052,.0175,.0172,12);G.add(mesh(loft(t,prof([[0,.285],[0,.385,.005],[.0055,.385,.002],[.0055,.3]],6),{end:true}),steel));
 G.add(mesh(new RoundedBoxGeometry(.076,.007,.075,3,.002),mat({color:'#1c1d1f',roughness:.5}),[0,0,.338]));
 const p=[[.0,-.2],[.031,-.2]];for(let i=0;i<7;i++){const z=-.195+i*.028,r=.033+i*.0014;p.push([r,z],[r,z+.017],[r-.006,z+.0185],[r-.006,z+.0265])}p.push([.041,.004],[.0,.006]);
 const s=new T.Group();const sg=lathe(p,48).toNonIndexed();sg.computeVertexNormals();s.add(mesh(sg,mat({color:c,roughness:.6})));s.rotation.x=Math.PI/2;G.add(s);
 const d=decal(.2,.055,(g,w,h)=>text(g,word,w/2,h*.74,`600 ${Math.min(215,1200/word.length)}px ${TECH}`,ink,'8px','center'));d.position.set(0,.0472,.135);d.rotation.set(-Math.PI/2,0,Math.PI/2);G.add(d);G.userData.d=d;return G}
const TAILS=[[[.66,.057,1.2],[.72,.057,1.08],[.75,.045,.92],[.62,.036,.74],[.32,.036,.65]],[[-.3,.09,.67],[-.6,.04,.76],[-.72,.05,.95],[-.62,.057,1.14],[-.55,.057,1.22]]];
// Braided USB-C cable, coiled flat with a strap; both plugs point to the front. About 1.6 wide x 2.4 deep x 0.2 high: look at it from above (camera 35 degrees or more).
// color (braid, plugs), fleck (second thread), strap, ink (strap lettering), plugInk, word (strap), plugWord, metal (tips), tails: control points of the two loose ends.
export function usbCable({color='#2f4a6d',fleck='#dfe6ea',strap:strapCol='#e08a5b',ink='#fff6ec',plugInk='#e9eef2',word='Nalar',plugWord='Nalar',metal='#d9dadb',tails=TAILS}={}){const CABLE={a:color,b:fleck},G=new T.Group(),r=.034,D=r*2.03,C=.56,PS=1.3,PY=.043*PS+.001;
 const sl=[[1,0],[0,0],[-1,0],[-.5,.87],[.5,.87],[1.5,.87]],n=5,P=[],a0=Math.PI/2,sp=.03;
 const pushC=(pts)=>{const c=new T.CatmullRomCurve3(pts,false,'centripetal');c.arcLengthDivisions=800;const L=c.getLength(),k=Math.round(L/sp);return c.getSpacedPoints(k)};
 const coil=[];for(let i=0;i<=n*120;i++){const t=i/120,k=Math.min(n-1,Math.floor(t)),f=T.MathUtils.smoothstep(t-k,.15,.85),A=a0+t*Math.PI*2,dr=T.MathUtils.lerp(sl[k][0],sl[k+1][0],f)*D,dy=T.MathUtils.lerp(sl[k][1],sl[k+1][1],f)*D,w=.012*Math.sin(A*2+k*1.7)+.009*Math.sin(A*3+k*2.9);
  coil.push(new T.Vector3(Math.cos(A)*(C+dr+w),r+dy+Math.abs(w)*.5,Math.sin(A)*(C+dr+w)))}
 const v=p=>new T.Vector3(...p),A=tails[0].map(v),B=tails[1].map(v);
 const t1=pushC([...A,coil[0]]),t2=pushC([coil[coil.length-1],...B]);P.push(...t1.slice(0,-1),...pushC(coil),...t2.slice(1));
 const tan=(p,q)=>{const d=p.clone().sub(q);d.y=0;return d.normalize()},d1=tan(P[0],P[2]),d2=tan(P[P.length-1],P[P.length-3]);
 // let the strands push each other apart so nothing overlaps
 const O=P.map(p=>p.clone()),N=P.length,d=new T.Vector3();for(let s=0;s<160;s++){for(let i=0;i<N;i++)for(let j=i+5;j<N;j++){const p=P[i],q=P[j],y=q.y-p.y;if(y>D||y<-D)continue;const x=q.x-p.x;if(x>D||x<-D)continue;const z=q.z-p.z,l=Math.sqrt(x*x+y*y+z*z);if(l<D&&l>1e-5){const e=(D-l)/l*.25;d.set(x*e,y*e,z*e);p.sub(d);q.add(d)}}
  for(let i=4;i<N-4;i++){d.copy(P[i-1]).add(P[i+1]).multiplyScalar(.5).sub(P[i]);P[i].addScaledVector(d,.35);d.copy(O[i]).sub(P[i]);P[i].addScaledVector(d,.03);if(P[i].y<r)P[i].y=r}}
 const cv=new T.CatmullRomCurve3(P,false,'centripetal');cv.arcLengthDivisions=5000;const len=cv.getLength(),tg=new T.TubeGeometry(cv,3000,r,14,false);
 const cell=(g,w,f)=>{const s=w/4;for(let y=0;y<w;y++)for(let x=0;x<w;x++){const a=(x+y)/s,b=(x-y)/s+8,ia=Math.floor(a),ib=Math.floor(b),o=(ia+ib)%2,u=o?b-ib:a-ia,q=o?a-ia:b-ib;g.fillStyle=f(o,Math.sin(Math.PI*u),Math.sin(Math.PI*q),Math.abs(Math.sin(u*Math.PI*4)),ia,ib);g.fillRect(x,y,1,1)}};
 const tex=[canvas(256,256,(g,w)=>cell(g,w,(o,u,q,y,ia,ib)=>{const c=new T.Color(o&&ia%4==0?CABLE.b:CABLE.a);c.multiplyScalar(.55+.45*Math.pow(u*q,.35));return '#'+c.getHexString()})),normalFrom(256,256,(g,w)=>cell(g,w,(o,u,q,y)=>{const k=Math.round(255*(.15+.6*Math.pow(u,.6)*(.55+.45*q)+.12*y));return `rgb(${k},${k},${k})`}),3)];
 tex.forEach(t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.round(len/(2*Math.PI*r/3)),3)});
 G.add(mesh(tg,mat({map:tex[0],normalMap:tex[1],roughness:.7,sheen:.3,sheenColor:new T.Color('#aabbd0')})));
 [[P[0],d1],[P[N-1],d2]].forEach(([p,t],i)=>{const g=plug(color,plugInk,plugWord,metal),y=new T.Vector3(0,1,0),m=new T.Matrix4().makeBasis(new T.Vector3().crossVectors(y,t),y,t);g.quaternion.setFromRotationMatrix(m);g.scale.setScalar(PS);g.position.copy(p).addScaledVector(t,.19*PS);g.position.y=PY;if(t.x>=0)g.userData.d.rotation.z=-Math.PI/2;G.add(g)});
 // strap around the bundle at the front
 let x0=9,x1=-9,y1=0;const sw=.19;P.forEach((p,i)=>{if(Math.abs(p.x)<sw&&p.z>C-.2&&p.z<C+.25){x0=Math.min(x0,p.z);x1=Math.max(x1,p.z);y1=Math.max(y1,p.y)}});
 x0-=r+.004;x1+=r+.004;y1+=r+.004;const th=.016,hw=(x1-x0)/2+th,hh=(y1+th)/2,so=outline(hw,hh,.05,14),sm=mat({color:strapCol,roughness:.62,normalMap:normalFrom(512,512,(c,w,h)=>noise(c,w,h,[[5000,1,3,.3]]),.8)});
 const S=new T.Group();S.add(mesh(loft(so,prof([[th,-sw],[0,-sw,.007],[0,sw,.007],[th,sw,.007],[th,-sw]],5)),sm));S.rotation.y=Math.PI/2;S.position.set(0,hh+.001,(x0+x1)/2);G.add(S);
 const tg2=decal(sw*1.8,hw*1.5,(g,w,h)=>text(g,word,w/2,h/2+118*Math.min(1,5.5/word.length),`600 ${Math.min(330,1800/word.length)}px ${TECH}`,ink,'8px','center'));tg2.position.set(0,hh*2+.005,(x0+x1)/2);tg2.rotation.x=-Math.PI/2;G.add(tg2);return center(rest(G))}

// ---------- props ----------
// Peach with stem and leaf, radius r.
export function peach(r=.4){const g=new T.SphereGeometry(r,160,120),p=g.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const y=v.y/r,a=Math.atan2(v.z,v.x),c=Math.exp(-((a-1.1)**2)/.012)*Math.sqrt(Math.max(0,1-y*y));const k=1-.055*c-.2*Math.exp(-((1-y)**2)/.012);v.x*=k;v.z*=k;v.y*=.93*(1-.16*Math.exp(-((1-y)**2)/.03));p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();
 const m=canvas(1024,512,(c,w,h)=>{const q=c.createLinearGradient(0,0,w,0);[[0,'#f3ad62'],[.2,'#ec8a58'],[.42,'#dd6450'],[.65,'#ee9158'],[.85,'#f5b768'],[1,'#f3ad62']].forEach(k=>q.addColorStop(...k));c.fillStyle=q;c.fillRect(0,0,w,h);for(let i=0;i<5000;i++){c.fillStyle=`rgba(${R()<.5?'255,205,130':'200,70,60'},.07)`;c.beginPath();c.ellipse(R()*w,R()*h,rr(2,8),rr(4,22),0,0,7);c.fill()}});
 const G=new T.Group();G.add(mesh(g,mat({map:m,roughness:.8,sheen:1,sheenRoughness:.4,sheenColor:new T.Color('#ffd9c0')})));
 G.add(mesh(new T.CylinderGeometry(r*.035,r*.05,r*.22,16),mat({color:'#6d4a2c',roughness:.9}),[0,r*.8,0],[.15,0,.2]));
 const l=new T.PlaneGeometry(r*1.25,r*.5,40,16),q=l.attributes.position;for(let i=0;i<q.count;i++){const u=q.getX(i)/(r*1.25)+.5,w=Math.pow(Math.sin(Math.PI*Math.pow(u,.8)),.8),y=q.getY(i)*w;q.setXYZ(i,u*r*1.25,Math.abs(y)*.35+Math.sin(u*2.6)*r*.22,y)}l.computeVertexNormals();G.add(mesh(l,mat({color:'#5f8f3e',roughness:.5,side:T.DoubleSide}),[0,r*.84,0],[0,.6,0]));
 const W=new T.Group();W.add(G);return rest(W)}

