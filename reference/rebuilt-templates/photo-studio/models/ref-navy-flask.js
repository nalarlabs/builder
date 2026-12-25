// Steel and glass bottles with our own word cut into the coat, an infuser, spare lids, whisk balls, gift boxes, and helpers for several small sets in one picture.
import { T, RoundedBoxGeometry, mat, mesh, lathe, prof, canvas, normalFrom, noise, R, rr } from '../kit.js';
const V=T.Vector3;
export const DIN='"Avenir Next","Helvetica Neue",sans-serif';
let _p;const powder=()=>_p||(_p=normalFrom(1024,1024,(c,w,h)=>noise(c,w,h,[[16000,.8,1.8,.32]]),.55));
export const coat=(color,o={})=>mat({color,roughness:.42,normalMap:powder(),clearcoat:.16,clearcoatRoughness:.42,...o});
let _b;const grain=()=>{if(_b)return _b;_b=canvas(64,1024,(g,w,h)=>{for(let y=0;y<h;y++){const v=238+Math.round(R()*17);g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(0,y,w,1)}});_b.wrapS=_b.wrapT=T.RepeatWrapping;_b.repeat.set(1,2);return _b};
export const steel=(o={})=>mat({color:'#cfd0cf',metalness:1,roughness:.3,...(o.normalMap===null?{}:{map:grain()}),...o});
export const glass=(o={})=>mat({color:'#ffffff',roughness:.01,transmission:1,ior:1.47,attenuationColor:new T.Color('#aebbb9'),attenuationDistance:.42,thickness:.1,...o});
/** drawing wrapped round an upright cylinder, middle on +z. draw paints white on black */
let _m;export function cut(r,h,a,m,draw,y=0,px=2048){const mk=()=>canvas(px,Math.round(px*h/(r*a)),(c,w,H)=>{c.fillStyle='#000';c.fillRect(0,0,w,H);c.fillStyle=c.strokeStyle='#fff';draw(c,w,H)},false);const t=draw===mark?(_m||(_m=mk())):mk();const x=mesh(new T.CylinderGeometry(r,r,h,160,1,true,-a/2,a),m.clone());x.material.alphaMap=t;x.material.transparent=true;x.material.side=T.DoubleSide;x.position.y=y+h/2;return x}
const mark=(g,w,h)=>{g.font=`700 ${h*.62}px ${DIN}`;g.textAlign='center';g.textBaseline='middle';g.fillText('Nalar',w/2,h*.52)};
/** wire handle over a rim of radius r */
export const bow=(r,h,t,m)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[-r,0],[-r*1.02,h*.35],[-r*.72,h*.8],[0,h],[r*.72,h*.8],[r*1.02,h*.35],[r,0]].map(p=>new V(p[0],p[1],0))),90,t,14),m);
/** steel bottle. lid: flat | sport | loop. words(g,w,h) replaces the small name */
export function flask({r=.6,H=4.6,lidH=.95,color='#0d6f7a',body,lidMat,lid='flat',name=true,nameMat,nameY=.52}={}){const G=new T.Group(),m=body||coat(color),L=lidMat||m,y=H-lidH;
 G.add(mesh(lathe(prof([[0,.02],[r-.05,.02,.05],[r-.035,.3,.012],[r-.035,.322,.01],[r,.335,.014],[r,y-.012,.014],[r-.03,y,.01],[r-.03,y+.02],[0,y+.02]],12),260),m));
 if(lid==='flat')G.add(mesh(lathe(prof([[r-.03,y+.01],[r,y+.026,.014],[r,H,.09],[0,H+.004]],14),260),L));
 else{const s=y+lidH*.42;G.add(mesh(lathe(prof([[r-.03,y+.01],[r,y+.026,.014],[r,s,.05],[r*.86,s+.03,.03],[r*.86,s+.1,.02],[0,s+.1]],12),260),L));
  if(lid==='sport'){const top=mesh(lathe(prof([[0,0],[r*.95,0,.03],[r*.95,.24,.07],[r*.74,.3,.03],[0,.3]],12),200),L,[0,s+.09,0]);G.add(top);G.add(mesh(new RoundedBoxGeometry(r*.5,.17,r*.95,6,.06),L,[0,s+.44,-.02]));G.add(mesh(new RoundedBoxGeometry(r*.3,.2,r*.4,6,.05),L,[0,s+.24,r*.86]));for(const x of [-1,1])G.add(mesh(new RoundedBoxGeometry(.09,.2,r*.5,5,.04),L,[x*r*.34,s+.42,-r*.3]))}
  if(lid==='loop'){G.add(mesh(lathe(prof([[0,0],[r*.9,0,.03],[r*.9,.2,.06],[0,.21]],12),200),L,[0,s+.09,0]));const b=bow(r*.82,r*1.55,.065,steel({roughness:.2}));b.position.set(0,s+.14,0);b.rotation.y=.35;G.add(b);for(const x of [-1,1])G.add(mesh(new T.CylinderGeometry(.11,.11,.1,40),L,[x*r*.86*Math.cos(.35),s+.2,-x*r*.86*Math.sin(.35)],[0,.35,Math.PI/2]))}}
 if(name)G.add(cut(r+.003,r*.62,1.5,nameMat||steel({color:'#e4e5e4',roughness:.38,normalMap:null}),mark,nameY));return G}
