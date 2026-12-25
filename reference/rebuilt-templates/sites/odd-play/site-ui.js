// Motion and drawn lists for this look: colour cards that turn into photos, filters, the big name that rolls in, characters. The kit does colours, layouts, words and forms.
(()=>{const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],Q=new URLSearchParams(location.search);let K,S;
const goods=()=>S.items.filter(i=>i.kind!=='session'),up=s=>s[0].toUpperCase()+s.slice(1);
const plus='<svg viewBox="0 0 8 8" aria-hidden="true"><path d="M0 4h8M4 0v8"/></svg>';
/* ---------- products ---------- */
const second=it=>it.more?`<img class="b" src="${it.more}" alt="" loading="lazy">`:'';
const card=it=>`<article class="card${it.soldOut?" sold":""}"><div class="im"><a href="item.html?id=${it.id}" tabindex="-1" aria-hidden="true"><img class="a" src="${it.img}" alt="${K.esc(it.name)}">${second(it)}</a>${it.soldOut?'<span class="tag">Sold out</span>':''}${K.button(it,'btn')}</div><div class="cap"><h2 class="name"><a href="item.html?id=${it.id}">${K.esc(it.name)}</a></h2><p class="say">${K.esc(it.text)}</p><p class="price">${K.money(it.price)}</p>${K.button(it,'btn row-btn')}</div></article>`;
function shop(){const row=$('[data-grid]'),f=$('[data-filters]');if(!row)return;let on=S.kinds.some(k=>k[0]===Q.get('kind'))?Q.get('kind'):'all';
 const draw=()=>{row.innerHTML=goods().filter(i=>on==='all'||i.kind===on).map(card).join('')};
 if(f){f.innerHTML=S.kinds.map(([k,n])=>`<li><button type="button" class="pill" data-k="${k}">${K.esc(n)}</button></li>`).join('');const mark=()=>{for(const b of $$('button',f)){const y=b.dataset.k===on;b.classList.toggle('on',y);b.setAttribute('aria-pressed',y)}};mark();
  f.onclick=e=>{const b=e.target.closest('button');if(!b||b.dataset.k===on)return;on=b.dataset.k;mark();draw();const u=new URL(location);on==='all'?u.searchParams.delete('kind'):u.searchParams.set('kind',on);history.replaceState(null,'',u)}}
 draw()}
function also(){const row=$('[data-also]');if(!row)return;const id=Q.get('id')||goods()[0].id;const L=goods(),i=Math.max(0,L.findIndex(x=>x.id===id));row.innerHTML=[9,7,2,12,4].map(n=>L[(i+n)%L.length]).filter(x=>x.id!==id).slice(0,4).map(card).join('')}
function product(){const el=$('[data-item]');if(!el)return;const it=K.item(Q.get('id'))||goods()[0],a=K.actOf(it),z=it.zoom||[50,50,1.6];document.title=it.name+' | '+S.name;
 const pics=[[it.img],...(it.more?[[it.more]]:[]),[it.img,z],...(it.more?[]:[[it.img,[100-z[0],100-z[1]>70?70:z[1]+18,1.9]]])];const picks=(it.options||[]).map(o=>o.values[0]);
 el.innerHTML=`<div class="shots" aria-label="Photos">${pics.map(([s,z],i)=>`<figure class="${i?'':'on'}"><img src="${s}" alt="${i?'':K.esc(it.name)}" ${z?`style="transform:scale(${z[2]});transform-origin:${z[0]}% ${z[1]}%"`:''}></figure>`).join('')}${it.soldOut?'<span class="tag">Sold out</span>':''}<button type="button" class="half" data-go="-1" aria-label="Photo before"></button><button type="button" class="half next" data-go="1" aria-label="Next photo"></button><div class="dots">${pics.map((_,i)=>`<button type="button" data-dot="${i}" class="${i?'':'on'}" aria-label="Photo ${i+1}"></button>`).join('')}</div></div>
 <div class="buy"><div><h1>${K.esc(it.name)}</h1><p class="cost">${K.money(it.price)}</p><p class="text">${K.esc(it.text)}</p>
 ${picks.map((v,o)=>`<div class="opts" role="group" aria-label="${K.esc(it.options[o].name)}">${it.options[o].values.map((v,j)=>`<button type="button" data-o="${o}" data-v="${K.esc(v)}" class="${j?'':'on'}" aria-pressed="${!j}">${K.esc(v)}</button>`).join('')}</div>`).join('')}
 ${a==='buy'?`<div class="add"><span class="qty"><button type="button" data-step="-1" aria-label="Less">−</button><input value="1" inputmode="numeric" aria-label="How many"><button type="button" data-step="1" aria-label="More">+</button></span><button type="button" class="put" data-add="${it.id}" data-opt="${K.esc(picks.join(', '))}">Add to cart</button></div>`:`<a class="btn act" href="${K.url(a,it.id)}">${K.esc(K.ACTS[a].item)}</a>`}
 <div class="folds"><details><summary>What it is ${plus}</summary><ul>${it.facts.map(f=>`<li>${K.esc(f)}</li>`).join('')}</ul></details><details><summary>${it.kind==='session'?'Good to know':'Safety'} ${plus}</summary><p>${it.kind==='session'?'Nothing is paid before we confirm the day with you in chat. If the date changes, write to us and we look for another one.':'Sample text. Say here which age it is for, what it is made of and what to watch out for.'}</p></details>${a==='preorder'?`<details><summary>How ordering works ${plus}</summary><p>You send the order, we answer in chat with the price and a date. Nothing is paid before you agree.</p></details>`:''}</div>
 <p class="extra">${it.kind==='session'?'<a data-act="visit">Visit the shop first</a>':`${it.soldOut?'':`<a data-act="quote:${it.id}">Wrap it as a gift</a>`}<a data-act="trade:${it.id}">Order for a school</a><a data-act="visit:${it.id}">Try it in the shop</a>`}</p></div></div>`;
 let n=0;const go=i=>{n=(i+pics.length)%pics.length;$$('figure',el).forEach((f,j)=>f.classList.toggle('on',j===n));$$('[data-dot]',el).forEach((f,j)=>f.classList.toggle('on',j===n))};
 const sync=()=>{const b=$('.put',el);if(b){b.dataset.n=Math.max(1,parseInt($('.qty input',el).value)||1);b.dataset.opt=picks.join(', ')}$('.cost',el).textContent=K.money(K.priceOf(it,picks.join(', ')))};
 document.addEventListener('click',e=>{const t=e.target.closest('[data-go],[data-dot],[data-o],[data-step]');if(!t||!el.contains(t))return;if(t.dataset.go)go(n+ +t.dataset.go);if(t.dataset.dot)go(+t.dataset.dot);if(t.dataset.o){picks[+t.dataset.o]=t.dataset.v;for(const b of $$(`[data-o="${t.dataset.o}"]`,el)){b.classList.toggle('on',b===t);b.setAttribute('aria-pressed',b===t)}}sync()});
 el.addEventListener('input',sync);sync()}
/* ---------- sessions, drawings, characters ---------- */
function small(){for(const e of $$('[data-crowd]'))e.innerHTML=DOODLE.crowd();
 for(const e of $$('[data-dood]'))e.innerHTML=DOODLE.svg(e.dataset.dood,{line:+(e.dataset.line||1.9),ground:e.dataset.ground!=='no'});
 const s=$('[data-sessions]');if(s)s.innerHTML=S.items.filter(i=>i.kind==='session').map(i=>`<article><h3>${K.esc(i.name)}</h3><p>${K.esc(i.text)}</p><p class="price">${i.minutes} minutes, ${K.money(i.price)}</p>${K.button(i,'btn')}</article>`).join('')}
function cast(){const el=$('[data-cast]');if(!el)return;el.innerHTML=S.cast.map((c,i)=>`<button type="button" data-c="${i}" style="--h:${c.h};--w:${DOODLES[c.d].w+12}" aria-label="Meet ${K.esc(c.name)}">${DOODLE.svg(c.d,{line:1.7})}<span class="nm">${wobbly(c.name,i*3)}</span></button>`).join('');
 const d=document.createElement('dialog');d.className='who';d.setAttribute('aria-label','Character');const arrow=(w,t,p)=>`<button type="button" class="turn" data-turn="${w}" aria-label="${t}"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="${p}"/></svg></button>`;
 d.innerHTML=`<button type="button" class="shut">Close</button>${arrow(-1,'Character before','M9 2 4 7l5 5')}${arrow(1,'Next character','m5 2 5 5-5 5')}<div class="stage"></div>`;document.body.append(d);const stage=$('.stage',d);let n=0;
 const shut=()=>{if(!d.open||d.classList.contains('bye'))return;if(K.still)return d.close();d.classList.add('bye');setTimeout(()=>{d.classList.remove('bye');d.close()},520)};
 const show=(i,way=0)=>{n=(i+S.cast.length)%S.cast.length;const c=S.cast[n],t=K.item(c.tool);const el=document.createElement('div');el.className='slide';el.innerHTML=`<div class="pic">${DOODLE.svg(c.d,{line:1.5,ground:false})}</div><div class="txt"><h2 class="nm" aria-label="${K.esc(c.name)}">${wobbly(c.name,n*3)}</h2><h3>Say it like this</h3><p>${K.esc(c.say)}</p><h3>So far we know</h3><p>${K.esc(c.know)}</p><h3>Favourite tool</h3><p>${K.esc(t.name)}</p><p><a class="btn" href="item.html?id=${t.id}">See it</a></p></div>`;
  const old=$$('.slide',stage),opt={duration:800,easing:'cubic-bezier(.77,0,.18,1)'};for(const o of old.slice(0,-1))o.remove();const last=old.at(-1);stage.append(el);if(!last)return;if(!way||K.still){last.remove();return}last.inert=true;last.animate([{transform:'none'},{transform:`translateX(${-way*100}%)`}],opt).finished.then(()=>last.remove(),()=>{});el.animate([{transform:`translateX(${way*100}%)`},{transform:'none'}],opt)};
 el.onclick=e=>{const b=e.target.closest('[data-c]');if(b){$('.top').classList.remove('away');show(+b.dataset.c);d.showModal()}};
 d.onclick=e=>{const t=e.target.closest('[data-turn]');if(t)show(n+ +t.dataset.turn,+t.dataset.turn);else if(e.target.closest('.shut')||e.target===d)shut()};
 d.oncancel=e=>{e.preventDefault();shut()};d.onkeydown=e=>{const w={ArrowLeft:-1,ArrowRight:1}[e.key];if(w)show(n+w,w)};
 d.onclose=()=>$(`[data-c="${n}"]`,el)?.focus()}
/* ---------- the opening words arrive one by one ---------- */
const WAIT=[.15,.35,.25,.2,.3];
function words(){for(const h of $$('[data-rise]')){const put=()=>{const t=h.textContent.trim().replace(/\s+/g,' ');h.innerHTML=t.split(' ').map((w,i)=>`<span style="animation-delay:${WAIT[i%5]}s">${K.esc(w)}</span>`).join(' ')};put();h.addEventListener('kit:text',put)}}
/* ---------- hand lettering: every letter has its own tilt, height and size ---------- */
const TILT=[-4,3,-2,4,-3,2,-4,3],LIFT=[.03,-.05,.04,-.02,.06,-.04,.01],SIZE=[.94,1.12,.9,1.06,.86,1.14,1,.92,1.08];
const letters=t=>window.Intl?.Segmenter?[...new Intl.Segmenter().segment(t)].map(x=>x.segment):[...t];
const wobbly=(t,n=0)=>t.trim().split(/\s+/).map(w=>{const L=letters(w);return`<span class="w${L.length>12?' long':''}">${L.map(c=>{const i=n++;return`<i style="--t:${TILT[i%8]}deg;--l:${LIFT[i%7]}em;--z:${SIZE[i%9]}">${K.esc(c)}</i>`}).join('')}</span>`}).join(' ');
function hand(){for(const h of $$('[data-wobbly]')){const put=()=>{const t=h.textContent.trim().replace(/\s+/g,' ');h.innerHTML=wobbly(t);h.setAttribute('aria-label',t)};put();h.addEventListener('kit:text',put)}}
/* ---------- the name, drawn with one thick line ---------- */
const LETTERS=[
 ['n','M-100 118V-118M-100 -8C-96 -150 84 -156 88 -6V66C88 108 108 126 134 110'],
 ['a','M92 0A102 102 0 1 1 92 -.1M94 -112V62C94 106 114 126 142 108'],
 ['l','M-10 34C34 -10 70 -100 56 -166C46 -208 -4 -200 -10 -136V88C-10 148 34 168 76 140'],
 ['a','M96 -86C52 -138 -108 -122 -108 8C-108 132 70 142 96 -8V-112V58C96 104 116 126 144 106'],
 ['r','M-62 118V-118M-62 2C-52 -98 22 -142 92 -92']];
const REST=[[-9,20],[4,8],[-13,8],[8,-2],[-17,0]],START=[1.9,1.16,.68,.32,0],LAST=[2.8,2.8,2.6,2.3,2.35],WOB=[5,3,11,7,9];
// bounces: how high each letter flies, one jump after the other, and how far into the first jump it already is when it rolls in
const JUMPS=[[0,34],[0,70,16],[.3,225,90,26],[0,200,60,14],[.5,230,70,18]],FALL=1500;
const lift=(i,t)=>{if(t<0)return 0;const [part,...H]=JUMPS[i];let u=t+part*Math.sqrt(8*H[0]/FALL);for(const h of H){const T=Math.sqrt(8*h/FALL);if(u<T)return 4*h*u/T*(1-u/T);u-=T}return 0};
function logo(){const box=LETTERS.map(()=>0);let x=0;const NS='http://www.w3.org/2000/svg';const pts=LETTERS.map(([,d])=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);const L=p.getTotalLength(),o=[];for(let i=0;i<=80;i++){const q=p.getPointAtLength(L*i/80);o.push([q.x,q.y])}return o});
 const place=pts.map((o,i)=>{const a=Math.min(...o.map(q=>q[0])),b=Math.max(...o.map(q=>q[0])),lo=Math.max(...o.map(q=>q[1]));const c=x+16-a;x+=b-a+32+(i<4?[18,14,10,30][i]:0);return[c,lo]});return{pts,place,W:x}}
