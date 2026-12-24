// node src/photos.cjs drafts|final : cuts the studio pictures into the pictures of this page
const s=require('sharp'),R=__dirname+'/../../..',dirOf=n=>{const f=R+'/final/ref-amber-shelf-'+n+'-wide.png';return (process.argv[2]||'final')==='final'||require('fs').existsSync(f)?f:R+'/drafts/ref-amber-shelf-'+n+'-wide.png'},O=__dirname+'/../photos/';
(async()=>{const q={quality:82},big=async n=>s(await s(dirOf(n)).resize(1620,1080).removeAlpha().png().toBuffer());
const cut=async(n,o,x,y,w,h,W)=>(await big(n)).extract({left:x,top:y,width:w,height:h}).resize({width:W||w}).webp(q).toFile(O+o+'.webp');
// products: divide by the table colour so the paper is pure white and can be multiplied over any panel
const raw=await(await big('items')).raw().toBuffer({resolveWithObject:true}),d=raw.data,W=1620;const at=(x,y)=>[0,1,2].map(c=>d[(y*W+x)*3+c]);
const P=async(cx,cy)=>{const S=540,x0=cx*540,y0=cy*540,buf=Buffer.alloc(S*S*3),c=[at(x0+530,y0+12),at(x0+530,y0+528),at(x0+12,y0+12)].reduce((a,v)=>a.map((z,i)=>z+v[i]/3),[0,0,0]);for(let y=0;y<S;y++)for(let x=0;x<S;x++)for(let k=0;k<3;k++){const v=d[((y+y0)*W+x+x0)*3+k]/c[k]*255*1.015;buf[(y*S+x)*3+k]=v>250?255:v}
 // fade the edges to white so no frame shows
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){const e=Math.min(x,y,S-1-x,S-1-y);if(e<14)for(let k=0;k<3;k++){const i=(y*S+x)*3+k;buf[i]=255-(255-buf[i])*e/14}}return s(buf,{raw:{width:S,height:S,channels:3}}).png().toBuffer()};
const N={pump:[0,0],jar:[1,0],tall:[2,0],drop:[0,1],cream:[1,1],rice:[2,1]},B={};for(const k in N){B[k]=await P(...N[k]);const t=await s(B[k]).trim({background:'#fff',threshold:30}).toBuffer({resolveWithObject:true}),l=-t.info.trimOffsetLeft,u=-t.info.trimOffsetTop,w=500,h=530,big=await s({create:{width:1000,height:1000,channels:3,background:'#fff'}}).composite([{input:B[k],left:230,top:230}]).png().toBuffer();await s(big).extract({left:Math.max(0,Math.round(230+l+t.info.width/2-w/2)),top:Math.max(0,Math.round(230+u+t.info.height/2-h/2)),width:w,height:h}).webp({quality:90}).toFile(O+'p-'+k+'.webp')}
const set=async(o,l)=>s({create:{width:760,height:810,channels:3,background:'#fff'}}).composite(await Promise.all(l.map(async([k,x,y,w])=>({input:await s(B[k]).resize(w).toBuffer(),left:x,top:y,blend:'multiply'})))).webp({quality:88}).toFile(O+o+'.webp');
await set('p-pair',[['pump',-30+40,110,560],['cream',250,280,500]]);await set('p-pair2',[['drop',10,120,540],['jar',250,270,500]]);await set('p-four',[['drop',20,20,360],['cream',370,40,370],['rice',20,420,360],['pump',370,420,360]]);await set('p-gift',[['tall',-0+0,60,520],['drop',230,20,500],['cream',160,400,400]]);
{const turn=async(k,w,a)=>s(await s(B[k]).resize(w,null,{kernel:'lanczos3'}).png().toBuffer()).rotate(a,{background:'#fff'}).png().toBuffer();await s({create:{width:1620,height:1012,channels:3,background:'#fff'}}).composite([{input:await turn('tall',620,24),left:300,top:60,blend:'multiply'},{input:await turn('pump',700,30),left:520,top:60,blend:'multiply'},{input:await turn('cream',400,-12),left:400,top:500,blend:'multiply'}]).webp(q).toFile(O+'shelf.webp')}
await (await big('items')).webp(q).toFile(O+'table.webp');
// cut-outs from blue
const cutout=async(o,x,y,w,h,W)=>{const r=await(await big('cut')).extract({left:x,top:y,width:w,height:h}).raw().toBuffer(),b=Buffer.alloc(w*h*4);const a=new Float32Array(w*h);for(let i=0;i<w*h;i++){const[R,G,Bl]=[r[i*3],r[i*3+1],r[i*3+2]],k=Bl-Math.max(R,G);a[i]=Math.max(0,Math.min(1,(46-k)/42));const lum=R+G;if(lum<34)a[i]=0;b[i*4]=R;b[i*4+1]=G;b[i*4+2]=Math.min(Bl,Math.max(R,G)*(o==='leaf'?.6:.82));b[i*4+3]=0}
 for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){let m=1;for(const[dx,dy]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const X=xx+dx,Y=yy+dy;m=Math.min(m,X<0||Y<0||X>=w||Y>=h?0:a[Y*w+X])}b[(yy*w+xx)*4+3]=m*255}
 await s(b,{raw:{width:w,height:h,channels:4}}).trim({threshold:4}).webp({quality:88,alphaQuality:90}).toFile(O+o+'.webp')};
