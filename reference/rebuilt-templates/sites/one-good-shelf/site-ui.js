// Everything that is only for this page: header, footer, strip, sign-up card, drawings, size chooser and motion.
window.siteUI=Kit=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],still=Kit.still,E=Kit.esc,root=document.documentElement,S=Kit.S;
const EASE='cubic-bezier(.38,.005,.215,1)',AR='<i class="ar" aria-hidden="true"></i>';
const LOGO='<svg class="logo" viewBox="0 0 34 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M4 0h26a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4Zm4.5 4.2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm8.500 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm8.500 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-17 9.600a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm8.500 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm8.500 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg>';
const go=(cls='go')=>`<a class="${cls}" data-main><span data-label></span>${AR}</a>`;
const offer=()=>`<div class="offer-pic"><img src="photos/part-table.webp" alt=""></div><div class="offer-txt"><span class="tag">Coming soon</span><p>Join the waiting list and be the first to know when Tegak is ready.</p>${go()}</div>`;

/* header and footer */
const nav=$('.nav');nav.innerHTML=`<a class="brand" href="index.html" aria-label="Nalar, home">${LOGO}<b>Nalar</b></a><nav aria-label="Main"><a class="nav-parts" href="list.html">Parts and sets</a><a class="go" data-main="short"><span data-label></span>${AR}</a></nav>`;
$('footer').innerHTML=`<div class="foot-top"><a class="brand" href="index.html" aria-label="Nalar, home">${LOGO}<b>Nalar</b></a><p class="xs">Lasting furniture in steel and aluminium. Built in our own workshop.</p></div>
<div class="foot-mid"><div class="foot-links"><div><h2>Shop</h2><a href="list.html">Parts and sets</a><a href="item.html?id=side-table">Side table</a><a href="item.html?id=side-shelf">Side shelf</a></div><div><h2>Ask us</h2><a data-act="quote">Your own size</a><a data-act="preorder">Pre-order parts</a><a data-act="visit">See it in the workshop</a></div><div><h2>Follow</h2><a href="#">Instagram</a><a href="#">Pinterest</a><a href="#">TikTok</a></div></div><div class="offer">${offer()}</div></div>
<p class="foot-name" aria-hidden="true" data-noedit>Nalar</p><div class="foot-end"><span>© Nalar 2026</span><span><a href="#">Terms</a> <a href="#">Privacy</a></span></div>`;
for(const o of $$('[data-offer]'))o.innerHTML=offer();

/* cards */
const pic=(it)=>`<img src="${E(it.img)}" alt="${E(it.name)}" loading="lazy" draggable="false">`;
const card=it=>`<article class="card"><a class="tile" href="item.html?id=${it.id}">${pic(it)}<span class="tag${it.soldOut?' off':''}">${E(it.status)}</span></a><div class="card-txt"><h3><a href="item.html?id=${it.id}">${E(it.name)}</a></h3><span class="mono">${Kit.money(it.price)}</span></div>${Kit.button(it,'go').replace(/>([^<]*)<\/a>$/,`><span>$1</span>${AR}</a>`)}</article>`;

