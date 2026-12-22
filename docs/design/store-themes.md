# Store Theme System and Template Pipeline

Status: draft for Phase 2 (2026-12-19). Owner: design. Works with `docs/design/editor-spec.md` (the "Style" panel) and `docs/design/localization.md`.

This document is about the **stores our users build**. It is not about our own product UI. Our product UI follows `docs/design-system.md`.

## 1. Bottom line

- Every template is **one JSON file** that follows one schema: `themes/<id>/theme.json`. Five starter themes are already written in `docs/design/themes/*.json` (valid JSON, checked).
- The owner does **not** design. The owner picks a brand color, a font pair, corner style, button style and spacing. The theme turns that into **4 color schemes** with fixed rules.
- **Contrast is never left to the owner.** Every text and button color is auto-fixed to at least 4.5:1 (body text) or 3:1 (large text, input borders). All 20 schemes in the 5 starter themes pass this check (numbers in section 6.3).
- Every font pair covers **Latin + Thai** (and Vietnamese for later). Thai gets its own line-height (1.7), no letter-spacing, no uppercase.
- We have **no style files yet** (`reference/styles/` only has a README). So we made 5 original starter themes for fashion, beauty, food, home and modest fashion. We recommend **8 to 12 more style files** (section 7).
- Switching template **never loses content**. Content and theme are stored apart (section 8).
- Themes only **style** the cart, checkout and order status pages; what is on them is fixed in `editor-spec.md` section 17. Premium templates are a one-off purchase or included from the Pro plan.

## 2. The three layers: who controls what

Every value belongs to exactly one layer.

| Layer | Who sets it | Can the owner change it? | Examples |
|---|---|---|---|
| **Theme tokens** | Template author (us) | No. Switching template changes them | Font families on offer, type scale, radius presets, card ratio default, section variants on offer, motion |
| **Owner settings** (Style panel) | Store owner | Yes, from short lists | Brand palette, font pair, Corners, Buttons, Spacing; per section: variant, color scheme, spacing S/M/L, alignment, hide on mobile/desktop |
| **Locked** | Nobody | Never | Minimum body size 16px on mobile, contrast rules, image ratio lock in a grid, focus ring, Thai line-height, max 1 accent per section |

Rule: if a value can make a store look broken, it is locked. If it only changes taste, it is an owner setting.

## 3. Theme token schema

### 3.1 The schema (TypeScript-like)

```ts
type Hex = `#${string}`;
type Corners = "sharp" | "soft" | "round";
type Density = "compact" | "comfortable" | "airy";

interface Theme {
  schemaVersion: "1.0";
  id: string;                 // kebab-case, descriptive, never a brand name
  name: string;               // shown to owners
  category: string;           // e.g. "fashion-apparel"
  personas: string[];         // who it is for (from personas.md)
  mood: string;

  palette: {                  // the 4 inputs + 1 fixed sale color
    primary: Hex;             // OWNER can change
    accent: Hex;              // OWNER can change (optional; default from theme)
    background: Hex;          // theme neutral (owner picks from 3 neutrals)
    text: Hex;                // theme ink (derived from background hue)
    sale: Hex;                // theme-fixed warning/sale color
  };

  schemesMode: "generated";   // schemes are cached output of the derivation rules in 3.3
  schemes: ColorScheme[];     // exactly 4: scheme-1..scheme-4

  typography: {
    heading: FontSpec;        // owner picks a PAIR from a short list; theme gives the default
    body: FontSpec;
    scale: Record<"mobile" | "desktop", Record<TypeStep, number>>; // px, fixed steps
    lineHeight: { latin: {body: number, heading: number}, thai: {body: number, heading: number} };
    letterSpacing: { latinHeading: string, latinBody: string, thai: "0em" };
    textTransform: { latinEyebrow: "uppercase", thai: "none" };
    minBodySizeMobilePx: 16;  // LOCKED
    thaiSizeAdjust: number;   // 1.06: Thai glyphs look small next to Latin
  };

  radius:  { default: Corners; presets: Record<Corners, {button, input, card, image, badge: number}> };
  spacing: { default: Density; unit: 4; scale: number[]; containerMax: number;
             gutter: {mobile: number, desktop: number};
             presets: Record<Density, {sectionY: {mobile, desktop}, gridGap: {mobile, desktop}}>;
             sectionPaddingSteps: {S: 0.5, M: 1, L: 1.5} };
  buttons: { filled: boolean; outline: boolean; sizes: {sm, md, lg: number}; uppercaseLatin: false };
  cards:   { imageRatio: "1:1" | "4:5" | "3:4"; border: boolean;
             textAlign: "left" | "center"; badgePosition: "top-left" | "top-right";
             showSecondImageOnHover: boolean };
  images:  { ratios: {...}; objectFit: "cover"; focalPoint: string; missingImage: string; photography: string };
  motion:  { durationMs: 150; easing: "ease-out"; autoplayCarousel: false; respectReducedMotion: true };
  price:   { weight: number; saleColor: "saleText"; compareAtStyle: string; currencyFormat: string };

  sectionVariants: Record<SectionId, { allowed: string[]; default: string }>;
  homeSections: { section: SectionId; variant: string; scheme: SchemeId }[]; // default home page
  copyDirection: string;      // tone guide for placeholder text
  fonts: { licence: "OFL / Google Fonts"; subsets: ["latin","thai","vietnamese"]; display: "swap" };
}

interface ColorScheme {
  id: "scheme-1" | "scheme-2" | "scheme-3" | "scheme-4";
  name: string;
  background: Hex; surface: Hex;
  text: Hex; textMuted: Hex; heading: Hex;
  buttonPrimaryBg: Hex; buttonPrimaryText: Hex;
  buttonSecondaryText: Hex; buttonSecondaryBorder: Hex;   // outline button
  border: Hex;                // decorative hairline
  inputBorder: Hex;           // needs 3:1
  link: Hex;
  badgeBg: Hex; badgeText: Hex;
  saleText: Hex;
  autoFixedButton: boolean;   // true when the owner's primary was changed to pass contrast
  contrast: Record<string, number>; // report, for QA only
}

