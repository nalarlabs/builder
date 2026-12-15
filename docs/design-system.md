# Design System (v0, from the reference style)

Source: the Notion-style reference on refero.design that our landing page uses. The full original is in `reference/DESIGN.md`. **This file is the source of truth**: where the two differ, follow this file (see "Resolved conflicts" at the bottom). Mood: **warm, tactile, editorial, calm, playful without being decorative.**

> ⚠️ Brand note: we borrow the *style principles*, not Notion's brand. Do not use Notion's logo, name, proprietary fonts (NotionInter, Lyon Text) or character illustrations. Use the open substitutes below and our own brand mark.

This system applies to **our product UI** (the editor, dashboard and marketing site). The **stores our users build** get their own theme presets (Phase 2 defines them).

## Colors

| Token | Hex | Use |
|---|---|---|
| `--color-primary` | `#0075de` | The **only** filled button color. One primary action per screen. |
| `--color-primary-tint` | `#e6f3fe` | Ghost button background, selected/hover tint |
| `--color-canvas` | `#f6f5f4` | Page background (warm paper). Never pure white. |
| `--color-surface` | `#ffffff` | Cards, panels, editor sidebars |
| `--color-text` | `#000000` at alpha 0.95 / 0.6 / 0.4 | Build text hierarchy with alpha, not new greys |
| `--color-text-warm` | `#615d59` | Warm body text |
| `--color-text-muted` | `#757575` | Helper text, secondary nav |
| `--color-border` | `rgba(0,0,0,0.08)` | Hairline borders (instead of shadows) |
| `--color-ink` | `#02093a` | Dark contrast cards (use rarely) |
| Accents | Marigold `#ffb110`, Coral `#f64932`, Saffron `#e89d01`, Mocha `#b18164`, Sky `#62aef0` | Decorative panels, tags, empty states. Never for buttons. |
| Danger | `#e32d14` | Destructive actions and errors only |

## Typography
- **UI and display:** Inter (weights 400 / 500 / 600 / 700)
- **Editorial accent (rare):** Source Serif 4. Intros and quotes only, never UI labels.

| Role | Size / line-height / weight | Tracking |
|---|---|---|
| display | 72 / 1.21 / 500 | -2px |
| display-sm | 54 / 1.04 / 700 | -1.9px |
| heading | 40 / 1.5 / 400 | normal |
| heading-sm | 22 / 1.27 / 700 | -0.24px |
| subheading | 20 / 1.4 / 400 | normal |
| body | 16 / 1.5 / 400 | normal |
| body-sm (editor default) | 14 / 1.43 / 400 | normal |
| caption | 12 / 1.33 / 400 | +0.12px |

## Spacing, radius, elevation
- Spacing: 4px base. Scale: 4, 8, 12, 16, 20, 24, 32, 64, 80. Card padding 24, element gap 8, section gap 80. Max width 1440.
- Radius: 4 (outlined small buttons), **8 (buttons, inputs)**, **12 (cards; the maximum for rectangles)**, 9999 (pills/tags only).
- Elevation: cards use a hairline border and **no shadow**. Only floating things (menus, popovers, drag previews, product mockups) get `0 4px 12px rgba(0,0,0,0.1)`.

## Components
- **Primary button:** `#0075de`, white 14px/500 text, radius 8, padding 6×15.
- **Ghost button:** `#e6f3fe` background, `#0075de` text.
- **Text button:** transparent, 95% black.
- **Pill tag:** accent fill, radius 9999, padding 4×12.
- **Card:** white, radius 12, padding 24, hairline border.
- **Inputs:** (not in the reference; define them in Phase 2) radius 8, hairline border, 36px tall, primary-colored focus ring.

- **Hero highlight pill (signature device):** wraps one key word in a headline. Peach `#f6d5b8`, Marigold or Coral fill, black text, radius 9999, padding 8×24. Use once per hero, never in the editor UI.
- **Muted nav link:** 54% black, padding 12×16, darkens to full black on hover, no underline.
- **Sticky top bar (64px):** the only bar with a shadow: `0 0.7px 1.462px rgba(0,0,0,0.015), 0 3px 9px rgba(0,0,0,0.03)`.

## Surfaces (bottom to top)
0. Canvas `#f6f5f4` → 1. White card `#ffffff` → 2. Accent card (accent fill) → 3. Dark card `#02093a` with white text. Never put a warm surface on a white page.

## Motion
- 200ms ease for hover, focus and panel transitions.
- Springy motion only for celebratory moments (first publish, onboarding complete).

## Do / Don't
- ✅ Warm canvas page, white cards. One blue primary action per screen. Flat fills.
- ❌ No gradients, no shadows on content cards, no rectangle radius above 12, no second chromatic button color, no all-black text.

## Resolved conflicts in `reference/DESIGN.md`
The reference contradicts itself in a few places. These are the decisions:
1. **Primary button radius:** its example prompt #4 uses a full pill (9999px), but its component spec and Do-list say 8px. **Use 8px.** Pills are only for tags and the hero highlight.
2. **Fonts:** its CSS variables name `NotionInter` and `Lyon Text`, which are proprietary. **Use Inter and Source Serif 4.** Also, its Lyon Text fallback stack lists sans-serif fonts. The serif needs a serif fallback: `'Source Serif 4', Georgia, serif`.
3. **Midnight Ink `#02093a`:** described there as a "violet wash", but it is a deep navy. **Use it only for dark contrast cards**, not as a background wash.
4. **Subheading line-height:** the reference says 1.0, which clips descenders across multiple lines. **Use 1.4.**
5. **Peach `#f6d5b8`:** used in its hero pill but missing from its palette. **Added** as the hero highlight pill color above.
6. **Imagery (illustrated character marks, squiggles):** this is Notion's brand identity. **Do not copy it.** Our own illustration style is decided in Phase 2.
