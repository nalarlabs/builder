// Loads the 5 store themes from docs/design/themes (copied here) and turns them into CSS variables.
import beauty from './soft-glow-beauty.json'
import fashion from './clean-minimal-fashion.json'
import home from './calm-home-living.json'
import food from './warm-kitchen-food.json'
import modest from './modest-elegant.json'
import type { CornerPreset, SpacingPreset, StoreDoc, ButtonStyle } from '../types'

export type Theme = typeof beauty
export const THEMES: Theme[] = [beauty, fashion, home, food, modest] as Theme[]
export const themeById = (id: string): Theme => THEMES.find((t) => t.id === id) ?? THEMES[0]

export type Scheme = Theme['schemes'][number]

/** Store-wide CSS variables (fonts, radius, spacing, type scale). Apply on the store root. */
export function themeRootVars(doc: StoreDoc): Record<string, string> {
  const t = themeById(doc.themeId)
  const corners = (doc.corners ?? t.radius.default) as CornerPreset
  const spacing = (doc.spacing ?? t.spacing.default) as SpacingPreset
  const r = (t.radius.presets as any)[corners]
  const sp = (t.spacing.presets as any)[spacing]
  const ty = t.typography
  const v: Record<string, string> = {
    '--t-font-heading': ty.heading.stack,
    '--t-font-body': ty.body.stack,
    '--t-heading-weight': String(ty.heading.weights[ty.heading.weights.length - 1]),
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
    '--t-lh-body': String(ty.lineHeight.latin.body),
    '--t-lh-heading': String(ty.lineHeight.latin.heading),
    '--t-lh-body-th': String(ty.lineHeight.thai.body),
    '--t-lh-heading-th': String(ty.lineHeight.thai.heading),
  }
  for (const k of Object.keys(ty.scale.desktop)) {
    v[`--t-fs-${k}-d`] = px((ty.scale.desktop as any)[k])
    v[`--t-fs-${k}-m`] = px((ty.scale.mobile as any)[k])
  }
  v['--t-button-style'] = (doc.buttons ?? 'filled') as ButtonStyle
  return v
}

/** Colour variables for one section. Apply on the section wrapper. */
export function schemeVars(doc: StoreDoc, schemeId: string): Record<string, string> {
  const t = themeById(doc.themeId)
  const s = t.schemes.find((x) => x.id === schemeId) ?? t.schemes[0]
  const outline = doc.buttons === 'outline'
  return {
    '--s-bg': s.background,
    '--s-surface': s.surface,
    '--s-text': s.text,
    '--s-muted': s.textMuted,
    '--s-heading': s.heading,
    '--s-btn-bg': outline ? 'transparent' : s.buttonPrimaryBg,
    '--s-btn-text': outline ? s.buttonPrimaryBg : s.buttonPrimaryText,
    '--s-btn-border': s.buttonPrimaryBg,
    '--s-btn2-text': s.buttonSecondaryText,
    '--s-btn2-border': s.buttonSecondaryBorder,
    '--s-border': s.border,
    '--s-input-border': s.inputBorder,
    '--s-link': s.link,
    '--s-badge-bg': s.badgeBg,
    '--s-badge-text': s.badgeText,
    '--s-sale': s.saleText,
  }
}

function px(n: number) {
  return `${n}px`
}
