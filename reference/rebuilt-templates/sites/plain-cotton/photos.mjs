// node photos.mjs : crops the studio pictures (../../final, or ../../drafts while waiting) and lays out the opening pictures from our own cut-outs
import {createRequire} from 'module';import fs from 'fs';const sharp=createRequire(import.meta.url)('sharp'),D=import.meta.dirname+'/photos/',R=import.meta.dirname+'/../../';
const src=n=>[`${R}final/${n}.png`,`${R}drafts/${n}.png`].find(f=>fs.existsSync(f));
// crop given as parts of the picture: x,y,w,h
async function cut(n,out,[x,y,w,h],W,mod){const f=src(n);if(!f)return console.log('no picture yet:',n);const m=await sharp(f).metadata();let i=sharp(f).extract({left:Math.round(x*m.width),top:Math.round(y*m.height),width:Math.round(w*m.width),height:Math.round(h*m.height)});if(mod)i=i.modulate(mod);await i.resize({width:W}).webp({quality:80}).toFile(D+out+'.webp');console.log(out,f.includes('drafts')?'DRAFT':'')}
const X=1620,Y=1080;
// first opening picture: photo by Ant Rozetsky on Unsplash, https://unsplash.com/photos/xgjo4iyXLQw (Unsplash licence)
{const b=Buffer.from(await(await fetch('https://images.unsplash.com/photo-1600681276877-a173a61be534?fm=jpg&q=90&w=2700')).arrayBuffer()),m=await sharp(b).metadata();
for(const[out,[x,y,w,h],W]of[['sofa',[0,.06,1,.6815],1600],['sofa-m',[.287,0,.6424,1],900]])await sharp(b).extract({left:Math.round(x*m.width),top:Math.round(y*m.height),width:Math.round(w*m.width),height:Math.round(h*m.height)}).resize({width:W}).webp({quality:82}).toFile(D+out+'.webp')}
await cut('ref-plain-cotton-1','mill',[0,.09,1,.809],960);await cut('ref-plain-cotton-2','dye',[0,.09,1,.809],960);await cut('ref-plain-cotton-3','sew',[0,.09,1,.809],960);
await cut('ref-plain-cotton-cut-wide','cut',[0,0,1,1],1400);await cut('ref-plain-cotton-mill-wide','loom',[0,.1,1,.8],1600);await cut('ref-plain-cotton-mill-wide','loom-full',[0,0,1,1],1400);
// laid-out pictures: ground colour and a row of garments
async function lay(out,W,H,bg,list){const L=[];for(const[f,x,y,s,r=0]of list){let b=sharp(D+f+'.webp').resize({width:Math.round(s*W)});if(r)b=sharp(await b.png().toBuffer()).rotate(r,{background:{r:0,g:0,b:0,alpha:0}});const{data,info}=await b.png().toBuffer({resolveWithObject:true});let l=Math.round(x*W-info.width/2),t=Math.round(y*H-info.height/2);const a=Math.max(0,-l),c=Math.max(0,-t),w=Math.min(info.width-a,W-Math.max(0,l)),h=Math.min(info.height-c,H-Math.max(0,t));if(w<2||h<2)continue;L.push({input:await sharp(data).extract({left:a,top:c,width:w,height:h}).toBuffer(),left:Math.max(0,l),top:Math.max(0,t)})}
 await sharp({create:{width:W,height:H,channels:3,background:bg}}).composite(L).webp({quality:82}).toFile(D+out+'.webp');console.log(out)}
const tees=['101-stone','101-white','101-grey','101-green','101-navy','101-cream','101-black'];
await lay('row-tees',1600,726,'#b9a68c',tees.map((t,i)=>[t,.03+i*.157,.60,.40,-7+i*2.4]));
await lay('row-tees-m',900,935,'#b9a68c',['101-white','101-green','101-stone','101-navy'].map((t,i)=>[t,.28+(i%2)*.46,.24+(i/2|0)*.5,.78,-6+i*4]));
await lay('row-hoods',1600,726,'#cfd3d0',['302-ink','302-mist','302-lime','302-teal','302-taupe','302-lilac'].map((t,i)=>[t,.07+i*.172,.62,.42,(i%2?4:-4)]));
await lay('row-hoods-m',900,935,'#cfd3d0',['302-lime','302-ink','302-mist','302-teal'].map((t,i)=>[t,.27+(i%2)*.47,.25+(i/2|0)*.5,.74,(i%2?4:-4)]));
await lay('row-sets',1600,726,'#8f3f22',[['401-cream',.16,.62,.40,-6],['301-olive',.38,.56,.44,4],['401-grey',.62,.62,.40,5],['202-cream',.85,.55,.42,-5]]);
await lay('row-sets-m',900,935,'#8f3f22',[['202-cream',.30,.32,.86,-6],['401-grey',.72,.64,.78,6]]);
// close pictures of the cloth for the samples form
for(const[f,o]of[['101-white-b','fab-jersey'],['102-lilac-b','fab-light'],['101-cream-b','fab-slub'],['202-green-b','fab-fleece'],['301-brown-b','fab-terry'],['302-lime-b','fab-recycled']])await sharp(D+f+'.webp').extract({left:395,top:460,width:220,height:220}).flatten({background:'#d2d2d2'}).resize(440,440).sharpen(1).webp({quality:82}).toFile(D+o+'.webp');
