export * from './themes'
export * from './fonts'
export * from './generate'
export * from './starter'
export * from './page-words'
export * from './pages'
export * from './switch'
export * from './demo'

/** Where a picture that ships with the app lives (drawn art or a stand-in photo). Copied to every app by scripts/prep.mjs. */
export const ART_KEYS: string[] = ['beauty', 'fashion', 'home', 'food', 'modest'].flatMap((c) => [`hero-${c}`, `story-${c}`, `${c}-1`, `${c}-2`, `${c}-3`, `${c}-4`])
/** Drawn pictures come in 640 and full size (made by scripts/prep.mjs). */
export const assetPath = (key: string, width = 1080): string | undefined => (key.startsWith('photo:') ? `/_s/demo/${key.slice(6)}.jpg` : ART_KEYS.includes(key) ? `/_s/art/${key}${width <= 640 ? '-640' : ''}.webp` : undefined)
/** Picture of a template for the gallery. */
export const templatePicture = (id: string, country: 'TH' | 'ID', phone: boolean) => `/_s/templates/${id}-${country.toLowerCase()}-${phone ? 'p' : 'd'}.webp`
