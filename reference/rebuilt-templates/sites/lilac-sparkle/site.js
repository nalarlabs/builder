// Data for the page: products, colours, letters, layouts and what buyers can do
(()=>{
const P=(k,name,cat,price,tags,x={})=>['Silver','Gold'].map(m=>({id:k+'-'+m.toLowerCase(),pair:k+'-'+(m==='Silver'?'gold':'silver'),name:`${name} in ${m}`,short:name,cat,metal:m,price,tags,img:`photos/p-${k}-${m.toLowerCase()}.webp`,close:`photos/c-${k}-${m.toLowerCase()}.webp`,text:x.text,...(x.options?{options:x.options}:{}),...(x.gone===m?{soldOut:true}:{})}));
const items=[
 ...P('clover','Clover Stud Earrings','earrings',690,['New','Waterproof'],{text:'Four small stones around a fifth one. Light enough to forget, bright enough to notice.'}),
 ...P('butterfly','Butterfly Stud Earrings','earrings',690,['New','Waterproof'],{text:'Two pairs of stone wings on a slim post. Wear one, or let them travel up the ear.'}),
 ...P('links','Curb Link Drop Earrings','earrings',790,['New','Waterproof'],{text:'Three heavy looking links that move when you do.'}),
 ...P('star','Pink Star Flatback Earrings','earrings',890,['New','Waterproof'],{text:'A pink enamel star with a flat back. Sold as a pair.'}),
 ...P('cross','Criss Cross Stud Earrings','earrings',690,['Bestseller'],{text:'Two lines of stones that cross once and stay close to the ear.'}),
 ...P('tennis','Little Bow Tennis Bracelet','bracelets',990,['Bestseller','Waterproof'],{text:'A full row of small stones with a little bow in the middle and a chain to make it longer or shorter.'}),
 ...P('solitaire','One Stone Necklace','necklaces',790,['Bestseller'],{text:'One round stone on a fine chain. The one you put on and leave on.'}),
 ...P('ring','Big Stone Ring','rings',890,['Bestseller','Waterproof'],{text:'One big stone, four small ones on each side.',options:[{name:'Size',values:['5','6','7','8']}],gone:'Gold'}),
 ...P('hoops','Mini Hoop Earrings','earrings',590,['Waterproof'],{text:'Small, thick hoops with one long stone at the front.'}),
 ...P('flower','Flower Necklace','necklaces',790,['New','Waterproof'],{text:'A five petal flower on a long, fine chain.'}),
 ...P('drops','Teardrop Stud Earrings','earrings',590,['Waterproof'],{text:'Smooth, round and mirror bright. No stones, only shine.'}),
 ...P('initial','Initial Necklace','necklaces',690,['Waterproof'],{text:'One letter on a fine chain. Yours, or the letter of someone you like.',options:[{name:'Letter',values:['A','D','K','N','P','S']}]})];
const stones=[['Garnet','January'],['Amethyst','February'],['Aquamarine','March'],['Clear','April'],['Emerald','May'],['Peridot','August'],['Sapphire','September'],['Pink','October']].map(([n,m])=>({name:`${n}, ${m}`,img:`photos/s-${n.toLowerCase()}.webp`}));
const rows=[{id:'original',name:'One moving row'},{id:'grid',name:'Four in a grid'},{id:'words',name:'Words on the left'}];
window.SITE={id:'lilac-sparkle',name:'Nalar',currency:'฿',main:'buy',items,
 actions:['buy','book','preorder','quote','visit','notify'],
 acts:{buy:{item:'Add to bag'},
  book:{label:'Book ear styling',short:'Book',title:'Book ear styling',intro:'Sit down with us, try studs against your ear and plan where they go. For a new piercing, choose it below. The time is set once the shop confirms it in chat.',itemLabel:'Which piece would you like to try first?',fields:[{id:'what',label:'What would you like?',type:'choice',need:true,values:['Style my ear','New piercing','Change a stud','I am not sure yet']},'day','time','name','phone','note']},
  preorder:{label:'Order a birthstone piece',short:'Birthstone',title:'Make a birthstone piece',intro:'Pick a stone, a metal and a piece. The shop confirms the price and the date in chat.',fields:[{id:'stone',label:'Which stone?',type:'choice',need:true,values:stones},{id:'piece',label:'What should we make?',type:'choice',need:true,values:['Stud earrings','Necklace','Ring','Bracelet']},{id:'metal',label:'Which metal?',type:'choice',need:true,values:['Silver','Gold']},'name','phone','note'],send:'Send order'},
  quote:{label:'Put a gift together',short:'Gifts',title:'Put a gift together',intro:'Tell us who it is for and choose a few pieces. We answer with a set and a price in chat.',itemLabel:'Which pieces do you like?',fields:['occasion','items',{id:'budget',label:'How much would you like to spend?',type:'choice',values:['Up to ฿1,000','Up to ฿2,000','Up to ฿4,000','Not sure yet']},{id:'card',label:'Words for the card',type:'area'},'name','phone'],send:'Ask for a gift'},
  visit:{title:'Come and try it on',intro:'Pick a day to visit the shop. We put the pieces you like to one side.'},
  notify:{intro:'Leave your number. The shop writes to you when this piece is back.'}},
 palettes:[
  {id:'original',name:'Original',primary:'#f7d170',accent:'#e8a5ea',background:'#ffffff',text:'#1f1f1f',sale:'#df2c2c',sky:'#93c9ff'},
  {id:'peach-soda',name:'Peach Soda',primary:'#ffb28f',accent:'#ffd9e4',background:'#fffaf6',text:'#3a1a1f',sale:'#c2304a',sky:'#ffd57e'},
  {id:'mint-gum',name:'Mint Gum',primary:'#a5e3c4',accent:'#cfc0ff',background:'#fbfefc',text:'#12302a',sale:'#0b6b58',sky:'#ffe08a'},
  {id:'berry-night',name:'Berry Night',primary:'#ff9ecb',accent:'#8f7bff',background:'#1d1430',text:'#fbf3ff',sale:'#b3225f',sky:'#5fd0e0'},
  {id:'sea-salt',name:'Sea Salt',primary:'#1f4fb8',accent:'#bfe0ff',background:'#f7fbff',text:'#0f2140',sale:'#c23b3b',sky:'#ffcfa8'}],
 derive:(p,h)=>{const sky=p.sky||h.mix(p.accent,p.background,.45),card=h.original?'#f9f8f4':h.mix('#ffffff',p.primary,.07),oc=h.readable(card,p.text,'#1f1f1f');
  return{c3:sky,'on-c3':h.on(sky),hot:p.sale,'on-hot':h.readable(p.sale,'#ffffff',p.background,p.text),card,'on-card':oc,tag:'#ffffff','on-tag':h.readable('#ffffff',p.text,'#1f1f1f'),'card-muted':h.fade(oc,card,.35),ghost:h.original?'#f3f3f3':h.mix(p.background,p.text,.055),ghost2:h.original?'#f9f8f4':h.mix(p.background,p.text,.035),hair:h.original?'#e2e2e2':h.mix(p.background,p.text,.14),'on-photo':'#ffffff',shade:'#33211f',silver:'#d3d3d3',gold:'#d3af37'}},
 fonts:[{id:'original',name:'Original',head:"'Outfit',sans-serif",body:"'Geist',sans-serif",href:'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Outfit:wght@300;400;500;600;700;800&display=swap'},
  {id:'bubble',name:'Rounder',head:"'Fredoka',sans-serif",body:"'Nunito Sans',sans-serif",href:'https://fonts.googleapis.com/css2?family=Fredoka:wght@300..700&family=Nunito+Sans:wght@400;500;600&display=swap'},
  {id:'letter',name:'Love letter',head:"'Fraunces',serif",body:"'DM Sans',sans-serif",href:'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Fraunces:opsz,wght@9..144,300..700&display=swap'}],
 blocks:{header:{name:'Top bar and menu',layouts:[{id:'original',name:'Name on the left'},{id:'middle',name:'Name in the middle'}]},
  switch:{name:'Gold switch bar',layouts:[{id:'original',name:'Yellow bar'},{id:'quiet',name:'Quiet bar'}]},
  hero:{name:'Opening',layouts:[{id:'original',name:'Full photo'},{id:'split',name:'Words beside the photo'},{id:'low',name:'Words at the bottom left'}]},
  new:{name:'New arrivals',layouts:rows},
  sale:{name:'Sale steps',layouts:[{id:'original',name:'Big red block'},{id:'cards',name:'Three step cards'},{id:'slim',name:'Slim strip'}]},
  cats:{name:'Kinds of jewellery',layouts:[{id:'original',name:'Six in a row'},{id:'round',name:'Round pictures'},{id:'three',name:'Three big and three'}]},
  best:{name:'Bestsellers',layouts:rows},
  pair:{name:'Two banners',layouts:[{id:'original',name:'Side by side'},{id:'under',name:'Words under the photo'},{id:'wide',name:'One above the other'}]},
  story:{name:'About, gifts and visit',layouts:[{id:'original',name:'Three heights'},{id:'even',name:'All the same height'},{id:'list',name:'One big, two beside'}]},
  reviews:{name:'Customer words',layouts:[{id:'original',name:'Photo and moving cards'},{id:'cards',name:'Cards only'},{id:'flip',name:'Photo on the right'}]},
  gifts:{name:'Gifts',layouts:rows},
  help:{name:'Ear styling, birthstones, gifts',layouts:[{id:'original',name:'Three soft cards'},{id:'lines',name:'Three lines'}]},
  ticker:{name:'Moving line',layouts:[{id:'original',name:'Moving'},{id:'still',name:'Standing still'}]},
  news:{name:'Stay in touch',layouts:[{id:'original',name:'Words left, box right'},{id:'middle',name:'In the middle'}]},
  footer:{name:'Bottom of the page',layouts:[{id:'original',name:'With two photos'},{id:'plain',name:'Links only'}]},
  listhead:{name:'Title and kinds'},grid:{name:'Everything'},shopby:{name:'Shop by category',layouts:[{id:'original',name:'Four tall pictures'},{id:'round',name:'Round pictures'}]},tell:{name:'About these pieces'},product:{name:'Product'},with:{name:'Wear it with'},also:{name:'You may also like'},words:{name:'Customer words'},
  abouthero:{name:'Opening',layouts:[{id:'original',name:'Words on the photo'},{id:'split',name:'Words under the photo'}]},intro:{name:'Short story'},standard:{name:'How we make it'},come:{name:'Come by'}},
 openDays:[2,3,4,5,6,0],hours:[11,19],actImage:`photos/${{preorder:'stones',quote:'gift',visit:'shop',notify:'p-ring-gold'}[new URLSearchParams(location.search).get('do')]||'tray'}.webp`,
 ready:K=>window.SiteUI&&SiteUI.ready(K)}
})();