/** perforated tea basket, open on top */
export function infuser({r=.4,h=1.05,handle=true}={}){const G=new T.Group(),m=steel({roughness:.24}),n=Math.round(r*2*Math.PI/.062),k=Math.round(h*.62/.054);
 const holes=canvas(2048,Math.round(2048*h*.62/(r*2*Math.PI)),(g,w,H)=>{g.fillStyle='#fff';g.fillRect(0,0,w,H);g.fillStyle='#000';for(let j=0;j<k;j++)for(let i=0;i<n;i++){g.beginPath();g.arc((i+(j%2)/2+.25)*w/n,(j+.5)*H/k,w/n*.27,0,7);g.fill()}},false);
 const p=m.clone();p.normalMap=null;p.alphaMap=holes;p.alphaTest=.5;p.side=T.DoubleSide;G.add(mesh(new T.CylinderGeometry(r,r,h*.62,160,1,true),p,[0,h*.42,0]));
 const s=m.clone();s.side=T.DoubleSide;G.add(mesh(lathe(prof([[0,.02],[r,.02,.05],[r,h*.11]],10),160),s),mesh(lathe(prof([[r,h*.73],[r,h*.8,.01],[r*1.1,h*.82,.02],[r*1.1,h*.97,.02],[r*1.16,h,.01],[r*1.16,h+.02,.01],[r*1.04,h+.02,.01],[r*.97,h*.84]],8),160),s));
 G.add(mesh(new T.CylinderGeometry(r*.94,r*.94,.02,100),mat({color:'#55585a',roughness:.6,metalness:.6}),[0,h*.12,0]));
 if(handle){const b=bow(r*1.06,r*1.25,.022,m);b.position.y=h*.92;b.rotation.set(-.35,.5,0);G.add(b)}return G}
