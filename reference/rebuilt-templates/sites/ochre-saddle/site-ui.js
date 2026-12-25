// Behaviour of this look: menu bar that fills in on scroll, wide menus, product tiles with a sliding second photo, product page, sliders.
window.UI=(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];let K;
const goods=()=>K.items.filter(i=>i.cat!=='care');
const tag=i=>i.soldOut?'Sold out':i.action==='preorder'?'Pre-order':i.isNew?'New':'';
const link=i=>'item.html?id='+i.id;
const twin=(i,name)=>goods().find(x=>x.type===i.type&&x.tone===name);
const dots=i=>i.colors.length<2&&i.options?`<div class="sizes">${i.options[0].values.map(v=>`<span>${K.esc(v)}</span>`).join('')}</div>`:`<div class="dots">${i.colors.map((c,n)=>{const t=twin(i,c.name);return`<a href="${link(t||i)}" class="${n?'':'on'}" aria-label="${K.esc(i.title)} in ${K.esc(c.name)}"><i style="background:${c.hex}"></i></a>`}).join('')}</div>`;
const tile=i=>`<article class="pt"><div class="pt-i"><a href="${link(i)}" class="pt-r" aria-label="${K.esc(i.name)}"><img src="${i.img}" alt="${K.esc(i.name)}" loading="lazy"><img class="zoom" src="${i.img}" alt="" loading="lazy"></a>${tag(i)?`<span class="tag">${tag(i)}</span>`:''}${K.button(i,'pt-b')}</div><div class="pt-t"><a href="${link(i)}">${K.esc(i.title)} <span>in ${K.esc(i.tone)}</span></a><b>${K.money(i.price)}</b></div>${dots(i)}</article>`;
const wideTile=(src,alt,h,side)=>`<a class="big ${side}" href="${h}" aria-label="${alt}"><img src="photos/${src}.webp" alt="${alt}" loading="lazy"></a>`;

function list(){const q=K.q.get('q')?.trim().toLowerCase(),kind=K.q.get('kind'),names={bags:'Bags',shoes:'Shoes',small:'Accessories',new:'New this season',preorder:'Made after you order'};
 let L=goods();if(names[kind])L=L.filter(i=>kind==='new'?i.isNew:kind==='preorder'?i.action==='preorder':i.cat===kind);if(q)L=L.filter(i=>(i.name+' '+i.cat+' '+i.text).toLowerCase().includes(q));
 const t=q?`“${q}”`:names[kind]||'Shop all';$('#lt').textContent=t;$('#cr').textContent=t;document.title=t+' | Nalar';
 const h=L.map(tile);if(L.length>7){h.splice(8,0,wideTile('note-bag','Amber suede bucket bag, close up',link(K.item('sumur')),'r'));if(L.length>11)h.splice(13,0,wideTile('note-slide','Slide with two leather bands on suede',link(K.item('lintas')),'l'))}
 $('.grid').innerHTML=h.join('');$('.none').hidden=!!L.length;
 const b=$('.fi button'),p=$('#kinds');p.innerHTML=[['','Everything'],...Object.entries(names)].map(([k,n])=>`<a href="list.html${k?'?kind='+k:''}" ${(kind||'')===k&&!q?'aria-current="page"':''}>${n}</a>`).join('');b.onclick=()=>{p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden)}}

