// The name that shrinks into the top bar, menus, product cards, collections, list filters and the product page.
window.FJORD=(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],q=new URLSearchParams(location.search);let K,S;
const svg=d=>`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${d}"/></svg>`,BAG=svg('M4 6.5h12v11H4zM7 8.5V5a3 3 0 0 1 6 0v3.5M10 9.5v5M7.5 12h5'),BELL=svg('M5 14V9a5 5 0 0 1 10 0v5l1.5 1.5h-13zM8.5 17.5h3'),CAL=svg('M4 5h12v11.5H4zM4 8.5h12M7.5 3v3.5M12.5 3v3.5'),ASK=svg('M3.5 4.5h13v9H9l-3.5 3v-3h-2z');
const add=it=>{const a=K.actOf(it),t={preorder:'Pre-order ',notify:"Tell me when it's back: ",quote:'Ask for a price: '};
 return a==='buy'?`<button type="button" class="add" data-add="${it.id}"${it.options?` data-opt="${K.esc(it.options[0].values[0])}"`:''} aria-label="Add ${K.esc(it.name)} to cart">${BAG}</button>`:`<a class="add" href="${K.url(a,it.id)}" aria-label="${t[a]||''}${K.esc(it.name)}">${a==='notify'?BELL:a==='quote'?ASK:CAL}</a>`};
const tag=it=>it.soldOut?'Sold out':it.tag;
// on a product page: leave that product out of the row and show Daily Cream in its place
const same=l=>{const me=$('[data-item]')&&(q.get('id')||S.items[0].id);return l.includes(me)?[...l.filter(x=>x!==me),'daily-cream']:l};
const card=it=>`<article class="card">${tag(it)?`<span class="tag">${K.esc(tag(it))}</span>`:''}<a class="shot" href="item.html?id=${it.id}" aria-label="${K.esc(it.name)}"><img class="a${it.photo?' photo':''}" data-dyn src="${it.img}" alt="${K.esc(it.name)}"><img class="b" data-dyn src="${it.img2}" alt="" loading="lazy"></a><div class="info"><div><h3><a href="item.html?id=${it.id}">${K.esc(it.name)}</a></h3><p>${K.esc(it.sub)}</p><p class="pr">${K.says(it)}</p></div>${add(it)}</div></article>`;