interface FontSpec {
  latin: string; thai: string; weights: number[]; vietnamese: boolean;
  stack: string;              // full CSS font-family stack, Latin first, Thai second
  note: string;
}
```

`TypeStep` = `display, h1, h2, h3, h4, bodyLg, body, small, caption`.

### 3.2 Plain-English table of the tokens

| Group | What it holds | Layer |
|---|---|---|
| `palette` | 4 colors + sale color. The source of all colors | Owner: primary, accent. Theme: the rest |
| `schemes` | 4 ready-made color sets. Sections choose one | Generated, locked rules |
| `typography.heading/body` | Font pair, weights, CSS stack | Owner picks a pair from the theme's short list |
| `typography.scale` | 9 fixed sizes, mobile and desktop | Theme. Owner cannot set free sizes |
| `typography.lineHeight` | Separate for Latin and Thai | Locked |
| `radius` | Sharp / Soft / Round in px for each element | Owner picks the preset |
| `spacing` | Compact / Comfortable / Airy | Owner picks the preset |
| `buttons` | Filled or outline, 3 heights | Owner picks filled/outline. Pill or not follows Corners |
| `cards` | Product card: image ratio, border, alignment, badge place | Theme (ratio is also a per-grid owner choice in "More options", from 3 values) |
| `images` | Ratios, object-fit, focal point, empty state | Theme + locked |
| `motion` | 150ms, no autoplay | Locked |
| `price` | Weight, sale color, struck-through old price | Theme |
| `sectionVariants` | Which layouts each section offers, and the default | Theme |
| `homeSections` | Order of sections on a new store's home page | Theme (owner reorders later) |

### 3.3 Color: how schemes are made from the palette

Input: `primary`, `accent`, `background` (neutral), `text` (ink), `sale`. Output: 4 schemes. All math uses the WCAG 2.x contrast formula. The generator runs in the editor and in the publish step, so editor and store always match.

| Scheme | Name | Background | Surface (cards) | Text | Primary button |
|---|---|---|---|---|---|
| `scheme-1` | Base | `background` | `background` mixed 65% to white | `text` | `primary` (fixed if needed) |
| `scheme-2` | Soft tint | `background` mixed 6% to `primary` | its background mixed 70% to white | `text` | same as scheme 1 |
| `scheme-3` | Brand | `primary` (fixed if needed) | 10% darker (white text) or 10% lighter (dark text) | white or `text`, whichever passes | Inverse: button = text color, button text = scheme background |
| `scheme-4` | Dark | `text` mixed 20% with `primary`, set to lightness 11% | background mixed 7% to white | `background` (the light neutral) | `accent`, lightened until it passes on the dark background |

Derived values for every scheme:

| Value | Rule |
|---|---|
| `heading` | Same as `text` |
| `textMuted` | `text` mixed toward the background by 38%. If it fails, try 30%, 22%, 14%, 7%. Must reach **4.5:1 on both background and surface**. If none pass, use `text` |
| `link` | `primary`; lightness moved in 3% steps until **4.5:1** on the background. Links in running text are always underlined too (not color only) |
| `border` | `text` mixed 86% to the background. Decoration only (hairline) |
| `inputBorder` | `text` mixed 50% to the background, fixed to **3:1** on the background |
| `badgeBg` / `badgeText` | `sale` color with white text (or `text` if white fails). Contrast **4.5:1** |
| `saleText` | `sale` fixed to **4.5:1** on the scheme background. If no shade passes (mid-tone backgrounds), use the scheme `text` color |
| `buttonPrimaryText` | White first. If white fails 4.5:1, darken the button color in 3% lightness steps (max 16 steps). Dark text is used only when the color is very light (white under 2.6:1) or in the dark scheme |

### 3.4 Contrast rules (summary)

| What | Minimum | Auto-fix |
|---|---|---|
| Body text, muted text, link text, button label, badge label | 4.5:1 | Move lightness in 3% steps; swap white or dark text |
| Large text (24px+ or 19px bold+), input borders, focus ring | 3:1 | Same |
| Decorative hairlines and dividers | None | Not checked |
| Text over a photo (hero) | 4.5:1 against the **darkest/lightest part** of the image | Dark overlay 0.35 to 0.55 is added automatically behind text |

When the owner changes `primary` and a fix is needed, the editor shows a small notice: "We made your color a little darker so the text can be read." (`autoFixedButton: true`). The owner can undo the notice but not the fix.

### 3.5 Typography

**Font pair rule.** Each pair has a heading family and a body family. Thai is always covered: either by the family itself or by a named Thai fallback that sits second in the stack. Browsers pick the font per character, so Latin letters use the first family and Thai letters use the second.

| Thing | Rule |
|---|---|
| Licence | Open licence only (Google Fonts, OFL). No proprietary fonts |
| Stack format | `'Latin family', 'Thai family', generic` |
| Subsets | Latin, Thai, Vietnamese. Subset and self-host as WOFF2. Load only weights in use |
| Max files per store | 2 families, 2 weights each. Target under 80 KB of fonts on first view (estimate; measure in the spike) |
| `font-display` | `swap` |
| Thai size | `size-adjust: 106%` on the Thai fallback so Thai text looks as large as Latin (unverified; check with real Thai text) |

**Type scale (fixed steps).** Same steps for every theme. A theme may only choose the heading weight and tracking.

| Step | Mobile px | Desktop px | Use |
|---|---|---|---|
| `display` | 34 | 56 | Hero title only |
| `h1` | 28 | 44 | Page title |
| `h2` | 24 | 34 | Section title |
| `h3` | 20 | 26 | Card title, sub-section |
| `h4` | 18 | 20 | Small headings |
| `bodyLg` | 18 | 19 | Intro text |
| `body` | 16 | 16 | Default text. **Never below 16 on mobile** |
| `small` | 14 | 14 | Helper text, product meta |
| `caption` | 12 | 12 | Legal, tiny labels. Never for prices or buttons |

| | Latin | Thai |
|---|---|---|
| Body line-height | 1.5 | **1.7** |
| Heading line-height | 1.15 to 1.25 (per theme) | **1.4** (Thai marks above and below get clipped below this) |
| Letter-spacing | Headings: -0.01em to 0 (per theme). Body: 0 | **Always 0** |
| Uppercase | Allowed only for small "eyebrow" labels | **Never** (Thai has no case) |
| Italic | Allowed | Avoid. Thai fonts have no true italic |

Indonesian and English use the Latin rules. Indonesian words are long, so headings may wrap onto 3 lines on mobile. See QA in section 5.8.

### 3.6 Spacing and density

Base unit 4px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Container max width 1200. Gutter 16 (mobile) and 24 (desktop).

| Preset | Section top/bottom mobile | Desktop | Grid gap mobile | Desktop |
|---|---|---|---|---|
| Compact | 32 | 56 | 8 | 16 |
| Comfortable | 48 | 80 | 12 | 24 |
| Airy | 72 | 120 | 16 | 32 |

Per section, "More options" has top/bottom S/M/L. S = 0.5x, M = 1x, L = 1.5x of the preset.

### 3.7 Corners (radius presets, px)

| Element | Sharp | Soft | Round |
|---|---|---|---|
| Button | 2 | 8 | 9999 (pill) |
| Input | 2 | 8 | 14 |
| Product/content card | 0 | 12 | 24 |
| Image | 0 | 8 | 20 |
| Badge | 2 | 6 | 9999 |

Locked: no radius above 24 on a rectangle. Pills are only for buttons and badges in Round.

### 3.8 Buttons

| | Filled | Outline |
|---|---|---|
| Background | `buttonPrimaryBg` | transparent |
| Text | `buttonPrimaryText` | `buttonSecondaryText` |
| Border | none | 1.5px `buttonSecondaryBorder` |
| Hover | 8% darker (light schemes) or lighter (dark scheme) | fill with 8% tint |

Heights: small 36 to 40, medium 44 to 48, large 52 to 56 (all at least 44 for touch, except small which is used only on desktop). Label weight 600. No uppercase, no letter-spacing. Max **one filled button per section**; the second one is outline.

### 3.9 Cards, images, price

| Item | Rule |
|---|---|
| Product card | Image, name (max 2 lines, then "..."), price, optional badge. Add-to-chat button is below the card only in `grid-large` |
| Image ratio | `1:1`, `4:5` or `3:4`. **One ratio per grid.** All images in a grid are cropped to it (object-fit cover) |
| Focal point | Each image has an owner-set focal point (tap on the image). Default center. Used for every crop (card, hero mobile and desktop) |
| Hero crops | Mobile 4:5, desktop 16:9, each with its own crop from the same focal point |
| Missing image | Neutral surface color with the first letter of the product name. Never a broken-image icon |
| Badge | One badge per card ("Sale", "New", "Sold out"). Position by theme |
| Price | Weight 600. Sale price in `saleText`. Old price struck through in `textMuted`. No decimals. Format comes from the country pack: THB `฿1,290`, IDR `Rp 129.000` |
| Sold out | Image 60% opacity, badge "Sold out", button disabled |

### 3.10 Motion

150ms ease-out on hover and focus only. No parallax, no scroll animation, no autoplay carousels. Rotating announcement bar changes every 5s and stops on touch. Respect `prefers-reduced-motion`. Why: speed on mid-range Android, and calm feel.

### 3.11 Section variants

A **variant** is a named layout of one section (an owner sees a small picture). Ids below are fixed. A theme lists which ones it offers and which is the default.

| Section id | Variants (id: what it looks like) |
|---|---|
| `announcement-bar` | `static`: one line. `rotating`: up to 3 lines, auto-change |
| `header` | `logo-left`: logo left, menu right. `logo-center`: logo centered, menu below or in menu button. `stacked`: logo above, menu below (good for long names) |
| `hero` | `full-image`: photo with text on top. `split`: text one side, photo other. `centered-text`: text on a color, no photo. `product-spotlight`: one product, big, with price |
| `product-grid` | `grid`: 2 columns mobile, 4 desktop. `grid-large`: 1 column mobile (big cards), 3 desktop. `carousel`: swipe row |
| `featured-product` | `side-by-side`: photo and details. `stacked`: photo above details |
| `collection-list` | `tiles`: image tiles with names. `circles`: round images. `list`: text links with small image |
| `image-with-text` | `image-left`, `image-right`, `overlay` (text on the photo) |
| `testimonials` | `cards`: 3 cards. `quote-single`: one big quote. `carousel`: swipe |
| `trust-strip` | `icons-row`: icon + short text, 3 to 4 items. `compact-bar`: one line |
| `faq` | `accordion`: one column. `two-column`: questions left, answers right (desktop; accordion on mobile) |
| `chat-order-banner` | `bar`: full-width strip. `card`: framed box with a short text (shows a QR code on laptops). `floating-button`: fixed button at bottom-right, with a screen-edge safe area; never on by default, the owner adds it |
| `gallery` | `grid`: square tiles. `strip`: one horizontal row. `mosaic`: mixed sizes (fixed pattern, no owner control) |
| `footer` | `simple`: one block. `columns`: 3 to 4 link columns. `centered`: logo, links, social, centered |

**More variants the renderer supports** (from `docs/design/editor-spec.md` section 7; no starter theme uses them yet, a theme may offer them): `hero.slides` (Later), `product-grid.list`, `image-with-text.image-top`, `image-with-text.two-images`, `testimonials.screenshots` (LINE/WhatsApp screenshot cards), `faq.with-contact`, `gallery.carousel`.

Every theme must offer **at least 2 variants** for every section, so owners always have a choice. For the system pages (`product-page`, `collection-page`, `cart`, `checkout`, `about`, `contact`, `policy`) the theme sets style only. Layout is fixed. The `checkout` and `order-status` layouts are fixed by us (`editor-spec.md` 17.2); themes style them (section 9).

`chat-order-banner` text and link come from the country pack: LINE in Thailand, WhatsApp in Indonesia.

### 3.12 Locked values (guardrails list)

See section 4 for the reasons. Locked means: not in the Style panel, not in "Advanced", not in code-level overrides by owner.

## 4. Guardrails

The goal: any combination of owner choices looks good. These rules are enforced in code, not only in the UI.

| # | Rule | How it is enforced |
|---|---|---|
| G1 | Limited choices. Colors: swatches first, custom hex under "More options". Fonts: a pair from a list of 4 to 6. Sizes: fixed steps | UI offers only valid values |
| G2 | Contrast is auto-fixed (section 3.4). Text on any scheme is always readable | Scheme generator; publish is blocked if a check fails |
| G3 | Text color is not free. Owner can only pick a **color scheme** for a section, not a text color | No text-color control exists |
| G4 | Max **one accent color per section**. A section uses one scheme and one filled button | Schema allows one scheme id per section |
| G5 | Body text is at least 16px on mobile. Caption is 12px and not used for prices, buttons or main info | Type steps are fixed |
| G6 | Heading limits: max 80 characters, max 3 lines on mobile. Longer text is cut with "..." in cards, and the editor warns in sections | Character counter + CSS line-clamp |
| G7 | One image ratio per grid. Images are cropped to it with the focal point | Grid sets `aspect-ratio` and `object-fit: cover` |
| G8 | Image text overlay always gets a dark or light overlay so the text passes 4.5:1 | Auto overlay |
| G9 | Section widths: container max 1200, full-bleed only for images and colored bands | Layout is fixed per variant |
| G10 | No free spacing numbers. Only S/M/L and the 3 density presets | Controls are choice lists |
| G11 | Variants are pre-tested layouts. No free resizing or dragging inside a section | Direct manipulation moves sections and blocks, not pixels |
| G12 | Thai rules (line-height 1.7, no tracking, no uppercase) apply by language, not by owner choice | CSS `:lang(th)` rules |
| G13 | Max 2 font families and 4 font files per store | Font pairs are pre-built |
| G14 | Safe fallback for missing content: no image, no price, empty collection and 0 reviews each have a defined empty state; a section with nothing to show is hidden on the live store | Renderer rules |
| G15 | Long text must not break layout: product names clamp to 2 lines, words wrap (`overflow-wrap: anywhere` for URLs and long Indonesian compound words) | CSS |
| G16 | Focus ring: 2px in scheme `text` color with 2px offset, always visible on keyboard focus | Locked |
| G17 | Touch targets at least 44px on mobile | Locked |
| G18 | Page weight budget: storefront JS about 75 KiB, fonts subset, images pre-generated in 3 widths | Build checks |

Owner-facing sentence for the editor: "Everything here is designed to look good together."

## 5. Style file to template pipeline

This formalises `reference/styles/README.md`. Later it becomes the project skill `.claude/skills/style-to-template/SKILL.md` (not created yet). Each style file is processed the same way, so results are repeatable.

### 5.1 Steps

| Step | What to do | Output | Who |
|---|---|---|---|
| 1. Intake | Check the style file with the checklist in 5.2. Reject or ask for a better file if items are missing | Intake note in `NOTES.md` | Claude |
| 2. Extract tokens | Fill the token extraction table (5.3) | Table in `NOTES.md` | Claude |
| 3. Resolve conflicts | List every contradiction in the source and decide (5.4) | "Resolved conflicts" in `NOTES.md` | Claude |
| 4. Brand-safety pass | Run the checklist in 5.5. Replace fonts, remove names | Brand-safety result in `NOTES.md` | Claude, then human |
| 5. Adapt for Thai, Indonesian, English | Choose a Thai-capable font pair; set Thai line-height (5.6) | Font pair in the theme | Claude |
| 6. Map to schema | Write `theme.json`. Generate the 4 schemes with the generator | `theme.json` | Claude |
| 7. Map section variants | For each section id, pick 2 to 3 variants and a default (5.7). Set the home page order | `sectionVariants`, `homeSections` | Claude |
| 8. Build the preview | Render a sample store with demo content (Thai, Indonesian, English) | `preview.png` (desktop and mobile) | Claude |
| 9. QA | Run the QA checklist (5.8) in a real browser at 1440px and 390px | QA result in `NOTES.md` | Claude + qa-tester |
| 10. Human review | Founder or designer checks look and brand safety | Approved or notes | Human |
| 11. Release | Add to the template list in the editor | Template is live | Human |

### 5.2 Intake checklist

A style file is ready if it has (tick each):
- [ ] Color list with hex values and what each is used for (background, text, button, accent)
- [ ] Fonts (names) and a type scale
- [ ] Spacing or layout notes
- [ ] Corner radius and shadows
- [ ] Component notes (buttons, cards, inputs)
- [ ] Do and Don't list
- [ ] No unreadable or contradictory text (if so, go to step 3)
- [ ] Good for a store (shows or implies products, not only a dashboard or a blog)

If fewer than 5 are ticked, ask for a better style file, or treat it as "mood only" and fill gaps from the nearest starter theme.

### 5.3 Token extraction table (template)

| Token | Source says | Our value | Note |
|---|---|---|---|
| primary | | | |
| accent | | | |
| background | | | |
| text | | | |
| sale | | | Usually not in source. Use theme default red |
| heading font | | (open substitute) | |
| body font | | (open substitute) | |
| type scale | | (nearest fixed steps) | |
| radius | | Sharp / Soft / Round | |
| spacing | | Compact / Comfortable / Airy | |
| button style | | Filled / Outline | |
| card style | | ratio, border, align | |
| image style | | ratios, photo mood | |
| motion | | usually "minimal" | |

### 5.4 Conflict resolution log (format)

Keep one line per conflict, like `docs/design-system.md` "Resolved conflicts".

```
N. **<Topic>:** the source says <A> in one place and <B> in another. **Use <decision>.** Why: <short reason>.
```

Typical conflicts: pill vs rounded buttons; a font named in CSS but not in the text; a color used but missing from the palette; line-height that clips text; a decorative element that is really brand identity.

### 5.5 Brand-safety checklist

All must be true before release:
- [ ] No logo, brand name, product name or tagline in the theme, preview or sample text
- [ ] No proprietary fonts (replaced with open ones, table below)
- [ ] No signature illustrations, mascots, patterns or icon sets copied
- [ ] No copied text. Sample copy is our own
- [ ] Palette relationships kept, but at least one color is changed so it is not an exact brand palette
- [ ] Preview uses our own or licensed demo photos
- [ ] Theme name is descriptive ("Warm Kitchen Food"), not a brand

**Open substitutes (starting table, extend as we see more files):**

| Typical proprietary or paid font | Style | Open substitute (Latin) | Thai partner |
|---|---|---|---|
| Neo-grotesque UI sans (Helvetica, SF, Graphik look) | Neutral sans | Inter | Noto Sans Thai |
| Geometric sans (Futura, Avenir, Gotham look) | Geometric sans | Jost or Plus Jakarta Sans | Anuphan or IBM Plex Sans Thai |
| Humanist sans (Frutiger, Gill Sans look) | Friendly sans | Nunito or DM Sans | Sarabun or IBM Plex Sans Thai |
| Didone / fashion serif (Didot, Bodoni look) | High-contrast serif | Playfair Display | Noto Serif Thai |
| Old-style / garalde serif (Garamond, Caslon look) | Soft serif | Cormorant Garamond or Lora | Noto Serif Thai or Trirong |
| Slab or rounded display | Playful | Baloo 2 or Fredoka | Mitr |
| Condensed poster sans | Bold street | Bebas Neue (caps, Latin only) | Kanit or Chakra Petch |

Unverified: exact Vietnamese coverage of Jost, Baloo 2, Fredoka, Plus Jakarta Sans and Playfair Display in the Google Fonts subsets. Check when building the font files.

### 5.6 Thai and Indonesian adaptation

| Check | Rule |
|---|---|
| Thai glyphs | Every font in the stack must render Thai, or a Thai partner sits second in the stack |
| Line-height | Body 1.7, heading 1.4 for Thai |
| Letter-spacing | 0 for Thai. A negative tracking in the source is Latin-only |
| Uppercase | Remove `text-transform: uppercase` for Thai |
| Weight | Thin Latin weights (Cormorant below 500) look weak next to Thai. Use 500 or more |
| Size | Thai gets `size-adjust: 106%` |
| Indonesian | Longer words and longer phrases than English. Allow 3-line headings on mobile. Buttons must wrap or have enough width |
| Vietnamese (future) | Stacked diacritics need heading line-height at least 1.2 |
| Fallback fonts | Always end the stack with `system-ui` or `Georgia, serif` |

### 5.7 Section-variant mapping

For each section id in the catalog, decide from the source style:

| Look in source | Choose |
|---|---|
| Big photo, little text | `hero: full-image`, `product-grid: grid-large` |
| Editorial, text and image alternate | `image-with-text`, `hero: split` |
| Dense, many products | `product-grid: grid` (4 across), `compact-bar` trust strip |
| Calm, few items | `hero: centered-text`, `testimonials: quote-single` |
| Playful, rounded | Round corners, `circles` collection list, `floating-button` chat banner |

Always keep 2 or more variants per section. The first listed is the default.

### 5.8 QA checklist

Test in a real browser (Playwright) at **1440px** and **390px**, with screenshots. Use the theme's demo data plus the stress data.

- [ ] Home page: all default sections render in order
- [ ] Product grid: all ratios (`1:1`, `4:5`, `3:4`) look right; 2 columns on mobile
- [ ] Product page: gallery, title, price, sale price, variants picker, buy buttons in all three ordering modes (`editor-spec.md` 17.1)
- [ ] Collection page and cart look consistent
- [ ] Mobile 390px: no horizontal scroll, buttons at least 44px high, body text at least 16px
- [ ] Contrast of **every scheme** (4 schemes): text, muted, button, link, badge, sale. Use the generated `contrast` block and a browser check
- [ ] **Thai sample text** (see below): no clipped marks, line-height OK, no letter-spacing
- [ ] **Long Indonesian product name** (see below): clamps to 2 lines, no overflow
- [ ] Missing-image state in card, hero and gallery
- [ ] Sold-out and sale states
- [ ] 0 reviews, empty collection, 1-item grid, 50-item grid
- [ ] Switch the 4 Corners and 3 Spacing presets: nothing breaks
- [ ] Change primary to a very light, a very dark and a very saturated color: contrast auto-fix works
- [ ] Page weight: JS about 75 KiB or less, fonts subset; test on throttled 4G, mid-range Android profile

Stress strings (examples):
- Thai: `ชุดเดรสผ้าลินินเนื้อนุ่ม ใส่สบาย ระบายอากาศดี สั่งผ่านไลน์ได้เลย` and a name with stacked marks: `ครีมกันแดดสูตรน้ำนมข้าว ปกป้องผิวจากรังสียูวี`
- Indonesian: `Gamis Syari Premium Bahan Ceruty Babydoll Ukuran Jumbo Terbaru Kekinian Murah Berkualitas Warna Dusty Pink`
- English: `Handmade cold-pressed organic aloe vera and green tea soothing night gel mask 50ml`

### 5.9 Acceptance criteria

A template is accepted when:
1. `theme.json` is valid against the schema (automatic).
2. All 4 schemes pass the contrast rules (automatic).
3. QA checklist is fully ticked with screenshots saved in the template folder.
4. Brand-safety checklist is fully ticked and a human has signed off.
5. Every section id has at least 2 variants and a default.
6. A Thai, an Indonesian and an English demo store render with no overflow.
7. Fonts total under 80 KB on first view (estimate; confirm in the spike).

### 5.10 File layout

```
themes/
  <id>/
    theme.json        # the schema in section 3 (source of truth)
    preview.png       # desktop 1440 + mobile 390 side by side
    preview-th.png    # optional, Thai demo
    NOTES.md          # intake, extraction table, conflict log, brand-safety, QA result
    source.md         # copy of the style file (kept in reference/styles/ too)
    demo/             # demo products and photos (licensed or ours)
