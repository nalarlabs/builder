// Everything a shop can change without touching the design: colours, letters, sections, products.
(()=>{
const G='https://fonts.googleapis.com/css2?family=',P='photos/';
const size=(a,b)=>({name:'Size',values:[a,b]}),col=(...v)=>({name:'Colour',values:v});
const I=(id,name,price,kind,life,text,x={})=>({id,name,price,kind,img:P+'cut-'+id+'.webp',life:life.map(n=>P+n+'.webp'),text,...x});
window.SITE={id:'quiet-dusk',name:'Nalar',currency:'THB ',main:'buy',actions:['buy','preorder','visit','trade','event','notify'],
 money:n=>'THB '+Number(n).toLocaleString('en-US')+'.00',
 acts:{
  buy:{label:'Shop now',short:'Shop',item:'+ Add to cart'},
  preorder:{title:'Order it before it is made',item:'Pre-order',intro:'Larger pieces are made after you order. The shop confirms the price and the date with you in chat.',itemLabel:'Which piece?'},
  visit:{label:'Plan a visit',short:'Visit',item:'See it in the shop',title:'Come by the shop',intro:'Pick a day and a time. Tell us what you want to see and we put it on the table for you.'},
  trade:{label:'Order for a business',short:'Business',title:'For cafes, hotels and studios',intro:'Tell us about the place and the pieces you have in mind. We answer with a price in chat.',itemLabel:'Which pieces?'},
  event:{label:'Gifts for a team',short:'Team gifts',item:'Gifts for a team',title:'Gifts for the whole team',intro:'One gift or two hundred. Tell us how many people and what you like to spend. We answer with ideas and a price in chat.',send:'Ask for ideas',
   fields:['business',{id:'gift',label:'What should be in it?',type:'choice',multi:true,need:true,values:[{name:'Candles',img:P+'cut-tapers.webp'},{name:'A cup',img:P+'cut-cup.webp'},{name:'Tea towels',img:P+'cut-towels.webp'},{name:'Gift cards',img:P+'gift-tall.webp'}]},{id:'many',label:'How many gifts?',type:'choice',need:true,values:['Up to 20','20 to 50','50 to 200','More']},{id:'budget',label:'What do you like to spend on each?',hint:'For example: THB 800'},'when','name','phone','note']},
  notify:{title:"Tell me when it's back",item:"Tell me when it's back"}},
 kinds:[['all','All objects'],['table','Set the table'],['candles','Candles and holders'],['home','For the room'],['furniture','Furniture'],['kids','For kids'],['gifts','Gifts']],
 swatches:{Cream:'#e9dfc6',Sand:'#d3b98a',Clay:'#a5482c',Wine:'#5c1a24',Moss:'#6f7a4e',Black:'#24211f',Oak:'#bd8648',Blue:'#33497a',Oat:'#d8cdb9'},
 palettes:[
  {id:'original',name:'Original',primary:'#561312',accent:'#b8a88a',background:'#fffefa',text:'#383838',sale:'#a3281f',soft:'#f7f5ef',soft2:'#ece8de'},
  {id:'pine-evening',name:'Pine evening',primary:'#c98a4b',accent:'#3f5a48',background:'#17211b',text:'#efe9da',sale:'#ff9d80'},
  {id:'blue-dish',name:'Blue dish',primary:'#22375c',accent:'#a9bccb',background:'#f8fafa',text:'#1f2a38',sale:'#a3281f'},
  {id:'olive-oil',name:'Olive oil',primary:'#4d5528',accent:'#d0b45c',background:'#fdfcf3',text:'#2f3120',sale:'#a3281f'},
  {id:'terracotta',name:'Terracotta',primary:'#9a3f20',accent:'#e0bd9c',background:'#fcf5ec',text:'#3b241a',sale:'#a01f1f'}],
 derive:(p,h)=>{const light=h.contrast(p.background,'#000000')>h.contrast(p.background,'#ffffff'),soft=p.soft||h.mix(p.background,p.text,.05),ch=[1,3,5].map(i=>parseInt(p.background.slice(i,i+2),16)),strong=light&&Math.max(...ch)-Math.min(...ch)>48,
   // products keep their own colours: a loud or dark page gets a light neutral tile
   tile=strong?h.mix('#fbfaf6',p.background,.05):light?soft:h.mix(p.text,p.background,.08);
  return{photo:h.original?'#fffefa':light?h.mix(p.background,'#ffffff',strong?.88:.3):h.mix(p.text,'#ffffff',.3),'ink-photo':light?h.mix(p.text,'#000000',.45):h.mix(p.background,'#000000',.45),blend:light?'multiply':'normal',
   tile,stand:light&&!strong?p.background:tile,'on-tile':light?h.readable(tile,p.text):p.background,flag:strong?'#ffffff':light?p.background:h.mix(p.text,'#ffffff',.5),'on-flag':light?h.readable(strong?'#ffffff':p.background,p.text):h.readable(h.mix(p.text,'#ffffff',.5),p.background),
   mat:p.primary,glow:h.original?'#f7ede3':h.mix(p.background,p.accent,.24),'muted-soft':h.fade(h.readable(soft,p.text),soft,.3)}},
 fonts:[
  {id:'original',name:'Original',head:"'Marcellus',serif",body:"'Inter Tight',sans-serif",href:G+'Marcellus&family=Inter+Tight:wght@400..600&display=swap'},
  {id:'soft-book',name:'Soft book',head:"'Newsreader',serif",body:"'Instrument Sans',sans-serif",href:G+'Newsreader:opsz,wght@6..72,300;6..72,400&family=Instrument+Sans:wght@400;500;600&display=swap'},
  {id:'plain-room',name:'Plain room',head:"'Figtree',sans-serif",body:"'Figtree',sans-serif",href:G+'Figtree:wght@400;500;600&display=swap'},
  {id:'old-print',name:'Old print',head:"'Gilda Display',serif",body:"'Karla',sans-serif",href:G+'Gilda+Display&family=Karla:wght@400;500;600&display=swap'}],
 blocks:{
  header:{name:'Top bar',layouts:[{id:'original',name:'Links from the middle'},{id:'centre',name:'Name in the middle'}]},
  hero:{name:'Two pictures',layouts:[{id:'original',name:'Side by side'},{id:'one',name:'One big picture'},{id:'frame',name:'In a frame, words below'}]},
  cats:{name:'Kinds of objects',layouts:[{id:'original',name:'Row that slides'},{id:'below',name:'Words below'},{id:'grid',name:'Mixed grid'}]},
  host:{name:'Colour banner: gifts',layouts:[{id:'original',name:'Picture right'},{id:'flip',name:'Picture left'},{id:'wide',name:'Full colour'}]},
  row1:{name:'Products 1',layouts:[{id:'original',name:'Four in a row'},{id:'three',name:'Three large'},{id:'slide',name:'Row that slides'}]},
  fresh:{name:'Picture banner: new',layouts:[{id:'original',name:'Picture left'},{id:'flip',name:'Picture right'},{id:'wide',name:'Words on the picture'}]},
  row2:{name:'Products 2',layouts:[{id:'original',name:'Four in a row'},{id:'three',name:'Three large'},{id:'slide',name:'Row that slides'}]},
  kids:{name:'Picture banner: kids',layouts:[{id:'original',name:'Picture right'},{id:'flip',name:'Picture left'},{id:'wide',name:'Words on the picture'}]},
  row3:{name:'Products 3',layouts:[{id:'original',name:'Four in a row'},{id:'three',name:'Three large'},{id:'slide',name:'Row that slides'}]},
  gift:{name:'Gift card',layouts:[{id:'original',name:'Words on the picture'},{id:'side',name:'Colour beside the picture'},{id:'full',name:'Edge to edge'}]},
  rooms:{name:'Rooms',layouts:[{id:'original',name:'Four pictures'},{id:'two',name:'Two and two'},{id:'list',name:'Big names'}]},
  living:{name:'Homes of customers',layouts:[{id:'original',name:'Row that slides'},{id:'wall',name:'Picture wall'}]},
  visit:{name:'Shop visit',layouts:[{id:'original',name:'Picture right'},{id:'flip',name:'Picture left'},{id:'wide',name:'Words on the picture'}]},
  services:{name:'Good to know',layouts:[{id:'original',name:'Soft band'},{id:'lines',name:'Lines'}]},
  footer:{name:'Page end',layouts:[{id:'original',name:'Four columns'},{id:'dark',name:'Dark'}]},
  top:{name:'Title'},range:{name:'Products',layouts:[{id:'original',name:'Four in a row'},{id:'three',name:'Three in a row'}]},faq:{name:'Questions'},
  photo:{name:'Wide picture'},story:{name:'About',layouts:[{id:'original',name:'Title left'},{id:'centre',name:'In the middle'}]}},
 row1:['cup','towels','ring','tapers'],row2:['mirror','bowl','runner','box'],row3:['basket','clock','checked','glasses'],
 items:[
  I('cup','Kerat cup, cream',420,'table',['z-cup','b-new'],'A heavy stoneware cup with cut sides. It sits well in the hand and keeps tea warm a little longer.',{isNew:1,options:[col('Cream','Sand')],facts:['Stoneware, glazed inside','9 cm tall, holds about 250 ml','Cut by hand, so no two are the same']}),
  I('towels','Tea towels, box of seven',1290,'gifts',['z-towels'],'Seven tea towels in seven colours, rolled up in a card box. One for every day.',{isNew:1,flag:'Gift set',options:[col('Wine','Cream','Moss')],facts:['Woven cotton','50 x 70 cm each','Comes in a card box']}),
  I('ring','Ring candle holder',690,'candles',['z-ring'],'One candle in one ring. Stand it in a window, or in the middle of the table.',{options:[col('Cream','Black')],facts:['Painted metal','24 cm tall','For candles 2.2 cm wide']}),
  I('tapers','Tall candles, set of four',390,'candles',['z-tapers'],'Four tall candles from wine to orange. They look good together, also before you light them.',{options:[col('Wine','Clay','Cream')],facts:['Set of four','30 cm tall, 2.2 cm wide','Never leave a candle alone']}),
  I('mirror','Slim floor mirror',6900,'furniture',['z-mirror'],'A tall, narrow mirror in a thin metal frame. Lean it on the wall where the room feels small.',{tall:1,isNew:1,action:'preorder',ready:'date agreed in chat',facts:['Mirror glass, metal frame','60 x 160 cm','Made after you order']}),
  I('bowl','Leaf bowl, dark',890,'table',['z-bowl'],'A round bowl with lines that run like a leaf. The glaze is different on every one.',{isNew:1,options:[col('Clay','Cream')],facts:['Stoneware, shiny glaze','18 cm wide','Wash by hand']}),
  I('runner','Grid table runner',1490,'table',['z-runner'],'A long woven cloth with thin lines. For the table on Sunday and the foot of the bed on Monday.',{tall:1,isNew:1,options:[col('Cream','Sand')],facts:['Woven cotton','40 x 140 cm','Wash cool, dry flat']}),
  I('box','Bridge box, oak',1790,'home',['z-box','b-new'],'A low wooden box on two feet. Tea, remotes, post, or all the small things without a home.',{options:[col('Oak')],facts:['Solid oak, oiled','36 x 13 cm','Wipe with a dry cloth']}),
  I('basket','Round basket with lid',950,'kids',['z-basket','b-kids'],'Big enough for bears, blocks and one missing sock. The lid keeps the room tidy.',{options:[size('Small','Large')],prices:{Large:1450},priceText:'From THB 950.00',facts:['Woven by hand from natural fibre','Small 28 cm, large 40 cm','The lid has a rope handle']}),
  I('clock','Cookie wall clock',1290,'kids',['z-clock','b-kids'],'A soft clock with a bitten edge. No numbers, so you learn the time by looking.',{soldOut:1,options:[col('Cream','Clay')],facts:['Matt ceramic','26 cm wide','Needs one AA battery']}),
  I('checked','Checked kitchen cloth',290,'kids',['z-checked'],'A big checked cloth with a loop. For small cooks who make a big mess.',{options:[col('Wine','Moss')],facts:['Woven cotton','50 x 80 cm','Wash warm']}),
  I('glasses','Wavy glass set for two',790,'kids',['z-glasses'],'Two glasses, a bowl and a plate in soft green. They stack, so little hands can help.',{isNew:1,options:[col('Moss','Cream')],facts:['Pressed glass','Set of four pieces','Wash by hand']}),
  I('lamp','Cap table lamp',2490,'home',['z-lamp','r-living'],'A round cap on a round foot. It throws a quiet light down on the table.',{options:[col('Oat','Clay')],facts:['Painted metal','42 cm tall','Bulb not included']}),
  I('stool','Twist stool',4200,'furniture',['z-stool','l-stool'],'A stool, a side table, a place for a plant. It turns a little as it goes up.',{action:'preorder',ready:'date agreed in chat',facts:['Solid wood, oiled','45 cm tall','Made after you order']}),
  I('tub','Round lounge chair',18900,'furniture',['z-tub'],'A deep round chair that holds you on three sides. Pick the cloth with us in the shop.',{action:'preorder',ready:'date agreed in chat',options:[col('Oat','Moss','Clay')],facts:['Woven cover, solid frame','78 cm wide','Made after you order']}),
  I('table','Pillar table',12500,'furniture',['z-table'],'A round top on a row of pillars. Four people fit, five is cosy.',{action:'preorder',ready:'date agreed in chat',facts:['Painted wood','110 cm wide','Made after you order']}),
  I('chest','Ribbed chest',16900,'furniture',['z-chest','r-living'],'Three deep drawers behind a front of thin ribs. The handles are hidden in the lines.',{action:'preorder',ready:'date agreed in chat',facts:['Dark stained wood','90 x 75 cm','Made after you order']}),
  I('gift-card','Gift card',500,'gifts',['gift-tall','gift'],'Not sure what they like? Let them choose. We send the card to you in chat, with the name you want on it.',{img:P+'gift-tall.webp',cover:'Gift card',options:[{name:'Amount',values:['THB 500','THB 1,000','THB 2,000']}],prices:{'THB 1,000':1000,'THB 2,000':2000},priceText:'From THB 500.00',facts:['Sent as a picture you can print','You choose the name on the card','Use it in the shop or online']})],
 openDays:[1,2,3,4,5,6],hours:[10,18],actImage:'photos/l-room.webp',ready(K){window.FermReady?.(K)}};
})();
