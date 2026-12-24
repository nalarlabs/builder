import type { CSSProperties, ReactNode } from 'react'
import { themeClass, themeRootVars } from '@store/templates'
import { useStore } from './context'

/** The root of any drawn store: theme values, language, and the container that all @container rules measure. */
export function StoreRoot({ children }: { children: ReactNode }) {
  const { doc, mode, locale } = useStore()
  return <div className={`sf-root ${themeClass(doc)}`} lang={locale} data-mode={mode} style={themeRootVars(doc) as CSSProperties}>{children}</div>
}
