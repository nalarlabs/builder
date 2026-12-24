// The 24 store templates. A template = a style (colours, fonts, shapes) + a layout for each section.
// ./data holds one file per template, copied from the prototype (written there by scripts/build-templates.mjs).
import type { ButtonStyle, CornerPreset, Locale, SectionType, SpacingPreset, StoreDoc } from '@store/schema'
import { fontStack } from './fonts'
import FILES from './files'

export type Mood = 'calm' | 'bold' | 'warm' | 'playful'
export type SellerType = 'fashion' | 'streetwear' | 'modest' | 'beauty' | 'food' | 'home' | 'gadgets' | 'general'
type L3 = Record<Locale, string>
export interface Scheme {
  id: string; name: string; background: string; surface: string; text: string; textMuted: string; heading: string
  buttonPrimaryBg: string; buttonPrimaryText: string; buttonSecondaryText: string; buttonSecondaryBorder: string
  border: string; inputBorder: string; link: string; badgeBg: string; badgeText: string; saleText: string
}
interface TemplateFile {
  id: string; name: L3; type: SellerType; mood: Mood; suits: L3
  style: {
    palette: Record<'primary' | 'accent' | 'background' | 'text' | 'sale', string>
    heading: { font: string; weight: number; scale: number }; body: { font: string }
    corners: CornerPreset; spacing: SpacingPreset; photos: string; titles: 'left' | 'center'
    line: 'none' | 'thin' | 'thick'; pattern: 'none' | 'awning' | 'dots' | 'check'; edge: 'none' | 'scallop' | 'zigzag'
  }
  layouts: Record<string, string> // section type, plus 'card' and 'product-page'
  home: { section: SectionType; scheme: string }[]
  schemes: Scheme[]
}

// ---- shared by every template, so any template looks right with any content ----
const RADIUS = {
  sharp: { button: 2, input: 2, card: 0, image: 0, badge: 2 },
  soft: { button: 8, input: 8, card: 12, image: 8, badge: 6 },
  round: { button: 9999, input: 14, card: 24, image: 20, badge: 9999 },
}
const SPACING = {
  compact: { sectionY: { mobile: 32, desktop: 56 }, gridGap: { mobile: 10, desktop: 16 } },
  comfortable: { sectionY: { mobile: 48, desktop: 80 }, gridGap: { mobile: 12, desktop: 24 } },
  airy: { sectionY: { mobile: 72, desktop: 120 }, gridGap: { mobile: 16, desktop: 32 } },
}
const SCALE = {
  desktop: { display: 56, h1: 44, h2: 34, h3: 26, h4: 20, bodyLg: 19, body: 16, small: 14, caption: 12 },
  mobile: { display: 34, h1: 28, h2: 24, h3: 20, h4: 18, bodyLg: 18, body: 16, small: 14, caption: 12 },
}
const LEADING = { latin: { body: 1.5, heading: 1.2 }, thai: { body: 1.7, heading: 1.4 } }

const build = (t: TemplateFile) => ({
  ...t,
  palette: t.style.palette,
  typography: {
    heading: { latin: t.style.heading.font, stack: fontStack(t.style.heading.font), weights: [t.style.heading.weight] },
    body: { latin: t.style.body.font, stack: fontStack(t.style.body.font), weights: [400, 600] },
    lineHeight: LEADING, scale: SCALE,
  },
  radius: { default: t.style.corners, presets: RADIUS },
  spacing: { default: t.style.spacing, presets: SPACING, containerMax: 1200, gutter: { mobile: 16, desktop: 24 } },
  images: { ratios: { product: t.style.photos, collection: t.style.photos === '1:1' ? '1:1' : '4:5' } },
  homeSections: t.home,
})
export type Theme = ReturnType<typeof build>

/** Gallery order: per seller type one calm, one bold, one warm or playful. */
export const SELLER_TYPES: SellerType[] = ['fashion', 'streetwear', 'modest', 'beauty', 'food', 'home', 'gadgets', 'general']
const MOODS: Mood[] = ['calm', 'bold', 'warm', 'playful']
export const THEMES: Theme[] = (FILES as unknown as TemplateFile[]).map(build).sort((a, b) => SELLER_TYPES.indexOf(a.type) - SELLER_TYPES.indexOf(b.type) || MOODS.indexOf(a.mood) - MOODS.indexOf(b.mood))
const FALLBACK = THEMES.find((t) => t.id === 'soft-glow-beauty') ?? THEMES[0]
export const themeById = (id: string): Theme => THEMES.find((t) => t.id === id) ?? FALLBACK
export const themeFonts = (t: Theme) => [t.style.heading.font, t.style.body.font]

/** Three templates that fit what the seller sells. With a second kind of product, the third comes from there. */
export function suggestedThemes(type: SellerType, second?: SellerType): Theme[] {
  const own = THEMES.filter((t) => t.type === type)
  return second && second !== type ? [...own.slice(0, 2), THEMES.find((t) => t.type === second)!] : own
}

/** Template names and one-line descriptions as UI strings: editor_theme_<id>, editor_suits_<id>. */
export const themeStrings = (l: Locale) => Object.fromEntries(THEMES.flatMap((t) => [['editor_theme_' + t.id.replaceAll('-', '_'), t.name[l]], ['editor_suits_' + t.id.replaceAll('-', '_'), t.suits[l]]]))

