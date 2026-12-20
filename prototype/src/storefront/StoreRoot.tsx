import type { ReactNode } from 'react'
import type { StoreDoc } from '../types'
import { themeRootVars } from '../themes'
import './storefront.css'

/** Root of any rendered store. Sets theme variables, the store language and the container for @container queries. */
export function StoreRoot({ doc, children, width }: { doc: StoreDoc; children: ReactNode; width?: number }) {
  return (
    <div className="sf-root" lang={doc.language} style={{ ...(themeRootVars(doc) as any), width }}>
      {children}
    </div>
  )
}
