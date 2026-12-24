// Data for the canned drinks page: words for buttons, colours, letters, layouts and everything that is sold.
window.SITE={id:'tilted-can',name:'Nalar',currency:'฿',main:'buy',
 actions:['buy','trade','event','preorder','notify'],openDays:[2,3,4,5,6,0],hours:[11,19],actImage:'photos/act.webp',
 acts:{
  buy:{label:'Shop now',short:'Shop',item:'Add to cart'},
  trade:{label:'Order for a party or a cafe',short:'Party or cafe',item:'Order a lot',title:'For a party or a cafe',itemLabel:'Which drinks?',intro:'For parties, cafes, offices and shops. Tick what you like and we answer with a price in chat.',
   fields:[{id:'for',type:'choice',label:'What is it for?',values:['A party','A cafe or restaurant','An office','A shop that resells'],need:1},'items',{id:'cans',label:'How many cans, about?',hint:'For example: 60 cans, or 200 a month',need:1},'when','name','phone','note'],send:'Ask for a price'},
  event:{label:'Plan a tasting',short:'Tasting',item:'Taste it first',title:'Plan a tasting',intro:'Try every flavour side by side, at our place or yours. It is set once we confirm it in chat.',
   fields:[{id:'place',type:'choice',label:'Where?',values:['Come to us','Bring it to us'],need:1},'day','time','people','name','phone','note'],send:'Ask for a tasting'},
  preorder:{title:'Pre-order a box',itemLabel:'Which box?',intro:'Party boxes are packed to order. The shop confirms the price and the day in chat.',send:'Send pre-order'},
  notify:{intro:'Leave your number. The shop writes to you when this flavour is canned again.'}},
 palettes:[
  {id:'original',name:'Original',primary:'#ff258e',accent:'#00e8ff',background:'#0a6a66',text:'#fff8b5',sale:'#ffd4f6',onPrimary:'#fffce4',onAccent:'#0a6a66',soft:'#005f5b',soft2:'#14574b'},
  {id:'midnight-soda',name:'Midnight Soda',primary:'#ffd23f',accent:'#ff5d8f',background:'#1b1746',text:'#fbf3dc',sale:'#ffb3c7'},
  {id:'pink-can',name:'Pink Can',primary:'#c8102e',accent:'#ffe169',background:'#ffd9e6',text:'#5a0f2e',sale:'#a80d27'},
  {id:'mango-ice',name:'Mango Ice',primary:'#0a6a66',accent:'#ff6b1a',background:'#ffd34d',text:'#3a2405',sale:'#9c1c0c'},
  {id:'blue-bottle',name:'Blue Lemonade',primary:'#fff06a',accent:'#ff7a5c',background:'#1546b8',text:'#f4f8ff',sale:'#ffd0c7'}],
 // every drink keeps its own strong colour; on other palettes that colour leans a little towards the palette
 derive:(p,h)=>{const o=h.original,bg=p.background,fg=p.text,W='#ffffff',K='#000000',dark=h.contrast(bg,W)>h.contrast(bg,K),v={};
  const fit=(c,on,min)=>{const to=h.contrast(on,W)>h.contrast(on,K)?W:K;let r=c,t=0;while(h.contrast(r,on)<min&&t<1)r=h.mix(c,to,t+=.05);return r},deep=(c,on,min)=>{let r=c,t=0;while(h.contrast(r,on)<min&&t<1)r=h.mix(c,K,t+=.05);return r};
  const cream=o?fg:dark?h.mix(fg,W,.1):'#fff9d6';
  const D={cherry:['#bc0530','#e6213f','#ffd4f6','#ffd4f6','#b81500'],lime:['#05696d','#14574b','#ffc3df','#ff258e','#fffce4'],ginger:['#2a7a12','#6b8a24','#fff172','#fbbd1b','#1f5a0c'],orange:['#cf2600','#a81c00','#a5f6ff','#00e8ff','#a81c00'],lychee:['#c41c62','#dc4680','#fff1a6','#fff1a6','#a3124d']};
  for(const k in D){let[a,x,s,b,t]=D[k];if(!o){a=h.mix(a,p.primary===p.background?a:dark?bg:p.primary,.14);x=h.mix(x,bg,.14)}a=deep(a,cream,4.6);v['d-'+k]=a;v['x-'+k]=x;v['s-'+k]=fit(s,a,4.6);v['b-'+k]=b;v['t-'+k]=h.contrast(t,b)>=3.2?t:h.readable(b,deep(t,b,4.6));v['q-'+k]=h.contrast(deep(t,b,4.6),b)>=4.6&&h.contrast(t,b)>1.5&&h.contrast(b,K)>4.6&&h.contrast(t,W)>4?deep(t,b,4.6):h.readable(b,'#3a0018')}
  const paper=o?'#fffce4':dark?h.mix(fg,W,.35):h.mix(bg,W,.62),ink=o?'#0a6a66':dark?h.readable(paper,bg,fg):fg;
  const G={cherry:'#ff2f4d',lime:'#8fe03a',ginger:'#8fe03a',orange:'#ff8a1f',lychee:'#ff6fa8'};for(const k in G)v['g-'+k]=o?G[k]:h.mix(G[k],p.accent,.12);v.glow=G.lime;
  v.deep=o?'#14574b':h.mix(bg,dark?K:fg,dark?.24:.12);v.wish=o?'#b73b83':v['d-lychee'];v.frame=o?'#f2a6d2':h.mix(p.primary,cream,.5);v.cream=cream;v.tick=o?bg:h.readable(p.accent,p.onAccent,fg,bg);v.paper=paper;v.ink=h.contrast(ink,paper)>=4.6?ink:h.readable(paper,ink);v['btn']=p.primary;v['on-btn']=h.contrast(p.onPrimary||fg,p.primary)>=3.3?(p.onPrimary||fg):h.on(p.primary);
  v['on-btn-sm']=h.contrast(v['on-btn'],p.primary)>=4.6?v['on-btn']:h.readable(p.primary,'#3a0018');
  v.pale=fit(o?'#ffa1ce':dark?h.mix(p.accent,fg,.45):h.mix(p.primary,fg,.35),bg,4.6);if(!dark)v.pale=deep(v.pale,bg,4.6);
  v.box=p.soft||h.mix(bg,dark?K:fg,dark?.16:.08);v['pale-box']=dark?fit(v.pale,v.box,4.6):deep(v.pale,v.box,4.6);v.shape=o?'#0b625e':h.mix(bg,dark?K:fg,.07);v.pill=dark?h.mix(bg,K,.24):fg;v['on-pill']=dark?h.readable(v.pill,cream):h.readable(fg,bg);v.bar=p.soft2||h.mix(bg,dark?K:W,.28);v['on-bar']=h.readable(v.bar,fg);
  v.field=o?'#fff8b5':dark?cream:h.mix(bg,W,.7);v['on-field']=h.readable(v.field,o?'#14574b':fg,bg);v['seal-in']=h.contrast(p.primary,cream)>=3?cream:h.readable(p.primary,fg,bg);return v},
 fonts:[
  {id:'original',name:'Original',head:"'Bricolage Grotesque',sans-serif",body:"'Bricolage Grotesque',sans-serif",href:'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300..800&display=swap'},
  {id:'wide',name:'Wide and sporty',head:"'Special Gothic Expanded One',sans-serif",body:"'Instrument Sans',sans-serif",href:'https://fonts.googleapis.com/css2?family=Special+Gothic+Expanded+One&family=Instrument+Sans:wght@400..700&display=swap'},
  {id:'thai',name:'Thai ready',head:"'Kanit',sans-serif",body:"'IBM Plex Sans Thai','IBM Plex Sans',sans-serif",href:'https://fonts.googleapis.com/css2?family=Kanit:wght@400;500;700;800&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap'},
  {id:'soda',name:'Old soda sign',head:"'Chango',sans-serif",body:"'Outfit',sans-serif",href:'https://fonts.googleapis.com/css2?family=Chango&family=Outfit:wght@300..700&display=swap'}],
 blocks:{
  header:{name:'Menu bar',layouts:[{id:'original',name:'Small dark pills'},{id:'solid',name:'Solid bar'}]},
  hero:{name:'Opening',layouts:[{id:'original',name:'Words and one big can'},{id:'centre',name:'Words in the middle, two cans'},{id:'row',name:'All cans in a row'}]},
  facts:{name:'Two short lines'},
  feature:{name:'What is inside',layouts:[{id:'original',name:'Two moving photo columns'},{id:'flip',name:'Photos on the right'},{id:'band',name:'Photos in one moving row'}]},
  ticker:{name:'Running line',layouts:[{id:'original',name:'One line'},{id:'double',name:'Two lines, two ways'}]},
  range:{name:'Our range',layouts:[{id:'original',name:'Row to drag'},{id:'colour',name:'Row with drink colours'},{id:'grid',name:'All at once'}]},
  ...Object.fromEntries([['cherry','Cherry Fizz'],['lime','Lime Cooler'],['ginger','Ginger Pandan'],['orange','Orange Spritz']].map(([k,n])=>[k,{name:n,layouts:[{id:'original',name:'Can on the right'},{id:'flip',name:'Can on the left'},{id:'giant',name:'Giant name behind the can'}]}])),
  pack:{name:'Mixed four',layouts:[{id:'original',name:'Box on the right'},{id:'flip',name:'Box on the left'},{id:'card',name:'In a rounded card'}]},
  footer:{name:'Bottom',layouts:[{id:'original',name:'Round mark and columns'},{id:'band',name:'Very big name'}]},
  top:{name:'Title'},things:{name:'All drinks',layouts:[{id:'original',name:'Large colour cards'},{id:'small',name:'Four in a row'}]},many:{name:'Party, cafe, tasting'},
  product:{name:'Opening'},line:{name:'Running line'},buy:{name:'Choose and buy'},macro:{name:'Photo band'},made:{name:'What it is made of'},others:{name:'The other flavours'},
  story:{name:'Title'},ribbon:{name:'Tilted running line'},wish:{name:'Why we started'},vision:{name:'What we believe'},shelf:{name:'All cans together'}},
 items:[
  {id:'ginger-pandan',name:'Ginger Pandan',tone:'ginger',price:55,img:'photos/can-ginger.webp',top:'photos/top-ginger.webp',photo:'photos/p-ginger.webp',mix:'Ginger, Pandan, Lime, Sea salt',text:'Warm ginger, soft pandan and a pinch of sea salt.',notes:['Starts with ginger','Soft pandan after','A little sea salt'],options:[{name:'Pack size',values:['1 can','4 cans','12 cans']}],prices:{'4 cans':210,'12 cans':590}},
  {id:'lime-cooler',name:'Lime Cooler',tone:'lime',price:55,img:'photos/can-lime.webp',top:'photos/top-lime.webp',photo:'photos/p-lime.webp',mix:'Coconut, Lime, Pineapple, Mint',text:'Lime first, coconut after, mint at the very end.',notes:['Cool and easy','Fruity, not too sweet','Mint at the end'],options:[{name:'Pack size',values:['1 can','4 cans','12 cans']}],prices:{'4 cans':210,'12 cans':590}},
  {id:'cherry-fizz',name:'Cherry Fizz',tone:'cherry',price:55,img:'photos/can-cherry.webp',top:'photos/top-cherry.webp',photo:'photos/p-cherry.webp',mix:'Cherry, Lemon, Rose, Bubbles',text:'Dark cherry with a squeeze of lemon and a little rose.',notes:['A squeeze of lemon','Lively, with fine bubbles','A little rose at the end'],options:[{name:'Pack size',values:['1 can','4 cans','12 cans']}],prices:{'4 cans':210,'12 cans':590}},
  {id:'orange-spritz',name:'Orange Spritz',tone:'orange',price:55,img:'photos/can-orange.webp',top:'photos/top-orange.webp',photo:'photos/p-orange.webp',mix:'Orange, Lemon, Lemongrass, Bubbles',text:'Orange peel, lemon and a green edge of lemongrass.',notes:['Orange with the peel left in','Bubbly and dry','Lemongrass on the nose'],options:[{name:'Pack size',values:['1 can','4 cans','12 cans']}],prices:{'4 cans':210,'12 cans':590}},
  {id:'lychee-rose',name:'Lychee Rose',tone:'lychee',price:55,soldOut:true,img:'photos/can-lychee.webp',top:'photos/top-lychee.webp',photo:'photos/p-lychee.webp',mix:'Lychee, Rose, Lemon, Bubbles',text:'Sweet lychee and rose. This one is sold out for now.',notes:['Soft and flowery','Sweetest of the five','Lemon to finish'],options:[{name:'Pack size',values:['1 can','4 cans','12 cans']}],prices:{'4 cans':210,'12 cans':590}},
  {id:'mixed-four',name:'Mixed Four Pack',tone:'base',price:210,img:'photos/pack.webp',top:'photos/pack.webp',photo:'photos/p-pack.webp',box:1,mix:'One of each: Cherry, Lime, Ginger, Orange',text:'One can of each flavour in a carry box. 4 x 250 ml.',notes:['1 x Cherry Fizz','1 x Lime Cooler','1 x Ginger Pandan','1 x Orange Spritz']},
  {id:'party-twelve',name:'Party Twelve',tone:'base',price:590,action:'preorder',img:'photos/party.webp',top:'photos/party.webp',photo:'photos/p-party.webp',box:1,mix:'Twelve cans, your mix',text:'Twelve cans in one big carry box, packed to order. 12 x 250 ml.',notes:['12 cans in one box','Pick the mix yourself','Packed to order'],options:[{name:'Mix',values:['Three of each','Mostly fruity','All one flavour']}]}],
 ready(Kit){window.CanReady?.(Kit)}};
// coming from the small sign-up at the bottom of a page: news about any flavour, not one sold-out drink
if(/[?&]any=1/.test(location.search))SITE.acts.notify={title:'Something new is fizzing',intro:'Leave your number. The shop writes to you when there is a new flavour, or when an old one is back.',
 fields:[{id:'news',type:'choice',label:'What should we write about?',values:['Any new flavour',{name:'Lychee Rose, when it is back',img:'photos/can-lychee.webp'}],multi:true,need:1},'name','phone'],send:'Tell me'};
