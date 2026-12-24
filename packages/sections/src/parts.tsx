// Small pieces shared by sections and pages: icons, pictures, prices, the chat button and the option picker.
import type { ReactNode } from 'react'
import { chatTakesMessage, chatUrl, fromPrice, hasContent, isBlank, isPlaceholder, money, ownPages, pageReady, parseOwnKey, singlePrice, str, variantKeys, variantPrice, widthsFor, type Product, type Section } from '@store/schema'
import { useStore, useStoreT } from './context'
import { ANCHORS } from './SectionShell'

const P: Record<string, string> = {
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  chat: 'M4 5h16v11H9l-4 4v-4H4z',
  down: 'M6 9l6 6 6-6',
  left: 'M15 6l-6 6 6 6',
  right: 'M9 6l6 6-6 6',
  plus: 'M12 5v14M5 12h14',
  check: 'M5 12.5l4.5 4.5L19 7',
  truck: 'M3 6h11v10H3zM14 9h4l3 3v4h-7M7 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm10 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z',
  leaf: 'M5 19C5 10 10 5 19 5c0 9-5 14-14 14zM5 19l8-8',
  heart: 'M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z',
  gift: 'M4 9h16v4H4zM6 13v7h12v-7M12 9v11M12 9c-3 0-4-4-1-4 2 0 1 4 1 4zm0 0c3 0 4-4 1-4-2 0-1 4-1 4z',
  shield: 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z M9 12l2 2 4-4',
  star: 'M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  pin: 'M12 21s6-5.5 6-10a6 6 0 00-12 0c0 4.5 6 10 6 10zM12 13a2 2 0 100-4 2 2 0 000 4z',
  shop: 'M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9c0 2 3 2 4 0 1 2 3 2 4 0 1 2 3 2 4 0 1 2 4 2 4 0',
  image: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M9 10a1 1 0 100-2 1 1 0 000 2z',
}
export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg className="sf-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={P[name] ?? P.check} />
    </svg>
  )
}

/** Is there a picture to draw for this key? */
export function useHasPic() {
  const ctx = useStore()
  return (k: unknown): k is string => !isPlaceholder(k) && !!ctx.img(k as string, 320)
}

export function Photo({ k, sizes, alt = '', eager, className = 'sf-photo' }: { k: string; sizes: string; alt?: string; eager?: boolean; className?: string }) {
  const ctx = useStore()
  const own = parseOwnKey(k)
  // drawn pictures: two sizes, and the big one is as wide as it was drawn
  const art = !own && !k.startsWith('photo:')
  const widths = own ? widthsFor(own.width) : art ? [640, k.startsWith('hero-') ? 1440 : 960] : []
  const src = ctx.img(k, own ? widths.find((w) => w >= 640) ?? widths[widths.length - 1] : 1080)
  if (!src) return null
  return (
    <img className={className} src={src} alt={alt} sizes={widths.length ? sizes : undefined} srcSet={widths.length ? widths.map((w) => `${ctx.img(k, w)} ${w}w`).join(', ') : undefined}
      width={own?.width} height={own?.height} decoding="async" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />
  )
}

/** The mark the editor needs on a picture it can change. Buyers get none. */
export function useImgMark() {
  const edit = useStore().mode === 'edit'
  return (field: 'image' | 'logo', itemId?: string) => (edit ? { 'data-img-field': field, 'data-item-id': itemId } : {})
}

/** Edit mode: marks what belongs to a product, so a tap there leads to Products. '' = an empty place for one. */
export function useProductMark() {
  const edit = useStore().mode === 'edit'
  return (p?: Product) => (edit ? { 'data-product-id': p?.id ?? '' } : {})
}

/** First letter for tiles without a photo. Thai words can start with a vowel sign; the consonant after it reads better. */
export const firstLetter = (s?: string) => [...(s ?? '').trim().replace(/^[เแโใไ]/, '')][0]?.toUpperCase() ?? ''

interface ImgProps { k: unknown; ratio?: string; className?: string; rounded?: boolean; name?: string; note?: string; alt?: string; sizes?: string; eager?: boolean; mark?: object }

