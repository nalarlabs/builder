'use client'
// The Add section menu: groups by purpose, picture tiles, and a search that knows all three languages.
import { useState } from 'react'
import { Search } from 'lucide-react'
import { layoutId, pageSections } from '@store/schema'
import { paletteTheme, themeById } from '@store/templates'
import { useT } from '@/lib/words'
import { useApp } from '@/state/app'
import { Modal } from '@/ui/kit'
import { Thumb } from './Thumb'
import { insertSection } from './actions'
import { ADDABLE, CATALOG, GROUPS } from './catalog'
import { usePage, useUi } from './ui'

export function AddSection() {
  const t = useT(), at = useUi((s) => s.addAt), set = useUi((s) => s.set), doc = useApp((s) => s.draft), page = usePage(), [q, setQ] = useState(''), [group, setGroup] = useState<string>('popular')
  if (at === null) return null
  const want = q.trim().toLowerCase(), close = () => { setQ(''); set({ addAt: null }) }
  const list = ADDABLE.filter((x) => { const c = CATALOG[x]; return want ? `${t('editor.sec.' + x)} ${t('editor.secdesc.' + x)} ${c.find}`.toLowerCase().includes(want) : group === 'popular' ? c.popular : c.group === group })
  return (
    <Modal title={t('editor.addSection')} wide onClose={close}>
      <div className="add">
        <label className="add-search"><Search size={16} /><input className="input" autoFocus aria-label={t('editor.add.search')} placeholder={t('editor.add.search')} value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <div className="add-main">
          <nav className="add-groups" aria-label={t('editor.add.groups')}>{['popular', ...GROUPS].map((g) => <button key={g} aria-current={!q && group === g} onClick={() => { setGroup(g); setQ('') }}>{t('editor.group.' + g)}</button>)}</nav>
          <div className="add-grid">
            {!list.length && <p className="t-helper" style={{ gridColumn: '1/-1' }}>{t('editor.add.none')}</p>}
            {list.map((x) => (
              <button key={x} className="add-tile" data-type={x} onClick={() => { insertSection(at, x); close() }}>
                <Thumb type={x} variant={layoutId(x, themeById(doc.themeId).layouts[x])} themeId={paletteTheme(doc).id} />
                <b className="t-title">{t('editor.sec.' + x)}</b><span className="t-helper">{t('editor.secdesc.' + x)}</span>
                {(x === 'chat-order-banner' || x === 'faq') && pageSections(doc, page).some((s) => s.type === x) && <span className="badge badge-neutral">{t('editor.add.already')}</span>}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  )
}