docs/design/themes/<id>.json   # starter themes live here until the code repo exists
```

### 5.11 Time per style file

Estimates (not measured; refine after the first 3 files).

| Step | Claude | Human |
|---|---|---|
| Steps 1 to 7 (intake to mapping) | 20 to 30 min | 10 min review |
| Step 8 (preview) | 20 to 40 min | none |
| Step 9 (QA in browser) | 30 to 45 min | 15 min |
| Step 10 and 11 | none | 20 to 30 min |
| **Total** | **about 1.5 to 2 hours** | **about 45 to 60 min** |

The first 2 files will be slower (about double) because the generator and QA scripts are still being written.

## 6. Starter themes

### 6.1 Why these 5 categories

**Honest note:** we have no ranked list of top seller categories by country. The research files give us **persona and category evidence**, not a market ranking. The category picks below come from who we designed for. The founders should confirm them with the 15 interviews per country (market.md survey question 3 already lists the categories).

| # | Theme | Category | Evidence (file and section) | Persona |
|---|---|---|---|---|
| 1 | `clean-minimal-fashion` | Fashion and apparel | `personas.md` section 3 (Ploy: "fashion basics"), section 4 (Ning: clothing and accessories), section 5b (Sekar: own-label fashion). `market.md` fee tables use a small fashion seller as the example | Ploy, Ning, Sekar |
| 2 | `soft-glow-beauty` | Beauty and skincare | `personas.md` section 3 (Ploy: own-label skincare, supplements), section 5b (Sekar: own-label beauty; TikTok Shop beauty fees about 26 to 28%). `market.md`: beauty and FMCG fee rises | Ploy, Sekar |
| 3 | `warm-kitchen-food` | Food, snacks and home-made | `personas.md` section 5b (Bu Rina: "clothes, food, home goods", fruit seller who sells by WhatsApp). `market.md` survey list has "Food and drinks". Weaker evidence; rated "interpretation" | Bu Rina |
| 4 | `calm-home-living` | Home and living | `personas.md` section 4 (Ning: "home goods"), section 5b (Bu Rina: home goods). `market.md` survey list has "Home and living" | Ning, Khun Pete, Bu Rina |
| 5 | `modest-elegant` | Modest and Muslim fashion (Indonesia) | **Unverified.** Not named in our research. Added because it is a well-known large category in Indonesia and Sekar sells fashion. Please confirm with Indonesian interviews | Sekar |

Not covered (add later if interviews say so): electronics and accessories, mom and baby, pets, health supplements, handmade crafts.

### 6.2 Summary table

| Theme | Mood | Primary | Accent | Background | Text | Fonts (Latin / Thai) | Corners | Density | Card |
|---|---|---|---|---|---|---|---|---|---|
| `clean-minimal-fashion` | Quiet editorial | `#2B3A55` | `#C9553D` | `#F7F5F2` | `#1A1A1A` | Jost + Inter / Anuphan + Noto Sans Thai | Soft | Comfortable | 4:5, no border, left |
| `soft-glow-beauty` | Gentle, clean | `#B76E79` | `#8A9A5B` | `#FBF6F3` | `#2D2326` | Cormorant Garamond + DM Sans / Noto Serif Thai + IBM Plex Sans Thai | Round | Airy | 1:1, no border, centered |
| `warm-kitchen-food` | Warm, appetising | `#D9480F` | `#2F7D4F` | `#FFF8EC` | `#2B1D14` | Baloo 2 + Nunito / Mitr + Sarabun | Round | Comfortable | 1:1, border, left |
| `calm-home-living` | Calm, natural | `#5C7F67` | `#C08A4B` | `#F4F1EA` | `#23261F` | Plus Jakarta Sans / IBM Plex Sans Thai | Soft | Comfortable | 4:5, border, left |
| `modest-elegant` | Refined, rich | `#1F5B52` | `#C9A15B` | `#F8F4EE` | `#1F1A1C` | Playfair Display + Mulish / Noto Serif Thai + Noto Sans Thai | Soft | Airy | 3:4, no border, left |

