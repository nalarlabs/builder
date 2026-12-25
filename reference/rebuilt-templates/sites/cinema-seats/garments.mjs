// node garments.mjs [name ...] : lights the height maps of ../../photo-studio/models/ref-cinema-seats.js and writes one cut-out per garment (see-through ground, own shadow) to photos/
import {garment,vn,fbm,GOODS,drawing} from '../../photo-studio/models/ref-cinema-seats.js';import {createRequire} from 'module';import {Worker,isMainThread,parentPort} from 'worker_threads';
const sharp=createRequire(import.meta.url)('sharp'),D=import.meta.dirname+'/photos/',clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),norm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
// soft lamp from the top left and a dim sky; near things throw shade
export function light(g,{lift=.012,reach=.075,side=.62}={}){const{n,m,h,a}=g,N=n*m,H=new Float32Array(N);for(let i=0;i<N;i++)H[i]=(a[i]>0?h[i]+lift*a[i]:0)*n;const dirs=[];
 for(let i=0;i<14;i++){const u=(i*.618)%1,v=(i+.5)/14;dirs.push([norm([-side+(u-.5)*.75,-side+(v-.5)*.75,.66]),.66/14])}
 for(let i=0;i<20;i++){const z=.25+.75*(i+.5)/20,p=i*2.4,r=Math.sqrt(1-z*z);dirs.push([[Math.cos(p)*r,Math.sin(p)*r,z],.055*z])}
 const sh=new Float32Array(N),fz=new Float32Array(N),at=(x,y)=>{const i=x|0,j=y|0;return i<0||j<0||i>=n||j>=m?0:H[j*n+i]};let flat=0;for(const[d,w]of dirs)flat+=w*d[2];
 for(const[d,w]of dirs){const l=Math.hypot(d[0],d[1])||1e-6,sx=d[0]/l,sy=d[1]/l,k=d[2]/l,top=n*reach;
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const q=j*n+i,z=H[q],X=(at(i-1,j)-at(i+1,j))*.5,Y=(at(i,j-1)-at(i,j+1))*.5,L=Math.sqrt(X*X+Y*Y+1);let c=(X*d[0]+Y*d[1]+d[2])/L;if(a[q]<.5)c=d[2];if(c<=0)continue;let vis=1;
   for(let s=2.5;;s*=1.22){const zz=z+s*k;if(zz>top)break;const o=at(i+.5+sx*s,j+.5+sy*s)-zz;if(o>0){vis-=o/(1+s*.12);if(vis<=0){vis=0;break}}}
   sh[q]+=w*c*vis}}
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const q=j*n+i,X=(at(i-1,j)-at(i+1,j))*.5,Y=(at(i,j-1)-at(i,j+1))*.5;fz[q]=1-1/Math.sqrt(X*X+Y*Y+1);sh[q]/=flat}return{...g,sh,fz}}
export const lin=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4},enc=v=>255*(v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055),hex=s=>[1,3,5].map(i=>lin(parseInt(s.slice(i,i+2),16)));
async function paint(L,d,file,size=1000){const{n,m,sh,fz,id,a}=L,C=hex(d.c),Bd=hex(d.band||d.c),K=hex(d.cord||d.c),Lb=hex(d.badge||'#17181b'),B=Buffer.alloc(n*m*4),sock=/sock|anklet/.test(d.k);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${m}">${drawing(d,m/n).map(([p,c,x,y,r,s])=>`<path d="${p}" fill="${c}" transform="translate(${x*n} ${y*n}) rotate(${r*57.3}) scale(${s*n/40}) translate(-20 -20)"/>`).join('')}</svg>`;
 const P=await sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer(),lum=C[0]*.3+C[1]*.6+C[2]*.1,dark=1-clamp(lum*4),wh=clamp((lum-.55)*2.4);
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const q=j*n+i,o=q*4;let s=sh[q];if(a[q]<=.002){B[o+3]=255*clamp((1-s)*.55);continue}
  const p=id[q];let base=p===2?Bd:p===5?K:p===4?Lb:p===6?hex('#e8e2d2'):p===3?Bd:C;
  if(p===1){if(P[o+3]){const t=P[o+3]/255;base=base.map((c,k)=>c*(1-t)+lin(P[o+k])*t)}else if(d.line&&!d.line.y){const x=i/n-.5+vn(i/n*7,j/n*5)*.002+(sock?0:(j/m-.4)*(i/n-.5)*.16),f=Math.abs(((x/d.line.step)%1+1)%1-.5)*d.line.step;const t=clamp((d.line.w/2-f)*n*.8+.5);const E=hex(d.line.c);base=base.map((c,k)=>c*(1-t)+E[k]*t)}}
  if(p===2&&d.line?.y&&d.line.y.some(y=>Math.abs(j/n-y)<d.line.w/2+vn(i/n*9,2)*.001))base=hex(d.line.c);
  let v=s>1?1+(s-1)*(1-.65*wh):Math.pow(s,1.04+.05*dark);if(p===3)v*=.62;
  let t=1+.045*vn(i*.55,j*.55)+.03*vn(i*.21+9,j*.8);if(p<=2&&d.heather)t+=d.heather*(.5*vn(i*.2,j*.62)+.5*vn(i*.5+5,j*1.1))*.27;const gl=.008*dark+.014*Math.min(fz[q],.5)*(.3+dark*.6);
  for(let k=0;k<3;k++)B[o+k]=clamp(enc(Math.max(0,base[k]*v*t+gl*(1.1-s*.3))),0,255);B[o+3]=255*Math.max(a[q],clamp((1-s)*.55))}
 let im=sharp(B,{raw:{width:n,height:m,channels:4}}),x0=1e9,y0=1e9,x1=0,y1=0;for(let q=0;q<n*m;q++)if(id[q]===4){const x=q%n,y=q/n|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
 if(x1){const w=x1-x0,h=y1-y0,ink=d.badge?'#2b2320':'#e9e4da',t=d.k==='crew';im=sharp(await im.composite([{input:Buffer.from(t?`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><text x="50%" y="70%" text-anchor="middle" font-family="Avenir Next" font-weight="700" font-size="${w*.26}" fill="${ink}">nalar</text></svg>`:`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 60 50"><g fill="none" stroke="${ink}" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round"><path d="M14 17h32v5c0 6-3 9-7 9s-6-3-7-7h-4c-1 4-3 7-7 7s-7-3-7-9z"/><path d="M14 18c-3-1-4-5-1-7M46 18c3-1 4-5 1-7"/></g><text x="30" y="43" text-anchor="middle" font-family="Avenir Next" font-weight="700" font-size="10" fill="${ink}">nalar</text></svg>`),left:x0,top:y0}]).png().toBuffer())}
 return im.resize({width:size}).webp({quality:84,alphaQuality:90}).toFile(file)}
if(isMainThread&&import.meta.filename===process.argv[1]){const J=(process.argv[2]?process.argv.slice(2):Object.keys(GOODS)),t=Date.now();await Promise.all(Array.from({length:6},async()=>{while(J.length){const j=J.shift();await new Promise(r=>{const w=new Worker(new URL(import.meta.url));w.once('error',e=>{console.log(j,e.message);r()});w.once('message',()=>{w.terminate();console.log(j,Date.now()-t);r()});w.postMessage(j)})}}))}
if(!isMainThread&&import.meta.url.endsWith("garments.mjs"))parentPort.on('message',async j=>{const d=GOODS[j];await paint(light(garment(d.k,1400,1+j.length%5)),d,D+j+'.webp');parentPort.postMessage('ok')});