/* moving strip: drifts left, follows the hand, speeds up with the scroll */
const strip=$('[data-strip]');if(strip){const L=S.strip.map(Kit.item).filter(Boolean),tile=(it,c)=>`<a class="tile" href="item.html?id=${it.id}"${c?' aria-hidden="true" tabindex="-1"':` aria-label="${E(it.name)}"`}>${pic(it)}</a>`;
 strip.innerHTML=`<div class="belt">${[0,1,2].map(c=>L.map(it=>tile(it,c)).join('')).join('')}</div>`;const belt=strip.firstChild;let x=0,v=0,drag=null,moved=0,seen=false,last=0,sy=scrollY;
 const flat=()=>strip.closest('[data-block]').dataset.layout==='grid';
 const frame=t=>{if(!seen)return;const dt=Math.min(50,t-last||16);last=t;if(!flat()){const w=belt.scrollWidth/3,ds=scrollY-sy;sy=scrollY;if(drag==null){v+=((still?0:-.084)-v)*.05;v-=Math.max(-2,Math.min(2,ds*.004))*.12}x+=drag==null?v*dt:0;x=((x%w)-w)%w;belt.style.transform=`translate3d(${x}px,0,0)`}else belt.style.transform='';requestAnimationFrame(frame)};
 new IntersectionObserver(([e])=>{const s=e.isIntersecting;if(s&&!seen){seen=true;last=0;sy=scrollY;requestAnimationFrame(frame)}else seen=s}).observe(strip);
 strip.addEventListener('pointerdown',e=>{if(flat())return;drag=e.clientX;moved=0});addEventListener('pointermove',e=>{if(drag==null)return;const d=e.clientX-drag;moved+=Math.abs(d);x+=d;v=d/16;drag=e.clientX});for(const n of ['pointerup','pointercancel'])addEventListener(n,()=>drag=null);strip.addEventListener('click',e=>{if(moved>6)e.preventDefault()},true);strip.addEventListener('dragstart',e=>e.preventDefault());
 strip.addEventListener('focusin',e=>{if(flat())return;const r=e.target.getBoundingClientRect();if(r.left<0||r.right>innerWidth)x-=r.left-40;strip.scrollLeft=0})}

/* sign-up card */
const sign=$('[data-signup]');if(sign){const L=['side-table','side-shelf'].map(Kit.item);
 sign.innerHTML=`<h2 class="xs">Join the waiting list</h2><fieldset class="picks" data-noedit><legend>Which one?</legend>${L.map((it,i)=>`<label><input type="radio" name="item" value="${it.id}" ${i?'':'checked'}><span><b class="mono">${Kit.money(it.price)}</b>${E(it.name)}<br>Delivery not included</span></label>`).join('')}</fieldset>
 <label class="f-label" for="su-phone">Phone or chat number <i>*</i></label><input id="su-phone" name="phone" type="tel" autocomplete="tel" placeholder="Your number" aria-describedby="su-err"><p class="err" id="su-err" role="alert"></p>
 <label class="agree"><input type="checkbox" name="ok"><span>You may use my number to tell me about Tegak, and for nothing else.<i>*</i></span></label><p class="err" data-ok role="alert"></p>
 <button class="btn roll" type="submit"><span data-t="Join the waiting list">Join the waiting list</span></button><p class="fine">This is a sample page, so nothing is sent.</p>`;let sent;
 const mark=(q,t)=>{$(q,sign).textContent=t};sign.addEventListener('input',()=>{mark('#su-err','');mark('[data-ok]','')});
 sign.addEventListener('submit',e=>{e.preventDefault();if(sent)return;const d=new FormData(sign),n=String(d.get('phone')||'').trim(),short=n.replace(/\D/g,'').length<8;mark('#su-err',!n?'Add a phone number we can reach.':short?'That number looks too short.':'');mark('[data-ok]',d.get('ok')?'':'Please tick this so we may write to you.');if(short)return $('#su-phone').focus();if(!d.get('ok'))return $('[name=ok]',sign).focus();sent=true;
  try{sessionStorage.setItem('nalar-ref-'+S.id+'-done',JSON.stringify({kind:'notify',title:'Join the waiting list',lines:[['Item',Kit.item(d.get('item')).name],['Phone',n]]}))}catch{}location.href='done.html'})}

