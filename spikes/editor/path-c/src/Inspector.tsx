import { useState } from "react";
import { sectionRegistry, type FieldMeta, type LText } from "@spike/shared";
import { useStore } from "./store";
import { typeLabel } from "./labels";

type Path = (string | number)[];
const meta = (s: any): Partial<FieldMeta> => s.meta?.() ?? {};
const kind = (s: any): string => s._zod.def.type;

/** Inspector: walks the section's Zod schema; label + control come from `.meta()`. */
export function Inspector() {
  const { page, selected, locale } = useStore();
  const sec = page.sections.find((s) => s.id === selected);
  if (!sec) return <aside className="inspector"><p className="muted">Click a section on the canvas or in the list to edit it.</p></aside>;
  const schema = sectionRegistry[sec.type].schema as any;
  return (
    <aside className="inspector" aria-label="Inspector">
      <h2>{typeLabel[sec.type]}</h2>
      {Object.entries(schema.shape).map(([k, f]) => <Field key={`${sec.id}.${k}.${locale}`} id={sec.id} schema={f} value={sec.props[k]} path={[k]} label={meta(f).label ?? k} />)}
    </aside>
  );
}

function Field({ id, schema, value, path, label }: { id: string; schema: any; value: any; path: Path; label: string }) {
  const locale = useStore((s) => s.locale), set = useStore((s) => s.setProp);
  const m = meta(schema), name = `${id}.${path.join(".")}`;
  if (kind(schema) === "array") return (
    <fieldset><legend>{label}</legend>
      {(value as any[]).map((item, i) => <Field key={i} id={id} schema={schema._zod.def.element} value={item} path={[...path, i]} label={`#${i + 1}`} />)}
    </fieldset>);
  if (m.control === "text" || m.control === "textarea") {            // LText: edits the current editor locale
    const t = value as LText, v = t[locale] ?? "", put = (x: string) => set(id, [...path, locale], x === "" && locale !== "en" ? undefined : x, `Edit ${label}`);
    return <label>{label} <small>{locale.toUpperCase()}</small>
      {m.control === "textarea" ? <textarea name={name} rows={3} value={v} placeholder={t.en} onChange={(e) => put(e.target.value)} />
        : <input name={name} value={v} placeholder={t.en} onChange={(e) => put(e.target.value)} />}</label>;
  }
  if (kind(schema) === "object") return (
    <fieldset className="sub">{Object.entries(schema.shape).map(([k, f]) => <Field key={k} id={id} schema={f} value={value[k]} path={[...path, k]} label={meta(f).label ?? k} />)}</fieldset>);
  if (kind(schema) === "enum") return <label>{label}<select name={name} value={value} onChange={(e) => set(id, path, e.target.value, `Change ${label}`)}>{(m.options ?? schema.options).map((o: string) => <option key={o}>{o}</option>)}</select></label>;
  if (kind(schema) === "number") return <Num name={name} label={label} value={value} min={schema.minValue} max={schema.maxValue} onCommit={(n) => set(id, path, n, `Change ${label}`)} />;
  if (m.control === "image") return <label>{label}<input name={name} value={value} onChange={(e) => set(id, path, e.target.value, `Change ${label}`)} /></label>;
  return <label>{label}<input name={name} value={value} onChange={(e) => set(id, path, e.target.value, `Change ${label}`)} /></label>;
}

/** Number input keeps its own text while typing and only commits values the schema accepts. */
function Num({ name, label, value, min, max, onCommit }: { name: string; label: string; value: number; min?: number; max?: number; onCommit(n: number): void }) {
  const [txt, setTxt] = useState(String(value));
  return <label>{label}<input name={name} type="number" min={min} max={max} value={txt}
    onChange={(e) => { setTxt(e.target.value); const n = Number(e.target.value); if (e.target.value !== "" && Number.isInteger(n) && n >= (min ?? -Infinity) && n <= (max ?? Infinity)) onCommit(n); }}
    onBlur={() => setTxt(String(useStore.getState().page.sections.length && value))} /></label>;
}
