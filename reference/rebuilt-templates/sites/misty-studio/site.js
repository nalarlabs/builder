// Everything a shop owner would change: colours, letters, layouts, services, work.
(()=>{
const KEY='nalar-ref-misty-studio-light'; // day/night choice, remembered together with the palette it was made for
let last,mode=null;try{if(!/[?&]original/.test(location.search)){const m=JSON.parse(localStorage.getItem(KEY));if(m){mode=m.mode;last=m.pal}}}catch{}
const Light={dark:false,flipped:false,set(d){mode=d?'night':'day';last=Light.pal;try{localStorage.setItem(KEY,JSON.stringify({mode,pal:last}))}catch{}Kit.set({})},clear(){mode=null;try{localStorage.removeItem(KEY)}catch{}}};
window.Light=Light;
const isDark=(c,h)=>h.contrast(c,'#ffffff')>h.contrast(c,'#000000');
/** The other time of day of a palette: exact when it names one in "other", worked out when it does not. */
function flip(p,h){if(p.other)return{...p,...p.other,original:h.original};const d=isDark(p.background,h);let background,text;
 if(d){background=h.mix(p.text,'#ffffff',.4);text=h.mix(p.background,'#000000',.2)}else{background=h.mix(p.text,'#0b0e0c',.4);let n=0;while(h.contrast(background,'#ffffff')<14.5&&n++<12)background=h.mix(background,'#000000',.18);text=h.mix(p.background,'#ffffff',.2)}
 const fix=(c,min)=>{let n=0;while(h.contrast(c,background)<min&&n++<12)c=h.mix(c,d?'#000000':'#ffffff',.14);return c};
 return{...p,background,text,primary:h.contrast(p.primary,background)<2?text:p.primary,accent:fix(p.accent,3.2),sale:fix(p.sale||'#b3261e',4.6)}}
const svc=(id,name,price,img,line,text,tags,more={})=>({id,name,price,img:'photos/'+img,line,text,tags,kind:'service',action:'quote',from:true,...more});
const job=(id,name,img,line,text,tags,tone,more={})=>({id,name,price:null,img:'photos/'+img,line,text,tags,tone,kind:'work',action:'quote',...more});
window.SITE={id:'misty-studio',name:'Nalar',currency:'฿',main:'book',actions:['book','quote','visit'],
 acts:{book:{label:'Book an intro call',short:'Book a call',item:'Book this',title:'Book a call',intro:'Pick a day and a time. It is set once we confirm it in chat.',itemLabel:'What is it for?'},
  quote:{label:'Start a project',short:'Start a project',item:'Ask for a price',title:'Tell us what you are making.',intro:'Tell us a little about the project. We answer in chat with a plan and a price.',itemLabel:'What do you need?',send:'Send project details',
   fields:['item','name','phone',{id:'shop',label:'Shop or brand'},{id:'budget',label:'Budget',type:'choice',values:['Under ฿20,000','฿20,000 to 50,000','Over ฿50,000','Not sure yet']},{id:'start',label:'When do you want to start?',type:'choice',values:['This month','Next month','Later','Just looking']},'area']},
  visit:{label:'Visit the studio',short:'Visit',item:'See it in the studio',title:'Visit the studio',intro:'Come and touch the paper, the pouches and the boxes. Pick a day and we confirm it in chat.'}},
 palettes:[
  {id:'original',name:'Forest at night',primary:'#f6f0e1',accent:'#a9c29a',background:'#151a16',text:'#eee7d6',sale:'#f0a08a',other:{primary:'#1f201c',accent:'#435a47',background:'#ece5d3',text:'#1f201c',sale:'#a3301d'}},
  {id:'daylight',name:'Forest by day',primary:'#1f201c',accent:'#435a47',background:'#ece5d3',text:'#1f201c',sale:'#a3301d',other:{primary:'#f6f0e1',accent:'#a9c29a',background:'#151a16',text:'#eee7d6',sale:'#f0a08a'}},
  {id:'clay',name:'Clay house',primary:'#b4491c',accent:'#8a5a2b',background:'#f4e9dc',text:'#2b1a12',sale:'#a3301d'},
  {id:'harbour',name:'Harbour',primary:'#f2c14e',accent:'#8fb8d8',background:'#0f1c2b',text:'#e9eef2',sale:'#ff9d8a'},
  {id:'orchid',name:'Orchid evening',primary:'#f3c8d6',accent:'#c9a3e0',background:'#211526',text:'#f6ecf3',sale:'#ff9d9d'},
  {id:'paddy',name:'Rice field',primary:'#24512f',accent:'#a4681a',background:'#f3f4e4',text:'#18251b',sale:'#a3301d'}],
 derive(p,h){if(p.id!==last&&last!==undefined&&mode){Light.clear()}Light.pal=p.id;const nat=isDark(p.background,h),want=mode==='night'?true:mode==='day'?false:nat;Light.flipped=want!==nat;const P=want!==nat?flip(p,h):p;last=p.id;
  const d=Light.dark=want,ex=(p.id==='original'||p.id==='daylight'),bg=P.background,fg=h.readable(bg,P.text),on=(c,...x)=>h.readable(c,...x,fg,bg);
  const pack=(k,c,ink)=>{const o=h.readable(c,ink,fg,bg);return{[k]:c,['on-'+k]:o,[k+'-muted']:h.fade(o,h.mix(c,o,.09),.34),[k+'-line']:h.mix(c,o,.24),[k+'-soft']:h.mix(c,o,.07)}};
  const hl=h.contrast(P.accent,bg)>=3?P.accent:h.contrast(P.primary,bg)>=3?P.primary:h.fade(fg,bg,.35);
  const deep=ex?(d?'#1b251e':'#2c3a2f'):d?h.mix(bg,P.accent,.07):h.mix(fg,P.accent,.22),sage=ex?(d?'#232c25':'#c2c8bc'):h.mix(bg,P.accent,d?.12:.24);
  const pill=ex?(d?'#2a312c':'#1f201c'):d?h.mix(bg,fg,.11):fg,onPill=h.readable(pill,d?fg:bg,'#f6f0e1'),pb=h.contrast(P.primary,pill)>=2.6?P.primary:onPill;
  const hov=ex?'#435a47':P.accent,q=ex?'#c08b3f':h.contrast(P.accent,bg)>=2?P.accent:P.primary;
  return{bg,fg,c1:P.primary,'on-c1':on(P.primary),c2:P.accent,'on-c2':on(P.accent),inv:fg,'on-inv':on(fg,bg),soft:ex?(d?'#1d2420':'#e7dfc9'):h.mix(bg,fg,.05),soft2:ex&&d?'#232b25':h.mix(bg,fg,.1),muted:ex?(d?'#aba998':'#5e5c50'):h.fade(fg,h.mix(bg,fg,.07),.36),line:ex?(d?'#36423a':'#cdbfa2'):h.mix(bg,fg,.17),sale:h.readable(bg,P.sale,fg),'c1-text':h.readable(bg,P.primary,fg),'c2-text':h.readable(bg,P.accent,fg),
   hl,quote:q,...pack('deep',deep,d?fg:bg),...pack('sage',sage,fg),pill,'on-pill':onPill,'pill-btn':pb,'on-pill-btn':h.readable(pb,pill,fg,bg),hov,'on-hov':h.readable(hov,'#f6f0e1',bg,fg),
   // the landscape panel: light sky on top, dark forest below
   sky:ex?(d?'#5f6e5a':'#c3cbc1'):d?h.mix(bg,P.accent,.3):h.mix(P.accent,'#ffffff',.62),ground:ex?(d?'#101511':'#1f231e'):d?h.mix(bg,'#000000',.3):h.mix(fg,'#000000',.15),
   'on-sky':h.readable(ex?(d?'#5f6e5a':'#c3cbc1'):d?h.mix(bg,P.accent,.3):h.mix(P.accent,'#ffffff',.62),d?'#fffaf0':fg,'#101010'),'on-ground':'#f6f0e1',fogA:d?'.24':'.3'}},
 fonts:[
  {id:'original',name:'Urbanist + Instrument Sans',head:"'Urbanist',sans-serif",body:"'Instrument Sans',sans-serif",href:'https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Krona+One&family=Urbanist:wght@500;600&display=swap'},
  {id:'soft',name:'Fraunces + Figtree',head:"'Fraunces',serif",body:"'Figtree',sans-serif",href:'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&family=Fraunces:opsz,wght@9..144,400;9..144,500&display=swap'},
  {id:'lively',name:'Bricolage + DM Sans',head:"'Bricolage Grotesque',sans-serif",body:"'DM Sans',sans-serif",href:'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500&family=DM+Sans:wght@400;500;600&display=swap'},
  {id:'quiet',name:'Marcellus + Mulish',head:"'Marcellus',serif",body:"'Mulish',sans-serif",href:'https://fonts.googleapis.com/css2?family=Marcellus&family=Mulish:wght@400;500;600&display=swap'}],
 blocks:{
  top:{name:'Header',layouts:[{id:'original',name:'Floating pill'},{id:'bar',name:'Full bar'},{id:'middle',name:'Name in the middle'}]},
  hero:{name:'Headline',layouts:[{id:'original',name:'Left, over the hills'},{id:'middle',name:'In the middle'},{id:'panel',name:'Rounded picture panel'}]},
  reel:{name:'Moving picture',layouts:[{id:'original',name:'Grows while you scroll'},{id:'edge',name:'Edge to edge'},{id:'three',name:'Three pictures'}]},
  about:{name:'Hello',layouts:[{id:'original',name:'Photo left'},{id:'right',name:'Photo right'},{id:'wide',name:'Wide photo, words below'}]},
  fits:{name:'Who it is for',layouts:[{id:'original',name:'Moving row'},{id:'grid',name:'Still grid'}]},
  work:{name:'Work',layouts:[{id:'original',name:'Two by two'},{id:'rows',name:'Big rows'},{id:'strip',name:'Sideways'}]},
  services:{name:'Services',layouts:[{id:'original',name:'Lines that open'},{id:'cards',name:'Cards with price'}]},
  how:{name:'How it works',layouts:[{id:'original',name:'Steps on the right'},{id:'columns',name:'Three columns'}]},
  words:{name:'Customer words',layouts:[{id:'original',name:'Cards you slide'},{id:'grid',name:'Two by two'},{id:'one',name:'One big quote'}]},
  close:{name:'Last call and footer',layouts:[{id:'original',name:'Hills panel'},{id:'plain',name:'Plain colour'},{id:'middle',name:'In the middle'}]}},
 items:[
  svc('brand','Brand identity',28000,'brand.webp','The system everything else is built on.','A name mark, colours, letters and simple rules, so every post, label and shop sign looks like you.',['Logo','Colours and letters','Simple guide'],{gets:['A main logo and a small one','Colours and letters with rules','Files for print and screen','A short guide, in plain words']}),
  svc('packaging','Packaging and print',18000,'pack.webp','Boxes, pouches and labels with real presence.','Labels, pouches and boxes that hold up on a crowded shelf and in a customer’s photo.',['Labels','Boxes and pouches','Print check'],{gets:['Design for one product line','A test print before the real one','Files the printer can use']}),
  svc('web','Website and shop',45000,'site.webp','Pages and shops that are easy to use.','A clear website that works well on a phone, with buttons that lead to an order or a chat.',['Phone first','Shop pages','Easy to edit'],{gets:['Up to six pages','Your products added for you','A one-hour lesson so you can edit it']}),
  svc('photos','Product photos',9000,'studio.webp','Clean pictures for every shop you sell in.','A half day in the studio. Your products, one light, one mood, cut to every size you need.',['Half day','Shop sizes','Social sizes'],{gets:['Up to eight products','One background colour each','Sizes for marketplaces and social']}),
  svc('care','Monthly design help',null,'letters.webp','A designer on call, without hiring one.','Posts, labels, menus, banners. Send a list each month and get it back ready to use.',['Every month','One chat','Stop any time'],{from:false,gets:['One list a month','Files ready to use','No long contract']}),
  job('pouches','Coffee pouch set','pack.webp','From plain bags to a shelf of its own','A sample project. Two pouches and a gift box that share one hill and one sun, so the set reads as a family.',['Packaging','Illustration','Print'],'#5d7a45'),
  job('shopsite','A shop that sells while you sleep','site.webp','A small website with one clear button','A sample project. One quiet page, big pictures and a single button that opens a chat.',['Website','Shop pages','Words'],'#7a4f28'),
  job('stationery','Letters, cards and envelopes','print.webp','Paper people keep','A sample project. A letterhead, two cards and an envelope, printed in two colours to keep the cost down.',['Brand identity','Print'],'#1f6670'),
  job('poster','Poster and bottle series','brand.webp','One drawing, used everywhere','A sample project. The same drawing on a poster, a bottle and a card, so people remember it.',['Brand identity','Packaging','Social posts'],'#a34a1a'),
  {id:'intro',name:'Intro call',price:0,minutes:30,img:'photos/screen.webp',line:'A free chat about your shop and what it needs.',text:'Thirty minutes by phone or chat. If we are not the right fit, we tell you.',tags:['Free','By phone or chat'],kind:'call',action:'book',gets:['A straight answer on what to do first','A rough price','No duty to go on']},
  {id:'check',name:'Packaging check',price:1500,minutes:60,img:'photos/boxes.webp',line:'One hour on the pack you already have.',text:'Bring your pack. You leave with a short list of what to change first.',tags:['One hour','In the studio or by video'],kind:'call',action:'book',gets:['A list of changes, most useful first','Notes for your printer']},
  {id:'hour',name:'Studio hour',price:2000,minutes:60,img:'photos/camera.webp',line:'Ask a designer anything.',text:'Bring a menu, a page or a logo and work on it together.',tags:['One hour','Screen shared'],kind:'call',action:'book',gets:['Changes made on the spot','The working file']}],
 openDays:[1,2,3,4,5],hours:[10,18],actImage:'photos/studio.webp',
 ready(K){window.drawSite&&drawSite(K)}};
})();