/* line drawings with real measurements */
const mono=(x,y,t,r='',s=15)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" ${r}>${t}</text>`;
const dims=(x,y,w,h,W,H)=>`<g class="dim"><path class="thin" d="M${x} ${y}V${y-46}M${x+w} ${y}V${y-46}M${x+w} ${y}H${x+w+46}M${x+w} ${y+h}H${x+w+46}"/><path class="thick" d="M${x} ${y-46}H${x+w}"/><path class="thick" d="M${x+w+46} ${y}V${y+h}"/>${mono(x+w/2,y-60,W+'mm')}${mono(x+w+66,y+h/2,H+'mm',`transform="rotate(90 ${x+w+66} ${y+h/2})" dominant-baseline="middle"`)}</g>`;
function drawing(kind,{w=400,d=300,h=310,n=2}={}){let g='',W,H;const k=kind==='plate'?1.73:Math.min(1.73,1055/h,692/w),x=10,y=80;
 if(kind==='plate'){W=w*k;H=d*k;const nx=Math.round((w-34)/36),ny=Math.round((d-34)/36);for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++)g+=`<circle cx="${x+(17+i*(w-34)/nx)*k}" cy="${y+(17+j*(d-34)/ny)*k}" r="${(i%nx||j%ny)?8:6.8}"/>`;g=`<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="8"/>${g}`}
 else{W=w*k;H=h*k;const rx=[17*k,W-17*k],top=y+13*k,bot=y+H-31*k;for(const r of rx){const X=x+r,q=6.5*k*.62;g+=`<rect class="fill soft" x="${X-q}" y="${top}" width="${q*2}" height="${bot-top}"/>`;for(let t=top+6;t<bot-4;t+=4)g+=`<path class="thin" d="M${X-q} ${t}h${q*2}"/>`;g+=`<path class="fill" d="M${X-7*k*.8} ${top}v${-7*k}q0 ${-6*k} ${7*k*.8} ${-6*k}t${7*k*.8} ${6*k}v${7*k}z"/><rect class="fill" x="${X-8*k*.8}" y="${bot}" width="${16*k*.8}" height="${31*k}"/>`}
  for(let i=0;i<n;i++){const Y=top+(bot-top)*i/(n-1);g+=`<rect class="fill" x="${x}" y="${Y-1.75*k}" width="${W}" height="${3.5*k}"/>`;for(const r of rx){g+=`<rect class="fill" x="${x+r-8*k*.8}" y="${Y+1.75*k}" width="${i<n-1?16*k*.8:0}" height="${8*k}"/>`;if(i)g+=`<rect class="fill" x="${x+r-8*k*.8}" y="${Y-9.75*k}" width="${16*k*.8}" height="${8*k}"/>`}}}
 return`<svg viewBox="0 0 ${W+96} ${H+y+10}" role="img" aria-label="Drawing, ${w} mm wide and ${kind==='plate'?d:h} mm ${kind==='plate'?'deep':'high'}" style="max-width:${W+96}px">${g}${dims(x,y,W,H,w,kind==='plate'?d:h)}</svg>`}
const tabs=$('.tabs'),draw=$('[data-draw]');if(tabs&&draw){const T=[['Top plate','plate',{}],['Side table','rack',{}],['Side shelf','rack',{h:610,n:3}]];tabs.innerHTML='<span class="slide" aria-hidden="true"></span>'+T.map(([t],i)=>`<button type="button" role="tab" id="tab${i}" aria-controls="drawing" aria-selected="${!i}" tabindex="${i?-1:0}">${t}</button>`).join('');draw.id='drawing';draw.setAttribute('role','tabpanel');
 const B=$$('button',tabs),sl=$('.slide',tabs);let at=0;const place=()=>{const b=B[at];sl.style.cssText=`width:${b.offsetWidth}px;height:${b.offsetHeight}px;transform:translate(${b.offsetLeft}px,${b.offsetTop}px)`};
 const pick=(i,f)=>{at=i;B.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});draw.setAttribute('aria-labelledby','tab'+i);place();draw.innerHTML=drawing(T[i][1],T[i][2]);if(!still)draw.firstChild.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:450,easing:EASE});if(f)B[i].focus()};
 B.forEach((b,i)=>b.addEventListener('click',()=>pick(i)));tabs.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick((at+d+B.length)%B.length,1)}});pick(0);new ResizeObserver(place).observe(tabs)}

