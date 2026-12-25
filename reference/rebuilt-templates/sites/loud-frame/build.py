import pathlib
# Writes all the pages. Run: python3 build.py
# Look: style.css. Colours, letters, layouts, products and forms: site.js. Motion, cart and checkout: site-ui.js.
# data-block = a section the owner can move, hide or give another layout. data-noedit = drawn by the page, not typed by the owner.
MARK='''<path d="M0 350V0H44L198 280V0H236V350H192L38 70V350Z"/><path fill-rule="evenodd" d="M298 350 396 0H436L534 350H494L466 250H366L338 350ZM376 214H456L416 66Z"/><path d="M614 0H652V312H804V350H614Z"/><path fill-rule="evenodd" d="M854 350 952 0H992L1090 350H1050L1022 250H922L894 350ZM932 214H1012L972 66Z"/><path fill-rule="evenodd" d="M1180 350V0H1310C1375 0 1412 40 1412 102 1412 155 1385 188 1345 200L1416 350H1374L1306 205H1218V350ZM1218 36V169H1308C1350 169 1374 145 1374 102 1374 60 1350 36 1308 36Z"/>'''
def logo(c): return f'<svg class="{c}" viewBox="0 0 1416 350" role="img" aria-label="Nalar">{MARK}</svg>'
def ticker(tag='div class="ticker"'):
    """Running words. The first 4 are the real ones; site-ui.js repeats a change in the copies."""
    g='<span>Rum by Nalar</span><span>Small barrels for long evenings</span><span>Sample store</span><span>Open every day</span>'
    return f'<{tag}><div class="track">{g}<i data-noedit>{g}</i><i aria-hidden="true" data-noedit>{g*2}</i></div></div>'
def row(*w,cls='',tag='p'): return f'<{tag} class="row {cls}">'+' '.join(f'<span>{x}</span>' for x in w)+f'</{tag}>'
def pic(name,alt='',cls='',phone=''):
    """A photo. The cube caps are grey in the photo; the .tint layer paints them in the brand colour."""
    ext='webp'
    d=' d' if phone else ''
    out=f'<img class="{d.strip()}" src="photos/{name}.{ext}" alt="{alt}"><i class="tint m-{name}{d}"></i>'
    if phone: out+=f'<img class="m" src="photos/{phone}.{ext}" alt="{alt}"><i class="tint m-{phone} m"></i>'
    return f'<div class="ph {cls}">{out}</div>'
def cols(d): return ''.join(f'<div><h3>{h}</h3>'+''.join(f'<a href="{l[1]}">{l[0]}</a>' if isinstance(l,tuple) else f'<a href="#">{l}</a>' for l in ls)+'</div>' for h,ls in d)
SHOP=('Shop',[('Everything','list.html'),('Goods','list.html?show=goods'),('Rum','item.html?id=rum')]); REC=('Recipes',[('All recipes','item.html?id=rum#serve'),('The Nalar','item.html?id=rum#serve'),('N &amp; T','item.html?id=rum#serve')]); CO=('Company',['About','Instagram','LinkedIn']); JOIN=('Join in',[('Tables','act.html?do=reserve'),('Events','act.html?do=event'),('Business','act.html?do=trade')])
WAYS='''<ul class="ways"><li><a data-act="visit">Come and taste</a></li><li><a data-act="reserve">Save a table</a></li><li><a data-act="event">Pour a party</a></li><li><a data-act="trade">Order for a business</a></li></ul>'''

