// Data for the printed-shorts shop page: words for buttons, colours, letters, layouts and everything that is sold.
(()=>{
const SIZES=['S','M','L','XL','XXL'],FEET=['36-40','41-46'];
// id, picture, kind, name, price, text, extra
const boxerText='Soft stretch cotton with a flat front panel and a soft band. Printed all over, so the best part is a secret.';
const R=[
['popcorn','print','Popcorn shorts, navy',490,'Salted, never sweet. '+boxerText,{badge:'New print',none:['XXL']}],
['chilli','print','Chilli shorts, dark green',490,'Warm, not hot. '+boxerText,{badge:'New print'}],
['glasses','print','3D glasses shorts, blue',490,'Best seen up close, which is up to you. '+boxerText],
['fish','print','Little fish shorts, olive',490,'They all swim the same way, more or less. '+boxerText],
['beans','print','Coffee bean shorts, moss',490,'For people who are not themselves before nine. '+boxerText,{none:['S']}],
['banana','print','Banana shorts, sky',490,'No jokes needed. '+boxerText],
['lemon','print','Lemon shorts, cobalt',490,'A bit sour, very fresh. '+boxerText],
['ticket','print','Cinema ticket shorts, red',490,'Row one, best seat. '+boxerText,{soldOut:true}],
['bowl','print','Noodle bowl shorts, wine',490,'Extra broth. '+boxerText],
['plane','print','Paper plane shorts, slate',490,'Folded in class, worn at work. '+boxerText],
['stripe','print','Pinstripe shorts, teal',490,'The formal one. '+boxerText],
['cup','print','Takeaway cup shorts, ice',490,'Two sugars. '+boxerText,{none:['XL','XXL']}],
['loose-star','loose','Loose shorts, night stars',540,'Woven cotton, roomy leg, one button. Made for sleeping in and for opening the door in.'],
['loose-stripe','loose','Loose shorts, red stripe',540,'Woven cotton, roomy leg, one button. Looks like a deck chair, feels like Sunday.'],
['loose-mint','loose','Loose shorts, chilli mint',540,'Woven cotton, roomy leg, one button. Small chillies on a cool ground.'],
['loose-green','loose','Loose shorts, bottle green',540,'Woven cotton, roomy leg, one button. No print, no noise.'],
['plain-black','soft','Extra soft shorts, black',590,'A smoother, thinner cloth with a bit more stretch. No print. People notice anyway.'],
['plain-navy','soft','Extra soft shorts, navy',590,'A smoother, thinner cloth with a bit more stretch. Goes with everything, seen or not.'],
['plain-green','soft','Extra soft shorts, green',590,'A smoother, thinner cloth with a bit more stretch, in a dark bottle green.'],
['plain-wine','trunk','Short leg, wine',560,'The same front, a shorter leg. For shorter trousers and warmer days.'],
['plain-grey','trunk','Short leg, grey melange',560,'The same front, a shorter leg, with a black band.'],
['sock-navy','casual','Popcorn socks, navy',190,'Combed cotton, ribbed top, red heel and toe.'],
['sock-mustard','casual','Banana socks, mustard',190,'Combed cotton, ribbed top, cream heel and toe.'],
['sock-green','casual','Dot socks, dark green',190,'Combed cotton, ribbed top. A quiet dot with a loud heel.'],
['sock-white','crew','Crew socks, two red lines',220,'Thick loop sole, two lines at the top. For trainers and for sliding down the hall.'],
['sweat-wine','sweater','Popcorn sweater, plum',1290,'Heavy brushed cotton with a small stitched popcorn on the chest.',{ready:'in about 3 weeks'}],
['sweat-sage','sweater','Ticket sweater, sage',1290,'Heavy brushed cotton with a small stitched ticket on the chest.'],
['sweat-brown','sweater','3D glasses sweater, cocoa',1290,'Heavy brushed cotton with small stitched glasses on the chest.'],
['sweat-blue','sweater','Chilli sweater, denim blue',1290,'Heavy brushed cotton with one small stitched chilli on the chest.'],
['sweat-navy','sweater','Banana sweater, navy',1290,'Heavy brushed cotton with one small stitched banana on the chest.'],
['pack-days','pack','Pack of 3, popcorn and navy',1290,'One loud pair and two quiet ones. Enough to skip a wash.',{badge:'Pack of 3'}],
['pack-film','pack','Pack of 3, film night',1290,'Tickets, glasses and plain black for the credits.',{badge:'Pack of 3'}],
['pack-fruit','pack','Pack of 2, fruit bowl',890,'Lemon on cobalt, banana on sky.',{badge:'Pack of 2'}],
['pack-plain','pack','Pack of 3, plain',1390,'Black, grey and green. For people with meetings.',{badge:'Pack of 3'}],
['pack-stripe','pack','Pack of 2, pinstripe and navy',890,'Two pairs that would pass for formal.',{badge:'Pack of 2'}],
['pack-socks','pack','Pack of 3, socks',490,'Popcorn, banana and dot. Mix them if you like living.',{badge:'Pack of 3'}]];
const items=R.map(([id,kind,name,price,text,x={}])=>{const foot=/sock/.test(id);return{id,kind,name,price,text,unit:kind==='pack'?'pack':'pair',img:`photos/${id}.webp`,hover:`photos/${id}-b.webp`,options:[{name:'Size',values:foot?FEET:SIZES}],none:[],...x}});
items.push({id:'gift-box',kind:'gift',name:'A gift box, packed by us',price:null,priceText:'Priced by what goes in',text:'Pick three things and we fold, wrap and tie them. Tell us what the card should say.',img:'photos/box.webp',hover:'photos/cat-gift.webp',full:true,action:'quote',none:[]});
window.SITE={id:'cinema-seats',name:'Nalar',currency:'฿',main:'buy',items,SIZES,FEET,
 actions:['buy','preorder','quote','trade','notify','visit'],openDays:[1,2,3,4,5,6],hours:[11,19],actImage:'photos/box.webp',
 kinds:[['print','Print shorts'],['soft','Extra soft'],['loose','Loose shorts'],['trunk','Short leg'],['crew','Crew socks'],['casual','Casual socks'],['sweater','Sweaters'],['pack','Packs'],['gift','Gift boxes']],
 acts:{
  buy:{label:'Shop now',short:'Shop',item:'Add to cart'},
  preorder:{label:'Start a subscription',short:'Subscribe',item:'Get it on repeat',title:'Regular refills',itemLabel:'Which kind do you want first?',intro:'A fresh pair arrives as often as you like. We agree the price, the first day and how to stop in chat.',choices:0,
   fields:[{id:'mix',type:'choice',label:'What should we send?',values:[{name:'Surprise prints',img:'photos/popcorn.webp'},{name:'Only plain ones',img:'photos/plain-black.webp'},{name:'One loud, one quiet',img:'photos/pack-stripe.webp'},{name:'Socks',img:'photos/pack-socks.webp'}],need:1},{id:'fit',type:'choice',label:'Your size',values:['S','M','L','XL','XXL','Socks 36-40','Socks 41-46'],need:1},{id:'every',type:'choice',label:'How often?',values:['Every 2 months','Every 3 months','Every 4 months','Twice a year'],need:1},{id:'pairs',type:'choice',label:'How many each time?',values:['1 pair','2 pairs','3 pairs'],need:1},'name','phone','address','note'],send:'Ask to start',done:{title:'Your repeat is in',text:'The shop writes to you in chat to confirm the price and the first day. Nothing is paid until you say yes.'}},
  quote:{label:'Build a gift box',short:'Gift box',item:'Build this box',title:'Build a gift box',intro:'Three things, one box, one card. Tell us what goes in and we answer with a price in chat.',
   fields:[{id:'first',type:'choice',label:'First thing',values:[{name:'Popcorn shorts',img:'photos/popcorn.webp'},{name:'Lemon shorts',img:'photos/lemon.webp'},{name:'3D glasses shorts',img:'photos/glasses.webp'},{name:'Extra soft, black',img:'photos/plain-black.webp'}],need:1},{id:'second',type:'choice',label:'Second thing',values:[{name:'Chilli shorts',img:'photos/chilli.webp'},{name:'Loose shorts, stars',img:'photos/loose-star.webp'},{name:'Popcorn socks',img:'photos/sock-navy.webp'},{name:'Banana socks',img:'photos/sock-mustard.webp'}],need:1},{id:'third',type:'choice',label:'Third thing',values:[{name:'Dot socks',img:'photos/sock-green.webp'},{name:'Crew socks',img:'photos/sock-white.webp'},{name:'Banana sweater',img:'photos/sweat-navy.webp'},{name:'Surprise me',img:'photos/pack-film.webp'}],need:1},{id:'fit',type:'choice',label:'Their size',values:['S','M','L','XL','XXL','Not sure'],need:1},{id:'card',label:'Words for the card',hint:'For example: Happy birthday, open this alone'},'day','name','phone'],send:'Ask for a price',done:{title:'Your box is on the table',text:'The shop answers in chat with a price. Nothing is packed until you say yes.'}},
  trade:{label:'Gifts for a team',short:'Teams',title:'Gifts for a team',itemLabel:'What should be in it?',intro:'For offices, weddings and shops that want to sell our prints. Tick what you like and we answer with a price in chat.',fields:['business',{id:'why',type:'choice',label:'What is it for?',values:['Gifts for the team','A wedding party','Selling in my shop','Our own print'],need:1},'items','amount',{id:'when',label:'When do you need it?',hint:'For example: middle of December'},'name','phone','note'],send:'Ask for a price'},
  notify:{title:"Tell me when it's back",intro:'Leave your number and your size. We write to you once, when it is on the shelf again.'},
  ask:{label:'Ask us anything',short:'Ask',item:'Ask about this',title:'Ask us anything',intro:'Sizes, cloth, a print you miss. Write it down and we answer in chat.',fields:[{id:'about',type:'choice',label:'What is it about?',values:['Sizes','The cloth','An order','Something else']},{id:'question',type:'area',label:'Your question',need:1},'name','phone'],send:'Send my question',done:{title:'Your question is in',text:'The shop answers you in chat.'}},
  visit:{label:'Come and feel the cloth',short:'Visit',title:'Come and feel the cloth',intro:'Sizes are easier in person. Pick a day and we put a few pairs aside for you.'}},
 palettes:[
  {id:'original',name:'Original',primary:'#8b0000',accent:'#fdd275',background:'#ffffff',text:'#000e1f',sale:'#8b0000'},
  {id:'matinee',name:'Matinee',primary:'#12405a',accent:'#ffd9a0',background:'#fbf8f2',text:'#10222e',sale:'#b3261e'},
  {id:'late-show',name:'Late Show',primary:'#f0b43c',accent:'#ff9d8a',background:'#14101c',text:'#f8f0e4',sale:'#ff9d8a'},
  {id:'pistachio',name:'Pistachio Tub',primary:'#23513a',accent:'#f6c9d4',background:'#f7f6ec',text:'#17291f',sale:'#a8291c'},
  {id:'usher',name:'The Usher',primary:'#5a1f5c',accent:'#ffe08a',background:'#fdf7fa',text:'#281129',sale:'#b0233b'}],
 // section grounds, badge colour and the light tone used on dark photos are worked out from the 5 main colours
 derive:(p,h)=>{const o=h.original,bg=p.background,fg=h.readable(bg,p.text),W='#ffffff',N='#120e10',dark=h.contrast(bg,W)>h.contrast(bg,'#000000');
  let beam=p.accent;while(h.contrast(beam,N)<9)beam=h.mix(beam,W,.12);
  const strip=o?'#f8f4f0':h.mix(bg,p.accent,dark?.10:.16),mail=o?'#ecece6':h.mix(bg,p.primary,dark?.16:.09),tile=o?'#f4f4f4':dark?h.mix(bg,W,.86):h.mix(bg,fg,.045),pop=o?'#0000c5':h.readable(bg,p.primary,p.accent,fg),foot=o?'#f3f3f3':h.mix(bg,fg,.05);
  return{night:N,rim:h.contrast(p.primary,N)<1.7?h.mix(p.primary,W,.45):'transparent',beam,'c1-ink':h.readable(p.primary,p.accent,W),strip,'on-strip':h.readable(strip,fg),mail,'on-mail':h.readable(mail,fg),tile,'on-tile':h.readable(tile,fg),card:o?'#f9f9f9':tile,pop,'on-pop':h.readable(pop,W,bg),foot,'on-foot':h.readable(foot,fg),paper:dark?h.mix(bg,W,.93):W,'on-paper':h.readable(dark?h.mix(bg,W,.93):W,fg),quiet:h.fade(fg,bg,.4),'foot-quiet':h.fade(fg,foot,.35),edge:o?'#d7dde5':h.mix(bg,fg,.18)}},
 fonts:[
  {id:'original',name:'Original',head:"'Figtree',sans-serif",body:"'Figtree',sans-serif",href:'https://fonts.googleapis.com/css2?family=Figtree:wght@400..900&display=swap'},
  {id:'marquee',name:'Marquee',head:"'Bricolage Grotesque',sans-serif",body:"'Instrument Sans',sans-serif",href:'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Instrument+Sans:wght@400..700&display=swap'},
  {id:'poster',name:'Old poster',head:"'Young Serif',serif",body:"'Hanken Grotesk',sans-serif",href:'https://fonts.googleapis.com/css2?family=Young+Serif&family=Hanken+Grotesk:wght@400..800&display=swap'},
  {id:'thai',name:'Thai and Latin',head:"'Prompt',sans-serif",body:"'IBM Plex Sans Thai Looped','IBM Plex Sans',sans-serif",href:'https://fonts.googleapis.com/css2?family=Prompt:wght@500;600;700;800&family=IBM+Plex+Sans+Thai+Looped:wght@400;500;600;700&display=swap'}],
 blocks:{
  announce:{name:'Top line',layouts:[{id:'original',name:'One line, arrows'},{id:'roll',name:'Rolling line'},{id:'light',name:'Light and quiet'}]},
  header:{name:'Menu',layouts:[{id:'original',name:'Logo in the middle'},{id:'left',name:'Logo on the left'}]},
  hero:{name:'Opening',layouts:[{id:'original',name:'Full photo, words low left'},{id:'title',name:'Film title in the middle'},{id:'split',name:'Words beside the photo'}]},
  trust:{name:'Four good reasons',layouts:[{id:'original',name:'Four in a row'},{id:'tickets',name:'Four tickets'},{id:'line',name:'One thin line'}]},
  cats:{name:'Shop by kind',layouts:[{id:'original',name:'Eight squares'},{id:'reel',name:'Film strip, sideways'},{id:'mosaic',name:'Two big, six small'}]},
  sizes:{name:'Shop by size',layouts:[{id:'original',name:'One strip'},{id:'loud',name:'Loud strip'},{id:'big',name:'Big letters'}]},
  machine:{name:'Snack bar banner',layouts:[{id:'original',name:'Button on the wall'},{id:'stack',name:'Words above the machine'}]},
  must:{name:'First picks',layouts:[{id:'original',name:'Row to slide'},{id:'grid',name:'Four across, two rows'},{id:'side',name:'Title beside the row'}]},
  promos:{name:'Two big cards',layouts:[{id:'original',name:'Side by side'},{id:'wide',name:'One above the other'},{id:'below',name:'Words under the photos'}]},
  reviews:{name:'What buyers say',layouts:[{id:'original',name:'Score and small cards'},{id:'wall',name:'Three big quotes'}]},
  planet:{name:'About the cloth',layouts:[{id:'original',name:'Three squares'},{id:'lead',name:'One tall, two small'},{id:'list',name:'Rows'}]},
  giftbox:{name:'Build a gift box',layouts:[{id:'original',name:'Three slots'},{id:'photo',name:'With the box photo'}]},
  news:{name:'Letters',layouts:[{id:'original',name:'Words left, field right'},{id:'loud',name:'In the main colour'},{id:'centre',name:'In the middle'}]},
  footer:{name:'Bottom of the page',layouts:[{id:'original',name:'Light'},{id:'dark',name:'Dark, big name'}]},
  range:{name:'Everything'},listwords:{name:'Closing words'},piece:{name:'The item'},also:{name:'You may also like'},itemsay:{name:'What buyers say'},
  story:{name:'Opening of the story'},said:{name:'Short story'},numbers:{name:'What we count'},size:{name:'Size guide'},more:{name:'Keep wandering'}},
 ready(Kit){window.SiteUI?.start(Kit)}};
})();
