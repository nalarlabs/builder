import type { ReactNode } from "react";
import { z } from "zod";
import { LText, tr, type Locale } from "./i18n";
import { formatMoney, products as allProducts } from "./products";

/** Field metadata the inspector is generated from. */
export type FieldMeta = { label: string; control: "text" | "textarea" | "image" | "select" | "number" | "link"; options?: string[]; help?: string };
const lt = (label: string, control: "text" | "textarea" = "text") => LText.meta({ label, control } satisfies FieldMeta);
const img = (label: string) => z.string().meta({ label, control: "image" } satisfies FieldMeta);
const scheme = z.enum(["scheme-1", "scheme-2", "scheme-3", "scheme-4"]).meta({ label: "Colour scheme", control: "select", options: ["scheme-1", "scheme-2", "scheme-3", "scheme-4"] } satisfies FieldMeta);
const variant = (opts: [string, ...string[]]) => z.enum(opts).meta({ label: "Layout", control: "select", options: opts } satisfies FieldMeta);
const link = z.object({ label: lt("Label"), href: z.string().meta({ label: "Link", control: "link" } satisfies FieldMeta) });

export const HeaderSchema = z.object({
  scheme, variant: variant(["logo-center", "logo-left"]),
  logoText: lt("Store name"),
  nav: z.array(link).max(6).meta({ label: "Menu", control: "text" }),
});
export const HeroSchema = z.object({
  scheme, variant: variant(["split", "centered-text"]),
  eyebrow: lt("Small label"), heading: lt("Heading"), body: lt("Text", "textarea"),
  ctaLabel: lt("Button text"), ctaHref: z.string().meta({ label: "Button link", control: "link" } satisfies FieldMeta),
  image: img("Image"), imageAlt: lt("Image description"),
});
export const ProductGridSchema = z.object({
  scheme, variant: variant(["grid", "grid-large"]),
  heading: lt("Heading"),
  limit: z.number().int().min(2).max(12).meta({ label: "Number of products", control: "number" } satisfies FieldMeta),
});
export const ImageWithTextSchema = z.object({
  scheme, variant: variant(["image-left", "image-right"]),
  heading: lt("Heading"), body: lt("Text", "textarea"),
  image: img("Image"), imageAlt: lt("Image description"),
});
export const FooterSchema = z.object({
  scheme, variant: variant(["centered", "columns"]),
  note: lt("Footer text", "textarea"),
  links: z.array(link).max(8).meta({ label: "Links", control: "text" }),
});

type Ctx = { locale: Locale };
const T = (t: LText, c: Ctx) => tr(t, c.locale);
const Btn = ({ href, children }: { href: string; children: ReactNode }) => <a className="btn" href={href}>{children}</a>;

export function Header(p: z.infer<typeof HeaderSchema>, c: Ctx) {
  return (
    <header className={`sec ${p.scheme} header header--${p.variant}`}>
      <div className="wrap header__in">
        <a className="logo" href="/">{T(p.logoText, c)}</a>
        <nav>{p.nav.map((n, i) => <a key={i} href={n.href}>{T(n.label, c)}</a>)}</nav>
      </div>
    </header>
  );
}
export function Hero(p: z.infer<typeof HeroSchema>, c: Ctx) {
  return (
    <section className={`sec ${p.scheme} hero hero--${p.variant}`}>
      <div className="wrap hero__in">
        <div className="hero__text">
          <p className="eyebrow">{T(p.eyebrow, c)}</p>
          <h1>{T(p.heading, c)}</h1>
          <p className="lead">{T(p.body, c)}</p>
          <Btn href={p.ctaHref}>{T(p.ctaLabel, c)}</Btn>
        </div>
        {p.variant === "split" && (
          <img className="hero__img" src={p.image} alt={T(p.imageAlt, c)} width={900} height={1125} fetchPriority="high" decoding="async" />
        )}
      </div>
    </section>
  );
}
export function ProductGrid(p: z.infer<typeof ProductGridSchema>, c: Ctx) {
  return (
    <section className={`sec ${p.scheme} pgrid pgrid--${p.variant}`}>
      <div className="wrap">
        <h2>{T(p.heading, c)}</h2>
        <ul className="pgrid__list">
          {allProducts.slice(0, p.limit).map((pr) => (
            <li key={pr.id} className="card">
              <img src={pr.image} alt={T(pr.alt, c)} width={400} height={400} loading="lazy" decoding="async" />
              <h3>{T(pr.name, c)}</h3>
              <p className="price">
                <span className={pr.compareAt ? "sale" : ""}>{formatMoney(pr.price, c.locale)}</span>
                {pr.compareAt && <s>{formatMoney(pr.compareAt, c.locale)}</s>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
export function ImageWithText(p: z.infer<typeof ImageWithTextSchema>, c: Ctx) {
  return (
    <section className={`sec ${p.scheme} iwt iwt--${p.variant}`}>
      <div className="wrap iwt__in">
        <img src={p.image} alt={T(p.imageAlt, c)} width={720} height={540} loading="lazy" decoding="async" />
        <div><h2>{T(p.heading, c)}</h2><p className="lead">{T(p.body, c)}</p></div>
      </div>
    </section>
  );
}
export function Footer(p: z.infer<typeof FooterSchema>, c: Ctx) {
  return (
    <footer className={`sec ${p.scheme} footer footer--${p.variant}`}>
      <div className="wrap">
        <nav>{p.links.map((n, i) => <a key={i} href={n.href}>{T(n.label, c)}</a>)}</nav>
        <p>{T(p.note, c)}</p>
      </div>
    </footer>
  );
}

/** Registry: one entry per section type. Editors read `schema` (inspector) and `render` (canvas). */
export const sectionRegistry = {
  header: { schema: HeaderSchema, render: Header },
  hero: { schema: HeroSchema, render: Hero },
  "product-grid": { schema: ProductGridSchema, render: ProductGrid },
  "image-with-text": { schema: ImageWithTextSchema, render: ImageWithText },
  footer: { schema: FooterSchema, render: Footer },
} as const;
export type SectionType = keyof typeof sectionRegistry;
