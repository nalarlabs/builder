// node build.mjs : writes the pages from one shared header and footer.
import fs from 'fs';import path from 'path';const D=import.meta.dirname;
const chev='<svg viewBox="0 0 10 10" aria-hidden="true"><path d="m1 3 4 4 4-4"/></svg>',x='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m2 2 12 12M14 2 2 14"/></svg>';
const mark='<svg class="mark" viewBox="0 0 18 14" aria-hidden="true"><path d="M9 1 15 7 9 13 3 7zM0 7h18"/></svg>';
const pick=(k,now,list,up='')=>`<div class="pick ${up}" data-pick="${k}" data-noedit><button type="button" aria-expanded="false"><span>${now}</span>${chev}</button><div hidden>${list.map((l,i)=>`<button type="button" aria-pressed="${!i}">${l}</button>`).join('')}</div></div>`;
const cur=u=>pick('money','THB ฿',['THB ฿','IDR Rp'],u),lang=u=>pick('lang','English',['English','ไทย','Indonesia'],u);
const header=`<a class="skip" href="#main">Skip to the page</a>
<div class="notice" data-notice><p>Fitting room open by appointment</p></div>
<header data-block="header" class="top"><div class="bar"><a class="logo" href="index.html" aria-label="Nalar, home">${mark}<span>Nalar</span></a>
<nav class="nav" aria-label="Main"><a href="list.html">Shop</a><a href="about.html">About</a><a href="care.html">Care</a></nav>
<div class="right"><span class="wide">${cur('')}</span><span class="wide">${lang('')}</span><a class="wide main" data-main="short"></a><button type="button" data-search aria-expanded="false">Search</button><a href="cart.html">Cart (<span data-cart-count data-noedit>0</span>)</a><button type="button" class="burger" data-menu aria-expanded="false" aria-controls="menu">Menu</button></div></div></header>
<div class="shade" data-shade hidden></div>
<aside class="menu" id="menu" aria-label="Menu" hidden><button type="button" class="x" data-close aria-label="Close menu">${x}</button><nav><button type="button" class="fold" data-fold aria-expanded="false" aria-controls="kinds">Shop${chev}</button><div class="sub" id="kinds" data-kinds hidden></div><a href="about.html">About</a><a href="care.html">Care</a><a data-act="visit">Book a fitting</a><a data-act="repair">Repair or hand back</a></nav><div class="low">${cur('up')}${lang('up')}</div></aside>
<div class="find" role="dialog" aria-label="Search" hidden><div class="find-in"><label for="find">Search</label><input id="find" type="search" autocomplete="off" placeholder="Coat, denim, 722"><button type="button" data-close aria-label="Close search">${x}</button></div><div class="grid" data-found></div></div>`;
const footer=`<footer data-block="footer" class="foot"><div class="cols"><nav aria-label="Shop"><a data-act="visit">Contact and fitting</a><a data-act="trade">Shops and teams</a><a href="about.html#sustainability">Sustainability</a><a data-act="repair">Care and repair</a><a href="cart.html">Your cart</a></nav>
<nav aria-label="Help"><a href="care.html#sizes">Sizes</a><a href="care.html#delivery">Delivery</a><a href="care.html#returns">Returns</a><a href="care.html#order">Made to order</a></nav>
<nav aria-label="Everything"><a href="list.html">All pieces</a><a href="list.html?kind=new">New arrivals</a><a href="list.html?kind=sale">Season sale</a></nav>
<form class="mail" data-mail novalidate><label for="mail">Get our letter by e-mail</label><div><input id="mail" type="email" autocomplete="email" placeholder="E-mail"><button type="submit" aria-label="Sign up">→</button></div><p class="k-err" role="alert"></p></form></div>
<div class="legal"><div>${cur('up')}${lang('up')}</div><p>© 2026 - Nalar, a sample page</p></div></footer>`;
const page=(f,title,main,cls='')=>fs.writeFileSync(path.join(D,f+'.html'),`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="Quiet black clothing. A sample shop.">
<script src="site.js"></script><script src="../../kit/palettes.js"></script><script src="../../kit/kit.js"></script><script src="site-ui.js"></script>
<link rel="stylesheet" href="../../kit/kit.css"><link rel="stylesheet" href="style.css"></head>
<body class="${cls}">${header}
<main id="main">${main}</main>
${footer}</body></html>
`);
const tile=(href,img,alt,t,s)=>`<a class="tile" href="${href}"><img src="photos/${img}.webp" alt="${alt}"><h3>${t}</h3><p>${s}</p></a>`;
const say=[['A few honest words from a real customer go here. Two short lines are enough.','Customer name, city'],['A second customer writes here. What did they buy, and do they still wear it?','Customer name, city'],['Leave this place empty until someone tells you something true.','Customer name, city']];
page('index','Nalar | Quiet black clothing',`
<section data-block="hero" class="hero"><picture><source media="(max-width:700px)" srcset="photos/night-m.webp"><source media="(max-width:999px)" srcset="photos/night-t.webp"><img src="photos/night.webp" alt="Long black down coat with a high hood, standing on grass at night"></picture><div class="say"><a href="list.html?kind=sale"><h1>Season sale</h1></a><a href="list.html?kind=sale"><span>40% less</span></a></div></section>
<section data-block="explore" class="sec explore"><h2 class="lab">Explore</h2><div class="tiles">
${tile('list.html','room','Light and black coats on a rail in a pale room with white plinths','The Nalar collection','Plain pieces for every day')}
${tile('list.html?kind=soft','knit','Ribbed black knit trousers with a flat cord, close by','Soft things','Knits and sweats for slow days')}
${tile('list.html?kind=denim','denim','Black denim coat and jacket on a rail in warm light','Black denim','Stiff first, yours later')}
${tile('list.html?kind=down','near-hood','Quilted black coat with a high hood, seen from the side','Down collection','For cold rooms and colder mornings')}</div></section>
<section data-block="arrivals" class="sec arrivals"><h2 class="lab">Latest arrivals</h2><div class="grid" data-noedit data-new></div></section>
<section data-block="service" class="sec service"><h2 class="lab">In person</h2><div class="three"><div><h3>Fitting</h3><p>Try a size, then try the one above it. Tell us what you want to try before you come.</p><a data-act="visit">Book a fitting</a></div><div><h3>Repair or hand back</h3><p>A loose seam or a tired zip is not the end. Bring it back, or hand it on.</p><a data-act="repair">Ask for a repair</a></div><div><h3>Made to order</h3><p>Longer sleeves, a shorter hem. Some pieces are cut only after you ask for them.</p><a data-act="preorder">Order a piece</a></div></div></section>
<section data-block="people" class="sec people"><h2 class="lab">What people say</h2><div class="quotes" data-quotes aria-live="polite">${say.map((q,i)=>`<figure class="${i?'':'on'}"><blockquote>“<span>${q[0]}</span>”</blockquote><figcaption>— <span>${q[1]}</span></figcaption></figure>`).join('')}<div class="dots" data-noedit>${say.map((q,i)=>`<button type="button" aria-label="Go to line ${i+1}" aria-pressed="${!i}"></button>`).join('')}</div></div></section>`,'home');
page('list','All pieces | Nalar',`<section data-block="range" class="range"><h1 class="vh">All pieces</h1><div class="filters" data-noedit data-filters></div><div class="grid" data-noedit data-range></div></section>`);
page('item','Piece | Nalar',`<section data-block="piece" class="piece" data-noedit data-piece></section><section data-block="related" class="sec related"><h2 class="lab">Related pieces</h2><div class="grid" data-noedit data-related></div></section>`,'on-item');
const art=(id,lab,html)=>`<article id="${id}"><h2 class="lab">${lab}</h2><div>${html}</div></article>`;
page('about','About | Nalar',`<section data-block="text" class="text"><h1 class="vh">About</h1>
${art('ethos','Ethos','<p class="first">Less, and then a little less</p><p>We make plain clothing in black. Not because black is serious, but because it is easy: everything goes with everything, and nobody has to think about it at seven in the morning.</p><p>Wear it in any month, with whatever you already have. If it fits you, it is yours.</p><p>Each pattern has a number. Use it when you write to us, and we know which piece you mean.</p><figure><img src="photos/rib.webp" alt="Ribbed black knit, very close, where two directions of rib meet"></figure>')}
${art('sustainability','Sustainability','<p>A coat is worth the most when it is worn. So we would rather sell you one that you reach for than three that you forget.</p><p>If a seam opens or the fit has changed, ask us about a repair, or about handing the piece back.</p><p>Write here what is true for your own shop: which cloth you use, who sews it and what you do with the leftovers.</p><p><a class="ln" data-act="repair">Ask for a repair</a></p>')}</section>
<section data-block="room" class="text room">${art('store','Fitting room','<figure><img src="photos/room.webp" alt="Pale room with a rail of coats, white plinths and a stone bowl"></figure><p>Nalar<br>Your street and number<br>Your city</p><p>Monday to Saturday, 11 to 18<br>By appointment</p><p><a class="btn" data-act="visit">Book a fitting</a></p>')}</section>`);
page('care','Care | Nalar',`<section data-block="text" class="text"><h1 class="vh">Care, sizes and orders</h1>
${art('care','Care','<p class="first">Wash it less, wear it more</p><p>Hang a coat outside for an hour before you decide to wash it. Turn black cotton inside out, use cold water, and let it dry in the shade.</p><p>Down needs a slow tumble and two clean tennis balls. Wool needs a brush and some rest.</p>')}
${art('repair','Repair','<p>Seams, zips, buttons and linings can often be fixed. Send us a request, and we tell you in chat what is possible and what it costs.</p><p><a class="ln" data-act="repair">Ask for a repair</a></p>')}
${art('order','Made to order','<p>Some pieces are cut after you order them. Tell us your height, and we answer with the price and a date.</p><p><a class="ln" data-act="preorder">Order a piece</a></p>')}
${art('sizes','Sizes','<div class="tbl"><table><thead><tr><th scope="col">Size</th><th scope="col">Chest</th><th scope="col">Waist</th></tr></thead><tbody><tr><td>XS/S</td><td>84 to 94 cm</td><td>66 to 78 cm</td></tr><tr><td>M</td><td>94 to 102 cm</td><td>78 to 86 cm</td></tr><tr><td>L/XL</td><td>102 to 114 cm</td><td>86 to 98 cm</td></tr></tbody></table></div><p>Sample measures. Between two sizes, take the smaller one, or <a class="ln" data-act="visit">try both</a>.</p>')}
${art('delivery','Delivery','<p>Write here how you send orders and what it costs.</p>')}
${art('returns','Returns','<p>Write here how long a buyer can send something back, and who pays for it.</p>')}
${art('teams','Shops and teams','<p>Want to carry a few numbers in your own shop, or dress a whole team in black?</p><p><a class="ln" data-act="trade">Order for a team</a></p>')}</section>`);
for(const[f,t]of[['act','Request | Nalar'],['cart','Cart | Nalar'],['done','Thank you | Nalar']])page(f,t,`<div data-kit="${f}"></div>`,'form');
