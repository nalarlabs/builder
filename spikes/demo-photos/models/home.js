// Nalar Rumah: models for the "home" set. Every product is a T.Group standing on y=0, centred on x/z, unless its comment says otherwise.
// Colours are options; the defaults are the look of the home set. Handy: put(S,obj,x,z,y,rotY,scale), settle(obj,y), lean(...).
import { T, RoundedBoxGeometry, mat, mesh, lathe, prof, canvas, normalFrom, noise, text, stoneN, weave, R, rr } from '../kit.js';
const V=(x,y,z)=>new T.Vector3(x,y,z), TAU=Math.PI*2, MARK='"Baskerville","Hoefler Text",serif';
const sm=T.MathUtils.smoothstep;
const gauss=(x,s)=>Math.exp(-x*x/(s*s));

// ---------- surfaces ----------
function resample(p,d=.03){const o=[p[0]];for(let i=1;i<p.length;i++){const [a,b]=p[i-1],[x,y]=p[i],n=Math.max(1,Math.ceil(Math.hypot(x-a,y-b)/d));for(let k=1;k<=n;k++)o.push([a+(x-a)*k/n,b+(y-b)*k/n])}return o}
function grid(nu,nv,f,uvf,closeU=false){const pos=[],uv=[],idx=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=f(i/nu,j/nv);pos.push(p.x,p.y,p.z);uv.push(...uvf(i/nu,j/nv,p))}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;idx.push(a,b,c,b,d,c)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 if(closeU){const n=g.attributes.normal;for(let j=0;j<=nv;j++){const a=j*(nu+1),b=a+nu,v=V(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}}return g}
// hand-thrown body of revolution; u=.5 faces +z, v = length along the profile
function thrown(pr,wob,nT=200,planar=0){const P=resample(pr),L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const len=L[L.length-1];
 const at=(a,j)=>{const [r,y]=P[j],q=r*(1+wob(a,y));return V(Math.sin(a)*q,y,Math.cos(a)*q)};
 const vOf=(y,from=0)=>{for(let i=1;i<P.length;i++)if(L[i]>=from&&P[i][1]>=y){const d=P[i][1]-P[i-1][1],k=d>1e-6?Math.min(1,Math.max(0,(y-P[i-1][1])/d)):1;return (L[i-1]+(L[i]-L[i-1])*k)/len}return 1};
 const S=(a,v)=>{const s=v*len;let j=1;while(j<P.length-1&&L[j]<s)j++;const t=(s-L[j-1])/(L[j]-L[j-1]||1);return at(a,j-1).lerp(at(a,j),t)};
 const n=P.length-1,geo=grid(nT,n,(u,v)=>at((u-.5)*TAU,Math.round(v*n)),(u,v,p)=>planar?[p.x/planar/2+.5,.5-p.z/planar/2]:[u,L[Math.round(v*n)]/len],true);
 return {geo,vOf,S,len}}
// the brand: Nalar, with a small RUMAH under it
// brand option (all products): {main, sub, top, font, weight, k (small-line size), m (main size), y (main baseline)}; default Nalar over RUMAH
export const lockup=(g,w,h,c,{main='Nalar',sub='RUMAH',top='',font=MARK,weight=600,k=.17,m=.6,y=.6}={})=>{g.textBaseline='alphabetic';text(g,main,w/2+4,h*y,`${weight} ${h*m}px ${font}`,c,'8px','center');if(sub)text(g,sub,w/2+12,h*(y+.11+k),`${weight} ${h*k}px ${font}`,c,`${h*k*.32}px`,'center');if(top)text(g,top,w/2+8,h*(y-m*.74-.05),`${weight} ${h*k}px ${font}`,c,`${h*k*.2}px`,'center')};
// painted mark that follows a thrown surface
function mark(t,v0,v1,a0,a1,color,rough=.2,lift=.0045,brand){const c=(fg,bg)=>(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);lockup(g,w,h,fg,brand)};
 const g=grid(40,16,(u,v)=>{const a=a0+(a1-a0)*u,p=t.S(a,v0+(v1-v0)*v),q=t.S(a,v0+(v1-v0)*v+.004),d=q.sub(p),n=V(Math.cos(a),0,-Math.sin(a)).cross(d).normalize();return p.addScaledVector(n,lift)},(u,v)=>[u,v]);
 return mesh(g,mat({color,roughness:rough,alphaMap:canvas(1024,512,c('#fff','#000'),false),transparent:true,side:T.DoubleSide}))}