/** A picture in its frame, or a plain tile in the shop's colour: the first letter of the name, else a note for the seller. */
export function Img({ k, ratio, className = '', rounded = true, name, note, alt, sizes = '(max-width: 767px) 100vw, 600px', eager, mark }: ImgProps) {
  const ctx = useStore()
  const t = useStoreT()
  const has = useHasPic()
  const style = ratio ? { aspectRatio: ratio.replace(':', '/') } : undefined
  const cls = `sf-img ${rounded ? '' : 'sq'} ${className}`
  if (has(k)) return <div className={cls} style={style} {...mark}><Photo k={k} sizes={sizes} alt={alt} eager={eager} /></div>
  const hint = note ?? (ctx.mode === 'edit' ? t('sf_addPhoto') : undefined)
  return (
    <div className={`${cls} sf-ph`} style={style} {...mark} aria-hidden="true">
      {firstLetter(name) ? <span className="sf-ph-l">{firstLetter(name)}</span> : <><Icon name="image" size={32} />{hint && <span className="sf-ph-note">{hint}</span>}</>}
    </div>
  )
}

export function ProductImg({ product, photo = 0, ...rest }: Omit<ImgProps, 'k' | 'name'> & { product: Product; photo?: number }) {
  return <Img k={product.photos[photo] ?? product.photos[0]} name={product.name} alt={product.name} mark={useProductMark()(product)} {...rest} />
}

/** "From ฿120" when option prices differ, unless one option is chosen. */
export function Price({ product, big, variant }: { product: Product; big?: boolean; variant?: string }) {
  const { currency } = useStore()
  const t = useStoreT(), mark = useProductMark()
  const from = fromPrice(product)
  const price = variant === undefined ? singlePrice(product) : variantPrice(product, variant)
  const sale = from === null && !!product.compareAt && product.compareAt > price
  return (
    <span className={`sf-price ${big ? 'big' : ''}`} {...mark(product)}>
      <b className={sale ? 'sale' : undefined} data-price={variant === undefined ? undefined : ''}>{variant === undefined && from !== null ? t('sf_from', { price: money(from, currency) }) : money(price, currency)}</b>
      {sale ? <s>{money(product.compareAt!, currency)}</s> : null}
    </span>
  )
}

export function useChat() {
  const { chat, country } = useStore()
  const t = useStoreT()
  return { chat, label: t(country === 'TH' ? 'sf_orderLine' : 'sf_orderWa'), app: country === 'TH' ? 'LINE' : 'WhatsApp' }
}

/** What the buyer sends about a product: its name, the chosen option and the link. */
export function useProductMessage() {
  const ctx = useStore()
  const t = useStoreT()
  return (p: Product, option?: string) => t(option ? 'sf_chat_msg_opt' : 'sf_chat_msg', { name: p.name, option: option ?? '', link: ctx.shareUrl(p) })
}

/**
 * Opens the seller's LINE or WhatsApp. A personal LINE ID can't receive typed text, so the message rides on data-copy.
 * Without a chat handle buyers get nothing; the editor keeps the button so its words can still be changed.
 */
export function ChatLink({ message, className, label, title, children }: { message?: string; className: string; label?: string; title?: string; children: ReactNode }) {
  const { chat, mode } = useStore()
  const t = useStoreT()
  if (!chat) return mode === 'edit' ? <a className={className} aria-label={label} title={title}>{children}</a> : null
  const typed = chatTakesMessage(chat)
  const copy = !typed && message ? message : undefined
  return (
    <>
      <a className={className} href={chatUrl(chat, message)} target="_blank" rel="noopener" aria-label={label} title={title}
        data-chat="" data-chat-base={typed && message ? chatUrl(chat, 'x').slice(0, -1) : undefined} data-copy={copy}>{children}</a>
      {copy && <span className="sf-copynote" aria-live="polite" data-text={t('sf_chat_copied')} />}
    </>
  )
}

/** Edit mode only: why buyers see no chat button. */
export function ChatHint() {
  const { chat, mode, country } = useStore()
  const t = useStoreT()
  if (mode !== 'edit' || chat) return null
  return <p className="sf-hint">{t(country === 'TH' ? 'sf_hint_line' : 'sf_hint_wa')}</p>
}

