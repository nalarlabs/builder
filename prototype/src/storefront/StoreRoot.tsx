import type { ReactNode } from 'react'
import type { StoreDoc } from '../types'
import { useEffect } from 'react'
import { themeById, themeClass, themeFonts, themeRootVars } from '../themes'
import { loadFonts } from '../themes/fonts'
import './storefront.css'

/** Root of any rendered store. Sets theme variables, the store language and the container for @container queries. */
export function StoreRoot({ doc, children, width }: { doc: StoreDoc; children: ReactNode; width?: number }) {
  useEffect(() => { loadFonts(themeFonts(themeById(doc.themeId))) }, [doc.themeId])
  return (
    <div className={`sf-root ${themeClass(doc)}`} lang={doc.language} style={{ ...(themeRootVars(doc) as any), width }}>
      {children}
    </div>
  )
}
