// Everything a shop can change without touching the design: colours, letters, sections, products, forms.
(()=>{
const G='https://fonts.googleapis.com/css2?family=',P=n=>'photos/'+n+'.webp';
const size={name:'Size',values:['250 g','1 kg']},grind={name:'Grind',values:['Whole bean','Espresso','Filter','French press']};
const ready='after the next roast, date agreed in chat';
window.SITE={id:'slow-pour',name:'Nalar',currency:'฿',main:'buy',actions:['buy','book','sample','preorder','trade','visit','event','notify','quote'],
 acts:{
  buy:{label:'Shop all coffee',short:'Shop'},
  book:{label:'Book a class',short:'Classes',item:'Book this class',title:'Book a coffee class',intro:'Small groups at the roastery table. Pick a class, a day and a time. Your place is set once we confirm it in chat.',itemLabel:'Which class?',fields:['item','people','day','time','name','phone','note']},
  sample:{label:'Order tasting samples',short:'Samples',title:'Taste before you choose',intro:'Choose up to 4 small samples. We confirm the cost of sending them in chat.',send:'Ask for samples',fields:[{id:'coffee',label:'Which coffees?',type:'choice',multi:true,need:true,values:[['House espresso','p-house-espresso'],['House blend','p-house-blend'],['House decaf','p-house-decaf'],['Selected filter','p-selected-filter'],['Hill garden lot','p-new-release']].map(([name,i])=>({name,img:P(i)}))},{id:'brew',label:'How do you brew at home?',type:'choice',values:['Espresso machine','Pour over','French press','Moka pot','Not sure']},'name','phone','address']},
  preorder:{label:'Pre-order coffee',short:'Pre-order',item:'Pre-order',title:'Pre-order',intro:'We roast after you order. Choose the coffee, the size and the grind, and we agree the date in chat.'},
  trade:{label:'Serve our coffee',short:'Wholesale',title:'Coffee for your cafe or office',intro:'Tell us about the place and how much you pour in a week. We answer with a price list in chat.',send:'Ask for the price list',fields:['business',{id:'place',label:'What kind of place?',type:'choice',values:['Cafe','Restaurant','Office','Hotel or homestay','Shop'],need:true},{id:'want',label:'What do you need?',type:'choice',multi:true,need:true,values:['Coffee beans','Machine and grinder advice','Staff training','Tasting at our table']},'amount','name','phone','note']},
  visit:{label:'Visit the roastery',short:'Visit us',title:'Come by the roastery',intro:'See the roaster, smell the sacks and have a cup with us. Pick a day that suits you.',fields:['day','time','people','name','phone','note']},
  event:{label:'Coffee for an event',short:'Events',title:'A coffee bar for your event',intro:'We bring the machine, the cups and the beans. Tell us about the day.'},
  quote:{label:'Ask us something',short:'Ask us',title:'Ask us something',intro:'About a grind, a recipe, an order or a gift. We answer in chat.',send:'Send question',fields:[{id:'topic',label:'What is it about?',type:'choice',values:['Choosing a coffee','How to brew','My order','A gift'],need:true},'area','name','phone']},
  notify:{title:"Tell me when it's back"}},
 palettes:[
  {id:'original',name:'Original',primary:'#000000',accent:'#7a382b',background:'#f5f6f1',text:'#000000',sale:'#a3281b'},
  {id:'green-bean',name:'Green bean',primary:'#1f2d20',accent:'#5d6b34',background:'#f3f3e8',text:'#141a12',sale:'#a3341f'},
  {id:'blue-hour',name:'Blue hour',primary:'#14243a',accent:'#3f6896',background:'#f1f3f5',text:'#0f1824',sale:'#a3281b'},
  {id:'late-roast',name:'Late roast',primary:'#e9d9bd',accent:'#a4532f',background:'#17120f',text:'#f3eadb',sale:'#ff9a7a'},
  {id:'milk-and-cherry',name:'Milk and cherry',primary:'#4a0f1c',accent:'#a3222a',background:'#fbf4ee',text:'#2a0c12',sale:'#a3222a'}],
 derive:(p,h)=>{const o=h.original,K='#000000',W='#ffffff',light=h.contrast(p.background,K)>h.contrast(p.background,W),m=h.mix;
  const ann=o?'#4f4a31':m(p.accent,K,.42),band=o?'#231f20':light?m(p.primary,K,.35):m(p.background,W,.1),deep=o?'#3a1408':m(p.accent,K,.68),paper=o?W:light?m(p.background,W,.55):m(p.background,W,.06),grey=o?'#e6e6e5':m(p.background,light?K:W,.07);
  const p1=o?'#4c3213':m(p.accent,K,.5),p2=o?'#b19367':m(p.accent,W,.5),p3=o?'#9c6a49':m(p.accent,W,.16);
  const chip=m(p.primary,h.readable(p.primary,p.background,W,K),.2);
  return{chip,'on-chip':h.readable(chip,p.background,W,K),ann,'on-ann':h.readable(ann,p.background,W),band,'on-band':h.readable(band,p.background,W),deep,'on-deep':h.readable(deep,W),paper,'on-paper':h.readable(paper,p.text),grey,'on-grey':h.readable(grey,p.text),
   box:o?'#6b6854':m(p.accent,K,.25),'on-box':h.readable(o?'#6b6854':m(p.accent,K,.25),W),
   b1:o?'#8b0d0d':m(p.accent,K,.3),b2:o?'#b81a1a':p.accent,b3:o?'#560505':m(p.accent,K,.5),p1,p2,p3,
   r1:o?'#b9551c':m(p.accent,W,.35),r2:o?'#6a6a2c':m(p.primary,W,.2),r3:o?'#5f2c12':m(p.accent,K,.35),
   'ink-photo':light?m(p.text,K,.5):m(p.background,K,.3),'lit-photo':light?m(p.background,W,.5):m(p.text,W,.5),floor:'#ececee',night:'#15130b','m-paper':h.fade(p.text,paper,.36)}},
 fonts:[
  {id:'original',name:'Original',head:"'Newsreader',serif",body:"'Libre Franklin',sans-serif",href:G+'Newsreader:ital,opsz,wght@0,6..72,300..500;1,6..72,300..500&family=Libre+Franklin:wght@300..700&display=swap'},
  {id:'old-library',name:'Old library',head:"'EB Garamond',serif",body:"'Figtree',sans-serif",href:G+'EB+Garamond:ital,wght@0,400..500;1,400..500&family=Figtree:wght@300..700&display=swap'},
  {id:'sharp-menu',name:'Sharp menu',head:"'Playfair Display',serif",body:"'Karla',sans-serif",href:G+'Playfair+Display:ital,wght@0,400..500;1,400..500&family=Karla:wght@300..700&display=swap'},
  {id:'tall-label',name:'Tall label',head:"'Instrument Serif',serif",body:"'Hanken Grotesk',sans-serif",href:G+'Instrument+Serif:ital@0;1&family=Hanken+Grotesk:wght@300..700&display=swap'}],
 blocks:{
  header:{name:'Top bar',layouts:[{id:'original',name:'Menu in the middle'},{id:'centre',name:'Name in the middle'}]},
  hero:{name:'Opening',layouts:[{id:'original',name:'Full photo, three stories'},{id:'split',name:'Photo beside words'},{id:'poster',name:'Big words at the top'}]},
  usp:{name:'Three facts',layouts:[{id:'original',name:'One line'},{id:'dark',name:'One dark line'}]},
  shop:{name:'Shop with tabs',layouts:[{id:'original',name:'Four in a row, dark'},{id:'light',name:'Four in a row, light'},{id:'big',name:'Three large'}]},
  house:{name:'House coffees',layouts:[{id:'original',name:'Three panels'},{id:'joined',name:'Panels edge to edge'},{id:'rows',name:'Wide rows'}]},
  statement:{name:'One sentence',layouts:[{id:'original',name:'In the middle'},{id:'left',name:'Large, on the left'}]},
  panels:{name:'Class and samples',layouts:[{id:'original',name:'Two photos'},{id:'cards',name:'Words under photos'}]},
  words:{name:'Customer words',layouts:[{id:'original',name:'Cards in a row'},{id:'quote',name:'One large quote'}]},
  collab:{name:'Made together',layouts:[{id:'original',name:'Photo right'},{id:'flip',name:'Photo left'},{id:'full',name:'Full photo'}]},
  served:{name:'Where to drink',layouts:[{id:'original',name:'Large and small photos'},{id:'even',name:'Same size photos'},{id:'list',name:'Address list'}]},
  journal:{name:'Journal',layouts:[{id:'original',name:'Four in a row'},{id:'lead',name:'One large, then small'}]},
  footer:{name:'Bottom of the page',layouts:[{id:'original',name:'Huge name'},{id:'light',name:'Huge name, light'}]},
  range:{name:'All products',layouts:[{id:'original',name:'Four in a row'},{id:'three',name:'Three in a row'}]},
  questions:{name:'Questions',layouts:[{id:'original',name:'In the middle'}]},roastery:{name:'Roastery photo',layouts:[{id:'original',name:'Words on the photo'}]},
  opening:{name:'First words',layouts:[{id:'original',name:'Dark'}]},purpose:{name:'What we believe',layouts:[{id:'original',name:'Two columns'}]},classes:{name:'The bar',layouts:[{id:'original',name:'Words above a wide photo'},{id:'side',name:'Words beside the photo'}]},crew:{name:'Who we are',layouts:[{id:'original',name:'Shifted rows'},{id:'even',name:'Four in a row'}]}},
 kinds:[['coffee','Coffee'],['together','Made together'],['tools','Tools'],['class','Classes']],
 /** The four picture cards of the home page under each tab, in order */
 tabs:[['coffee','Coffee',['season-box','hill-garden','drip-bags','discovery-set','monthly-coffee','selected-filter']],['together','Made together',['porcelain-cup','bar-towels','chocolate-pair','season-box','tasting-notebook']],['tools','Tools',['ridge-dripper','stoneware-cup','filter-papers','clay-server','tasting-notebook']]],
 cafes:[['Corner Coffee','Old town','cafe-1'],['Kopi Pagi','Station road','cafe-2',1],['Morning Bakery','River side','cafe-3'],['Blue Door','Market lane','cafe-4'],['Slow Corner','Hill street','cafe-5',1],['The Yard','Two places','cafe-6'],['Your cafe','Ask us how','bar-machine',1]],
 items:[
  {id:'house-espresso',name:'House Espresso',line:'Single origin, washed',notes:'Palm Sugar + Mandarin + Round',kind:'coffee',price:380,priceText:'From ฿380',prices:{'1 kg':1290},img:P('p-house-espresso'),cut:P('bag-1'),tone:1,text:'The coffee we drink every morning. Sweet and round on its own, and still there under milk.',facts:['Roasted for espresso','Washed','Medium roast','Tastes like palm sugar and mandarin'],options:[size,grind]},
  {id:'house-blend',name:'Espresso Blend',line:'Blend, two origins',notes:'Burnt Caramel + Cashew + Full',kind:'coffee',price:350,priceText:'From ฿350',prices:{'1 kg':1190},img:P('p-house-blend'),cut:P('bag-2'),tone:2,text:'Two coffees that do one job: a thick, easy cup that forgives a rushed morning.',facts:['Roasted for espresso','Natural and washed','Medium dark roast','Tastes like burnt caramel and cashew'],options:[size,grind]},
  {id:'house-decaf',name:'House Decaf',line:'Single origin, natural',notes:'Cocoa Nib + Almond Biscuit + Smooth',kind:'coffee',price:390,priceText:'From ฿390',prices:{'1 kg':1320},img:P('p-house-decaf'),cut:P('bag-3'),tone:3,text:'For the cup after dinner. All of the cocoa, none of the staring at the ceiling.',facts:['Decaf','Roasted for espresso and filter','Medium roast','Tastes like cocoa nib and almond biscuit'],options:[size,grind]},
  {id:'selected-filter',name:'Selected Filter',line:'Changes every few weeks',notes:'Peach + Black Tea + Floral',kind:'coffee',price:460,priceText:'From ฿460',prices:{'1 kg':1590},img:P('p-selected-filter'),cut:P('bag-4'),tone:2,text:'One light, clear coffee at a time, picked for pour over. When it is gone, the next one comes.',facts:['Roasted for filter','Washed','Light roast','Tastes like peach and black tea'],options:[size,grind]},
  {id:'hill-garden',name:'Hill Garden',line:'New lot, small batch',notes:'Red Plum + Hibiscus + Silky',kind:'coffee',price:540,action:'preorder',ready,isNew:1,img:P('p-new-release'),shop:P('bag-dark'),cut:P('bag-5'),tone:3,text:'A small lot with a loud, red fruit cup. We roast it to order, so tell us how much you want.',facts:['Roasted for filter','Natural','Light roast','Tastes like red plum and hibiscus'],options:[{name:'Size',values:['200 g','400 g']},grind]},
  {id:'season-box',name:'Season Box',line:'Three coffees and a cup',kind:'together',price:1450,img:P('red-box'),text:'Three bags of coffee and one porcelain cup in a black box. It closes with a small click.',facts:['3 bags of 200 g','1 porcelain cup','Black gift box','A card with your own words']},
  {id:'drip-bags',name:'Drip Coffee Bags',line:'Hang, pour, drink',kind:'coffee',price:320,priceText:'From ฿320',prices:{'30 bags':860},img:P('p-drip-bags'),text:'A paper filter with the coffee already in it. All you need is a cup and hot water.',facts:['Ground for filter','Each bag is sealed','Good for the office or a trip'],options:[{name:'Box',values:['10 bags','30 bags']}]},
  {id:'discovery-set',name:'Small Bag Collection',line:'Six coffees to try',kind:'coffee',price:980,img:P('p-six'),words:['Small Bag Collection','Six to try','Six little bags, each enough for three or four cups. A gentle way to find the one you will keep buying.'],text:'Six little bags, each enough for three or four cups. A gentle way to find the one you will keep buying.',facts:['6 bags of 60 g','Espresso and filter coffees','Tasting card for each one'],options:[{name:'Roast',values:['Mixed','Espresso only','Filter only']},grind]},
  {id:'monthly-coffee',name:'Coffee Every Month',line:'Pre-order for 3 months',kind:'coffee',price:1050,action:'preorder',ready:'first bag '+ready,img:P('p-monthly'),text:'One bag a month for three months. You choose the kind, we choose the coffee.',facts:['3 bags of 250 g, one each month','Change the grind any time in chat','Pay after we confirm'],options:[{name:'Kind',values:['Espresso','Filter','Surprise me']},grind]},
  {id:'porcelain-cup',name:'Porcelain Cup',line:'Made with a small studio',kind:'together',price:690,img:P('red-cup'),text:'Thin at the lip, heavy at the foot, with one quiet step where your fingers rest.',facts:['Porcelain','Holds 200 ml','Wash by hand to keep the surface']},
  {id:'bar-towels',name:'Bar Towels',line:'Set of three',kind:'together',price:520,img:P('red-towels'),text:'Three woven cloths for the counter: one for steam, one for hands, one for show.',facts:['Woven cotton','40 x 60 cm','Three patterns in a set']},
  {id:'chocolate-pair',name:'Chocolate Pair',line:'Dark sea salt, milk original',kind:'together',price:360,img:P('choc'),text:'Two bars made with a chocolate maker we like. Both have our espresso ground into them.',facts:['2 bars of 70 g','Contains milk','Keep it away from the sun']},
  {id:'ridge-dripper',name:'Ridge Dripper',line:'Steel, for 1 to 3 cups',kind:'tools',price:1290,img:P('p-dripper'),text:'Ridged steel that keeps the paper off the wall, so water runs through evenly.',facts:['Stainless steel','Wooden handle','Fits our cone papers']},
  {id:'stoneware-cup',name:'Stoneware Cup',line:'Speckled, by hand',kind:'tools',price:590,soldOut:true,img:P('p-cup'),text:'Thrown by hand, so no two specks match. The next firing has not started yet.',facts:['Stoneware','Holds 280 ml','Each one is a little different']},
  {id:'filter-papers',name:'Filter Papers',line:'Box of 100',kind:'tools',price:180,priceText:'From ฿180',prices:{'Large':210},img:P('p-papers'),text:'Thick cone papers. Rinse once, then brew.',facts:['100 sheets','Cone shape','Fits the Ridge Dripper'],options:[{name:'Size',values:['Small','Large']}]},
  {id:'clay-server',name:'Clay Server',line:'Holds 600 ml',kind:'tools',price:1150,img:P('p-server'),text:'A white clay server with a wooden collar, so you can pour while it is hot.',facts:['Glazed clay','Wooden collar','Holds 600 ml']},
  {id:'tasting-notebook',name:'Tasting Notebook',line:'64 pages',kind:'tools',price:240,img:P('notebook'),text:'Room for what you tasted, what you changed and what you will never do again.',facts:['64 pages','Brown card cover','Fits a back pocket']},
  {id:'cupping-hour',name:'Cupping Hour',line:'Taste six coffees side by side',kind:'class',price:450,minutes:60,action:'book',img:P('pair-left'),text:'Six bowls, one spoon, no wrong answers. You leave knowing what you like.',facts:['About 60 minutes','Up to 8 people','No experience needed']},
  {id:'home-brew',name:'Brew at Home',line:'Pour over, step by step',kind:'class',price:850,minutes:120,action:'book',img:P('pair-right'),text:'Bring your own dripper or use ours. We fix one thing at a time until it tastes right.',facts:['About 2 hours','Up to 6 people','Coffee to take home']},
  {id:'first-espresso',name:'First Espresso',line:'Grind, dose, pour',kind:'class',price:1400,minutes:180,action:'book',img:P('bar-machine'),text:'Three hours behind the machine: grinding, timing and steaming milk without the noise.',facts:['About 3 hours','Up to 4 people','For home and cafe beginners']}],
 openDays:[1,2,3,4,5,6],hours:[9,17],actImage:P('pair-left'),pay:['Bank transfer','QR payment','Cash on delivery'],
 ready(K){window.ROAST&&ROAST.draw(K)}};
})();