/* dots on the photo */
const nook=$('[data-block=nook]');if(nook){const P=$$('.plus',nook),card=$('.spot',nook),A=$$('article',card),pips=$$('.pips i',card);let at=0,from;const show=i=>{at=(i+A.length)%A.length;A.forEach((a,j)=>a.classList.toggle('on',j===at));P.forEach((p,j)=>p.classList.toggle('on',card.classList.contains('open')&&j===at));pips.forEach((p,j)=>p.classList.toggle('on',j===at))};
 const open=i=>{card.classList.add('open');card.inert=false;show(i);from=P[i];$('.x',card).focus({preventScroll:true})},shut=()=>{card.classList.remove('open');card.inert=true;show(at);from?.focus({preventScroll:true})};
 P.forEach((p,i)=>p.addEventListener('click',()=>p.classList.contains('on')?shut():open(i)));$('.x',card).addEventListener('click',shut);$$('[data-go]',card).forEach(b=>b.addEventListener('click',()=>show(at+ +b.dataset.go)));nook.addEventListener('keydown',e=>{if(e.key==='Escape'&&card.classList.contains('open'))shut()});show(0);
 const list=()=>{const on=nook.dataset.layout==='list';card.classList.toggle('listed',on);card.inert=on?false:!card.classList.contains('open')};document.addEventListener('kit:layout',list)}

