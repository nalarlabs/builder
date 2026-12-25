// node build.mjs : writes the pages from one shared head, menu and foot
import fs from 'fs';const D=import.meta.dirname+'/';
const cart=`<svg viewBox="0 0 63 50" aria-hidden="true"><path d="M1 3h9l9 31h34l8-24H13" /><circle cx="25" cy="44" r="4"/><circle cx="49" cy="44" r="4"/></svg>`;
const star=`<svg class="ic" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 1v3.4M9 13.600V17M1 9h3.400M13.600 9H17M3.300 3.300l2.300 2.300M12.400 12.400l2.300 2.300M14.700 3.300l-2.300 2.300M5.600 12.400l-2.300 2.300"/><circle cx="9" cy="9" r="2.600"/></svg>`;
const lid=`<svg class="ic" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7.500"/><ellipse cx="9" cy="10.500" rx="2" ry="3"/><path d="M9 7.500V4.500"/></svg>`;
const drop=`<svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5"/><path d="M3.500 6h5"/></svg>`;
const x=`<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M2 2l22 22M24 2L2 24"/></svg>`;
const arrow=`<svg class="go" viewBox="0 0 40 40" aria-hidden="true"><path d="M6 34L34 6M12 6h22v22"/></svg>`;
const head=(t,cls)=>`<!DOCTYPE html><html lang="en" class="${cls}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t}</title>
<script src="site.js"></script><script src="../../kit/palettes.js"></script><script src="../../kit/kit.js"></script><script src="labels.js"></script><script src="tin.js"></script><script src="site-ui.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="../../kit/kit.css"><link rel="stylesheet" href="style.css"></head><body>`;
const lang=`<div class="lang" role="group" aria-label="Language" data-noedit><button type="button" data-lang="id" aria-label="Indonesian">Id</button><i>/</i><button type="button" data-lang="en" aria-label="English">En</button><i>/</i><button type="button" data-lang="th" aria-label="Thai">Th</button></div>`;
const top=(now)=>`<header class="bar"><a class="skip" href="#main">Skip to the page</a>
<button class="burger" type="button" aria-label="Menu" aria-expanded="false"><i></i><i></i></button>
<nav aria-label="Main"><a class="w" href="act.html?do=contact"${now==='contact'?' aria-current="page"':''}>Contact</a><a class="w" href="about.html"${now==='about'?' aria-current="page"':''}>About</a></nav>
<div class="mid"><a class="badge" href="index.html" aria-label="Nalar, start page"><b data-mark aria-hidden="true"></b></a><a class="w" data-main="short"${now==='shop'?' aria-current="page"':''}></a></div>
${lang}<a class="cart" href="cart.html" aria-label="Cart">${cart}<span class="empty" data-cart-count></span></a></header>`;
const foot=`<div class="foot"><p><a href="act.html?do=trade">Order by the case</a><a href="act.html?do=preorder">Order the next harvest</a><a href="act.html?do=contact">Contact</a></p><p><span>© Nalar 2026</span><a href="about.html">About the shop</a><span>Sample page, nothing is sold</span></p></div>`;
const close=(to,l)=>`<a class="x" href="${to}" aria-label="${l}" data-back>${x}</a>`;
const panel=(t,now,colour,to,body)=>head(t,'inner')+top(now)+`<div class="corner" aria-hidden="true"></div><main id="main" class="panel ${colour}">${close(to,to==='index.html'?'Close, back to the start':'Close, back to the shop')}${body}<footer>${foot}</footer></main></body></html>`;
const tick=(t,c='')=>`<p class="tick ${c}" data-text>${t}</p>`;
const tile=(id,cls,h)=>`<section class="tile ${cls}" data-block="${id}">${h}</section>`;
const sayer=(a,b,l,d)=>`<div class="say"><h2>${a}</h2><p>${b}</p>${l?`<a class="btn" ${d}>${l}</a>`:''}</div>`;
const cooks=[['Tomato rice','whole','plate-rice'],['Potato in tomato','whole','bowl'],['Corn noodles','corn','plate-noodle'],['Satay and sambal','sambal','plate-satay'],['Tomato in a pan','tomato','pan-sq']];
fs.writeFileSync(D+'index.html',head('Nalar | Good things in tins','home intro')+top('')+`<main id="main">
<section class="hero" data-block="hero"><div class="stage"><p class="side l">${star}<span>Picked ripe</span></p><h1 class="word" data-text>Nalar</h1><p class="side r"><span>Shut tight</span>${lid}</p></div><img class="behind" src="photos/shelf.webp" alt="Shelves full of tins"><p class="under"><a class="btn" data-main></a></p></section>
${tile('goods','goods',tick('Everything in the pantry','big')+`<div class="cells" data-goods data-noedit></div>`)}
${tile('bowl','photo sq',`<img src="photos/bowl.webp" alt="A bowl of golden cubes under dark red tomato sauce">`+sayer('Dinner is already in the cupboard','One tin, one pan, one bowl.','See all the tins','href="list.html"'))}
${tile('one','product sq','<div data-one="tomato" data-src="photos/pan-sq.webp" data-noedit></div>')}
${tile('shelf','photo tallish',`<img src="photos/shelf-tall.webp" alt="Tins in rows on red shelves">`+sayer('A shelf for every week','Write a line about how long your food keeps.','Order by the case','data-act="trade"'))}
${tile('spin','spin sq','<canvas data-spin aria-hidden="true"></canvas><p class="hint"><span>Drag to turn</span></p>')}
${tile('harvest','harvest',`<canvas data-tin="mango" aria-hidden="true"></canvas><div class="say"><h2>Mango comes once a year</h2><p>Order now, pay when it is in the tin.</p><a class="btn" data-act="preorder:mango">Order the next harvest</a></div>`)}
${tile('cook','cook',`<h2>${star}<span>What people cook <br>with our tins</span>${star}</h2><ul>${cooks.map(([n,i,p],k)=>`<li><a href="item.html?id=${i}"><span class="run"><b>${n}</b><img src="photos/${p}-s.webp" alt="">${arrow}</span></a></li>`).join('')}</ul>`)}
${tile('facts','facts',tick('Opens with a ring','big')+tick('Keeps in the cupboard','big')+tick('Rinse it, recycle it','big'))}
${tile('trade','trade',`<img src="photos/shelf.webp" alt=""><div class="say"><h2>Shops and restaurants, by the case</h2><p>Tell us which tins and how many. We answer with a price.</p><a class="btn" data-act="trade">Order by the case</a></div>`)}
${tile('gone','product sq','<div data-one="coconut" data-noedit></div>')}
${tile('plates','plates','<img src="photos/plate-noodle.webp" alt="Noodles with egg and greens"><img src="photos/plate-rice.webp" alt="Fried rice with an egg"><img src="photos/plate-satay.webp" alt="Satay on a long plate">')}
${tile('hello','hello',`<a href="act.html?do=contact"><span>write</span><img src="photos/plate-satay-s.webp" alt=""><span class="low">to us</span><img src="photos/bowl-s.webp" alt=""><span>in chat</span></a>`)}
${tile('pan','photo wide','<img src="photos/pan.webp" alt="A tin of crushed tomato beside a pan of sauce">'+sayer('Start with a tin of tomato','Then add whatever is left in the fridge.','See the tomato','href="item.html?id=tomato"'))}
${tile('foot','footer',foot)}
</main><canvas id="fly" aria-hidden="true"></canvas></body></html>`);
fs.writeFileSync(D+'list.html',panel('Shop | Nalar','shop','c1','index.html',`<header class="title"><p class="side l">${star}<span>Picked ripe</span></p><h1><span>From the field</span><small aria-label="to">${drop}<i>TO</i>${drop}</small><span>your table</span></h1><p class="side r"><span>Shut tight</span>${lid}</p></header>
<ul class="grid" data-grid></ul><div class="lines"><a href="act.html?do=trade"><span>Order by the case</span>${arrow}</a><a href="act.html?do=preorder"><span>Order the next harvest</span>${arrow}</a></div>`));
fs.writeFileSync(D+'item.html',panel('Nalar','','c1','list.html','<div data-item></div>'));
fs.writeFileSync(D+'about.html',panel('About | Nalar','about','c3','index.html',`<section class="fall"><canvas id="rain" aria-hidden="true"></canvas><h1 class="giant" data-text>Nalar</h1></section>
${[['01','About us',`<p>Write here how your shop began, in the words you would use with a neighbour. Where the food grows, who cooks it, and why you put it in a tin.</p><p>Two or three honest sentences are enough. People come here to see who they are buying from.</p>`],['02','How we work','<p>Say what you do yourself and what others do for you. Name the place, the season and the people, if they agree.</p>'],['03','Keep in touch','<p><a href="act.html?do=contact">Write to us</a></p><p><a href="act.html?do=trade">Order by the case</a></p>']].map(([n,t,b])=>`<section class="part"><header><span>${n}</span><h2>${t}</h2></header><div>${b}</div></section>`).join('')}`));
fs.writeFileSync(D+'act.html',panel('Nalar','contact','c2','index.html','<div data-kit="act"></div>'));
fs.writeFileSync(D+'cart.html',panel('Your order | Nalar','','c1','list.html','<div data-kit="cart"></div>'));
fs.writeFileSync(D+'done.html',panel('Thank you | Nalar','','c2','index.html','<div data-kit="done"></div>'));