const hex2=a=>Math.round(a*255).toString(16).padStart(2,'0');
// k<0 darker, k>0 lighter
const shade=(c,k)=>'#'+new T.Color(c).convertLinearToSRGB().lerp(k<0?new T.Color(0,0,0):new T.Color(1,1,1),Math.abs(k)).convertSRGBToLinear().getHexString();
const speck=(g,w,h,n,cols,r0=.8,r1=3.2,a=.8)=>{for(let i=0;i<n;i++){g.globalAlpha=rr(.25,a);g.fillStyle=cols[Math.floor(R()*cols.length)];const r=r0+(r1-r0)*Math.pow(R(),4);g.beginPath();g.ellipse(R()*w,R()*h,r,r*rr(.7,1.2),R()*3,0,7);g.fill()}g.globalAlpha=1};
const cloud=(g,w,h,n,cols,r0,r1,a)=>{for(let i=0;i<n;i++){const x=R()*w,y=R()*h,r=rr(r0,r1),c=cols[Math.floor(R()*cols.length)];for(const X of [x,x-w,x+w]){const q=g.createRadialGradient(X,y,0,X,y,r);q.addColorStop(0,c+Math.round(a*255).toString(16).padStart(2,'0'));q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(X-r,y-r,2*r,2*r)}}};
const glazeN=()=>normalFrom(1024,1024,(c,w,h)=>{c.filter='blur(3px)';noise(c,w,h,[[1400,3,9,.35],[120,10,30,.1]]);c.filter='none'},.9);
const box=o=>new T.Box3().setFromObject(o,true);
export const settle=(o,y=0)=>{o.updateMatrixWorld(true);o.position.y+=y-box(o).min.y;o.updateMatrixWorld(true);return o};
export const put=(S,o,x,z,y=0,ry=0,s=1)=>{o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);S.add(o);return o};
export const block=(w,h,d,c)=>mesh(new RoundedBoxGeometry(w,h,d,8,.035),mat({color:c,roughness:.88,normalMap:stoneN()}),[0,h/2,0]);

