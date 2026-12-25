// node render.mjs <set> <draft|final> [scene ...]   e.g. node render.mjs beauty draft beauty-1 beauty-3
// Draft: half size, about 10 s each -> ../drafts. Final: full size, 1-2 min each -> ../final. One render at a time (a queue protects the laptop).
import {createRequire} from 'module';import fs from 'fs';import http from 'http';import path from 'path';import {execFileSync} from 'child_process';
const dir=import.meta.dirname;process.chdir(dir);for(const f of ['drafts','final'])fs.mkdirSync(path.join(dir,'..',f),{recursive:true});const {chromium}=createRequire(path.join(dir,'../../package.json'))('playwright');
const [,,set,mode='draft',...only]=process.argv,fin=mode=='final',N=fin?220:70,scale=fin?1:.5;
const js=path.join(dir,`.build-${set}.js`);execFileSync('npx',['esbuild',`sets/${set}.js`,'--bundle','--outfile='+js,'--log-level=warning'],{stdio:'inherit'});
const lock=path.join(dir,'.lock'),alive=p=>{try{process.kill(p,0);return true}catch{return false}};
const qdir=path.join(dir,'.queue');fs.mkdirSync(qdir,{recursive:true});let ticket;
// first come, first served: the oldest ticket whose program is still running goes next
async function take(){ticket=`${Date.now()}-${process.pid}`;fs.writeFileSync(path.join(qdir,ticket),'');for(;;){
 const first=fs.readdirSync(qdir).sort().find(t=>{if(alive(+t.split('-')[1]))return true;try{fs.unlinkSync(path.join(qdir,t))}catch{}return false});
 if(first===ticket){try{fs.writeFileSync(lock,String(process.pid),{flag:'wx'});return}catch{let o=NaN;try{o=+fs.readFileSync(lock,'utf8')}catch{};if(o&&!alive(o)){try{fs.unlinkSync(lock)}catch{}}}}
 await new Promise(r=>setTimeout(r,200))}}
const drop=()=>{try{if(ticket)fs.unlinkSync(path.join(qdir,ticket))}catch{}ticket=null;try{if(+fs.readFileSync(lock,'utf8')==process.pid)fs.unlinkSync(lock)}catch{}};process.on('exit',drop);for(const s of ['SIGINT','SIGTERM'])process.on(s,()=>process.exit(1));
const srv=http.createServer((q,s)=>{const a=q.url=='/b.js';s.setHeader('content-type',a?'text/javascript':'text/html');s.end(a?fs.readFileSync(js):'<!doctype html><meta charset=utf-8><body style="margin:0"><script src="/b.js"></script>')}).listen(0,'127.0.0.1');await new Promise(r=>srv.once('listening',r));
const b=await chromium.launch({headless:true,channel:'chromium',args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']});
async function shot(n,warm){const g=await b.newPage();g.on('console',m=>{if(m.type()=='error')console.log('ERR',m.text().slice(0,700))});g.on('pageerror',e=>console.log('PAGE ERROR',e.stack.slice(0,500)));
 try{await g.goto(`http://127.0.0.1:${srv.address().port}/`);const t=Date.now();await g.evaluate(([n,s])=>window.start(n,s),[n,warm?.1:scale]);let s=0;while(s<(warm?2:N)&&Date.now()-t<(warm?20:300)*1000){await new Promise(r=>setTimeout(r,250));s=await g.evaluate(()=>p.samples)}
 const d=await g.evaluate(()=>finish());if(!warm){const f=path.join(dir,'..',fin?'final':'drafts',n+'.png');fs.writeFileSync(f,Buffer.from(d.png.split(',')[1],'base64'));console.log(`${n}: ${Math.round(s)} samples, ${((Date.now()-t)/1000).toFixed(0)}s${s<N?' (TOO FEW SAMPLES)':''}${d.black>1?` WARNING ${d.black.toFixed(1)}% pure black`:''} -> ${path.relative(path.join(dir,'..'),f)}`)}}catch(e){console.log(n,'FAILED',e.message.slice(0,400))}await g.close()}
const pg=await b.newPage();pg.on('pageerror',e=>console.log('PAGE ERROR',e.stack.slice(0,500)));await pg.goto(`http://127.0.0.1:${srv.address().port}/`);const all=await pg.evaluate(()=>window.names||[]);await pg.close();
const list=only.length?only:all;const bad=list.filter(n=>!all.includes(n));if(bad.length)console.log('Unknown scenes:',bad.join(', '),'known:',all.join(', '));
// the first scene of a browser can come out black, so a throwaway one goes first. The queue is given back between scenes.
await take();await shot(all[0],true);drop();for(const n of list.filter(n=>all.includes(n))){await take();await shot(n);drop()}
await b.close();srv.close();
