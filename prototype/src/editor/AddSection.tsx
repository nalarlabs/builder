// The Add section menu (editor-spec 5.2): groups by purpose, picture tiles, search in three languages.
import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { Modal } from '../ui/kit'
import type { SectionType } from '../types'
import { useUi } from './ui'
import { ADDABLE, GROUPS, SECTION_DEFS } from './catalog'
import { Thumb } from './Thumb'
import { insertSection } from './actions'
import { themeById, paletteTheme } from '../themes'
import { layoutId } from '../storefront/layouts'

export function AddSectionMenu() {
  const t = useT()
  const at = useUi((s) => s.addAt)
  const set = useUi((s) => s.set)
  const doc = useApp((s) => s.draft)
  const [q, setQ] = useState('')
  const [group, setGroup] = useState<string>('popular')
  const th = themeById(doc.themeId)
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return ADDABLE.filter((ty) => {
      const d = SECTION_DEFS[ty]
      if (needle) return (t('editor.sec.' + ty) + ' ' + t('editor.secdesc.' + ty) + ' ' + d.synonyms).toLowerCase().includes(needle)
      return group === 'popular' ? d.popular : d.group === group
    })
  }, [q, group, t])
  if (at === null) return null
  const has = (ty: SectionType) => doc.sections.some((s) => s.type === ty)
  return (
    <Modal title={t('editor.addSection')} wide onClose={() => set({ addAt: null })}>
      <div className="add">
        <label className="add-search"><Search size={16} /><input className="input" autoFocus placeholder={t('editor.add.search')} value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <div className="add-main">
          <nav className="add-groups" aria-label={t('editor.add.groups')}>
            {['popular', ...GROUPS].map((g) => (
              <button key={g} aria-current={!q && group === g} onClick={() => { setGroup(g); setQ('') }}>{t('editor.group.' + g)}</button>
            ))}
          </nav>
          <div className="add-grid">
            {list.length === 0 && <p className="t-helper" style={{ gridColumn: '1/-1' }}>{t('editor.add.none')}</p>}
            {list.map((ty) => (
              <button key={ty} className="add-tile" onClick={() => { insertSection(at, ty); set({ addAt: null }) }}>
                <Thumb type={ty} variant={layoutId(ty, th.layouts[ty])} themeId={paletteTheme(doc).id} />
                <b className="t-title">{t('editor.sec.' + ty)}</b>
                <span className="t-helper">{t('editor.secdesc.' + ty)}</span>
                {(ty === 'chat-order-banner' || ty === 'faq') && has(ty) && <span className="badge badge-neutral">{t('editor.add.already')}</span>}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  )
}
