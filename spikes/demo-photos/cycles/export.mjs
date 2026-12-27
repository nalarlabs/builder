// STUDIO=<folder with kit.js and sets/> uses the sets of another studio (reference/rebuilt-templates/photo-studio)
// node cycles/export.mjs <set>[,<set>...] [scene ...]   builds the scenes in a hidden browser and writes them to .cycles/<scene>/ for render.py
import {createRequire} from 'module';import fs from 'fs';import http from 'http';import path from 'path';import {build} from 'esbuild';
const dir=path.join(import.meta.dirname,'..'),{chromium}=createRequire(path.join(dir,'../../package.json'))('playwright');
const args=process.argv.slice(2),list=args.includes('--list'),[sets,...only]=args.filter(a=>a!=='--list'),studio=path.resolve(process.env.STUDIO||dir),OUT=path.join(studio,'.cycles');
// The labels were drawn with fonts that come with macOS. On other computers the nearest free font takes that name (npm packages, OFL licence).
const W=[400,500,600,700,800,900],F={'Didot':['bodoni-moda',W],'Bodoni 72':['bodoni-moda',W],'Avenir Next':['nunito-sans',W],'Futura':['jost',W],'Arial Rounded MT Bold':['nunito',[800,900]],'Superclarendon':['besley',W],'Hoefler Text':['eb-garamond',[400,500,600,700,800]],'Baskerville':['libre-baskerville',[400,700]],'American Typewriter':['bitter',W]};
// Nunito Sans is lighter than Avenir Next at the same number, so it steps up
const HEAVIER={'nunito-sans':{500:600,600:800,700:900,800:900}};
const near=(id,w)=>[HEAVIER[id]?.[w]??w,...[700,600,400]].map(x=>path.join(dir,`node_modules/@fontsource/${id}/files/${id}-latin-${x}-normal.woff2`)).find(f=>fs.existsSync(f));
const faces=Object.entries(F).flatMap(([n,[id,ws]])=>ws.map(w=>`@font-face{font-family:"${n}";font-weight:${w};src:${process.platform==='darwin'?`local("${n}"),`:''}url(/font/${id}/${w})}`)).join('')+(process.platform==='darwin'?'':'@font-face{font-family:"DIN Alternate";font-weight:400 900;src:local("Bahnschrift")}');
const use=Object.entries(F).flatMap(([n,[,ws]])=>ws.map(w=>[n,w]));
const bundles={};const srv=http.createServer((q,s)=>{const u=q.url;
 if(q.method==='POST'&&u.startsWith('/save/')){const f=path.join(OUT,...u.slice(6).split('/').map(x=>path.basename(x)));fs.mkdirSync(path.dirname(f),{recursive:true});q.pipe(fs.createWriteStream(f)).on('finish',()=>s.end());return}
 if(u.startsWith('/font/')){const [,,id,w]=u.split('/');return s.end(fs.readFileSync(near(path.basename(id),+w)))}
 if(u.startsWith('/b/')){s.setHeader('content-type','text/javascript');return s.end(bundles[u.slice(3)])}
 s.setHeader('content-type','text/html');s.end(`<!doctype html><meta charset=utf-8><style>${faces}</style><script src="/b/${u.slice(1)}"></script>`)}).listen(0,'127.0.0.1');await new Promise(r=>srv.once('listening',r));
const b=await chromium.launch(),jobs=[];
await Promise.all(sets.split(',').map(async set=>{bundles[set]=(await build({stdin:{contents:`import './cycles/hook.js';import ${JSON.stringify(path.join(studio,'sets',set+'.js').replaceAll('\\','/'))};import './cycles/page.js'`,resolveDir:dir},bundle:true,alias:{three:path.join(studio,'node_modules/three')},write:false,keepNames:true,logLevel:'warning'})).outputFiles[0].text}));
const open=async set=>{const p=await b.newPage();p.on('pageerror',e=>console.log(set,'PAGE ERROR',e.stack.slice(0,400)));await p.goto(`http://127.0.0.1:${srv.address().port}/${set}`);return p};
for(const set of sets.split(',')){const p=await open(set);for(const n of await p.evaluate(()=>names))if(!only.length||only.includes(n))jobs.push([set,n]);await p.close()}
// six scenes at a time: some cut and drop real cloth, which takes 10 to 20 s of processor time
await Promise.all(Array.from({length:6},async()=>{while(jobs.length){const [set,n]=jobs.shift(),t=Date.now(),p=await open(set);if(!list){fs.mkdirSync(path.join(OUT,n),{recursive:true});for(const f of fs.readdirSync(path.join(OUT,n)))fs.rmSync(path.join(OUT,n,f),{maxRetries:5})}
 try{await p.evaluate(u=>fonts(u),use);const r=await p.evaluate(([n,l])=>/^ref-turning-row-(looks|items|night|bags)/.test(n)?special(n,!l):dump(n,!l),[n,list]);console.log(n,JSON.stringify(r),((Date.now()-t)/1000).toFixed(1)+'s')}catch(e){console.log(n,'FAILED',e.message.slice(0,400));process.exitCode=1}await p.close()}}));
await b.close();srv.close();