Font stacks (Latin first, Thai second):

| Theme | Heading stack | Body stack |
|---|---|---|
| fashion | `'Jost', 'Anuphan', system-ui, sans-serif` | `'Inter', 'Noto Sans Thai', system-ui, sans-serif` |
| beauty | `'Cormorant Garamond', 'Noto Serif Thai', Georgia, serif` | `'DM Sans', 'IBM Plex Sans Thai', system-ui, sans-serif` |
| food | `'Baloo 2', 'Mitr', system-ui, sans-serif` | `'Nunito', 'Sarabun', system-ui, sans-serif` |
| home | `'Plus Jakarta Sans', 'IBM Plex Sans Thai', system-ui, sans-serif` | same as heading, lighter weight |
| modest | `'Playfair Display', 'Noto Serif Thai', Georgia, serif` | `'Mulish', 'Noto Sans Thai', system-ui, sans-serif` |

All five use the same type scale (section 3.5), Thai line-height 1.7, and the same radius and spacing presets (sections 3.6 and 3.7). Heading line-height and tracking are per theme: fashion 1.2 / -0.01em, beauty 1.2 / 0, food 1.25 / 0, home 1.25 / 0, modest 1.2 / -0.005em.

### 6.3 Generated color schemes and contrast

Computed by the generator with the WCAG formula, then checked again by script. "Fixed" means the owner's primary was darkened so white text passes 4.5:1.

