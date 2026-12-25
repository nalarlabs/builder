// Motion, product pages, cart and checkout. The kit keeps the cart (id, option, amount); this file draws it and knows the price of each option.
(()=>{
const S=window.SITE,$=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],esc=Kit.esc,still=Kit.still;
const money=n=>'Rp '+n.toString().replace(/\B(?=(\d{3})+$)/g,'.');
const prod=id=>S.items.find(p=>p.id===id),choice=(p,name)=>(p.choices||[]).find(x=>x.name===name),link=p=>'item.html?id='+p.id,shelf=S.shelf.map(prod);
// cubes and caps are white in the photos; this layer paints them in the main colour
const tint=src=>{const m=/photos\/([\w-]+)\.webp$/.exec(src);return m?`<i class="tint m-${m[1]}"></i>`:''};
const shot=(src,alt='')=>`<img src="${src}" alt="${esc(alt)}" loading="lazy" data-dyn>${tint(src)}`,pic=p=>`<div class="ph">${shot(p.img,p.name)}</div>`;
const badge=p=>p.badge?`<b class="pill plain">${esc(p.badge)}</b>`:'';

/* ---------- cart ---------- */
const C=Kit.Cart,Cart={get:()=>C.get(),count:()=>C.count(),price(l){const p=prod(l.id);return(choice(p,l.opt)?.price??p.price)*l.n},total(){return this.get().reduce((a,l)=>a+this.price(l),0)},
 change(i,d){const l=C.get();l[i].n=Math.min(99,l[i].n+d);C.set(l.filter(x=>x.n>0))},minAge(){return Math.max(0,...C.get().map(l=>prod(l.id).minAge||0))}};
const btns=$$('header button[aria-controls]');
function set(b,o){const p=document.getElementById(b.getAttribute('aria-controls'));p.classList.toggle('open',o);p.inert=!o;b.setAttribute('aria-expanded',o)}
const open=id=>btns.forEach(b=>set(b,b.getAttribute('aria-controls')===id)),close=()=>btns.forEach(b=>set(b,false));
btns.forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-expanded')!=='true';btns.forEach(x=>set(x,x===b&&o))});
addEventListener('keydown',e=>{if(e.key==='Escape'){const b=btns.find(x=>x.getAttribute('aria-expanded')==='true');close();b&&b.focus()}});
function lines(edit){return Cart.get().map((l,i)=>{const p=prod(l.id);return`<li>${pic(p)}<div><a href="${link(p)}">${esc(p.name)}</a><small>${esc(l.opt||p.unit||p.badge||'')}</small>${edit?`<span class="qty"><button type="button" data-i="${i}" data-d="-1" aria-label="One less ${esc(p.name)}">−</button><b>${l.n}</b><button type="button" data-i="${i}" data-d="1" aria-label="One more ${esc(p.name)}">+</button></span>`:`<small>Quantity ${l.n}</small>`}</div><span>${money(Cart.price(l))}</span></li>`}).join('')}
function draw(){const n=Cart.count(),t=Cart.total(),left=S.freeDeliveryFrom-t;
 $('#cart .in').innerHTML=n?`<ul class="lines">${lines(true)}</ul><p class="hint">${left>0?`Add ${money(left)} more for free delivery.`:'Delivery is free for this order.'}</p><p class="sum"><span>Items</span><span>${money(t)}</span></p><a class="wide" href="cart.html">Go to checkout</a>`:`<p>Your cart is empty.</p><a class="btn" href="list.html">Go to shop</a>`}
document.addEventListener('kit:cart',draw);
document.addEventListener('click',e=>{const q=e.target.closest('[data-d][data-i]');if(q){const{i,d}=q.dataset,box=q.closest('#cart')?'#cart':'.order';Cart.change(+i,+d);$(`${box} [data-i="${i}"][data-d="${d}"]`)?.focus();return}
 if(e.target.closest('[data-add]'))open('cart');else if(e.target.closest('#menu a[href]'))close()});

/* ---------- the turning cube, the running words ---------- */
const cube=$('.cube'),pin=$('.pin');
function spin(){const foot=$('footer'),stack=$('.stack'),hero=$('.hero .ticker');
 if(pin&&hero&&stack){const top=$('header').offsetHeight;pin.classList.toggle('on',hero.getBoundingClientRect().top<top&&stack.getBoundingClientRect().bottom>top+26)}
 if(cube&&foot){const up=Math.min(0,foot.getBoundingClientRect().top-innerHeight/2-60);cube.classList.toggle('on',scrollY>innerHeight*.8);cube.style.transform=`translateY(${up}px) rotateX(-24deg) rotateY(${still?35:35+scrollY*.12}deg)`}}
addEventListener('scroll',spin,{passive:true});document.addEventListener('kit:layout',spin);
// the owner types in the first four words, the copies follow; the line at the top of a phone follows the banner
const words=t=>$$(':scope>span',t).map(s=>s.textContent);
function copy(t){const w=words(t),fill=(e,n)=>{e.innerHTML=Array(n).fill(w.map(x=>`<span>${esc(x)}</span>`).join('')).join('')};const f=$$(':scope>i',t);fill(f[0],1);fill(f[1],2);
 if(t.closest('.hero')&&pin){const p=$('.track',pin);$$(':scope>span',p).forEach((s,i)=>s.textContent=w[i]);copy(p)}}
document.addEventListener('kit:text',e=>{const t=e.target.closest?.('.track');if(t)copy(t)});
// a photo from the owner has no cubes to paint
new MutationObserver(l=>{for(const{target:i}of l){const t=i.nextElementSibling;if(t?.matches('.tint'))t.hidden=/^(data|blob):/.test(i.getAttribute('src'))}}).observe(document.body,{subtree:true,attributeFilter:['src']});

/* ---------- shop: one product at a time ---------- */
const shop=$('.shop');
if(shop){let i=Math.max(0,Kit.q.get('show')==='goods'?shelf.findIndex(p=>p.group==='Goods'):0);const[a,z]=$$('.side',shop),stage=$('.stage',shop),strip=$('.strip',shop);
 const list=g=>`<h2>${g}</h2><ul>${shelf.map((p,k)=>p.group===g?`<li><button data-go="${k}" ${k===i?'aria-current="true"':''}>${esc(p.name)}</button></li>`:'').join('')}</ul>`;
 const act=p=>p.choices&&!p.soldOut?`<a class="btn" href="${link(p)}">Choose ${p.kind==='wear'?'size':'pack'}</a>`:Kit.button(p);
 function show(){const p=shelf[i];
  a.innerHTML=list('Rum')+'<button class="arrow" data-turn="-1" aria-label="Previous product">←</button>';z.innerHTML=list('Goods')+'<button class="arrow" data-turn="1" aria-label="Next product">→</button>';
  stage.innerHTML=`<div class="info"><a class="btn" href="${link(p)}">View product</a><p><b>${esc(p.name)}</b><span>${money(p.price)}</span></p>${act(p)}</div><a class="shot" href="${link(p)}">${pic(p)}</a>${badge(p)}`;
  strip.innerHTML=shelf.map((p,k)=>k===i?'':`<button data-go="${k}" aria-label="Show ${esc(p.name)}">${pic(p)}${badge(p)}</button>`).join('')}
 const turn=d=>{i=(i+d+shelf.length)%shelf.length;show()};
 shop.addEventListener('click',e=>{const g=e.target.closest('[data-go]'),s=e.target.closest('[data-turn]');if(g){i=+g.dataset.go;show()}if(s){turn(+s.dataset.turn);$(`[data-turn="${s.dataset.turn}"]`).focus()}});
 addEventListener('keydown',e=>{if($('.panel.open')||shop.dataset.layout==='all'||e.target.matches('input,textarea,[contenteditable]'))return;const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d)turn(d)});
 $('.all',shop).innerHTML=shelf.map(p=>`<article><a href="${link(p)}">${pic(p)}</a>${badge(p)}<div><p><b>${esc(p.name)}</b><span>${money(p.price)}</span></p>${act(p)}</div></article>`).join('');show()}