/* ---------- top bar ---------- */
function bar(){const top=$('.top'),mark=$('.logo .mark'),home=document.body.classList.contains('home');let last=scrollY,t=0;
 const small=()=>innerWidth<=900?[innerWidth>440?16:17,Math.min(.5,208/(innerWidth-24))]:[27,208/(innerWidth-2*Math.max(32,innerWidth*.02222))];
 const move=()=>{t=0;const y=scrollY,hero=$('.hero'),first=home&&hero&&!hero.hidden&&hero===$('main>[data-block]:not([hidden])'),big=first&&top.dataset.layout!=='bar'&&hero.dataset.layout!=='split';
  const [sy,sk]=small(),phone=innerWidth<=900,y0=phone?50:68,len=innerHeight*(phone?.35:.735),k=big&&!top.classList.contains('open')?Math.min(1,y/len):1;top.style.setProperty('--mk',1+(sk-1)*k);top.style.setProperty('--my',y0+(sy-y0)*k+'px');
  document.body.classList.toggle('nomark',home&&!(first&&hero.dataset.layout!=='split'));
  const clear=first&&hero.dataset.layout!=='split'&&y<hero.offsetHeight-90;top.classList.toggle('clear',clear&&!top.classList.contains('open'));top.classList.toggle('solid',y>40);
  const inHero=clear||y<120;if(Math.abs(y-last)>4||inHero){const away=!inHero&&y>last&&!top.classList.contains('open');top.classList.toggle('away',away);document.body.classList.toggle('shown',!away);last=y}};
 const ask=()=>{t=t||requestAnimationFrame(move)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);document.addEventListener('kit:layout',move);top.addEventListener('focusin',()=>top.classList.remove('away'));move();
 // panels
 const shade=$('[data-shade]'),menu=$('#menu'),mb=$('[data-menu]');let timer;
 const show=n=>{clearTimeout(timer);$$('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==n);$$('[data-open]').forEach(b=>b.setAttribute('aria-expanded',b.dataset.open===n));if(menu&&n!=='menu'){menu.hidden=true;mb.setAttribute('aria-expanded',false);mb.setAttribute('aria-label','Menu')}top.classList.toggle('menu-on',n==='menu');top.classList.toggle('open',!!n);shade.hidden=!n;document.documentElement.style.overflow=n==='menu'?'hidden':'';move()};
 const hover=matchMedia('(hover:hover)').matches;$$('[data-open]').forEach(b=>{let at=0;if(hover)b.addEventListener('pointerenter',()=>{at=Date.now();show(b.dataset.open)});b.addEventListener('click',()=>{if(Date.now()-at<400)return;show(b.getAttribute('aria-expanded')==='true'?null:b.dataset.open)})});
 const s=()=>$('[data-panel=search]');$$('[data-search]').forEach(b=>b.addEventListener('click',()=>{const on=s().hidden;show(on?'search':null);if(on)$('#q').focus()}));
 mb.addEventListener('click',()=>{const on=menu.hidden;show(on?'menu':null);menu.hidden=!on;mb.setAttribute('aria-expanded',on);mb.setAttribute('aria-label',on?'Close menu':'Menu')});
 if(hover){top.addEventListener('pointerleave',()=>{if(top.classList.contains('open')&&s().hidden&&menu.hidden)timer=setTimeout(()=>show(null),180)});top.addEventListener('pointerenter',()=>clearTimeout(timer))}
 shade.addEventListener('click',()=>show(null));addEventListener('keydown',e=>{if(e.key==='Escape'&&top.classList.contains('open')){const b=$('[data-open][aria-expanded=true]')||(menu.hidden?null:mb);show(null);b?.focus()}});addEventListener('resize',()=>{if(innerWidth>900&&!menu.hidden)show(null)});
 $$('[data-count]').forEach(e=>{const n=S.items.filter(i=>i.range===e.dataset.count).length;e.textContent=n+(n===1?' item':' items')});
 // footer: columns fold on phones
 const cols=$$('.cols details'),fold=()=>{const p=innerWidth<=900;if(fold.p===p)return;fold.p=p;cols.forEach(d=>d.open=!p)};fold();addEventListener('resize',fold);cols.forEach(d=>$('summary',d).addEventListener('click',e=>{if(innerWidth>900)e.preventDefault()}));
 $('[data-mail]').addEventListener('submit',e=>{e.preventDefault();const i=$('#mail'),ok=/^\S+@\S+\.\S+$/.test(i.value.trim());$('[data-mail] .k-err').textContent=ok?'':'Add your email address first.';if(ok){i.value='';K.toast('Thank you. This is a sample page, so nothing was sent.')}else i.focus()})}

/* ---------- rows ---------- */
const pairs=()=>{const it=K.item(q.get('id'))||S.items[0];return S.items.filter(x=>x!==it&&x.type!==it.type&&x.type!=='set').slice(0,6)};
function rows(){for(const r of $$('[data-row]')){const sec=r.closest('section'),kind=r.dataset.row,draw=k=>{r.innerHTML=(k==='pairs'?pairs():k==='pop'?S.items.filter(i=>i.pop):S.items.filter(i=>i.type===k)).map(card).join('');r.scrollLeft=0;upd()};
  const [a,b]=$$('[data-go]',sec),rail=$('.rail i',sec);const upd=()=>{const m=r.scrollWidth-r.clientWidth;a.disabled=r.scrollLeft<4;b.disabled=r.scrollLeft>m-4;if(rail){const w=Math.max(30,r.clientWidth/r.scrollWidth*240);rail.style.width=w+'px';rail.style.transform=`translateX(${m>0?r.scrollLeft/m*(240-w):0}px)`;rail.parentElement.style.visibility=m>4?'':'hidden'}};
  r.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);document.addEventListener('kit:layout',upd);for(const x of[a,b])x.addEventListener('click',()=>r.scrollBy({left:x.dataset.go*($('.card',r).offsetWidth+32),behavior:K.still?'auto':'smooth'}));
  const tabs=$$('[data-tab]',sec);tabs.forEach(t=>t.addEventListener('click',()=>{tabs.forEach(x=>x.setAttribute('aria-pressed',x===t));draw(t.dataset.tab)}));draw(tabs[0]?.dataset.tab||kind)}
 for(const e of $$('[data-list]'))e.innerHTML=same(e.dataset.list.split(',')).map(i=>K.item(i)).filter(Boolean).map(card).join('')}

/* ---------- collections: light up one name ---------- */
function colls(){const c=$('.colls');if(!c)return;const sets=['.names h3','.texts>div','.bg figure'].map(s=>$$(s,c)),n=sets[0].length;let now=0;
 const pick=i=>{now=(i+n)%n;sets.forEach(l=>l.forEach((e,j)=>e.classList.toggle('on',j===now)));$('[data-now]',c).textContent='0'+(now+1);$('.step i b',c).style.left=now*(100/n)+'%'};
 $$('[data-pick]',c).forEach((a,i)=>{const by=()=>pick(i);a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')by()});a.addEventListener('focus',by)});$('[data-nextpick]',c).addEventListener('click',()=>pick(now+1));
 // scrolling never changes the name: it stays readable until a pointer, the keyboard or Next picks another
 pick(0)}

/* ---------- samples: four at most ---------- */
function samples(){if(q.get('do')!=='sample')return;const max=4;let note;
 const upd=()=>{const l=$$('[name=items]'),n=l.filter(i=>i.checked).length;if(!l.length)return;if(!note){note=document.createElement('p');note.className='most';note.setAttribute('role','status');l[0].closest('.k-tiles').after(note)}
  l.forEach(i=>i.disabled=n>=max&&!i.checked);note.textContent=n>=max?'That is four. Untick one to swap it.':`${n} of ${max} picked`};
 document.addEventListener('change',e=>{if(e.target.name==='items')upd()});new MutationObserver((m,o)=>{if($('[name=items]')){o.disconnect();upd()}}).observe(document.documentElement,{childList:true,subtree:true})}

/* ---------- list ---------- */
function list(){const g=$('[data-grid]');if(!g)return;let type=q.get('type'),range=q.get('range');const word=(q.get('q')||'').trim().toLowerCase(),f=$('#filter'),d=$('#drop'),title=$('[data-title]');
 const draw=()=>{const hay=i=>[i.name,i.sub,i.text,S.types.find(t=>t[0]===i.type)?.[1],S.ranges.find(t=>t[0]===i.range)?.[1],i.type==='set'?'gift':''].join(' ').toLowerCase();
  const L=S.items.filter(i=>(!type||i.type===type)&&(!range||i.range===range)&&(!word||hay(i).includes(word)));g.innerHTML=L.map(card).join('');$('[data-none]').hidden=!!L.length;
  const r=S.ranges.find(t=>t[0]===range)?.[1],t=S.types.find(x=>x[0]===type)?.[1];title.textContent=word?`“${q.get('q').trim()}”`:r&&t?`${r}: ${t.toLowerCase()}`:r||t||'All products';$('[data-drop-label]').textContent=r||'Shop by collection';
  f.innerHTML=[['','Everything'],...S.types].map(x=>`<button type="button" data-t="${x[0]}" aria-pressed="${(type||'')===x[0]}">${K.esc(x[1])}</button>`).join('');
  d.innerHTML=[['','All products'],...S.ranges].map(x=>`<a href="list.html${x[0]?'?range='+x[0]:''}" data-r="${x[0]}"${(range||'')===x[0]?' aria-current="true"':''}>${K.esc(x[1])}</a>`).join('');const c=$('[data-crumb]');if(c&&!word)c.textContent=title.textContent;
  const u=new URLSearchParams;if(type)u.set('type',type);if(range)u.set('range',range);if(word)u.set('q',q.get('q'));if(q.has('original'))u.set('original','');history.replaceState(null,'',location.pathname+(String(u)?'?'+u:''))};
 const tog=(b,p)=>{const on=p.hidden;p.hidden=!on;b.setAttribute('aria-expanded',on)};const db=$('[data-drop]'),fb=$('[data-filter]');db.addEventListener('click',()=>tog(db,d));fb.addEventListener('click',()=>tog(fb,f));
 document.addEventListener('click',e=>{if(!d.hidden&&!e.target.closest('.pickr'))tog(db,d)});addEventListener('keydown',e=>{if(e.key==='Escape'&&!d.hidden){tog(db,d);db.focus()}});
 f.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){type=b.dataset.t||null;draw();$(`[data-t="${type||''}"]`,f).focus()}});d.addEventListener('click',e=>{const a=e.target.closest('[data-r]');if(a){e.preventDefault();range=a.dataset.r||null;tog(db,d);draw();db.focus()}});draw()}