**Scheme 1 (Base) and Scheme 2 (Soft tint)**

| Theme | Scheme | Background | Surface | Text | Muted | Button | Link | Text on bg | Muted on bg | Button label | Link on bg | Sale on bg |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| fashion | 1 | `#F7F5F2` | `#FCFCFA` | `#1A1A1A` | `#6E6D6C` | `#2B3A55` | `#2B3A55` | 15.99 | 4.75 | 11.42 | 10.49 | 6.01 |
| fashion | 2 | `#EBEAE9` | `#F9F9F8` | `#1A1A1A` | `#696969` | `#2B3A55` | `#2B3A55` | 14.49 | 4.57 | 11.42 | 9.50 | 5.44 |
| beauty | 1 | `#FBF6F3` | `#FEFCFB` | `#2D2326` | `#6B6263` | `#AD5A66` (fixed from `#B76E79`) | `#A5525F` | 14.19 | 5.51 | 4.74 | 4.93 | 6.09 |
| beauty | 2 | `#F7EEEC` | `#FDFAF9` | `#2D2326` | `#6A6061` | `#AD5A66` | `#A5525F` | 13.33 | 5.32 | 4.74 | 4.63 | 5.73 |
| food | 1 | `#FFF8EC` | `#FFFDF8` | `#2B1D14` | `#7C7066` | `#CB430E` (fixed from `#D9480F`) | `#CB430E` | 15.44 | 4.56 | 4.83 | 4.57 | 5.32 |
| food | 2 | `#FDEDDF` | `#FEFAF5` | `#2B1D14` | `#6A5B51` | `#CB430E` | `#BC3F0D` | 14.25 | 5.69 | 4.83 | 4.76 | 4.91 |
| home | 1 | `#F4F1EA` | `#FBFAF8` | `#23261F` | `#62635C` | `#567660` (fixed from `#5C7F67`) | `#4F6D59` | 13.60 | 5.38 | 5.05 | 5.08 | 5.79 |
| home | 2 | `#EBEAE2` | `#F9F9F6` | `#23261F` | `#5F615A` | `#567660` | `#4F6D59` | 12.71 | 5.20 | 5.05 | 4.75 | 5.42 |
| modest | 1 | `#F8F4EE` | `#FDFBF9` | `#1F1A1C` | `#716D6C` | `#1F5B52` | `#1F5B52` | 15.67 | 4.67 | 7.85 | 7.16 | 6.68 |
| modest | 2 | `#EBEBE5` | `#F9F9F7` | `#1F1A1C` | `#6D6968` | `#1F5B52` | `#1F5B52` | 14.35 | 4.53 | 7.85 | 6.56 | 6.12 |

