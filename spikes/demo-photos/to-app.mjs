// Full-size pictures -> the app's sample photos (small JPGs). node to-app.mjs [app folder]   FINAL=<folder with the full-size pictures>
import {createRequire} from 'module';import fs from 'fs';import path from 'path';
const app=path.resolve(process.argv[2]&&!process.argv[2].startsWith('-')?process.argv[2]:path.join(import.meta.dirname,'../..')),sharp=createRequire(app+'/package.json')('sharp'),out=app+'/packages/templates/assets/demo',fin=path.resolve(process.env.FINAL||path.join(import.meta.dirname,'../final'));
const ids=fs.readdirSync(app+'/packages/templates/src/data').filter(f=>f.endsWith('.json')).map(f=>f.slice(0,-5)),WIDE=['jelly','front-row','tidy-shelf'];let n=0,kb=0,miss=[];
for(const id of ids)for(const s of ['','-1','-2','-3','-4',...(WIDE.includes(id)?['-wide']:[])]){let f=path.join(fin,id+s+'.png');if(!fs.existsSync(f)){miss.push(id+s);if(!process.argv.includes('--drafts'))continue;f=f.replace('/final/','/drafts/')}
 const o=`${out}/${id}${s}.jpg`;await sharp(f).resize(s==='-wide'?1280:s?720:900).jpeg({quality:80,mozjpeg:true}).toFile(o);n++;kb+=fs.statSync(o).size/1024}
console.log(n,'pictures,',Math.round(kb),'KB. Not yet full size:',miss.length?miss.join(' '):'none');
