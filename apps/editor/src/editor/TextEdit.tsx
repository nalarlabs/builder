'use client'
// Typing right on the page. The words sit inside the store's own tag, so size, font and wrapping are the real ones.
import { useLayoutEffect, useRef } from 'react'
import { Editor, Extension, type JSONContent } from '@tiptap/core'
import Bold from '@tiptap/extension-bold'
import Document from '@tiptap/extension-document'
import HardBreak from '@tiptap/extension-hard-break'
import Link from '@tiptap/extension-link'
import Paragraph from '@tiptap/extension-paragraph'
import Text from '@tiptap/extension-text'
import { Placeholder, UndoRedo } from '@tiptap/extensions'
import { formatRich, parseRich, safeHref, type Line, type Run } from '@store/schema'
import type { TextEditorProps } from '@store/sections'
import { tt } from '@/lib/words'
import { commitEdit, liveWords } from './actions'
import { useUi } from './ui'

const run = (r: Run): JSONContent => ({ type: 'text', text: r.text, marks: [...(r.bold ? [{ type: 'bold' }] : []), ...(r.href ? [{ type: 'link', attrs: { href: r.href } }] : [])] })
export const toContent = (value: string, rich: boolean): JSONContent => ({ type: 'doc', content: (rich ? parseRich(value) : [value ? [{ text: value.replace(/\n/g, ' ') }] : []]).map((l) => ({ type: 'paragraph', content: l.filter((r) => r.text).map(run) })) })
export function fromContent(doc: JSONContent, rich: boolean): string {
  const lines: Line[] = (doc.content ?? []).flatMap((p) => {
    const out: Line[] = [[]]
    for (const n of p.content ?? []) {
      if (n.type === 'hardBreak') { out.push([]); continue }
      const mark = (t: string) => n.marks?.find((m) => m.type === t)
      out[out.length - 1].push({ text: n.text ?? '', ...(mark('bold') ? { bold: true } : {}), ...(mark('link') ? { href: String(mark('link')!.attrs?.href) } : {}) })
    }
    return out
  })
  return rich ? formatRich(lines).replace(/\n+$/, '') : lines.flat().map((r) => r.text).join('')
}
const close = () => useUi.setState({ editing: undefined, editAt: undefined, rich: undefined })

export function TextEdit({ sectionId, itemId, field, value, rich, max }: TextEditorProps) {
  const box = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const size = (d: JSONContent) => fromContent(d, rich).length
    const editor = new Editor({
      element: { mount: box.current! },
      extensions: [
        rich ? Document : Document.extend({ content: 'paragraph' }), Text, UndoRedo,
        // spans, because the words already sit in the store's own <p> or <h1>
        Paragraph.extend({ renderHTML: () => ['span', { class: 'tx-line' }, 0], parseHTML: () => [{ tag: 'p' }, { tag: 'span.tx-line' }] }),
        ...(rich ? [Bold, HardBreak, Link.configure({ openOnClick: false, autolink: false, linkOnPaste: false, isAllowedUri: (u) => !!safeHref(u) })] : []),
        Placeholder.configure({ placeholder: box.current!.closest('[data-hint]')?.getAttribute('data-hint') ?? '' }),
        Extension.create({
          name: 'store-text',
          addKeyboardShortcuts: () => ({ Escape: () => (close(), true), ...(rich ? {} : { Enter: () => (close(), true), 'Shift-Enter': () => true }) }),
        }),
      ],
      content: toContent(value, rich),
      editorProps: {
        attributes: { class: 'tx', role: 'textbox', 'aria-multiline': String(rich), 'aria-label': tt('editor.f.' + field), spellcheck: 'false' },
        // Pasted text comes in plain, cut at the length that still looks good.
        handlePaste: (view, e) => {
          const { from, to } = view.state.selection, room = max - size(view.state.doc.toJSON()) + view.state.doc.textBetween(from, to, '\n').length
          const text = (e.clipboardData?.getData('text/plain') ?? '').replace(/\r\n?/g, '\n').slice(0, Math.max(0, room))
          if (text && rich) editor.commands.insertContent(toContent(formatRich(text.split('\n').map((t) => [{ text: t }])), true).content!)
          else if (text) view.dispatch(view.state.tr.insertText(text.replace(/\n+/g, ' ')))
          return true
        },
        handleTextInput: (view, from, to, text) => size(view.state.doc.toJSON()) - (to - from) + text.length > max,
      },
      onUpdate: ({ editor: e }) => liveWords({ sectionId, itemId, field }, fromContent(e.getJSON(), rich)),
      onBlur: ({ event }) => { if (!(event.relatedTarget as Element | null)?.closest?.('.ov-bar')) close() },
    })
    // Focus in the same moment as the tap: an iPhone only opens its keyboard then.
    const { editAt } = useUi.getState(), pos = editAt && value ? editor.view.posAtCoords({ left: editAt.x, top: editAt.y })?.pos : undefined
    if (pos === undefined) editor.commands.selectAll(); else editor.commands.setTextSelection(pos)
    editor.view.focus()
    if (rich) useUi.setState({ rich: editor })
    return () => { editor.destroy(); commitEdit() }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps -- made once per visit to a text
  return <span ref={box} />
}