// ---------- 1 mug ----------
// Mug: 1.46 tall, 1.5 across, handle reaches x=+1.2, mark faces +z. glazeTop/glazeBottom = the two glazes, ink = mark, clay = bare foot, coffee:false = empty, rustic:false = plain glaze without specks and brown rim.
export function mug({glazeTop='#efe5d2',glazeBottom='#2d4a66',ink='#efe5d2',clay='#b98d66',coffee=true,brand,rustic=true}={}){const G=new T.Group(),H=1.46,mark_=ink,cream=glazeTop,dark=shade(glazeBottom,-.35),light=shade(glazeBottom,.18);
 const wob=(a,y)=>.006*Math.sin(2*a+1)+.004*Math.sin(3*a+3*y)+.0035*Math.sin(y*24+.8*Math.sin(a))*T.MathUtils.smoothstep(y,.2,.4);
 const t=thrown([...prof([[0,.05],[.5,.05,.02],[.515,0,.012],[.575,0,.015],[.6,.055,.02],[.735,.2,.12],[.752,.8,.3],[.728,H-.02,.02],[.712,H+.012,.012],[.682,H+.008,.014],[.67,H-.05,.05],[.685,.8,.3],[.665,.22,.14],[0,.17]],12)],wob,240);
 const vy=y=>t.vOf(y,.6),W=2048,Hc=2048,Y=y=>(1-vy(y))*Hc;
 const line=x=>{const a=x/W*TAU;return .8+.028*Math.sin(a+1)+.014*Math.sin(3*a+.4)+.009*Math.sin(7*a+2)+.005*Math.sin(17*a)+.003*Math.sin(31*a+1)};
 const foot=x=>{const a=x/W*TAU;return .1+.008*Math.sin(2*a)+.005*Math.sin(9*a+1)};
 const area=(g,f,off=0)=>{g.beginPath();g.moveTo(0,Hc);for(let x=0;x<=W;x+=4)g.lineTo(x,Y(f(x)+off));g.lineTo(W,Hc);g.closePath()};
 const map=canvas(W,Hc,g=>{g.fillStyle=cream;g.fillRect(0,0,W,Hc);cloud(g,W,Hc,60,[shade(cream,.3),shade(cream,-.1)],80,260,.22);
  g.fillStyle='#b98a55';const yr=(1-vy(H-.004))*Hc;const q=g.createLinearGradient(0,yr-34,0,yr+22);q.addColorStop(0,'#a8773f00');q.addColorStop(.55,'#a8773fc0');q.addColorStop(1,'#a8773f00');if(rustic){g.fillStyle=q;g.fillRect(0,yr-34,W,56)}
  if(rustic)speck(g,W,Hc,2600,['#6b4526','#8a6038','#4a2f1c'],1,4.6);
  for(const [o,c] of [[.03,shade(glazeBottom,.45)+'38'],[.02,shade(glazeBottom,.35)+'70'],[.01,shade(glazeBottom,.2)+'b0']]){area(g,line,o);g.fillStyle=c;g.fill()}
  g.save();area(g,line);g.clip();g.fillStyle=glazeBottom;g.fillRect(0,0,W,Hc);cloud(g,W,Hc,90,[dark,light,shade(glazeBottom,.09)],50,200,.3);
  for(let i=0;i<260;i++){const x=R()*W,y=Y(line(x));g.fillStyle=shade(glazeBottom,.5)+hex2(rr(.03,.12));g.beginPath();g.ellipse(x,y+rr(0,90),rr(2,7),rr(20,90),0,0,7);g.fill()}
  speck(g,W,Hc,900,[shade(dark,-.5),shade(glazeBottom,.4)],.8,2.6,.6);g.restore();
  area(g,foot,.012);g.fillStyle=dark;g.fill();area(g,foot);g.fillStyle=clay;g.fill();g.save();g.clip();speck(g,W,Hc,2500,['#7a5233','#d5b08a','#5b3a22'],.8,3);g.restore()});
 const rough=canvas(1024,1024,g=>{g.scale(.5,.5);g.fillStyle='#585858';g.fillRect(0,0,W,Hc);cloud(g,W,Hc,60,['#707070','#404040'],60,200,.4);area(g,line);g.fillStyle='#303030';g.fill();area(g,foot);g.fillStyle='#e8e8e8';g.fill()},false);
 const m=mat({map,roughness:1,roughnessMap:rough,normalMap:glazeN()});G.add(mesh(t.geo,m));
 // pulled handle, thick where it joins the wall
 const c=new T.CatmullRomCurve3([V(.7,1.13,0),V(.83,1.165,0),V(1.03,1.14,0),V(1.155,.97,0),V(1.13,.74,0),V(.98,.53,0),V(.82,.415,0),V(.695,.36,0)],false,'centripetal'),N=90;
 const hg=grid(40,N,(u,v)=>{const p=c.getPointAt(v),tn=c.getTangentAt(v),n=V(-tn.y,tn.x,0),e=Math.min(v,1-v),f=Math.exp(-e/.045),wz=.115-.02*Math.sin(v*3)+.055*f,wn=.052+.075*f,a=u*TAU,ca=Math.cos(a),sa=Math.sin(a),sq=(k)=>Math.sign(k)*Math.pow(Math.abs(k),.85);
  return p.addScaledVector(n,sq(ca)*wn*(1-.12*gauss(sa,.3))).add(V(0,0,sq(sa)*wz))},(u,v,p)=>[.75-p.z/4.7,vy(p.y)],true);
 m.side=T.DoubleSide;G.add(mesh(hg,m));
 G.add(mark(t,vy(.3),vy(.67),-.47,.47,mark_,.25,.0045,brand));
 if(!coffee)return G;
 const co=canvas(1024,1024,(g,w)=>{g.fillStyle='#3a1c0c';g.fillRect(0,0,w,w);const q=g.createRadialGradient(w/2,w/2,w*.4,w/2,w/2,w*.5);q.addColorStop(0,'#5a2f1400');q.addColorStop(.75,'#6d3b1890');q.addColorStop(1,'#a4682f');g.fillStyle=q;g.fillRect(0,0,w,w);for(let i=0;i<150;i++){const a=R()*7,d=w*(.485-.05*R()*R());g.strokeStyle='#c08a52a0';g.lineWidth=1.5;g.beginPath();g.arc(w/2+Math.cos(a)*d,w/2+Math.sin(a)*d,rr(2,8),0,7);g.stroke()}});
 G.add(mesh(new T.CircleGeometry(.692,100),mat({map:co,roughness:.08,specularIntensity:.3}),[0,1.29,0],[-Math.PI/2,0,0]));return G}
const beanM=()=>mat({color:'#4a2814',roughness:.38});
function bean(m){const g=new T.SphereGeometry(1,40,28),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i)*.125,y=p.getY(i)*.062,z=p.getZ(i)*.088;if(y>0)y=y*.55-.03*gauss(z-.012*Math.sin(x*28),.011);p.setXYZ(i,x,y,z)}g.computeVertexNormals();return mesh(g,m)}
// Prop: roasted coffee beans, list of [x,z,rotY,flip,y].
export function beans(S,list){const m=beanM();for(const [x,z,ry,flip,y=0] of list){const b=bean(m);b.position.set(x,y,z);b.rotation.set(flip?Math.PI-.1:.25,ry,.05);S.add(b);settle(b,y)}}

