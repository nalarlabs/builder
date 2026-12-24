// Flat-laid blank garments for the study "blanks", as height maps. Plain JavaScript, no imports: used by ../../sites/plain-cotton/garments.mjs
// (draws the cut-outs in any colour) and by ../sets/ref-plain-cotton.js (hangs the same garments in a room).
// garment(kind, n) -> {n, m, h, id, a, asp}: width, height, height map (picture widths), part per pixel, cover 0..1, height/width.
// Parts: 1 cloth, 2 rib, 3 inside, 4 label, 5 cord, 6 metal, 7 thread line
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const h2=(i,j)=>{let n=Math.imul(i,374761393)+Math.imul(j,668265263)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/2147483648-1};
export const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return(h2(i,j)*(1-u)+h2(i+1,j)*u)*(1-v)+(h2(i,j+1)*(1-u)+h2(i+1,j+1)*u)*v};
export const fbm=(x,y)=>vn(x,y)*.6+vn(x*2.1+7,y*2.1+3)*.28+vn(x*4.3+1,y*4.3+9)*.12;
// points: [x,y] corner, [x,y,1] smooth
function line(P,closed){const n=P.length,o=[],at=i=>closed?P[(i+n)%n]:P[clamp(i,0,n-1)];for(let i=0;i<(closed?n:n-1);i++){const p1=at(i),p2=at(i+1),p0=p1[2]?at(i-1):p1,p3=p2[2]?at(i+2):p2;const k=14;for(let t=0;t<k;t++){const u=t/k,c=j=>.5*(2*p1[j]+(p2[j]-p0[j])*u+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*u*u+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*u*u*u);o.push([c(0),c(1)])}}if(!closed)o.push(P[n-1]);return o}
// right half (offsets from the middle) -> whole outline
export const both=(H)=>{const r=H.map(p=>[.5+p[0],p[1],p[2]]),l=H.slice().reverse().filter(p=>Math.abs(p[0])>1e-6).map(p=>[.5-p[0],p[1],p[2]]);return[...r,...l]};
export const flip=P=>P.map(p=>[1-p[0],p[1],p[2]]);
export function garment(kind,n=900,seed=1){const G=KINDS[kind](),asp=G.asp||1,m=Math.round(n*asp),h=new Float32Array(n*m),id=new Uint8Array(n*m),a=new Float32Array(n*m);
 let sd=seed*7919+kind.length*131+kind.charCodeAt(0);const R=()=>{sd=(sd*16807)%2147483647;return(sd-1)/2147483646},rr=(p,q)=>p+(q-p)*R();
 const each=(x0,y0,x1,y1,f)=>{for(let j=Math.max(0,Math.floor(y0*n));j<Math.min(m,y1*n+1);j++)for(let i=Math.max(0,Math.floor(x0*n));i<Math.min(n,x1*n+1);i++)f(j*n+i,(i+.5)/n,(j+.5)/n)};
 const box=(L,p)=>{let x0=9,y0=9,x1=-9,y1=-9;for(const[x,y]of L){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}return[x0-p,y0-p,x1+p,y1+p]};
 // nearest place on a line: [distance, signed side, how far along 0..1]
 const near=(L,x,y)=>{let b=1e9,s=0,t=0;for(let i=0;i<L.length-1;i++){const ax=L[i][0],ay=L[i][1],dx=L[i+1][0]-ax,dy=L[i+1][1]-ay,q=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1e-9)),ex=x-ax-dx*q,ey=y-ay-dy*q,d=ex*ex+ey*ey;if(d<b){b=d;s=dx*ey-dy*ex;t=(i+q)/(L.length-1)}}return[Math.sqrt(b),s,t]};
 const inside=(L,x,y)=>{let c=false;for(let i=0,j=L.length-1;i<L.length;j=i++)if((L[i][1]>y)!==(L[j][1]>y)&&x<(L[j][0]-L[i][0])*(y-L[i][1])/(L[j][1]-L[i][1])+L[i][0])c=!c;return c};
 const wob=G.wob??.0011,LN=G.line??.2,so=G.soft??.42; // LN: how deep seams, stitches and ribs are; so: how deep folds are (pressed cloth, so both are low)
 const ox=seed*3.7,wv=(X,Y)=>vn(X*4+ox,Y*4)*.0032;
 for(const s of G.parts){
  if(s.shape){const L=line(s.shape,true),C=[...L,L[0]],[x0,y0,x1,y1]=box(L,.01),t=s.t??.02,r=s.r??.02,rib=s.rib;
   // thickness of this piece, smoothed so the corners show no mitre lines
   const bx=Math.max(0,Math.floor(x0*n)),by=Math.max(0,Math.floor(y0*n)),bw=Math.min(n,Math.floor(x1*n)+2)-bx,bh=Math.min(m,Math.floor(y1*n)+2)-by,Z=new Float32Array(bw*bh),Cv=new Float32Array(bw*bh),Qd=new Float32Array(bw*bh).fill(-1);
   each(x0,y0,x1,y1,(k,X,Y)=>{const x=X+vn(X*17+ox,Y*17)*wob+wv(X,Y),y=Y+vn(X*17+40+ox,Y*17+9)*wob+wv(X+9,Y),[d]=near(C,x,y),q=inside(L,x,y)?d:-d,e=((k/n|0)-by)*bw+k%n-bx;Qd[e]=q;if(q<-1.2/n)return;Cv[e]=ss(-.8/n,.8/n,q);Z[e]=t*(1-Math.exp(-Math.max(0,q)/r*2.2))*Cv[e]});
   if(r>=.012){const rad=Math.max(1,Math.round(r*.22*n)),bl=(A,st,ln,a2,b2)=>{const O=new Float32Array(A.length);for(let u=0;u<b2;u++){const o=u*a2;let su=0;for(let v=-rad;v<=rad;v++)su+=v>=0&&v<ln?A[o+v*st]:0;for(let v=0;v<ln;v++){O[o+v*st]=su/(2*rad+1);const p=v+rad+1,w=v-rad;su+=(p<ln?A[o+p*st]:0)-(w>=0?A[o+w*st]:0)}}return O};
    let zz=Z,cc=Cv;for(let q=0;q<2;q++){zz=bl(bl(zz,1,bw,bw,bh),bw,bh,1,bw);cc=bl(bl(cc,1,bw,bw,bh),bw,bh,1,bw)}for(let q=0;q<Z.length;q++){const f=ss(0,r*.8,Qd[q]);if(Cv[q]>0)Z[q]=Z[q]*(1-f)+f*Math.min(t,zz[q]/Math.max(1e-4,cc[q]))}}
   each(x0,y0,x1,y1,(k,X,Y)=>{const e=((k/n|0)-by)*bw+k%n-bx,q=Qd[e],c=Cv[e],x=X,y=Y;if(q<-1.2/n||!c)return;
    let z=(s.on?h[k]:s.flat??0)+Z[e];
    if(rib){const w=rib.dir?(x*rib.dir[0]+y*rib.dir[1]):rib.round?Math.atan2(y-rib.round[1],x-rib.round[0])*rib.round[2]:x;z+=LN*(rib.a??.0011)*Math.cos(w/(rib.p||.0062)*6.283)*ss(0,.004,q)}
    if(s.st)for(const e of[].concat(s.st))z-=LN*.0017*Math.exp(-(((q-e)/.0013)**2))*(.75+.25*Math.sin((x+y)*n*.9));
    if(s.max)h[k]=Math.max(h[k],z*c);else if(c>.5||!s.on)h[k]=h[k]*(1-c)+z*c;if(c>.5&&s.id&&(!s.max||!id[k]||id[k]===1))id[k]=s.id;if(!s.on)a[k]=Math.max(a[k],c)});continue}
  if(s.seam){const L=line(s.seam),[x0,y0,x1,y1]=box(L,.03),w=s.w||.0024,A=(s.a??.004)*LN;each(x0,y0,x1,y1,(k,x,y)=>{if(!a[k])return;const[d,,t]=near(L,x,y);if(d>.03)return;const p=.7+.3*vn(t*60,3);h[k]-=A*Math.exp(-((d/w)**2))*p;h[k]+=A*.45*Math.exp(-(((d-w*2.6)/(w*1.7))**2))*(1+.25*vn(t*46,7));if(s.st&&Math.abs(d-s.st)<.0016)h[k]-=.0010*LN});continue}
  if(s.fold){const list=Array.isArray(s.fold[0][0])?s.fold:[s.fold];for(const F of list){const jx=rr(-.018,.018),jy=rr(-.03,.03),L=line(F.map(p=>[p[0]+jx+rr(-.008,.008),p[1]+jy+rr(-.01,.01),1])),w=(s.w||.014)*rr(1.1,1.9),A=(s.a??.007)*so*rr(.15,1.15),[x0,y0,x1,y1]=box(L,w*3.2);each(x0,y0,x1,y1,(k,x,y)=>{if(!a[k]||(s.only&&id[k]!==s.only)||(!s.only&&(id[k]===2||id[k]===3||id[k]===4)))return;const[d,q,t]=near(L,x,y);if(d>w*3.2)return;const tp=Math.pow(Math.sin(Math.PI*clamp(t)),.8),ww=w*(q>0?1:.7);h[k]+=A*tp*(Math.exp(-((d/ww)**2))-.35*Math.exp(-(((d-ww*1.5)/(ww*.9))**2)))})}continue}
  // many small creases in a zone: at [x,y,rx,ry], turned to angle g
  if(s.creases){for(let c=0;c<s.creases;c++){const an=R()*6.283,q=Math.sqrt(R()),x=s.at[0]+Math.cos(an)*q*s.at[2],y=s.at[1]+Math.sin(an)*q*s.at[3],g=s.g+rr(-1,1)*(s.spread??.35),l=rr(.5,1)*(s.len||.1),b=rr(-.25,.25)*l,cx=Math.cos(g),cy=Math.sin(g),F=line([[x-cx*l/2,y-cy*l/2,1],[x-cy*b,y+cx*b,1],[x+cx*l/2,y+cy*l/2,1]]),w=rr(1.1,2.3)*(s.w||.008),A=rr(.3,1)*(s.a||.004)*so,[x0,y0,x1,y1]=box(F,w*3);each(x0,y0,x1,y1,(k,X,Y)=>{if(!a[k]||id[k]===2||id[k]===3||id[k]===4)return;const[d,sg,t]=near(F,X,Y);if(d>w*3)return;h[k]+=A*Math.sin(Math.PI*t)*(Math.exp(-((d/(w*(sg>0?1:.75)))**2))-.3*Math.exp(-(((d-w*1.4)/w)**2)))})}continue}
 }
 // soft unevenness of cloth that lies flat
 const U=G.uneven??1;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const k=j*n+i;if(!a[k]||id[k]>=4)continue;const x=i/n,y=j/n,wx=vn(x*4+3,y*4)*.12,wy=vn(x*4,y*4+8)*.12,v=1-Math.abs(vn((x+wx)*9,(y+wy)*5+seed)),q=(id[k]===2?.25:1)*U;h[k]+=q*(.0145*fbm(x*5.2+seed*5+y*.8,y*1.9)+.00022*vn(x*60,y*60))}
 return{n,m,asp,h,id,a}}

