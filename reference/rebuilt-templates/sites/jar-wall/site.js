// Data for the sweet shop page: words for buttons, colours, letters, layouts and everything that is sold.
window.SITE={id:'jar-wall',name:'Nalar',currency:'฿',main:'buy',
 actions:['buy','event','preorder','trade','notify'],openDays:[2,3,4,5,6,0],hours:[10,19],actImage:'photos/tower-band.webp',
 acts:{
  buy:{label:'Open the\u00a0jars',short:'Shop',item:'Add to cart'},
  event:{label:'Plan a sweet table',short:'Parties',item:'Plan a sweet table',title:'Plan a sweet table',intro:'Tell us about the day and the colours. We answer in chat with ideas and a price.',
   fields:[{id:'party',type:'choice',label:'What is it for?',values:['Birthday','Wedding','Baby shower','School or office'],need:1},'day','people',{id:'colours',type:'choice',label:'Which colours?',values:['Pinks and reds','Blues and whites','Every colour','Match my theme']},{id:'budget',label:'Budget, about',hint:'For example: 3,000 baht'},{id:'get',type:'choice',label:'How do you want to get it?',values:['Deliver and set up','I pick it up']},'name','phone','note'],send:'Ask for a sweet table'},
  preorder:{title:'Pre-order a gift box',itemLabel:'Which box?',intro:'Every box is packed to order. The shop confirms the price and the day in chat.',fields:['item','options','qty',{id:'card',label:'Words for the card',hint:'For example: Happy birthday, Mei'},'how','name','phone','note'],send:'Send pre-order'},
  trade:{label:'Sweets for the office',title:'Sweets for a team or a shop',itemLabel:'Which sweets?',intro:'For offices, cafes, hotels and larger orders. Tick what you like and we answer with a price in chat.',send:'Ask for a price'}},
 palettes:[
  {id:'original',name:'Original',primary:'#820263',accent:'#dbe585',background:'#efefef',text:'#342b6f',sale:'#b3261e'},
  {id:'cola',name:'Cola and Cherry',primary:'#a3172b',accent:'#ffc9a6',background:'#fbf3ec',text:'#3a1512',sale:'#a3172b'},
  {id:'blue-raspberry',name:'Blue Raspberry',primary:'#0b4fb3',accent:'#ffd84d',background:'#eef4fb',text:'#10264f',sale:'#b3261e'},
  {id:'mint-humbug',name:'Mint Humbug',primary:'#0d6b57',accent:'#ffc2d4',background:'#f1f6f0',text:'#143a35',sale:'#a8291c'},
  {id:'night-market',name:'Night Market',primary:'#ff8ec0',accent:'#ffe066',background:'#1d1236',text:'#fdeff8',sale:'#ffa28f'}],
 // band colours, candy shapes and the light tone used on dark places are all worked out from the 5 main colours
 derive:(p,h)=>{const o=h.original,bg=p.background,fg=h.readable(bg,p.text),W='#ffffff',K='#000000',dark=h.contrast(bg,W)>h.contrast(bg,K);
  // colour as hue, strength, lightness, so new candy colours stay clean instead of turning grey
  const hsl=c=>{const[r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;return[d?(M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4)*60:0,d?d/(1-Math.abs(2*l-1)):0,l]};
  const hex=(H,S,L)=>{H=(H+360)%360;L=Math.min(.98,Math.max(.03,L));const f=n=>{const k=(n+H/30)%12,v=L-S*Math.min(L,1-L)*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(v*255).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};
  const P=hsl(p.primary),A=hsl(p.accent),B=P[1]>.22&&P[2]>.12?P:A,s=x=>Math.min(1,Math.max(.12,B[1])*x);
  const shape=(H,S,L)=>{let c=hex(H,S,dark?.36:L);while(h.contrast(c,fg)<4.8&&(dark?L-=.02:L+=.015)&&L>-.4&&L<1.2)c=hex(H,S,dark?.36-(.8-L):L);return c};
  const lime=o?p.accent:dark?shape(A[0],Math.min(.6,A[1]),.8):h.contrast(p.accent,fg)>=4.8?p.accent:shape(A[0],A[1],A[2]);
  const candy=o?'#f1c1db':shape(B[0],s(.75),.84),peach=o?'#f8ddb8':shape(A[0]-14,Math.min(.85,A[1]),.84),sky=o?'#7096db':shape(B[0]+38,s(.7),.72);
  let glow=o?'#f1c1db':hex(B[0],s(.9),.86),band=o?p.text:dark?h.mix(bg,K,.38):h.mix(p.text,p.primary,.28);while(h.contrast(band,W)<8&&!dark)band=h.mix(band,K,.1);
  const hot=o?'#d21d6b':hex(B[0]+16,Math.min(.85,s(1)),dark?.42:Math.min(.44,Math.max(.36,B[2]))),coral=o?'#e95d5f':hex(B[0]+22,s(.8),dark?.46:.62);
  const paper=dark?h.mix(bg,W,.06):h.mix(bg,W,.62),hotOnLime=h.readable(lime,hot,p.primary,fg);
  return{band,'on-band':h.readable(band,W),glow,hot,'on-hot':h.readable(hot,W,p.text),lime,'on-lime':h.readable(lime,p.text),'lime-pop':hotOnLime,'on-pop':h.readable(hotOnLime,W,lime,K),candy,'on-candy':h.readable(candy,p.text),'candy-pop':h.readable(candy,p.primary,fg),
   paper,'on-paper':h.readable(paper,p.text),'paper-muted':h.fade(h.readable(paper,p.text),paper,.25),rule:h.mix(bg,fg,.62),edge:o?'#9c4a86':h.mix(p.primary,bg,.25),peach,sky,'peach-deep':o?'#ecc68c':h.mix(peach,fg,dark?.3:.16),
   coral,'on-coral':h.readable(coral,W,p.text),'coral-pop':h.contrast(lime,coral)>2.4?lime:h.readable(coral,W,p.text),pill:p.primary,'on-pill':h.readable(p.primary,W,bg)}},
 fonts:[
  {id:'original',name:'Original',head:"'Bricolage Grotesque',sans-serif",body:"'Geist',sans-serif",href:'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Geist:wght@400..600&display=swap'},
  {id:'round',name:'Round and soft',head:"'Baloo 2',sans-serif",body:"'Nunito',sans-serif",href:'https://fonts.googleapis.com/css2?family=Baloo+2:wght@400..800&family=Nunito:wght@400..700&display=swap'},
  {id:'thai',name:'Thai ready',head:"'Mitr',sans-serif",body:"'IBM Plex Sans Thai','IBM Plex Sans',sans-serif",href:'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600&family=Mitr:wght@400;500;600&display=swap'},
  {id:'sign',name:'Sign painter',head:"'Chango',sans-serif",body:"'Outfit',sans-serif",href:'https://fonts.googleapis.com/css2?family=Chango&family=Outfit:wght@400..600&display=swap'}],
 blocks:{
  header:{name:'Menu bar',layouts:[{id:'original',name:'See-through'},{id:'solid',name:'Solid colour'}]},
  hero:{name:'Banner',layouts:[{id:'original',name:'Arch over the jar wall'},{id:'window',name:'Rounded shop window'},{id:'side',name:'Big words at the side'}]},
  strip:{name:'Running line',layouts:[{id:'original',name:'One line'},{id:'double',name:'Two lines, two ways'}]},
  promo:{name:'Offer card',layouts:[{id:'original',name:'Card, picture right'},{id:'flip',name:'Card, picture left'},{id:'wide',name:'No card'}]},
  cravings:{name:'Categories',layouts:[{id:'original',name:'Shapes in a grid'},{id:'open',name:'Shapes with sweets showing'},{id:'row',name:'One row of small shapes'}]},
  mix:{name:'Pick your own',layouts:[{id:'original',name:'Words run around the card'},{id:'jars',name:'Card with sweets beside it'},{id:'plain',name:'Words above, no card'}]},
  favourites:{name:'Favourites',layouts:[{id:'original',name:'Ruled cards'},{id:'round',name:'Large rounds, no lines'},{id:'slide',name:'One row to slide'}]},
  treat:{name:'Gift band',layouts:[{id:'original',name:'Words, wheel, buttons'},{id:'centre',name:'Wheel behind the words'}]},
  parties:{name:'For groups',layouts:[{id:'original',name:'Three shapes'},{id:'open',name:'Three pictures'},{id:'list',name:'Three lines'}]},
  about:{name:'Floating sweets'},story:{name:'Our story',layouts:[{id:'original',name:'Two columns'},{id:'centre',name:'One column'}]},
  things:{name:'Everything'},product:{name:'Product'},more:{name:'More sweets'}},
 cats:[{id:'gummies',name:'Jellies & Gummies'},{id:'sour',name:'Fizzy & Sharp'},{id:'straps',name:'Sour Belts & Ribbons'},{id:'clouds',name:'Clouds'},{id:'old',name:'Old Favourites'},{id:'wrapped',name:'Lollies & Wrapped'},{id:'gifts',name:'Gifts & Parties'}],
 items:[
  {id:'strawberry-bricks',name:'Sugared Strawberry Bars',cat:'sour',price:45,unit:'100g',img:'photos/bricks.webp',text:'Soft strawberry bars rolled in sour sugar. The sour goes first, the strawberry stays.'},
  {id:'raspberry-gummies',name:'Raspberry Gummies',cat:'gummies',price:45,unit:'100g',img:'photos/berries.webp',text:'Small, bumpy and very red. They taste like the jam on the spoon.'},
  {id:'peach-chews',name:'Peach Chews',cat:'old',price:40,unit:'100g',img:'photos/peach.webp',text:'Round peach chews with a thin shell. Start slow, they reward patience.'},
  {id:'rainbow-chews',name:'Rainbow Chews',cat:'old',price:40,unit:'100g',img:'photos/rainbow.webp',text:'Six colours, six fruits, one handful. Nobody agrees which colour is best.'},
  {id:'building-blocks',name:'Building Blocks',cat:'old',price:50,unit:'100g',img:'photos/blocks.webp',text:'Fruit candy bricks that really stack. Build first, eat after.'},
  {id:'jelly-bears',name:'Jelly Bears',cat:'gummies',price:45,unit:'100g',img:'photos/bears.webp',text:'Five colours of small bears with a proper chew.'},
  {id:'two-tone-worms',name:'Two-tone Worms',cat:'gummies',price:45,unit:'100g',img:'photos/worms.webp',text:'One flavour at each end. The middle is where it gets interesting.'},
  {id:'blue-fizz-rings',name:'Blue Fizz Rings',cat:'sour',price:50,unit:'100g',img:'photos/rings.webp',text:'Blue and white rings with a fizzy sugar coat. They fit on a finger, briefly.'},
  {id:'rainbow-belts',name:'Rainbow Belts',cat:'straps',price:55,unit:'100g',img:'photos/belts.webp',text:'Long, flat and striped, with sour sugar on both sides. Roll them or fold them.'},
  {id:'twist-clouds',name:'Twist Clouds',cat:'clouds',price:45,unit:'100g',img:'photos/clouds.webp',text:'Pink and white marshmallow twists. Light, soft and gone quickly.'},
  {id:'berries-and-cream',name:'Creamy Fruit Drops',cat:'old',price:50,unit:'100g',img:'photos/cream.webp',soldOut:true,text:'Half fruit, half cream, all shell. This jar is empty right now.'},
  {id:'wrapped-fruit',name:'Wrapped Fruit Sweets',cat:'wrapped',price:40,unit:'100g',img:'photos/wrapped.webp',text:'Hard fruit sweets, each in its own twist. Good for a bowl by the door.'},
  {id:'lolly-wheel',name:'Lolly Bunch',cat:'wrapped',price:190,unit:'10 lollies',img:'photos/lollies.webp',text:'Ten round lollies on paper sticks, no two next to each other the same.'},
  {id:'gift-box',name:'Six-sweet Gift Box',cat:'gifts',price:490,unit:'box',action:'preorder',img:'photos/box.webp',text:'Six sweets in six little rooms, with a card. Packed to order.',options:[{name:'Mix',values:['Mostly soft','Mostly sour','A bit of both']}]},
  {id:'party-tower',name:'Party Sweet Tower',cat:'gifts',price:null,action:'event',img:'photos/tower.webp',text:'A tall tower of sweets in your colours, made for the middle of the table.'},
  {id:'gift-card',name:'Gift Card',cat:'gifts',price:500,unit:'card',img:'photos/giftcard.webp',text:'For the person who wants to choose for themselves. Worth ฿500 in the shop.',options:[{name:'Card',values:['Happy birthday','Thank you','Just because']}]}],
 ready(Kit){window.CandyReady?.(Kit)}};