// ---------- 2 plates ----------
const PR=1.17;
const platePr=()=>prof([[0,.055],[.6,.055,.02],[.615,0,.012],[.675,0,.014],[.7,.055,.02],[.79,.065,.06],[.94,.168,.07],[1.15,.214,.01],[PR,.232,.014],[1.15,.254,.012],[.93,.222,.09],[.76,.113,.1],[0,.1]],14);
// Plate: 2.34 across, .26 high, lying flat; mark on the rim at the back (-z), so it is on top when the plate stands up. glaze, rim (edge colour), ink; i = small shape variation.
export function plate({i=0,stamp=true,glaze='#93a68c',rim='#80532f',ink='#3a2a1c',clay='#b98d66',words='Nalar Rumah',font=MARK}={}){const wob=(a,y)=>.0045*Math.sin(2*a+i)+.003*Math.sin(3*a+2*i)+.0015*Math.sin(7*a+i),t=thrown(platePr(),wob,160,1.22);
 const W=2048,m=W/2,px=W/2.44;
 const map=canvas(W,W,g=>{g.fillStyle=glaze;g.fillRect(0,0,W,W);cloud(g,W,W,90,[shade(glaze,.4),shade(glaze,-.3),shade(glaze,.2),shade(glaze,-.16)],60,300,.36);
  const ring=(r,wd,c)=>{const q=g.createRadialGradient(m,m,Math.max(0,(r-wd)*px),m,m,(r+wd)*px);q.addColorStop(0,c+'00');q.addColorStop(.5,c);q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(0,0,W,W)};
  ring(.82,.1,shade(glaze,-.38));ring(.9,.035,shade(glaze,.42));
  g.lineWidth=3;for(let k=0;k<30;k++){g.strokeStyle=shade(glaze,k%2?.8:-.5)+hex2(rr(.03,.1));g.beginPath();for(let a=0;a<=TAU+.01;a+=.05){const r=(k*.026+a/TAU*.026+.004*Math.sin(3*a+k))*px;g.lineTo(m+Math.cos(a)*r,m+Math.sin(a)*r)}g.stroke()}
  for(let k=0;k<700;k++){const a=R()*TAU,r0=PR-rr(.0,.02),l=rr(.02,.11);g.strokeStyle=rim+hex2(rr(.04,.2));g.lineWidth=rr(3,12);g.beginPath();g.moveTo(m+Math.cos(a)*r0*px,m+Math.sin(a)*r0*px);g.lineTo(m+Math.cos(a)*(r0-l)*px,m+Math.sin(a)*(r0-l)*px);g.stroke()}
  g.strokeStyle=rim;g.lineWidth=17;g.beginPath();g.arc(m,m,(PR+.004)*px,0,7);g.stroke();
  speck(g,W,W,2600,['#4a3320','#6d4a2a','#33291d'],1,5.5);
  if(stamp){const s=words;g.font=`600 128px ${font}`;g.textAlign='center';g.textBaseline='middle';const r=1.015*px,ws=[...s].map(c=>g.measureText(c).width+9),tot=ws.reduce((a,b)=>a+b);let x=-tot/2;for(let k=0;k<s.length;k++){const a=(x+ws[k]/2)/r;g.save();g.translate(m+Math.sin(a)*r,m-Math.cos(a)*r);g.rotate(a);g.fillStyle=shade(glaze,.5);g.fillText(s[k],0,5);g.fillStyle=ink;g.fillText(s[k],0,0);g.restore();x+=ws[k]}}});
 const ro=canvas(1024,1024,(g,w)=>{g.fillStyle='#484848';g.fillRect(0,0,w,w);cloud(g,w,w,70,['#808080','#303030'],40,150,.4)},false);
 const M=mat({map,roughness:1,roughnessMap:ro,normalMap:glazeN(),side:T.DoubleSide});const G=new T.Group();G.add(mesh(t.geo,M));
 G.add(mesh(new T.TorusGeometry(.645,.02,12,120),mat({color:clay,roughness:.9}),[0,.0185,0],[Math.PI/2,0,0]));return G}
export const GAP=.103;
// Stack of n plates (2.34 across, GAP per plate + .16 high). Same colour options as plate().
export function stack(n=3,o={}){const G=new T.Group();for(let i=0;i<n;i++){const p=plate({stamp:false,...o,i:i+1});p.position.set(i?rr(-.02,.02):0,i*GAP,i?rr(-.02,.02):0);p.rotation.y=rr(0,6);G.add(p)}return G}
// Plate standing up, leaning back on the front edge of a block of height h; hw=[block x, half width]. Returns z of the block's front face.
export function lean(S,p,x,z,h,hw,tilt,y0=0,yaw=0,s=1){const g=new T.Group();p.rotation.x=Math.PI/2-tilt;g.add(p);g.position.set(x,y0,z);g.rotation.y=yaw;g.scale.setScalar(s);S.add(g);settle(g,y0);let zmin=9;const v=V();g.traverse(o=>{if(!o.isMesh)return;const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);if(v.y<=y0+h+.01&&Math.abs(v.x-hw[0])<hw[1])zmin=Math.min(zmin,v.z)}});return zmin}

