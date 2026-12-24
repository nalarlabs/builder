// Words, goods, colours and letters of this page. Change things here; the pages draw themselves from it.
const size=['30 x 40 cm','50 x 70 cm','70 x 100 cm'];
const print=(id,name,price,sh,set,text,x={})=>({id,name,price,sh,set,text,img:`photos/${id}.webp`,frame:`photos/${id}-frame.webp`,specs:['Photo print on matt cotton paper','White border of 3 cm','Comes rolled, without a frame'],...(price!=null&&!x.soldOut?{options:[{name:'Size',values:size}]}:{}),...x});
window.SITE={id:'loud-holiday',name:'Nalar',currency:'฿',main:'buy',actions:['buy','quote','book','preorder','notify'],
 acts:{
  buy:{label:'Shop now',short:'Shop'},
  quote:{label:'Ask the price',short:'Ask',item:'Ask the price',title:'Ask the price',intro:'Large prints are made one at a time. Tell us the wall and we answer with a price in chat.',itemLabel:'Which print?',
   fields:['item',{id:'finish',type:'choice',label:'How should it come?',need:true,values:['Paper only','Black frame','White frame','Not sure yet']},'size','when','area','name','phone'],send:'Ask the price'},
  book:{label:'Book a shoot',short:'Book',item:'Book this',title:'Book a shoot',intro:'Pick a day and a time. It is set once we confirm it in chat.',itemLabel:'What should we shoot?',
   fields:['item','day','time',{id:'place',type:'choice',label:'Where?',need:true,values:['At the studio','At your shop','Outside']},'name','phone','note'],send:'Send request'},
  preorder:{label:'Pre-order the book',short:'Pre-order',title:'Pre-order the book',intro:'The book is not printed yet. Leave your name and we confirm the price and the date in chat.',itemLabel:'Which one?'},
  notify:{title:'Tell me when it is back',intro:'Leave your number. We write to you when a new print is ready.',itemLabel:'Which one?'}},
 // primary = first loud band and round buttons, accent = second loud band
 palettes:[
  {id:'original',name:'Red, yellow, black',primary:'#ea0507',accent:'#ffd500',background:'#ffffff',text:'#090909',sale:'#c40406'},
  {id:'harbour',name:'Harbour',primary:'#1440b4',accent:'#ffa63d',background:'#ffffff',text:'#0a1024',sale:'#b3261e'},
  {id:'lemon-stand',name:'Lemon stand',primary:'#0a6a3c',accent:'#ffe45c',background:'#fffdf2',text:'#0c1a12',sale:'#b3261e'},
  {id:'night-swim',name:'Night swim',primary:'#ff6a4d',accent:'#37d0dc',background:'#0b1230',text:'#f6f1e4',sale:'#ff9a8a'},
  {id:'sorbet',name:'Sorbet',primary:'#b3154f',accent:'#ffb7c8',background:'#fff8f5',text:'#240813',sale:'#a3154a'}],
 derive(p,h){const o=h.original,ink=p.text,far=(c,bg,k)=>h.contrast(c,bg)>=k;return{
  'on-c1':o?'#ffffff':h.on(p.primary,p.background,p.text),
  rib2:far(p.primary,p.accent,3)?p.primary:h.readable(p.accent,ink,p.background),  // big words on the second band
  badge:far(p.primary,ink,1.7)?p.primary:p.accent,                                  // round button on the dark band
  'on-badge':far(p.primary,ink,1.7)?(o?'#ffffff':h.on(p.primary,p.background,p.text)):h.on(p.accent,p.text),
  c1h:far(p.primary,ink,1.7)?ink:p.accent,'on-c1h':far(p.primary,ink,1.7)?h.on(ink,p.background):h.on(p.accent,p.text), // round button under the mouse
  pick:far(p.primary,p.accent,3)?p.primary:h.readable(p.accent,p.background,ink),     // chosen name in the list
  foot:o?'#e5e5e5':h.mix(p.background,ink,.1),'foot-muted':h.fade(ink,o?'#e5e5e5':h.mix(p.background,ink,.1),.3),
  paper:p.background}},
 fonts:[
  {id:'original',name:'Tall and tight + typewriter',head:"'League Gothic','Arial Narrow',sans-serif",body:"'Special Elite','Courier New',monospace",href:'https://fonts.googleapis.com/css2?family=League+Gothic:wdth@75..100&family=Special+Elite&display=swap'},
  {id:'block',name:'Heavy block + clean typewriter',head:"'Anton',Impact,sans-serif",body:"'Courier Prime','Courier New',monospace",href:'https://fonts.googleapis.com/css2?family=Anton&family=Courier+Prime:wght@400;700&display=swap'},
  {id:'shoulders',name:'Workshop sign + receipt',head:"'Big Shoulders Display',Impact,sans-serif",body:"'IBM Plex Mono',monospace",href:'https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@900&family=IBM+Plex+Mono:wght@400;600&display=swap'}],
 blocks:{
  header:{name:'Menu',layouts:[{id:'original',name:'Floating over the page'},{id:'solid',name:'Solid bar'}]},
  hero:{name:'Opening photo',layouts:[{id:'original',name:'Photo with two ribbons'},{id:'split',name:'Big words beside a photo'},{id:'poster',name:'Words on the photo'}]},
  series:{name:'Series list',layouts:[{id:'original',name:'Centred names'},{id:'rows',name:'Names in rows'},{id:'photos',name:'Names with photos'}]},
  making:{name:'Behind the photo',layouts:[{id:'original',name:'Wide photo'},{id:'split',name:'Photo beside the title'}]},
  book:{name:'The book',layouts:[{id:'original',name:'Word cut in two'},{id:'side',name:'Photo beside words'}]},
  photo:{name:'One big photo',layouts:[{id:'original',name:'Edge to edge'},{id:'pinned',name:'Pinned, a little tilted'}]},
  words:{name:'Big statements',layouts:[{id:'original',name:'Centred'},{id:'steps',name:'Left and right'},{id:'band',name:'On a loud band'}]},
  story:{name:'Our story',layouts:[{id:'original',name:'Two columns'}]},
  about:{name:'About',layouts:[{id:'original',name:'Photo over giant words'},{id:'side',name:'Photo beside words'}]},
  gifts:{name:'Gifts',layouts:[{id:'original',name:'Loose, tilted'},{id:'strip',name:'Strip to swipe'},{id:'straight',name:'Straight grid'}]},
  footer:{name:'Footer',layouts:[{id:'original',name:'Round buttons and giant name'},{id:'compact',name:'Small'}]}},
 sets:[['long-summer','Long summer'],['poolside','Poolside'],['two-chairs','Two chairs'],['small-finds','Small finds'],['studio-days','Studio days'],['stripes','Stripes & shade'],['posters','Posters'],['gifts','Gifts'],['shoots','Shoots']],
 items:[
  print('blue-shade','Blue shade',2400,'p','long-summer','A parasol, a flat sea and nobody in a hurry. Taken a little before noon, when the shadow is still blue.',{tag:'Open edition'}),
  print('water-ring','Water ring',2400,'l','poolside','One ring, one ladder and the light moving on the floor of the pool. It looks different every time you pass it.',{tag:'Open edition'}),
  print('red-seat','Red seat',null,'p','two-chairs','The largest print in the series, made one at a time. The price depends on the size and the frame.',{tag:'Large print',loud:true}),
  print('found-things','Found things',1900,'s','small-finds','Shells, a star and sand that got everywhere. A small print for a small wall.'),
  print('hat-on-stripe','Hat on stripe',1900,'p','stripes','A straw hat left on a towel. Red and white, then red and white again.',{tag:'New'}),
  print('yellow-towel','Yellow towel',1900,'l','long-summer','The quiet corner of the beach. Good over a desk or a bed.',{soldOut:true,tag:'Sold out',loud:true}),
  print('from-above','From above',null,'l','stripes','The whole beach seen from high up. Made to order in any size up to two metres.',{tag:'Large print',loud:true}),
  print('empty-seats','Empty seats',2400,'l','two-chairs','Two chairs, one shade. Someone will be back soon.'),
  print('ladder','The ladder',1900,'p','poolside','The first step into the water is always the cold one.'),
  print('half-shade','Half shade',1900,'s','stripes','Part of a parasol, cropped close until it is nearly a drawing.',{tag:'New'}),
  print('tripod','Waiting for light',2400,'p','studio-days','The camera on the sand between two photos. A working day.'),
  print('ball-poster','Beach ball poster',690,'p','posters','The same picture on lighter paper at a smaller price. Made for kitchens and first flats.',{options:null,specs:['Poster on 200 gram paper','50 x 70 cm','Comes rolled, without a frame']}),
  print('parasol-poster','Red parasol poster',690,'p','posters','Red, white and a very blue sky, on lighter paper.',{options:null,specs:['Poster on 200 gram paper','50 x 70 cm','Comes rolled, without a frame']}),
  {id:'book',name:'Long Summer',price:1290,sh:'l',set:'long-summer',action:'preorder',ready:'date to be set',tag:'Pre-order',loud:true,img:'photos/book.webp',pics:['photos/book.webp','photos/book-cover.webp','photos/book-spine.webp','photos/blue-shade.webp','photos/red-seat.webp'],text:'A whole season in one book. Parasols, pools, chairs with nobody in them. No long texts, one picture at a time, and room around each of them.',specs:['Hard cover, thread-sewn','Text in English','24 x 32 cm'],options:[{name:'Edition',values:['The book','Signed book']}]},
  {id:'candle',name:'Sea candle',price:590,sh:'p',set:'gifts',img:'photos/candle.webp',pics:['photos/candle.webp','photos/candle-close.webp'],text:'A red pot with a soft smell of salt and sun. Use the pot for pencils when it is finished.',specs:['Soy wax in a ceramic pot','About 200 grams']},
  {id:'puzzle',name:'Parasol puzzle',price:890,sh:'p',set:'gifts',img:'photos/puzzle.webp',pics:['photos/puzzle.webp','photos/puzzle-close.webp'],text:'Five hundred pieces, and a lot of them are blue. Sorry about that.',specs:['500 pieces','50 x 70 cm when finished']},
  {id:'cards',name:'Three postcards',price:190,sh:'p',set:'gifts',img:'photos/cards.webp',pics:['photos/cards.webp','photos/cards-close.webp'],text:'Three cards to send, or to keep on the fridge.',specs:['Set of 3','10 x 15 cm']},
  {id:'surprise',name:'Six surprise prints',price:950,sh:'p',set:'gifts',soldOut:true,tag:'Sold out',loud:true,img:'photos/surprise.webp',pics:['photos/surprise.webp','photos/found-things.webp'],text:'Six small prints, chosen by us, closed envelope. No swaps, that is the fun.',specs:['Six prints','13 x 18 cm']},
  {id:'tote',name:'Print bag',price:450,sh:'l',set:'gifts',img:'photos/tote.webp',pics:['photos/tote.webp'],text:'A strong cotton bag. A rolled print fits in it.',specs:['Cotton','38 x 42 cm']},
  {id:'mug',name:'Darkroom mug',price:390,sh:'s',set:'gifts',img:'photos/mug.webp',pics:['photos/mug.webp'],text:'For the coffee you forget next to the printer.',specs:['Ceramic','300 ml']},
  {id:'shoot-goods',name:'Product shoot',price:6500,unit:'from',minutes:180,sh:'l',set:'shoots',action:'book',img:'photos/shoot-goods.webp',pics:['photos/shoot-goods.webp','photos/tripod.webp'],text:'Your products, our light. We plan the pictures together before the day.',specs:['About 3 hours','Up to 10 products','The final price is confirmed in chat']},
  {id:'shoot-place',name:'Shop or cafe shoot',price:8500,unit:'from',minutes:240,sh:'p',set:'shoots',action:'book',img:'photos/shoot-place.webp',pics:['photos/shoot-place.webp','photos/tripod.webp'],text:'We come to your place and photograph it the way a regular sees it.',specs:['About 4 hours','At your address','The final price is confirmed in chat']}],
 openDays:[1,2,3,4,5,6],hours:[9,17],actImage:'photos/tripod.webp',
 ready(Kit){window.UI?.draw(Kit)}};
