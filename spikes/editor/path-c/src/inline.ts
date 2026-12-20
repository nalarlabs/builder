import { Editor, Extension } from "@tiptap/core";
import Document from "@tiptap/extension-document";
import Text from "@tiptap/extension-text";

/**
 * Inline text editing with Tiptap 3 inside the canvas iframe.
 * The editor mounts in a clone of the target tag (so h1/p typography applies) and the original is hidden meanwhile.
 * Returns a cleanup function.
 */
export function startInline(target: HTMLElement, text: string, o: { onChange(t: string): void; onDone(): void; point?: { x: number; y: number } }) {
  const doc = target.ownerDocument;
  const host = doc.createElement(target.tagName); host.className = target.className; host.setAttribute("data-editing", "");
  target.after(host); target.style.display = "none";
  const Keys = Extension.create({ name: "keys", addKeyboardShortcuts: () => ({ Enter: () => (o.onDone(), true), Escape: () => (o.onDone(), true) }) });
  const ed = new Editor({
    element: host, injectCSS: false, // Tiptap's default style tag would go to the parent document, not the iframe
    extensions: [Document.extend({ content: "text*" }), Text, Keys],
    content: { type: "doc", content: text ? [{ type: "text", text }] : [] },
    onUpdate: ({ editor }) => o.onChange(editor.getText()),
    onBlur: () => o.onDone(),
  });
  const pos = o.point && ed.view.posAtCoords({ left: o.point.x, top: o.point.y })?.pos;
  ed.commands.focus(pos ?? "end");
  return () => { ed.destroy(); host.remove(); target.style.display = ""; };
}