function big(){const L=logo(),H=384;for(const e of $$('[data-logo]'))e.innerHTML=`<svg viewBox="0 0 ${L.W} ${H}" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="32" stroke-linecap="round" stroke-linejoin="round">${LETTERS.map(([,d],i)=>`<path d="${d}" transform="translate(${L.place[i][0]} ${H-16-L.place[i][1]})"/>`).join('')}</g></svg>`;
 const sec=$('[data-block=letters]'),svg=sec&&$('.roll svg',sec);if(!svg)return;const P=$$('path',svg);
 const typed=$('.typed',sec),fit=()=>{if(sec.dataset.layout!=='typed')return;typed.style.fontSize='100px';const w=typed.scrollWidth;typed.style.fontSize=Math.min(700,100*(sec.clientWidth-20)/w)+'px'};
 const at=(i,x,deg,lift)=>{const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);let lo=-1e9;for(const [u,v] of L.pts[i])lo=Math.max(lo,u*s+v*c);P[i].setAttribute('transform',`translate(${x.toFixed(1)} ${(H-16-lo-lift).toFixed(1)}) rotate(${deg.toFixed(2)})`)};
 const straight=()=>P.forEach((_,i)=>at(i,L.place[i][0],0,0));
 // the start times keep neighbours at least one line width apart all the way: change them together.
 // every letter comes in from the left, rolls over its own outline so it always touches the floor, slows down and rocks to a stop
 const frame=t=>P.forEach((_,i)=>{const [deg,dx]=REST[i],to=L.place[i][0]+dx,from=-330,k=Math.min(1,Math.max(0,(t-START[i])/LAST[i])),e=1-(1-k)**2.3,x=from+(to-from)*e,after=Math.max(0,t-START[i]-LAST[i]*.8),rock=WOB[i]*Math.exp(-after*2.6)*Math.sin(after*7.5);
  at(i,x,deg-(to-x)/138*57.3+rock,lift(i,t-START[i]))});
  const rolls=()=>sec.dataset.layout==='original'&&!K.still&&matchMedia('(min-width:1025px)').matches&&/index|info/.test(K.page);let played=0,run=0;
 const play=()=>{played=1;const id=++run,t0=performance.now(),go=n=>{if(id!==run)return;const t=(n-t0)/1000;frame(t);if(t<7)requestAnimationFrame(go)};requestAnimationFrame(go)};
 const set=()=>{fit();if(!rolls()){run++;straight();return}if(played)frame(9);else frame(0)};
 new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)&&rolls()&&!played)play()},{threshold:.3}).observe($('.roll',sec));
 document.addEventListener('kit:layout',set);document.addEventListener('kit:text',fit);document.addEventListener('kit:paint',()=>setTimeout(fit,400));document.fonts?.ready.then(fit);addEventListener('resize',set);set()}
