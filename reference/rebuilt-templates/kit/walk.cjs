// node kit/walk.cjs <id> [page] [width] : scrolls slowly like a person and takes one settled picture per screen -> shots/walk-*
const {chromium}=require('playwright');const path=require('path');
const [,,id,page='index.html',w='1440']=process.argv;const S=path.join(__dirname,'../shots/walk-'+id+'-'+page.replace(/\W/g,'')+w);require('fs').mkdirSync(path.dirname(S),{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-angle=metal','--enable-gpu']});const W=+w,H=W<500?844:900;const pg=await b.newPage({viewport:{width:W,height:H}});pg.on('pageerror',e=>console.log('ERR',e.message));
const t=Date.now();await pg.goto(`http://localhost:${process.env.PORT||5200}/sites/${id}/${page}?original`);await pg.waitForTimeout(3500);
const h=await pg.evaluate(()=>document.documentElement.scrollHeight);let i=0;for(let y=0;y<h&&i<12;y+=H*.85,i++){await pg.mouse.move(W/2,H/2);if(i)await pg.mouse.wheel(0,H*.85);await pg.waitForTimeout(1500);await pg.screenshot({path:`${S}-${String(i).padStart(2,'0')}.jpg`,type:'jpeg',quality:75})}
console.log(id,page,h,i);await b.close()})()
