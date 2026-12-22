// Opens Refero style pages by id (or id prefix), prints the shop link and related styles. Max 2 pages at a time.
// Refero refuses its search to automated browsers (403), so we browse related styles instead. Do not call its search.
const {chromium}=require('../editor/node_modules/playwright');const fs=require('fs');
process.chdir(__dirname);const f='styles.json',all=JSON.parse(fs.readFileSync(f)),of='open.json',open=fs.existsSync(of)?JSON.parse(fs.readFileSync(of)):{};
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1440,height:900}});
const ids=process.argv.slice(2).map(x=>Object.keys(all).find(k=>k.startsWith(x))||x);
const lane=async q=>{const p=await c.newPage();while(q.length){const id=q.shift();if(open[id])continue;
 try{await p.goto('https://styles.refero.design/style/'+id,{waitUntil:'domcontentloaded',timeout:20000});await p.waitForTimeout(1500);await p.mouse.wheel(0,20000);await p.waitForTimeout(1200);
 const out=await p.$$eval('a[href^="http"]',a=>a.map(x=>x.href).filter(h=>!/refero|google|twitter|x\.com|linkedin/.test(h)).slice(0,3));
 const rel=await p.$$eval('a[href*="/style/"]',a=>a.map(x=>[x.getAttribute('href').split('/style/')[1],x.innerText.replace(/\s+/g,' ').slice(0,110)]));
 open[id]={title:await p.title(),out,rel:rel.map(r=>r[0])};let n=[];for(const[h,t]of rel)if(!all[h]){all[h]=t;n.push(h.slice(0,8)+' '+t)}
 console.log('==',open[id].title.slice(0,70),out[0],'\n  '+n.join('\n  '));}catch(e){console.log('ERR',id,e.message.slice(0,80))}}};
const h=Math.ceil(ids.length/2);await Promise.all([lane(ids.slice(0,h)),lane(ids.slice(h))]);
fs.writeFileSync(f,JSON.stringify(all,null,1));fs.writeFileSync(of,JSON.stringify(open,null,1));await b.close()})()