**Scheme 3 (Brand) and Scheme 4 (Dark)**

| Theme | Scheme 3 bg / text | Text on bg | Scheme 4 bg / text | Text on bg | Dark button (label on button) |
|---|---|---|---|---|---|
| fashion | `#2B3A55` / `#FFFFFF` | 11.42 | `#181B20` / `#F7F5F2` | 15.86 | `#D06A55` with `#1A1A1A` (4.87) |
| beauty | `#AD5A66` / `#FFFFFF` | 4.74 | `#211719` / `#FBF6F3` | 16.30 | `#8A9A5B` with `#2D2326` (4.97) |
| food | `#CB430E` / `#FFFFFF` | 4.83 | `#261912` / `#FFF8EC` | 16.17 | `#3C9E64` with `#2B1D14` (4.86) |
| home | `#567660` / `#FFFFFF` | 5.05 | `#1A1F19` / `#F4F1EA` | 14.85 | `#C08A4B` with `#23261F` (5.10) |
| modest | `#1F5B52` / `#FFFFFF` | 7.85 | `#191F1F` / `#F8F4EE` | 15.25 | `#C9A15B` with `#1F1A1C` (7.14) |

Full numbers for all four schemes are in the `contrast` block inside each JSON file. Script check result: all text, muted text, button label, link, badge and sale pairs are 4.5:1 or more, and all input borders are 3:1 or more, in all 20 schemes.

Notes:
- In scheme 3, `link` and `saleText` fall back to the scheme text color when no shade passes. That is why sale price on a brand-color band shows in white.
- Fashion scheme 2 looks nearly neutral because the navy tint is only 6%. That is on purpose: it keeps the look calm.

### 6.4 Theme 1: `clean-minimal-fashion`

| Item | Value |
|---|---|
| Target | Fashion and apparel. Ploy (TH), Ning (TH), Sekar (ID) |
| Mood | Quiet, editorial, white space. The clothes lead |
| Type | Heading Jost 500/600, body Inter 400/600. Thai: Anuphan (heading), Noto Sans Thai (body). Uses the standard scale |
| Corners / spacing | Soft / Comfortable |
| Buttons | Filled navy and outline. No uppercase |
| Cards | 4:5 image, no border, left aligned, badge top-left |
| Photography | Natural light, plain neutral backdrop, full-length and one detail shot, flat-lays. Same 4:5 crop everywhere |
| Copy direction | Short, calm. Fabric, fit, size help. Example idea: "New this week", "Sizes S to XL, ask us on LINE" |

Default home page:

| # | Section | Variant | Scheme |
|---|---|---|---|
| 1 | `announcement-bar` | `static` | 4 |
| 2 | `header` | `logo-center` | 1 |
| 3 | `hero` | `full-image` | 1 |
| 4 | `collection-list` | `tiles` | 1 |
| 5 | `product-grid` | `grid` | 1 |
| 6 | `image-with-text` | `image-left` | 2 |
| 7 | `testimonials` | `cards` | 1 |
| 8 | `trust-strip` | `icons-row` | 2 |
| 9 | `chat-order-banner` | `bar` | 3 |
| 10 | `footer` | `columns` | 4 |

Variants offered: hero (`full-image`, `split`, `centered-text`), header (`logo-center`, `logo-left`), product-grid (`grid`, `grid-large`, `carousel`), footer (`columns`, `simple`), chat-order-banner (`bar`, `card`), gallery (`grid`, `mosaic`). Other sections offer their first 2 catalog variants.

### 6.5 Theme 2: `soft-glow-beauty`

| Item | Value |
|---|---|
| Target | Beauty and skincare. Ploy (TH), Sekar (ID) |
| Mood | Gentle, clean, a little luxurious |
| Type | Heading Cormorant Garamond 500/600 (never below 500; min 24px on mobile), body DM Sans 400/600. Thai: Noto Serif Thai (heading), IBM Plex Sans Thai (body) |
| Corners / spacing | Round / Airy |
| Buttons | Filled pill (rose, fixed for contrast) and outline pill |
| Cards | 1:1 image, no border, centered text, badge top-left |
| Photography | Soft bright light, product on a tinted plain surface, texture close-ups, show bottle size. Same 1:1 crop |
| Copy direction | Plain claims only, no medical promises. Ingredients, skin type, how to use, expiry. Example idea: "For dry skin", "Ask us which one suits you" |

