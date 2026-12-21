// Text that the owner can edit in place on the canvas (editor-spec 4.4).
// Every editable text must use <Txt> so the editor can find it: data-field + data-item-id.
import { useEffect, useRef, type ElementType } from 'react'
import { useStore } from './context'

interface Props {
  as?: ElementType
  sectionId: string
  field: string
  itemId?: string
  value: string
  className?: string
  placeholder?: string
}

export function Txt({ as: Tag = 'span', sectionId, field, itemId, value, className, placeholder }: Props) {
  const ctx = useStore()
  const ref = useRef<HTMLElement>(null)
  const isEditing =
    ctx.mode === 'edit' && ctx.editing?.sectionId === sectionId && ctx.editing.field === field && ctx.editing.itemId === itemId

  useEffect(() => {
    if (isEditing && ref.current) {
      ref.current.focus()
      const r = document.createRange()
      r.selectNodeContents(ref.current)
      // Small screens: select everything so typing replaces the text (EDT-01). Laptops: cursor at the end.
      if (window.innerWidth >= 768) r.collapse(false)
      const sel = window.getSelection()
      sel?.removeAllRanges()
      sel?.addRange(r)
    }
  }, [isEditing])

  if (!value && ctx.mode !== 'edit') return null
  return (
    <Tag
      ref={ref}
      className={className}
      data-field={field}
      data-item-id={itemId}
      contentEditable={isEditing || undefined}
      suppressContentEditableWarning
      onBlur={(e: React.FocusEvent<HTMLElement>) => {
        if (isEditing) ctx.setText?.(sectionId, field, e.currentTarget.innerText.trim(), itemId)
      }}
      onKeyDown={(e: React.KeyboardEvent<HTMLElement>) => {
        if (isEditing && e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault()
          ;(e.currentTarget as HTMLElement).blur()
        }
        if (isEditing && e.key === 'Escape') (e.currentTarget as HTMLElement).blur()
      }}
    >
      {value || (ctx.mode === 'edit' ? placeholder ?? '' : '')}
    </Tag>
  )
}
