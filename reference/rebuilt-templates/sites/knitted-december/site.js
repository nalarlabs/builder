// Data for the December box page: words for buttons, colours, letters, layouts and everything that is sold.
window.SITE={id:'knitted-december',name:'Nalar',currency:'฿',main:'buy',
 actions:['buy','preorder','trade','notify'],openDays:[1,2,3,4,5],hours:[9,18],actImage:'photos/box.webp',
 acts:{
  buy:{label:'Open all 24 doors for ฿890',short:'Get the box',item:'Add to cart',href:'index.html#checkout'},
  preorder:{label:'Pre-order the next box',short:'Pre-order',title:'Pre-order the printed box',itemLabel:'Which box?',intro:'The printed box is made once a year. Save yours now, and we confirm the price and the date in chat.',fields:['item','options','qty',{id:'card',label:'Words for the card',hint:'For example: One a day, no peeking'},'how','name','phone','note'],send:'Send pre-order'},
  trade:{label:'Order for a team',short:'For teams',item:'Order for a team',title:'A box for everyone at work',itemLabel:'Which box?',intro:'One order, one box each. Tell us how many people, and we answer with a price in chat.',
   fields:[{id:'people',type:'choice',label:'How many people?',values:['5 to 10','11 to 25','26 to 60','More than 60'],need:1},'items',{id:'send',type:'choice',label:'How should they get it?',values:['One link for each person','All links to me','Printed boxes to the office']},'business','name','phone','note'],send:'Ask for a team price'},
  notify:{label:'Tell me about the next box',short:'Tell me',item:'Tell me if it comes back',title:'Tell me about the next box',intro:'This year’s doors are open now. Leave your number, and we write to you once when the next box is ready.',
   fields:[{id:'about',type:'choice',label:'What should we write about?',values:['The next December box','The printed box','Last year’s box, if it comes back'],need:1},'name','phone'],send:'Tell me'}},
 palettes:[
  {id:'original',name:'Original',primary:'#6a0400',accent:'#ffe0ad',background:'#e8e5de',text:'#6a0400',sale:'#a81408'},
  {id:'pine',name:'Pine and Honey',primary:'#12402f',accent:'#f3d08a',background:'#eceade',text:'#12382b',sale:'#a3301c'},
  {id:'frost',name:'Blue Frost',primary:'#1d3557',accent:'#cfe6ee',background:'#eef1f2',text:'#1a2f4d',sale:'#b3261e'},
  {id:'berry',name:'Berry and Blush',primary:'#7a1646',accent:'#ffcfd6',background:'#f6ebe8',text:'#5b1036',sale:'#a3154a'},
  {id:'midnight',name:'Midnight Gold',primary:'#e6bd6c',accent:'#ffe6b8',background:'#191722',text:'#f4ead6',sale:'#ff9f8a'}],
 // the knitted, gold, striped and tag colours are all worked out from the 5 main colours
 derive:(p,h)=>{const o=h.original,W='#ffffff',K='#000000',bg=p.background,fg=p.text,night=h.contrast(bg,W)>h.contrast(bg,K),dk=night?bg:h.mix(fg,K,.35),lt=night?h.mix(fg,W,.3):bg,c=p.primary;
  const gold=h.readable(c,p.accent,lt,dk),up=h.contrast(gold,W)<h.contrast(gold,K)?W:K; // letters on the main colour, and which way the shades go
  const near=(from,to,t,ink)=>{let x=h.mix(from,to,t);while(t>.01&&h.contrast(x,ink)<4.7)x=h.mix(from,to,t-=.02);return x};
  const box=o?'#8c0500':near(c,up===W?K:W,.14,gold),knit=o?'#8a1a15':near(c,up===W?K:W,.13,gold),leaf=o?'#a5844f':h.mix(p.accent,dk,.34),li=o?'#ffeed2':h.readable(leaf,lt,dk);
  const nb=o?'#141d2b':h.mix(h.mix(dk,K,.25),p.accent,.05),ns=o?'#243b52':h.mix(h.mix(dk,K,.2),p.accent,.17),t1=o?'#c9a344':h.mix(p.accent,dk,.14),t2=o?'#f1e0a0':h.mix(p.accent,W,.45),t3=o?'#b98d38':h.mix(p.accent,dk,.22);
  const a=o?'#dec290':h.mix(p.accent,lt,.15),b=o?'#233a55':h.mix(dk,c,.18),i=o?'#c5e0e2':h.mix(lt,c,night?.25:.18),card=night?h.mix(bg,W,.09):bg;
  return{gold,box,'on-box':o?'#ffe0ad':h.readable(box,gold,lt,dk),knit,tree:o?'#e06a5e':h.mix(c,gold,.55),snow:o?'#c9a7a0':h.mix(c,gold,.72),stripe:o?'#620000':h.mix(c,K,.1),dim:o?'#cbb080':h.readable(c,h.mix(gold,c,.18),gold),
   btn:p.accent,'on-btn':o?'#211c11':h.readable(p.accent,dk,lt),strike:o?'#e88f7e':h.mix(box,gold,.62),
   leaf,'leaf-ink':li,'paper-ink':o?'#211c11':h.readable(bg,fg),'leaf-text':o?'#2a1a04':h.readable(leaf,lt,dk),ray:o?'#c4ab7c':h.mix(leaf,li,.22),t1,t2,t3,'ticket-ink':o?'#46371c':h.readable(t3,dk,lt),
   night:nb,'night-knit':ns,'night-tree':o?'#62bfd6':h.mix(p.accent,ns,.12),'night-snow':o?'#93a5b1':h.mix(ns,p.accent,.6),
   sand:a,'on-sand':h.readable(a,o?'#8c0500':c,dk,lt),deep:b,'on-deep':h.readable(b,i,lt,dk),ice:i,'on-ice':h.readable(i,o?'#233a55':b,dk,lt),
   card,'card-soft':o?'#e0dcd3':h.mix(card,fg,.05),field:o?'#f3f1ea':h.mix(card,night?K:W,.3),tick:o?'#2b8a46':h.readable(card,c,fg),shade:h.mix(c,K,.72),glow:o?'#f0b878':up===W?h.mix(box,gold,.75):h.mix(box,W,.72)}},
 fonts:[
  {id:'original',name:'Original',head:"'Forum','Trirong',serif",body:"'Inter',sans-serif",href:'https://fonts.googleapis.com/css2?family=Forum&family=Julius+Sans+One&family=Trirong:wght@300&family=Inter:wght@400..600&family=Pinyon+Script&display=swap'},
  {id:'book',name:'Old book',head:"'Cormorant Infant','Trirong',serif",body:"'Libre Franklin',sans-serif",href:'https://fonts.googleapis.com/css2?family=Cormorant+Infant:wght@400;500&family=Trirong:wght@300&family=Libre+Franklin:wght@400..600&family=Italianno&display=swap'},
  {id:'thai',name:'Thai ready',head:"'Trirong',serif",body:"'IBM Plex Sans Thai',sans-serif",href:'https://fonts.googleapis.com/css2?family=Trirong:wght@300;400&family=IBM+Plex+Sans+Thai:wght@400;500;600&family=Charm&display=swap'},
  {id:'deco',name:'Thin and modern',head:"'Tenor Sans','IBM Plex Sans Thai',sans-serif",body:"'Outfit',sans-serif",href:'https://fonts.googleapis.com/css2?family=Tenor+Sans&family=IBM+Plex+Sans+Thai:wght@300&family=Outfit:wght@400..600&family=Petit+Formal+Script&display=swap'}],
 blocks:{
  header:{name:'Menu bar',layouts:[{id:'original',name:'Two short lists'},{id:'line',name:'One line'}]},
  hero:{name:'Opening',layouts:[{id:'original',name:'Tree above the words'},{id:'side',name:'Words left, big tree right'},{id:'card',name:'Words on a paper label'}]},
  film:{name:'Big picture',layouts:[{id:'original',name:'Picture with cut corners'},{id:'full',name:'Edge to edge'},{id:'beside',name:'Words beside the picture'}]},
  calendar:{name:'The box that opens',layouts:[{id:'original',name:'Box under the words'},{id:'beside',name:'Box beside the words'}]},
  kinds:{name:'Four kinds',layouts:[{id:'original',name:'Hanging tags'},{id:'fan',name:'Tags in a pile'},{id:'rows',name:'Tag beside its words'}]},
  ticket:{name:'Lucky seat',layouts:[{id:'original',name:'Ticket in the middle'},{id:'beside',name:'Ticket beside the words'}]},
  studios:{name:'Who is inside',layouts:[{id:'original',name:'Four in a row'},{id:'slide',name:'One row to slide'},{id:'wall',name:'Small wall of pictures'}]},
  ritual:{name:'Every morning',layouts:[{id:'original',name:'Oval in the middle'},{id:'beside',name:'Oval beside the words'}]},
  postcard:{name:'Postcard',layouts:[{id:'original',name:'Tilted postcard'},{id:'letter',name:'Straight letter'}]},
  checkout:{name:'What you get',layouts:[{id:'original',name:'One long card'},{id:'wide',name:'Two cards side by side'}]},
  faq:{name:'Questions',layouts:[{id:'original',name:'Words above'},{id:'beside',name:'Words at the side'}]},
  shop:{name:'Everything'},product:{name:'One box'},more:{name:'More boxes'},
  footer:{name:'Footer',layouts:[{id:'original',name:'Knitted name'},{id:'short',name:'Without the name'}]}},
 kinds:[{id:'',name:'Everything'},{id:'box',name:'Boxes'},{id:'pack',name:'Single packs'}],
 items:[
  {id:'box',name:'The December box',kind:'box',price:890,img:'photos/box-open.webp',note:'24 doors, sent as a link',text:'One small design gift behind each door, from 1 to 24 December. You get a link, you open a door, you keep what is inside.'},
  {id:'present',name:'A box for a friend',kind:'box',price:890,img:'photos/present.webp',note:'With your words on the first door',text:'The same 24 doors, with a card from you in front. Tell us the day it should arrive.',options:[{name:'The day',values:['Right away','Next Monday','24 December','A day I write in chat']}]},
  {id:'team',name:'Boxes for a team',kind:'box',price:null,action:'trade',img:'photos/team.webp',note:'One box each, one order',text:'A link for every person, or printed boxes to the office. Tell us how many and we send a price.'},
  {id:'printed',name:'The printed box',kind:'box',price:1490,action:'preorder',ready:'late November',img:'photos/printed.webp',note:'Paper doors, made once a year',text:'A real box for the desk, with 24 paper doors and a code behind each one. Some of them hide a lucky seat.',post:true,options:[{name:'Colour',values:['Red and gold','Navy and ice','Gold and red']}]},
  {id:'type',name:'Type pack',kind:'pack',price:290,img:'photos/pack-type.webp',note:'Letters for a whole project',text:'Letters for headlines and letters for reading. Say here which files and which licence the buyer gets.'},
  {id:'files',name:'Template pack',kind:'pack',price:290,img:'photos/pack-files.webp',note:'Working files to take apart',text:'Open files with the layers left in. Say here which programs they open in.'},
  {id:'guides',name:'Guide pack',kind:'pack',price:190,img:'photos/pack-guides.webp',note:'How others do it, step by step',text:'Short guides, one page each. Say here what the reader can do after each one.'},
  {id:'tickets',name:'Ticket pack',kind:'pack',price:null,img:'photos/pack-tickets.webp',note:'Codes for tools and talks',text:'Codes and tickets change every year. Ask us what is in this one before you buy.',action:'quote'},
  {id:'last',name:'Last year’s box',kind:'box',price:690,soldOut:true,img:'photos/last.webp',note:'All doors are taken',text:'The box from last December. It comes back if the makers say yes.'}],
 // the still pictures that play inside the big picture; "near" moves the camera towards that point
 morning:[{img:'photos/reel-1.webp',words:'The kettle is on'},{img:'photos/film.webp',near:'50% 47%',words:'Find today’s door'},{img:'photos/reel-3.webp',words:'Door no. 7'},{img:'photos/reel-4.webp',words:'Keep one, give one'}],
 ready(Kit){window.DoorsReady(Kit)}};
// a team can order everything that is not a gift, not sold out and not the team order itself
SITE.acts.trade.choices=SITE.items.filter(i=>!i.soldOut&&!['present','team'].includes(i.id)).map(i=>({name:i.name,note:i.price==null?'Price on request':SITE.currency+i.price.toLocaleString('en-US')+' each',img:i.img}));