/* ---------- product pages: a drink asks for a pack, clothes ask for a size, homeware asks nothing ---------- */
function buy(box){const p=prod(box.dataset.buy);let c=p.kind==='wear'?null:p.choices?.[0].name;const sells=Kit.actOf(p)==='buy';
 const draw=(msg='')=>{const pick=p.choices&&sells;box.innerHTML=`<p class="price"><b>${money(choice(p,c)?.price??p.price)}</b> ${p.kind==='drink'&&c===p.choices[0].name?esc(p.unit):''}</p>
 ${pick?`<fieldset><legend>${esc(p.choiceLabel)}</legend>${p.choices.map(o=>`<label><input type="radio" name="c-${p.id}" value="${esc(o.name)}" ${o.name===c?'checked':''} ${o.soldOut?'disabled':''}><span>${esc(o.name)}${o.soldOut?'<i> sold out</i>':''}</span></label>`).join('')}</fieldset>`:''}
 <p class="err" role="alert">${msg}</p>${sells?`<button class="btn go" type="button" ${pick&&!c?'':`data-add="${p.id}" data-opt="${esc(c||'')}"`}>Add to cart</button>`:Kit.button(p,'btn go')}`};
 draw();
 box.addEventListener('change',e=>{c=e.target.value;draw();$('input:checked',box).focus()});
 const ask=()=>{draw('Choose your size first.');box.scrollIntoView({block:'center'});$('input:not(:disabled)',box).focus()};
 box.addEventListener('click',e=>{const g=e.target.closest('button.go');if(g&&!g.dataset.add)ask()});
 return()=>{const g=$('.go',box);g.dataset.add||g.href?g.click():ask()}}
