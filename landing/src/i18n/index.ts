import type { Lang } from '../lib/numbers'
import { en } from './en'
import { id } from './id'
import { th } from './th'
import type { Copy } from './types'

// Browsers split these Thai loanwords in the middle when a line is full. Invisible marks keep each word
// whole (U+2060) and still let the line break before and after it (U+200B).
const WHOLE = ['ค่าธรรมเนียม', 'ออเดอร์', 'แอฟฟิลิเอต', 'คอมมิชชั่น', 'ไดนามิก', 'เทมเพลต', 'แพลตฟอร์ม', 'สกินแคร์', 'โปรแกรม', 'พร้อมเพย์', 'โปรไฟล์', 'อัตโนมัติ', 'สต๊อก', 'เปอร์เซ็นต์', 'ที่อยู่']
const clusters = new Intl.Segmenter('th', { granularity: 'grapheme' })
const keepWhole = (text: string) =>
  text.replace(new RegExp(`([ก-ฮะ-ู]?[็-๎]?)(${WHOLE.join('|')})(?=([ก-ฮเ-ไ])?)`, 'g'), (_, before, word, after) =>
    `${before}${before ? '\u200B' : ''}${[...clusters.segment(word)].map((c) => c.segment).join('\u2060')}${after ? '\u200B' : ''}`)
const wholeWords = <T,>(value: T): T =>
  (typeof value === 'string' ? keepWhole(value)
    : Array.isArray(value) ? value.map(wholeWords)
      : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, wholeWords(v)]))
        : value) as T

export const COPY: Record<Lang, Copy> = { th: { ...wholeWords(th), title: th.title, description: th.description }, id, en }
export const LANGS: Lang[] = ['th', 'id', 'en']
export const LANG_NAMES: Record<Lang, string> = { th: 'ไทย', id: 'Indonesia', en: 'English' }
export const fill = (text: string, values: Record<string, string>) => text.replace(/\{(\w+)\}/g, (_, k) => values[k] ?? '')
