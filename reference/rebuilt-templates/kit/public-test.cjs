// node kit/public-test.cjs <address> : opens the list, every template in the viewer and every page at 3 sizes, and reports missing files, errors and pages wider than the screen
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const U=process.argv[2].replace(/\/$/,''),P=path.join(__dirname,'../.public'),bad=new Set;
(async()=>{const b=await chromium.launch(),jobs=[];for(const s of fs.readdirSync(P+'/sites')){jobs.push([1440,`/view.html?id=${s}`,1]);for(const f of fs.readdirSync(`${P}/sites/${s}`).filter(f=>f.endsWith('.html')))for(const w of [1440,820,390])jobs.push([w,`/sites/${s}/${f}`])}
for(const w of [1440,820,390])jobs.push([w,'/',2]);const total=jobs.length;
await Promise.all(Array.from({length:8},async()=>{const c=await b.newContext({reducedMotion:'reduce'});for(let j;j=jobs.shift();){const [w,u,k]=j,p=await c.newPage();try{await p.setViewportSize({width:w,height:w<500?844:900});
 p.on('pageerror',e=>bad.add(`${w} ${u} error: ${e.message.slice(0,120)}`));p.on('response',r=>{if(r.status()>=400)bad.add(`${w} ${u} ${r.status()} ${r.url()}`)});
 await p.goto(U+u,{waitUntil:'load',timeout:30000});await p.waitForTimeout(250);
 if(k===2){const n=await p.evaluate(async()=>{for(const i of document.images){i.scrollIntoView();await new Promise(r=>setTimeout(r,60))}await new Promise(r=>setTimeout(r,2500));return[document.images.length,[...document.images].filter(i=>!i.naturalWidth).length,document.querySelectorAll('.cards li').length]});console.log(`list at ${w}: ${n[2]} cards, ${n[1]} of ${n[0]} pictures missing`);if(n[1])bad.add(`${w} list: ${n[1]} pictures missing`)}
 if(k===1){const ok=await p.waitForFunction(()=>document.querySelector('.pals button')&&document.querySelector('h1').textContent,null,{timeout:8000}).catch(()=>0);if(!ok)bad.add(`${u} the panel stayed empty`)}
 const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>1)bad.add(`${w} ${u} wider than the screen by ${o}`)}catch(e){bad.add(`${w} ${u} ${e.message.split('\n')[0]}`)}await p.close()}await c.close()}));
await b.close();console.log(`${total} openings, ${bad.size} problems`);console.log([...bad].slice(0,60).join('\n'));process.exit(bad.size?1:0)})();
