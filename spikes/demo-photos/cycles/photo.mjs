// node cycles/photo.mjs <set>[,<set>...] [scene ...] [--final] [--out <folder>]     one command from scene code to picture, on Windows, Mac or Linux
// Builds the scenes, lists what sinks into each other, renders, and puts old and new side by side. Without --final: small and quick, to judge.
// Sets that only exist in reference/rebuilt-templates/photo-studio are found there. BLENDER=<path> if Blender is not in its usual place.
import {spawn,spawnSync} from 'child_process';import fs from 'fs';import path from 'path';
const dir=path.join(import.meta.dirname,'..'),a=process.argv.slice(2),final=a.includes('--final'),oi=a.indexOf('--out'),outArg=oi<0?null:a[oi+1],[sets,...only]=a.filter((x,i)=>!x.startsWith('--')&&(oi<0||i!==oi+1));
if(!sets){console.log(fs.readFileSync(import.meta.filename,'utf8').split('\n').slice(0,3).join('\n'));process.exit(1)}
const other=path.join(dir,'../../reference/rebuilt-templates/photo-studio'),has=(d,s)=>fs.existsSync(path.join(d,'sets',s+'.js')),L=sets.split(','),studio=process.env.STUDIO?path.resolve(process.env.STUDIO):L.every(s=>has(dir,s))?dir:L.every(s=>has(other,s))?other:null;
if(!studio){console.log('No such set in spikes/demo-photos/sets or photo-studio/sets, or the sets are in different places:',sets);process.exit(1)}
if(!fs.existsSync(path.join(studio,'node_modules/three'))){console.log('First run: npm install   in',studio);process.exit(1)}
const works=p=>{try{return spawnSync(p,['--version'],{encoding:'utf8'}).stdout?.startsWith('Blender')}catch{return false}},W='C:/Program Files/Blender Foundation';
const blender=[process.env.BLENDER,'blender',...(fs.existsSync(W)?fs.readdirSync(W).sort((x,y)=>y.localeCompare(x,'en',{numeric:true})).map(v=>`${W}/${v}/blender.exe`):[]),'/Applications/Blender.app/Contents/MacOS/Blender','/snap/bin/blender'].filter(Boolean).find(works);
if(!blender){console.log('Blender not found. Install 4.3 or newer from blender.org, or set BLENDER=<path>.');process.exit(1)}
const out=path.resolve(outArg||path.join(studio,'.cycles',final?'final':'draft')),ref=process.env.REF||(studio===dir?path.join(dir,'../../packages/templates/assets/demo'):path.join(other,'../photo-library')),env={...process.env,STUDIO:studio,REF:ref};
const run=(cmd,args)=>new Promise(r=>{const p=spawn(cmd,args,{cwd:dir,env});let t='';p.stdout.on('data',d=>t+=d);p.stderr.on('data',d=>t+=d);p.on('error',e=>r({code:1,t:String(e)}));p.on('close',code=>r({code,t}))});
const pick=(t,re)=>t.split(/\r?\n/).filter(l=>re.test(l)).join('\n');
const e=await run('node',['cycles/export.mjs',sets,...only]),names=[...e.t.matchAll(/^(\S+) \{"meshes"/gm)].map(m=>m[1]);console.log(pick(e.t,/FAILED|ERROR|Error/)||`1. built: ${names.join(' ')||'nothing'}`);if(!names.length)process.exit(1);
const B=['-b','--factory-startup','-P'];
const [c,r]=await Promise.all([run(blender,[...B,'cycles/collide.py','--',path.join(studio,'.cycles/sinks.json'),...names]),run(blender,[...B,'cycles/render.py','--',out,...(final?['192','100']:['48','40']),...names])]);
console.log('2. what sinks in or floats (scene units; under 0.01 is nothing):\n'+(pick(c.t,/sink |gap |things|settled|apart|Error/)||c.t.slice(-600)));
console.log('3. rendered:\n'+(pick(r.t,/^DONE|FAILED|Error/)||r.t.slice(-600)));
const sheet=path.join(out,'old-new.jpg'),s=await run(process.platform==='win32'?'python':'python3',['cycles/compare.py',sheet,'420',ref,out,...names]);console.log(s.code?'4. no sheet: pip install opencv-python-headless numpy':`4. look at every pair, close up: ${sheet}`);
if(c.code||r.code||/FAILED/.test(r.t+e.t))process.exitCode=1;
