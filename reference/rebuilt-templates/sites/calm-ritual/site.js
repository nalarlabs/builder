// Everything a shop can change without touching the design: colours, letters, sections, products, journal.
(()=>{
const G='https://fonts.googleapis.com/css2?family=',ph=n=>`photos/${n}.webp`;
const KINDS=[{id:'face',name:'Face',img:ph('kind-face')},{id:'body',name:'Body',img:ph('kind-body')},{id:'hands',name:'Hands',img:ph('kind-hands')},{id:'refills',name:'Refills',img:ph('kind-refills')}];
// price for each piece when 3, 6 or 9 are chosen together
const SET=[[3,5],[6,10],[9,15]],inSet=n=>`In a set of ${n}`;
const P=(id,name,kind,price,text,x={})=>({id,name,kind,price,img:ph(id),img2:ph(id+'-2'),text,note:x.note||text.split('. ')[0]+'.',action:'buy',prices:Object.fromEntries(SET.map(([n,c])=>[inSet(n),Math.round(price*(1-c/100))])),...x});
const items=[
 P('first-toner','First Water Toner','face',690,'A light, watery first step for after washing. Tip a little into one hand and pat it on before you reach for the towel. Write here how it feels, who it is for and how long a bottle lasts.',{was:790,note:'Tip a little into one hand and pat it on before you reach for the towel.'}),
 P('face-cream','Everyday Face Cream','face',890,'A soft cream in a small jar, made for the end of the morning and the end of the day. Take less than you think, warm it between two fingers, then press. Write here what is in it and why you chose it.'),
 P('linen-mist','Linen Body Mist','body',590,'A fine mist with a clean cotton smell. Keep it near the towels or in a bag for a warm afternoon. Write here how strong the smell is and how long it stays.',{note:'Hold it well away from you, press twice, and breathe out slowly.'}),
 P('clay-mask','Quiet Clay Mask','face',750,'A smooth clay mask for a slow evening once a week. Spread a thin layer, make tea, wash it off. Write here what kind of clay it is and where it comes from.',{soldOut:true}),
 P('evening-oil','Evening Face Oil','face',980,'Two or three drops, warmed in the hands, as the last step at night. Write here which oils are inside, in the order they are on the label.'),
 P('gel-cleanser','Soft Gel Cleanser','face',520,'A clear gel that turns to a small, quiet foam. One pump is enough. Write here if it has a smell, and how it rinses.'),
 P('morning-serum','Morning Serum','face',1090,'A thin serum in a dropper bottle. Use it before the cream, after the toner. Write here what makes it different from the cream, in one plain line.',{note:'One small drop on the forehead, then down to both cheeks.'}),
 P('body-lotion','Slow Body Lotion','body',650,'A pump bottle for beside the shower. Medium weight, dry to the touch before you get dressed. Write here the size and how many weeks it usually lasts.'),
 P('body-oil','Warm Body Oil','body',720,'A dry oil in a glass bottle. Use it on damp skin so that you need less. Write here what it smells of, or say that it has no smell.',{note:'A few drops for the neck and shoulders, on damp skin.'}),
 P('body-wash','Morning Body Wash','body',480,'A gentle wash with a green, leafy smell. Comes in two sizes, and the small one fits in a travel bag. Write here if a refill is ready.',{options:[{name:'Size',values:['250 ml','500 ml']}],prices:{'250 ml':480,'500 ml':820},priceText:'From ฿480'}),
 P('coffee-scrub','Coffee Body Scrub','body',560,'Ground coffee and sugar in a wide jar. Rub it on, stand still for a minute, rinse. Write here where the coffee comes from.'),
 P('cuticle-oil','Small Cuticle Oil','hands',320,'A tiny bottle for the desk or the bag. One drop for each hand is plenty. Write here which oils are inside.'),
 P('hand-cream','Plain Hand Cream','hands',380,'A tube that lives next to the sink. It sinks in fast, so the phone stays clean. Write here if it has a smell.'),
 P('hand-balm','Hand Balm Tin','hands',290,'A firm balm in a flat tin. Warm it with a finger first. Write here what it is made of.'),
 P('hand-refill','Hand Wash Refill','refills',420,'A pouch that fills the glass bottle twice. Cut the corner, pour, done. Write here how to send the empty pouch back.'),
 P('wash-refill','Body Wash Refill','refills',620,'One pouch, two full bottles. Same wash, less glass. Write here how to send the empty pouch back.')];
const NOTES=[
 {id:'less',img:ph('note-1'),title:'How to start with three things and stop there',when:'Date',by:'Your name',text:'A short note for someone who is new to all of this. Write the first two lines here.',
  body:['Write the story behind this note here. Start with the question a customer asked you last week, in their words.','Then answer it the way you would in chat. Short lines, plain words, one idea at a time.','Say what you are sure about, and say when someone should ask a doctor or a pharmacist instead of a shop.'],quote:'One sentence worth keeping goes here.'},
 {id:'label',img:ph('note-2'),title:'How to read a label without a chemistry book',when:'Date',by:'Your name',text:'What the long words mean, in the order they are printed. Write the first two lines of your own note here.',
  body:['Take one of your own bottles and go through the label from the top. Explain each line as if a friend asked.','Add a photo of the label, so that people can follow along at home.','Finish with the one thing you always check first.'],quote:'If a word needs a second word to explain it, use the second word.'},
 {id:'shelf',img:ph('note-3'),title:'A morning at the packing table',when:'Date',by:'Your name',text:'Who fills the bottles, what is on the radio, and how an order leaves the room.',
  body:['Show the real room. A small table and good light are enough.','Say how many bottles you fill in a day and what you do when one goes wrong.','People like to know whose hands their order came from.'],quote:'Every order has a pair of hands behind it.'}];
const all=(a,b,c)=>[{id:'original',name:a},{id:b[0],name:b[1]},...(c?[{id:c[0],name:c[1]}]:[])];
window.SITE={id:'calm-ritual',name:'Nalar',currency:'฿',main:'buy',actions:['buy','book','sample','notify','trade'],kinds:KINDS,notes:NOTES,sets:SET,inSet,
 steps:[{name:'Face',items:['gel-cleanser','first-toner','morning-serum','face-cream','evening-oil','clay-mask']},{name:'Body, then hands',items:['body-lotion','linen-mist','body-oil','cuticle-oil','hand-cream','hand-balm']}],
 pins:[{id:'first-toner',name:'Both cheeks'},{id:'linen-mist',name:'All over'},{id:'morning-serum',name:'Across the forehead'},{id:'body-oil',name:'Down to the shoulders'}],
 acts:{
  buy:{label:'Start shopping',short:'Shop'},
  book:{label:'Book a skin talk',short:'Skin talk',title:'Book a skin talk',intro:'Twenty calm minutes about what you use now and what you could leave out. Pick a day and a time. It is set once the shop confirms it in chat.',fields:['day','time',{id:'where',label:'Where?',type:'choice',need:1,values:['In the shop','Video call','Chat only']},{id:'about',label:'What would you like to talk about?',type:'area'},'name','phone'],send:'Ask for this time',done:{title:'Your skin talk is asked for',text:'The shop checks the time and answers in chat. It is set once they confirm.'}},
  sample:{label:'Ask for samples',short:'Samples',item:'Get a sample',title:'Try it small first',itemLabel:'Which ones? Up to 4',intro:'Choose up to 4 small samples. The shop tells you the cost of sending them in chat.'},
  notify:{title:"Tell me when it's back",intro:'Leave your number. The shop writes to you when it is on the shelf again.'},
  trade:{label:'Order for a shop or salon',short:'For shops',title:'For shops and salons',intro:'Bottles for your basin, your guest rooms or your own shelf. Tell us what you need and we answer with a price in chat.',fields:['business',{id:'place',label:'What kind of place?',type:'choice',need:1,values:['Shop','Salon or spa','Hotel or homestay','Office']},'items','amount','name','phone','note'],send:'Ask for a price'}},
 palettes:[
  {id:'original',name:'Original',primary:'#8b5a2b',accent:'#e1dcd5',background:'#f4f2f0',text:'#000000',sale:'#d11b07'},
  {id:'leaf',name:'Green leaf',primary:'#2f5a43',accent:'#d3dccb',background:'#f1f3ec',text:'#0f1a14',sale:'#b3361e'},
  {id:'rosewood',name:'Rosewood',primary:'#8f3f45',accent:'#ecd2cb',background:'#f8f0ed',text:'#241314',sale:'#b3261e'},
  {id:'river',name:'River stone',primary:'#2d4a6b',accent:'#cfd9e2',background:'#eef1f3',text:'#0f161d',sale:'#b3261e'},
  {id:'lamplight',name:'Lamplight',primary:'#d6a468',accent:'#4a3a2b',background:'#191410',text:'#f4ece1',sale:'#f0836d'}],
 // white cards, words on cards, words over pictures
 derive(p,h){const bg=p.background,fg=p.text,light=h.contrast('#000000',bg)>h.contrast('#ffffff',bg),card=h.original?'#ffffff':light?(h.contrast('#ffffff',bg)<1.06?h.mix(bg,fg,.05):h.mix(bg,'#ffffff',.78)):h.mix(bg,fg,.08),ink=h.readable(card,fg);
  const deep=h.original?'#42302a':h.mix(p.primary,'#1a1612',.68);
  return{card,ink,deep,'on-deep':h.readable(deep,'#f4f2f0'),'card-muted':h.fade(ink,card,.42),muted:h.fade(fg,bg,.42),'card-line':h.original?'#e1dcd5':h.mix(card,ink,.14),line:h.original?'#e1dcd5':h.mix(bg,fg,.14),'card-c1':h.readable(card,p.primary,ink),'card-sale':h.readable(card,p.sale,'#b3261e',ink),
   badge:p.sale,'on-badge':h.on(p.sale,'#ffffff'),soft:h.original?'#eae7e3':h.mix(bg,fg,.06),tint:h.mix(card,p.primary,.12),ghost:h.mix(bg,fg,.05),ok:h.readable(bg,'#0b7a1c','#7fd48a'),photo:'#f4f2f0','ink-photo':'#1a1612'}},
 fonts:[
  {id:'original',name:'Original',head:"'Manrope',sans-serif",body:"'Manrope',sans-serif",href:G+'Manrope:wght@400;500;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;1,8..60,400;1,8..60,500&display=swap'},
  {id:'letter',name:'Old letter',head:"'Instrument Sans',sans-serif",body:"'Instrument Sans',sans-serif",href:G+'Instrument+Sans:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400;1,6..72,500&display=swap'},
  {id:'round',name:'Soft and round',head:"'Figtree',sans-serif",body:"'Figtree',sans-serif",href:G+'Figtree:wght@400;500;600;700&family=Lora:ital,wght@0,400;1,400;1,500&display=swap'}],
 blocks:{
  header:{name:'Menu bar',layouts:all('Name in the middle',['left','Name on the left'])},
  hero:{name:'Opening',layouts:all('Words in the middle',['low','Words at the bottom left'],['split','Words beside the picture'])},
  trust:{name:'Four short facts',layouts:all('One line',['cards','White cards'])},
  kinds:{name:'Kinds of products',layouts:all('Three cards',['tall','Words on tall pictures'],['rows','Wide rows'])},
  shelf:{name:'Small selection',layouts:all('Four in a row',['swipe','Swipe sideways'],['lead','One big, three small'])},
  inside:{name:'Main ingredients',layouts:all('Three cards',['lines','Simple lines'],['beside','Heading beside the cards'])},
  study:{name:'Day 1 and day 28',layouts:all('Words left, picture right',['flip','Picture left, words right'],['wide','Wide picture on top'])},
  build:{name:'Build your own set',layouts:all('Total on the right',['flip','Total on the left'],['top','Total above the products'])},
  look:{name:'Numbers on a picture',layouts:all('Words, picture, product',['flip','Product, picture, words'],['wide','Wide picture'])},
  fresh:{name:'New products',layouts:all('Eight in a grid',['swipe','Swipe sideways'],['small','Six small in a row'])},
  chapters:{name:'Story in three parts',layouts:all('Pinned while you scroll',['rows','Three rows'],['cards','Three cards'])},
  notes:{name:'Journal',layouts:all('Three cards',['list','A quiet list'],['lead','One big, two small'])},
  words:{name:'Very large words',layouts:all('Rolls past while you scroll',['still','Stands still'])},
  press:{name:'Press names',layouts:all('Moving line',['still','Stands still'])},
  letters:{name:'Letters from customers',layouts:all('Number left, letter right',['flip','Letter left, number right'],['centre','One letter in the middle'])},
  films:{name:'Upright videos',layouts:all('White card and videos',['centre','Heading above the videos'],['dark','Dark band'])},
  questions:{name:'Questions',layouts:all('Heading beside the questions',['centre','In the middle'],['two','Two columns'])},
  help:{name:'Ways to start',layouts:all('Three cards',['lines','Simple lines'])},
  mail:{name:'Newsletter',layouts:all('In the middle',['card','White card'],['side','Heading left, field right'])},
  footer:{name:'Footer',layouts:all('Picture on top',['plain','Without the picture'])},
  listtop:{name:'Top of the list'},list:{name:'Products'},piece:{name:'Product'},rows:{name:'Two stories'},callout:{name:'Wide picture'},also:{name:'You may also like'},abouttop:{name:'Opening'},letter:{name:'Letter'},values:{name:'House rules'},note:{name:'Note'}},
 items,openDays:[2,3,4,5,6],hours:[10,18],actImage:ph('act'),
 ready(K){window.CALM.draw(K)}};
})();