/* ---- the garments: right half as offsets from the middle. Pressed and laid flat: boxy bodies, wide sleeves lying against the side ---- */
const mir=F=>F.map(l=>l.map(p=>[1-p[0],p[1],p[2]])),sym=o=>[o,{...o,fold:mir(o.fold)}],seams=(L,o={})=>[{seam:L,...o},{seam:flip(L),...o}],twice=o=>[o,{...o,shape:flip(o.shape)}];
const sides=o=>[o,{...o,at:[1-o.at[0],o.at[1],o.at[2],o.at[3]],g:Math.PI-o.g}];
const at=P=>P.map(p=>[.5+p[0],p[1],p[2]]);
// round neck: back of the inside with its band, then a narrow flat band in front
const half=(w,y,d)=>[[w,y],[w*.93,y+d*.42,1],[w*.62,y+d*.84,1],[w*.3,y+d*.98,1],[0,y+d,1]];
const ring=(w,y,d,b)=>{const f=half(w,y,d),g=half(w+b,y+.006,d+b-.006),l=P=>P.map(p=>[-p[0],p[1],p[2]]);return{a:at([...l(f).slice(0,-1),...f.slice().reverse()]),g:at([...g,...l(g).slice(0,-1).reverse()])}};
const neck=(w,y,d,b)=>{const{a,g}=ring(w,y,d,b);return[{shape:[...a,...g],t:.0022,r:.006,on:1,id:2,rib:{round:[.5,y-.02,w*1.25],p:.0062,a:.0007}},{seam:g,a:.0030,w:.0022,st:.006}]};
const inner=(w,y,d,b)=>[{shape:both([[0,y+.004],[w*.6,y+.002,1],[w*1.15,y-.004],[w*1.1,y+d*.6,1],[w*.6,y+d*1.1,1],[0,y+d*1.15,1]]),t:.003,r:.01,id:3},{seam:at([[-w,y+b*.72],[0,y+b*1.05,1],[w,y+b*.72]]),a:.003,w:.0018}];
const label=(y,s=1)=>({shape:[[.5-.021*s,y],[.5+.021*s,y],[.5+.021*s,y+.022*s],[.5-.021*s,y+.022*s]],t:.0008,r:.003,on:1,id:4});
function tee(o={}){const p={sh:.206,shy:.188,nk:.069,ny:.139,d:.077,b:.0185,tx:.346,ty:.385,ix:.229,iy:.474,ax:.195,ay:.437,hx:.191,hy:.863,...o};
 const side=[[p.sh*.72,p.shy-.024,1],[p.sh+.004,p.shy+.006,1],[p.sh+.028,p.shy+.040,1],[(p.sh+p.tx)/2+.02,(p.shy+p.ty)/2+.022,1],[p.tx,p.ty],[(p.tx+p.ix)/2+.002,(p.ty+p.iy)/2+.004,1],[p.ix,p.iy],[p.ax+.014,p.ay+.024,1],[p.ax,p.ay+.012],[p.ax-.002,.62,1],[p.hx,p.hy-.02,1],[p.hx-.001,p.hy],[p.hx*.5,p.hy+.004,1],[0,p.hy+.005,1]];
 const open=half(p.nk,p.ny,p.d).reverse(),hem=k=>at([[p.tx-.012-k,p.ty-.022-k*.8],[p.ix-.010-k*.5,p.iy-.024-k*.8]]);
 return{parts:[...(o.back?[]:[...inner(p.nk,p.ny,p.d,p.b),label(p.ny+.026)]),
  {shape:both(o.back?[[0,p.ny+.006],[p.nk+p.b,p.ny],...side]:[...open.slice(0,-1),[p.nk,p.ny],[p.nk+p.b,p.ny+.001],...side]),t:.0075,r:.017,id:1},
  ...(o.back?[{seam:at([[-p.nk-p.b,p.ny+.014],[0,p.ny+.030,1],[p.nk+p.b,p.ny+.014]]),a:.0032,w:.0022,st:.006}]:neck(p.nk,p.ny,p.d,p.b)),
  // the body lies a little higher than the sleeve
  ...seams(at([[p.sh-.012,p.shy-.012],[p.sh-.020,p.shy+.08,1],[p.ax-.007,p.ay-.09,1],[p.ax+.002,p.ay+.016]]),{a:.0062,w:.0030}),
  ...seams(hem(0),{a:.0032,w:.0016,st:.004}),{seam:at([[-p.hx,p.hy-.022],[0,p.hy-.018,1],[p.hx,p.hy-.022]]),a:.0032,w:.0016,st:.004},
  ...(o.pocket?[{shape:at([[.060,.330],[.150,.329],[.150,.420],[.144,.428],[.066,.429],[.060,.421]]),t:.0014,r:.005,on:1,st:.004},{seam:at([[.060,.345],[.150,.344]]),a:.003,w:.0015}]:[]),
  ...sym({fold:[at([[p.ax-.01,p.ay+.02],[p.ax*.7,p.ay+.10],[p.ax*.5,p.ay+.22]]),at([[p.ax-.02,p.ay+.08],[p.ax*.82,p.ay+.2],[p.ax*.78,p.ay+.34]]),at([[p.ax+.03,p.ay-.02],[p.sh+.05,p.shy+.125],[p.sh+.03,p.shy+.05]])],w:.016,a:.0075}),
  {fold:[at([[-.03,.40],[-.045,.56],[-.03,.74]]),at([[.04,.52],[.055,.66],[.04,.82]]),at([[-.10,.56],[-.085,.68],[-.10,.82]]),at([[.10,.62],[.09,.72],[.10,.84]])],w:.022,a:.008},
  ...sides({creases:3,at:[.5+p.ax*.75,p.ay+.10,.05,.08],g:2.2,len:.13,w:.009,a:.004}),{creases:5,at:[.5,.62,.16,.2],g:1.5,spread:.3,len:.2,w:.013,a:.004}]}}