/** thin pane: light goes straight through, so no speckle from rays that get lost inside the wall */
export const pane=(color='#ffffff')=>mat({color,roughness:0,transmission:1,ior:1.02,thickness:0,attenuationDistance:Infinity,side:T.DoubleSide});
/** dark edges and soft window lights of a glass wall, painted by where each point sits from left (0) to right (1). The camera looks from +z */
const _e={};const edges=(k)=>_e[k]||(_e[k]=canvas(1024,16,(g,w,h)=>{g.clearRect(0,0,w,h);const im=g.createImageData(w,h),inner=k==='in';for(let x=0;x<w;x++){const q=Math.abs(Math.sin((x/w-.5)*Math.PI)),sd=x<w/2?-1:1,S=T.MathUtils.smoothstep;let a=inner?.7*S(q,.95,.985):.85*S(q,.94,.98),v=74;const hl=inner?0:(sd<0?.5*S(q,.70,.725)*(1-S(q,.79,.815)):.34*S(q,.79,.81)*(1-S(q,.84,.86)));if(hl>a){a=hl;v=255}else if(a<.05){a=.06*S(q,.5,.95);v=70}for(let y=0;y<h;y++){const i=(y*w+x)*4;im.data[i]=v;im.data[i+1]=v+(v<200?5:0);im.data[i+2]=v+(v<200?7:0);im.data[i+3]=a*255}}g.putImageData(im,0,0)}));
const wallOf=(pts,k)=>{const g=new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),240,-Math.PI/2,Math.PI);return mesh(g,mat({color:'#fff',map:edges(k),roughness:.35,transparent:true,side:T.DoubleSide}))};
/** clear bottle. walls 1 or 2. art(g,w,h) prints right round it. tea = colour of the drink */
export function clear({r=.6,H=4.3,walls=1,color='#0d6f7a',lidMat,art,tea,fillTo=.78,name=true,inside}={}){const G=new T.Group(),y=H-.98;
 const shell=(R0,b,top,c=.12)=>prof([[R0*.4,b],[R0,b,c],[R0,top-.26,.14],[R0-.09,top-.14,.08],[R0-.09,top]],20),lip=(R0,yy,t,m)=>mesh(new T.TorusGeometry(R0,t,16,220),m,[0,yy,0],[Math.PI/2,0,0]);
 const dark=mat({color:'#8b9493',roughness:.15,transparent:true,opacity:.42});
 G.add(wallOf(shell(r,0,y),'out'),lip(r-.075,.035,.022,dark));
 if(walls===2){G.add(wallOf(shell(r-.13,.24,y-.02,.2),'in'),lip(r-.24,.29,.02,dark))}else G.add(wallOf(shell(r-.055,.12,y-.02,.1),'in'),lip(r-.13,.13,.018,dark));
 const ri=walls===2?r-.145:r-.07,b=walls===2?.27:.15;
 if(tea){const p=b+(y-b)*fillTo;G.add(mesh(lathe(prof([[0,b],[ri,b,.18],[ri,p]],14),220),pane(tea)),mesh(new T.CircleGeometry(ri,160),pane(tea),[0,p,0],[-Math.PI/2,0,0]),mesh(new T.CylinderGeometry(ri*.55,ri*.55,p-b-.1,120,1,true),pane(new T.Color(tea).lerp(new T.Color('#fff'),.45)),[0,(p+b)/2,0]),lip(ri,p,.012,mat({color:new T.Color(tea).multiply(new T.Color(tea)).multiply(new T.Color(tea)),roughness:.2})))}
 if(inside){inside.position.y=y-1.12;G.add(inside)}
 const st=steel({roughness:.22,normalMap:null});G.add(mesh(lathe(prof([[r-.12,y-.08],[r-.05,y-.08,.02],[r-.05,y+.09,.02],[r-.12,y+.09]],8),200),st));
 G.add(mesh(lathe(prof([[0,y+.05],[r+.012,y+.05,.03],[r+.012,H,.1],[0,H+.004]],14),240),lidMat||coat(color)));
 if(art){const W=3072,HH=Math.round(W*(y-.75)/(r*2*Math.PI)),m=mat({color:'#fff',roughness:.42,transparent:true,side:T.DoubleSide,map:canvas(W,HH,(c,w,h)=>{c.clearRect(0,0,w,h);art(c,w,h,0)})});G.add(mesh(new T.CylinderGeometry(r+.005,r+.005,y-.75,220,1,true,-Math.PI/2),m,[0,.28+(y-.75)/2,0]))}
 else if(name)G.add(cut(r+.004,r*.62,1.5,mat({color:'#ffffff',roughness:.5}),mark,.42));return G}