// ---------- 3 rice bowl ----------
// Rice bowl: 2.03 across, .92 tall (1.25 with rice), mark faces +z. glaze outside, inside = rim band and inside, ink, clay, rice:false = empty, lite:true = fewer triangles, for group pictures.
export function bowl({glaze='#d09237',inside='#f1e7d4',ink='#fff3dc',clay='#b58a64',rice=true,lite=false,brand}={}){const G=new T.Group(),H=.92;
 const wob=(a,y)=>.005*Math.sin(2*a+2)+.004*Math.sin(3*a+4*y)+.004*Math.sin(y*26+Math.sin(a))*T.MathUtils.smoothstep(y,.18,.32);
 const t=thrown(prof([[0,.07],[.38,.07,.02],[.395,0,.012],[.455,0,.014],[.475,.12,.03],[.8,.25,.17],[.965,.6,.2],[1.015,H-.02,.02],[1.0,H+.008,.012],[.97,H,.014],[.905,.6,.18],[.74,.3,.15],[0,.17]],14),wob,240);
 const vy=y=>t.vOf(y,.5),W=2048,Y=y=>(1-vy(y))*W,foot=x=>{const a=x/W*TAU;return .13+.008*Math.sin(2*a+1)+.006*Math.sin(7*a)+.003*Math.sin(19*a)};
 const area=(g,o=0)=>{g.beginPath();g.moveTo(0,W);for(let x=0;x<=W;x+=4)g.lineTo(x,Y(foot(x)+o));g.lineTo(W,W);g.closePath()};
 const map=canvas(W,W,g=>{g.fillStyle=glaze;g.fillRect(0,0,W,W);cloud(g,W,W,80,[shade(glaze,.2),shade(glaze,-.15),shade(glaze,.1)],70,260,.35);
  for(let i=0;i<500;i++){g.fillStyle=shade(glaze,R()<.5?-.35:.4)+hex2(rr(.02,.09));g.beginPath();g.ellipse(R()*W,Y(rr(.2,.9)),rr(3,10),rr(20,110),0,0,7);g.fill()}
  const yr=Y(H-.03);g.fillStyle=inside;g.fillRect(0,0,W,yr-44);const q=g.createLinearGradient(0,yr-60,0,yr+40);q.addColorStop(0,shade(glaze,-.36)+'00');q.addColorStop(.5,shade(glaze,-.36)+'d0');q.addColorStop(1,shade(glaze,-.36)+'00');g.fillStyle=q;g.fillRect(0,yr-60,W,100);
  speck(g,W,W,3200,['#5f3818','#7a4a1e','#3f2612'],1,4.8);
  area(g,.018);g.fillStyle=shade(glaze,-.36)+'b0';g.fill();area(g);g.fillStyle=clay;g.fill();g.save();g.clip();speck(g,W,W,2500,['#7a5233','#d5b08a','#5b3a22']);g.restore()});
 const ro=canvas(1024,1024,g=>{g.scale(.5,.5);g.fillStyle='#3c3c3c';g.fillRect(0,0,W,W);cloud(g,W,W,60,['#606060','#282828'],60,200,.4);area(g);g.fillStyle='#e8e8e8';g.fill()},false);
 G.add(mesh(t.geo,mat({map,roughness:1,roughnessMap:ro,normalMap:glazeN()})));
 G.add(mark(t,vy(.42),vy(.78),-.4,.4,ink,.22,.0045,brand));
 if(rice)G.add(riceDome(.93,H-.09,.4,2900,lite?[7,6]:[9,8]));return G}
// Mound of cooked rice, radius rad, edge at height y0, h high in the middle.
export function riceDome(rad,y0,h,count=2900,seg=[9,8]){const lump=(x,z)=>.03*Math.sin(5*x+1)*Math.sin(6*z)+.022*Math.sin(11*x+z*4)*Math.cos(9*z+1),f=(x,z)=>{const r=Math.hypot(x,z)/rad;return y0+h*Math.pow(Math.max(0,1-r*r),.75)+lump(x,z)*(1-r*r)};
 const G=new T.Group(),m=mat({color:'#e9e0cb',roughness:.33});
 const under=grid(70,24,(u,v)=>{const a=u*TAU,r=(1-v)*rad*.985,x=Math.sin(a)*r,z=Math.cos(a)*r;return V(x,f(x,z)-.045,z)},(u,v)=>[u,v],true);G.add(mesh(under,mat({color:'#e9e0cc',roughness:.7,side:T.DoubleSide})));
 G.add(mesh(grains(count,()=>{const a=R()*TAU,r=Math.sqrt(R())*rad*.965,x=Math.sin(a)*r,z=Math.cos(a)*r,e=.02,n=V(-(f(x+e,z)-f(x-e,z))/2/e,1,-(f(x,z+e)-f(x,z-e))/2/e).normalize();return {p:V(x,f(x,z)+rr(-.045,.03),z),n,tilt:.6}},seg),m));return G}