/** Option pills, the chosen option's price and the chat button. enhance() reads the JSON when the buyer picks another. */
export function BuyBox({ product, id, showPrice }: { product: Product; id: string; showPrice?: boolean }) {
  const { currency, mode } = useStore()
  const t = useStoreT()
  const { label } = useChat()
  const message = useProductMessage()
  const options = (product.options ?? []).filter((o) => o.values.length)
  const keys = variantKeys(product.options)
  const out = (k: string) => !!product.soldOut || !!product.soldOutVariants?.includes(k)
  const start = keys.length ? keys.find((k) => !out(k)) ?? keys[0] : undefined
  // the chosen value of each option, read back from the key (values may themselves hold " / ")
  let left = start ?? ''
  const chosen = options.map((o) => { const v = o.values.find((x) => left === x || left.startsWith(x + ' / ')) ?? o.values[0]; left = left.slice(v.length + 3); return v })
  const gone = !!product.soldOut || (!!start && out(start))
  const data = Object.fromEntries(keys.map((k) => [k, { price: money(variantPrice(product, k), currency), ...(out(k) ? { out: true } : {}), msg: message(product, k) }]))
  return (
    <div className="sf-buybox" data-buybox="">
      {showPrice && <Price product={product} big variant={start ?? ''} />}
      {options.map((o, i) => (
        <fieldset key={i} className="sf-opt">
          <legend className="sf-label">{o.name}</legend>
          <div className="sf-pills">
            {o.values.map((v) => (
              <label key={v} className="sf-pill"><input type="radio" name={`${id}-${product.id}-${i}`} value={v} defaultChecked={chosen[i] === v} /><span>{v}</span></label>
            ))}
          </div>
        </fieldset>
      ))}
      {!product.soldOut && (
        <div className="sf-buy" data-buy="" hidden={gone}>
          <ChatLink className="sf-btn" message={message(product, start)}><Icon name="chat" size={18} />{label}</ChatLink>
        </div>
      )}
      <p className="sf-soldout" data-out="" role="status" hidden={!gone}>{t('sf_soldOut')}</p>
      <ChatHint />
      {keys.length > 0 && mode !== 'edit' && <script type="application/json" data-variants="" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />}
    </div>
  )
}

export function Stars({ n = 5 }: { n?: number }) {
  return (
    <span className="sf-stars" role="img" aria-label={`${n}/5`}>
      {Array.from({ length: n }, (_, i) => <Icon key={i} name="star" size={16} />)}
    </span>
  )
}

/** No visible product yet. Editor: "Add your product" places. Buyers: one calm line, never made-up products. */
export function EmptyProducts() {
  const ctx = useStore()
  const t = useStoreT(), mark = useProductMark()
  if (ctx.mode !== 'edit') return <div className="sf-soon"><b>{t('sf_soon_title')}</b><p>{t('sf_soon_text')}</p></div>
  return [0, 1, 2].map((i) => (
    <div key={i} className="sf-empty-card" {...mark()}>
      <div className="sf-empty-media"><Icon name="plus" size={28} /></div>
      <p>{t('sf_addYourProduct')}</p>
    </div>
  ))
}

/** Is there a section of this type that a link can jump to? */
export function useShows() {
  const { doc, mode } = useStore()
  return (type: string) => doc.sections.some((s: Section) => s.type === type && !s.hidden && (mode === 'edit' || hasContent(s)))
}

/** Menu entries whose target section exists (no "Questions" link without an FAQ), then the pages the seller added. `key` tells them apart. */
export function useMenuLinks(): { label: string; href: string; key: string }[] {
  const ctx = useStore()
  const shows = useShows()
  const menu = ctx.doc.sections.find((s) => s.type === 'header')?.props.menu
  const fixed = (Array.isArray(menu) ? menu : []).flatMap((label, index) => {
    const id = (ANCHORS[index] ?? 'product-grid') as 'product-grid' | 'image-with-text' | 'faq'
    return !isBlank(label) && shows(id) ? [{ label: str(label), href: ctx.href({ to: 'anchor', id }), key: String(index) }] : []
  })
  const own = ownPages(ctx.doc).filter((p) => !p.hidden && !p.noMenu && (ctx.mode === 'edit' || pageReady(p)))
  return [...fixed, ...own.map((p) => ({ label: p.title, href: ctx.href({ to: 'page', page: p }), key: p.id }))]
}
