// Lights the height maps of ../../photo-studio/models/ref-red-balloon.js and writes one see-through cut-out per colour (same way as the plain-cotton study).
// node garments.mjs test out.jpg kind...   |   node garments.mjs bake [kind...]
import {garment,vn,fbm} from '../../photo-studio/models/ref-red-balloon.js';import {createRequire} from 'module';import {Worker,isMainThread,parentPort} from 'worker_threads';
const sharp=createRequire(import.meta.url)('sharp'),D=import.meta.dirname+'/photos/';
const norm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export function light(g,lift=.012){const{n,m,h,a}=g,N=n*m,H=new Float32Array(N);for(let i=0;i<N;i++)H[i]=(a[i]>0?h[i]+lift*a[i]:0)*n;
 const dirs=[];// a big soft lamp from the top right, and a dim sky
 for(let i=0;i<14;i++){const u=(i*.618)%1,v=(i+.5)/14;dirs.push([norm([.62+(u-.5)*.75,-.62+(v-.5)*.75,.62]),.70/14])}
 for(let i=0;i<20;i++){const z=.25+.75*(i+.5)/20,p=i*2.4,r=Math.sqrt(1-z*z);dirs.push([[Math.cos(p)*r,Math.sin(p)*r,z],.05*z])}
 const sh=new Float32Array(N),fz=new Float32Array(N);const at=(x,y)=>{const i=x|0,j=y|0;return i<0||j<0||i>=n||j>=m?0:H[j*n+i]};
 let flat=0;for(const[d,w]of dirs)flat+=w*d[2];
 for(const[d,w]of dirs){const l=Math.hypot(d[0],d[1])||1e-6,sx=d[0]/l,sy=d[1]/l,k=d[2]/l,top=n*.075;
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const q=j*n+i,z=H[q],X=(at(i-1,j)-at(i+1,j))*.5,Y=(at(i,j-1)-at(i,j+1))*.5,L=Math.sqrt(X*X+Y*Y+1);let c=(X*d[0]+Y*d[1]+d[2])/L;if(a[q]<.5)c=d[2];if(c<=0)continue;let vis=1;
   for(let s=2.5;;s*=1.22){const zz=z+s*k;if(zz>top)break;const o=at(i+.5+sx*s,j+.5+sy*s)-zz;if(o>0){vis-=o/(1+s*.12);if(vis<=0){vis=0;break}}}
   sh[q]+=w*c*vis}}
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const q=j*n+i,X=(at(i-1,j)-at(i+1,j))*.5,Y=(at(i,j-1)-at(i,j+1))*.5;fz[q]=1-1/Math.sqrt(X*X+Y*Y+1);sh[q]/=flat}
 return{...g,sh,fz}}
