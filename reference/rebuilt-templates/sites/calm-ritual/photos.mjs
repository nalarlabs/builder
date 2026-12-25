// node photos.mjs : makes the plain picture places that are missing, and the list in PHOTOS.md. A real photo already in photos/ is never overwritten.
import fs from 'fs';import path from 'path';import {createRequire} from 'module';
const D=import.meta.dirname,sharp=createRequire(path.resolve(D,'../../../../package.json'))('sharp');
const stone=['#d5d1cd','#e4dfdc','#dcd8d5','#e7e2dc','#dddcd6','#e0dad8'];
const ids=['first-toner','face-cream','linen-mist','clay-mask','evening-oil','gel-cleanser','morning-serum','body-lotion','body-oil','body-wash','coffee-scrub','cuticle-oil','hand-cream','hand-balm','hand-refill','wash-refill'];
// [file, width, height, tone, where it shows]
const P=[
 ['hero-1',1600,700,'#8f6b53','Opening, slide 1 (full width, 1440 x 630 on a laptop, 390 x 520 on a phone; words sit in the middle)'],
 ['hero-2',1600,700,'#7e6b56','Opening, slide 2'],
 ['hero-3',1600,700,'#80583f','Opening, slide 3'],
 ['kind-face',1200,900,'#a58c77','Card "Face", the menu and the list page (423 x 317, also cut square)'],
 ['kind-body',1200,900,'#846345','Card "Body", the menu and the list page'],
 ['kind-hands',1200,900,'#a3856f','Card "Hands", the menu and the list page'],
 ['kind-refills',1200,900,'#97897a','Card "Refills" in the menu and the list page'],
 ...ids.flatMap((n,i)=>[[n,1000,1000,stone[i%6],`Product ${n}: cards, product page, cart (square)`],[n+'-2',1000,1000,['#9b8874','#a8947f','#927d69'][i%3],`Product ${n}, second picture: shows when the mouse is on the card (square)`]]),
 ['detail-1',1000,1000,'#e9ddd0','Product page, small picture 3: texture (square)'],
 ['detail-2',1000,1000,'#d9c4a6','Product page, small picture 4: an ingredient (square)'],
 ['detail-3',1000,1000,'#c2a894','Product page, small picture 5: in use (square)'],
 ['day-1',1200,1086,'#bb9c8d','Comparison, left side "Day 1" (791 x 716; same crop as the right side)'],
 ['day-28',1200,1086,'#a88672','Comparison, right side "Day 28"'],
 ['portrait',1200,1500,'#ab8876','Picture with the four numbers (553 x 691)'],
 ['chapter-1',1200,1594,'#6b553f','Pinned story, picture 1 (542 x 720)'],
 ['chapter-2',1200,1594,'#907965','Pinned story, picture 2'],
 ['chapter-3',1200,1594,'#7c624b','Pinned story, picture 3'],
 ['note-1',1200,675,'#8d6f53','Journal card 1 and its page (423 x 238)'],
 ['note-2',1200,675,'#9f8765','Journal card 2 and its page'],
 ['note-3',1200,675,'#703f23','Journal card 3 and its page'],
 ['sticker-1',500,500,'#a9998a','Small picture 1 over the very large words (148 x 148)'],
 ['sticker-2',500,500,'#8a5f43','Small picture 2 over the very large words'],
 ['sticker-3',500,500,'#816144','Small picture 3 over the very large words'],
 ['sticker-4',500,500,'#958372','Small picture 4 over the very large words'],
 ['film-1',900,1600,'#9d7e64','Upright video 1, first frame (330 x 587)'],
 ['film-2',900,1600,'#67422c','Upright video 2, first frame'],
 ['film-3',900,1600,'#bca183','Upright video 3, first frame'],
 ['film-4',900,1600,'#8b755f','Upright video 4, first frame'],
 ['film-5',900,1600,'#7a5a45','Upright video 5, first frame'],
 ['footer',1600,534,'#604639','Dark picture on top of the footer (1380 x 460)'],
 ['list-top',1600,534,'#806038','Top of the list page (1440 x 480)'],
 ['list-promo',1200,730,'#8b6750','Wide card between the products on the list page (680 x 412)'],
 ['menu-wide',900,1200,'#74614a','Picture in the "Contact" menu (320 x 426)'],
 ['row-1',1200,900,'#794225','Product page, picture beside the first story (792 x 594)'],
 ['row-2',1200,900,'#a08a77','Product page, picture beside the second story'],
 ['callout',1600,800,'#704c38','Product page, wide picture with a white card (1440 x 720)'],
 ['about',1200,1600,'#7f634e','About page, tall picture (480 x 640)'],
 ['act',1000,1250,'#a08672','Picture beside the request forms (4 : 5)']];
for(const [n,w,h,c] of P){const f=`${D}/photos/${n}.webp`;if(!fs.existsSync(f))await sharp({create:{width:w,height:h,channels:3,background:c}}).webp({quality:80}).toFile(f)}
fs.writeFileSync(D+'/PHOTOS.md',`# Picture places

Every picture on these pages is a plain flat tone for now. To use a real photo, save it over the file in \`photos/\` with the same name. The page crops it to fit, so keep the main thing in the middle.
Good size: at least the size below, saved as webp.

| File | Size | Tone now | Where it shows |
|---|---|---|---|
${P.map(([n,w,h,c,t])=>`| \`photos/${n}.webp\` | ${w} x ${h} | ${c} | ${t} |`).join('\n')}

- Words sit on: the 3 opening pictures, the footer, the top of the list page, the wide list card, the menu picture and \`callout\`. Use calm, fairly dark photos there. The page also adds a dark fade.
- No people were drawn or described here. Ask before you use a photo of a customer, above all for day 1 and day 28.
`);
console.log(P.length,'places');
