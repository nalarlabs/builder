// node garments.mjs [test]  : lights the height maps of ../../photo-studio/models/ref-plain-cotton.js and writes one cut-out per colour, each with its own folds (see-through ground, own shadow)
import {garment,vn,fbm} from '../../photo-studio/models/ref-plain-cotton.js';import {createRequire} from 'module';import {Worker,isMainThread,parentPort} from 'worker_threads';import os from 'os';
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
export async function paint(L,{c,heather=0,cord,wash=0},file,size=820){const{n,m,sh,fz,id,a}=L,C=hex(c),K=hex(cord||c),B=Buffer.alloc(n*m*4),dark=1-clamp((C[0]*.3+C[1]*.6+C[2]*.1)*4),wh=clamp((C[0]*.3+C[1]*.6+C[2]*.1-.55)*2.4);
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const q=j*n+i,o=q*4;let s=sh[q];if(a[q]<=.002){B[o+3]=255*clamp((1-s)*.62);continue}
  let base=C,p=id[q],gl=.010*dark+.016*Math.min(fz[q],.5)*(.35+dark*.65);let v=s>1?1+(s-1)*(1-.65*wh):Math.pow(s,1.06+.05*dark);
  if(p===3)v*=.80;if(p===5)base=K;if(p===4)base=C.map((c,k)=>[.80,.79,.76][k]*.8+c*.1);if(p===6){base=[.40,.40,.41]}
  let t=1+.05*vn(i*.55,j*.55)+.035*vn(i*.21+9,j*.8);if(p<=3&&heather){t+=heather*(.5*vn(i*.2,j*.62)+.5*vn(i*.5+5,j*1.1))*.27}if(p<=3&&wash)t+=wash*.35*fbm(i/n*9,j/n*9);
  const A=a[q];for(let k=0;k<3;k++)B[o+k]=clamp(enc(Math.max(0,base[k]*v*t+gl*(1.1-s*.3)*(p===6?0:1))),0,255);B[o+3]=255*Math.max(A,clamp((1-s)*.62))}
 // small woven name in the neck label
 let im=sharp(B,{raw:{width:n,height:m,channels:4}});const xs=[],ys=[];for(let q=0;q<n*m;q++)if(id[q]===4){xs.push(q%n);ys.push(q/n|0)}
 if(xs.length){const x0=Math.min(...xs.slice(0,5)),y0=ys[0],w=Math.max(...xs.slice(0,900))-x0,h=ys.at(-1)-y0;im=sharp(await im.composite([{input:Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><text x="50%" y="62%" text-anchor="middle" font-family="Menlo" font-weight="700" font-size="${w*.21}" fill="#262223">NALAR</text></svg>`),left:x0,top:y0}]).png().toBuffer())}
 const out=im.resize({width:size});return file?out.webp({quality:82,alphaQuality:90}).toFile(file):out.png().toBuffer()}
export const COL={black:{c:'#17181b'},navy:{c:'#181d33'},ink:{c:'#20242c'},white:{c:'#f4f4f4'},cream:{c:'#efe6d2'},ash:{c:'#d8d6d3',heather:.55},grey:{c:'#a3a4a6',heather:1},green:{c:'#173524'},olive:{c:'#4b4a24'},brown:{c:'#43302a'},sage:{c:'#b3c1b8'},stone:{c:'#c3b7a8'},taupe:{c:'#957f6b'},lime:{c:'#b9b516'},mist:{c:'#aeb8b6'},red:{c:'#b5121f'},orange:{c:'#e0581c'},lilac:{c:'#c9b8e6'},teal:{c:'#1d4a52'},coal:{c:'#39383b'},pink:{c:'#dba9a4'}};
if(isMainThread&&process.argv[2]==='test'){const ks=process.argv.slice(3);const t=Date.now(),cs=['white','navy','grey','green','brown','cream'];const out=await Promise.all(ks.map((k,i)=>new Promise(r=>{const w=new Worker(new URL(import.meta.url));w.once('message',b=>{w.terminate();r(b)});w.postMessage({k,c:cs[i%6],test:1})})));
 const W=620;await sharp({create:{width:W*Math.min(3,out.length),height:W*1.07*Math.ceil(out.length/3)|0,channels:3,background:'#d1d1d1'}}).composite(out.map((b,i)=>({input:Buffer.from(b),left:W*(i%3),top:(W*1.07|0)*(i/3|0)}))).jpeg({quality:90}).toFile(process.env.OUT);console.log(Date.now()-t,'ms')}
if(!isMainThread)parentPort.on('message',async d=>{const L=light(garment(d.k,d.test?1000:1500,d.seed||1));if(d.test)return parentPort.postMessage(await paint(L,COL[d.c],null,620));for(const[c,f,size]of d.jobs)await paint(L,COL[c],D+f+'.webp',size);parentPort.postMessage('ok')});
// node garments.mjs bake : every product, front and back, every colour
export const RANGE={101:['tee',['black','white','grey','navy','coal','green','cream','stone']],102:['tee',['white','ash','black','lilac','sage'],3],103:['pocket',['cream','green','black','white']],104:['wide',['white','ash','cream','navy','black','olive']],201:['zip',['brown','green','black','ash','navy']],202:['crew',['green','grey','cream','black','navy','pink']],301:['hoodie',['brown','olive','black','red','orange','grey']],302:['hoodie',['ink','taupe','lime','mist','teal','lilac'],2],401:['pant',['black','grey','cream','pink','navy','olive']],402:['short',['grey','black','sage','cream']]};
const BACK={tee:'teeback',pocket:'teeback',wide:'wideback',zip:'zipback',crew:'crewback',hoodie:'hoodieback',pant:'pantback',short:'shortback'};
if(isMainThread&&process.argv[2]==='bake'){const only=process.argv.slice(3),J=[];for(const[id,[k,cs,seed=1]]of Object.entries(RANGE)){if(only.length&&!only.includes(id))continue;cs.forEach((c,q)=>{for(const b of[0,1])J.push({k:b?BACK[k]:k,seed:seed+b+q*4+id%100*7,jobs:[[c,`${id}-${c}${b?'-b':''}`,1000]]})})}
 const t=Date.now();await Promise.all(Array.from({length:8},async()=>{while(J.length){const j=J.shift();await new Promise(r=>{const w=new Worker(new URL(import.meta.url));w.once('error',e=>{console.log(j.k,e.message);r()});w.once('message',()=>{w.terminate();console.log(j.k,Date.now()-t);r()});w.postMessage(j)})}}))}
