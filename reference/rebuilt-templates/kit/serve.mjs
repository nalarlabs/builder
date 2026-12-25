// node kit/serve.mjs  -> http://localhost:5200 (this folder only, this computer only)
import http from 'http';import fs from 'fs';import path from 'path';
const R=path.resolve(process.env.ROOT||import.meta.dirname+"/.."),T={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',mjs:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',json:'application/json; charset=utf-8',webp:'image/webp',jpg:'image/jpeg',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2'};
const PORT=+process.env.PORT||5200;http.createServer((q,s)=>{let f;try{f=path.join(R,decodeURIComponent(new URL(q.url,'http://x').pathname))}catch{s.writeHead(400);return s.end()}
 if(f!==R&&!f.startsWith(R+path.sep)){s.writeHead(403);return s.end()}fs.stat(f,(e,st)=>{if(!e&&st.isDirectory()){if(!q.url.split('?')[0].endsWith('/')){s.writeHead(301,{location:q.url.split('?')[0]+'/'});return s.end()}f=path.join(f,'index.html')}
 fs.readFile(f,(e,b)=>{if(e){s.writeHead(404);return s.end('Not found')}s.writeHead(200,{'content-type':T[path.extname(f).slice(1)]||'application/octet-stream','cache-control':'no-cache'});s.end(b)})})}).listen(PORT,'127.0.0.1',()=>console.log("http://localhost:"+PORT));