function grains(count,at,seg){const s=new T.SphereGeometry(1,...seg),sp=s.attributes.position,si=s.index.array,pos=[],nor=[],uv=[],idx=[],M=new T.Matrix4(),v=V(),q=V();
 for(let k=0;k<count;k++){const {p,n,tilt}=at(),d=V(rr(-1,1),rr(-1,1),rr(-1,1));d.addScaledVector(n,-d.dot(n)).normalize().addScaledVector(n,rr(-tilt,tilt)).normalize();const b=V().crossVectors(n,d).normalize(),c=V().crossVectors(d,b);M.makeBasis(d,c,b);
  const L=rr(.066,.1),w=rr(.0235,.029),bd=rr(-.017,.017),o=pos.length/3;for(let i=0;i<sp.count;i++){const y=sp.getY(i);v.set(y*L,sp.getX(i)*w,sp.getZ(i)*w*.88);v.y+=bd*(1-2*y*y);v.applyMatrix4(M).add(p);q.set(y/L,sp.getX(i)/w,sp.getZ(i)/w).normalize().applyMatrix4(M);pos.push(v.x,v.y,v.z);nor.push(q.x,q.y,q.z);uv.push(0,0)}for(const i of si)idx.push(i+o)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);return g}
const wood=(a,b,c)=>canvas(512,1024,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);for(let i=0;i<420;i++){g.fillStyle=R()<.6?b:c;g.globalAlpha=rr(.05,.4);const x=R()*w;g.fillRect(x,R()*h-200,rr(3,24),rr(100,700))}g.globalAlpha=1});
function sticks(L=2.7){const G=new T.Group(),m=mat({map:wood('#6a452c','#2c180d','#b08a60'),roughness:.5});
 for(const [z,ry] of [[-.075,.012],[.075,-.03]]){const g=new T.CylinderGeometry(.024,.05,L,28,40);const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),k=T.MathUtils.smoothstep(-y,-.2,L/2),x=p.getX(i),zz=p.getZ(i),a=Math.atan2(zz,x),q=1+k*.13*Math.cos(4*a+Math.PI);p.setX(i,x*q);p.setZ(i,zz*q)}g.computeVertexNormals();const s=mesh(g,m,[0,0,z],[0,ry,Math.PI/2]);G.add(s)}return G}
// Prop: pair of chopsticks on a small ceramic rest, L long along x, thick ends at +x.
export function sticksOnRest(S,x,z,ry,L=2.7,y0=0,s=1){const G=new T.Group(),k=sticks(L);// tips are at -x
 const h=.13;k.position.set(0,0,0);k.rotation.z=-Math.atan((h+.028)/(L*.86))*1;G.add(k);const rest=mesh(new RoundedBoxGeometry(.17,h,.42,8,.05),mat({color:'#efe5d2',roughness:.25,normalMap:glazeN()}),[-L*.36,h/2,0]);
 k.updateMatrixWorld(true);k.position.y=-box(k).min.y;// raise rest top to the sticks
 const yb=k.position.y+Math.tan(-k.rotation.z)*L*.36-.031;rest.scale.y=yb/h;rest.position.y=yb/2;G.add(rest);put(S,G,x,z,y0,ry,s);return G}

// ---------- 4 towel ----------
const TW=1.75;
function towelMats(W,L,{base='#f0e7d6',stripeA:a='#2f4d6b',stripeB:b='#c0673f'}={}){
 const S=[];// stripes, measured from the front hem, in units
 for(let o=0;o<L-.4;o+=.85)S.push([o+.27,.03,a],[o+.33,.1,a],[o+.46,.03,a],[o+.78,.022,b],[o+.82,.022,b]);
 const map=canvas(2048,2048,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(const [y,sw,c] of S){g.fillStyle=c;g.globalAlpha=.93;g.fillRect(0,h-(y+sw)/L*h,w,sw/L*h)}g.globalAlpha=1;
  for(let i=0;i<5200;i++){const l=rr(60,500);g.fillStyle=R()<.5?`rgba(90,65,40,${rr(.02,.1)})`:`rgba(255,250,238,${rr(.03,.14)})`;if(R()<.5)g.fillRect(R()*w-l/2,R()*h,l,rr(1,2.5));else g.fillRect(R()*w,R()*h-l/2,rr(1,2.5),l)}
  // hem stitches
  g.fillStyle='#b9a888';for(let x=0;x<w;x+=17){g.fillRect(x,h-.075/L*h,11,3);g.fillRect(x,.075/L*h,11,3)}for(let y=0;y<h;y+=12){g.fillRect(.035/W*w,y,3,8);g.fillRect(w-.035/W*w,y,3,8)}});
 const n=weave(1024,64,1.5);n.repeat.set(W*1.6,L*1.6);return mat({map,roughness:.95,normalMap:n,sheen:.35,sheenRoughness:.6,sheenColor:new T.Color('#fff4e2'),side:T.DoubleSide})}
