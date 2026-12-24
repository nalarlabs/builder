import { parseOwnKey, str, withLayout, type Product } from '@store/schema'
import { useStore, useStoreT, type SectionProps, type StoreCtx } from '../context'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Txt'
import { ChatHint, ChatLink, Icon, Img, Photo, Price, ProductImg, useHasPic, useImgMark, useShows } from '../parts'

/** Longer words get a smaller step, so a heading always fits its box (Thai included). */
export const wordsSize = (s: string) => {
  const longest = Math.max(0, ...s.split(/\s+/).map((w) => w.length))
  const n = Math.max(s.length, longest * 1.6)
  return n <= 12 ? 'xl' : n <= 24 ? 'l' : n <= 44 ? 'm' : 's'
}
/** The hero that carries the page's only <h1>: the first one a reader sees words in. */
export const mainHero = (ctx: StoreCtx) => ctx.doc.sections.find((s) => s.type === 'hero' && !s.hidden && (ctx.mode === 'edit' || str(s.props.heading).trim()))

export function Hero({ section }: SectionProps) {
  const ctx = useStore()
  const t = useStoreT()
  const has = useHasPic()
  const mark = useImgMark()
  const shows = useShows()
  const p = section.props
  const v = withLayout(section).variant
  const edit = ctx.mode === 'edit'
  const main = mainHero(ctx)
  const first = (ctx.doc.sections.find((s) => s.type === 'hero' && !s.hidden)?.id ?? section.id) === section.id
  const products = ctx.products
  const prod = products.find((x) => x.id === p.productId) ?? products[0]
  const hasPhoto = has(p.image)
  const showPhoto = hasPhoto || edit // a buyer never sees an empty photo box
  const photo = (cls: string, sizes: string, ratio?: string) => <Img k={p.image} ratio={ratio} className={cls} rounded={false} sizes={sizes} eager={first} mark={mark('image')} />

  const len = str(p.heading).length
  const heading = <Txt s={section} field="heading" as={main?.id === section.id ? 'h1' : 'h2'} className={`sf-h sf-display ${len > 70 ? 'long2' : len > 40 ? 'long' : ''}`} />
  const para = <Txt s={section} field="text" as="p" className="sf-hero-p" />
  const to = v === 'product-spotlight' && prod ? ctx.href({ to: 'product', product: prod })
    : shows('product-grid') ? ctx.href({ to: 'anchor', id: 'product-grid' }) : ctx.href({ to: 'products' })
  const actions = (
    <>
      <div className="sf-actions">
        {(str(p.buttonLabel).trim() || edit) && <a className="sf-btn" href={to}><Txt s={section} field="buttonLabel" /></a>}
        {(str(p.button2Label).trim() || edit) && <ChatLink className="sf-btn2"><Icon name="chat" size={18} /><Txt s={section} field="button2Label" /></ChatLink>}
      </div>
      <ChatHint />
    </>
  )
  const text = (
    <div className="sf-hero-text">
      {heading}
      {para}
      {v === 'product-spotlight' && prod && <p className="sf-spot-price"><Price product={prod} big /></p>}
      {actions}
    </div>
  )
  const shell = (children: React.ReactNode) => <SectionShell section={section} className="sf-hero">{children}</SectionShell>

  if (v === 'cover') {
    // A tall phone photo is shown whole on a laptop, over a soft blurred copy of itself.
    const size = parseOwnKey(p.image)
    const tall = hasPhoto && (size ? size.height > size.width : str(p.image).startsWith('photo:')) // our stand-in photos are all tall here
    return shell(
      <div className={`hv-cover ${showPhoto ? '' : 'bare'} ${hasPhoto ? '' : 'empty'} ${tall ? 'tall' : ''}`}>
        {showPhoto && (
          <div className="hv-cover-media" {...mark('image')}>
            {tall && <img className="hv-cover-blur" src={ctx.img(p.image as string, 320)} alt="" aria-hidden="true" />}
            {hasPhoto ? <Photo k={p.image as string} sizes="100vw" eager={first} className="hv-cover-photo" /> : <div className="hv-cover-photo"><Img k={p.image} className="fill" rounded={false} /></div>}
          </div>
        )}
        <div className="hv-cover-fade"><div className="hv-cover-in sf-container">{text}</div></div>
      </div>,
    )
  }
  if (v === 'half') {
    return shell(
      <div className={`hv-half ${showPhoto ? '' : 'bare'}`}>
        {showPhoto && <div className="hv-half-photo">{photo('fill', '(max-width: 1023px) 100vw, 50vw')}</div>}
        <div className="hv-half-text">{text}</div>
      </div>,
    )
  }
  if (v === 'frame') {
    return shell(
      <div className={`hv-frame sf-container ${showPhoto ? '' : 'bare'}`}>
        {text}
        {showPhoto && <div className="hv-frame-mat">{photo('', '(max-width: 767px) 70vw, 420px', '4:5')}</div>}
      </div>,
    )
  }
  if (v === 'shelf') {
    // Products with a photo first; one without shows the first letter of its name, in the editor and live alike.
    const seen = (x: Product) => Number(has(x.photos[0]))
    const shown = [...products].sort((a, b) => seen(b) - seen(a)).slice(0, 4)
    return shell(
      <div className={`hv-shelf ${shown.length === 1 || shown.length === 2 ? 'one' : ''} ${shown.length || edit ? '' : 'bare'}`}>
        <div className="sf-container hv-shelf-top">{text}</div>
        {(shown.length > 0 || edit) && (
          <div className={`hv-shelf-row n${shown.length || 3}`}>
            {shown.map((x) => (
              <a key={x.id} className="hv-shelf-item" href={ctx.href({ to: 'product', product: x })}>
                <ProductImg product={x} ratio="4:5" rounded={false} sizes="(max-width: 767px) 45vw, 280px" eager={first} />
                <span className="hv-shelf-name">{x.name}</span>
                <Price product={x} />
              </a>
            ))}
            {!shown.length && [0, 1, 2].map((i) => <div key={i} className="hv-shelf-item"><Img k="" ratio="4:5" rounded={false} note={t('sf_addYourProduct')} /></div>)}
          </div>
        )}
      </div>,
    )
  }
  if (v === 'words') {
    return shell(
      <div className={`hv-words s-${wordsSize(str(p.heading))}`}>
        <div className="sf-container">
          {heading}
          <div className={`hv-words-body ${showPhoto ? '' : 'bare'}`}>
            <div className="hv-words-foot">{para}<div>{actions}</div></div>
            {showPhoto && <div className="hv-words-strip">{photo('fill', '(max-width: 767px) 100vw, 50vw')}</div>}
          </div>
        </div>
      </div>,
    )
  }
  // One product: round photo with a name tag, its price in the text. No photo anywhere: buyers see the words alone.
  const pic = !!prod && has(prod.photos[0])
  const spot = edit || pic || hasPhoto
  const own = !prod || (hasPhoto && !pic) // the hero's own photo stands in
  return shell(
    <div className={`sf-container sf-pad sf-hero-split ${spot ? '' : 'bare'}`}>
      {text}
      {spot && (
        <div className="sf-spot">
          <div className="sf-spot-disc">
            {own || !prod
              ? photo('round', '(max-width: 767px) 78vw, 460px', '1:1')
              : <ProductImg product={prod} ratio="1:1" className="round" rounded={false} sizes="(max-width: 767px) 78vw, 460px" eager={first} />}
          </div>
          {prod && <span className="sf-spot-tag">{prod.name}</span>}
        </div>
      )}
    </div>,
  )
}
