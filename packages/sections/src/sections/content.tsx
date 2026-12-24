// Sections made of the seller's own words and pictures.
import type { CSSProperties } from 'react'
import { completeFaqItems, hasContent, str, withLayout, type Item } from '@store/schema'
import { themeById } from '@store/templates'
import { useStore, useStoreT, type SectionProps } from '../context'
import { SectionShell } from '../SectionShell'
import { Txt } from '../Txt'
import { ChatHint, ChatLink, Icon, Img, Stars, useChat, useHasPic, useImgMark, useShows } from '../parts'

export function TrustStrip({ section }: SectionProps) {
  const { mode, chat } = useStore(), edit = mode === 'edit'
  const compact = withLayout(section).variant === 'compact-bar'
  const items = (section.items ?? []).filter((it) => edit || (str(it.props.title).trim() && (chat || it.props.icon !== 'chat'))) // no chat contact, no promise to chat
  if (!edit && !items.length) return null
  return (
    <SectionShell section={section} className={compact ? 'sf-trust bar' : 'sf-trust'}>
      <div className={`sf-container ${compact ? 'sf-trust-bar' : 'sf-pad sf-trust-row'}`}>
        {items.map((it) => (
          <div key={it.id} className="sf-point" data-item-id={edit ? it.id : undefined}>
            <span className="sf-point-ic"><Icon name={str(it.props.icon)} size={compact ? 18 : 24} /></span>
            <Txt s={section} item={it} field="title" as="p" />
          </div>
        ))}
      </div>
    </SectionShell>
  )
}