// path(s)->{z,y,nz,ny}: s runs from the front hem up and over. amp(s): how strong the folds are there.
function drape({W=TW,L,path,amp,seed=0,nx=230,ny=230,thick=.02,tag=[.12,.42,.52,.7],gather=.09,shape=null,colors={}}){
 const fold=(x,s)=>{const w=.3*Math.sin(1.7*x+seed)+.10*Math.sin(1.1*s+seed),X=x+w*.3+.05*s*Math.sin(seed+2);const a=.5+.5*Math.sin(11.5*X+seed*1.3+.25*s),b=.5+.5*Math.sin(19*X+1.2+seed+.7*Math.sin(s*1.4)),c=.5+.5*Math.sin(4.1*X+seed*2.1);return (.35+.5*c)*Math.pow(a,1.35)+.2*b*(1-c)+.2*c+.035*Math.sin(3.1*s+4*x+seed)+.02*Math.sin(7*s-5*x)};
 const P=(u,v,off=0)=>{const s=v*L,x=(u-.5)*W,p=path(s),A=amp(s),f=fold(x,s)*A,ed=Math.max(gauss(Math.min(u,1-u)*W,.03),gauss(Math.min(s,L-s),.06))*.007+off;const q=shape?shape(s):[1-gather*A/.2,0];return V(x*q[0]+q[1]+.03*A/.2*Math.sin(2.2*s+seed),p.y+p.ny*(f+ed),p.z+p.nz*(f+ed))};
 const G=new T.Group(),m=towelMats(W,L,colors),fr=grid(nx,ny,(u,v)=>P(u,v),(u,v)=>[u,v]),n=fr.attributes.normal,p=fr.attributes.position;G.add(mesh(fr,m));
 const back=fr.clone(),bp=back.attributes.position;for(let i=0;i<p.count;i++)bp.setXYZ(i,p.getX(i)-n.getX(i)*thick,p.getY(i)-n.getY(i)*thick,p.getZ(i)-n.getZ(i)*thick);back.computeVertexNormals();G.add(mesh(back,m));
 const rim=[];for(let i=0;i<=nx;i++)rim.push(i);for(let j=1;j<=ny;j++)rim.push(j*(nx+1)+nx);for(let i=nx-1;i>=0;i--)rim.push(ny*(nx+1)+i);for(let j=ny-1;j>=0;j--)rim.push(j*(nx+1));
 const A=V(),B=V(),N=V();G.add(mesh(grid(rim.length-1,6,(u,v)=>{const k=rim[Math.round(u*(rim.length-1))];A.fromBufferAttribute(p,k);B.fromBufferAttribute(bp,k);const c=A.clone().lerp(B,v),i=k%(nx+1),j=Math.floor(k/(nx+1)),o=Math.sin(v*Math.PI)*.009;if(i==0)c.x-=o;if(i==nx)c.x+=o;if(j==0)c.y-=o;return c},()=>[.5,.02]),mat({color:shade(colors.base||'#f0e7d6',-.03),roughness:.95,side:T.DoubleSide})));
 if(tag){const [u0,u1,s0,s1]=tag,tc=colors.tagColor||colors.tag||'#2b4660',lm=canvas(1024,512,(g,w,h)=>{g.fillStyle=tc;g.fillRect(0,0,w,h);for(let y=0;y<h;y+=6){g.fillStyle=`rgba(255,255,255,${rr(.02,.07)})`;g.fillRect(0,y,w,2)}for(let x=0;x<w;x+=6){g.fillStyle=`rgba(0,0,0,${rr(.02,.08)})`;g.fillRect(x,0,2,h)}
   g.textBaseline='middle';lockup(g,w,h,colors.ink||'#f6eedd',colors.brand);g.globalCompositeOperation='multiply';for(let y=0;y<h;y+=6){g.fillStyle='rgba(0,0,0,.13)';g.fillRect(0,y+3,w,2)}g.globalCompositeOperation='source-over';
   g.fillStyle='#f0e7d6';for(let y=16;y<h-16;y+=34){g.fillRect(26,y,7,22);g.fillRect(w-33,y,7,22)}});
  const tn=weave(1024,100,.8),bulge=(u,v)=>.012+.012*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
  const f=(o)=>(u,v)=>P(u0+(u1-u0)*u,(s0+(s1-s0)*v)/L,(o?bulge(u,v):.001));const tm=mat({map:lm,roughness:.6,normalMap:tn,side:T.DoubleSide,sheen:.3});G.add(mesh(grid(50,24,f(1),(u,v)=>[u,v]),tm));
  const e=[];for(let i=0;i<=40;i++)e.push([i/40,0]);for(let i=1;i<=20;i++)e.push([1,i/20]);for(let i=39;i>=0;i--)e.push([i/40,1]);for(let i=19;i>=0;i--)e.push([0,i/20]);
  G.add(mesh(grid(e.length-1,1,(u,v)=>{const [a,b]=e[Math.round(u*(e.length-1))];return f(v>.5)(a,b)},()=>[.02,.02]),mat({color:tc,roughness:.7,side:T.DoubleSide})))}
 return G}
