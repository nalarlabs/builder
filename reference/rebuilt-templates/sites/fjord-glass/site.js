// Everything a shop can change without touching the design: colours, letters, sections, products, ranges.
(()=>{
const G='https://fonts.googleapis.com/css2?family=',SERIF='Libre+Caslon+Condensed:ital,wght@0,400;1,400',size=(a,b)=>[{name:'Size',values:[a,b]}];
window.SITE={id:'fjord-glass',name:'Nalar',currency:'฿',main:'book',actions:['book','sample','visit','trade','preorder','notify','buy'],
 acts:{
  book:{label:'Book a skin talk',short:'Book a talk',item:'Talk about this first',title:'Book a skin talk',intro:'Half an hour with someone from the shop, at the counter or by video. Bring what you use now. It is set once we confirm it in chat.',
   fields:[{id:'about',label:'What shall we talk about?',type:'choice',need:1,values:['A first routine','Swapping one product','Something for a gift']},{id:'where',label:'Where?',type:'choice',need:1,values:['At the counter','By video']},'day','time','name','phone','note'],send:'Ask for this time'},
  sample:{label:'Order samples',short:'Samples',title:'Try before you choose',intro:'Pick up to 4 small samples. The shop confirms the cost of sending them in chat.',itemLabel:'Which ones?'},
  visit:{label:'Plan a visit',short:'Visit',title:'Come to the counter',intro:'Open every jar, feel every texture. Pick a day and a time that suits you.'},
  trade:{label:'Order for a clinic or shop',short:'Business',title:'For clinics, shops and hotels',intro:'Tell us about the place and the products you have in mind. We answer with a price in chat.',itemLabel:'Which products?'},
  preorder:{title:'Pre-order',intro:'The next batch is small. Tell us what you want and we confirm the price and the date in chat.'},
  notify:{title:"Tell me when it's back",intro:'Leave your number. This is only for news about the next batch.'}},
 palettes:[
  {id:'original',name:'Original',primary:'#3b505a',accent:'#58737e',background:'#f2f5f8',text:'#3b505a',sale:'#a3372c'},
  {id:'moss-bank',name:'Moss bank',primary:'#35503f',accent:'#6d7f4e',background:'#f1f4ec',text:'#28382d',sale:'#a3372c'},
  {id:'night-water',name:'Night water',primary:'#b9d3df',accent:'#4d7a8d',background:'#0f1b21',text:'#e4edf1',sale:'#ff9d8a'},
  {id:'warm-stone',name:'Warm stone',primary:'#5d4033',accent:'#96694c',background:'#f6f1eb',text:'#41302a',sale:'#a8321f'},
  {id:'rose-quartz',name:'Rose quartz',primary:'#7c2f48',accent:'#a8516c',background:'#fbf3f4',text:'#4a2230',sale:'#a8231f'}],
 derive:(p,h)=>{const light=h.contrast(p.background,'#000000')>h.contrast(p.background,'#ffffff'),o=h.original;
  const snow=light?h.mix(p.background,'#ffffff',.1):p.text,ch=[1,3,5].map(k=>parseInt(p.background.slice(k,k+2),16)),strong=Math.min(1,(Math.max(...ch)-Math.min(...ch))/70),tile=o?'#ffffff':light?h.mix(p.background,'#ffffff',.72+.25*strong):h.mix(p.text,p.background,.08),ground='#'+[1,3,5].map((k,i)=>Math.round(parseInt(tile.slice(k,k+2),16)*[230,234,238][i]/255).toString(16).padStart(2,'0')).join(''),panel=o?'#ffffff':light?h.mix(p.background,'#ffffff',.75):h.mix(p.background,p.text,.06),sage=o?'#e5e9de':light?h.mix(p.background,p.accent,.14):h.mix(p.background,p.accent,.24),tag=p.accent;
  return{snow:o?'#f2f5f8':snow,tile,ground,ice:'#e6eaee',panel,sage,'on-snow':h.readable(o?'#f2f5f8':snow,p.primary,p.text,p.background),'line':o?'#cfdce7':h.mix(p.background,p.text,.17),muted:o?'#58737e':h.fade(p.text,p.background,.28),'muted-sage':h.fade(p.text,sage,.2),'on-tile':h.readable(ground,p.text,p.background),dark:o?'#1b2529':light?h.mix(p.text,'#000000',.5):h.mix(p.background,'#000000',.3)}},
 fonts:[
  {id:'original',name:'Original',head:"'Libre Caslon Condensed',serif",body:"'Figtree',sans-serif",href:G+SERIF+'&family=Figtree:wght@400..700&display=swap'},
  {id:'clear-sans',name:'All clear sans',head:"'Hanken Grotesk',sans-serif",body:"'Hanken Grotesk',sans-serif",href:G+'Hanken+Grotesk:ital,wght@0,400..700;1,400&display=swap'},
  {id:'soft-serif',name:'Soft serif',head:"'Instrument Serif',serif",body:"'Instrument Sans',sans-serif",href:G+'Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400..700&display=swap'},
  {id:'book-page',name:'Book page',head:"'Newsreader',serif",body:"'Karla',sans-serif",href:G+'Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&family=Karla:wght@400..700&display=swap'}],
 blocks:{
  header:{name:'Top bar',layouts:[{id:'original',name:'Big name, shrinks'},{id:'bar',name:'Small name in a bar'}]},
  hero:{name:'Opening photo',layouts:[{id:'original',name:'Full photo'},{id:'split',name:'Photo beside words'},{id:'centre',name:'Words in the middle'}]},
  picks:{name:'Popular products',layouts:[{id:'original',name:'One row, tabs'},{id:'grid',name:'Two rows'},{id:'large',name:'Three large'}]},
  rooted:{name:'Where it comes from',layouts:[{id:'original',name:'Large photo right'},{id:'flip',name:'Large photo left'},{id:'wide',name:'Wide photo on top'}]},
  routine:{name:'Start small',layouts:[{id:'original',name:'Words stay, four products'},{id:'flip',name:'Products left'},{id:'row',name:'Words above one row'}]},
  collections:{name:'Collections',layouts:[{id:'original',name:'Names on a photo'},{id:'split',name:'Names beside a photo'},{id:'centre',name:'Names in the middle'}]},
  statement:{name:'One sentence',layouts:[{id:'original',name:'Left'},{id:'centre',name:'In the middle'}]},
  places:{name:'Where to find us',layouts:[{id:'original',name:'Large photo left'},{id:'flip',name:'Large photo right'},{id:'wide',name:'Wide photo on top'}]},
  journal:{name:'Notes',layouts:[{id:'original',name:'Words in the middle'},{id:'low',name:'Words low left'},{id:'card',name:'Words on a card'}]},
  footer:{name:'Bottom of the page',layouts:[{id:'original',name:'Light'},{id:'dark',name:'Dark'}]},
  range:{name:'All products',layouts:[{id:'original',name:'Four in a row'},{id:'three',name:'Three in a row'},{id:'rows',name:'Rows'}]},
  others:{name:'More to look at',layouts:[{id:'original',name:'One row'}]},
  product:{name:'Product',layouts:[{id:'original',name:'Photo left'},{id:'flip',name:'Photo right'}]},pairs:{name:'Good next to it',layouts:[{id:'original',name:'One row'}]},inside:{name:'What is inside',layouts:[{id:'original',name:'On a photo'},{id:'plain',name:'Plain'}]},use:{name:'Three slow steps',layouts:[{id:'original',name:'Three photos'}]},words:{name:'Customer words',layouts:[{id:'original',name:'Photo and words'}]},banner:{name:'Closing photo',layouts:[{id:'original',name:'Words in the middle'}]},
  opening:{name:'Title and photo',layouts:[{id:'original',name:'Photo in the middle'}]},story:{name:'Our story',layouts:[{id:'original',name:'Stepped text'}]},two:{name:'Two photos',layouts:[{id:'original',name:'Side by side'}]},quote:{name:'From the maker',layouts:[{id:'original',name:'Photo right'},{id:'flip',name:'Photo left'}]},why:{name:'How we make it',layouts:[{id:'original',name:'Four signs'}]},values:{name:'What we care about',layouts:[{id:'original',name:'List on a photo'}]},notes:{name:'Notes',layouts:[{id:'original',name:'Three notes'}]},more:{name:'Keep looking',layouts:[{id:'original',name:'Two photos'}]}},
 types:[['cleanse','Cleansers'],['serum','Serums'],['cream','Creams'],['care','Eyes, lips & masks'],['set','Sets']],
 ranges:[['everyday','Everyday'],['water','Still Water'],['evening','Evening'],['bare','Bare'],['sun','First Light']],
 items:[
  {id:'daily-cream',name:'Daily Cream',sub:'Light gel cream',type:'cream',range:'everyday',tag:'Shop favourite',price:690,prices:{'30 ml':290},options:size('100 ml','30 ml'),text:'A light gel cream in a tube you can squeeze to the last drop.',facts:['Gel texture','No added scent','For morning and evening','Fits under sunscreen'],pop:1},
  {id:'rose-serum',name:'Rose Serum',sub:'Thin, quick serum',type:'serum',range:'water',tag:'Shop favourite',price:890,text:'A thin serum that spreads quickly. Start with one press.',facts:['Watery texture','Glass bottle with a silver cap','Use before cream'],pop:1},
  {id:'foam-cleanser',name:'Foam Cleanser',sub:'Soft foam wash',type:'cleanse',range:'bare',price:420,text:'One press gives a handful of soft foam.',facts:['Comes out as foam','No added scent','For morning and evening'],pop:1},
  {id:'lake-serum',name:'Lake Serum',sub:'Rich, slow serum',type:'serum',range:'water',tag:'New',price:1190,text:'Thicker than the Rose Serum, for evenings when you have a minute.',facts:['Silky texture','Glass bottle with a silver cap','Use before cream'],pop:1},
  {id:'overnight-paste',name:'Overnight Paste',sub:'Thick cream for the night',type:'cream',range:'evening',price:790,text:'A thick cream you put on last, then go to sleep.',facts:['Thick texture','Glass jar','A little goes far'],pop:1},
  {id:'gel-cleanser',name:'Gel Cleanser',sub:'Clear gel wash',type:'cleanse',range:'everyday',price:520,text:'A clear gel that rinses off with cool water.',facts:['Clear gel','Pump bottle','No added scent'],pop:1},
  {id:'sheet-mask',name:'Sheet Mask',sub:'One quiet evening',type:'care',range:'evening',price:120,text:'One mask, twenty minutes, nothing else to do.',facts:['One piece','Cotton sheet','Use once'],pop:1},
  {id:'cool-stick',name:'Cool Stick',sub:'Roll on under the eyes',type:'care',range:'everyday',price:350,soldOut:true,text:'Keep it in the fridge. Roll it on in the morning.',facts:['Solid stick','Fits in a pocket'],pop:1},
  {id:'night-serum',name:'Night Serum',sub:'For after dark',type:'serum',range:'evening',tag:'Shop favourite',price:1290,text:'A richer serum in a dark bottle that keeps the light out.',facts:['Dark airless bottle','Use before cream','Evening only']},
  {id:'balance-cream',name:'Balance Cream',sub:'Everyday cream',type:'cream',range:'bare',price:620,text:'The plain one. A short list of ingredients and a soft finish.',facts:['Soft texture','No added scent','Short ingredient list']},
  {id:'lip-balm',name:'Lip Balm',sub:'Unscented',type:'care',range:'bare',price:180,text:'A small tube for your pocket. No taste, no colour.',facts:['No scent, no colour','Slim tube']},
  {id:'day-fluid',name:'Day Fluid',sub:'Light day cream',type:'cream',range:'sun',tag:'Next batch',price:850,action:'preorder',ready:'date agreed in chat',text:'A light fluid for bright days. The next batch is being filled now.',facts:['Fluid texture','Airless bottle','Made in small batches']},
  {id:'first-set',name:'First Set',sub:'Three small bottles to begin with',type:'set',range:'everyday',price:990,photo:1,text:'Foam Cleanser, Rose Serum and Daily Cream in small sizes.',facts:['Three small sizes','Packed in a paper bag','A good first order']},
  {id:'gift-bag',name:'Gift Bag',sub:'You choose, we pack',type:'set',range:'sun',price:null,photo:1,text:'Tell us who it is for and how much you want to spend. We suggest a bag and settle the rest in chat.',facts:['Any products you like','Paper bag and a card']}].map(x=>({...x,img:`photos/${x.id}.webp`,img2:`photos/${x.id}-2.webp`})),
 openDays:[2,3,4,5,6,0],hours:[11,19],actImage:`photos/${({sample:'glass-tall',visit:'counter',trade:'gift-bag',preorder:'day-fluid',notify:'cool-stick'})[new URLSearchParams(location.search).get('do')]||'cream'}.webp`,
 ready(K){window.FJORD&&FJORD.draw(K)}};
})();