/* ---------- menu ---------- */
function menu(){const top=$('.top'),m=$('#menu');let last=scrollY;const tick=()=>{const y=scrollY;top.classList.toggle('stuck',y>90);if(Math.abs(y-last)>5||y<90){top.classList.toggle('away',y>last&&y>90&&!top.contains(document.activeElement));last=y}};addEventListener('scroll',tick,{passive:true});tick();top.addEventListener('focusin',()=>top.classList.remove('away'));
 $('[data-open]').onclick=()=>m.showModal();$('[data-shut]').onclick=()=>m.close();m.onclick=e=>{if(e.target.closest('a'))m.close()};
 for(const l of $$('.lang'))l.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(!b)return;l.open=false;K.toast('The shop adds its other language here')});document.addEventListener('click',e=>{for(const l of $$('.lang[open]'))if(!l.contains(e.target))l.open=false})}
function mail(){for(const f of $$('[data-mail]'))f.onsubmit=e=>{e.preventDefault();const i=$('input',f),ok=/.+@.+\..+/.test(i.value);$('.k-err',f).textContent=ok?'':'Write your email address first.';if(ok){i.value='';K.toast('Thank you. This is a sample page, so nothing is sent')}else i.focus()}}
window.ODDPLAY={draw(k){K=k;S=k.S;if(K.still)document.documentElement.classList.add('still');shop();product();also();small();cast();hand();words();menu();mail();big()}}})();