// over a rod of radius r at (y,z)=(0,0)
function rodPath(r,front){const arc=Math.PI*r;return s=>{if(s<front)return {z:r,y:s-front,nz:1,ny:0};if(s<front+arc){const a=(s-front)/r;return {z:Math.cos(a)*r,y:Math.sin(a)*r,nz:Math.cos(a),ny:Math.sin(a)}}return {z:-r,y:-(s-front-arc),nz:-1,ny:0}}}
// over the front edge of a block: hangs from (y=0,z=0) with a rounded edge r, then runs back flat
function edgePath(r,drop){const arc=Math.PI/2*r,t=.021;return s=>{const f=drop-r;if(s<f)return {z:t,y:s-f-r,nz:1,ny:0};if(s<f+arc){const a=(s-f)/r;return {z:-r+Math.cos(a)*(r+t),y:-r+Math.sin(a)*(r+t),nz:Math.cos(a),ny:Math.sin(a)}}return {z:-r-(s-f-arc),y:t,nz:0,ny:1}}}
// Towel options everywhere: base, stripeA (wide stripes), stripeB (thin lines), tag (label), ink (label words).
// Towel hanging over a wooden rail: 1.75 wide, 2.1 tall, hem at y=0, front at +z. The rail is 2.3 wide; it is held by pegs from a wall at z=wallZ (rail:false = towel only).
export function towelHanging({wallZ=-.32,rail:hasRail=true,railWood=['#c48f5c','#94602f','#e0b27e'],...colors}={}){const G=new T.Group(),front=2.02,r=.085,L=front+Math.PI*r+1.7;
 const t=drape({L,path:rodPath(r,front),amp:s=>s<front?.045+.24*Math.pow(1-s/front,.8):s<front+Math.PI*r?.05-.03*(s-front)/(Math.PI*r):.02,seed:.6,colors,shape:s=>{const k=sm(s,front,front+Math.PI*r);return [(1-.09*Math.pow(Math.max(0,1-s/front),.8))*(1-.035*k),-.035*k*sm(s,front,L)]}});t.position.y=front;G.add(t);if(hasRail)rail(G,front,2.3,wallZ,railWood);return G}
// Towel lying over the front edge of a block. Origin = top front edge of the block; hangs down by drop, runs back by back. shape: W (width), tag:[u0,u1,s0,s1] (label place), seed. Label colour here: tagColor.
export function towelOnBlock(drop=1,back=1,{W=1.35,tag=[.1,.48,.5,.7],seed=2.1,...colors}={}){if(typeof tag=='string'){colors.tagColor=tag;tag=[.1,.48,.5,.7]}const r=.06,L=drop-r+Math.PI/2*r+back;return drape({nx:130,ny:170,W,tag,seed,L,path:edgePath(r,drop),amp:s=>.2*sm(drop-s,.0,drop*1.1),colors})}
// Folded towel lying flat: W wide (1.5), D deep (1.05), about .32 high, label on top near the front.
export function towelFolded({W=1.5,D=1.05,layers=4,...colors}={}){const p=.075,arc=Math.PI*p/2,U=D+arc,L=layers*D+(layers-1)*arc,s0=(layers-1)*U;
 const path=s=>{const k=Math.min(layers-1,Math.floor(s/U)),q=s-k*U,d=k%2?-1:1,y=.03+k*p;if(q<=D)return {z:d*(q-D/2),y,nz:0,ny:-d};const a=(q-D)/(p/2);return {z:d*(D/2+Math.sin(a)*p/2),y:y+p/2-Math.cos(a)*p/2,nz:d*(d*Math.sin(a)),ny:-d*Math.cos(a)}};
 const G=drape({W,L,path,amp:()=>.012,seed:1.3,ny:360,gather:0,tag:[.08,.42,s0+.34,s0+.66],thick:.03,colors});
 G.traverse(o=>{if(!o.isMesh)return;const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i),y=a.getY(i),e=Math.max(gauss(W/2-Math.abs(x),.12),gauss(D/2+p/2-Math.abs(z),.1));a.setY(i,y*(1+.05*Math.sin(3.1*x+1)*Math.cos(2.6*z)-.12*e));a.setX(i,x+.012*Math.sin(y*38+z*2))}o.geometry.computeVertexNormals()});return settle(G)}
function rail(S,y,w,wallZ,cols){const m=mat({map:wood(...cols),roughness:.55});S.add(mesh(new T.CylinderGeometry(.06,.06,w,48),m,[0,y,0],[0,0,Math.PI/2]));
 for(const x of [-w/2,w/2]){S.add(mesh(new T.SphereGeometry(.105,48,32),m,[x,y,0]));S.add(mesh(new T.CylinderGeometry(.045,.045,-wallZ,32),m,[x,y,wallZ/2],[Math.PI/2,0,0]));S.add(mesh(lathe(prof([[0,0],[.15,0],[.15,.05,.02],[0,.05]])),m,[x,y,wallZ],[Math.PI/2,0,0]))}}


// shared building tools, used by home-extra.js
export { MARK, V, grid, thrown, mark, shade, hex2, speck, cloud, glazeN, wood, gauss, sm, box };
