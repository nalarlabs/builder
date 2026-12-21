// Renders the home page of a store. Used by the editor canvas, the preview and the live shop,
// so all three are the same HTML (PRD AC-ED-1, editor-spec 16.1).
import type { StoreDoc } from '../types'
import { StoreRoot } from './StoreRoot'
import { SectionView } from './registry'
import { StoreContext, type StoreCtx } from './context'

export function StoreHome({ doc, ctx, width }: { doc: StoreDoc; ctx: StoreCtx; width?: number }) {
  return (
    <StoreContext.Provider value={ctx.doc === doc ? ctx : { ...ctx, doc }}>
      <StoreRoot doc={doc} width={width}>
        {doc.sections.map((s) => (
          <SectionView key={s.id} section={s} />
        ))}
      </StoreRoot>
    </StoreContext.Provider>
  )
}
