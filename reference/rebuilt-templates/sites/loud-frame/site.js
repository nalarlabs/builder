// Everything the owner can change: colours, letters, layouts, products, days and forms. All of it is sample content.
// act.html without a choice opens the tasting form
if(/act\.html$/.test(location.pathname)&&!/[?&]do=/.test(location.search)&&!/[?&]item=/.test(location.search))history.replaceState(null,'','act.html?do=visit'+location.search.replace('?','&')+location.hash);
(()=>{
const P=(id,name,primary,accent,background,text,sale='#b3261e',x={})=>({id,name,primary,accent,background,text,sale,...x});
const F='https://fonts.googleapis.com/css2?family=';
const age={id:'age',label:'Your age',type:'choice',values:['I am 21 or older'],need:1};
const two=(id,name)=>({id,name});
window.SITE={id:'loud-frame',name:'Nalar',currency:'Rp ',main:'buy',actions:['buy','visit','reserve','preorder','event','trade','notify'],
acts:{
 buy:{label:'Shop Nalar',short:'Shop'},
 visit:{label:'Come and taste',short:'Taste',item:'Taste it first',title:'Come taste',intro:'Three small glasses, one table, no speech. Pick a day and tell us how many chairs.',fields:['day','time','people',age,'name','phone','note'],send:'Ask for a seat'},
 reserve:{label:'Save a table',short:'Tables',title:'Save a table',intro:'For dinner, or for one drink that becomes dinner. The table is yours once we say yes in chat.',fields:['people','day','time','name','phone','note'],send:'Ask for a table'},
 preorder:{title:'Next barrel',intro:'It is not ready, and we will not rush it. Put your name down and we write when it opens.',fields:['item','qty','how',age,'name','phone','note'],send:'Put my name down'},
 event:{label:'Pour a party',short:'Events',title:'Pour a party',intro:'Tell us who is coming and what they are celebrating. We answer with ideas and a price.',send:'Send the plan'},
 trade:{label:'Order for a business',short:'Business',title:'Stock up',intro:'For bars, shops and offices with good taste. Tell us what and how much. We answer with a price in chat.',send:'Ask for a price'},
 quote:{title:'Ask us'},
 notify:{title:'Say when',intro:'It is sold out. Leave your number and we write once, when it is back.',send:'Tell me'}},
palettes:[
 P('original','Original green','#0daf1e','#e3ddc2','#faf6e6','#101010','#b3261e',{sand:'#ece8da',card:'#e3ddc2'}),
 P('cola','Cola red','#e02b1d','#ffd3b8','#fff4ea','#1d0a07','#a31212'),
 P('ink-blue','Blue label','#2b4df0','#cdd6ff','#f4f2ea','#0d1230'),
 P('mango','Mango','#ffab1a','#ffe0a0','#fffaf0','#201304'),
 P('after-dark','After dark','#b9f227','#3a4128','#15170f','#f4f3e6','#ff9a8a')],
// same rules as our first version: text colours are chosen so they stay readable
derive(p,h){const paper=p.background,ink=h.readable(paper,p.text),shade=t=>{let c=h.mix(paper,ink,t);while(t>.005&&h.contrast(ink,c)<4.5)c=h.mix(paper,ink,t-=.01);return h.contrast(ink,c)<4.5?paper:c},green=h.readable(p.primary,ink,paper),on=h.readable(ink,'#ffffff',paper);
 return{green:p.primary,'on-green':green,'on-c1':green,ink,'on-ink':on,'on-inv':on,cream:paper,sand:p.sand||shade(.06),card:p.card||shade(.11),tag:p.accent,'on-tag':h.readable(p.accent,ink,paper),line:ink+'1f',muted:ink}},
fonts:[
 {id:'original',name:'Poster and book',head:'Archivo,sans-serif',body:"'Libre Baskerville',Georgia,serif",href:F+'Archivo:wdth,wght@75..125,400..700&family=Libre+Baskerville&family=Sometype+Mono:wght@500;600&display=swap'},
 {id:'tall',name:'Tall and sharp',head:"'Big Shoulders Display',Impact,sans-serif",body:'Bitter,Georgia,serif',href:F+'Big+Shoulders+Display:wght@700;800&family=Bitter&family=JetBrains+Mono:wght@500;600&display=swap'},
 {id:'thai',name:'Round, with Thai letters',head:'Kanit,sans-serif',body:"Trirong,'Noto Serif Thai',Georgia,serif",href:F+'Kanit:wght@600&family=Trirong&family=Chakra+Petch:wght@500;600&display=swap'}],
blocks:{
 hero:{name:'Banner',layouts:[two('original','Full photo'),two('split','Words beside the photo'),two('poster','Colour poster')]},
 press:{name:'Articles',layouts:[two('original','Photos, words on hover'),two('below','Words under the photos'),two('list','List')]},
 origin:{name:'How it is made',layouts:[two('original','Words left and right'),two('bands','Colour band')]},
 gallery:{name:'Photo wall',layouts:[two('original','Small and tall'),two('wall','Even wall'),two('strip','Slide sideways')]},
 table:{name:'Long tables',layouts:[two('original','Quiet'),two('ways','With tables, tastings and events'),two('loud','Big on colour')]},
 story:{name:'Story (laptop only)',layouts:[two('original','Two columns')]},
 who:{name:'What is Nalar?',layouts:[two('original','Small list'),two('cards','Three big numbers')]},
 stack:{name:'Big words',layouts:[two('original','Pile up while scrolling'),two('solid','One solid block')]},
 ticker:{name:'Running words',layouts:[two('original','Thin line'),two('big','Giant')]},
 goods:{name:'Shop photos',layouts:[two('original','Two big photos'),two('framed','In frames'),two('wide','One above the other')]},
 foot:{name:'Footer',layouts:[two('original','Name on top'),two('dark','Black, name at the bottom')]},
 menu:{name:'Menu'},drink:{name:'The bottle'},item:{name:'Product'},
 shop:{name:'Shop',layouts:[two('original','One at a time'),two('all','Everything at once')]},
 next:{name:'What happens next'},more:{name:'Other ways'}},
openDays:[0,1,2,3,4,5,6],hours:[15,22],actImage:'photos/pour.webp',
freeDeliveryFrom:500000,
delivery:[{id:'std',name:'Standard, 2 to 4 days',price:20000},{id:'pickup',name:'Pick up at the shop',price:0}],
checkoutPay:[{id:'qris',name:'QRIS',note:'Scan with any bank or e-wallet app. You see the code on the next page.'},{id:'transfer',name:'Bank transfer',note:'You see the account and the exact amount on the next page, then upload your slip.'},{id:'cod',name:'Cash on delivery',note:'We confirm your order on WhatsApp first.'}],
shelf:['rum','tee','mug','plates','cloth','next','stripe'], // order in the shop
// kind decides the product page and the questions we ask: drink = age check and bottle packs, wear = size, home = no choice needed.
// photo = the picture has cubes that follow the main colour. minAge = ask the age at checkout.
items:[
  {id:'mug',kind:'home',name:'Porch Mug',group:'Goods',price:129000,img:'photos/mug.jpg',story:'For coffee before, and for hot rum after. The handle fits a whole hand.',facts:['Stoneware, glazed inside','Holds 350 ml','Fine in the dishwasher'],
   blocks:[['Size','9 cm tall, 8.5 cm wide'],['Care','Dishwasher and microwave are both fine.']],faq:[['What if it arrives broken?','Send us a photo within 2 days and we send a new one.'],['Do the colours vary?','A little. The glaze is dipped by hand.']],more:['photos/table-set.jpg'],line:['Fill','it','up']},
  {id:'rum',kind:'drink',name:'Nalar Rum',group:'Rum',price:389000,unit:'700 ml bottle',photo:'front',img:'photos/front.webp',minAge:21,
   choiceLabel:'How many bottles',choices:[{id:'1',name:'1 bottle',price:389000},{id:'3',name:'3 bottles',price:1109000},{id:'6',name:'6 bottles',price:2149000}]},
  {id:'tee',kind:'wear',name:'Table Tee',group:'Goods',price:189000,badge:'Cut to order',img:'photos/tee.jpg',
   story:'A plain tee for people who cook, pour and carry. It gets better once it has a stain with a story.',facts:['Heavy cotton jersey','Straight, roomy fit','Garment washed, so it will not shrink much'],
   choiceLabel:'Size',choices:[{id:'S',name:'S'},{id:'M',name:'M'},{id:'L',name:'L'},{id:'XL',name:'XL',soldOut:true}],
   sizes:[['Size','Chest','Length'],['S','100 cm','68 cm'],['M','106 cm','70 cm'],['L','112 cm','72 cm'],['XL','118 cm','74 cm']],
   blocks:[['Care','Wash cold with dark colours. Dry in the shade. Iron inside out.']],
   faq:[['How do I choose my size?','Measure a tee you like, flat, from armpit to armpit. Double it and compare with the chest size above.'],['Can I swap the size?','Yes, within 7 days, if it is unworn and still has its label.'],['How long does it take?','We cut each tee after you order. It leaves the workshop in about 5 days.']],
   more:['photos/shirt-stripe.jpg'],moreLabel:'Also coming in stripes',line:['Worn','at','home']},
  {id:'plates',kind:'home',name:'Shared Plates',group:'Goods',price:249000,badge:'Set of 4',img:'photos/plates.jpg',story:'Small plates for big tables. Four in a set, because someone always brings a friend.',facts:['Set of 4','Stoneware','They stack flat'],
   blocks:[['Size','18 cm across, 2 cm tall'],['Care','Dishwasher is fine.']],faq:[['Can I buy one plate?','Not yet. They come as a set of 4.'],['What if one arrives broken?','Send us a photo within 2 days and we replace it.']],more:['photos/table-set.jpg'],line:['Pass','it','on']},
  {id:'cloth',kind:'home',name:'Bar Cloth',group:'Goods',price:79000,img:'photos/cloth.jpg',story:'For spills, hot pans and waving from the porch.',facts:['Woven cotton','Loop for hanging','Softer after each wash'],
   blocks:[['Size','50 by 70 cm'],['Care','Machine wash warm.']],faq:[['Will the stripes run?','Wash it alone the first time, then wash it with anything.']],more:['photos/table-set.jpg'],line:['Dry','it','off']},
  {id:'next',kind:'home',name:'Next Barrel',group:'Rum',price:389000,unit:'700 ml bottle',action:'preorder',ready:'when the barrel says so',minAge:21,badge:'Pre-order',photo:'cap',img:'photos/cap.webp',
   story:'Barrel 08 is still in the corner, minding its business. Put your name on a bottle before it comes out.',facts:['700 ml, 40% alcohol','Same recipe as Barrel 07','You pay when it is ready'],
   blocks:[['How it works','Leave your name and how many bottles you want. We write to you in chat when the barrel is open.'],['For adults only','We ask your age now and check it again at the door.']],faq:[['Can I change my mind?','Yes. Tell us in chat before the bottles are filled.'],['Will it taste the same?','Close. Every barrel has its own small opinion.']],more:['photos/base.webp'],line:['Good','things','wait']},
  {id:'stripe',kind:'wear',name:'Stripe Tee',group:'Goods',price:209000,soldOut:true,badge:'Sold out',img:'photos/shirt-stripe.jpg',
   story:'The table tee, dressed for the harbour. The first ones are gone.',facts:['Heavy cotton jersey','Straight, roomy fit','Stripes woven in, not printed'],
   choiceLabel:'Size',choices:[{id:'S',name:'S'},{id:'M',name:'M'},{id:'L',name:'L'}],
   blocks:[['Care','Wash cold with dark colours. Dry in the shade.']],faq:[['Is it coming back?','That is the plan. Leave your number and we write to you once, when it does.']],more:['photos/tee.jpg'],line:['Back','some','day']}]};
for(const p of SITE.items)if(p.choices)p.options=[{name:p.choiceLabel,values:p.choices.map(c=>c.name)}];
})();