/* list page */
const grid=$('[data-grid]');if(grid){const F=[['all','Everything'],['set','Sets'],['part','Parts']],box=$('.filter');box.innerHTML=F.map(([k,t],i)=>`<button type="button" data-k="${k}" aria-pressed="${!i}">${t}</button>`).join('');const put=k=>{grid.innerHTML=Kit.items.filter(i=>k==='all'||(k==='set')===!!i.w).map(card).join('')};put('all');box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',box).forEach(x=>x.setAttribute('aria-pressed',x===b));put(b.dataset.k)})}

/* item page */
const lib=()=>window.__rack||(window.__rack=new Promise((ok,no)=>{const s=document.createElement('script');s.src='rack.js';s.onload=()=>ok(window.Rack);s.onerror=no;document.head.append(s)}));
const it=$('[data-item]');if(it){const x=Kit.item(Kit.q.get('id'))||Kit.items[0];document.title=x.name+' | '+S.name;const FIN={'Raw aluminium':'raw',Black:'black',Orange:'orange'},CSS={raw:'#c9cbcc',black:'#1d1e1f',orange:'#f0641f'},o={w:x.w,d:x.d,h:x.h,levels:x.n,finish:'raw'},std={'side-table':[400,300,310,2],'side-shelf':[400,300,610,3]};
 const more=$('[data-more]');more.innerHTML=Kit.items.filter(i=>i!==x&&!i.soldOut).sort((a,b)=>(!!a.w===!!x.w)-(!!b.w===!!x.w)).slice(0,3).map(card).join('');
 const row=(name,key,vals,unit)=>`<fieldset class="size"><legend>${name}</legend><div class="chips">${vals.map(v=>`<label><input type="radio" name="${key}" value="${v}" ${o[key]===v?'checked':''}><span class="mono">${v/unit}</span></label>`).join('')}</div></fieldset>`;
 const fins=`<fieldset class="size"><legend>Finish</legend><div class="chips fins">${Object.keys(FIN).map((n,i)=>`<label><input type="radio" name="finish" value="${FIN[n]}" ${i?'':'checked'}><span><i style="background:${CSS[FIN[n]]}"></i>${n}</span></label>`).join('')}</div></fieldset>`;
 const facts=x.facts?`<dl class="rows">${x.facts.map(([a,b])=>`<div><dt>${E(a)}</dt><dd>${E(b)}</dd></div>`).join('')}</dl>`:'';
 it.innerHTML=`<div class="stage">${x.w?`<canvas role="img" aria-label="${E(x.name)} in 3D"></canvas><img class="fall" src="${x.img}" alt="${E(x.name)}"><div class="turn"><button class="round" type="button" data-turn="-1" aria-label="Turn left"></button><button class="round" type="button" data-turn="1" aria-label="Turn right"></button></div>`:pic(x)}</div>
 <form class="buy"><span class="tag${x.soldOut?' off':''}">${E(x.status)}</span><h1 class="l2">${E(x.name)}</h1><p class="mono price" aria-live="polite"></p><p class="buy-txt">${E(x.text)}</p>${x.w?row('Width in cm','w',[300,400,600,800,1000],10)+row('Height in cm','h',[310,460,610,910,1210],10)+row('Plates','levels',[2,3,4,5],1)+fins:x.options&&x.options[0].name!=='Finish'?`<fieldset class="size"><legend>${x.options[0].name}</legend><div class="chips">${x.options[0].values.map((v,i)=>`<label><input type="radio" name="opt" value="${E(v)}" ${i?'':'checked'}><span class="mono">${E(v)}</span></label>`).join('')}</div></fieldset>`:''}${facts}<div class="buy-go"></div></form>`;
 let api;const f=$('.buy',it),price=$('.price',it),goBox=$('.buy-go',it),block=$('[data-block=item-draw]');if(!x.w)block.remove();
 const upd=()=>{if(!x.w){price.textContent=Kit.money(x.price);goBox.innerHTML=Kit.button(x,'btn wide');return}
  const now=[o.w,o.d,o.h,o.levels].join(),hit=Object.keys(std).find(k=>std[k].join()===now),i=hit&&Kit.item(hit);price.textContent=i?Kit.money(i.price):'Price on request';$('h1',it).textContent=i?i.name:'Tegak in your size';$('.buy>.tag',it).textContent=i?i.status:'Made to order';$('.buy-txt',it).textContent=(i||Kit.item('own-size')).text;
  goBox.innerHTML=(i?Kit.button(i,'btn wide'):`<a class="btn wide" href="${Kit.url('quote')}&${new URLSearchParams({width:o.w/10,depth:o.d/10,height:o.h/10,plates:o.levels,finish:Object.keys(FIN).find(n=>FIN[n]===o.finish)})}">Ask for a price</a>`)+`<a class="go" href="${Kit.url('visit')}"><span>See it in the workshop</span>${AR}</a>`;
  $('[data-dims]').textContent=`${o.w} x ${o.d} x ${o.h} mm, ${o.levels} plates`;$('[data-itemdraw]').innerHTML=drawing('rack',{w:o.w,d:o.d,h:o.h,n:o.levels});api?.set({...o})};
 f.addEventListener('submit',e=>e.preventDefault());f.addEventListener('change',e=>{const n=e.target.name;if(n==='opt')return;o[n]=n==='finish'?e.target.value:+e.target.value;upd()});upd();
 if(x.w)lib().then(R=>{const c=$('canvas',it);api=R.chooser(c,{...o},{still});if(!api)return c.remove();it.classList.add('live');$$('[data-turn]',it).forEach(b=>b.addEventListener('click',()=>api.turn(+b.dataset.turn)))}).catch(()=>$('canvas',it)?.remove())}

/* the size from the item page goes into the request form */
if(Kit.page==='act')for(const [k,v] of Kit.q){const i=$(`.k-form #k-${CSS.escape(k)}`);if(i&&!i.value)i.value=v;for(const r of $$(`.k-form input[type=radio][name="${CSS.escape(k)}"]`))if(r.value===v)r.checked=true}

/* the film */
const film=$('[data-film]');if(film){const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();lib().then(R=>{if(!R.assembly(film,{still}))throw 0}).catch(()=>{film.outerHTML='<img src="photos/part-table.webp" alt="The finished side table">'})},{rootMargin:'900px'});o.observe(film)}

