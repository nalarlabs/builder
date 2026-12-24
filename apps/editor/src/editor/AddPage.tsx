'use client'
// Add a page: what fits the things this shop sells first, then pages every shop can use.
import { CalendarClock, CircleHelp, Droplets, FilePlus, FlaskConical, MessageCircle, Ruler, ShieldCheck, ShoppingBag, Smartphone, Snowflake, Sparkles, Sprout, Store, Undo2, Shapes, type LucideIcon } from 'lucide-react'
import { ownPages } from '@store/schema'
import { PAGES_ALL, PAGES_FOR, PAGE_WORDS, type Category, type PageKind } from '@store/templates'
import { useT, useUiLocale } from '@/lib/words'
import { useApp } from '@/state/app'
import { Modal } from '@/ui/kit'
import { addPage } from './actions'
import { useUi } from './ui'

const ICON: Record<PageKind, LucideIcon> = {
  'size-guide': Ruler, 'new-collection': Sparkles, 'how-to-use': Droplets, ingredients: FlaskConical, 'pre-order': CalendarClock, storage: Snowflake, care: Sprout, materials: Shapes,
  'which-fits': Smartphone, warranty: ShieldCheck, about: Store, 'how-to-order': ShoppingBag, questions: CircleHelp, returns: Undo2, contact: MessageCircle, blank: FilePlus,
}
export function AddPage() {
  const t = useT(), locale = useUiLocale(), open = useUi((s) => s.addPage), set = useUi((s) => s.set), doc = useApp((s) => s.draft)
  if (!open) return null
  const close = () => set({ addPage: false }), category = (doc.category ?? 'other') as Category, fits = PAGES_FOR[category] ?? PAGES_FOR.other
  const tiles = (kinds: PageKind[]) => (
    <div className="add-grid pages">
      {kinds.map((k) => {
        const Icon = ICON[k], title = PAGE_WORDS[k].title, has = k !== 'blank' && ownPages(doc).some((p) => p.title === title[doc.language])
        return (
          <button key={k} className="add-tile page-tile" data-page-kind={k} onClick={() => { close(); addPage(k) }}>
            <span className="insp-ico"><Icon size={18} /></span>
            <b className="t-title">{title[locale]}</b><span className="t-helper">{t('editor.pagedesc.' + k)}</span>
            {has && <span className="badge badge-neutral">{t('editor.pages.already')}</span>}
          </button>
        )
      })}
    </div>
  )
  return (
    <Modal title={t('editor.pages.add')} wide onClose={close}>
      <p className="t-label pick-h">{t('editor.pages.fits')}</p>{tiles(fits)}
      <p className="t-label pick-h">{t('editor.pages.every')}</p>{tiles(PAGES_ALL)}
    </Modal>
  )
}
