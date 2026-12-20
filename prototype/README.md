# ProSeller clickable prototype

A front-end-only demo of the web builder, for seller interviews. All data is fake: no real sign-in, payments, messages or backend. It works offline once installed. Fonts are bundled.

## Run it on a laptop

You need Node.js 20 or newer (`node -v` to check).

```bash
cd prototype
npm install
npm start
```

The browser opens at http://localhost:5173. The first screen is the **interviewer menu**. For an interview, pick the country in the **Start an interview** card and press **Start interview**: it resets everything, sets the country and screen language, turns on demo payments and delivery (not published yet), clears the buyer cart and opens step 1. Or use **Jump to a step** to open any step directly.

To open it on a phone on the same Wi-Fi, run `npm run dev -- --host` and open the "Network" address it prints.

For a faster, fixed copy (e.g. before an interview day): `npm run build`, then `npm run preview`.

## What is in it

| Step on the interviewer menu | Route |
|---|---|
| 1. Sign up and answer the setup questions | `#/onboarding` |
| 2. Edit the store (laptop editor; phone editor under 768px wide) | `#/editor` |
| 3. Switch template (5 themes) | `#/editor?tab=style` |
| 4. Add a product | `#/dashboard/products/new` |
| 5. Phone preview | `#/preview?device=phone` |
| 6. Publish | `#/editor?publish=1` |
| 7. Buyer store and checkout | `#/shop` |
| 8. Seller sees the order and the checkout counter | `#/dashboard/orders` |

- **Demo settings** on the interviewer menu (secondary to the interview card): "Turn on demo payments and delivery" connects a fake payment account, rates and a chat contact. The ordering-mode switch (Checkout + chat / Checkout only / Chat only) and "Reset everything" are there too.
- **Languages:** Thai, Indonesian and English. Use the language menu at the top of the owner screens. The store's own language follows the country.
- **Dashed boxes** marked "Demo" are interviewer controls, for example "Mark as paid" on the buyer's order page or "Set days late" on the plan page. They are not part of the product.
- **State** is saved in the browser's local storage. "Reset everything" clears it.

## Code map

- `src/storefront/`: the one shared store renderer, used by the editor canvas, the preview and the live shop
- `src/editor/`: editor
- `src/dashboard/`: dashboard
- `src/onboarding/`: onboarding
- `src/state/store.ts`: Zustand store
- `src/lib/orders.ts`: checkout-counting rules
- `src/themes/*.json`: copied from `docs/design/themes/`
- `src/i18n/`: strings in en/th/id

How to use it in interviews: `docs/research/interview-prototype-guide.md`.