/** The template whose colours the store uses: its own, or the one kept with "Keep my colours". */
export const paletteTheme = (doc: StoreDoc) => themeById(doc.paletteId ?? doc.themeId)

/** The template whose fonts the store uses: its own, or the one the seller picked. Fonts always come as a tested pair. */
export const fontTheme = (doc: StoreDoc) => themeById(doc.fontId ?? doc.themeId)

/** Class names on the store root for the parts of a style that are not plain values. */
export function themeClass(doc: StoreDoc): string {
  const s = themeById(doc.themeId).style
  return `tt-${s.titles} tl-${s.line} tp-${s.pattern} te-${s.edge}`
}

/** Store-wide CSS variables (fonts, radius, spacing, type scale). Apply on the store root. */
export function themeRootVars(doc: StoreDoc): Record<string, string> {
  const t = themeById(doc.themeId)
  const r = RADIUS[(doc.corners ?? t.radius.default) as CornerPreset]
  const sp = SPACING[(doc.spacing ?? t.spacing.default) as SpacingPreset]
  const ft = fontTheme(doc)
  const ty = ft.typography
  const v: Record<string, string> = {
    '--t-font-heading': ty.heading.stack,
    '--t-font-body': ty.body.stack,
    '--t-heading-weight': String(ft.style.heading.weight),
    '--t-r-button': px(r.button),
    '--t-r-input': px(r.input),
    '--t-r-card': px(r.card),
    '--t-r-image': px(r.image),
    '--t-r-badge': px(r.badge),
    '--t-section-y-d': px(sp.sectionY.desktop),
    '--t-section-y-m': px(sp.sectionY.mobile),
    '--t-gap-d': px(sp.gridGap.desktop),
    '--t-gap-m': px(sp.gridGap.mobile),
    '--t-container': px(t.spacing.containerMax),
    '--t-gutter-d': px(t.spacing.gutter.desktop),
    '--t-gutter-m': px(t.spacing.gutter.mobile),
    '--t-lh-body': String(LEADING.latin.body),
    '--t-lh-heading': String(LEADING.latin.heading),
    '--t-lh-body-th': String(LEADING.thai.body),
    '--t-lh-heading-th': String(LEADING.thai.heading),
    '--t-line': t.style.line === 'thick' ? '2.5px' : t.style.line === 'thin' ? '1px' : '0px',
    '--t-page': paletteTheme(doc).schemes[0].background,
    '--t-photo': t.style.photos.replace(':', '/'),
  }
  // A template may set bigger headings; phones get half of the extra, so long words still fit.
  const big = ft.style.heading.scale
  for (const k of Object.keys(SCALE.desktop) as (keyof typeof SCALE.desktop)[]) {
    const head = k === 'display' || k === 'h1' || k === 'h2'
    v[`--t-fs-${k}-d`] = px(Math.round(SCALE.desktop[k] * (head ? big : 1)))
    v[`--t-fs-${k}-m`] = px(Math.round(SCALE.mobile[k] * (head ? 1 + (big - 1) / 2 : 1)))
  }
  v['--t-button-style'] = (doc.buttons ?? 'filled') as ButtonStyle
  return v
}

const lum = (h: string) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }
/** The dark ground under words on a photo (hero "Big photo"). A button must stand out from it. */
const DARK = '#17130f'

/** Colour variables for one section. Apply on the section wrapper. */
export function schemeVars(doc: StoreDoc, schemeId: string): Record<string, string> {
  const t = paletteTheme(doc)
  const s = t.schemes.find((x) => x.id === schemeId) ?? t.schemes[0]
  const outline = doc.buttons === 'outline'
  // Outlined buttons show their label on the page itself: use the text colour when the button colour is too pale to read there.
  const label = Math.min(ratio(s.buttonPrimaryBg, s.background), ratio(s.buttonPrimaryBg, s.surface)) >= 4.5 ? s.buttonPrimaryBg : s.text
  const seen = ratio(s.buttonPrimaryBg, DARK) >= 3
  return {
    '--s-bg': s.background,
    '--s-surface': s.surface,
    '--s-text': s.text,
    '--s-muted': s.textMuted,
    '--s-heading': s.heading,
    '--s-btn-bg': outline ? 'transparent' : s.buttonPrimaryBg,
    '--s-btn-text': outline ? label : s.buttonPrimaryText,
    '--s-btn-border': s.buttonPrimaryBg,
    '--s-on-brand': s.buttonPrimaryText, // readable text on --s-btn-border, also when buttons are outlined
    '--s-dark-btn': seen ? s.buttonPrimaryBg : '#ffffff',
    '--s-dark-btn-text': seen ? s.buttonPrimaryText : DARK,
    '--s-btn2-text': s.buttonSecondaryText,
    '--s-btn2-border': s.buttonSecondaryBorder,
    '--s-border': s.border,
    '--s-input-border': s.inputBorder,
    '--s-link': s.link,
    '--s-badge-bg': s.badgeBg,
    '--s-badge-text': s.badgeText,
    '--s-sale': s.saleText,
    '--s-accent': t.palette.accent, // decoration only, never text
  }
}

function px(n: number) {
  return `${n}px`
}
