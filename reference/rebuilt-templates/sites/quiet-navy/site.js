(()=>{
const SHOE=['39','40','41','42','43','44','45'],WEAR=['S','M','L','XL'];
const it=(id,name,price,type,out=[],x={})=>({id,name,price,type,out,img:`photos/${id}.webp`,text:x.text||'',shots:[id,...(x.shots||[])],options:x.one?undefined:[{name:'Size',values:(type==='shoes'?SHOE:WEAR)}],...x.plus});
window.SITE={id:'quiet-navy',name:'Nalar',currency:'฿',main:'buy',actions:['buy','visit','notify','preorder'],
 acts:{visit:{title:'Try it on in the shop',item:'Try it on in the shop',intro:'Pick a day and a time. We put your size aside so it is there when you walk in.',
   fields:['day','time','itemOpt',{id:'size',label:'Your usual size',hint:'For example: M, or 42'},'name','phone','note'],send:'Set my size aside'},
  notify:{intro:'Leave your size and your number. The shop writes to you when it is back.'},
  preorder:{title:'Pre-order the next drop',intro:'Choose your size now. The shop confirms the price and the date in chat.'}},
 palettes:[
  {id:'original',name:'Navy',primary:'#112b46',accent:'#ddcec7',background:'#ffffff',text:'#111111',sale:'#a3271b'},
  {id:'tobacco',name:'Tobacco',primary:'#4a2a1a',accent:'#dcc3a1',background:'#fbf8f3',text:'#1f1510',sale:'#a3271b'},
  {id:'loden',name:'Loden',primary:'#24382c',accent:'#c9cdb8',background:'#f7f7f2',text:'#141a15',sale:'#a3271b'},
  {id:'grey-flannel',name:'Grey Flannel',primary:'#1b1b1d',accent:'#d9d9d6',background:'#ffffff',text:'#111111',sale:'#a3271b'},
  {id:'after-dark',name:'After Dark',primary:'#d8c3a5',accent:'#8c9aa8',background:'#11161c',text:'#f1ede6',sale:'#ff9a86'}],
 // tile: what a buyer sees behind a product. Photos lie on it with "multiply" and are 9% grey, so the variable is a little lighter
 derive:(p,h)=>{const dark=h.contrast(p.background,'#000000')<6,see=h.original?'#ddd0c8':h.mix(dark?'#ffffff':h.mix(p.background,'#ffffff',.5),p.accent,dark?.45:.6);
  const lift='#'+[1,3,5].map(i=>Math.min(255,Math.round(parseInt(see.slice(i,i+2),16)/.91)).toString(16).padStart(2,'0')).join('');
  const deep=dark?h.mix(p.background,p.accent,.22):p.primary,on=h.original?'#ffffff':h.readable(deep,'#ffffff',p.background,p.text);
  return{tile:lift,'tile-flat':see,'on-tile':h.readable(see,p.text,p.background),deep,'on-deep':on,'deep-muted':h.fade(on,deep,.4),'deep-line':h.mix(deep,on,.2),'deep-field':h.original?'#3f4f60':h.mix(deep,on,.2),'on-field':h.readable(h.original?'#3f4f60':h.mix(deep,on,.2),on)}},
 fonts:[
  {id:'original',name:'Plain and neutral',head:"'Arimo','Helvetica Neue',Arial,sans-serif",body:"'Arimo','Helvetica Neue',Arial,sans-serif",href:'https://fonts.googleapis.com/css2?family=Arimo:wght@400..700&family=Inter+Tight:wght@300&display=swap'},
  {id:'tailor',name:'Tailor',head:"'Cormorant Garamond',Georgia,serif",body:"'Mulish',sans-serif",href:'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Mulish:wght@400;600;700&display=swap'},
  {id:'workshop',name:'Workshop',head:"'Archivo Narrow',Arial,sans-serif",body:"'IBM Plex Sans',sans-serif",href:'https://fonts.googleapis.com/css2?family=Archivo+Narrow:wght@400;600;700&family=IBM+Plex+Sans:wght@400;600;700&display=swap'}],
 blocks:{
  header:{name:'Top bar',layouts:[{id:'original',name:'Name in the middle'},{id:'left',name:'Name on the left'}]},
  hero:{name:'Opening photo',layouts:[{id:'original',name:'Full screen'},{id:'split',name:'Words beside the photo'},{id:'frame',name:'Photo in a white frame'}]},
  footwear:{name:'Products',layouts:[{id:'original',name:'Four in a row'},{id:'lead',name:'One big, rest small'},{id:'rail',name:'Slide sideways'}]},
  about:{name:'About us',layouts:[{id:'original',name:'In the middle'},{id:'columns',name:'Title left, words right'},{id:'photo',name:'With a photo'}]},
  picks:{name:'Top picks',layouts:[{id:'original',name:'Three cards'},{id:'over',name:'Words on the photo'},{id:'rows',name:'Rows, left and right'}]},
  follow:{name:'Follow us',layouts:[{id:'original',name:'Six small photos'},{id:'wall',name:'Photo wall'}]},
  store:{name:'The shop',layouts:[{id:'original',name:'Words left, photo right'},{id:'flip',name:'Photo left, words right'},{id:'over',name:'Card on a wide photo'}]},
  footer:{name:'Bottom',layouts:[{id:'original',name:'Rows'},{id:'compact',name:'Short'}]},
  all:{name:'All products',layouts:[{id:'original',name:'Four in a row'},{id:'three',name:'Three in a row'}]},
  more:{name:'More to look at',layouts:[{id:'original',name:'Small photos'},{id:'wide',name:'Full width'}]},
  product:{name:'Product',layouts:[{id:'original',name:'Small photos on the side'},{id:'stack',name:'Photos under each other'}]},
  also:{name:'You may also like',layouts:[{id:'original',name:'Four in a row'},{id:'rail',name:'Slide sideways'}]},
  intro:{name:'Welcome',layouts:[{id:'original',name:'In the middle'}]},
  people:{name:'Who we are',layouts:[{id:'original',name:'Photo left'},{id:'flip',name:'Photo right'}]},
  place:{name:'The shop',layouts:[{id:'original',name:'Photo right'},{id:'flip',name:'Photo left'}]},
  values:{name:'What we believe',layouts:[{id:'original',name:'Photo left'},{id:'flip',name:'Photo right'}]}},
 types:[{id:'shoes',name:'Footwear',img:'photos/pick-shoes.webp',text:'Shoes in smooth leather and soft suede, on plain soles, in sizes 39 to 45. Come in and try a pair if you are between two sizes. Every size we have is on this page, and the ones we are waiting for are crossed out.'},
  {id:'shirts',name:'Shirts',img:'photos/pick-shirt.webp',text:'Shirts with an open collar, cut a little loose. Wear them on their own or over a T-shirt. Each one comes in sizes S to XL.'},
  {id:'knits',name:'Tees and knits',img:'photos/pick-knit.webp',text:'Plain tees, one good stripe and two soft knits. The pieces you reach for first. Each one comes in sizes S to XL.'},
  {id:'extras',name:'Accessories',img:'photos/pick-cap.webp',text:'The small things that finish an outfit. One size fits most.'}],
 items:[
  it('moc-brown','Moc Toe Shoe - Brown',4900,'shoes',['40','45'],{shots:['moc-brown@1.7,.62,.52','moc-brown@2.4,.3,.5'],text:'A low lace-up with a round toe and a raised seam. Grained leather on a flat, grippy sole.'}),
  it('chukka-black','Leather Chukka Boot - Black',6200,'shoes',['39'],{shots:['chukka-black@1.7,.66,.5','chukka-black@2.3,.32,.46'],text:'An ankle boot with three pairs of eyelets and a loop at the heel. Smooth leather, stitched all the way round the sole.'}),
  it('derby-green','Lace-up Derby - Dark Green',5800,'shoes',['42','43'],{shots:['derby-green@1.7,.66,.52','derby-green@2.3,.35,.5'],text:'A plain-toe lace-up for every day. Smooth leather in a green so dark it can pass for black.'}),
  it('chukka-brown','Leather Chukka Boot - Dark Brown',6200,'shoes',[],{shots:['chukka-brown@1.7,.66,.5','chukka-brown@2.3,.32,.46'],text:'An ankle boot with three pairs of eyelets and a loop at the heel. Smooth dark brown leather.'}),
  it('derby-black','Lace-up Derby - Black',5800,'shoes',['44'],{shots:['derby-black@1.8,.72,.52','derby-black@2.2,.28,.52'],text:'A plain-toe lace-up for every day. Smooth black leather on a low heel.'}),
  it('loafer-burgundy','Penny Loafer - Burgundy',5400,'shoes',['39','40','44'],{shots:['loafer-burgundy@1.8,.7,.52','loafer-burgundy@2.2,.28,.52'],text:'A slip-on with a strap across the front. Burgundy leather that suits jeans as well as trousers.'}),
  it('chukka-olive','Suede Chukka Boot - Olive',6400,'shoes',[],{shots:['chukka-olive@1.8,.7,.52','chukka-olive@2.2,.28,.5'],text:'Our chukka in soft olive suede. Part of the next drop: choose your size now and the shop confirms the date.',plus:{action:'preorder'}}),
  it('boat-green','Suede Deck Shoe - Rust and Green',4600,'shoes',['45'],{shots:['boat-green@1.8,.72,.52','boat-green@2.2,.28,.5'],text:'A two-colour deck shoe in suede with a pale lace and a flat sole.'}),
  it('shirt-blue','Open Collar Shirt - Washed Blue',2400,'shirts',['S'],{shots:['shirt-blue@1.8,.5,.3'],text:'A short-sleeve shirt with an open collar in washed blue. Loose, light and easy to iron.'}),
  it('shirt-brown','Open Collar Shirt - Dark Brown',2400,'shirts',[],{shots:['shirt-brown@1.8,.5,.3'],text:'The same open collar shirt in dark brown.'}),
  it('shirt-stripe','Open Collar Shirt - Navy Stripe',2600,'shirts',WEAR,{shots:['shirt-stripe@1.8,.5,.3'],text:'A narrow navy stripe on off-white. All sizes are sold out right now.',plus:{soldOut:true}}),
  it('tee-navy','Heavy Tee - Navy',1200,'knits',['XL'],{shots:['tee-navy@1.8,.45,.32'],text:'A thick cotton tee with a close neckline.'}),
  it('tee-stripe','Striped Tee - Rust',1300,'knits',[],{shots:['tee-stripe@1.8,.45,.32'],text:'A rust stripe on off-white, with a plain neckline.'}),
  it('tee-olive','Heavy Tee - Olive',1200,'knits',['S','M'],{shots:['tee-olive@1.8,.45,.32'],text:'A thick cotton tee with a close neckline, in olive.'}),
  it('tee-brown','Heavy Tee - Brown',1200,'knits',[],{shots:['tee-brown@1.8,.45,.32'],text:'A thick cotton tee with a close neckline, in brown.'}),
  it('knit-set','Two Knits - Cream and Blue',4200,'knits',['L'],{shots:['knit-set@1.8,.35,.6'],text:'Two soft jumpers sold together: one ribbed in cream, one plain in grey blue.'}),
  it('cap-brown','Six Panel Cap - Tobacco',900,'extras',[],{one:1,shots:['cap-brown@1.7,.6,.5'],text:'A plain cap with a curved brim. You can adjust it at the back.'}),
  it('tote','Canvas Tote',650,'extras',[],{one:1,shots:['tote@1.8,.5,.55'],text:'A flat canvas bag with room for a pair of shoes.'})],
 openDays:[1,2,3,4,5,6,0],hours:[10,18],actImage:'photos/shop.webp',pay:['Bank transfer','QR payment','Pay in the shop']};
})();