GOODS=f'''<section class="goods" data-block="goods"><a href="item.html?id=rum">{pic('front','A bottle of Nalar rum').replace('</div>','<b>Shop rum</b></div>')}</a><div class="ph"><a href="item.html?id=tee"><img src="photos/tee.jpg" alt="Table Tee"></a><a class="pill" href="item.html?id=tee">Choose a size</a></div></section>'''
CUBE='''<div class="cube" aria-hidden="true"><i style="transform:translateZ(33px)"></i><i style="transform:rotateY(90deg) translateZ(33px);filter:brightness(.62)"></i><i style="transform:rotateY(180deg) translateZ(33px);filter:brightness(.8)"></i><i style="transform:rotateY(-90deg) translateZ(33px);filter:brightness(1.18)"></i><i style="transform:rotateX(90deg) translateZ(33px);filter:brightness(1.4)"></i><i style="transform:rotateX(-90deg) translateZ(33px);filter:brightness(.45)"></i></div>'''
FOOT=f'''<footer data-block="foot">{logo('logo-l')}<div class="foot"><p>Nalar is a small-batch rum with nothing added. Made for kitchens, porches and long tables. This page is a layout study, so every word on it is sample text.</p><div class="cols">{cols([('Legal',['Privacy','Terms','Contact']),SHOP,REC,CO])}</div></div>{row('Rum','by','Nalar',cls='big')}</footer>'''
def page(file,title,main,cube=True,cls='',foot=True,back='',before=''):
    html=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<!-- Internal layout study. Structure learned from loudframe.studiofreight.dev; words, logo, photos and object are our own. Not a store template. -->
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..125,400..700&family=Libre+Baskerville&family=Sometype+Mono:wght@500;600&display=swap" rel="stylesheet">
<script src="site.js"></script><script src="../../kit/palettes.js"></script><script src="../../kit/kit.js"></script>
<link rel="stylesheet" href="../../kit/kit.css"><link rel="stylesheet" href="style.css"><link rel="stylesheet" href="masks.css"></head><body class="{cls}">
<header><span>{back}<button aria-controls="menu" aria-expanded="false">Menu</button></span><a href="index.html">{logo('logo-s')}</a><button aria-controls="cart" aria-expanded="false">Cart (<b data-cart-count>0</b>)</button></header>
<div class="bar l"></div><div class="bar r"></div><div class="bar b"></div>
{CUBE if cube else ''}
<div class="panel" id="menu" data-block="menu" inert>{ticker('div class="ticker" data-noedit')}<div class="menu"><nav aria-label="Main"><a href="index.html">Home</a><a href="index.html#origin">Story</a><a data-act="visit">Visit</a><a href="item.html?id=rum#faq">Help</a></nav><nav aria-label="Shop"><a href="list.html">Shop</a><a href="list.html?show=goods">Goods</a><a href="item.html?id=rum#serve">Recipes</a><a href="#">Contact</a></nav><a href="item.html?id=rum">{pic('front','A bottle of Nalar rum')}</a><div class="cols">{cols([SHOP,REC,CO,JOIN])}</div><form onsubmit="return false"><div><input type="email" aria-label="Email" placeholder="Your email"><button>Sign up</button></div><p>One short letter a month</p></form></div></div>
<div class="panel" id="cart" inert><h2>Cart</h2><div class="in"></div></div>
{before}<main id="top">
{main}
</main>
{FOOT if foot else ''}
<script src="site-ui.js"></script></body></html>'''
    pathlib.Path(__file__).with_name(file).write_text(html)
BACK='<a href="list.html">Back to shop</a>'
HOME=f'''<section class="hero" data-block="hero">{pic('hero','Three bottles of Nalar rum with limes, sugar cane and two drinks','','hero-m')}<a class="btn a" href="item.html?id=rum">Our rum</a><a class="btn z" data-main="short">Shop</a>{ticker()}{row('Rum','by','Nalar',cls='big',tag='h1')}{row('This','is','Nalar',cls='big stick')}
<div class="say"><div class="notes"><p>Sample tasting notes: baked pineapple, palm sugar, a little smoke and a dry finish.</p><p>Nothing added after the barrel.</p></div><div class="quote"><p class="label">Customer name</p><p class="lead">A short quote from a real customer goes in this space.</p><p>Who they are</p></div><a class="btn" href="item.html?id=rum">See the bottle</a></div></section>
<section class="press" data-block="press">'''+''.join(f'<article tabindex="0"><div class="t"><h3>{t}</h3><p>{p}</p></div>{pic(c)}</article>' for t,p,c in [('Headline of the first article','The first lines of the article go here. Point at a photo to read the text behind it.','cap'),('Headline of the second article','A second article, with the name of the publication at the end.','base'),('Headline of the third article','A third article. Three fit in one row on a laptop and stack on a phone.','cane')])+f'''</section>
<section class="split origin" id="origin" data-block="origin">{row('Pressed','fresh',cls='two',tag='h2')}{row('Aged','in','oak',cls='stick')}<p class="lead">Nalar starts with cane pressed the day it is cut. It ferments slowly, runs once through a copper still, and rests in small oak barrels until it is ready.</p><div class="facts"><div><h3>One recipe</h3><p>We make a single rum, and we keep working on it until we would pour it for a friend.</p></div><div><h3>Nothing hidden</h3><p>No colouring and no flavouring. What comes out of the barrel goes into the bottle.</p></div><div><h3>Easy to pour</h3><p>Good over ice, good with soda, and good company in anything with lime.</p></div></div><a class="btn" href="item.html?id=rum#serve">See recipes</a></section>
<section class="gal" data-block="gallery">{pic('stack','','s1')}{pic('front','','s2')}<div class="follow"><a href="#">Follow Nalar</a></div>{pic('pour','A glass of rum with ice and lime','t t1')}{pic('table','A bottle and two mixed drinks','t t2')}{pic('lay','A bottle lying next to sliced limes','t t3')}{pic('d2','A tall drink with lime','t t4')}{pic('d3','A red drink over ice','t t5')}</section>
<section class="split table" data-block="table">{row('Slow','evenings',cls='two',tag='h2')}{row('Long','tables',cls='two stick')}<p class="lead">For the first glass, and for the story that comes with the second.</p><p class="lead">Nalar is made for full tables, borrowed chairs and nobody checking the time.</p><a class="btn" data-main>Shop Nalar</a>{WAYS}</section>
<section class="story" data-block="story"><h2>Made slowly, shared quickly</h2><p>Nalar is a rum for people who thought they did not like rum. It is dry where you expect it to be sweet, and light where you expect it to be heavy. You will find cane first, then warm fruit, then oak that stays in the background. Pour it over one large piece of ice, or lengthen it with soda and a wedge of lime. It holds its own in a proper cocktail and does not mind a plastic cup on the beach. We make it in small batches because that is the size we can taste by hand, one barrel at a time. Every bottle carries the number of the barrel it came from. When a batch is gone we start the next one, a little wiser than before, and put the kettle on.</p></section>
<section class="who" data-block="who"><h2>What is Nalar?</h2><ol><li>A rum for people who stay for one more.</li><li>The name is an Indonesian word for reason, or common sense. We think good rum is both.</li><li>It is also short, easy to say, and fits on a label.</li></ol><a class="btn" href="#origin">About Nalar</a><div class="thumbs">{pic('stack')}{pic('cane')}{pic('cap')}</div></section>
<section class="stack" data-block="stack">{row('Nalar','is',cls='big two')}{row('Made','slow',cls='big two')}{row('Made','well',cls='big two')}{row('Rum','by','Nalar',cls='big')}</section>
{ticker('div class="ticker" data-block="ticker"')}
{GOODS}
'''

page('index.html','Nalar layout study',HOME,before=ticker('div class="ticker pin" aria-hidden="true" data-noedit'))

page('list.html','Shop | Nalar','''<section class="shop" data-block="shop" data-noedit aria-label="Products"><div class="side a"></div><div class="stage"></div><div class="side z"></div><div class="strip"></div><div class="all"></div></section>''',cube=False,cls='p-shop',foot=False)

def faq(q): return '<div class="faq" id="faq">'+''.join(f'<details><summary>{a}</summary><p>{b}</p></details>' for a,b in q)+'</div>'
def tile(n,l): return f'<div class="tile">{pic(n,l)}<b class="pill plain">{l}</b></div>'
RUM=f'''<section class="drink" data-block="drink">
<div class="mid"><div class="bottle"><img src="photos/cut.webp" alt="A bottle of Nalar rum with a cube cap"><i class="tint m-cut"></i></div></div>
<div class="r1"><div class="c1"><p>Rum for people who thought they did not like rum. It is dry where you expect sweet, and light where you expect heavy.</p><p>Drink it over ice, with soda, or in anything with lime.</p></div><div class="c3"><div class="buy" data-buy="rum" data-noedit></div></div><div class="band" aria-hidden="true" data-noedit><div class="track"><span>Nalar Rum</span><span>Nalar Rum</span><i><span>Nalar Rum</span><span>Nalar Rum</span></i></div></div></div>
<div class="r2"><div class="c1"><h1 class="lead">Nalar Rum is made from fresh cane juice and nothing else.</h1><dl><dt>Tastes like</dt><dd>Baked pineapple, palm sugar, a little smoke, a dry finish.</dd><dt>Strength</dt><dd>40% alcohol, 700 ml.</dd><dt>Made</dt><dd>One slow run in a copper still, then small oak barrels.</dd><dt>Nothing added</dt><dd>No sugar, no colouring, no flavouring.</dd><dt>For adults only</dt><dd>We ask your age at checkout and check it again at the door.</dd></dl>
{faq([('Is it sweet?','No. It smells sweet and finishes dry.'),('Can I drink it neat?','Yes. Start with one large piece of ice and see where you go.'),('What do I mix it with?','Lime first. Then soda, ginger or tonic. The three drinks below are a good start.'),('How long does it keep?','Unopened, for years. Once open, it is best within a year.'),('How is it packed?','In a moulded box that holds each bottle by the neck. If one breaks, send a photo and we send a new one.'),('Do you deliver everywhere?','We deliver where alcohol can be sent by courier. Checkout tells you before you pay.')])}</div>
<div class="c3 shots">{pic('cap','The cube cap')}{pic('pour','Rum over ice with lime')}{pic('base','The foot of the bottle')}{row('Rum','with','lime')}</div></div>
<div class="r3"><div><p class="say2">A few honest words from a real customer go here.</p><h3>Customer name</h3><p>Who they are</p></div></div>
<div class="r4" id="serve"><div class="c1 tiles">{tile('d1','The Nalar')}{tile('d2','N &amp; T')}<div class="tile link"><a href="#">All recipes</a></div>{tile('d3','Red porch')}<div class="how"><h3>The Nalar</h3><p>50 ml Nalar, half a lime, one spoon of palm sugar. Stir over ice until the glass is cold.</p></div></div>
<div class="c3"><p class="lead big" data-text>Cane first, then warm fruit, then oak that stays in the background. <b>Dry</b> at the end, so you want the next sip.</p><div class="tiles"><div class="tile link"><a href="list.html?show=goods">Browse goods</a></div><a class="tile" href="item.html?id=mug"><div class="ph"><img src="photos/mug.jpg" alt=""></div><b class="pill plain">Porch Mug</b></a><a class="tile" href="item.html?id=plates"><div class="ph"><img src="photos/plates.jpg" alt=""></div><b class="pill plain">Shared Plates</b></a><a class="tile" href="item.html?id=cloth"><div class="ph"><img src="photos/cloth.jpg" alt=""></div><b class="pill plain">Bar Cloth</b></a></div></div></div>
<div class="r5"><div class="c1"><a data-act="visit">Find a shop</a></div><div class="c3"><button data-add-buy="rum">Add to cart</button></div></div>
</section>{GOODS}'''
# one page for every product: site-ui.js keeps the bottle page for the drink and the short page for the rest
page('item.html','Nalar Rum | Nalar','<section class="item" data-block="item" data-noedit></section>'+RUM,cube=False,cls='p-item',back=BACK)
NEXT='<aside class="next" data-block="next"><h2>What happens next</h2><ol><li>You send this. Nothing is paid now.</li><li>A person reads it. Usually the one who pours.</li><li>We answer in chat. It is set once we both say yes.</li></ol><h2>Where</h2><p>Your street and number go here.</p><h2>For adults only</h2><p>There is alcohol on the table, so we ask your age. Food and soft drinks are for everyone.</p></aside>'
page('act.html','Ask | Nalar',f'''<div class="ask"><div data-kit="act"></div>{NEXT}</div>
<section class="more" data-block="more"><h2>Or something else</h2>{WAYS}</section>''',cube=False,cls='p-act')
page('cart.html','Checkout | Nalar','''<form class="check" novalidate><div class="left"><h1>Checkout</h1><div class="steps"></div></div><aside><h2>Your order</h2><div class="order"></div></aside></form>''',cube=False,cls='p-check',foot=False,back=BACK)
page('done.html','Thank you | Nalar','''<div data-kit="done"></div>''',cube=False,cls='p-done',foot=False)
print('pages written')