Default home page:

| # | Section | Variant | Scheme |
|---|---|---|---|
| 1 | `announcement-bar` | `rotating` | 3 |
| 2 | `header` | `logo-center` | 1 |
| 3 | `hero` | `split` | 2 |
| 4 | `trust-strip` | `icons-row` | 1 |
| 5 | `product-grid` | `grid` | 1 |
| 6 | `featured-product` | `side-by-side` | 2 |
| 7 | `image-with-text` | `image-right` | 1 |
| 8 | `testimonials` | `quote-single` | 2 |
| 9 | `faq` | `accordion` | 1 |
| 10 | `chat-order-banner` | `card` | 3 |
| 11 | `footer` | `centered` | 4 |

Why `trust-strip` is near the top: beauty buyers ask about authenticity and delivery first. This is a design guess; test it in interviews (unverified).

### 6.6 Theme 3: `warm-kitchen-food`

| Item | Value |
|---|---|
| Target | Food, snacks, home-made. Bu Rina (ID), Ning (TH) |
| Mood | Friendly, warm, appetising, handmade |
| Type | Heading Baloo 2 600/700, body Nunito 400/700. Thai: Mitr (heading), Sarabun (body) |
| Corners / spacing | Round / Comfortable |
| Buttons | Filled pill only (orange, fixed for contrast). Outline is off in this theme to keep it simple |
| Cards | 1:1 image, bordered, left aligned, badge top-left. Large cards on mobile |
| Photography | Top-down or 45-degree in daylight, hands and packaging visible, real table. Show pack size and weight. Same 1:1 crop |
| Copy direction | Like a neighbour. What is in it, how long it keeps, when you cook and ship. Example idea: "Made fresh on Fridays", "Order by Thursday night" |

Default home page:

| # | Section | Variant | Scheme |
|---|---|---|---|
| 1 | `announcement-bar` | `static` | 3 |
| 2 | `header` | `logo-left` | 1 |
| 3 | `hero` | `product-spotlight` | 2 |
| 4 | `chat-order-banner` | `bar` | 1 |
| 5 | `product-grid` | `grid-large` | 1 |
| 6 | `trust-strip` | `icons-row` | 2 |
| 7 | `image-with-text` | `image-left` | 1 |
| 8 | `gallery` | `grid` | 1 |
| 9 | `testimonials` | `cards` | 2 |
| 10 | `faq` | `accordion` | 1 |
| 11 | `footer` | `simple` | 4 |

`chat-order-banner` sits high because chat ordering is the main way these sellers sell (`personas.md` section 5b).

### 6.7 Theme 4: `calm-home-living`

| Item | Value |
|---|---|
| Target | Home and living. Ning (TH), Khun Pete (TH), Bu Rina (ID) |
| Mood | Calm, natural, tidy, a bit of wood and green |
| Type | One family: Plus Jakarta Sans 600/700 headings, 400/600 body. Thai: IBM Plex Sans Thai. (Fewer files = faster) |
| Corners / spacing | Soft / Comfortable |
| Buttons | Filled sage green (fixed for contrast) and outline |
| Cards | 4:5 image, bordered, left aligned, badge top-right |
| Photography | Room scenes plus plain product shots. Show size beside a hand or a known object. Soft daylight, natural materials |
| Copy direction | Practical. Size, material, care, delivery weight. Example idea: "Fits a 3-seater sofa", "Ships in 2 days" |

Default home page:

| # | Section | Variant | Scheme |
|---|---|---|---|
| 1 | `announcement-bar` | `static` | 3 |
| 2 | `header` | `logo-left` | 1 |
| 3 | `hero` | `split` | 2 |
| 4 | `collection-list` | `tiles` | 1 |
| 5 | `product-grid` | `grid` | 1 |
| 6 | `image-with-text` | `overlay` | 1 |
| 7 | `featured-product` | `stacked` | 2 |
| 8 | `trust-strip` | `icons-row` | 1 |
| 9 | `faq` | `two-column` | 1 |
| 10 | `chat-order-banner` | `card` | 3 |
| 11 | `footer` | `columns` | 4 |

### 6.8 Theme 5: `modest-elegant`

Evidence is weak (see 6.1). Keep it as a test theme for Indonesia.

| Item | Value |
|---|---|
| Target | Modest and Muslim fashion. Sekar (ID) |
| Mood | Refined, rich, graceful, festive-ready |
| Type | Heading Playfair Display 500/600, body Mulish 400/600. Thai: Noto Serif Thai (heading), Noto Sans Thai (body) |
| Corners / spacing | Soft / Airy |
| Buttons | Filled deep green and outline |
| Cards | 3:4 image, no border, left aligned, badge top-left |
| Photography | Full-length, soft studio or indoor light, fabric drape and inner layer visible. Size chart image. Same 3:4 crop |
| Copy direction | Respectful and warm. Fabric, length, size chart, care. Example idea: "Ready for Eid", "Pre-order closes Sunday" |

Default home page:

| # | Section | Variant | Scheme |
|---|---|---|---|
| 1 | `announcement-bar` | `rotating` | 4 |
| 2 | `header` | `logo-center` | 1 |
| 3 | `hero` | `full-image` | 1 |
| 4 | `collection-list` | `circles` | 1 |
| 5 | `product-grid` | `grid` | 1 |
| 6 | `image-with-text` | `image-right` | 2 |
| 7 | `gallery` | `mosaic` | 1 |
| 8 | `testimonials` | `carousel` | 2 |
| 9 | `trust-strip` | `compact-bar` | 1 |
| 10 | `chat-order-banner` | `bar` | 3 |
| 11 | `footer` | `centered` | 4 |

### 6.9 Files

| Theme | File |
|---|---|
| `clean-minimal-fashion` | `docs/design/themes/clean-minimal-fashion.json` |
| `soft-glow-beauty` | `docs/design/themes/soft-glow-beauty.json` |
| `warm-kitchen-food` | `docs/design/themes/warm-kitchen-food.json` |
| `calm-home-living` | `docs/design/themes/calm-home-living.json` |
| `modest-elegant` | `docs/design/themes/modest-elegant.json` |

Each file follows the schema in section 3. Each file includes the four generated schemes with a `contrast` report. When the real generator exists, schemes will be regenerated from `palette`, and the cached copy can be dropped from the files.

These themes are our own originals, based on general category conventions. They do not copy any brand.

## 7. How many more style files would help

**Recommendation: 8 to 12 more style files.** With the 5 starter themes that gives 13 to 17 templates, enough for a template picker without overload. Start with 4 to 5 files, run the pipeline, fix it, then add the rest.

Aim for these **looks** (a look can serve more than one category):