function item(){const i=goods().find(x=>x.id===K.q.get('id'))||goods()[0],other=i.colors[1]&&twin(i,i.colors[1].name);document.title=i.name+' | Nalar';
 const S=[`<figure><img src="${i.img}" alt="${K.esc(i.name)}"></figure>`,`<figure class="close"><img src="${i.img}" alt="${K.esc(i.name)}, close up"></figure>`,other&&`<figure><img src="${other.img}" alt="${K.esc(other.name)}" loading="lazy"></figure>`,`<figure class="life"><img src="photos/${{sumur:'note-bag',lintas:'note-slide',saku:'pouch'}[i.type]||'hides'}.webp" alt="" loading="lazy"></figure>`].filter(Boolean);
 $('.shots').innerHTML=S.join('')+`<p class="cnt" aria-hidden="true">1 of ${S.length}</p>`;
 const buy=K.actOf(i)==='buy',o=i.options&&i.options[0];
 $('.info').innerHTML=`<div class="in"><h1>${K.esc(i.title)}</h1><p class="ton">in ${K.esc(i.tone)}</p><p class="pr">${K.money(i.price)}</p>${tag(i)&&tag(i)!=='New'?`<p class="st">${tag(i)}${i.ready?', ready '+K.esc(i.ready):''}</p>`:''}
 <div class="opt"><div class="sw">${i.colors.map((c,n)=>{const t=twin(i,c.name);return`<a href="${link(t||i)}" ${n?'':'aria-current="true"'} aria-label="${K.esc(c.name)}"><i style="background:${c.hex}"></i></a>`}).join('')}</div><a class="see" href="about.html#visit"><svg viewBox="0 0 12 16" width="11" height="14" aria-hidden="true"><path d="M6 15S1 9.5 1 6a5 5 0 0 1 10 0c0 3.5-5 9-5 9z"/><circle cx="6" cy="6" r="1.8"/></svg>See it in the shop</a></div>
 ${o?`<fieldset class="sz" id="size"><legend>${K.esc(o.name)}</legend>${o.values.map((v,n)=>`<label><input type="radio" name="size" value="${K.esc(v)}" ${n?'':'checked'}><span>${K.esc(v)}</span></label>`).join('')}</fieldset>`:''}
 ${buy?`<button class="btn full" type="button" data-add="${i.id}" data-opt="${o?K.esc(o.name+': '+o.values[0]):''}">Add to cart</button>`:K.button(i,'btn full')}
 <a class="btn line full" data-act="visit:${i.id}"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M1 3h14v12H1zM1 7h14M5 1v4M11 1v4"/></svg><span>Styling appointment</span></a>
 <p class="tx">${K.esc(i.text)}</p><div class="ac"><details><summary>Details</summary><p>Write the size in centimetres, the weight and the lining here. Add what fits inside.</p></details>${o?`<details><summary>Size guide</summary><p>Write how to measure, and what to do when someone is between two sizes.</p></details>`:''}<details><summary>Delivery and returns</summary><p>Write where you send, what it costs and how someone can send it back.</p></details><details><summary>Repair and care</summary><p>Wipe with a dry cloth and keep it out of long rain. <a data-act="quote">Send for repair</a></p></details></div></div>`;
 $$('input[name=size]').forEach(r=>r.onchange=()=>{const b=$('.info [data-add]');if(b)b.dataset.opt=o.name+': '+r.value});
 const F=$$('.shots figure'),c=$('.cnt');new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)c.textContent=`${F.indexOf(e.target)+1} of ${F.length}`}),{rootMargin:'-50% 0px -50% 0px'}).observe(F[0]);const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)c.textContent=`${F.indexOf(e.target)+1} of ${F.length}`}),{rootMargin:'-50% 0px -49% 0px'});F.forEach(f=>ob.observe(f));
 const W=[...goods().filter(x=>x.type!==i.type&&x.cat!==i.cat),...goods().filter(x=>x.type!==i.type&&x.cat===i.cat)].slice(0,7);$('.slide').innerHTML=W.map(tile).join('');
 $$('[data-go]').forEach(b=>b.onclick=()=>{const s=$('.slide');s.scrollBy({left:+b.dataset.go*(s.firstElementChild.offsetWidth+10),behavior:K.still?'auto':'smooth'})})}

function bar(){const h=$('header[data-block]'),root=document.documentElement,b=$('.burger'),d=$('.drawer'),f=$('.find'),key='dp-bar';
 const up=()=>root.classList.toggle('down',scrollY>40);addEventListener('scroll',up,{passive:true});up();
 const over=()=>{const f=$$('main>[data-block]').find(b=>!b.hidden),l=f?.dataset.layout,mid=h.dataset.layout==='centre';const v=mid||!f?'':f.dataset.block==='hero'?(l==='wide'?'photo':l==='frame'?'frame':'split'):f.dataset.block==='detail'&&l!=='right'?'item':'';v?root.dataset.over=v:delete root.dataset.over};document.addEventListener('kit:layout',over);over();
 const size=()=>root.style.setProperty('--head-h',h.firstElementChild.offsetHeight+$('.nav').offsetHeight+'px');
 $('[data-shut]').onclick=()=>{$('.bar').hidden=true;size()};size();addEventListener('resize',size);
 const menu=on=>{d.hidden=!on;root.classList.toggle('menu',on);b.setAttribute('aria-expanded',on);b.setAttribute('aria-label',on?'Close':'Menu')};b.onclick=()=>menu(d.hidden);
 const find=on=>{f.hidden=!on;root.classList.toggle('finding',on);if(on)$('input',f).focus()};$('.t-find').onclick=()=>find(f.hidden);
 for(const m of $$('.m-i')){const o=x=>{m.classList.toggle('open',x);root.classList.toggle('mega-on',!!$('.m-i.open .mega'))};m.onpointerenter=e=>e.pointerType==='mouse'&&o(true);m.onpointerleave=()=>o(false);m.addEventListener('focusin',()=>o(true));m.addEventListener('focusout',e=>m.contains(e.relatedTarget)||o(false))}
 const a=$('.ask button'),p=$('.ask-p'),ask=on=>{p.hidden=!on;a.setAttribute('aria-expanded',on)};a.onclick=()=>ask(p.hidden);
 addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(!d.hidden){menu(false);b.focus()}if(!f.hidden){find(false);$('.t-find').focus()}if(!p.hidden){ask(false);a.focus()}$$('.m-i.open').forEach(m=>m.classList.remove('open'));root.classList.remove('mega-on')});
 document.addEventListener('click',e=>{if(!e.target.closest('.ask'))ask(false)});
 const j=$('.join');j.onsubmit=e=>{e.preventDefault();const v=j.contact.value.trim(),r=$('[role=status]',j);r.textContent=v.length<6?'Add a phone number or an email.':'Thank you. This is a sample page, so nothing is sent.';if(v.length<6)j.contact.focus()};
 const mq=matchMedia('(max-width:800px)'),fold=()=>$$('footer details').forEach(x=>x.open=!mq.matches);mq.onchange=fold;fold();
 $$('footer summary').forEach(s=>s.onclick=e=>{if(!mq.matches)e.preventDefault()})}
return{ready(k){K=k;bar();if(K.page==='list')list();if(K.page==='item')item()}}})();