/* long sleeves: crewneck, quarter zip, hoodie */
const LS={sh:.212,shy:.200,nk:.069,ny:.140,d:.072,b:.020,ax:.203,ay:.62,hx:.190,hy:.842,ex:.288,ey:.50,cx:.352,cy:.800,ix:.262,iy:.834};
const cuff=p=>{const a=[p.cx,p.cy],b=[p.ix,p.iy],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=dy/l*.056,ny=-dx/l*.056;return{q:at([[a[0]+.001,a[1]-.004],[a[0]+nx-.003,a[1]+ny],[b[0]+nx+.004,b[1]+ny],[b[0]-.001,b[1]-.004]]),dir:[dx/l,dy/l]}};
function sweat(o={}){const p={...LS,...o},{hood,zip:z,back}=o,open=!hood&&!z&&!back,front=hood&&!back;
 const sl=at([[p.sh-.05,p.shy-.004],[p.sh-.004,p.shy+.003,1],[p.sh+.022,p.shy+.036,1],[p.ex-.026,p.ey-.13,1],[p.ex,p.ey,1],[p.cx-.020,p.cy-.12,1],[p.cx+.004,p.cy-.03,1],[p.cx,p.cy],[p.ix,p.iy],[p.ix-.012,p.iy-.035,1],[p.ax+.012,p.ay+.06,1],[p.ax-.02,p.ay-.06,1],[p.sh-.06,p.shy+.12]]);
 const right=[[p.sh*.72,p.shy-.027,1],[p.sh-.012,p.shy-.002,1],[p.sh-.002,p.shy+.03,1],[p.ax-.006,p.ay-.24,1],[p.ax,p.ay,1],[p.hx+.010,p.hy-.075,1],[p.hx+.002,p.hy-.058],[p.hx*.5,p.hy-.057,1],[0,p.hy-.056,1]];
 const top=open?[...half(p.nk,p.ny,p.d).reverse().slice(0,-1),[p.nk,p.ny],[p.nk+p.b,p.ny+.001]]:front?[[0,.262],[.12,.250]]:[[0,p.ny+.008],[p.nk+p.b,p.ny]];
 const c=cuff(p),hem=p.hy-.058,rib=(d,a=.0011)=>({dir:d,p:.0060,a});
 const hoodFront=()=>[// the hood lies closed: a dark gap, the lower layer, then the pointed upper layer
  {shape:both([[0,.225],[.075,.225],[.060,.262,1],[.022,.286,1],[0,.293]]),flat:.001,t:.002,r:.01,id:3},
  ...twice({shape:at([[.166,.226],[.152,.250,1],[.090,.284,1],[.030,.303,1],[-.006,.311],[-.012,.298],[.022,.284,1],[.052,.262,1],[.066,.236],[.10,.222]]),flat:.007,t:.0065,r:.012,id:1}),
  {seam:at([[-.150,.252],[-.09,.286,1],[-.03,.305,1],[0,.312],[.03,.305,1],[.09,.286,1],[.150,.252]]),a:.005,w:.0026},
  {shape:both([[0,.044],[.018,.051,1],[.066,.090,1],[.112,.140,1],[.146,.190,1],[.166,.222],[.158,.233,1],[.110,.243,1],[.050,.249,1],[0,.250,1]]),flat:.012,t:.013,r:.030,id:1},
  {seam:at([[0,.050],[.002,.12,1],[0,.246]]),a:.0042,w:.0030},{seam:at([[-.150,.219],[-.10,.230,1],[0,.236,1],[.10,.230,1],[.150,.219]]),a:.0030,w:.0016},
  ...sym({fold:[at([[.014,.10],[.050,.155],[.060,.215]]),at([[.150,.212],[.105,.185],[.060,.165]]),at([[.02,.17],[.035,.20],[.030,.238]])],w:.013,a:.0075})];
 const hoodBack=()=>[{shape:both([[0,.122],[.075,.127,1],[.156,.140],[.160,.150,1],[.158,.205,1],[.128,.272,1],[.070,.326,1],[0,.344,1]]),flat:.007,t:.013,r:.030,id:1},
  {seam:at([[0,.124],[.002,.22,1],[0,.342]]),a:.0042,w:.0030},{seam:at([[-.154,.152],[0,.136,1],[.154,.152]]),a:.0030,w:.0016},...sym({fold:[at([[.03,.16],[.05,.22],[.03,.30]]),at([[.13,.17],[.10,.23],[.06,.28]]),at([[.012,.24],[.03,.28],[.02,.33]])],w:.015,a:.009})];
 const collarFront=()=>[{shape:both([[0,.117],[.050,.115,1],[.080,.110],[.084,.150,1],[.05,.20,1],[0,.215,1]]),flat:.001,t:.002,r:.008,id:3},
  {shape:at([[.066,.112],[.082,.109],[.090,.150,1],[.104,.186],[.066,.212,1],[.004,.226],[.004,.200],[.020,.176,1],[.048,.146,1]]),flat:.007,t:.009,r:.014,id:1},{shape:at([[-.066,.112],[-.082,.109],[-.090,.150,1],[-.104,.186],[-.066,.212,1],[-.004,.226],[-.004,.200],[-.020,.176,1],[-.048,.146,1]]),flat:.007,t:.009,r:.014,id:1},
  {seam:at([[-.104,.187],[-.066,.213,1],[0,.228,1],[.066,.213,1],[.104,.187]]),a:.005,w:.0024},
  {shape:at([[-.0052,.196],[.0052,.196],[.0052,.392],[-.0052,.392]]),t:-.002,r:.003,on:1,id:3},{shape:at([[-.0026,.196],[.0026,.196],[.0026,.390],[-.0026,.390]]),t:.002,r:.003,on:1,id:6,rib:{dir:[0,1],p:.0050,a:.002}},{shape:at([[-.0045,.200],[.0045,.200],[.0040,.236],[-.0040,.236]]),t:.004,r:.003,on:1,id:6},
  {seam:at([[-.014,.205],[-.014,.402],[.014,.402],[.014,.205]]),a:.0024,w:.0014}];
 const collarBack=()=>[{shape:both([[0,.114],[.05,.112,1],[.080,.110],[.090,.150,1],[.104,.186],[.06,.196,1],[0,.200,1]]),flat:.005,t:.010,r:.016,id:1},{seam:at([[-.104,.187],[-.06,.197,1],[0,.201,1],[.06,.197,1],[.104,.187]]),a:.005,w:.0024}];
 return{asp:1,soft:.5,parts:[...(open?[...inner(p.nk,p.ny,p.d,p.b),label(p.ny+.027)]:[]),
  ...twice({shape:sl,t:.0125,r:.026,id:1,max:1}),{shape:both([...top,...right]),t:.0140,r:.026,id:1,max:1},
  {shape:c.q,t:.0095,r:.016,id:2,rib:rib(c.dir)},{shape:flip(c.q),t:.0095,r:.016,id:2,rib:rib([-c.dir[0],c.dir[1]])},
  {shape:both([[0,hem],[p.hx+.004,hem-.003],[p.hx-.002,p.hy],[0,p.hy+.004]]),t:.0110,r:.016,id:2,rib:rib()},
  ...(front?hoodFront():hood?hoodBack():[]),...(z?(back?collarBack():collarFront()):[]),
  ...(open?[...neck(p.nk,p.ny,p.d,p.b),{seam:at([[-.030,p.ny+p.d+p.b+.002],[0,p.ny+p.d+p.b+.034],[.030,p.ny+p.d+p.b+.002]]),a:.0026,w:.0016}]:[]),
  ...(back&&!hood&&!z?[{seam:at([[-p.nk-p.b,p.ny+.014],[0,p.ny+.032,1],[p.nk+p.b,p.ny+.014]]),a:.0034,w:.0022,st:.006}]:[]),
  ...seams(at([[p.sh-.016,p.shy-.008],[p.sh-.026,p.shy+.10,1],[p.ax-.014,p.ay-.24,1],[p.ax-.006,p.ay-.16]]),{a:.0060,w:.0030}),
  ...(front?[{shape:at([[-.140,hem-.003],[.140,hem-.003],[.142,hem-.055,1],[.104,hem-.172],[-.104,hem-.172],[-.142,hem-.055,1]]),t:.0030,r:.010,on:1},...seams(at([[.142,hem-.048],[.126,hem-.105,1],[.104,hem-.170]]),{a:.0070,w:.0024,st:.008}),{seam:at([[-.104,hem-.166],[.104,hem-.166]]),a:.003,w:.0016}]:[]),
  // gathers where the ribs pull the cloth in, soft folds in the sleeve and at the side
  ...sides({creases:9,at:[.5+p.hx*.5,hem-.016,p.hx*.5,.006],g:1.57,spread:.15,len:.045,w:.006,a:.0060}),...sides({creases:5,at:[.5+(p.cx+p.ix)/2-.006,(p.cy+p.iy)/2-.024,.030,.008],g:1.3,spread:.15,len:.05,w:.006,a:.006}),
  ...sym({fold:[at([[p.ax-.03,p.ay-.20],[p.ax*.7,p.ay-.10],[p.ax*.55,p.ay+.02]]),at([[p.ex-.005,p.ey-.06],[p.ex-.035,p.ey+.02],[p.ex-.030,p.ey+.12]]),at([[p.sh+.024,p.shy+.07],[p.sh+.03,p.shy+.17],[p.sh+.02,p.shy+.27]]),at([[p.cx-.020,p.cy-.16],[p.cx-.05,p.cy-.09],[p.cx-.055,p.cy-.03]])],w:.018,a:.010}),
  {fold:[at([[-.05,.40],[-.065,.52],[-.05,.66]]),at([[.06,.38],[.075,.50],[.06,.62]]),at([[.11,.50],[.10,.62],[.115,.72]]),at([[-.12,.52],[-.11,.62],[-.12,.74]])],w:.024,a:.010},
  ...sides({creases:4,at:[.5+(p.ex+p.ax)/2+.01,p.ey+.08,.03,.18],g:2.2,spread:.4,len:.10,w:.011,a:.006}),{creases:5,at:[.5,.52,.15,.18],g:1.5,spread:.35,len:.2,w:.015,a:.005},
  ...(front?[{shape:tube(at([[-.022,.296],[-.026,.36],[-.022,.43],[-.026,.492]]),.0032),t:.0042,r:.004,on:1,id:5},{shape:tube(at([[.022,.296],[.030,.36],[.027,.42],[.022,.474]]),.0032),t:.0042,r:.004,on:1,id:5}]:[])]}}
