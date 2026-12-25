// [SKIP=id,id] node kit/cards.mjs [id ...] : (SKIP leaves unfinished sites out) takes the pictures for the list and writes templates.js from each sites/<id>/design.json
import {createRequire} from 'module';import fs from 'fs';import path from 'path';
const R=path.resolve(import.meta.dirname,'..'),q=createRequire(import.meta.url),{chromium}=q('playwright'),sharp=q('sharp');
const read=id=>JSON.parse(fs.readFileSync(`${R}/sites/${id}/design.json`,'utf8'));
// order on the page: design.json "order" (a number), then the name of the folder. A site without "group" in design.json is reported and left out.
const all=fs.readdirSync(R+'/sites').filter(id=>!(process.env.SKIP||"").split(",").includes(id)&&fs.existsSync(`${R}/sites/${id}/design.json`)&&fs.existsSync(`${R}/sites/${id}/index.html`)),order=id=>read(id).order??999,ORDER=all.filter(id=>read(id).group||(console.log('left out, no "group" in design.json:',id),false)).sort((a,b)=>order(a)-order(b)||(a<b?-1:1));
const ready=ORDER,want=process.argv.slice(2).length?process.argv.slice(2):ready;fs.mkdirSync(R+'/thumbs',{recursive:true});
const b=await chromium.launch(),todo=[...want.filter(id=>ready.includes(id))];
await Promise.all([1,2,3,4].map(async()=>{for(let id;id=todo.shift();){const p=await b.newPage({viewport:{width:1440,height:1080}});try{await p.goto(`http://localhost:${process.env.PORT||5200}/sites/${id}/index.html?original`);await p.waitForTimeout(1200);
 const h=await p.evaluate(async()=>{const h=document.documentElement.scrollHeight;for(let y=0;y<h;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,90))}scrollTo(0,0);await new Promise(r=>setTimeout(r,900));return h});
 const s=await p.screenshot({type:'png',fullPage:true,clip:{x:0,y:0,width:1440,height:Math.min(h,7000)}});await sharp(s).resize({width:760}).webp({quality:78}).toFile(`${R}/thumbs/${id}.webp`)}catch(e){console.log(id,e.message.split('\n')[0])}await p.close()}}));
const list=[];for(const id of ready){const d=JSON.parse(fs.readFileSync(`${R}/sites/${id}/design.json`,'utf8')),p=await b.newPage();await p.goto(`http://localhost:${process.env.PORT||5200}/sites/${id}/index.html?original`);const x=await p.evaluate(()=>({actions:SITE.actions,labels:Object.fromEntries(SITE.actions.map(a=>[a,Kit.ACTS[a].label]))}));await p.close();
 list.push({...d,id,...x,pages:['index','list','item','about','cart','done'].filter(f=>fs.existsSync(`${R}/sites/${id}/${f}.html`))})}
await b.close();fs.writeFileSync(R+'/templates.js','// written by kit/cards.mjs\nwindow.TEMPLATES='+JSON.stringify(list,null,1)+';\n');console.log(list.length+' templates: '+list.map(x=>x.id).join(' '));