/** lid lying on its side or standing: words on the round top */
export function capLid({r=.6,h=.95,color='#c9a99e',m,words}={}){const G=new T.Group();G.add(mesh(lathe(prof([[0,.0],[r,.0,.025],[r,h,.11],[0,h+.004]],16),240),m||coat(color)));
 if(words){const t=canvas(1024,1024,(g,w,H)=>{g.fillStyle='#000';g.fillRect(0,0,w,H);g.fillStyle='#fff';words(g,w,H)},false),x=mesh(new T.CircleGeometry(r*.9,100),steel({color:'#eceae6',normalMap:null,roughness:.4}),[0,h+.007,0],[-Math.PI/2,0,0]);x.material.alphaMap=t;x.material.transparent=true;G.add(x)}return G}
/** words bent round a circle */
export const ring=(g,s,rad,mid,size,bottom)=>{g.font=`500 ${size}px ${DIN}`;g.textAlign='center';g.textBaseline='middle';const w=[...s].map(c=>g.measureText(c).width+size*.09),tot=w.reduce((a,b)=>a+b,0)/rad;let a=mid-(bottom?-1:1)*tot/2;[...s].forEach((c,i)=>{const d=w[i]/rad;a+=(bottom?-1:1)*d/2;g.save();g.translate(512+Math.cos(a)*rad,512+Math.sin(a)*rad);g.rotate(a+(bottom?-1:1)*Math.PI/2);g.fillText(c,0,0);g.restore();a+=(bottom?-1:1)*d/2})};
/** little ball of bent wire that froths a drink */
export function whisk(r=.26){const G=new T.Group(),m=steel({normalMap:null,roughness:.18});for(let i=0;i<9;i++){const pts=[];for(let k=0;k<=60;k++){const t=k/60*Math.PI*2,q=1+.05*Math.sin(t*5+i);pts.push(new V(Math.cos(t)*r*q,Math.sin(t)*r*q,0))}const c=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),120,.013,10,true),m);c.rotation.set(i*.71,i*1.13,i*.4);G.add(c)}return G}
/** clear soft sleeve for the base */
export const sleeve=(r=.6)=>mesh(lathe([...prof([[0,0],[r,0,.08],[r,.62,.03]],10),...prof([[r-.05,.62],[r-.05,.06,.05],[0,.06]],10)],200),mat({color:'#fff',roughness:.32,transmission:1,ior:1.41,attenuationColor:new T.Color('#e9eef0'),attenuationDistance:1.2,thickness:.1}));
/** round card box with a lid line and a thin drawing of the bottle */
export function tube({r=.78,H=5.3,color='#f2f1ef'}={}){const G=new T.Group(),m=mat({color,roughness:.8}),y=H*.7;G.add(mesh(lathe(prof([[0,0],[r,0,.03],[r,y-.01],[r-.02,y],[r-.02,y+.02],[0,y+.02]],8),220),m),mesh(lathe(prof([[r-.02,y+.012],[r+.008,y+.016,.008],[r+.008,H,.08],[0,H+.004]],10),220),m));
 G.add(cut(r+.004,y-.3,1.75,mat({color:'#6e7280',roughness:.7}),(g,w,h)=>{g.lineWidth=5;const a=w*.36,b=w*.28,t=h*.12,H2=h*.5;g.strokeRect(a-22,t-22,b+44,H2+44);g.beginPath();g.roundRect(a+30,t+20,b-60,H2-40,20);g.moveTo(a+30,t+H2*.22);g.lineTo(a+b-30,t+H2*.22);g.stroke();g.font=`800 ${w*.12}px ${DIN}`;g.textAlign='center';g.fillText('Nalar',w/2,h*.84);g.font=`500 ${w*.036}px ${DIN}`;g.fillText('one bottle, for years',w/2,h*.9)},.12));return G}
