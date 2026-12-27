// node photos.mjs [sets|cards|crops] (cards k-men = only that card) : builds the pictures of this site from the cut-outs (garments.mjs), our plain-cotton study and the finished studio pictures.
import {createRequire} from 'module';import fs from 'fs';const sharp=createRequire(import.meta.url)('sharp'),D=import.meta.dirname+'/photos/',PC=import.meta.dirname+'/../plain-cotton/photos/',F=import.meta.dirname+'/../../final/',M=process.env.MATS;
const src=f=>fs.existsSync(D+f+'.webp')?D+f+'.webp':PC+f+'.webp';
// pieces: [file, middle x, middle y, width, turn] in parts of the picture width/height
const layer=async(w,h,P)=>{const o=[];for(const[f,x,y,s,r=0]of P){const b=await sharp(src(f)).resize({width:Math.round(s*w)}).rotate(r,{background:{r:0,g:0,b:0,alpha:0}}).png().toBuffer(),m=await sharp(b).metadata();o.push(await clip(b,m,Math.round(x*w-m.width/2),Math.round(y*h-m.height/2),w,h))}return o};
const clip=async(b,m,l,t,w,h)=>{const L=Math.max(0,-l),T=Math.max(0,-t),W=Math.min(m.width-L,w-Math.max(0,l)),H=Math.min(m.height-T,h-Math.max(0,t));return{input:await sharp(b).extract({left:L,top:T,width:W,height:H}).toBuffer(),left:Math.max(0,l),top:Math.max(0,t)}};
const clear=async(out,w,h,P)=>sharp({create:{width:w,height:h,channels:4,background:{r:0,g:0,b:0,alpha:0}}}).composite(await layer(w,h,P)).webp({quality:82,alphaQuality:90}).toFile(D+out+'.webp');
const glow=(w,h,c1,c2)=>Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><radialGradient id="a" cx=".62" cy=".28" r="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#a)"/></svg>`);
const bars=(w,h,k=.34)=>Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${w*.014}"/></filter></defs><rect width="100%" height="100%" fill="#fff"/><g fill="#6b5a55" fill-opacity="${k}" filter="url(#b)" transform="rotate(-24 ${w/2} ${h/2})"><rect x="${-w}" y="${-h*.3}" width="${w*3}" height="${h*.34}"/><rect x="${-w}" y="${h*.44}" width="${w*3}" height="${h*.055}"/><rect x="${-w}" y="${h*.93}" width="${w*3}" height="${h*.6}"/><rect x="${w*.36}" y="${-h}" width="${w*.05}" height="${h*3}"/></g></svg>`);
const card=async(out,w,h,[a,b],P,shade)=>{if(process.argv[3]&&process.argv[3]!==out)return;const base=await sharp(glow(w,h,a,b)).composite(await layer(w,h,P)).png().toBuffer();return sharp(base).composite(shade?[{input:await sharp(bars(w*1.3|0,h*1.3|0,shade)).extract({left:w*.15|0,top:h*.15|0,width:w,height:h}).toBuffer(),blend:'multiply'}]:[]).webp({quality:82}).toFile(D+out+'.webp')};
const what=process.argv[2]||'sets';
if(what==='sets'){
 await clear('set-carbon',1000,1000,[['hip-carbon',.33,.30,.52,-24],['high-carbon',.70,.27,.50,14],['shortie-carbon',.30,.70,.52,-8],['low-carbon',.66,.56,.50,10],['scoop-carbon',.67,.80,.46,-12]]);
 await clear('set-mixed',1000,1000,[['hip-red',.33,.30,.52,-24],['high-navy',.70,.27,.50,14],['shortie-blush',.30,.70,.52,-8],['low-cocoa',.66,.56,.50,10],['scoop-white',.67,.80,.46,-12]]);
 await clear('box-mixed',1000,1000,[['high-carbon',.25,.26,.46,-12],['vest-white',.70,.33,.56,8],['shortie-rust',.27,.66,.46,-14],['high-blush',.52,.56,.42,10],['low-red',.28,.85,.44,-6],['scoop-carbon',.72,.80,.48,-16]]);
 await clear('box-calm',1000,1000,[['high-blush',.25,.26,.46,-12],['vest-carbon',.70,.33,.56,8],['shortie-cocoa',.27,.66,.46,-14],['high-carbon',.52,.56,.42,10],['low-blush',.28,.85,.44,-6],['triangle-rust',.72,.80,.48,-16]]);
 for(const[a,b]of[['104-cream','tee-cream'],['104-navy','tee-navy'],['104-black','tee-carbon'],['402-black','short-carbon'],['402-cream','short-cream'],['401-cream','pant-cream'],['401-black','pant-carbon'],['401-olive','pant-olive'],['202-cream','crew-cream'],['202-navy','crew-navy']])fs.copyFileSync(PC+a+'.webp',D+b+'.webp');
}
if(what==='cards'){const cream=['#f7efdc','#e6d8b8'],W=800,H=1064;
 await card('k-underwear',W,H,cream,[['high-cocoa',.52,.30,.78,5],['hip-red',.47,.70,.80,-7]]);
 await card('k-bras',W,H,cream,[['triangle-navy',.5,.28,.82,-5],['scoop-navy',.52,.72,.80,5]]);
 await card('k-lounge',W,H,cream,[['crew-cream',.46,.33,1.02,-6],['short-cream',.60,.76,.82,8]]);
 await card('k-men',W,H,cream,[['tee-carbon',.5,.31,.90,4],['boxer-carbon',.5,.73,.70,-5]]);
 await card('k-all',W,H,cream,[['vest-white',.30,.27,.72,-10],['triangle-blush',.72,.30,.66,12],['shortie-rust',.33,.72,.66,-9],['high-navy',.72,.70,.62,10]]);
 await card('d-bras',W,H,['#d9a07c','#b3683f'],[['triangle-rust',.50,.30,.92,-10],['scoop-cocoa',.52,.73,.86,8]],.42);
 await card('d-men',W,H,['#f3e8cd','#dcc99d'],[['boxer-carbon',.47,.30,.86,-6],['boxer-grey',.55,.73,.84,9]],.18);
 await card('d-under',W,H,['#6d4a33','#38241a'],[['shortie-rust',.5,.30,.92,-6],['high-red',.52,.71,.84,7]],.40);
 await card('s-tee',900,900,['#eadfcf','#cfbfa8'],[['tee-cream',.47,.46,1.0,-12],['short-carbon',.74,.80,.8,14]],.38);
 await card('s-red',900,900,['#e4b7a4','#c98a72'],[['high-red',.36,.42,.66,-12],['low-red',.70,.72,.62,14]],.36);
 await card('s-navy',900,900,['#c9d2e4','#9fafd0'],[['scoop-navy',.48,.38,.80,-9],['hip-navy',.56,.78,.72,8]],.30);}
