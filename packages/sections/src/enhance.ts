// The only script a live store runs. Everything here already works without it, only plainer.
const each = (root: ParentNode, sel: string, fn: (el: HTMLElement) => void) =>
  root.querySelectorAll<HTMLElement>(sel).forEach((el) => { if (!el.dataset.on) { el.dataset.on = '1'; fn(el) } })
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function gallery(g: HTMLElement) {
  const track = g.querySelector<HTMLElement>('.sf-pp-track')
  if (!track) return
  const thumbs = [...g.querySelectorAll('.sf-thumb')]
  const arrows = [...g.querySelectorAll<HTMLButtonElement>('[data-gal]')]
  const n = track.children.length
  const at = () => Math.round(track.scrollLeft / (track.clientWidth || 1))
  const go = (i: number) => track.scrollTo({ left: i * track.clientWidth, behavior: still() ? 'auto' : 'smooth' })
  const mark = () => {
    const i = at()
    thumbs.forEach((t, k) => (k === i ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current')))
    arrows.forEach((b) => { b.disabled = +b.dataset.gal! < 0 ? i <= 0 : i >= n - 1 })
  }
  arrows.forEach((b) => { b.hidden = false; b.addEventListener('click', () => go(at() + +b.dataset.gal!)) })
  // a plain #photo-n link would also scroll the whole page
  thumbs.forEach((t, k) => t.addEventListener('click', (e) => { e.preventDefault(); go(k) }))
  track.addEventListener('scroll', mark, { passive: true })
  mark()
}

function menu(d: HTMLElement) {
  const close = () => d.removeAttribute('open')
  d.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) close() })
  d.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); d.querySelector('summary')?.focus() } })
}

function rotate(box: HTMLElement) {
  const items = [...box.children]
  if (items.length < 2 || still()) return
  let i = 0, over = false, focus = false
  box.dataset.rot = ''
  items[0].classList.add('sf-on')
  box.addEventListener('mouseenter', () => { over = true })
  box.addEventListener('mouseleave', () => { over = false })
  box.addEventListener('focusin', () => { focus = true })
  box.addEventListener('focusout', () => { focus = false })
  const timer = setInterval(() => {
    if (!box.isConnected) return clearInterval(timer)
    if (over || focus || still()) return
    items[i].classList.remove('sf-on')
    i = (i + 1) % items.length
    items[i].classList.add('sf-on')
  }, 4000)
}

function buybox(box: HTMLElement) {
  const json = box.querySelector('[data-variants]')
  if (!json) return
  const data: Record<string, { price: string; out?: boolean; msg: string }> = JSON.parse(json.textContent || '{}')
  const pick = () => {
    const v = data[[...box.querySelectorAll<HTMLInputElement>('input:checked')].map((x) => x.value).join(' / ')]
    if (!v) return
    const price = box.querySelector('[data-price]'), buy = box.querySelector<HTMLElement>('[data-buy]'), out = box.querySelector<HTMLElement>('[data-out]')
    if (price) price.textContent = v.price
    if (buy) buy.hidden = !!v.out
    if (out) out.hidden = !v.out
    const a = box.querySelector<HTMLAnchorElement>('[data-chat]')
    if (a?.dataset.chatBase) a.href = a.dataset.chatBase + encodeURIComponent(v.msg)
    if (a?.dataset.copy) a.dataset.copy = v.msg
  }
  box.addEventListener('change', pick)
  pick() // the browser may restore an earlier choice
}

function copy(a: HTMLElement) {
  a.addEventListener('click', () => {
    navigator.clipboard?.writeText(a.dataset.copy!).then(() => {
      const note = a.nextElementSibling as HTMLElement | null
      if (note?.dataset.text) note.textContent = note.dataset.text
    }, () => {})
  })
}

export function enhance(root: ParentNode = document) {
  each(root, '[data-gallery]', gallery)
  each(root, '[data-menu]', menu)
  each(root, '[data-rotate]', rotate)
  each(root, '[data-buybox]', buybox)
  each(root, 'a[data-copy]', copy)
}