function tube(P,w){const L=line(P.map(p=>[p[0],p[1],1])),A=[],B=[];L.forEach((p,i)=>{const q=L[Math.min(i+1,L.length-1)],r=L[Math.max(i-1,0)],dx=q[0]-r[0],dy=q[1]-r[1],l=Math.hypot(dx,dy)||1;if(i%4&&i<L.length-1)return;A.push([p[0]-dy/l*w,p[1]+dx/l*w]);B.push([p[0]+dy/l*w,p[1]-dx/l*w])});return[...A,...B.reverse()]}
function pant(o={}){const sh=o.short,b=sh?.70:.955,A=sh?1:1.0625,W=.157,y0=sh?.10:.112,wb=.040,cr=sh?.45:.40;
 const leg=at(sh?[[-.02,y0+wb],[W,y0+wb],[.186,.28,1],[.212,.48,1],[.226,b-.02,1],[.226,b],[.12,b+.008,1],[.016,b+.004],[.008,cr+.06,1],[0,cr]]:[[-.02,y0+wb],[W,y0+wb],[.172,.24,1],[.181,.42,1],[.183,.64,1],[.180,.82,1],[.170,b-.052,1],[.158,b-.024],[.044,b-.022],[.032,b-.055,1],[.022,.76,1],[.012,.56,1],[.004,cr+.03,1],[0,cr]]);
 const cu=at([[.160,b-.028],[.042,b-.026],[.046,b+.002],[.155,b]]);
 return{asp:A,soft:.5,parts:[...twice({shape:leg,t:.014,r:.028,id:1,max:1}),{shape:both([[0,y0+wb],[W,y0+wb],[W+.012,.24,1],[.10,cr-.03,1],[0,cr-.004]]),t:.014,r:.028,id:1,max:1},
  {shape:both([[0,y0+.003],[W-.004,y0],[W+.001,y0+wb+.002],[0,y0+wb+.005]]),t:.012,r:.014,id:2,rib:{p:.0060,a:.0010}},{seam:at([[-W,y0+wb],[0,y0+wb+.004,1],[W,y0+wb]]),a:.0045,w:.0022},{seam:at([[-W,y0+.012],[0,y0+.015,1],[W,y0+.012]]),a:.002,w:.0014},
  ...(sh?seams(at([[.227,b-.024],[.12,b-.016,1],[.014,b-.020]]),{a:.0032,w:.0016,st:.004}):[...twice({shape:cu,t:.011,r:.013,id:2,rib:{p:.0060,a:.0010}})]),
  {seam:at([[0,y0+wb+.004],[.002,.28,1],[0,cr+.005]]),a:.0052,w:.0028},
  ...(o.back?[{shape:at([[.046,.205],[.130,.203],[.131,.300],[.122,.309],[.055,.311],[.046,.302]]),t:.0018,r:.006,on:1,st:.005}]:[...seams(at([[W-.022,y0+wb+.004],[W-.008,.20,1],[W+.018,.285]]),{a:.0062,w:.0026,st:.007}),{shape:tube(at([[-.014,y0+.03],[-.020,.19],[-.016,.23],[-.020,.285]]),.0034),t:.0044,r:.004,on:1,id:5},{shape:tube(at([[.012,y0+.03],[.018,.19],[.016,.25],[.021,.322]]),.0034),t:.0044,r:.004,on:1,id:5}]),
  // gathers under the waistband and above the leg opening
  ...sides({creases:12,at:[.5+W*.5,y0+wb+.022,W*.5,.008],g:1.57,spread:.1,len:.06,w:.0065,a:.0075}),...(sh?[]:sides({creases:9,at:[.601,b-.050,.050,.008],g:1.57,spread:.15,len:.06,w:.0065,a:.0080})),
  ...sym({fold:[at([[.006,cr],[.055,cr-.035],[.11,cr-.05]]),at([[.10,.42],[.095,.55],[.105,sh?.62:.70]]),...(sh?[]:[at([[.06,.60],[.065,.72],[.055,.84]]),at([[.14,.62],[.145,.74],[.135,.88]])])],w:.020,a:.010}),{creases:6,at:[.5,.5,.14,.2],g:1.55,spread:.25,len:.22,w:.015,a:.005}]}}
const W2={sh:.226,shy:.197,tx:.372,ty:.405,ix:.244,iy:.500,ax:.214,ay:.462,hx:.210,hy:.835};
const HF={sh:.224,shy:.285,ax:.205,ay:.70,hx:.187,hy:.866,ex:.284,ey:.56,cx:.334,cy:.848,ix:.238,iy:.872};
export const KINDS={tee:()=>tee(),teeback:()=>tee({back:1}),wide:()=>tee(W2),wideback:()=>tee({...W2,back:1}),pocket:()=>tee({pocket:1,sh:.214,tx:.358,ty:.392,ix:.238,iy:.482,ax:.204,ay:.445,hx:.200}),
 crew:()=>sweat(),crewback:()=>sweat({back:1}),hoodie:()=>sweat({hood:1,...HF}),hoodieback:()=>sweat({hood:1,back:1}),zip:()=>sweat({zip:1}),zipback:()=>sweat({zip:1,back:1}),pant:()=>pant(),pantback:()=>pant({back:1}),short:()=>pant({short:1}),shortback:()=>pant({short:1,back:1})};