/* words that rise */
const cut=e=>{const t=e.textContent.trim().replace(/\s+/g,' ');let i=0;e.setAttribute('aria-label',t);e.innerHTML=`<span aria-hidden="true">${t.split(' ').map(w=>`<span class="w">${[...w].map(c=>`<span class="c"><span style="--i:${i++}">${E(c)}</span></span>`).join('')}</span>`).join(' ')}</span>`};
for(const e of $$('.letters')){cut(e);e.addEventListener('kit:text',()=>{cut(e);e.classList.add('in')})}
const inLines=p=>{if(p.children.length)return;const t=p.textContent.trim().replace(/\s+/g,' ');p.innerHTML=t.split(' ').map(w=>`<span>${E(w)}</span>`).join(' ');const L=[];let y=null;for(const s of p.children){const r=s.offsetTop;if(y===null||Math.abs(r-y)>4){L.push([]);y=r}L.at(-1).push(s.textContent)}p.innerHTML=L.map((l,i)=>`<span class="ln"><span style="--i:${i}">${E(l.join(' '))} </span></span>`).join('');p.classList.add('cut');p.offsetWidth;p.classList.add('in');setTimeout(()=>{if(p.classList.contains('cut')){p.textContent=t;p.classList.remove('cut')}},900+L.length*70)};
if(still)$$('.letters,.lines,.rows').forEach(e=>e.classList.add('in'));
else{root.classList.add('moves');const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){io.unobserve(e.target);if(e.target.matches('.lines')){e.target.classList.add('in');if(!root.classList.contains('k-edit'))inLines(e.target)}else e.target.classList.add('in')}},{rootMargin:'20000px 0px -12% 0px'});
 const first=!Kit.q.has('original')&&!sessionStorage.getItem('nalar-ref-one-good-shelf-seen');let wait=0;
 if(!Kit.q.has('original')){const l=document.createElement('div');l.className='load'+(first?' full':'');l.setAttribute('aria-hidden','true');l.innerHTML=`<div class="load-mark"><span>${LOGO}<b>Nalar</b></span><span class="on">${LOGO}<b>Nalar</b></span></div><p>Loading</p><i></i>`;document.body.append(l);wait=first?1500:120;setTimeout(()=>l.classList.add('go'),wait);setTimeout(()=>l.remove(),wait+1000);try{sessionStorage.setItem('nalar-ref-one-good-shelf-seen',1)}catch{}}
 setTimeout(()=>$$('.letters,.lines,.rows').forEach(e=>io.observe(e)),wait+250)}

/* a photo the owner chose replaces the phone version too */
const srcs=$$('picture source').map(s=>[s,s.srcset,s.parentElement.querySelector('img'),s.parentElement.querySelector('img').getAttribute('src')]),swap=()=>{for(const [s,a,i,o] of srcs)s.srcset=i.getAttribute('src')===o?a:i.src};for(const [,,i] of srcs)new MutationObserver(swap).observe(i,{attributes:true,attributeFilter:['src']});swap();

/* photos drift, the header hides on the way down and takes the colour of the section under it */
const para=$$('.para');let y0=scrollY,busy=false;const tick=()=>{busy=false;const y=scrollY,vh=innerHeight;
 if(!still)for(const p of para){const r=p.closest('.hero-pic,figure').getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)continue;const k=(r.top+r.height/2-vh/2)/(vh/2+r.height/2);p.style.transform=`translate3d(0,${(-k*8).toFixed(2)}%,0) scale(1.18)`}
 const top=y<60;nav.classList.toggle('top',top);if(Math.abs(y-y0)>4||top){nav.classList.toggle('away',!top&&y>y0&&!nav.contains(document.activeElement));y0=y}
 const b=$$('[data-block]').find(b=>{const r=b.getBoundingClientRect();return !b.hidden&&r.height&&r.top<=36&&r.bottom>36});const glass=b&&top&&b.dataset.block==='hero'&&b.dataset.layout==='original'&&innerWidth>767;nav.classList.toggle('glass',!!glass);
 const c=b&&getComputedStyle(b),clear=!c||/rgba\(.*, 0\)|transparent/.test(c.backgroundColor)||b.dataset.block==='hero'&&b.dataset.layout!=='split';nav.style.setProperty('--nb',clear?'var(--bg)':c.backgroundColor);nav.style.setProperty('--nf',clear?'var(--fg)':c.color)};
const ask=()=>{if(!busy){busy=true;requestAnimationFrame(tick)}};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);for(const n of ['kit:layout','kit:paint'])document.addEventListener(n,()=>setTimeout(ask,20));tick();
nav.addEventListener('focusin',()=>nav.classList.remove('away'));
};