const item=$('.item');
if(item){const p=prod(Kit.q.get('id'))||prod('rum'),drink=p.kind==='drink';document.title=p.name+' | Nalar';
 if(drink)item.remove();else{$('.drink').remove();
 const row=w=>`<p class="row ">${w.map(x=>`<span>${x}</span>`).join(' ')}</p>`;
 item.innerHTML=`<div class="c1"><p class="story">${esc(p.story)}</p><h1>${esc(p.name)}</h1></div>
 <div class="c2"><div class="ph first">${shot(p.img,p.name)}${badge(p)}</div>
 <div class="text">${p.sizes?`<h3>Size guide</h3><table><tr>${p.sizes[0].map(x=>`<th>${x}</th>`).join('')}</tr>${p.sizes.slice(1).map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`:''}${p.blocks.map(([t,x])=>`<h3>${t}</h3><p>${esc(x)}</p>`).join('')}
 <div class="faq">${p.faq.map(([a,b])=>`<details><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join('')}</div></div>
 ${p.more.map(m=>`<div class="ph">${shot(m)}${p.moreLabel?`<b class="pill plain">${esc(p.moreLabel)}</b>`:''}</div>`).join('')}${row(p.line)}<div class="quote"><h3>Customer name</h3><p class="say2">A few honest words from a real customer go here.</p><p>Who they are</p></div></div>
 <div class="c3"><ul class="facts2">${p.facts.map(f=>`<li>${esc(f)}</li>`).join('')}</ul><div class="buy" data-buy="${p.id}"></div></div>`;
 // the photo below always offers something else
 if(p.id==='tee'){const g=$('.goods .ph:last-child'),o=prod('mug');g.dataset.noedit='';g.innerHTML=`<a href="${link(o)}">${shot(o.img,o.name)}</a><button class="pill" type="button" data-add="mug">Add to cart</button>`}}
 const box=$('[data-buy]'),go=buy(box);$$('[data-add-buy]').forEach(x=>x.onclick=go);
 // phone: a small bar keeps the price and button in reach
 const bar=document.createElement('div');bar.className='buybar';bar.innerHTML=`<span><b>${esc(p.name)}</b> ${money(p.price)}</span>${Kit.actOf(p)==='buy'?'<button class="btn" type="button">Add to cart</button>':Kit.button(p)}`;document.body.append(bar);if(bar.lastChild.tagName==='BUTTON')bar.lastChild.onclick=go;
 const end=$('footer');addEventListener('scroll',()=>bar.classList.toggle('on',box.getBoundingClientRect().bottom<60&&end.getBoundingClientRect().top>innerHeight),{passive:true})}

/* ---------- checkout. A demo: nothing is sent, no payment is taken ---------- */
const DONE='nalar-ref-loud-frame-done',form=$('.check');
if(form){let dl='std',pay='qris';const free=()=>Cart.total()>=S.freeDeliveryFrom,fee=()=>free()?0:S.delivery.find(x=>x.id===dl).price;
 const f=(id,l,type,ac,extra='')=>`<div class="f"><label for="${id}">${l}</label><input id="${id}" name="${id}" type="${type}" autocomplete="${ac}" ${extra} aria-describedby="${id}-e"><p class="err" id="${id}-e"></p></div>`;
 const opt=(n,o,on,r)=>`<label class="opt"><input type="radio" name="${n}" value="${o.id}" ${on?'checked':''}><span><b>${esc(o.name)}</b>${o.note?`<small>${esc(o.note)}</small>`:''}</span><em>${r||''}</em></label>`,cost=o=>free()||!o.price?'Free':money(o.price);
 $('.steps').innerHTML=`<fieldset><legend>Who is it for</legend>${f('name','Name','text','name')}${f('phone','WhatsApp number','tel','tel','inputmode="tel"')}</fieldset>
  <fieldset><legend>Delivery</legend>${S.delivery.map(o=>opt('dl',o,o.id===dl,cost(o))).join('')}<div class="addr">${f('post','Postcode (if you know it)','text','postal-code','inputmode="numeric" maxlength="5"')}${f('address','Street, number and area','text','street-address')}</div></fieldset>
  <fieldset><legend>Payment</legend>${S.checkoutPay.map(o=>opt('pay',o,o.id===pay)).join('')}</fieldset>
  <div class="agebox"></div><p class="err" id="all-e" role="alert"></p><button class="wide k-send" type="submit">Place order</button><p class="small">This is a demo. Nothing is sent and nothing is charged.</p>`;
 const ages=()=>{const age=Cart.minAge();$('.agebox').innerHTML=age?`<fieldset><legend>Your age</legend><label class="opt"><input type="checkbox" id="age" aria-describedby="age-e"><span><b>I am ${age} or older</b><small>Your order has alcohol in it. The courier will ask for ID.</small></span></label><p class="err" id="age-e"></p></fieldset>`:''};
 function sum(){if(!Cart.count()){form.innerHTML='<div class="left"><h1>Checkout</h1><p>Your cart is empty.</p><a class="btn" href="list.html">Go to shop</a></div>';return}
  $('.order').innerHTML=`<ul class="lines k-lines">${lines(true)}</ul><p class="sum"><span>Items</span><span>${money(Cart.total())}</span></p><p class="sum"><span>Delivery</span><span>${fee()?money(fee()):'Free'}</span></p><p class="sum total"><span>Total</span><span>${money(Cart.total()+fee())}</span></p>`}
 ages();sum();
 let had=Cart.minAge();document.addEventListener('kit:cart',()=>{if(!$('.steps'))return;sum();if($('.agebox')&&Cart.minAge()!==had){had=Cart.minAge();ages()}
  $$('[name=dl]').forEach(x=>{x.closest('.opt').querySelector('em').textContent=cost(S.delivery.find(d=>d.id===x.value))})});
 form.addEventListener('change',e=>{if(e.target.name==='dl'){dl=e.target.value;$('.addr').hidden=dl==='pickup';sum()}if(e.target.name==='pay')pay=e.target.value});
 const checks={name:v=>v.trim().length<2&&'Type the name for the parcel.',phone:v=>v.replace(/\D/g,'').length<9&&'Type your full WhatsApp number, for example 0812 3456 7890.',post:v=>v.trim()&&!/^\d{5}$/.test(v.trim())&&'A postcode has 5 digits.',address:v=>v.trim().length<8&&'Type your street and house number.'};
 const test=id=>{const el=$('#'+id),m=checks[id](el.value)||'';$(`#${id}-e`).textContent=m;el.setAttribute('aria-invalid',!!m);return!m};
 form.addEventListener('focusout',e=>{if(checks[e.target.id]&&e.target.value)test(e.target.id)});
 let sent;form.addEventListener('submit',e=>{e.preventDefault();if(sent||!$('.steps'))return;const bad=(dl==='pickup'?['name','phone']:Object.keys(checks)).filter(i=>!test(i)),age=$('#age');
  if(age){const m=age.checked?'':'Tick this box to buy alcohol. If you are younger, remove the rum from your order.';$('#age-e').textContent=m;if(m)bad.push('age')}
  if(bad.length){$('#'+bad[0]).focus();return}
  sent=true;const order={no:'N-'+String(Date.now()).slice(-5),items:lines(false),total:Cart.total()+fee(),pay,dl,name:$('#name').value.trim()};
  try{sessionStorage.setItem(DONE,JSON.stringify({kind:'buy',title:'Order',lines:[['Order',order.no]],order}))}catch{}C.set([]);location.href='done.html'})}

/* ---------- request pages and thank-you: the kit draws them, this dresses them ---------- */
const track=l=>`<ol class="track2">${l.map((x,i)=>`<li class="${i<2?'on':''}${i===1?' now':''}">${x}</li>`).join('')}</ol>`,left=(o,t)=>`<div class="left">${o}</div><aside>${t}</aside>`;
function dressAct(e){const kind=document.documentElement.dataset.act,h=$('h1',e),w=h.textContent.split(' '),it=prod(Kit.q.get('item'));
 h.className='row big two';h.innerHTML=`<span>${esc(w[0])}</span> <span>${esc(w.slice(1).join(' '))}</span>`;
 const src=it?.img||{visit:'photos/pour.webp',reserve:'photos/table-set.jpg',preorder:'photos/cap.webp',event:'photos/table.webp',trade:'photos/stack.webp',notify:'photos/shirt-stripe.jpg'}[kind]||S.actImage;
 const fig=$('figure',e);fig.className='ph';fig.innerHTML=shot(src,it?.name||'');
 const tidy=()=>{for(const t of $$('.k-tile',e)){const i=$('img',t),p=prod($('input',t).value);
   if(kind==='notify'&&p&&p!==it&&$('input',t).name==='item'&&!p.soldOut){t.remove();continue}
   if(i&&!i.parentElement.matches('.ph')){const d=document.createElement('span');d.className='ph';i.replaceWith(d);d.innerHTML=shot(i.getAttribute('src'))}
   const s=$('small',t);if(s)s.textContent=s.textContent.replace(/(\d),(?=\d{3})/g,'$1.')}};
 tidy()}
function dressDone(e){let r;try{r=JSON.parse(sessionStorage.getItem(DONE))}catch{}const s=document.createElement('section');s.className='done';
 if(!r)s.innerHTML='<h1>No order yet</h1><p>When you place an order, you can follow it here.</p><a class="btn" href="list.html">Go to shop</a>',s.classList.add('none');
 else if(r.order){const o=r.order,how={qris:`<h2>Scan to pay</h2><div class="qr">Your QRIS code<br>goes here</div><p>Pay exactly <b>${money(o.total)}</b>. The code works for 15 minutes.</p>`,
  transfer:`<h2>Send the transfer</h2><dl><dt>Bank</dt><dd>Your bank name</dd><dt>Account</dt><dd>Your account number</dd><dt>Amount</dt><dd>${money(o.total)}</dd></dl><label class="slip btn">Add your slip photo<input type="file" accept="image/*"></label><p class="ok" role="status"></p>`,
  cod:`<h2>Pay at the door</h2><p>We will message you on WhatsApp to confirm. Have <b>${money(o.total)}</b> ready for the courier.</p>`}[o.pay],wait={qris:'Waiting for your payment',transfer:'Waiting for your slip',cod:'We will confirm on WhatsApp'}[o.pay];
  s.innerHTML=left(`<h1>Thank you, ${esc(o.name.split(' ')[0])}</h1><p class="lead">Order ${o.no}</p>${track(['Order placed',wait,'We pack it',o.dl==='pickup'?'Ready to pick up':'On its way'])}<h2>What you ordered</h2><ul class="lines">${o.items}</ul>`,how);
  $('.slip input',s)?.addEventListener('change',()=>{$('.ok',s).textContent='Slip added. We check it and send you a message.'})}
 else{const n=(r.lines.find(l=>l[0]==='Name')||[])[1]||'',list=$('.k-list',e).outerHTML;
  s.innerHTML=left(`<h1>Thank you${n?', '+esc(n.split(' ')[0]):''}</h1><p class="lead">${r.kind==='notify'?'We write to you once, when it is back.':'We read it and answer in chat. Nothing is set until we both say yes.'}</p>${track(r.kind==='notify'?['Number saved','Waiting for new stock','We write to you','You choose']:['Request sent','A person reads it','We answer in chat','It is set'])}<h2>What you sent</h2>${list}`,`<h2>While you wait</h2><p>The shop is open, and the first glass is never the last word.</p><p><a class="btn" href="list.html">Go to shop</a></p>`)}
 e.replaceChildren(s)}
S.ready=()=>{const a=$('[data-kit=act]'),d=$('[data-kit=done]');if(a)dressAct(a);if(d)dressDone(d)};
draw();spin();
})();
