// Shared engine for the reference pages: colours, letters, layouts, section order, text and photo editing, cart and request forms.
// Order in <head>: site.js, ../../kit/palettes.js, ../../kit/kit.js (none deferred). Nothing here is ever sent over the network.
// Contract for a site: see kit/README.md
window.Kit=(()=>{
const S=window.SITE,doc=document,root=doc.documentElement,$=(q,e=doc)=>e.querySelector(q),$$=(q,e=doc)=>[...e.querySelectorAll(q)];
const q=new URLSearchParams(location.search),PAGE=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index',KEY='nalar-ref-'+S.id;
const fresh=q.has('original'); // ?original shows the page without saved changes (used for the pictures in the list)
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
const EMPTY={palette:'original',colors:null,font:'original',layouts:{},order:{},hidden:[],main:S.main,text:{},images:{}};
let state=fresh?{...EMPTY}:{...EMPTY,...store.get(KEY,{})};

/* ---------- colours ---------- */
const ok=c=>/^#[0-9a-f]{6}$/i.test(c||''),rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=a=>'#'+a.map(x=>Math.round(x).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const x=rgb(a),y=rgb(b);return hex(x.map((v,i)=>v+(y[i]-v)*t))};
const lum=h=>{const[r,g,b]=rgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const readable=(bg,...c)=>{c=c.filter(ok);c.push('#ffffff','#101010','#000000');return c.find(x=>contrast(x,bg)>=4.5)||c.sort((a,b)=>contrast(b,bg)-contrast(a,bg))[0]};
const fade=(ink,bg,t)=>{let c=mix(ink,bg,t);while(t>.02&&contrast(c,bg)<4.6)c=mix(ink,bg,t-=.04);return contrast(c,bg)<4.5?ink:c};
const palettes=()=>[...S.palettes,...(window.KIT_PALETTES||[]).filter(p=>!S.palettes.some(x=>x.id===p.id))];
const NAMES=['primary','accent','background','text','sale'];
function colours(){return state.palette==='custom'&&state.colors?{id:'custom',...state.colors}:palettes().find(p=>p.id===state.palette)||S.palettes[0]}
function vars(p){const bg=p.background,fg=readable(bg,p.text),on=(c,...x)=>readable(c,...x,fg,bg);
 const v={bg,fg,c1:p.primary,'on-c1':on(p.primary,p.onPrimary),c2:p.accent,'on-c2':on(p.accent,p.onAccent),inv:fg,'on-inv':on(fg,bg),
  soft:p.soft||mix(bg,fg,.05),soft2:p.soft2||mix(bg,fg,.11),muted:fade(fg,bg,.4),line:mix(bg,fg,.16),sale:readable(bg,p.sale,'#b3261e',fg),
  'c1-text':readable(bg,p.primary,fg),'c2-text':readable(bg,p.accent,fg)};
 return{...v,...(S.derive?S.derive({...p,background:bg,text:fg},{mix,contrast,readable,on,fade,original:p.id==='original'}):{})}}
function paint(){const v=vars(colours());for(const k in v)root.style.setProperty('--'+k,v[k]);
 const f=(S.fonts||[]).find(x=>x.id===state.font)||(S.fonts||[])[0];if(f){if(f.head)root.style.setProperty('--head',f.head);if(f.body)root.style.setProperty('--body',f.body);root.dataset.font=f.id;
  if(f.href&&!$(`link[href="${f.href}"]`)){const l=doc.createElement('link');l.rel='stylesheet';l.href=f.href;doc.head.append(l)}}
 root.dataset.palette=state.palette;doc.dispatchEvent(new Event('kit:paint'))}

/* ---------- what buyers can do ---------- */
const ACTS={
 buy:{label:'Shop now',short:'Shop',item:'Add to cart',href:'list.html'},
 preorder:{label:'Pre-order',short:'Pre-order',item:'Pre-order',title:'Pre-order',intro:'Choose what you want. The shop confirms the price and the date in chat.',fields:['item','options','qty','how','name','phone','note'],send:'Send pre-order'},
 book:{label:'Book a time',short:'Book',item:'Book',title:'Book a time',intro:'Pick a day and a time. It is set once the shop confirms it in chat.',fields:['item','day','time','name','phone','note'],send:'Send request'},
 reserve:{label:'Reserve a table',short:'Reserve',item:'Reserve',title:'Reserve a table',intro:'Tell us when and how many. Your table is set once we confirm it in chat.',fields:['people','day','time','name','phone','note'],send:'Send request'},
 quote:{label:'Ask for a price',short:'Ask price',item:'Ask for a price',title:'Ask for a price',intro:'Tell us what you need. We answer with a price in chat.',fields:['item','size','when','area','name','phone'],send:'Ask for a price'},
 visit:{label:'Plan a visit',short:'Visit',item:'See it in person',title:'Plan a visit',intro:'Pick a day to come and see it.',fields:['day','time','itemOpt','name','phone','note'],send:'Send request'},
 event:{label:'Plan an event',short:'Events',item:'Ask for an event',title:'Plan an event',intro:'Tell us about the day. We answer with ideas and a price in chat.',fields:['occasion','day','people','area','name','phone'],send:'Send request'},
 trade:{label:'Order for a business',short:'Business',item:'Order for a business',title:'Order for a business',intro:'For shops, offices and larger orders. We answer with a price in chat.',fields:['business','items','amount','name','phone','note'],send:'Send request'},
 sample:{label:'Order samples',short:'Samples',item:'Get a sample',title:'Order samples',intro:'Choose up to 4 samples. The shop confirms the cost in chat.',fields:['items','name','phone','address','note'],send:'Ask for samples'},
 notify:{label:"Tell me when it's back",short:'Notify me',item:"Tell me when it's back",title:"Tell me when it's back",intro:'Leave your number. The shop writes to you when it is ready.',fields:['item','options','name','phone'],send:'Tell me'}};
for(const k in S.acts||{})ACTS[k]={...ACTS[k],...S.acts[k]};
const url=(k,id)=>k==='buy'?'list.html':'act.html?do='+k+(id?'&item='+encodeURIComponent(id):'');
const items=S.items||[],item=id=>items.find(x=>x.id===id);
const money=n=>n==null?'Price on request':S.money?S.money(n):(S.currency||'฿')+Number(n).toLocaleString('en-US');
/** Price of an item with the chosen option: items may carry prices:{'Large':890} next to price */
const priceOf=(it,opt='')=>{for(const k in it.prices||{})if(String(opt).split(/\s*[\/,·]\s*/).includes(k))return it.prices[k];return it.price};
const says=it=>it.priceText||money(it.price);
const actOf=it=>it.soldOut?'notify':it.action||(it.price==null?'quote':'buy');
const img=(src,alt='',cls='')=>src?`<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`:'';
/** Button for one item, right for what it is: add to cart, pre-order, book, ask for a price... */
const button=(it,cls='btn')=>{if(typeof it==='string')it=item(it);const a=actOf(it);return a==='buy'?(it.options?`<a class="${cls}" href="item.html?id=${it.id}">Choose ${esc(it.options[0].name.toLowerCase())}</a>`:`<button class="${cls}" type="button" data-add="${it.id}">${esc(ACTS.buy.item)}</button>`):`<a class="${cls}" href="${url(a,it.id)}">${esc(ACTS[a].item)}</a>`};
function mains(){for(const e of $$('[data-main]')){const a=ACTS[state.main]||ACTS.buy;e.setAttribute('href',a.href||url(state.main));const t=$('[data-label]',e)||e;if(!e.dataset.keep)t.textContent=e.dataset.main==='short'?a.short:a.label}
 for(const e of $$('[data-act]')){const[k,id]=e.dataset.act.split(':');e.setAttribute('href',url(k,id))}
 for(const e of $$('[data-item-button]'))e.outerHTML=button(e.dataset.itemButton,e.className||'btn')}

/* ---------- cart ---------- */
const CK=KEY+'-cart',Cart={get:()=>store.get(CK,[]).filter(l=>item(l.id)&&l.n>0),set(l){store.set(CK,l);count();doc.dispatchEvent(new Event('kit:cart'))},
 add(id,opt='',n=1){const l=this.get(),x=l.find(y=>y.id===id&&y.opt===opt);x?x.n=Math.min(99,x.n+n):l.push({id,opt,n});this.set(l);toast('Added to cart',{label:'See cart',href:'cart.html'})},
 count(){return this.get().reduce((a,l)=>a+l.n,0)},total(){return this.get().reduce((a,l)=>a+(priceOf(item(l.id),l.opt)||0)*l.n,0)}};
function count(){for(const e of $$('[data-cart-count]')){const n=Cart.count();e.textContent=n;e.classList.toggle('empty',!n)}}
let tt;function toast(t,link){let e=$('.k-toast');if(!e){e=doc.createElement('div');e.className='k-toast';e.setAttribute('role','status');doc.body.append(e)}e.innerHTML=esc(t)+(link?` <a href="${link.href}">${esc(link.label)}</a>`:'');e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),4000)}

/* ---------- forms ---------- */
const DAYS=S.openDays||[1,2,3,4,5,6],iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const nextDays=()=>{const r=[],d=new Date();while(r.length<12){d.setDate(d.getDate()+1);if(DAYS.includes(d.getDay()))r.push(new Date(d))}return r};
const nice=s=>new Date(s+'T00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
const times=()=>{const[a,b]=S.hours||[10,18],r=[];for(let h=a;h<b;h++)r.push(String(h).padStart(2,'0')+':00');return r};
const need={item:'Choose one to go on.',items:'Choose at least one.',day:'Pick a day.',time:'Pick a time.',name:'Add your name.',phone:'Add a phone number we can reach.',address:'Add an address.',area:'Tell us a little about it.',business:'Add the business name.'};
const tiles=(name,list,multi)=>`<div class="k-tiles">${list.map(x=>`<label class="k-tile"><input type="${multi?'checkbox':'radio'}" name="${name}" value="${esc(x.v)}" ${x.on?'checked':''}>${x.img?img(x.img):''}<span>${esc(x.t)}${x.s?`<small>${esc(x.s)}</small>`:''}</span></label>`).join('')}</div>`;
const box=(k,label,html,group)=>group?`<fieldset class="k-f" data-f="${k}"><legend>${label}</legend>${html}<p class="k-err" role="alert"></p></fieldset>`:`<div class="k-f" data-f="${k}"><label for="k-${k}">${label}</label>${html}<p class="k-err" role="alert"></p></div>`;
const opt=' <i>(optional)</i>',input=(k,x='')=>`<input id="k-${k}" name="${k}" ${x}>`;
function field(f,kind,it){if(typeof f==='object')return f.type==='choice'?box(f.id,esc(f.label)+(f.need?'':opt),tiles(f.id,f.values.map(v=>typeof v==='object'?{v:v.name,t:v.name,img:v.img}:{v,t:v}),f.multi),1):box(f.id,esc(f.label)+(f.need?'':opt),f.type==='area'?`<textarea id="k-${f.id}" name="${f.id}" rows="4"></textarea>`:input(f.id,`placeholder="${esc(f.hint||'')}"`));
 const fit=items.filter(x=>kind==='trade'||kind==='sample'?true:actOf(x)===kind),L=(fit.length?fit:items).slice(0,12),card=x=>({v:x.id,t:x.name,s:kind==='sample'?'':[x.price!=null||x.priceText||kind==='quote'?says(x):'',x.minutes?`About ${x.minutes} minutes`:'',x.ready?`Ready: ${x.ready}`:''].filter(Boolean).join(', '),img:x.img,on:it&&it.id===x.id});
 const list=it&&!L.includes(it)?[it,...L]:L;
 switch(f){case'item':return list.length?box('item',esc(ACTS[kind].itemLabel||'What would you like?'),tiles('item',list.map(card)),1):'';
 case'itemOpt':return items.length?box('itemOpt','What would you like to see?'+opt,tiles('itemOpt',list.slice(0,8).map(card)),1):'';
 case'items':return box('items',esc(ACTS[kind].itemLabel||'Which ones?'),tiles('items',ACTS[kind].choices?ACTS[kind].choices.map(c=>({v:c.name,t:c.name,s:c.note,img:c.img})):list.map(card),1),1);
 case'options':return it&&it.options?it.options.map((o,i)=>box('opt'+i,esc(o.name),tiles('opt'+i,o.values.map((v,j)=>({v,t:v,on:!j}))),1)).join(''):'';
 case'day':return box('day',kind==='event'?'Which day?':'Which day?',`<div class="k-days">${nextDays().map(d=>`<label><input type="radio" name="day" value="${iso(d)}"><span>${d.toLocaleDateString('en-GB',{weekday:'short'})}<b>${d.getDate()}</b>${d.toLocaleDateString('en-GB',{month:'short'})}</span></label>`).join('')}</div>`,1);
 case'time':return box('time','What time?',`<div class="k-times">${times().map(t=>`<label><input type="radio" name="time" value="${t}"><span>${t}</span></label>`).join('')}</div>`,1);
 case'people':return box('people','How many people?',step('people',kind==='event'?20:2,kind==='event'?5:1));
 case'qty':return box('qty','How many?',step('qty',1,1));
 case'how':return box('how','How do you want to get it?',tiles('how',[{v:'Delivery',t:'Delivery',on:1},{v:'Pick up',t:'I pick it up'}]),1);
 case'name':return box('name','Full name',input('name','autocomplete="name"'));case'phone':return box('phone','Phone or chat number',input('phone','type="tel" autocomplete="tel"'));
 case'address':return box('address','Address',`<textarea id="k-address" name="address" rows="3" autocomplete="street-address"></textarea>`);
 case'business':return box('business','Business name',input('business','autocomplete="organization"'));case'amount':return box('amount','How many, about?'+opt,input('amount','placeholder="For example: 40 boxes a month"'));
 case'size':return box('size','Size or amount'+opt,input('size','placeholder="For example: 3 x 4 m, or 20 pieces"'));case'when':return box('when','When do you need it?'+opt,input('when','placeholder="For example: end of next month"'));
 case'occasion':return box('occasion','What is it for?',tiles('occasion',['Birthday','Wedding','Office','Something else'].map((v,j)=>({v,t:v,on:!j}))),1);
 case'area':return box('area','What do you need?',`<textarea id="k-area" name="area" rows="4"></textarea>`);case'note':return box('note','Anything we should know?'+opt,`<textarea id="k-note" name="note" rows="3"></textarea>`)}return''}
const step=(k,v,by)=>`<div class="k-step"><button type="button" data-step="-${by}" aria-label="Less">−</button><input id="k-${k}" name="${k}" inputmode="numeric" value="${v}"><button type="button" data-step="${by}" aria-label="More">+</button></div>`;
const LABEL={item:'Item',itemOpt:'Wants to see',items:'Items',day:'Day',time:'Time',people:'People',qty:'Quantity',how:'How',name:'Name',phone:'Phone',address:'Address',business:'Business',amount:'Amount',size:'Size or amount',when:'Needed by',occasion:'Occasion',area:'Details',note:'Note',pay:'Payment'};
function check(form,must){const d=new FormData(form),v={};let first;for(const f of $$('.k-f',form)){const k=f.dataset.f,x=d.getAll(k).map(s=>s.trim()).filter(Boolean);let e='';if(must(k)&&!x.length)e=need[k]||'Please fill this in.';if(k==='phone'&&x[0]&&x[0].replace(/\D/g,'').length<8)e='That number looks too short.';$('.k-err',f).textContent=e;f.classList.toggle('bad',!!e);if(e&&!first)first=f;if(x.length)v[k]=x}
 if(first){first.scrollIntoView({block:'center',behavior:'smooth'});$('input,textarea',first)?.focus({preventScroll:true});return null}return v}
const finish=r=>{try{sessionStorage.setItem(KEY+'-done',JSON.stringify(r))}catch{}location.href='done.html'};
function lines(v,kind,it){const o=[];for(const k in v){let label=LABEL[k],val=v[k].join(', ');if(/^item/.test(k))val=v[k].map(id=>item(id)?.name||id).join(', ');if(/^opt\d/.test(k)){const g=item(v.item?.[0])||it;label=g?.options?.[+k.slice(3)]?.name||'Option'}if(k==='day')val=nice(v[k][0]);if(!label)label=(ACTS[kind]?.fields||[]).find(f=>f.id===k)?.label||k;o.push([label,val])}return o}
function drawAct(e){const kind=ACTS[q.get('do')]&&q.get('do')!=='buy'?q.get('do'):state.main!=='buy'?state.main:'quote',a=ACTS[kind],it=item(q.get('item'));doc.title=a.title+' | '+S.name;root.dataset.act=kind;
 e.innerHTML=`<div class="k-act"><div class="k-head"><h1>${esc(a.title)}</h1><p>${esc(a.intro)}</p>${it&&it.img||S.actImage?`<figure>${img(it?.img||S.actImage,it?.name||'')}</figure>`:''}</div><form class="k-form" novalidate>${a.fields.map(f=>field(f,kind,it)).join('')}<button class="btn k-send" type="submit">${esc(a.send)}</button><p class="k-small">Nothing is paid now. This is a sample page, so nothing is sent.</p></form></div>`;
 const form=$('form',e);let sent;form.addEventListener('input',ev=>{const f=ev.target.closest('.k-f');if(f){f.classList.remove('bad');$('.k-err',f).textContent=''}});form.addEventListener('change',ev=>{
  if(ev.target.name==='item'&&a.fields.includes('options')){$$('[data-f^=opt]',form).filter(x=>/^opt\d/.test(x.dataset.f)).forEach(x=>x.remove());$('[data-f=item]',form).insertAdjacentHTML('afterend',field('options',kind,item(ev.target.value)))}});
 form.addEventListener('submit',ev=>{ev.preventDefault();if(sent)return;const free=['note','size','when','amount','itemOpt'],v=check(form,k=>{const c=a.fields.find(f=>f.id===k);return c?!!c.need:!free.includes(k)});if(!v)return;sent=true;finish({kind,title:a.title,lines:lines(v,kind,it)})})}
function drawCart(e){const l=Cart.get();if(!l.length){e.innerHTML=`<div class="k-act k-empty"><div class="k-head"><h1>Your cart is empty</h1><p>Add something and it shows up here.</p></div><p><a class="btn" href="list.html">See everything</a></p></div>`;return}
 const old=$('form',e)&&Object.fromEntries(new FormData($('form',e)));
 e.innerHTML=`<div class="k-act k-cart"><div class="k-head"><h1>Your order</h1></div><ul class="k-lines">${l.map((x,i)=>{const p=item(x.id),c=(Array.isArray(p.colors)?p.colors:[]).find(c=>c&&c.img&&String(x.opt||'').split(' / ').includes(c.name));return`<li>${img(c?c.img:p.img,p.name)}<div><a href="item.html?id=${p.id}">${esc(p.name)}</a>${x.opt?`<small>${esc(x.opt)}</small>`:''}${p.action==='preorder'?`<small>Pre-order${p.ready?', ready '+esc(p.ready):''}</small>`:''}<span class="k-step sm"><button type="button" data-line="${i}" data-n="-1" aria-label="One less ${esc(p.name)}">−</button><b>${x.n}</b><button type="button" data-line="${i}" data-n="1" aria-label="One more ${esc(p.name)}">+</button></span></div><b>${money((priceOf(p,x.opt)||0)*x.n)}</b></li>`}).join('')}<li class="k-sum"><span>Total</span><b>${money(Cart.total())}</b></li></ul>
 <form class="k-form" novalidate>${['how','name','phone','address','note'].map(f=>field(f)).join('')}${box('pay','How do you want to pay?',tiles('pay',(S.pay||['Bank transfer','QR payment','Cash on delivery']).map((v,j)=>({v,t:v,on:!j}))),1)}<button class="btn k-send" type="submit">Place order</button><p class="k-small">This is a sample page. No money moves and nothing is sent.</p></form></div>`;
 const form=$('form',e),pick=()=>{$('[data-f=address]',form).hidden=form.elements.how.value!=='Delivery'};if(old)for(const k in old){const f=form.elements[k];if(f)f.value=old[k]}pick();form.addEventListener('change',pick);form.addEventListener('input',ev=>{const f=ev.target.closest('.k-f');if(f){f.classList.remove('bad');$('.k-err',f).textContent=''}});
 form.addEventListener('submit',ev=>{ev.preventDefault();const v=check(form,k=>k!=='note'&&!(k==='address'&&form.elements.how.value!=='Delivery'));if(!v)return;if(v.how[0]!=='Delivery')delete v.address;const r=[['Order',Cart.get().map(x=>`${x.n} x ${item(x.id).name}${x.opt?` (${x.opt})`:''}`).join(', ')],['Total',money(Cart.total())],...lines(v)];Cart.set([]);finish({kind:'buy',title:'Order',lines:r})})}
function drawDone(e){let r;try{r=JSON.parse(sessionStorage.getItem(KEY+'-done'))}catch{}r=r||{kind:'book',title:'Book a time',lines:[['Name','Sample buyer']]};const buy=r.kind==='buy',T=ACTS[r.kind]?.done||{};
 e.innerHTML=`<div class="k-act k-done"><div class="k-head"><h1>${esc(buy?'Your order is in':T.title||'Your request is in')}</h1><p>${esc(buy?'The shop checks it and writes to you in chat.':T.text||'The shop reads it and answers in chat. Nothing is set until they confirm.')}</p></div><dl class="k-list">${r.lines.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl><p><a class="btn" href="index.html">Back to the start</a></p></div>`}

/* ---------- make it your own: layouts, order, text, photos ---------- */
const SKIP='[data-kit],[data-noedit],script,style,svg';let leaves=[],pics=[],editing=false;
function index(){const area=[...$$('[data-block]'),...$$('header,footer').filter(e=>!e.closest('[data-block]'))],seen=new Set;leaves=[];pics=[];
 for(const b of area){const id=b.dataset.block||b.tagName.toLowerCase();let i=0,j=0;for(const e of $$('*',b)){if(e.closest(SKIP)||e.closest('[data-block]')!==(b.dataset.block?b:null))continue;
  if(e.tagName==='IMG'){const k=`${PAGE}:${id}:img${j++}`;if(!e.dataset.dyn)pics.push({k,e,o:e.getAttribute('src')});continue}
  if(seen.has(e.closest('[data-text]')||e))continue;const whole=e.hasAttribute('data-text');if(!whole&&(e.children.length||!e.textContent.trim()||e.matches('input,option,textarea,[data-main],[data-label],[data-cart-count]')))continue;seen.add(e);leaves.push({k:`${PAGE}:${id}:t${i++}`,e,o:e.textContent.trim().replace(/\s+/g,' '),h:e.innerHTML})}}}
function words(){for(const l of leaves){const t=state.text[l.k];if(t!=null){if(l.e.textContent!==t)l.e.textContent=t;l.dirty=true;l.e.dispatchEvent(new CustomEvent('kit:text',{bubbles:true}))}else if(l.dirty){l.e.innerHTML=l.h;l.dirty=false;l.e.dispatchEvent(new CustomEvent('kit:text',{bubbles:true}))}}
 for(const p of pics){const w=state.images[p.k]||p.o;if(p.e.getAttribute('src')!==w)p.e.src=w}}
let first;function arrange(){const bs=$$('[data-block]');if(!first)first=new Map(bs.map(b=>[b.dataset.block,b.dataset.layout||'original']));
 for(const b of bs){const id=b.dataset.block,L=S.blocks?.[id]?.layouts||[],want=state.layouts[id];b.dataset.layout=L.some(x=>x.id===want)?want:first.get(id);b.hidden=state.hidden.includes(PAGE+':'+id)}
 const m=$('main');if(m){const mine=bs.filter(b=>b.parentElement===m),ids=[...first.keys()].filter(i=>mine.some(b=>b.dataset.block===i)),o=state.order[PAGE],want=o?[...o.filter(i=>ids.includes(i)),...ids.filter(i=>!o.includes(i))]:ids;
  if(want.join()!==$$(':scope>[data-block]',m).map(b=>b.dataset.block).join())for(const i of want)m.append(mine.find(b=>b.dataset.block===i))}
 doc.dispatchEvent(new Event('kit:layout'))}
function edit(on){editing=on;root.classList.toggle('k-edit',on);for(const l of leaves){on?l.e.setAttribute('contenteditable','plaintext-only'):l.e.removeAttribute('contenteditable')}}
function save(){if(!fresh)if(!store.set(KEY,state))toast('That photo is too big to keep in this browser.');tell()}
const tell=()=>{if(parent!==window)parent.postMessage({kit:'state',id:S.id,page:PAGE,state,blocks:$$('main>[data-block]').map(b=>({id:b.dataset.block,name:S.blocks?.[b.dataset.block]?.name||b.dataset.block,layout:b.dataset.layout,layouts:S.blocks?.[b.dataset.block]?.layouts||[],hidden:b.hidden})),fixed:$$('[data-block]').filter(b=>!b.closest('main')).map(b=>({id:b.dataset.block,name:S.blocks?.[b.dataset.block]?.name||b.dataset.block,layout:b.dataset.layout,layouts:S.blocks?.[b.dataset.block]?.layouts||[]}))},location.origin)};
function set(x){state={...state,...x};paint();mains();arrange();words();save()}
async function shrink(f){const b=await createImageBitmap(f),k=Math.min(1,1400/Math.max(b.width,b.height)),c=doc.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return c.toDataURL('image/webp',.8)}
addEventListener('message',e=>{if(e.origin!==location.origin||!e.data?.kit)return;const d=e.data;if(d.kit==='set')set(d.state);if(d.kit==='reset'){state={...EMPTY,layouts:{},order:{},hidden:[],text:{},images:{}};set({})}if(d.kit==='edit')edit(d.on);if(d.kit==='show'){const b=$(`[data-block="${CSS.escape(d.block)}"]`);b?.scrollIntoView({behavior:'smooth',block:'start'})}if(d.kit==='hello')tell()});
doc.addEventListener('click',e=>{const t=e.target;
 if(editing){const p=pics.find(p=>p.e===t)||(!t.closest('[contenteditable]')&&pics.find(p=>{const r=p.e.getBoundingClientRect();return r.width&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom}));e.preventDefault();e.stopPropagation();
  if(p&&!t.closest('[contenteditable]')){const i=doc.createElement('input');i.type='file';i.accept='image/*';i.onchange=async()=>{if(i.files[0]){state.images={...state.images,[p.k]:await shrink(i.files[0])};words();save()}};i.click()}return}
 const s=t.closest('[data-step]');if(s){const i=$('input',s.parentElement);i.value=Math.max(1,Math.min(999,(+i.value||0)+ +s.dataset.step));return}
 const n=t.closest('[data-line]');if(n){const l=Cart.get();l[+n.dataset.line].n+=+n.dataset.n;Cart.set(l.filter(x=>x.n>0));drawCart($('[data-kit=cart]'));return}
 const a=t.closest('[data-add]');if(a){e.preventDefault();Cart.add(a.dataset.add,a.dataset.opt||'',+(a.dataset.n||1));return}
 if(t.closest('a[href="#"]'))e.preventDefault()},true);
doc.addEventListener('focusout',e=>{const l=editing&&leaves.find(l=>l.e===e.target);if(!l)return;const v=l.e.textContent.trim().replace(/\s+/g,' ');const T={...state.text};if(v===l.o||!v)delete T[l.k];else T[l.k]=v;l.dirty=true;state.text=T;words();save()});
doc.addEventListener('keydown',e=>{if(editing&&e.key==='Enter'&&e.target.isContentEditable){e.preventDefault();e.target.blur()}});
if(!$('link[rel=icon]')){const l=doc.createElement('link');l.rel='icon';l.href='data:,';doc.head.append(l)}
paint();
function start(){const d={act:drawAct,cart:drawCart,done:drawDone};for(const e of $$('[data-kit]'))d[e.dataset.kit]?.(e);S.ready?.(api);mains();count();index();arrange();words();tell()}
/** Call after drawing your own content late, so its text and photos can be edited too. */
const refresh=()=>{mains();count();index();arrange();words();tell()};
const api={S,q,page:PAGE,items,item,money,priceOf,says,esc,img,button,url,actOf,ACTS,Cart,toast,set,refresh,vars,palettes,contrast,mix,still:matchMedia('(prefers-reduced-motion:reduce)').matches,get state(){return state}};
doc.readyState==='loading'?doc.addEventListener('DOMContentLoaded',start):setTimeout(start);
return api})();
