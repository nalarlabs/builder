'use client'
import Link from 'next/link'
import { pathTo } from '@/lib/nav'
import { useT } from '@/lib/words'
import { useChanges } from '@/state/changes'

/** Changes buyers don't see yet, with the way to publish them. */
export function Waiting() {
  const t = useT(), { never, lines } = useChanges()
  if (never || !lines.length) return null
  return (
    <div className="d-banner info" role="status">
      <span className="body">{t('dash.home.waiting', { n: lines.length })}</span>
      <Link className="btn btn-secondary btn-sm" href={pathTo('editor?publish=1')}>{t('core.publish')}</Link>
    </div>
  )
}
