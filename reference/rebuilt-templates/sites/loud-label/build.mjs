// node build.mjs : writes every page from one header and one footer
import fs from 'fs';
const D=import.meta.dirname;
const mark=`<svg class="mark" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="27" fill="currentColor"/><g fill="none" stroke="var(--under)" stroke-width="2.2"><path d="M28 5.5a22.5 22.5 0 0 1 22.5 22.5M28 50.5A22.5 22.5 0 0 1 5.500 28M28 10.500a17.500 17.500 0 0 1 17.500 17.500M28 45.500A17.500 17.500 0 0 1 10.500 28"/></g><path d="M18 40V16h6.200l8 12.600V16H38v24h-6.200l-8-12.600V40z" fill="var(--under)"/></svg>`;
const ic={go:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12h9M13 8.500l3.500 3.500-3.500 3.500"/></svg>',search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.700"/><path d="m15.500 15.500 5 5"/></svg>',bag:'<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M6.500 10h15l2 11.500c.2 1.500-.8 2.500-2.300 2.500H6.800c-1.500 0-2.500-1-2.300-2.500z"/><path d="M10 10V7.500a4 4 0 0 1 8 0V10"/></svg>',left:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 4-8 8 8 8"/></svg>',right:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg>',x:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1.500" y="1.500" width="21" height="21" rx="2.500"/><path d="m8 8 8 8M16 8l-8 8"/></svg>'};
const soc=[['Photos','<rect x="6" y="7.500" width="12" height="9.500" rx="2"/><circle cx="12" cy="12.200" r="2.500"/>'],['Videos','<rect x="5.500" y="7.500" width="13" height="9" rx="2"/><path d="m10.700 9.900 3.800 2.100-3.800 2.100z"/>'],['Songs','<path d="M9.500 16V8l6-1.500v8"/><circle cx="8" cy="16" r="1.600"/><circle cx="14" cy="14.600" r="1.600"/>'],['Radio','<path d="M7 13.500a5 5 0 0 1 10 0"/><path d="M7 13v3.500M17 13v3.500"/>'],['Chat','<path d="M6 8.500A1.500 1.500 0 0 1 7.500 7h9A1.500 1.500 0 0 1 18 8.500v5a1.500 1.500 0 0 1-1.500 1.500H11l-3 2.500V15h-.5A1.500 1.500 0 0 1 6 13.500z"/>']];
const head=(t,b='')=>`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t} | Nalar</title>
<script src="site.js"></script><script src="../../kit/palettes.js"></script><script src="../../kit/kit.js"></script>
<link rel="stylesheet" href="../../kit/kit.css"><link rel="stylesheet" href="style.css"><script src="site-ui.js"></script></head>
<body class="${b}">
<a class="skip" href="#main">Skip to the page</a>
<header class="head" data-block="header"><button class="promo" type="button" data-open="club"><span>FIRST PICK OF NEW DROPS</span></button>
<div class="bar"><button class="menu-b" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
<nav class="links" aria-label="Main"><a href="index.html">Home</a><a href="list.html">Shop</a><a href="news.html">News</a><a href="contact.html">Contact</a></nav>
<a class="logo" href="index.html" aria-label="Nalar, home">${mark}<b data-noedit>NALAR</b></a>
<div class="tools"><button class="find" type="button" data-open="find" aria-label="Search"><span>Search</span>${ic.search}</button><i></i><a class="bag" href="cart.html" aria-label="Cart">${ic.bag}<span data-cart-count>0</span></a></div></div>
<nav class="menu" id="menu" aria-label="Phone menu" hidden><div class="m1"><a href="index.html">Home</a><span class="m-row"><a href="list.html">Shop</a><button type="button" data-sub aria-label="Shop sections" aria-expanded="false" aria-controls="menu-shop">${ic.go}</button></span><a href="news.html">News</a><a href="contact.html">Contact</a><a data-act="reserve">Guest list</a><a data-act="event">Book an artist</a><a class="btn" data-main></a></div><div class="m2" id="menu-shop" hidden><button type="button" data-back>${ic.left}<span>Shop</span></button><a href="list.html?kind=Records">Records</a><a href="list.html?kind=Tapes and discs">Tapes and discs</a><a href="list.html?kind=Clothing">Clothing</a><a href="list.html?kind=Accessories">Accessories</a><a class="all" href="list.html">Everything</a></div></nav></header>
<main id="main">
`;
const strip=(t)=>`<section class="strip" data-block="strip" aria-label="${t}"><div class="run"><p data-text>${t}</p></div></section>`;
const foot=(t='MADE LOUD, KEPT SMALL')=>strip(t)+`
</main>
<footer class="foot" data-block="footer">
<div class="cols"><div class="who"><a class="logo" href="index.html" aria-label="Nalar, home">${mark}<b data-noedit>NALAR</b></a><p>Own label • Records • Shows • Merch</p><ul class="soc" data-noedit>${soc.map(([n,p])=>`<li><a href="#" aria-label="${n}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12"/><g>${p}</g></svg></a></li>`).join('')}</ul></div>
<div><h2>Company</h2><a href="contact.html">Contact us</a><a data-act="reserve">Guest list</a><a data-act="event">Book an artist</a><a data-act="trade">Stock us in your shop</a></div>
<div><h2>Shop</h2><a href="list.html">All products</a><a href="list.html?kind=Records">Records</a><a href="list.html?kind=Tapes and discs">Tapes and discs</a><a href="list.html?kind=Clothing">Clothing</a><a href="list.html?kind=Accessories">Accessories</a><a data-act="preorder">Pre-order</a></div>
<div><h2>Help</h2><a href="contact.html">My order</a><a href="contact.html">Delivery and returns</a><a href="contact.html">Privacy</a><a href="cart.html">Your cart</a></div></div>
<p class="giant" aria-hidden="true" data-noedit>NALAR</p>
<div class="end"><p>© Nalar. Sample page.</p><ul data-noedit><li>QR</li><li>Bank</li><li>Card</li><li>Cash</li></ul></div></footer>
<dialog class="club" id="club" aria-labelledby="club-h"><div class="pic"><img src="photos/club.webp" alt=""><p>MADE<br>LOUD<br>KEPT<br>SMALL</p></div><form novalidate><button class="x" type="button" data-close aria-label="Close">${ic.x}</button><h2 id="club-h">First pick of new drops</h2><p>Leave your email and hear about new records and shows before anyone else.</p><div class="row"><input type="email" aria-label="Email" placeholder="name@example.com" autocomplete="email"><button type="submit">Sign up</button></div><p class="say" role="status"></p></form></dialog>
<dialog class="search" id="find" aria-label="Search"><form action="list.html"><input name="q" type="search" placeholder="Search records, shirts, artists" aria-label="Search" autocomplete="off"><button class="x" type="button" data-close aria-label="Close">${ic.x}</button></form><div class="hits" data-hits></div></dialog>
</body></html>
`;
const slides=[
 ['mics','Velvet Antenna & Monsun',"'SIX SONGS FOR LATE TRAINS' OUT NOW",'<a class="pill" href="item.html?id=long-wave-gold">Listen</a>'],
 ['table','Bapak Disko',"'REWIND' OUT NOW",'<a class="pill" href="item.html?id=bapak-tapes">Listen</a><a class="pill" data-act="event">Book</a>'],
 ['stage','Tin Roof Choir',"'THE WHOLE ROOF' LIVE THIS MONTH",'<a class="pill" data-act="reserve">Guest list</a>'],
 ['building','Pasar 88',"'LOUD AFTER CLOSING' OUT NOW",'<a class="pill" href="item.html?id=pasar-88">Listen</a><a class="pill" data-act="reserve">Tickets</a>'],
 ['dusk','Low Tide Club',"'LAST FERRY' OUT NOW",'<a class="pill" href="list.html">Listen</a>'],
 ['room','Room Six',"'HOUSE PLANTS' OUT NOW",'<a class="pill" href="list.html">Listen</a>'],
 ['red','Velvet Antenna',"'WAITING ROOM' OUT NOW",'<a class="pill" href="list.html">Listen</a>'],
 ['merch','Nalar Label',"'OWN LABEL' MERCH IS HERE",'<a class="pill" data-main></a>']];
const home=head('Record label and shop','home over')+`<section class="hero" data-block="hero" aria-label="New music" aria-roledescription="carousel"><div class="track">
${slides.map(([p,a,t,b],i)=>`<article class="slide" aria-label="${i+1} of ${slides.length}"><img src="photos/${p}.webp" alt=""${i?' loading="lazy"':''}><div class="say"><${i?'h2':'h1'} class="who-is">${a}</${i?'h2':'h1'}><p class="what">${t}</p><div class="go">${b}</div></div></article>`).join('\n')}
</div><button class="arrow prev" type="button" aria-label="Previous">${ic.left}</button><button class="arrow next" type="button" aria-label="Next">${ic.right}</button><div class="dots" data-noedit></div></section>
<section class="shop" data-block="shop"><div class="top"><h2 class="big">Shop</h2><div class="tabs" data-tabs></div></div><div class="row" data-row data-noedit></div><a class="wide only-phone" href="list.html">Shop all</a></section>
<section class="news" data-block="news"><div class="top"><h2 class="big">News</h2><a class="black" href="news.html">All news</a></div><div class="mosaic" data-news="home" data-noedit></div><a class="wide only-phone" href="news.html">All news</a></section>
<section class="socials" data-block="socials"><div class="top"><h2 class="big">Socials</h2><a class="black" href="#" data-follow>Follow us</a></div><div class="reel"><ul data-reel>${[['sq-disc','sq-sleeve','sq-list'],'club','sq-phones','posts-tee','sq-tapes','posts-stage','sq-spin','posts-phones','posts-mic'].map(p=>`<li>${[].concat(p).map(x=>`<img src="photos/${x}.webp" alt="" loading="lazy">`).join('')}</li>`).join('')}</ul></div><a class="wide only-phone" href="#" data-follow>Follow us</a></section>
`+foot();
const list=head('Shop')+`<section class="ptop" data-block="top"><h1>Shop NALAR</h1><p>Records, tapes and shirts from the people on our label.</p></section>
<section class="banner" data-block="banner" aria-label="Shop highlights"><div class="track"><a class="slide" href="list.html?kind=Clothing"><img src="photos/street.webp" alt=""><p>PASAR 88 MERCH<br>AVAILABLE NOW</p></a><a class="slide" href="list.html?kind=Records"><img src="photos/table.webp" alt=""><p>NEW COLOURED<br>VINYL</p></a></div><button class="arrow prev" type="button" aria-label="Previous">${ic.left}</button><button class="arrow next" type="button" aria-label="Next">${ic.right}</button></section>
<section class="shelf" data-block="shelf" data-noedit><div class="crumbs"><p><a href="list.html">Shop</a> <span>/</span> <b data-here>Everything</b></p><p class="sort"><label>Sort by <select data-sort><option value="">Newest</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option><option value="name">Name</option></select></label><span data-count role="status"></span></p></div>
<div class="two"><form class="filters" data-filters><button class="fil-b" type="button" aria-expanded="false">Filters <em data-n>0</em></button><div class="fil"></div></form><div class="grid" data-grid></div></div></section>
`+foot();
const item=head('Product')+`<section class="product" data-block="product" data-noedit data-product></section>
`+foot();
const news=head('In the news')+`<section class="stories" data-block="stories"><h1 class="big">In the news</h1><div class="cards" data-news="all" data-noedit></div></section>
`+foot();
const story=head('Story')+`<section class="story" data-block="story" data-noedit data-story></section>
`+foot();
const contact=head('Contact','dark')+`<section class="touch" data-block="touch"><h1 class="big">Get in touch</h1><div class="ask"><h2>What do you need?</h2><a data-act="quote">General question</a><a data-act="quote">Question about an order</a><a data-act="event">Book an artist</a><a data-act="reserve">Guest list and tickets</a><a data-act="trade">Stock us in your shop</a></div></section>
`+foot('OWN LABEL, OWN RULES');
const plain=(k,t)=>head(t,'form')+`<div data-kit="${k}"></div>\n`+foot();
const out={index:home,list,item,news,story,contact,act:plain('act','Request'),cart:plain('cart','Your cart'),done:plain('done','Thank you')};
for(const k in out)fs.writeFileSync(`${D}/${k}.html`,out[k].replace(/(\d\.\d)00\b/g,'$1'));