/** big gift box with line drawings on the front */
export function giftBox({w=3.1,h=3.6,d=1.5,color='#e9e9ea',side='#95979d'}={}){const G=new T.Group();const face=canvas(1536,Math.round(1536*h/w),(g,W,H)=>{g.fillStyle=color;g.fillRect(0,0,W,H);g.fillStyle='#8d9098';for(let j=0;j<11;j++)for(let i=0;i<64;i++){g.beginPath();g.arc((i+(j%2)/2+.25)*W/64,H*.86+j*H*.0135,W*.0042,0,7);g.fill()}g.strokeStyle='#3f4454';g.fillStyle='#2d3347';g.lineWidth=7;const b=(x,y,ww,hh,l)=>{g.beginPath();g.roundRect(x,y,ww,hh,22);g.moveTo(x,y+l);g.lineTo(x+ww,y+l);g.stroke()};b(W*.44,H*.24,W*.13,H*.42,H*.08);b(W*.64,H*.34,W*.1,H*.32,H*.05);b(W*.25,H*.5,W*.12,H*.16,H*.04);for(const x of [.12,.19])for(let i=0;i<4;i++){g.beginPath();g.ellipse(W*x,H*.63,W*.028,W*.028*(1-i*.28),i*.7,0,7);g.stroke()}g.beginPath();g.arc(W*.84,H*.57,W*.045,Math.PI,0);g.stroke();b(W*.79,H*.58,W*.1,H*.08,H*.03);g.font=`800 ${W*.075}px ${DIN}`;g.fillText('Nalar',W*.12,H*.15);g.font=`500 ${W*.03}px ${DIN}`;g.fillText('The gift pack: one bottle, four extras',W*.12,H*.78)});
 const s=mat({color:side,roughness:.82}),f=mat({map:face,roughness:.82});const dots=canvas(512,512,(g)=>{g.fillStyle=side;g.fillRect(0,0,512,512);g.fillStyle='#8f9197';for(let i=0;i<26;i++)for(let j=0;j<26;j++){g.beginPath();g.arc((i+(j%2)/2)*20,j*20,3,0,7);g.fill()}});
 G.add(mesh(new RoundedBoxGeometry(w,h,d,4,.03),s,[0,h/2,0]),mesh(new T.PlaneGeometry(w-.05,h-.05),f,[0,h/2,d/2+.004]),mesh(new T.PlaneGeometry(d-.05,h-.05),mat({map:dots,roughness:.82}),[-w/2-.004,h/2,0],[0,-Math.PI/2,0]));return G}
/** One small set inside a bigger picture. The camera stands at z=60 on the axis and sees 24 x 16. Lower rows stand nearer, so nothing above them throws a shadow. */
export function cell({cols=2,rows=2,c=0,r=0,wall='#fff',floor,tilt=.12,base=-2.7,back=-3,front=3.2,build,bend=2,rough=.92}){const w=24/cols,h=16/rows,z=r*11,k=(60-z)/60,G=new T.Group(),I=new T.Group();
 G.position.set((-12+w*(c+.5))*k,(8-h*(r+.5))*k,z);G.scale.setScalar(k);I.position.y=base;I.rotation.x=tilt;G.add(I);
 if(wall){const pts=prof([[tilt?Math.max(front,Math.min(9,(h/2+base)/Math.sin(tilt)+.3)):front,0],[back,0,bend],[back,((h/2-base)*(60-back*Math.cos(tilt))/60+back*Math.sin(tilt))/Math.cos(tilt)+.05]],40),pos=[],idx=[],uv=[];pts.forEach((p,i)=>{for(const s of [-1,1]){pos.push(s*w*((s<0?c===0:c===cols-1)?.6:.53),p[1],p[0]);uv.push(s,i/8)}if(i){const a=i*2;idx.push(a-2,a-1,a,a,a-1,a+1)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();I.add(new T.Mesh(g,wall.isMaterial?wall:mat({color:wall,roughness:rough,side:T.DoubleSide})))}
 build(I,(o,x=0,y=0,z=0,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.multiplyScalar(s);I.add(o);return o});return G}
export const CELLS={backdrop:false,leaves:false,cam:[0,0,60],look:[0,0,0],fov:15.19,fStop:22,wall:'#f4f4f4'};