await cutout('smear-red',10,20,708,980);await cutout('smear-tan',722,20,550,1050);await cutout('peel',1340,40,275,520);await cutout('leaf',1370,640,240,400);
await cut('lilac','foot',0,0,1620,1080);
// opening: a little deeper, so white words stand on it
const deep=async(o,x,y,w,h,W,m,mir)=>{let p=s(await(await big('hero')).modulate(m).png().toBuffer()).extract({left:x,top:y,width:w,height:h}).resize({width:W});if(mir)p=s(await p.png().toBuffer()).flop();await p.webp(q).toFile(O+o+'.webp')};
await deep('hero',0,0,1620,1080,1620,{brightness:.92});await deep('hero2',640,420,900,600,1500,{brightness:.88,saturation:1.05});await deep('halfc',120,120,620,830,806,{brightness:.86,hue:9,saturation:1.05},true);await cut('hello','hello',0,0,1620,1080);await cut('hello','pills',40,150,1540,780);await cut('hello','hello-b2',500,470,820,597,1240);await cut('hello','hello-b',690,500,440,560);await cut('hello','hello-a',250,600,560,375);
{const b=await(await big('still')).png().toBuffer();await s(b).extract({left:395,top:0,width:826,height:1080}).webp(q).toFile(O+'still.webp')}
// ingredient pictures for the round frames
{const n=[['rice','orange','cucumber','coconut'],['tea','petals','oat','aloe']],b=await(await big('bits')).linear(1.07,0).png().toBuffer();for(let r=0;r<2;r++)for(let c=0;c<4;c++)await s(b).extract({left:c*405,top:r?620:58,width:405,height:405}).webp(q).toFile(O+'i-'+n[r][c]+'.webp')}
await cut('halves','halfa',0,0,806,1080);await cut('halves','halfb',814,0,806,1080);
await cut('pair','offer',0,0,806,1080);await cut('pair','blob',814,170,806,790,1000);await cut('pair','drop',816,462,400,523,420);
const fs=require('fs');
// smears on paper for the journal
const paper=await s({create:{width:1240,height:890,channels:3,background:'#e7d9c4'}}).png().toBuffer(),sm=async(f,w,r)=>s(O+f).resize({width:w}).rotate(r,{background:'#0000'}).png().toBuffer();const sh=async b=>s(b).ensureAlpha().linear([0,0,0,.4],[70,45,20,0]).blur(9).png().toBuffer();
const a1=await sm('smear-tan.webp',430,52),a2=await sm('smear-red.webp',360,-20);const fit=async b=>s(b).resize({width:800,height:800,fit:'inside'}).toBuffer();const f1=await fit(a1),f2=await fit(a2);
await s(paper).composite([{input:await sh(f1),left:52,top:66},{input:f1,left:40,top:40},{input:await sh(f2),left:602,top:176},{input:f2,left:590,top:150}]).webp(q).toFile(O+'tex.webp');console.log('ok')})()
