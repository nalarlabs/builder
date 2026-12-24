// Every text the seller can change is drawn with <Txt>, so the editor can find it: data-field (+ data-item-id).
// A test draws every section in every layout and checks that no field in SECTION_SPEC is missing.
import type { ElementType } from 'react'
import { SECTION_SPEC, parseRich, str, type Item, type Section } from '@store/schema'
import { useStore } from './context'

interface Props { s: Section; field: string; item?: Item; as?: ElementType; className?: string }

/** Bold, links and line breaks from a long text. Links were checked when parsed; the attributes keep them harmless. */
export function Rich({ text }: { text: string }) {
  return parseRich(text).map((line, i) => (
    <span key={i}>{i > 0 && <br />}{line.map((r, k) => {
      const t = r.href ? <a href={r.href} rel="noopener nofollow ugc" target="_blank">{r.text}</a> : r.text
      return r.bold ? <strong key={k}>{t}</strong> : <span key={k}>{t}</span>
    })}</span>
  ))
}

export function Txt({ s, field, item, as: Tag = 'span', className }: Props) {
  const ctx = useStore()
  const props = (item ?? s).props
  const value = str(props[field])
  const edit = ctx.mode === 'edit'
  if (!value.trim() && !edit) return null
  const spec = (item ? SECTION_SPEC[s.type].item?.fields : SECTION_SPEC[s.type].fields)?.find((f) => f.key === field)
  const rich = spec?.kind === 'long'
  if (!edit) return <Tag className={className}>{rich ? <Rich text={value} /> : value}</Tag>
  const on = ctx.TextEditor && ctx.editing?.sectionId === s.id && ctx.editing.field === field && ctx.editing.itemId === item?.id
  const hint = str(props[field + 'Hint'])
  return (
    <Tag className={[className, !value && 'sf-unwritten'].filter(Boolean).join(' ') || undefined} data-field={field} data-item-id={item?.id} data-hint={value ? undefined : hint || undefined}>
      {on && ctx.TextEditor ? <ctx.TextEditor sectionId={s.id} itemId={item?.id} field={field} value={value} rich={rich} max={spec?.max ?? 80} /> : rich && value ? <Rich text={value} /> : value /* nothing inside an empty text, or its hint does not show (base.css) */}
    </Tag>
  )
}
