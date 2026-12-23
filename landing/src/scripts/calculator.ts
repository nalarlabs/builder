import type { Category, Country, Marketplace } from '../data/fees'
import type { CalcCopy } from '../i18n/types'
import { estimate, hasSchedule } from '../lib/calc'
import { count, readAmount, readPercent, type Lang } from '../lib/numbers'
import { EXAMPLE_PRICE, marketplaceName, sourceLinks, view } from '../lib/view'

const root = document.querySelector<HTMLElement>('[data-calc]')!
const form = root.querySelector('form')!
const lang = root.dataset.lang as Lang
const t: CalcCopy = JSON.parse(document.getElementById('calc-copy')!.textContent!)
const part = (name: string) => root.querySelector<HTMLElement>(`[data-${name}]`)!
const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement
const text = (name: string) => field(name).value

const el = (tag: string, content: string, ...children: Node[]) => {
  const node = document.createElement(tag)
  node.append(content, ...children)
  return node
}

const row = (r: { label: string; how: string; amount: string }) => {
  const head = el('th', r.label, el('small', r.how)) as HTMLTableCellElement
  head.scope = 'row'
  return el('tr', '', head, el('td', r.amount))
}

/** Shows or hides a field's message. An empty field that has not been left yet is not an error. */
function check(name: string, ok: boolean, show = true) {
  const input = field(name)
  const message = document.getElementById(`${input.id}-err`)!
  message.hidden = ok || !show
  if (ok || !show) input.removeAttribute('aria-invalid')
  else input.setAttribute('aria-invalid', 'true')
  return ok
}

let spokenTimer = 0
function update() {
  const country = text('country') as Country
  const marketplace = text('marketplace') as Marketplace
  const known = hasSchedule(country, marketplace)
  const category = known ? (text('category') as Category | 'own') : 'own'
  const own = category === 'own'
  part('unconfirmed').hidden = known
  part('category').hidden = !known
  part('own').hidden = !own

  const price = readAmount(text('price'))
  const orders = readAmount(text('orders'))
  const ownRate = readPercent(text('ownRate'))
  const extraRate = text('extraRate').trim() === '' ? 0 : readPercent(text('extraRate'))
  const inRange = (n: number | null) => n !== null && n <= 100
  const ok = [
    check('price', price !== null && price >= 1 && price <= 1e8),
    check('orders', orders !== null && Number.isInteger(orders) && orders >= 1 && orders <= 1e5),
    check('extraRate', inRange(extraRate)),
    !own || check('ownRate', inRange(ownRate), text('ownRate').trim() !== ''),
  ].every(Boolean)

  part('workings').hidden = !ok
  part('sources-box').hidden = own
  let spoken = ''
  if (ok) {
    const input = { country, marketplace, category, price: price!, orders: orders!, ownRate: ownRate ?? 0, extraRate: extraRate! }
    const v = view(estimate(input), input, lang, t)
    part('total').textContent = v.total
    part('running').textContent = v.total
    root.querySelector('.slip')!.toggleAttribute('data-long', v.total.length > 11)
    part('share').textContent = v.share
    part('sales').textContent = v.sales
    part('sum').textContent = v.total
    part('rows').replaceChildren(...v.rows.map((r) => row(r)))
    part('notes').replaceChildren(...v.notes.map((n) => el('li', n)))
    spoken = v.spoken
  } else {
    part('total').textContent = '–'
    part('running').textContent = '–'
    part('share').textContent = own && text('ownRate').trim() === '' ? t.needRate : t.fixField
  }
  part('sources').replaceChildren(...sourceLinks(marketplace, country, t).map((s) => {
    const a = el('a', s.label) as HTMLAnchorElement
    a.href = s.url
    a.rel = 'noreferrer'
    return el('li', '', a)
  }))
  // Read the new total out once the seller stops typing, not on every key.
  clearTimeout(spokenTimer)
  spokenTimer = window.setTimeout(() => { part('spoken').textContent = spoken }, 700)
}

function changeCountry() {
  const country = text('country') as Country
  part('currency').textContent = country === 'TH' ? '฿' : 'Rp'
  field('price').value = count(EXAMPLE_PRICE[country], lang) // the old price was in the other currency
  root.querySelectorAll<HTMLElement>('[data-market]').forEach((s) => {
    s.textContent = marketplaceName(s.dataset.market as Marketplace, country, t)
  })
}

form.addEventListener('submit', (e) => e.preventDefault())
form.addEventListener('input', (e) => {
  if ((e.target as HTMLInputElement).name === 'country') changeCountry()
  update()
})
// Browsers may bring back old field values after "Back"; make the result match them.
const country = text('country') as Country
part('currency').textContent = country === 'TH' ? '฿' : 'Rp'
update()
