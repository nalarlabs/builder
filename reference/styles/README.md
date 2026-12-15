# Store template style references

Drop style files here (for example, exported from https://refero.design). Use **one `.md` file per style**, named after the look rather than the brand when possible, e.g. `warm-editorial.md`, `bold-streetwear.md`.

Each file becomes a **store template / theme preset** that our users can pick for their store.

## How Claude turns a style file into a template
1. Read the file: colors, typography, spacing, radius, components, layout, do/don'ts.
2. Map it onto our **theme token schema** (defined in Phase 2/3: `docs/design/store-themes.md`), so every template plugs into the same sections and blocks.
3. Resolve the file's own contradictions and document each decision (as done in `docs/design-system.md`).
4. Make it **brand-safe**:
   - Keep the *style*: palette relationships, type scale, spacing rhythm, corner radius and layout patterns.
   - Remove the *brand*: no logos, brand names, proprietary fonts (use open substitutes like Google Fonts), signature illustrations or copied text.
5. Check it on real store content: product grid, product page, mobile at 390px, and the contrast of text on every surface.

## Note
`reference/DESIGN.md` is the style for **our own product UI** (editor, dashboard, marketing site), not a store template.