/* ---------- product ---------- */
function item(){const e=$('[data-item]');if(!e)return;const it=K.item(q.get('id'))||S.items[0],a=K.actOf(it),shots=[[it.img,!it.photo],[it.img2,false],...({serum:['use-2','beads'],cream:['cream','beads'],set:['handle','cream']}[it.type]||['beads','use-1']).map(n=>['photos/'+n+'.webp',false])];document.title=it.name+' | '+S.name;const c=$('[data-crumb]');if(c)c.textContent=it.name;
 const size=it.options?.[0],T=S.types.find(t=>t[0]===it.type)[1],R=S.ranges.find(t=>t[0]===it.range)[1];
 e.innerHTML=`<div class="gal"><img class="${shots[0][1]?'cut':''}" data-dyn data-big src="${shots[0][0]}" alt="${K.esc(it.name)}"><div class="thumbs">${shots.map((s,i)=>`<button type="button" data-shot="${i}" aria-pressed="${!i}" aria-label="Photo ${i+1}"><img class="${s[1]?'cut':''}" data-dyn src="${s[0]}" alt=""></button>`).join('')}</div></div>
 <div class="buy"><h1>${K.esc(it.name)}</h1><p class="meta">${K.esc(size?size.values[0]:it.sub)} &nbsp;·&nbsp; <span data-price>${K.says(it)}</span></p>${tag(it)?`<span class="tag">${K.esc(tag(it))}</span>`:''}<p class="lead">${K.esc(it.text)}</p><ul>${it.facts.map(f=>`<li>${K.esc(f)}</li>`).join('')}</ul>
 ${size?`<fieldset class="sizes"><legend class="lab">${K.esc(size.name)}</legend>${size.values.map((v,i)=>`<label><input type="radio" name="size" value="${K.esc(v)}"${i?'':' checked'}>${K.esc(v)}</label>`).join('')}</fieldset>`:''}
 ${a==='buy'?`<div class="qty"><p class="lab">Quantity</p><div><button type="button" data-q="-1" aria-label="Less">−</button><output data-n>1</output><button type="button" data-q="1" aria-label="More">+</button></div></div><button type="button" class="btn" data-add="${it.id}" data-n="1" data-buy></button>`:K.button(it)}
 <p class="under">${it.type==='set'?'':`<a class="ln" href="${K.url('sample',it.id)}">Get a sample</a>`}<a class="ln" href="${K.url('book')}">Ask us first</a></p>
 <details><summary>About this one</summary><p>${K.esc(it.sub)}. Part of ${K.esc(R)}, in ${T.toLowerCase()}. Write the size, the texture and how long it keeps after opening here.</p></details><details><summary>How to order</summary><p>${a==='preorder'?'Send a pre-order. The shop confirms the price and the date in chat.':a==='quote'?'Tell us what you need. The shop answers with a price in chat.':a==='notify'?'Leave your number and the shop writes to you when it is ready.':'Add it to your cart and place the order. The shop checks it and writes to you in chat.'}</p></details><details><summary>For a clinic or shop</summary><p>Larger amounts and refill sizes are priced in chat. <a class="ln2" href="${K.url('trade')}">Send a list</a></p></details></div>`;
 let n=1;const b=$('[data-buy]',e),price=()=>{const v=$('[name=size]:checked',e)?.value||'',p=K.priceOf(it,v);$('[data-price]',e).textContent=K.money(p);if(size)$('.meta',e).firstChild.textContent=v+' \u00a0·\u00a0 ';if(b){b.textContent=`Add to cart — ${K.money(p*n)}`;b.dataset.opt=v;b.dataset.n=n;$('output',e).textContent=n}};if(size||b)price();
 e.addEventListener('change',price);e.addEventListener('click',x=>{const s=x.target.closest('[data-shot]'),d=x.target.closest('[data-q]');if(d){n=Math.max(1,Math.min(20,n+ +d.dataset.q));price()}if(s){const [src,cut]=shots[s.dataset.shot],g=$('[data-big]',e);g.src=src;g.className=cut?'cut':'';$$('[data-shot]',e).forEach(y=>y.setAttribute('aria-pressed',y===s))}})}
function values(){const l=$$('.values li');l.forEach(li=>{const b=$('button',li),on=()=>l.forEach(x=>x.classList.toggle('on',x===li));b.addEventListener('click',on);b.addEventListener('focus',on);b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')on()})})}
return{draw(k){K=k;S=k.S;rows();list();item();colls();values();samples();bar()}}})();
