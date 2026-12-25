// Everything a shop owner would change lives here: name, colours, letters, layouts, products.
window.SITE={id:'tin-parade',name:'Nalar',currency:'฿',main:'buy',
 actions:['buy','trade','preorder','notify'],
 acts:{
  buy:{label:'See all the tins',short:'Shop',item:'Add item'},
  trade:{label:'Order by the case',short:'By the case',item:'Order by the case',title:'Order by the case',intro:'For shops, restaurants and anyone with a big table. We answer with a price in chat.',itemLabel:'Which tins?',send:'Send',fields:['business','items','amount','name','phone','note']},
  preorder:{label:'Order the next harvest',short:'Next harvest',item:'Pre-order',title:'Order the next harvest',intro:'Say how many you want now. We confirm the price and the date in chat when the fruit is in.',send:'Send',fields:['item','qty','how','name','phone','note']},
  notify:{label:"Tell me when it's back",short:'Tell me',item:"Tell me when it's back",send:'Tell me'},
  contact:{label:'Contact',short:'Contact',title:'Say hello, ask us anything',intro:'We read every message and answer in chat.',send:'Send',fields:['name','phone',{id:'message',label:'Your message',type:'area',need:true}],done:{title:'Your message is in',text:'We read it and answer in chat.'}}},
 palettes:[
  {id:'original',name:'Original green',primary:'#00ef84',accent:'#ffff54',background:'#ffffff',text:'#000000',sale:'#ea3323'},
  {id:'sea',name:'Sea tin',primary:'#7fd0ff',accent:'#ffd1e3',background:'#ffffff',text:'#071a3d',sale:'#d4341c',hot:'#ff7a45'},
  {id:'sunset',name:'Sunset',primary:'#ff8f5a',accent:'#ffe27a',background:'#fffaf1',text:'#2a0d05',sale:'#b3261e',hot:'#c9a4ff'},
  {id:'lychee',name:'Lychee',primary:'#ff9cc7',accent:'#cdf56a',background:'#fff8fb',text:'#2b0718',sale:'#b01e4b',hot:'#6fd3b8'},
  {id:'night',name:'Night pantry',primary:'#0f7a52',accent:'#f2c230',background:'#0f1412',text:'#f6f2e4',sale:'#ff8069',hot:'#e8573c'}],
 // three coloured panels: --c1 (shop), --c2 (contact, moving line), --c3 (about, facts, foot). Each gets its own readable ink.
 derive:(p,h)=>{const c3=p.hot||p.sale,o3=h.on(c3),o1=h.on(p.primary),o2=h.on(p.accent),big=bg=>{for(let t=0;t<=1;t+=.05){const c=h.mix(c3,h.readable(bg,p.text),t);if(h.contrast(c,bg)>=3.1)return c}return h.on(bg)};
  const err=bg=>h.readable(bg,p.sale,'#b3261e','#7d0f16','#ffb4a8');
  return{c3,'on-c3':o3,'c1-muted':h.fade(o1,p.primary,.35),'c2-muted':h.fade(o2,p.accent,.35),'c3-muted':h.fade(o3,c3,.35),'now-bg':big(p.background),'now-c1':big(p.primary),'c1-err':err(p.primary),'c2-err':err(p.accent),'c3-err':err(c3),'c1-ink':h.on(o1,p.background),'c2-ink':h.on(o2,p.background),'c3-ink':h.on(o3,p.background)}},
 fonts:[
  {id:'original',name:'Light grotesk',head:"'Inter Tight',sans-serif",body:"'Instrument Sans',sans-serif",href:'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@250&family=Instrument+Sans&family=Bodoni+Moda:opsz,wght@6..96,600&display=swap'},
  {id:'soft',name:'Soft serif',head:"'Fraunces',serif",body:"'Figtree',sans-serif",href:'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,250&family=Figtree&display=swap'},
  {id:'market',name:'Market sign',head:"'Bricolage Grotesque',sans-serif",body:"'Hanken Grotesk',sans-serif",href:'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400&family=Hanken+Grotesk&display=swap'}],
 blocks:{
  hero:{name:'Opening',layouts:[{id:'original',name:'Name with two flying tins'},{id:'row',name:'Name on one line, row of tins'},{id:'photo',name:'Photo behind the name'}]},
  goods:{name:'All products',layouts:[{id:'original',name:'Small squares'},{id:'pairs',name:'Two by two'},{id:'lines',name:'Price list'}]},
  bowl:{name:'Food photo',layouts:[{id:'original',name:'Photo only'},{id:'words',name:'Photo and words'}]},
  one:{name:'One product',layouts:[{id:'original',name:'Full photo'},{id:'card',name:'Card on colour'}]},
  shelf:{name:'Shelf photo',layouts:[{id:'original',name:'Photo only'},{id:'words',name:'Photo and words'}]},
  spin:{name:'Turning tin',layouts:[{id:'original',name:'One big tin'},{id:'three',name:'Three tins'}]},
  harvest:{name:'Next harvest',layouts:[{id:'original',name:'Tin beside words'},{id:'big',name:'Words only'}]},
  cook:{name:'What to cook',layouts:[{id:'original',name:'Moving lines'},{id:'cards',name:'Photo cards'},{id:'list',name:'Still list'}]},
  facts:{name:'Facts',layouts:[{id:'original',name:'Moving lines'},{id:'still',name:'Still lines'}]},
  trade:{name:'Shops and restaurants',layouts:[{id:'original',name:'Big words'},{id:'photo',name:'On a photo'}]},
  gone:{name:'Sold-out product',layouts:[{id:'original',name:'Full photo'},{id:'card',name:'Card on colour'}]},
  plates:{name:'Three plates',layouts:[{id:'original',name:'Three in a row'},{id:'tall',name:'One large, two small'}]},
  hello:{name:'Write to us',layouts:[{id:'original',name:'Words between photos'},{id:'plain',name:'Words only'}]},
  pan:{name:'Wide photo',layouts:[{id:'original',name:'Photo only'},{id:'words',name:'Photo and words'}]},
  foot:{name:'Foot'}},
 items:[
  {id:'tomato',name:'Crushed tomato',price:65,unit:'400 g',img:'photos/tomato.webp',more:'photos/pan.webp',tin:'tomato',text:'Thick, bright and only lightly salted. The start of most sauces.',inside:'Tomato, tomato juice, salt.'},
  {id:'whole',name:'Whole peeled tomato',price:69,unit:'400 g',img:'photos/whole.webp',more:'photos/bowl.webp',tin:'whole',text:'Whole tomatoes in their own juice. Break them by hand.',inside:'Tomato, tomato juice.'},
  {id:'beans',name:'Red beans in a jar',price:89,unit:'350 g',img:'photos/beans.webp',more:'photos/shelf-sq.webp',text:'Cooked soft, still whole. Rinse, warm, done.',inside:'Red beans, water, salt.'},
  {id:'jackfruit',name:'Young jackfruit',price:75,unit:'500 g',img:'photos/jackfruit.webp',more:'photos/plate-rice.webp',tin:'jackfruit',text:'Picked green and cut in chunks. It takes on any curry.',inside:'Young jackfruit, water, salt.'},
  {id:'corn',name:'Sweetcorn',price:49,unit:'340 g',img:'photos/corn.webp',more:'photos/plate-noodle.webp',tin:'corn',text:'Sweet, crisp kernels. Straight from the tin into the pan.',inside:'Sweetcorn, water, salt.'},
  {id:'lychee',name:'Lychee in light syrup',price:95,unit:'565 g',img:'photos/lychee.webp',more:'photos/shelf-sq.webp',tin:'lychee',text:'Whole, peeled and stoned. Best very cold.',inside:'Lychee, water, sugar.'},
  {id:'coconut',name:'Coconut cream',price:59,unit:'400 ml',img:'photos/coconut.webp',more:'photos/plate-noodle.webp',tin:'coconut',soldOut:true,text:'Thick on top, thin below. Shake it or spoon it.',inside:'Coconut, water.'},
  {id:'mackerel',name:'Mackerel in tomato',price:55,unit:'155 g',img:'photos/mackerel.webp',more:'photos/plate-rice.webp',tin:'mackerel',text:'Two fillets and a spoon of sauce. Good on hot rice.',inside:'Mackerel, tomato, chilli, salt.'},
  {id:'sambal',name:'Shallot sambal',price:79,unit:'150 g',img:'photos/sambal.webp',more:'photos/plate-satay.webp',text:'Red chilli and fried shallot in oil. Start with half a spoon.',inside:'Chilli, shallot, oil, salt, sugar.'},
  {id:'ijo',name:'Green sambal',price:79,unit:'150 g',img:'photos/ijo.webp',more:'photos/plate-satay.webp',text:'Green chilli, sharper and lighter than the red one.',inside:'Green chilli, shallot, oil, salt.'},
  {id:'mango',name:'Mango slices',price:85,unit:'425 g',img:'photos/mango.webp',more:'photos/shelf-sq.webp',tin:'mango',action:'preorder',ready:'after the next harvest',text:'Tinned once a year, when the fruit is ripe. Order ahead.',inside:'Mango, water, sugar.'},
  {id:'case',name:'Mixed case of twelve',price:null,unit:'12 tins',img:'photos/shelf-sq.webp',more:'photos/shelf.webp',action:'trade',text:'You choose what goes in. Made for shops, cafes and gifts.',inside:'Any twelve tins or jars from the shop.'}],
 actImage:''};
