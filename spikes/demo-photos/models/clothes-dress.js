// Crepe slip dress for front-row. Kept apart from clothes-extra.js so that other sets do not change.
import { T, mat, mesh, canvas, normalFrom, R, rr } from '../kit.js';
import { solid, stitches, rep, vn, clamp, ss, tint, cord, cordMat, hangTag, hanger } from './clothes.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
// crepe: fine crinkled weave
const crepeN=()=>normalFrom(1024,1024,(g,w)=>{g.fillStyle='#808080';g.fillRect(0,0,w,w);const n=150,s=w/n;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=((x+y)%2?158:102)+rr(-34,34);g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x*s,y*s,s+1,s+1)}g.globalAlpha=.35;for(let i=0;i<5200;i++){g.strokeStyle=R()<.5?'#000':'#fff';g.lineWidth=rr(1.5,4);const x=R()*w,y=R()*w;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+rr(-9,9),y+rr(8,16),x+rr(-7,7),y+rr(18,34));g.stroke()}g.globalAlpha=1},1.7);
export const crepe=(c,o={})=>mat({color:'#fff',roughness:.86,sheen:.45,sheenRoughness:.5,sheenColor:tint(c,'#ffb0b8',.45),side:T.DoubleSide,normalMap:rep(crepeN(),1.5),map:rep(canvas(1024,1024,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<30000;i++){g.fillStyle=`rgba(${R()<.55?'30,0,8':'255,190,195'},${R()*.10})`;g.fillRect(R()*w,R()*h,rr(1,3),rr(2,9))}}),1.2),...o});
// Slip dress in matte crepe on a hanger, hem at y=0, about 1.9 wide x 3.6 high. color, wood, metal, folds, seed, tag = hangTag options or null. userData.rodY = rod centre (radius .04)
export function crepeDress({color='#9c0c24',wood='#e3b7a0',metal='#d9a441',folds=15,seed=3,tag={fg:'#8c0f26'}}={}){const G=new T.Group(),I=new T.Group(),m=crepe(color),PI=Math.PI,HEM=-2.66,WA=-.88,NX=680,rows=[];
 const lerp=(a,b,t)=>a+(b-a)*t;
 // ---- skirt: a = angle round the body (0 = front), v = 0 waist .. 1 hem
 const skirt=(a,v)=>{const u=(Math.abs(a)<PI/2?(.62*Math.sin(a)+.38*a/(PI/2))/4:a/(2*PI))+.5,ph=folds*u+.55*vn(u*6+seed,1.3)+.42*vn(u*13+seed,7)+.22*v*vn(u*9+seed,v*1.6+3),k=Math.floor(ph),f=ph-k,h=q=>vn(q*1.37+seed*2.1,q*.61+4);
  const st=.05+.30*(.5+.5*h(ph)),am=.55+.65*(.5+.5*h(ph+9.5)),e=clamp((v-st*.5)/(1-st*.5)),big=Math.pow(e,.85)*am;
  const prof=1.9*(Math.sqrt(Math.pow(Math.sin(PI*f),2)+.03)-.17)/.845-1; // round ridge, narrow valley
  const small=.007*Math.cos(2*PI*(folds*2.6*u+vn(u*22,seed)))*Math.exp(-v*7)*(.5+.7*vn(u*17+2,seed)); // gathers under the waist
  const W=.375+.47*Math.pow(v,.82)+.06*ss(0,.25,v),D=.085+.17*v,d=.012*(1-e)*prof*.5+.118*big*prof*(.75+.25*Math.cos(a))+small+.010*vn(u*24,v*5)*v;
  const nx=Math.sin(a)/W,nz=Math.cos(a)/D,l=Math.hypot(nx,nz);return [Math.sin(a)*W+nx/l*d*.8+.016*Math.sin(v*4+seed)*v,lerp(WA-.03,HEM,v)+v*(.030*vn(u*7+seed,2)-.034*prof*am*v+.045*Math.pow(Math.sin(a),2)),Math.cos(a)*D+nz/l*d]};
 const tube=(f,ny,lay)=>{const A=[];for(let j=ny;j>=0;j--){const v=j/ny,r=[];for(let i=0;i<=NX;i++){const a=-PI+2*PI*i/NX;r.push([...f(a,v),(a+PI)*.42,3-lay-v*1.8])}A.push(r)}return A};
 const SK=tube(skirt,150,0);I.add(mesh(solid(SK,.006,false,(u,y)=>.0055*(1-ss(1.2+.050,1.2+.058,y))),m));
 // ---- bodice: v = 0 top edge .. 1 waist
 const px=.215,topY=(x,fr)=>{const q=Math.abs(x)/px;return q<1?-(fr?.15:.17)*Math.pow(1-q*q,1.15):-.23*Math.pow(clamp((q-1)/.95),.8)};
 const bod=(a,v)=>{const s=Math.sin(a),fr=Math.cos(a)>=0,W=lerp(.418,.372,ss(.2,1,v))+.025*Math.exp(-Math.pow((v-.86)/.09,2)),y0=topY(s*.418,fr),y=lerp(y0,WA+.03,v),x=s*W,D=.075+.02*Math.exp(-Math.pow((v-.84)/.1,2));let d=0;const q=x/px;
  if(fr){const c=(y+.15*Math.max(0,1-q*q*.8))/.30,k=Math.max(0,1-Math.pow(Math.abs(q)/1.25,2));d+=k*(.062*Math.exp(-v*1.2)*Math.sin(c*9.5+.5*vn(x*4,seed))*Math.exp(-v*2.4)+.03*Math.exp(-v*9))} // cowl swags
  const u=a/(2*PI)+.5;d+=(.019*Math.cos(2*PI*(folds*1.35*u+.6*vn(u*8+seed,5))+.6*Math.sin(v*4))*(.5+.8*vn(u*11,seed+2))+.006*vn(u*30,v*3))*ss(.35,.95,v)+.008*vn(x*5+seed,y*4);
  return [x,y,(fr?1:-1)*D*Math.sqrt(Math.max(0,1-s*s))*1+(fr?1:-1)*d*Math.sqrt(Math.max(0,1-s*s*.96))+0]};
 const BO=tube(bod,90,-1);I.add(mesh(solid(BO,.006,false),m));
 // waist seam: narrow stitched band
 const band=(a,v)=>{const u=a/(2*PI)+.5,W=.378,D=.090,b=.006*Math.sin(PI*v)+.003*vn(u*40,v*2);return [Math.sin(a)*(W+b),lerp(WA+.040,WA-.040,v)+.006*vn(u*7,seed),Math.cos(a)*(D+b)]};I.add(mesh(solid(tube(band,10,.5),.008,false,()=>.006),m));
 // stitching: hem, waist, neck edge
 const th=mat({color:tint(color,'#ff9aa5',.30),roughness:.8}),front=(A,j,dz,from=.27,to=.73)=>{const p=[];for(let i=Math.round(NX*from);i<=NX*to;i+=2){const q=A[j][i];p.push(V(q[0],q[1],q[2]+dz))}return p};
 I.add(stitches(front(SK,5,.007),th,.016,.026,.0028),stitches(front(BO,86,.003),th,.014,.024,.0026));
 for(const v of [.16,.84]){const p=[];for(let i=0;i<=120;i++){const q=band((-.5+i/120)*PI*.96,v);p.push(V(q[0],q[1],q[2]+.0085))}I.add(stitches(p,th,.014,.024,.0026))}
 // straps
 for(const s of [-1,1])I.add(cord([[s*px,-.02,.070],[s*(px+.015),.18,.060],[s*(px+.028),.36,.057],[s*(px+.032),.413,.046],[s*(px+.033),.430,.006],[s*(px+.032),.413,-.036],[s*(px+.028),.36,-.045],[s*(px+.012),.16,-.055],[s*px,-.03,-.070]],.010,m,120));
 const h=hanger({wood,metal});h.position.y=.47;I.add(h);
 if(tag){const t=hangTag({w:.42,h:.64,size:350,...tag}),z=.20,n=bod(Math.asin(.62),.12),hx=.27,hyy=-.50;t.position.set(hx,hyy-t.userData.hole[1],z);t.rotation.set(-.05,0,-.03);I.add(t);for(const d of [-1,1])I.add(cord([[n[0],n[1],n[2]-.004],[n[0]+d*.014,n[1]-.12,n[2]+.05],[hx+d*.012,hyy+.06,z+.022],[hx,hyy,z+.014]],.006,cordMat('#f0d9b0'),80))}
 let low=0;for(const p of SK[0])low=Math.min(low,p[1]);I.position.y=-low;G.add(I);G.userData={rodY:-low+.47+.45-.0525};return G}
