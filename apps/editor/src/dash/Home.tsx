'use client'
import Link from 'next/link'
import { Check, ChevronRight, Copy, ExternalLink } from 'lucide-react'
import { copyText } from '@/lib/format'
import { pathTo } from '@/lib/nav'
import { useT } from '@/lib/words'
import { useApp } from '@/state/app'
import { useChanges } from '@/state/changes'
import { useStoreAddress } from '@/state/StoreApp'
import { checklist, WANT_PRODUCTS } from './logic'
import { LiveBadge, PageHead, Shell } from './Shell'

export function HomeScreen() {
  const t = useT()
  const { draft, products, store, live, toast } = useApp()
  const { never, lines } = useChanges()
  const { url } = useStoreAddress()
  const steps = checklist({ doc: draft, products: products.length, chatHandle: store.chatHandle, live: !!live })
  const done = steps.filter((s) => s.done).length
  const vars = { app: store.country === 'TH' ? 'LINE' : 'WhatsApp', n: Math.min(products.length, WANT_PRODUCTS), total: WANT_PRODUCTS }
  const copy = async () => toast(t((await copyText(url)) ? 'dash.link.copied' : 'dash.link.copyFail'))

  return (
    <Shell at="home">
      <PageHead title={t('core.home')} />
      {!never && lines.length > 0 && (
        <div className="d-banner info" role="status">
          <span className="body">{t('dash.home.waiting', { n: lines.length })}</span>
          <Link className="btn btn-secondary btn-sm" href={pathTo('editor')}>{t('core.editor')}</Link>
        </div>
      )}
      {done < steps.length && (
        <section className="d-card pad" aria-labelledby="chk-h">
          <div className="d-between"><h2 id="chk-h" className="t-title">{t('dash.check.title')}</h2><span className="d-sub">{done}/{steps.length}</span></div>
          <div className="d-progress" aria-hidden><i style={{ width: `${(done / steps.length) * 100}%` }} /></div>
          <ul className="d-check">
            {steps.map((s) => (
              <li key={s.key}>
                <Link className={s.done ? 'done' : ''} href={pathTo(s.to)}>
                  <span className="d-tick" aria-hidden>{s.done && <Check size={13} strokeWidth={3} />}</span>
                  <span className="lbl">{t(`dash.check.${s.key}`, vars)}{s.done && <span className="sr-only"> ({t('core.done')})</span>}</span>
                  <ChevronRight className="go" size={16} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="d-card pad d-stack" aria-labelledby="link-h">
        <div className="d-between"><h2 id="link-h" className="t-title">{t('dash.link.title')}</h2><LiveBadge /></div>
        {live ? (
          <>
            <div className="d-code">{url}</div>
            <div className="d-acts">
              <button className="btn btn-secondary" onClick={copy}><Copy size={14} aria-hidden />{t('dash.link.copy')}</button>
              <a className="btn btn-secondary" href={url} target="_blank" rel="noreferrer"><ExternalLink size={14} aria-hidden />{t('dash.viewStore')}</a>
            </div>
          </>
        ) : (
          <>
            <p className="t-warm d-p">{t('dash.link.notYet')}</p>
            <div><Link className="btn btn-primary" href={pathTo('editor?publish=1')}>{t('core.publish')}</Link></div>
          </>
        )}
      </section>
    </Shell>
  )
}
