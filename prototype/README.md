# ProSeller clickable prototype

A front-end-only demo of the web builder, for seller interviews. All data is fake: no real sign-in, payments, messages or backend. It works offline once installed. Fonts are bundled.

## Run it on a laptop

You need Node.js 20 or newer (`node -v` to check).

```bash
cd prototype
npm install
npm start
```

The browser opens at http://localhost:5173. The first screen is the **interviewer menu**. For an interview, pick the country in the **Start an interview** card and press **Start interview**: it resets everything, sets the country, turns on demo "get paid directly" and per-parcel delivery rates (not published yet, **no chat contact**), clears the buyer cart and opens step 1. Or use **Jump to a step** to open any step directly. Screens open in **English**; to interview in Thai or Indonesian, pick the country and then the language in the menu at the top right before you press Start.

To open it on a phone on the same Wi-Fi, run `npm run dev -- --host` and open the "Network" address it prints.

For a faster, fixed copy (e.g. before an interview day): `npm run build`, then `npm run preview`.

## Tests

```bash
npm test          # vitest: orders, payments, delivery, sample data, and the language check
npm run typecheck # tsc -b --noEmit
```

The language check (`src/i18n/__tests__/untranslated.test.ts`) fails when a Thai or Indonesian string is still the English text, contains an English word that has a local one, or uses the wrong number format (Indonesian `2.000`, Thai `2,000`). Brand and payment names (LINE, WhatsApp, PromptPay, QRIS, COD...) are allowed. The words sellers see are listed in `docs/design/glossary-v1.md`.

## What is new in V1

- **Get paid directly:** PromptPay number (TH) or QRIS picture (ID) and bank, buyers see "Paying to <your shop>"; slips, unique amounts, and a demo "Get paid automatically" (Free plan: 1%).
- **Onboarding starts with two big cards**, after sign-in:
  - *Describe your business*: 6 short questions. Every answer is saved while typing (`proseller-onboarding-v1`) and copied to the store and to Settings: store name, About text, city, category, chat contact, languages, marketplace links, products. Then one recommended template, running live, with the other 23 in a grid below it, closest match first (32 to a page; page buttons show from the 33rd).
  - *Pick a template myself*: all 24 templates with a filter. The store starts with neutral text for that kind of shop.
  - *View demo* opens a template on its own: scroll it on a laptop, on a phone or full screen.
- No sample products or reviews, optional hidden sections.
- **Buyer store:** short checkout, per-parcel delivery, hidden products, photos or a neutral placeholder, return promise and shop details (name, city, phone, "Also on" links) in the footer, product page and checkout. Opening the store from the phone dashboard shows a "Back to dashboard" bar.
- **Plan page** in seller words: orders counted per month, plan names Starter / Pro / Growth with a local subtitle.
- **Language:** no leftover English in Thai or Indonesian screens; the screen-language list follows the country (TH: ไทย, English. ID: Bahasa Indonesia, English); one number format per language.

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
| 8. Seller sees the order and orders counted | `#/dashboard/orders` |
| 9. Get paid setup | `#/dashboard/settings/payments` |
| 10. Delivery prices (per parcel) | `#/dashboard/settings/delivery` |
| 11. Plan page | `#/dashboard/plan` |

- **Demo settings** on the interviewer menu (secondary to the interview card):
  - "Turn on demo payments and delivery": direct payment with the seller's own store name as the account name (PromptPay `0812345678` in TH, a drawn "QRIS demo" picture in ID, plus a bank), COD and per-parcel rates. It does not add a chat contact.
  - "Sample chat contact on the store": off by default; switch on to show the chat button and chat orders.
  - The ordering-mode switch (Checkout + chat / Checkout only / Chat only) and "Reset everything" (store, dashboard state, shop details and cart).
- **Languages:** Thai, Indonesian and English. Use the language menu at the top of the owner screens. The store's own language follows the country.
- **Dashed boxes** marked "Demo" are interviewer controls, for example "Mark as paid" on the buyer's order page or "Set days late" on the plan page. They are not part of the product.
- **State** is saved in the browser's local storage (store key `proseller-prototype-v1.1`, dashboard `proseller-dashboard-v1`, shop details `proseller-shop-details-v1`). "Reset everything" clears it.

## Code map

- `src/storefront/`: the one shared store renderer, used by the editor canvas, the preview and the live shop
- `src/editor/`: editor
- `src/dashboard/`: dashboard
- `src/onboarding/`: onboarding. `answers.ts` saves the answers, `build.ts` turns them into a store, `Templates.tsx` is the template page, `PHOTOS.md` credits the Unsplash photos on the "What do you sell?" cards
- `src/themes/match.ts`: which template fits which answers (what they sell, then their own words, then the feel)
- `src/state/store.ts`: Zustand store
- `src/lib/orders.ts`: orders-counted rules
- `src/start/`: interviewer menu and demo kit
- `src/themes/*.json`: copied from `docs/design/themes/`
- `src/i18n/`: strings in en/th/id
- `src/ui/icons/`: icons of the seller screens. They move when you hover or tap the button they sit in; the store itself keeps still icons. From [pqoqubbw/icons](https://github.com/pqoqubbw/icons) (MIT), plus our own for the ones it lacks

How to use it in interviews: `docs/research/interview-prototype-guide.md`.

Preview builds: every branch except main gets its own Cloudflare preview link (see docs/setup/5-DEPLOYMENT.md).
