// The renderer-editor contract. One entry per section type: which fields the seller can edit, and which settings exist.
//  - every 'text' and 'long' field is drawn with <Txt field="..."> (tested in packages/sections)
//  - the inspector, the publish step and the server check are all built from this list
import type { SectionType } from './types'

export type FieldKind = 'text' | 'long' | 'image' | 'product'
export interface FieldSpec { key: string; kind: FieldKind; max: number }
export interface ItemSpec { type: string; fields: FieldSpec[]; settings?: string[]; summary: string; min: number; max: number }
export interface SectionSpec { fields: FieldSpec[]; settings?: string[]; item?: ItemSpec }

const f = (key: string, kind: FieldKind = 'text', max = kind === 'long' ? 600 : kind === 'text' ? 80 : 120): FieldSpec => ({ key, kind, max })
const SPACE = ['spaceAbove', 'spaceBelow']

export const SECTION_SPEC: Record<SectionType, SectionSpec> = {
  'announcement-bar': { fields: [], settings: SPACE, item: { type: 'message', fields: [f('text')], summary: 'text', min: 1, max: 5 } },
  header: { fields: [f('logo', 'image')], settings: ['menu'] },
  hero: { fields: [f('heading'), f('text', 'long', 300), f('buttonLabel', 'text', 30), f('button2Label', 'text', 30), f('image', 'image'), f('productId', 'product')], settings: ['height', ...SPACE] },
  'trust-strip': { fields: [], settings: SPACE, item: { type: 'point', fields: [f('title', 'text', 40)], settings: ['icon'], summary: 'title', min: 1, max: 5 } },
  'product-grid': { fields: [f('heading', 'text', 60)], settings: ['count', 'columns', ...SPACE] },
  'featured-product': { fields: [f('productId', 'product')], settings: SPACE },
  'collection-list': { fields: [f('heading', 'text', 60)], settings: SPACE, item: { type: 'collection', fields: [f('name', 'text', 30), f('image', 'image')], summary: 'name', min: 1, max: 8 } },
  'image-with-text': { fields: [f('heading'), f('text', 'long', 1200), f('buttonLabel', 'text', 30), f('image', 'image')], settings: SPACE },
  testimonials: { fields: [f('heading', 'text', 60)], settings: SPACE, item: { type: 'testimonial', fields: [f('quote', 'long', 300), f('name', 'text', 30)], settings: ['rating'], summary: 'quote', min: 0, max: 8 } },
  faq: { fields: [f('heading', 'text', 60)], settings: SPACE, item: { type: 'question', fields: [f('q', 'text', 100), f('a', 'long')], summary: 'q', min: 1, max: 20 } },
  'chat-order-banner': { fields: [f('heading', 'text', 60), f('text', 'long', 300), f('buttonLabel', 'text', 30)], settings: SPACE },
  gallery: { fields: [], settings: SPACE, item: { type: 'photo', fields: [f('image', 'image')], summary: 'image', min: 1, max: 12 } },
  footer: { fields: [f('about', 'long')], settings: SPACE },
}

export const MAX_SECTIONS = 25
export const MAX_PAGES = 20
export const MAX_MENU = 7
export const isTextKind = (k: FieldKind) => k === 'text' || k === 'long'

/** The settings a section accepts, with their allowed values. */
export const SETTING_VALUES: Record<string, readonly (string | number)[] | 'menu'> = {
  spaceAbove: ['s', 'm', 'l'], spaceBelow: ['s', 'm', 'l'], height: ['s', 'm', 'l'],
  count: [4, 6, 8, 12, 24], columns: [2, 3, 4], rating: [1, 2, 3, 4, 5],
  icon: ['check', 'chat', 'truck', 'leaf', 'heart', 'gift', 'shield', 'star', 'clock', 'pin', 'shop', 'image'],
  menu: 'menu',
}