const lin=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4},enc=v=>255*(v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055),hex=s=>[1,3,5].map(i=>lin(parseInt(s.slice(i,i+2),16)));
// colour: {c, heather 0..1, cord, wash 0..1}
export async function paint(L,{c,heather=0,cord,wash=0,band},file,size=820){const{n,m,sh,fz,id,a}=L,C=hex(c),K=hex(cord||c),BD=hex(band||c),B=Buffer.alloc(n*m*4),dark=1-clamp((C[0]*.3+C[1]*.6+C[2]*.1)*4),wh=clamp((C[0]*.3+C[1]*.6+C[2]*.1-.55)*2.4);
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const q=j*n+i,o=q*4;let s=sh[q];if(a[q]<=.002){B[o+3]=255*clamp((1-s)*.62);continue}
  let base=C,p=id[q],gl=.010*dark+.016*Math.min(fz[q],.5)*(.35+dark*.65);let v=s>1?1+(s-1)*(1-.65*wh):Math.pow(s,1.06+.05*dark);
  if(p===3)v*=.80;if(p===5)base=K;if(p===2)base=BD;if(p===4)base=C.map((c,k)=>[.80,.79,.76][k]*.8+c*.1);if(p===6){base=[.40,.40,.41]}
  let t=1+.05*vn(i*.55,j*.55)+.035*vn(i*.21+9,j*.8);if(p<=3&&heather){t+=heather*(.5*vn(i*.2,j*.62)+.5*vn(i*.5+5,j*1.1))*.27}if(p<=3&&wash)t+=wash*.35*fbm(i/n*9,j/n*9);
  const A=a[q];for(let k=0;k<3;k++)B[o+k]=clamp(enc(Math.max(0,base[k]*v*t+gl*(1.1-s*.3)*(p===6?0:1))),0,255);B[o+3]=255*Math.max(A,clamp((1-s)*.62))}
 // small woven name in the neck label
 let im=sharp(B,{raw:{width:n,height:m,channels:4}});const xs=[],ys=[];for(let q=0;q<n*m;q++)if(id[q]===4){xs.push(q%n);ys.push(q/n|0)}
 if(xs.length){const x0=Math.min(...xs.slice(0,5)),y0=ys[0],w=Math.max(...xs.slice(0,900))-x0,h=ys.at(-1)-y0;im=sharp(await im.composite([{input:Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><text x="50%" y="62%" text-anchor="middle" font-family="Menlo" font-weight="700" font-size="${w*.21}" fill="#262223">NALAR</text></svg>`),left:x0,top:y0}]).png().toBuffer())}
 const out=im.resize({width:size});return file?out.webp({quality:82,alphaQuality:90}).toFile(file):out.png().toBuffer()}
export const COL={carbon:{c:'#1f1f23'},navy:{c:'#1c2440'},cocoa:{c:'#4c2522'},rust:{c:'#a04a26'},red:{c:'#b52f10'},blush:{c:'#d6bcab'},wheat:{c:'#cdb390'},white:{c:'#f1efea'},grey:{c:'#a3a4a6',heather:1},boxer:{c:'#1f1f23',band:'#34343a'},boxernavy:{c:'#1c2440',band:'#e6e1d6'},boxergrey:{c:'#a3a4a6',heather:1,band:'#1f1f23'}};
export const RANGE={high:['carbon','navy','cocoa','rust','blush','red'],low:['red','carbon','navy','cocoa','blush'],shortie:['blush','carbon','cocoa','rust'],hip:['wheat','carbon','red','navy','rust'],triangle:['blush','carbon','navy','cocoa','rust'],scoop:['carbon','navy','cocoa','white'],boxer:['boxer','boxernavy','boxergrey'],vest:['white','carbon','cocoa'],highback:['carbon','rust'],lowback:['red'],hipback:['wheat'],triangleback:['blush']};
const file=(k,c)=>k+'-'+c.replace(/^boxer(?=.)/,'').replace(/^boxer$/,'carbon');
if(!isMainThread)parentPort.on('message',async d=>{const L=light(garment(d.k,d.n,d.seed||1));const o=[];for(const c of d.cs)o.push(await paint(L,COL[c],d.test?null:D+file(d.k,c)+'.webp',d.size));parentPort.postMessage(o)});
const run=d=>new Promise((r,j)=>{const w=new Worker(new URL(import.meta.url),{argv:['x']});w.once('error',e=>{console.log(d.k,e.message);r([])});w.once('message',b=>{w.terminate();r(b)});w.postMessage(d)});
if(isMainThread&&process.argv[2]==='test'){const[out,...ks]=process.argv.slice(3),cs=['blush','carbon','red','navy','wheat','white'],W=560,o=(await Promise.all(ks.map((k,i)=>run({k,n:900,cs:[cs[i%6]],size:W,test:1})))).map(x=>x[0]);
 await sharp({create:{width:W*4,height:W*Math.ceil(o.length/4),channels:3,background:'#f5f4ee'}}).composite(o.map((b,i)=>({input:Buffer.from(b),left:W*(i%4),top:W*(i/4|0)}))).jpeg({quality:88}).toFile(out)}
if(isMainThread&&process.argv[2]==='bake'){const only=process.argv.slice(3),J=Object.keys(RANGE).filter(k=>!only.length||only.includes(k)).flatMap(k=>RANGE[k].map((c,i)=>({k,n:1500,cs:[c],size:1000,seed:i+1})));await Promise.all(Array.from({length:6},async()=>{while(J.length){const j=J.shift();await run(j);console.log(j.k,j.cs[0])}}))}
