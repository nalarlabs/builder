// [SKIP=id,id] node kit/publish.mjs [folder] : makes the clean copy that goes online (default: .public). Only files visitors need are copied.
// Names, links and pictures of the sites we studied live only in .captures/ and shots/, which are never copied.
import fs from 'fs';import path from 'path';
const R=path.resolve(import.meta.dirname,'..'),O=path.resolve(process.argv[2]||R+'/.public'),skip=(process.env.SKIP||'').split(',');
if(fs.existsSync(O)){if(!fs.existsSync(O+'/.made-by-publish'))throw Error('not made by this script, so not replaced: '+O);
 for(const f of fs.readdirSync(O))if(f!=='.vercel')fs.rmSync(path.join(O,f),{recursive:true})}
fs.mkdirSync(O+'/kit',{recursive:true});fs.writeFileSync(O+'/.made-by-publish','');
const w=globalThis.window={};new Function('window',fs.readFileSync(R+'/templates.js','utf8'))(w);const T=w.TEMPLATES.filter(t=>!skip.includes(t.id));
const bad=[],esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
for(const f of ['index.html','list.js','ui.css','view.html','view.js'])fs.copyFileSync(`${R}/${f}`,`${O}/${f}`);
for(const f of ['kit.js','kit.css','palettes.js'])fs.copyFileSync(`${R}/kit/${f}`,`${O}/kit/${f}`);
fs.mkdirSync(O+'/thumbs');const out=[],KEEP=['id','name','kind','group','fits','oneLine','feeling','voice','style','tags','actions','labels','pages','fonts','added'];
for(const t of T){const from=`${R}/sites/${t.id}`,s=t.id,to=`${O}/sites/${s}`;fs.mkdirSync(to,{recursive:true});
 const files=fs.readdirSync(from).filter(f=>/\.(html|css|js)$/.test(f));for(const f of files){fs.copyFileSync(`${from}/${f}`,`${to}/${f}`)}
 for(const d of fs.readdirSync(from,{withFileTypes:true}))if(d.isDirectory()&&!d.name.startsWith('.')&&d.name!=='photo-src')fs.cpSync(`${from}/${d.name}`,`${to}/${d.name}`,{recursive:true,filter:p=>fs.statSync(p).isDirectory()||/\.(webp|jpg|png|svg|woff2|avif)$/.test(p)});
 fs.copyFileSync(`${R}/thumbs/${t.id}.webp`,`${O}/thumbs/${s}.webp`);out.push(Object.fromEntries(KEEP.filter(k=>k in t).map(k=>[k,t[k]])))}
fs.writeFileSync(O+'/templates.js','window.TEMPLATES='+JSON.stringify(out)+';\n');
fs.writeFileSync(O+'/robots.txt','User-agent: *\nDisallow: /\n');
fs.writeFileSync(O+'/vercel.json',JSON.stringify({headers:[{source:'/(.*)',headers:[{key:'X-Robots-Tag',value:'noindex, nofollow'},{key:'X-Content-Type-Options',value:'nosniff'}]},{source:'/(.*).(webp|jpg|png|woff2)',headers:[{key:'Cache-Control',value:'public, max-age=86400'}]}]},null,1));
// last look: no address of a studied site may be left, in words or in file names. The list comes from this computer's own .captures/ (names.txt: extra names, one per line)
const C=R+'/.captures',seen=new Set(['/Users/']);if(fs.existsSync(C)){for(const d of fs.readdirSync(C)){const f=`${C}/${d}/info.json`;if(fs.existsSync(f)){const h=String(JSON.parse(fs.readFileSync(f,'utf8')).url||'').replace(/^https?:\/\/(www\.)?/,'').split('/')[0];if(h){seen.add(h);const w=h.split('.')[0];if(w.length>8)seen.add(w)}}}
 if(fs.existsSync(C+'/names.txt'))for(const n of fs.readFileSync(C+'/names.txt','utf8').split('\n'))if(n.trim())seen.add(n.trim())}
const pat=new RegExp([...seen].map(esc).join('|'),'gi');console.log(`looking for ${seen.size} names`);
let n=0,size=0;const walk=d=>{for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,f.name);if(f.name==='.vercel')continue;if(f.isDirectory()){walk(p);continue}n++;size+=fs.statSync(p).size;const rel=path.relative(O,p);if(pat.test(rel))bad.push('file name: '+rel);pat.lastIndex=0;
 if(/\.(html|js|css|json)$/.test(f.name)){const x=fs.readFileSync(p,'utf8');for(const m of x.matchAll(pat))bad.push(`${rel}: ${x.slice(Math.max(0,m.index-40),m.index+m[0].length+40).replace(/\s+/g,' ')}`)}}};walk(O);
console.log(`${out.length} templates, ${n} files, ${(size/1e6).toFixed(0)} MB in ${O}`);if(bad.length){console.log(bad.length+' leftovers:\n'+[...new Set(bad)].slice(0,60).join('\n'));process.exitCode=1}