if(what==='crops'){const crop=(f,out,x,y,w,h,W)=>fs.existsSync(F+f+'.png')?sharp(F+f+'.png').extract({left:x,top:y,width:w,height:h}).resize({width:W}).webp({quality:82}).toFile(D+out+'.webp'):console.log('missing',f);
 const b='ref-red-balloon-';for(const c of JSON.parse(process.env.CROPS||'[]'))await crop(b+c[0],...c.slice(1));
 for(const k of['rock','grass','sky'])if(M)await sharp(M+'/mat-'+k+'.jpg').resize({width:640}).webp({quality:80}).toFile(D+'mat-'+k+'.webp');if(M)await sharp(M+'/mat-sky.jpg').resize({width:900}).webp({quality:80}).toFile(D+'mat-sky.webp');
 // fit help on phones: the board with the whole tape roll. The block beside it is painted out with the plain backdrop, so nothing is cut in half
 {const f=F+b+'fit-wide.png',{data:A,info:i}=await sharp(f).removeAlpha().raw().toBuffer({resolveWithObject:true}),W=i.width,O=Buffer.from(A);
  // every row of the block takes the colour of the shadow just left of it, with the grain of the picture
  for(let y=640;y<886;y++){const x0=Math.round(901+Math.max(0,757-y)*.58);if(x0>958)continue;const c=[0,1,2].map(k=>{let s=0;for(let a=-2;a<3;a++)for(let q=1;q<7;q++)s+=O[((y+a)*W+x0-q)*3+k];return s/30});
   for(let x=x0;x<960;x++){const g=(O[((y-330)*W+x)*3]-(O[((y-330)*W+x-3)*3]+O[((y-330)*W+x+3)*3])/2)*.6,t=Math.min(1,(x-x0)/6);for(let k=0;k<3;k++)A[(y*W+x)*3+k]=Math.round(O[(y*W+x0-1)*3+k]*(1-t)+c[k]*t+g)}}
  await sharp(A,{raw:{width:W,height:i.height,channels:3}}).extract({left:4,top:100,width:946,height:980}).webp({quality:84}).toFile(D+'fit-phone.webp')}
 // the opening: wipe the tiny bright specks the lamp leaves on the wall, take the grainy lamp spots off the big balloon and paint one soft window highlight higher up, clear of the heading
 {const f=F+b+'hero-wide.png',{data:A,info:i}=await sharp(f).removeAlpha().raw().toBuffer({resolveWithObject:true}),N=await sharp(f).removeAlpha().median(7).raw().toBuffer(),W=i.width;
  for(let y=0;y<720;y++)for(let x=0;x<W;x++){const o=(y*W+x)*3;if(A[o+1]-N[o+1]>22)for(let k=0;k<3;k++)A[o+k]=N[o+k]}
  // each spot (middle x, middle y, half width, half height) is filled in smoothly from the balloon around it
  for(const[cx,cy,rx,ry]of[[1215,392,84,62],[1349,403,34,34],[1214,534,56,30],[1053,541,16,16],[1357,542,14,14],[1270,531,14,14]]){const w=rx*2+1,h=ry*2+1,G=new Float32Array(w*h*3),In=new Uint8Array(w*h);
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){In[y*w+x]=((x-rx)/rx)**2+((y-ry)/ry)**2<.97&&x&&y&&x<w-1&&y<h-1?1:0;for(let k=0;k<3;k++)G[(y*w+x)*3+k]=A[((cy-ry+y)*W+cx-rx+x)*3+k]}
   for(let k=0;k<3;k++){let s=0,n=0;for(let j=0;j<w*h;j++)if(!In[j]){s+=G[j*3+k];n++}for(let j=0;j<w*h;j++)if(In[j])G[j*3+k]=s/n}
   for(let t=0;t<1500;t++)for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const j=y*w+x;if(In[j])for(let k=0;k<3;k++){const v=(G[(j-1)*3+k]+G[(j+1)*3+k]+G[(j-w)*3+k]+G[(j+w)*3+k])/4;G[j*3+k]+=(v-G[j*3+k])*1.85}}
   for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(In[y*w+x])for(let k=0;k<3;k++)A[((cy-ry+y)*W+cx-rx+x)*3+k]=Math.round(G[(y*w+x)*3+k])}
  // light: the big balloon, the floor and the dark right side get more lamp. Only red parts change, the cloth keeps its colour
  const st=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)},up=(v,k)=>255*(1-(1-v/255)**k);
  for(let y=0;y<i.height;y++)for(let x=0;x<W;x++){const o=(y*W+x)*3,r=A[o],m=Math.max(A[o+1],A[o+2]),red=st(.35,.6,(r-m)/Math.max(r,1));if(!red)continue;
   const dx=(x-1275)/264,dy=(y-469)/266,d=Math.hypot(dx,dy),ball=1-st(.985,1.005,d);
   // the cushion and the folded pile stand in front of the floor and stay as they are
   const front=Math.max(st(140,148,x)*(1-st(786,794,x))*(1-st(-3,3,y-1004+(x-150)*.019)),st(757,763,x)*(1-st(1150,1160,x))*st(892,902,y)*(1-st(980,990,y))),floor=st(800,840,y)*(1-front),wall=st(960,1250,x)*st(560,800,y)*(1-floor)*(1-ball)*(1-front);
   const near=Math.max(0,1-Math.hypot(dx+.22,dy+.3)/1.25),lit=.32+.62*near,k=1+red*(ball*lit+floor*.6+wall*.6);A[o]=Math.round(up(r,k));const s=1+(k-1)*.55+ball*red*near*.9;A[o+1]=Math.round(up(A[o+1],s));A[o+2]=Math.round(up(A[o+2],s))}
  const shine=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${i.height}"><defs><filter id="a" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="26"/></filter><filter id="b" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="8"/></filter><linearGradient id="g" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#ffd9d6" stop-opacity=".5"/><stop offset="1" stop-color="#fff3f0" stop-opacity=".92"/></linearGradient></defs><ellipse cx="1206" cy="312" rx="110" ry="62" fill="#ff6a62" fill-opacity=".5" filter="url(#a)" transform="rotate(-14 1206 312)"/><path d="M1146 283Q1196 248 1258 243L1266 309Q1208 314 1164 341Z" fill="url(#g)" filter="url(#b)"/></svg>`);
  await sharp(await sharp(A,{raw:{width:W,height:i.height,channels:3}}).composite([{input:shine,blend:'screen'}]).png().toBuffer()).resize({width:1600}).webp({quality:86}).toFile(D+'hero.webp')}}