/** tiles: photo with the name below · panels: big blocks, name on a solid label · circles: small round photos. */
export function CollectionList({ section }: SectionProps) {
  const ctx = useStore()
  const mark = useImgMark()
  const v = withLayout(section).variant
  const items = section.items ?? []
  const href = ctx.href({ to: 'products' })
  if (ctx.mode !== 'edit' && !items.length) return null
  return (
    <SectionShell section={section} className="sf-col">
      <div className="sf-container sf-pad">
        <Txt s={section} field="heading" as="h2" className="sf-h sf-h2 sf-sec-title" />
        <div className={`sf-cols c-${v} n${items.length}`}>
          {items.map((it) => (
            <div key={it.id} className="sf-coltile" data-item-id={ctx.mode === 'edit' ? it.id : undefined}>
              <a className="sf-coltile-btn" href={href} aria-label={str(it.props.name) || undefined}>
                <Img name={str(it.props.name)} k={it.props.image} ratio={v === 'circles' ? '1:1' : v === 'panels' ? undefined : themeById(ctx.doc.themeId).images.ratios.collection}
                  className={v === 'circles' ? 'round' : v === 'panels' ? 'fill' : ''} rounded={v !== 'circles'} sizes="(max-width: 767px) 40vw, 400px" mark={mark('image', it.id)} />
              </a>
              <Txt s={section} item={it} field="name" as="p" className={`sf-coltile-name ${v === 'panels' ? 'sf-h' : ''}`} />
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  )
}

/**
 * image-left / image-right: photo beside text · overlay: text card on a wide photo · overlap: card hangs over the photo's edge
 * window: photo in an arch · letter: only words, like a note from the shop (photo is a small round one).
 * No photo yet: buyers see the words alone, never an empty box.
 */
export function ImageWithText({ section }: SectionProps) {
  const ctx = useStore()
  const has = useHasPic()
  const mark = useImgMark()
  const shows = useShows()
  const p = section.props
  const edit = ctx.mode === 'edit'
  if (!edit && !hasContent(section)) return null
  const show = has(p.image) || edit
  const v = show ? withLayout(section).variant : 'letter'
  const img = (props: { ratio?: string; className: string; rounded?: boolean }) => <Img k={p.image} mark={mark('image')} {...props} />
  const text = (
    <div className="sf-iwt-text">
      <Txt s={section} field="heading" as="h2" className="sf-h sf-h2" />
      <Txt s={section} field="text" as="p" className="sf-iwt-p" />
      {(str(p.buttonLabel).trim() || edit) && (
        <a className="sf-btn2" href={shows('faq') ? ctx.href({ to: 'anchor', id: 'faq' }) : ctx.href({ to: 'products' })}><Txt s={section} field="buttonLabel" /></a>
      )}
    </div>
  )
  return (
    <SectionShell section={{ ...section, variant: v }} className="sf-iwt">
      {v === 'overlay' ? (
        <div className="sf-iwt-over">
          <div className="sf-iwt-bg">{img({ className: 'fill', rounded: false })}</div>
          <div className="sf-container sf-iwt-over-in"><div className="sf-iwt-card">{text}</div></div>
        </div>
      ) : v === 'overlap' ? (
        <div className="sf-container sf-pad sf-iwt-lap">{img({ ratio: '5:4', className: 'sf-iwt-img' })}<div className="sf-iwt-card solid">{text}</div></div>
      ) : v === 'window' ? (
        <div className="sf-container sf-pad sf-iwt-win">{img({ ratio: '3:4', className: 'sf-iwt-arch', rounded: false })}{text}</div>
      ) : v === 'letter' ? (
        <div className="sf-container sf-pad sf-iwt-letter">{text}<div className="sf-iwt-sign">{show && img({ ratio: '1:1', className: 'round', rounded: false })}<span className="sf-h">{ctx.doc.name}</span></div></div>
      ) : (
        <div className={`sf-container sf-pad sf-iwt-in ${v === 'image-right' ? 'right' : ''}`}>{img({ ratio: '6:5', className: 'sf-iwt-img' })}{text}</div>
      )}
    </SectionShell>
  )
}

/** cards: two columns · quote-single: one large quote, swipe for the next · carousel: a row you swipe. */
export function Testimonials({ section }: SectionProps) {
  const edit = useStore().mode === 'edit'
  const items = (section.items ?? []).filter((it) => edit || str(it.props.quote).trim())
  if (!edit && !items.length) return null
  const v = withLayout(section).variant
  const card = (it: Item) => (
    <figure key={it.id} className={`sf-quote ${v === 'quote-single' ? 'big' : ''}`} data-item-id={edit ? it.id : undefined}>
      <Stars n={Number(it.props.rating) || 5} />
      <Txt s={section} item={it} field="quote" as="blockquote" />
      <figcaption><Txt s={section} item={it} field="name" /></figcaption>
    </figure>
  )
  const scrolls = v !== 'cards' && items.length > 1
  return (
    <SectionShell section={section} className="sf-test">
      <div className="sf-container sf-pad">
        <Txt s={section} field="heading" as="h2" className="sf-h sf-h2 sf-sec-title" />
        <div className={v === 'quote-single' ? 'sf-single' : v === 'carousel' ? 'sf-car-track' : 'sf-quotes'} tabIndex={scrolls ? 0 : undefined}>{items.map(card)}</div>
      </div>
    </SectionShell>
  )
}

export function Faq({ section }: SectionProps) {
  const edit = useStore().mode === 'edit'
  const items = edit ? section.items ?? [] : completeFaqItems(section)
  if (!edit && !items.length) return null
  const acc = withLayout(section).variant === 'accordion'
  return (
    <SectionShell section={section} className="sf-faq">
      <div className={`sf-container sf-pad ${acc ? '' : 'sf-faq-two'}`}>
        <Txt s={section} field="heading" as="h2" className={`sf-h sf-h2 ${acc ? 'sf-sec-title' : ''}`} />
        <div className="sf-qa-list">
          {items.map((it) => {
            const q = <Txt s={section} item={it} field="q" />
            const a = <Txt s={section} item={it} field="a" as="p" className="sf-qa-a" />
            if (acc && !edit) return <details key={it.id} className="sf-qa"><summary className="sf-qa-q">{q}<span className="sf-chev"><Icon name="down" /></span></summary>{a}</details>
            // the editor keeps every answer open: a click on a question must edit it, not fold it
            return (
              <div key={it.id} className="sf-qa" data-item-id={edit ? it.id : undefined}>
                {acc ? <h3 className="sf-qa-q">{q}<span className="sf-chev open"><Icon name="down" /></span></h3> : <h3 className="sf-qa-q2">{q}</h3>}
                {a}
              </div>
            )
          })}
        </div>
      </div>
    </SectionShell>
  )
}

export function ChatOrderBanner({ section }: SectionProps) {
  const ctx = useStore()
  const t = useStoreT()
  const { chat, label } = useChat()
  const edit = ctx.mode === 'edit'
  const v = withLayout(section).variant
  // floating-button: buyers get the round button drawn by the home page; the editor shows its words here
  if (!edit && (!chat || v === 'floating-button')) return null
  const heading = <Txt s={section} field="heading" as="h2" className={`sf-h ${v === 'card' ? 'sf-h2' : 'sf-h3'}`} />
  const text = <Txt s={section} field="text" as="p" />
  const btn = <ChatLink className="sf-btn"><Icon name="chat" size={18} /><Txt s={section} field="buttonLabel" /></ChatLink>
  return (
    <SectionShell section={section} className={`sf-chatbanner ${v === 'floating-button' ? 'float' : ''}`}>
      <div className={`sf-container ${v === 'card' ? 'sf-pad' : 'sf-cb-bar'}`}>
        {v === 'card'
          ? <div className="sf-cb-card"><span className="sf-cb-ic"><Icon name="chat" size={26} /></span>{heading}{text}{btn}</div>
          : <><div className="sf-cb-t">{v === 'floating-button' && <p className="sf-muted">{t('sf_floatNote')}</p>}{heading}{text}</div>{btn}</>}
        {v === 'floating-button' && <span className="sf-fab" aria-hidden="true" title={label}><Icon name="chat" size={24} /></span>}
        <ChatHint />
      </div>
    </SectionShell>
  )
}

/** Mosaic on a laptop: one big photo and four small ones fill two rows; with another number some photos are wider, so no hole is left. */
export function mosaicSize(i: number, n: number): string {
  if (n === 1) return 'w4 h2'
  if (i === 0 || n === 2) return 'w2 h2'
  if (n === 3 || (n === 4 && i === 1)) return 'w2'
  const left = n > 5 ? (n - 5) % 4 : 0
  if (left === 1 && i === n - 1) return 'w4 h2'
  return (left === 2 && i >= n - 2) || (left === 3 && i === n - 1) ? 'w2' : ''
}

/** Even grid on a laptop: three in a row, or two or four when that leaves no photo alone. */
export const galleryColumns = (n: number) => (n <= 2 ? 2 : n % 3 === 1 ? 4 : 3)

export function Gallery({ section }: SectionProps) {
  const edit = useStore().mode === 'edit'
  const has = useHasPic()
  const mark = useImgMark()
  const v = withLayout(section).variant
  const items = (section.items ?? []).filter((it) => edit || has(it.props.image)) // buyers never see an empty frame
  if (!items.length && !edit) return null
  return (
    <SectionShell section={section} className="sf-gal">
      <div className="sf-container sf-pad">
        <div className={`sf-gallery ${v}`} style={v === 'grid' ? ({ '--cols': galleryColumns(items.length) } as CSSProperties) : undefined} tabIndex={v === 'strip' && !edit ? 0 : undefined}>
          {items.map((it, i) => (
            <div key={it.id} className={`sf-gitem ${v === 'mosaic' ? mosaicSize(i, items.length) : ''}`.trim()} data-item-id={edit ? it.id : undefined}>
              <Img k={it.props.image} ratio={v === 'strip' ? '4:5' : v === 'mosaic' ? undefined : '1:1'} className={v === 'mosaic' ? 'fill' : ''} sizes="(max-width: 767px) 60vw, 400px" mark={mark('image', it.id)} />
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  )
}