| # | Look | Good for | Notes |
|---|---|---|---|
| 1 | Bold streetwear (high contrast, big type) | Young fashion, sneakers, accessories | Latin-only display fonts need a Thai partner (Kanit, Chakra Petch) |
| 2 | Playful and colorful | Kids, mom and baby, toys, snacks | Rounded, bright |
| 3 | Dark premium | Perfume, watches, electronics accessories | Mostly scheme 4 |
| 4 | Natural and earthy | Herbal, supplements, handmade, plants | Green and brown palette |
| 5 | Market / sale-heavy | Wholesale clothes, bargains (Ning, Khun Pete) | Dense grid, strong sale badges |
| 6 | Pastel and cute | Stationery, gifts, accessories | Very popular with Thai buyers (unverified) |
| 7 | Luxury editorial (serif) | Jewellery, bags, high-end beauty | Needs good photos |
| 8 | Fresh and clean | Health, supplements, pharmacy-like | Blue and green |
| 9 | Bakery / cafe / drinks | F&B pre-order | Warm, with menu-style product list |
| 10 | Modern tech | Gadgets, phone cases | Cool greys, sharp corners |
| 11 | Craft and heritage | Batik, Thai silk, local crafts | Pattern use must stay original |
| 12 | Minimal catalog | B2B or reseller catalogs | List view, no photos needed |

**What makes a good style file to drop in**

- Has a hex palette with roles (not only a picture)
- Names fonts and gives a type scale
- Shows layout for product-related screens: a grid, a product page, a hero
- Includes radius, spacing, button and card notes
- Has a Do / Don't list
- One look per file. File name describes the look, not the brand (for example `bold-streetwear.md`)
- Prefer styles that use plain fills and few effects (fast on mid-range Android)
- Avoid styles built on one heavy custom illustration or video background

Coverage gaps to close first: **mom and baby**, **electronics and accessories** (both named in the market survey), then **Thai-market playful/pastel** and **bold streetwear**. Ask the Thai and Indonesian team members to suggest 2 or 3 popular local store looks they like, so we use real taste, not only global style sites.

## 8. Template switching rules

> **Update 2026-12-22 (founder decision):** a template now carries a layout for each section, so switching applies the new template's section layouts and colours ("Keep my colours" keeps the palette). The variant mapping below is only for sections the template has no layout for. Content is always kept.

Principle: **owner content is stored apart from the theme** (editor-ux recommendation R11). Switching a template changes only how content looks. It never deletes content.

| Item | When the owner switches template |
|---|---|
| Text, images, products, collections, pages, policies, menus, language settings | **Kept** |
| Section order and which sections exist | **Kept** (a new theme's default home layout is not applied unless the owner chooses "Start from this template's layout") |
| Section content (headings, buttons, blocks) | **Kept** |
| Chat link (LINE/WhatsApp), social links, contact info | **Kept** |
| Brand palette (primary, accent) | **Kept**. New schemes are regenerated from the old palette on the new theme's neutrals |
| Logo, favicon | **Kept** |
| Font pair | **Reset** to the new theme's default (a pair from the old theme may not exist). Show a one-line notice |
| Corners, Buttons, Spacing | **Reset** to the new theme's defaults. Owner can re-pick |
| Section variant | **Mapped** (see below) |
| Section color scheme | **Kept by number** (scheme-1 stays scheme-1). The colors change with the new theme |
| Per-section spacing S/M/L, alignment, hide on mobile/desktop | **Kept** |
| Image ratio per grid | **Reset** to new theme default (owner can re-pick) |
| Free-text overrides (if any are added later) | Not allowed in MVP, so nothing to lose |

**Variant mapping when the new theme lacks the variant**

1. If the new theme offers the same variant id, keep it.
2. Else use the **fallback chain** below and pick the first one the new theme offers.
3. Else use the new theme's default for that section.
4. Never hide or delete the section.

| Section | Fallback chain (left is preferred) |
|---|---|
| `hero` | `full-image` > `split` > `centered-text`; `product-spotlight` > `split` |
| `header` | `logo-center` > `logo-left`; `stacked` > `logo-center` |
| `product-grid` | `carousel` > `grid`; `grid-large` > `grid` |
| `collection-list` | `circles` > `tiles` > `list` |
| `image-with-text` | `overlay` > `image-left` |
| `testimonials` | `carousel` > `cards`; `quote-single` > `cards` |
| `trust-strip` | `compact-bar` > `icons-row` |
| `faq` | `two-column` > `accordion` |
| `chat-order-banner` | `floating-button` > `bar` > `card` |
| `gallery` | `mosaic` > `grid`; `strip` > `grid` |
| `footer` | `centered` > `columns` > `simple` |

**Owner flow:** "Change template" shows a preview of the store with the new theme (content unchanged) before the owner confirms. After switching, "Undo" is available for 30 days (version history). A one-line summary lists anything that was reset ("Font pair and corners were set to this template's defaults").

**Country pack and language** are not part of the theme. Switching template never changes language, currency or chat channel.

## 9. Checkout, payments, pricing, billing

What is on the buying pages is fixed in `editor-spec.md` section 17. Themes control only how they look, with these locked rules:

- **Scheme:** checkout and order status always use the theme's lightest scheme (`scheme-1`), whatever the owner picked for other pages. Forms must be calm and readable.
- **Layout:** one column on phones; on desktop, form left and order summary right. No section variants.
- **Payment QR:** always black modules on a pure white card with a quiet border, at least 240px on phones, regardless of theme colours or radius (scanability beats style).
- **Buttons:** the main pay button uses the theme's primary button style, full width on phones, minimum 48px tall.
- **Payment method rows:** radio rows with the method's own logo (PromptPay, QRIS, bank logos) on a neutral background; we never recolour payment logos.
- **Status colours** (waiting, paid) come from fixed semantic colours, not the theme palette, so "Paid" is always green.
- **Launch update 2026-12-22: all templates are free; the premium rule below is for later.**
- **Premium templates:** a template marked `premium: true` in `theme.json` can be tried by everyone; using it needs the Pro plan or a one-off purchase (฿990 / Rp349,000).

## 10. Founder decisions and open questions

**Decided (2026-12-19)**
- **Colours, Canva-style:** ready-made palettes first, custom colour as a secondary option. Owners' custom colours may be darkened automatically so text stays readable (the editor says so).
- **Chat button:** the floating chat button is a feature the owner adds and configures (LINE ID / WhatsApp number); it is never on by default. Starter themes keep the chat-order banner (`bar` or `card`) on the home page, hidden on the live site until the owner sets a contact.
- **AI-first:** brand-safety checks on new templates are done by our pipeline checklist (section 4) without a separate human review step; demo photos for previews can be AI-generated (never photos of real brands or people presented as real customers).

**Still open**
1. **Fifth starter theme:** keep `modest-elegant` (modest / Muslim fashion: hijab, gamis, a big category in Indonesia but not covered by our research) or replace it with **mom and baby**?
2. Same default template list in Thailand and Indonesia, or a different order per country?
3. Which 3 local stores do you like the look of (as style references, not to copy)?
4. Local words for "colour scheme" (test in interviews).
5. OK to host subset fonts ourselves (faster, more private, a bit more work)?
