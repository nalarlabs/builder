// Glue: our Zod schemas stay the source of truth. This file (a) turns each schema's .meta() into Puck fields,
// (b) converts our Page <-> Puck Data, (c) renders every Puck component with the shared section component.
import type { ReactNode } from "react";
import type { z } from "zod";
import type { ComponentConfig, Config, Data, Field } from "@puckeditor/core";
import { sectionRegistry, themeToCss, storefrontCss, softGlowBeauty, type Page, type SectionType, type Locale, type FieldMeta } from "@spike/shared";
import { ImageField } from "./ImageField";

type Z = z.ZodType;
const def = (s: Z) => (s as any)._zod.def as any;
const meta = (s: Z) => ((s as any).meta?.() ?? {}) as Partial<FieldMeta>;
const isLText = (s: Z) => def(s).type === "object" && "en" in def(s).shape;

const humanize = (v: string) => v.replace(/^scheme-/, "Scheme ").replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());
const LANG_LABEL: Record<Locale, string> = { en: "English", th: "ภาษาไทย (Thai)" };

/** One Zod field -> one Puck field. `locale` decides which language of a per-locale text is shown. */
export function toPuckField(s: Z, locale: Locale): Field {
  const m = meta(s), label = m.label;
  const d = def(s);
  if (isLText(s)) {
    const multi = m.control === "textarea";
    // Only the active locale is editable; the other is kept in data untouched. Inline editing (contentEditable) on the canvas.
    return { type: "object", label, objectFields: { [locale]: { type: multi ? "textarea" : "text", label: LANG_LABEL[locale], contentEditable: true } } } as Field;
  }
  if (d.type === "array") {
    const el = d.element as Z;
    return { type: "array", label, max: (s as any).maxLength ?? undefined, arrayFields: fieldsOf(el, locale, true) as any,
      getItemSummary: (it: any) => it.label?.[locale] ?? it.label?.en ?? "Item", defaultItemProps: { label: { en: "New", th: "ใหม่" }, href: "#" } } as Field;
  }
  if (d.type === "enum") return { type: "select", label, options: (m.options ?? Object.values(d.entries)).map((v) => ({ label: humanize(String(v)), value: v })) };
  if (d.type === "number") return { type: "number", label, min: (s as any).minValue ?? undefined, max: (s as any).maxValue ?? undefined };
  if (m.control === "image") return { type: "custom", label, render: ImageField as any };
  return { type: m.control === "textarea" ? "textarea" : "text", label };
}
/** "More options": these keys are hidden until the owner switches the toggle on (Puck has no built-in Simple/Advanced split). */
const ADVANCED = new Set(["scheme", "imageAlt", "ctaHref", "nav", "links", "limit"]);
export function fieldsOf(schema: Z, locale: Locale, advanced = true) {
  const shape = def(schema).shape as Record<string, Z>;
  return Object.fromEntries(Object.entries(shape).map(([k, s]) => [k, { ...toPuckField(s, locale), visible: advanced || !ADVANCED.has(k) }]));
}
const defaultFor = (s: Z): unknown => {
  const d = def(s), m = meta(s);
  if (isLText(s)) return { en: "", th: "" };
  if (d.type === "array") return [];
  if (d.type === "enum") return d.entries[Object.keys(d.entries)[0]];
  if (d.type === "number") return (s as any).minValue ?? 0;
  return m.control === "image" ? "/img/hero.webp" : "";
};

/** Page <-> Puck Data. Section id becomes props.id (Puck's own id slot); everything else is untouched. */
export const pageToData = (page: Page): Data => ({
  root: { props: { pageId: page.id, title: page.title } as any },
  content: page.sections.map((s) => ({ type: s.type, props: { ...s.props, id: s.id } })),
  zones: {},
});
export const dataToPage = (data: Data): Page => ({
  id: String((data.root as any).props?.pageId ?? "home"),
  title: String((data.root as any).props?.title ?? ""),
  sections: data.content.map((c) => { const { id, ...props } = c.props as Record<string, unknown> & { id: string }; return { id, type: c.type as SectionType, props }; }),
});

const css = themeToCss(softGlowBeauty) + storefrontCss;

/** Puck config for one locale. Changing locale rebuilds fields (which language is editable) and the canvas language. */
export function buildConfig(locale: Locale, advanced = true): Config {
  const components: Record<string, ComponentConfig<any>> = {};
  for (const [type, entry] of Object.entries(sectionRegistry)) {
    const schema = entry.schema as unknown as Z;
    components[type] = {
      label: humanize(type),
      fields: fieldsOf(schema, locale, advanced) as any,
      defaultProps: Object.fromEntries(Object.entries(def(schema).shape as Record<string, Z>).map(([k, s]) => [k, defaultFor(s)])),
      render: ({ puck: _p, id, editMode: _e, ...props }: any) => (
        <div data-section-id={id} data-section-type={type}>{(entry.render as (p: never, c: { locale: Locale }) => ReactNode)(props as never, { locale })}</div>
      ),
    };
  }
  return {
    components,
    root: {
      render: ({ children }: { children: ReactNode }) => (
        <div className="store" lang={locale}><style dangerouslySetInnerHTML={{ __html: css }} />{children}</div>
      ),
    },
  } as Config;
}
