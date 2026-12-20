import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useDraggable, useDndMonitor } from "@dnd-kit/core";
import { renderPage, softGlowBeauty, sectionRegistry, tr, type LText, type Page, type Locale } from "@spike/shared";
import { useStore } from "./store";
import { startInline } from "./inline";
import { typeLabel } from "./labels";

type Rect = { top: number; left: number; width: number; height: number };
// Only the hint styles live in the iframe; they apply to the selected section (class set on the DOM), so unselected output == storefront.
const SKELETON = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>
[data-section-id].is-sel [data-field]{cursor:text}
[data-section-id].is-sel [data-field]:hover{outline:2px dashed #2383e2;outline-offset:3px}
.ProseMirror{outline:2px solid #2383e2;outline-offset:3px;white-space:pre-wrap;word-wrap:break-word}
a{cursor:default}</style></head><body></body></html>`;

/** The shared renderer emits no field hooks, so find each LText field's element by its text (glue; see risks in the report). */
function annotate(doc: Document, page: Page, locale: Locale) {
  for (const s of page.sections) {
    const root = doc.querySelector(`[data-section-id="${s.id}"]`); if (!root) continue;
    const shape = sectionRegistry[s.type].schema.shape as Record<string, any>;
    const used = new Set<Element>();
    for (const [k, v] of Object.entries(s.props)) {
      const c = shape[k]?.meta?.()?.control;
      if ((c !== "text" && c !== "textarea") || !v || typeof v !== "object" || !("en" in v)) continue;
      const text = tr(v as LText, locale); if (!text) continue;
      const el = [...root.querySelectorAll<HTMLElement>("*")].find((e) => !e.children.length && e.textContent === text && !used.has(e) && !e.closest("[data-editing]"));
      if (el) { el.dataset.field = k; used.add(el); }
    }
  }
}

export function Canvas() {
  const { page, locale, device, selected, hovered, editing } = useStore();
  const frame = useRef<HTMLIFrameElement>(null), pane = useRef<HTMLDivElement>(null), stage = useRef<HTMLDivElement>(null);
  const [doc, setDoc] = useState<Document | null>(null);
  const [height, setHeight] = useState(800), [paneW, setPaneW] = useState(1000);
  const [rects, setRects] = useState<Record<string, Rect>>({});
  const [drop, setDrop] = useState<{ y: number; to: number } | null>(null);
  const clickPoint = useRef<{ x: number; y: number } | undefined>(undefined);
  const scale = Math.min(1, (paneW - 32) / device);

  const measure = () => {
    if (!doc) return;
    const r: Record<string, Rect> = {};
    doc.querySelectorAll<HTMLElement>("[data-section-id]").forEach((el) => { const b = el.getBoundingClientRect(); r[el.dataset.sectionId!] = { top: b.top, left: b.left, width: b.width, height: b.height }; });
    setRects(r); setHeight(doc.documentElement.scrollHeight);
  };
  const measureRef = useRef(measure); measureRef.current = measure;

  useEffect(() => { const ro = new ResizeObserver(([e]) => setPaneW(e.contentRect.width)); ro.observe(pane.current!); return () => ro.disconnect(); }, []);
  useEffect(() => { if (!doc) return; const ro = new ResizeObserver(() => measureRef.current()); ro.observe(doc.body); return () => ro.disconnect(); }, [doc]);
  useLayoutEffect(() => { if (doc) { annotate(doc, page, locale); measure(); } }, [doc, page, locale, device, editing]);
  useLayoutEffect(() => { doc?.querySelectorAll("[data-section-id]").forEach((el) => el.classList.toggle("is-sel", (el as HTMLElement).dataset.sectionId === selected)); }, [doc, selected, page]);
  useEffect(() => { useStore.setState({ editing: null }); }, [locale, device]);

  // Events from inside the iframe (same origin, so plain listeners): select, hover, start editing, undo/redo keys.
  useEffect(() => {
    if (!doc) return;
    const st = useStore.getState, sec = (t: EventTarget | null) => (t as HTMLElement | null)?.closest?.("[data-section-id]") as HTMLElement | null;
    const click = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("[data-editing]")) return;
      e.preventDefault();
      const s = sec(e.target), id = s?.dataset.sectionId ?? null, field = (e.target as HTMLElement).closest<HTMLElement>("[data-field]")?.dataset.field;
      if (id && field && st().selected === id) { clickPoint.current = { x: e.clientX, y: e.clientY }; useStore.setState({ editing: { id, field } }); }
      else useStore.setState({ selected: id, editing: null });
    };
    const move = (e: MouseEvent) => { const id = sec(e.target)?.dataset.sectionId ?? null; if (id !== st().hovered) useStore.setState({ hovered: id }); };
    const leave = () => useStore.setState({ hovered: null });
    doc.addEventListener("click", click); doc.addEventListener("mousemove", move); doc.documentElement.addEventListener("mouseleave", leave);
    doc.addEventListener("keydown", onUndoKeys);
    return () => { doc.removeEventListener("click", click); doc.removeEventListener("mousemove", move); doc.documentElement.removeEventListener("mouseleave", leave); doc.removeEventListener("keydown", onUndoKeys); };
  }, [doc]);

  // Tiptap session for the field being edited.
  useEffect(() => {
    if (!doc || !editing) return;
    const target = doc.querySelector<HTMLElement>(`[data-section-id="${editing.id}"] [data-field="${editing.field}"]`);
    const cur = st().page.sections.find((s) => s.id === editing.id)?.props[editing.field] as LText | undefined;
    if (!target) return;
    const loc = st().locale;
    return startInline(target, tr(cur, loc), {
      point: clickPoint.current,
      onChange: (t) => st().setProp(editing.id, [editing.field, loc], t === "" && loc !== "en" ? undefined : t, "Edit text"),
      onDone: () => useStore.setState({ editing: null }),
    });
  }, [doc, editing?.id, editing?.field]);

  // Dragging the grip on the canvas: compute the insertion slot from the pointer position over the section rects.
  const ids = page.sections.map((s) => s.id);
  const slot = (ev: { active: any; delta: { y: number } }) => {
    const a = ev.active; if (a.data.current?.kind !== "cv") return null;
    const from = ids.indexOf(a.data.current.id), r0 = rects[a.data.current.id], y = r0.top + r0.height / 2 + ev.delta.y / scale;
    const others = ids.filter((_, i) => i !== from), to = others.filter((id) => rects[id].top + rects[id].height / 2 < y).length;
    const line = to < others.length ? rects[others[to]].top : rects[others[others.length - 1]].top + rects[others[others.length - 1]].height;
    return { from, to, y: line };
  };
  useDndMonitor({
    onDragMove: (e) => { const r = slot(e); setDrop(r && { y: r.y, to: r.to }); },
    onDragEnd: (e) => { const r = slot(e); setDrop(null); if (r) st().reorder(r.from, r.to); },
    onDragCancel: () => setDrop(null),
  });

  const box = (id: string) => { const r = rects[id]; return r && { top: r.top * scale, left: r.left * scale, width: r.width * scale, height: r.height * scale }; };
  const sel = selected && box(selected), hov = hovered && hovered !== selected && box(hovered);
  return (
    <div className="pane" ref={pane}>
      <div className="stage" ref={stage} style={{ width: device * scale, height: height * scale }}>
        <iframe ref={frame} title="canvas" className="frame" srcDoc={SKELETON} onLoad={() => setDoc(frame.current!.contentDocument)}
          style={{ width: device, height, transform: `scale(${scale})` }} />
        {doc && createPortal(renderPage(page, softGlowBeauty, locale), doc.body)}
        <div className="overlay" data-testid="overlay">
          {hov && !drop && <div className="ol ol-hover" style={hov} />}
          {sel && <div className="ol ol-sel" style={sel}>
            <span className="tag">{typeLabel[page.sections.find((s) => s.id === selected)!.type]}</span>
            {!editing && <Grip id={selected!} />}
          </div>}
          {drop && <div className="ol-drop" style={{ top: drop.y * scale - 2 }} />}
        </div>
      </div>
    </div>
  );
}
const st = useStore.getState;

function Grip({ id }: { id: string }) {
  const { setNodeRef, listeners, isDragging, transform } = useDraggable({ id: `cv-${id}`, data: { kind: "cv", id } });
  return <button ref={setNodeRef} {...listeners} tabIndex={-1} className="grip" aria-label="Drag section on canvas"
    style={{ transform: transform ? `translate3d(0,${transform.y}px,0)` : undefined, opacity: isDragging ? 0.7 : 1 }}>⠿</button>;
}

export function onUndoKeys(e: KeyboardEvent) {
  if (!(e.metaKey || e.ctrlKey) || e.altKey) return;
  const k = e.key.toLowerCase();
  if (k === "z") { e.preventDefault(); e.shiftKey ? st().redo() : st().undo(); }
  else if (k === "y") { e.preventDefault(); st().redo(); }
}
