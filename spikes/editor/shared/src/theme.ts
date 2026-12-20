import { z } from "zod";
import raw from "./soft-glow-beauty.json";

const hex = z.string().regex(/^#[0-9A-Fa-f]{6}$/);
const ColorSchemeSchema = z.object({
  id: z.enum(["scheme-1", "scheme-2", "scheme-3", "scheme-4"]),
  name: z.string(),
  background: hex, surface: hex, text: hex, textMuted: hex, heading: hex,
  buttonPrimaryBg: hex, buttonPrimaryText: hex, buttonSecondaryText: hex, buttonSecondaryBorder: hex,
  border: hex, inputBorder: hex, link: hex, badgeBg: hex, badgeText: hex, saleText: hex,
  autoFixedButton: z.boolean(),
  contrast: z.record(z.string(), z.number()),
});
const radiusSet = z.object({ button: z.number(), input: z.number(), card: z.number(), image: z.number(), badge: z.number() });
const spaceSet = z.object({
  sectionY: z.object({ mobile: z.number(), desktop: z.number() }),
  gridGap: z.object({ mobile: z.number(), desktop: z.number() }),
});
const scale = z.object({ display: z.number(), h1: z.number(), h2: z.number(), h3: z.number(), h4: z.number(), bodyLg: z.number(), body: z.number(), small: z.number(), caption: z.number() });

export const ThemeSchema = z.object({
  schemaVersion: z.literal("1.0"),
  id: z.string(),
  name: z.string(),
  category: z.string(),
  palette: z.object({ primary: hex, accent: hex, background: hex, text: hex, sale: hex }),
  schemes: z.array(ColorSchemeSchema).length(4),
  typography: z.object({
    heading: z.object({ stack: z.string(), weights: z.array(z.number()) }),
    body: z.object({ stack: z.string(), weights: z.array(z.number()) }),
    scale: z.object({ mobile: scale, desktop: scale }),
    lineHeight: z.object({
      latin: z.object({ body: z.number(), heading: z.number() }),
      thai: z.object({ body: z.number(), heading: z.number() }),
    }),
    thaiSizeAdjust: z.number(),
  }),
  radius: z.object({ default: z.enum(["sharp", "soft", "round"]), presets: z.object({ sharp: radiusSet, soft: radiusSet, round: radiusSet }) }),
  spacing: z.object({
    default: z.enum(["compact", "comfortable", "airy"]),
    containerMax: z.number(),
    gutter: z.object({ mobile: z.number(), desktop: z.number() }),
    presets: z.object({ compact: spaceSet, comfortable: spaceSet, airy: spaceSet }),
  }),
  buttons: z.object({ sizes: z.object({ sm: z.number(), md: z.number(), lg: z.number() }) }),
  cards: z.object({ imageRatio: z.string(), textAlign: z.enum(["left", "center"]) }),
  motion: z.object({ durationMs: z.number(), easing: z.string() }),
  homeSections: z.array(z.object({ section: z.string(), variant: z.string(), scheme: z.string() })),
});
export type Theme = z.infer<typeof ThemeSchema>;
export type ColorScheme = z.infer<typeof ColorSchemeSchema>;

/** Parsed + validated preset (throws at import time if the JSON drifts from the schema). */
export const softGlowBeauty: Theme = ThemeSchema.parse(raw);

/** Theme tokens -> CSS custom properties. Scheme classes: .scheme-1 .. .scheme-4 */
export function themeToCss(t: Theme): string {
  const r = t.radius.presets[t.radius.default];
  const sp = t.spacing.presets[t.spacing.default];
  const m = t.typography.scale.mobile, d = t.typography.scale.desktop;
  const root = `:root{
--font-heading:${t.typography.heading.stack};--font-body:${t.typography.body.stack};
--r-button:${r.button}px;--r-input:${r.input}px;--r-card:${r.card}px;--r-image:${r.image}px;--r-badge:${r.badge}px;
--section-y:${sp.sectionY.mobile}px;--grid-gap:${sp.gridGap.mobile}px;--gutter:${t.spacing.gutter.mobile}px;--container:${t.spacing.containerMax}px;
--fs-display:${m.display}px;--fs-h1:${m.h1}px;--fs-h2:${m.h2}px;--fs-h3:${m.h3}px;--fs-body:${m.body}px;--fs-small:${m.small}px;
--btn-md:${t.buttons.sizes.md}px;--motion:${t.motion.durationMs}ms ${t.motion.easing};
--lh-body:${t.typography.lineHeight.latin.body};--lh-heading:${t.typography.lineHeight.latin.heading};
}
@media(min-width:900px){:root{--section-y:${sp.sectionY.desktop}px;--grid-gap:${sp.gridGap.desktop}px;--gutter:${t.spacing.gutter.desktop}px;--fs-display:${d.display}px;--fs-h1:${d.h1}px;--fs-h2:${d.h2}px;--fs-h3:${d.h3}px}}
:lang(th){--lh-body:${t.typography.lineHeight.thai.body};--lh-heading:${t.typography.lineHeight.thai.heading}}`;
  const schemes = t.schemes.map((s) => `.${s.id}{--bg:${s.background};--surface:${s.surface};--text:${s.text};--muted:${s.textMuted};--heading:${s.heading};--btn-bg:${s.buttonPrimaryBg};--btn-text:${s.buttonPrimaryText};--btn2-text:${s.buttonSecondaryText};--btn2-border:${s.buttonSecondaryBorder};--border:${s.border};--link:${s.link};--badge-bg:${s.badgeBg};--badge-text:${s.badgeText};--sale:${s.saleText}}`).join("\n");
  return `${root}\n${schemes}`;
}
