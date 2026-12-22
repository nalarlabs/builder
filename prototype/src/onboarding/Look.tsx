// After the last question: "Pick a look". Three templates that fit what the seller sells, or the whole gallery.
// The store already exists (built with CATEGORY_THEME). Picking here runs the same planTemplate() as
// "Use this template", but with no undo step and no toast: it is part of creating the store, not an edit.
import { useState } from 'react'
import { Check } from 'lucide-react'
import { replaceDoc, useApp } from '../state/store'
import { useUi } from '../editor/ui'
import { planTemplate } from '../editor/templates'
import { Gallery, templatePicture } from '../gallery/Gallery'
import { useT } from '../i18n'
import { goInstead } from '../lib/router'
import { CATEGORY_THEME, CATEGORY_TYPE, type Category } from '../data/sample'
import { suggestedThemes, themeById, type Theme } from '../themes'

/** The 3 looks to offer. The template the store was built with is always first. */
export function lookChoices(category: Category, category2?: Category): Theme[] {
  const first = themeById(CATEGORY_THEME[category])
  const rest = suggestedThemes(CATEGORY_TYPE[category], category2 && CATEGORY_TYPE[category2]).filter((t) => t.id !== first.id)
  // Three in all. The last one stays: with a second kind of product it comes from that kind.
  return [first, ...(rest.length > 2 ? [rest[0], rest[rest.length - 1]] : rest)]
}

export function applyLook(themeId: string, keepColours = false) {
  const { draft, updateDraft } = useApp.getState()
  const plan = planTemplate(draft, themeId, keepColours)
  updateDraft((d) => replaceDoc(d, plan.doc), { undoable: false })
  useUi.getState().set({ gallery: false })
}

export function Look({ category, category2 }: { category: Category; category2?: Category }) {
  const t = useT()
  const country = useApp((s) => s.country)
  const current = useApp((s) => s.draft.themeId)
  const looks = lookChoices(category, category2)
  const [pick, setPick] = useState(looks[0].id)
  const [all, setAll] = useState(false)

  const done = (themeId: string, keepColours = false) => {
    applyLook(themeId, keepColours)
    // the browser's Back button must not return to the questions: they would build a new store
    goInstead('/editor')
  }

  return (
    <>
      <div>
        <h1 className="onb-h">{t('onb.look.h')}</h1>
        <p className="onb-lead">{t('onb.look.lead')}</p>
      </div>
      <div className="onb-looks" role="group" aria-label={t('onb.look.h')}>
        {looks.map((x, i) => (
          <button key={x.id} className="onb-look" data-theme-id={x.id} aria-pressed={pick === x.id} onClick={(e) => { setPick(x.id); e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }) }}>
            <span className="pic"><img src={templatePicture(x.id, country, 'p')} alt="" width={340} height={1020} /></span>
            <span className="lbl">
              {i === 0 && <span className="onb-look-tag">{t('onb.look.suggested')}</span>}
              <b>{t('editor.theme.' + x.id)}</b>
              <span className="d-sub">{t('editor.suits.' + x.id)}</span>
            </span>
            <span className="ck"><Check size={13} strokeWidth={3} /></span>
          </button>
        ))}
      </div>
      <p className="t-helper" style={{ margin: 0 }}>{t('onb.look.note')} {t('onb.look.examples')}</p>
      <div className="onb-foot sticky onb-look-foot">
        <button className="btn btn-text" onClick={() => done(looks[0].id)}>{t('core.skip')}</button>
        <span className="spacer" />
        <button className="btn btn-secondary" onClick={() => setAll(true)}>{t('onb.look.all')}</button>
        <button className="btn btn-primary btn-lg" onClick={() => done(pick)}>{t('onb.look.use')}</button>
      </div>
      {all && <Gallery current={current} type={CATEGORY_TYPE[category]} onClose={() => setAll(false)} onUse={done} />}
    </>
  )
}
