# Localization spec

Status: draft for founder review, 2026-12-19. Scope: Thai (th), Indonesian (id), English (en) for the MVP, with a design that adds more languages later. Sibling docs: `editor-spec.md` (editor behaviour), `store-themes.md` (font pairs and theme tokens). Checkout, payment and plan rules follow the approved business model (Decisions log 2026-12-19; `editor-spec.md` section 17).

Sources inside the repo: `CLAUDE.md` (Decisions log), `docs/research/tech-options.md` (stack, i18n and font rows), `docs/research/personas.md` (personas A to E). Facts about Unicode, CLDR and fonts come from our own knowledge and are marked "unverified" where we are not sure. **Founder decision (2026-12-19): translations start AI-first.** Thai and Indonesian strings are drafted by AI from the English source and shipped without a separate native review step. Items marked "AI draft" are the ones to fix first when owners report awkward wording. Legal page templates are the exception we still flag: a wrong word there is a legal risk, not just a style issue.

---

## 1. Bottom line

- **Three MVP languages: Thai (`th`), Indonesian (`id`), English (`en`).** Architecture accepts any language code from day 1, so Malay, Vietnamese and Filipino are a content job, not a rebuild.
- **Two separate language settings.** The editor language is what the owner reads. The store language is what shoppers read. They are chosen independently.
- **A store has one main language and may add one extra language in the MVP.** Each text field holds a map of language to text. If the extra translation is missing, shoppers see the main language and the editor shows a "Needs translation" badge. Machine translation is a draft the owner must accept. Nothing is auto-published.
- **One currency per store.** THB or IDR in the MVP. Money is stored as whole minor units plus a currency code. IDR never shows decimals.
- **Thai needs special care in layout.** No spaces between words, taller line height, no letter spacing, no capital-letter styling. Every font pair must cover Thai, Latin and Vietnamese.
- **Text grows.** Plan for +40% length. No fixed-width buttons, labels may wrap to 2 lines, and we test with fake longer strings (pseudo-localization).
- **Country pack** bundles everything local: language, currency, chat app, address form, phone format, calendar, sample content and legal templates. Payments (seller's own gateway, transfer, COD), courier mode and plan prices are part of the pack too (section 11).

---

## 2. Languages

### 2.1 Language list

| Code | Language | Script | Editor UI (MVP) | Store content (MVP) | Notes |
|---|---|---|---|---|---|
| `th` | Thai | Thai | Yes | Yes | Hardest to lay out. Default for Thailand pack |
| `id` | Indonesian (Bahasa Indonesia) | Latin | Yes | Yes | Default for Indonesia pack. Longest strings |
| `en` | English | Latin | Yes | Yes | Source language for our own strings. Fallback of last resort |
| `ms` | Malay | Latin | Later | Later | Close to Indonesian, but not the same. Do not reuse `id` strings |
| `vi` | Vietnamese | Latin with many diacritics | Later | Later | Fonts must cover it now (section 9) |
| `fil` | Filipino | Latin | Later | Later | Use `fil`, not `tl` (BCP 47 / CLDR prefers `fil`; unverified for every tool, so check the libraries) |
| `zh-Hans` | Chinese (Simplified) | Han | Not planned | Maybe | Singapore and Malaysia sellers. Not in scope |

Use BCP 47 language tags everywhere (`th`, `id`, `en`). Use region tags only when the region changes formatting: `th-TH`, `id-ID`, `en-US`, `en-SG` later. Do not use the old code `in` for Indonesian (some older systems do). Our code uses `id`.

### 2.2 Default language per country pack

| Country pack | Default editor language | Default store language | Second language offered | Fallback chain for missing text |
|---|---|---|---|---|
| Thailand (`TH`) | `th` | `th` | `en` | `th` then `en` |
| Indonesia (`ID`) | `id` | `id` | `en` | `id` then `en` |
| Any other / not set | `en` | `en` | none | `en` |

**Fallback rules (simple on purpose).**

1. Shopper-facing text: the shopper's chosen store language, then the store's main language, then `en` only for our own system strings. Owner content never falls back to English if the owner never wrote English. It falls back to the owner's main language.
2. Editor UI string missing in `th` or `id`: show English. Log it as a bug. A string freeze (section 11) should make this rare.
3. A shopper must never see a raw key such as `cart.add_button`. Build fails if a key is missing in `en`.

### 2.3 How we pick the language the first time

| Moment | Rule |
|---|---|
| First visit to the editor | Use the browser language if it is `th`, `id` or `en`. Else use the country of the sign-up (phone number prefix +66 or +62). Else English. The owner can change it in one click and we remember it. |
| First visit to a storefront | Store's main language. Do not guess from browser language at the server unless the store has two languages, and even then only suggest, never redirect without a visible switcher. |
| Switcher label | Always write each language in its own script: "ไทย", "Bahasa Indonesia", "English". Never flags (a flag is a country, not a language). |

---

## 3. Editor language and store language

These are two different settings. Founders and designers must not mix them.

| | Editor language | Store language(s) |
|---|---|---|
| Who sees it | The owner and staff | The shopper |
| What it translates | Menus, buttons, inspector labels, help, errors | The store pages, products, system labels like "Add to cart" |
| Where set | Account settings (per user) | Store settings (per store) |
| Library | next-intl | Paraglide (compiled, small) |
| Example | Owner uses English editor, store is in Thai | Shoppers read Thai |

Rules:

- A Thai-speaking owner can use an English editor to build an Indonesian store. The editor never forces the two to match.
- The language switcher in the top bar (see `editor-spec.md`) changes the **store content language being edited**, not the editor language. Label it clearly, for example "Editing: ไทย". The editor language lives in the account menu.
- The canvas shows system strings (like "Add to cart") in the store language being edited, so what the owner sees is what the shopper sees (true WYSIWYG).

### 3.1 Multi-language stores in the MVP

Recommendation: **one main language plus up to one extra language.**

Why: most personas (Ploy, Ning, Sekar, Bu Rina) sell to local shoppers in one language. A second language is mostly English for tourists, expats or cross-border buyers. Two languages doubles the owner's writing work, so a hard limit keeps the editor simple. The data model must allow many languages, so lifting the limit later is only a plan setting (plans differ only by checkouts, so every plan gets the same language limit).

| Item | MVP behaviour |
|---|---|
| Main language | Required. Set at store creation. Changing it later is allowed but warns that the old main language stays as a translation. |
| Extra language | Optional. Off by default. |
| Storefront switcher | Shown only if an extra language is on. Small text link in the header ("ไทย / English"). Keyboard and screen reader friendly. |
| Language per page | Same page tree for both languages. A page cannot exist in only one language in the MVP. |
| Per-language hide | Not in MVP. An untranslated field falls back to the main language. |

---

## 4. Translating owner content

### 4.1 Which fields are translated

Each field in the page schema is marked in the schema as `translatable: true` or `false`. Inspector fields show a small globe icon when translatable.

| Field type | Translatable? | Notes |
|---|---|---|
| Headings, paragraphs, button labels, menu labels | Yes | Stored as `{ "th": "...", "en": "..." }` |
| Product name, description, option names (for example "Size") | Yes | Catalog translation table keyed by resource, field and locale (per `tech-options.md`) |
| Image `alt` text | Yes | Important for accessibility and SEO |
| Image file | No by default | Option: "use a different image per language" for banners with text baked in. Hidden under "More options" |
| Price, stock, SKU, weight | No | Shared. One value for all languages |
| Link target (URL, page) | No | Internal page links point to a page, not to a language |
| Colours, fonts, spacing, layout choices | No | Theme is shared |
| Page slug (URL path) | Yes, optional | Default: same slug. Thai slugs are allowed but we recommend Latin slugs (section 12) |
| SEO title and description | Yes | One per language |
| Chat link (LINE ID, WhatsApp number) | No | Same contact. Message prefill text is translatable |
| Opening hours text | Yes | Free text |

### 4.2 What happens when a translation is missing

1. The shopper sees the main-language text (never an empty box, never a key).
2. The editor shows an amber badge "Needs translation" on that field, and a count on the language switcher ("English: 14 to translate").
3. Publish is **not blocked** by missing translations, but the Publish dialog shows the count and offers "Translate now" or "Publish anyway". (Publish flow details: see `editor-spec.md`.)
4. A "Translation" view lists untranslated fields grouped by page, so the owner can fill them in one pass. Each row shows main-language text on the left and an input on the right.
5. If the main-language text is edited after a translation exists, the translation gets a grey badge "Original changed" so the owner can review. We do not delete it.

### 4.3 Machine translation (optional)

| Rule | Detail |
|---|---|
| Opt in | Button "Suggest translation" per field and "Suggest all" per page. Off until the owner clicks. |
| Review | A suggestion fills the field as a **draft** (dotted outline, "Draft" label). It is not shown to shoppers until the owner clicks "Accept" or edits it. |
| Never auto-publish | Drafts are excluded from the published version. |
| What we send | Only the text of the fields being translated. No customer data. Say this in the UI and in the privacy notice. |
| Product names | Offer "Keep as is" because brand and product names usually should not be translated. |
| Terms to protect | Brand name, product names, sizes, units. We pass a "do not translate" list. |
| Provider and cost | Provider chosen in Phase 3 (cheapest that handles Thai well). Plans differ only by checkouts, so machine translation is **included on every plan** with a fair-use monthly limit per store (founder decision 2026-12-19; set the number once cost per word is known). |
| Quality warning | Show once: "Please read it. Machine translation can be wrong, especially for Thai." |

Honest risk: machine translation of Thai and Indonesian marketing copy can sound stiff or wrong. The draft-and-review rule is the guard rail.

---

## 5. Who translates what

| Content | Who writes and translates | How | Notes |
|---|---|---|---|
| Editor and dashboard UI strings (buttons, menus, help, errors) | **We do** | Message files in the repo, next-intl, AI-drafted translations | en first, then th and id |
| System storefront strings ("Add to cart", "Out of stock", "Sold out", "Search", "Menu", cart labels, 404 page, cookie notice, language switcher) | **We do** | Message files, Paraglide, compiled into the storefront | Owner can override a few (for example the button label) under "More options" |
| Checkout labels, order status texts, chat-order message template, payment instructions ("Save QR", "Waiting for payment") | **We do** | Message files (storefront) and message templates | Owner can edit only the chat-order message and the thank-you text (`editor-spec.md` 17.2–17.3) |
| Emails, LINE or WhatsApp message templates, notifications to owners and shoppers | **We do** | Template files per language with variables | Sent in the shopper's store language. Owner notifications in the owner's editor language |
| Template sample copy (demo headings, product names, FAQ text in each theme) | **We do, per language** | Written natively, not translated from English. Sample products fit the country (for example local fashion, skincare, snacks) | Every template ships with th, id and en sample copy |
| Owner content (store text, products, blog) | **Owner** | Typed in the editor. Optional AI draft per section 4.3 | We never publish owner text on their behalf |
| Legal pages (privacy, terms, returns, shipping) | **We provide a template per country, owner edits** | Plain-language templates in th, id, en. Owner reviews and confirms | We are not a law firm. Show "This is a template, check it fits your business". Legal review of the templates by a local lawyer: needed before launch (open question) |
| Help centre and onboarding | **We do** | Same workflow as UI strings | th and id first for the owner-facing journey |
| Error messages from payment providers (Omise, Stripe TH, Pay Solutions, Midtrans, DOKU) | **We do** | Map each provider error code to our own short, friendly message per language; never show the raw provider text to shoppers | Unknown codes fall back to "Payment didn't go through. Try again or choose another method" |
| Product categories / taxonomy names | **We do** (suggested list), owner edits | Suggested categories in each language | Helps search and SEO |

---

## 6. Currency and numbers

### 6.1 Rules

| Topic | Thailand (THB) | Indonesia (IDR) |
|---|---|---|
| Symbol | ฿ (in Thai usage "บาท" is also common) | Rp |
| Decimals shown | **0 by default when the price is a whole number** (฿1,290). Show 2 decimals only when the price has satang (฿1,290.50). Do not mix in one list: if any price in a grid has decimals, show 2 decimals for all in that grid | **Never** (Rp129.000). The currency has no everyday minor unit |
| Thousands separator | Comma: 1,290 | Dot: 129.000 |
| Decimal separator | Dot | Comma (rarely used) |
| Symbol position | Before: ฿1,290 | Before: Rp129.000 (CLDR often renders "Rp129.000" without a space in `id-ID`; unverified. Use whatever `Intl.NumberFormat` returns) |
| Stored as | Integer satang (1 THB = 100) | Integer rupiah. We store IDR with exponent 0 |

Per `tech-options.md`: `Intl` formats IDR as "Rp1.234.567,50" by default, so we force 0 fraction digits for IDR.

### 6.2 Implementation rules

- **Store money as an integer in minor units plus a currency code**, for example `{ "amount": 129000, "currency": "IDR" }`. Keep an `exponent` per currency in one table (THB 2, IDR 0, MYR 2, VND 0, PHP 2, SGD 2). Never use floating-point numbers for money.
- Format with `Intl.NumberFormat(locale, { style: "currency", currency, minimumFractionDigits, maximumFractionDigits })` or CLDR data. Do not write our own thousands-separator code.
- **The formatting locale follows the store language, not the editor language.** A Thai store in English shows "฿1,290" and an English reader of an Indonesian store sees "Rp129.000" because IDR convention is part of the currency. Rule: group and decimal separators follow the **currency's home locale** for IDR and THB. Open question: confirm this with interviews (section 14).
- **One currency per store at MVP.** Currency is picked at store creation from the country pack. Changing it later needs a warning because prices do not auto-convert. Multi-currency display: later (architecture keeps `currency` on every money value).
- Rounding: round half away from zero at the minor unit when computing any derived price (for example a percentage discount). Show the rounded amount. Never show an amount the shopper cannot pay. At checkout, totals are the sum of rounded line prices plus delivery; no tax is calculated at MVP (section 6, tax wording).
- Numerals: use Western Arabic digits (0-9) in all three languages. Do not use Thai digits (๑๒๓) in the product UI or on stores by default. `th-TH` in `Intl` uses Latin digits by default; the `th-TH-u-nu-thai` extension would switch to Thai digits (unverified; we do not use it).
- Large numbers in the editor dashboard: use compact notation only in charts (for example "1.2 พัน" in Thai compact formatting may confuse owners). Prefer full numbers in tables.

### 6.3 Price display in sections

| Case | Rule |
|---|---|
| Single price | `฿1,290` |
| Compare-at price (strike-through) | Show the old price struck through, and the current price in the strong style. Screen readers: add visually hidden text "Original price" and "Sale price" (translated). Do not auto-compute "% off" labels unless the owner turns it on, and then round down to a whole percent. |
| Price range (variants) | "From ฿990" (th: "เริ่มต้น ฿990", id: "Mulai dari Rp99.000", AI draft). Do not show "฿990 - ฿1,590" in small cards because it wraps badly in Thai and Indonesian |
| Free | Show "Free" translated ("ฟรี", "Gratis"), not a zero price, unless the owner prefers a zero price |
| Out of stock | Keep the price visible, label "Out of stock" (translated), disable the button |
| Currency symbol and number | Keep them together on one line (no break inside "฿1,290"). Use a no-break space or `white-space: nowrap` on the price |
| Tax wording | No tax features at MVP (founder decision 2026-12-19): prices are shown exactly as the owner enters them. A "Prices include VAT" / "Harga sudah termasuk PPN" line and tax invoices come later |

---

## 7. Dates, times and calendars

### 7.1 Calendar

Thailand officially uses the Buddhist Era (BE = CE + 543). The year 2026 CE is 2569 BE. Thai government and many businesses use BE on documents. Many young shoppers and online brands also use CE. `Intl` with `th-TH` uses the Buddhist calendar by default (unverified in every runtime but true in modern browsers and Node); with `th-TH-u-ca-gregory` it uses CE.

| Where | Recommendation |
|---|---|
| Editor, Thai UI, dates shown to the owner (for example "Published 19 Dec 2569") | Use `th-TH` default (BE) because that is what Thai owners expect. Always show the month name in words, which makes the year easy to read. Show a CE hint on hover |
| Storefront, Thai store | **BE by default for Thai text** (for example blog dates "19 ธ.ค. 2569"). Owner setting under "More options": "Year style: พ.ศ. (BE) or ค.ศ. (CE)". Confirmed by founders 2026-12-19. The editor and dashboard follow the same rule when the UI language is Thai |
| Indonesian and English | Always Gregorian (CE) |
| Order numbers, file names, exports (CSV), URLs, logs, API, database | **Always CE, ISO 8601** (`2026-12-19T10:30:00+07:00`). Never BE. This avoids a 543-year bug |
| Date pickers | Show CE or BE according to the display rule above but store ISO CE. Test that selecting "2569" saves 2026 |
| Legal pages ("Last updated") | BE for Thai pages, CE for others, consistent with the rule above |

Known risk: libraries that parse dates from the formatted string can mis-read BE years. **Rule: never parse a formatted date. Store and pass ISO values only.**

### 7.2 Time zones and clocks

| Topic | Rule |
|---|---|
| Storage | Store all timestamps in UTC. Store the store's time zone as an IANA name |
| Thailand | `Asia/Bangkok`, UTC+7, no daylight saving |
| Indonesia | Three zones: WIB `Asia/Jakarta` (UTC+7), WITA `Asia/Makassar` (UTC+8), WIT `Asia/Jayapura` (UTC+9). The Indonesia pack asks the owner to pick the zone at store setup, default WIB. Show the zone abbreviation in the editor where times matter (scheduled publish) |
| Clock | 24-hour clock in all MVP locales for the editor ("14:30"). On storefronts, 24-hour as well (Thai and Indonesian shoppers use it). Thai shoppers may also read "14.30 น." (the "น." suffix means o'clock). `Intl` output for `th-TH` is accepted as is |
| Scheduled publish | Owner enters time in the store's zone. The confirm text shows the zone ("19 Dec 2026, 09:00 WIB") |
| Relative time in editor | "just now", "2 minutes ago", "yesterday" via `Intl.RelativeTimeFormat` (Thai: "2 นาทีที่แล้ว", Indonesian: "2 menit yang lalu"). Switch to an absolute date after 7 days. Update every minute while visible |
| First day of week | Monday for display in the editor. Do not rely on locale defaults across countries (unverified) |
| Week and month names | From `Intl.DateTimeFormat`. Do not hard-code arrays |

---

## 8. Addresses and phone numbers

The checkout page uses these address and phone inputs (`editor-spec.md` 17.2). At MVP, delivery options are the owner's own rates (flat, by area, free above an amount); courier booking through an aggregator (SHIPPOP in Thailand, Biteship in Indonesia) is should-have and reuses the same address data.

### 8.1 Address structure

| Part | Thailand | Indonesia |
|---|---|---|
| Building / house | House number (บ้านเลขที่), building, floor | Nomor rumah, building, floor |
| Local sub-areas | Village number (หมู่ที่, "moo"), lane (ซอย, "soi") | RT / RW (neighbourhood and community unit numbers, written "RT 03/RW 05") |
| Street | Road (ถนน, "thanon") | Jalan (Jl.) |
| Level 4 | Subdistrict (แขวง in Bangkok, ตำบล elsewhere; "tambon") | Kelurahan (urban) or Desa (rural) |
| Level 3 | District (เขต in Bangkok, อำเภอ elsewhere; "amphoe") | Kecamatan |
| Level 2 | (none) | Kabupaten or Kota |
| Level 1 | Province (จังหวัด) | Provinsi |
| Postcode | 5 digits | 5 digits (kode pos) |
| Country | Thailand | Indonesia |
| Extra | Landmark | Patokan (landmark, very common in real use) |

### 8.2 Data model

Store address as a structured object, not one long text line, plus a formatted display string:

```
address {
  country: "TH" | "ID" | ...
  line1: free text   // house no, moo, soi, road, or jalan, RT/RW, building
  admin4: code+name  // tambon/khwaeng or kelurahan/desa
  admin3: code+name  // amphoe/khet or kecamatan
  admin2: code+name  // (ID only) kabupaten/kota
  admin1: code+name  // province / provinsi
  postcode: string   // keep as text, never a number (leading zeros possible in other countries)
  landmark: free text (optional)
}
```

Store the **official codes** (Thai: DOPA/Ministry of Interior codes; Indonesia: Kemendagri codes; both unverified on exact data source) plus the display name in the chosen language. Thai and Indonesian place names need a Latin spelling for English stores. Do not machine-translate place names. Data source and licence for the lists: open question (section 14).

### 8.3 Input design

| Rule | Detail |
|---|---|
| Postcode-first | Ask for the postcode first. Typing 5 digits fills province, district, subdistrict choices. In Thailand one postcode maps to a few subdistricts. In Indonesia one kode pos can map to several kelurahan. The owner or shopper picks from a short list |
| Pickers use search, not long dropdowns | Searchable list with type-ahead, in the store language, with Latin fallback typing (typing "Bangkok" finds "กรุงเทพมหานคร") |
| Free text fallback | Always allow manual entry if the list has no match. Mark "check address" instead of blocking |
| Field order and labels | By country pack. Do not show a Thai "moo" field on an Indonesian form |
| No required fields that do not exist | RT/RW optional, moo optional |
| Mobile | Large touch targets (minimum 44 px), numeric keyboard for postcode (`inputmode="numeric"`) |
| Display format | Country pack template. Thai: reads small to large reversed from Western order (house, road, subdistrict, district, province, postcode). Indonesian same direction. We use a per-country format string |

### 8.4 Phone numbers

| Topic | Thailand | Indonesia |
|---|---|---|
| Country code | +66 | +62 |
| How people type | `08x xxx xxxx` or `06x`, `09x` (10 digits including the leading 0). Some paste `+66 8x xxx xxxx` or `668...` | `08xx xxxx xxxx` (usually 10 to 13 digits including leading 0). Some paste `+62 8xx...` or `628...`. Some type `62` then `0` by mistake |
| Store as | E.164: `+66812345678`, `+6281234567890` (drop the trunk 0) | |
| Display | National format with spaces: `081 234 5678`, `0812-3456-7890` (grouping from a phone library) | |
| Landline | Possible (`02 xxx xxxx` Bangkok). Accept but flag if used for chat links | Possible |

Rules:

- Use one phone library (libphonenumber-js, a small build with metadata for TH, ID, MY, VN, PH, SG only, to protect the JS budget; sizes unverified) to parse and validate.
- Accept every common typing style and normalise silently. Never show "invalid format" for a leading 0.
- Country selector defaults to the pack country, with a search list.
- **Chat deep links.** LINE (Thailand): `https://line.me/R/ti/p/@handle` or a LINE ID. WhatsApp (Indonesia): `https://wa.me/<E.164 digits without +>?text=<encoded message>`. WhatsApp requires E.164 without "+", so the normalisation above is important. Prefill text is translatable and URL-encoded in UTF-8 (Thai text must be encoded correctly; test it on both iOS and Android).
- **Owner sign-in by phone code** (Better Auth, Decisions log 2026-12-19; `tech-options.md`): WhatsApp first, SMS fallback, email magic link as the alternative. Rules are in `docs/product/prd.md` AC-ACC-1…7 (6-digit code, 5 minutes, one use, 5 tries). Whether Thailand should be SMS first is an open question in the PRD (section 13). Verification copy (AI draft, per the AI-first decision):

  | Key | en | th | id |
  |---|---|---|---|
  | `auth.phone.title` | Enter your phone number | กรอกเบอร์โทรศัพท์ของคุณ | Masukkan nomor HP kamu |
  | `auth.phone.help` | We'll send you a 6-digit code. No password needed. | เราจะส่งรหัส 6 หลักให้คุณ ไม่ต้องใช้รหัสผ่าน | Kami akan kirim kode 6 digit. Tanpa kata sandi. |
  | `auth.code.title` | Enter the code we sent by {channel} to {phone} | กรอกรหัสที่เราส่งทาง {channel} ไปที่ {phone} | Masukkan kode yang kami kirim lewat {channel} ke {phone} |
  | `auth.code.resend` | Didn't get it? Send by SMS | ไม่ได้รับรหัส? ส่งทาง SMS | Belum terima? Kirim lewat SMS |
  | `auth.code.wrong` | That code isn't right. Try again. | รหัสไม่ถูกต้อง ลองอีกครั้ง | Kodenya salah. Coba lagi. |
  | `auth.code.expired` | This code has expired. We can send a new one. | รหัสนี้หมดอายุแล้ว ขอรหัสใหม่ได้ | Kode ini sudah kedaluwarsa. Kami bisa kirim yang baru. |
  | `auth.code.locked` | Too many tries. Please wait {minutes} minutes. | ลองหลายครั้งเกินไป กรุณารอ {minutes} นาที | Terlalu banyak percobaan. Tunggu {minutes} menit ya. |
  | `auth.email.instead` | Use email instead | ใช้อีเมลแทน | Pakai email saja |

  `{channel}` is "WhatsApp" or "SMS" (never translated). `{phone}` is shown in national format (8.4).

---

## 9. Layout: text expansion and line breaking

### 9.1 Text expansion

English is the shortest of our three. Rough planning numbers (our estimate, unverified, test with real strings):

| Language | Compared with English |
|---|---|
| Indonesian | +20% to +50%, often more for short labels ("Add to cart" = "Tambahkan ke keranjang") |
| Thai | Similar character count, but widths vary, and Thai often needs **more height** (line-height) even when it is not wider. Phrases with long loanwords can be longer |
| German-like extremes | Not in scope |

Design rules (apply to the product UI and to every section and theme):

1. **No fixed widths on text containers.** Buttons size to their text with padding. Use `min-width`, not `width`.
2. **Allow two lines** in buttons, nav items, tabs, chips, inspector labels and card titles. Layouts must still look good at two lines.
3. **Truncate only as a last resort**, with `text-overflow: ellipsis` plus a tooltip with the full text, and never for things the owner must read to decide (publish warnings, prices, error messages).
4. Navigation: on mobile, menus stack vertically. On desktop, if the header menu does not fit, collapse into a "Menu" button instead of squeezing.
5. Do not size by character count ("max 20 characters" is not a rule). Use visual limits such as a line clamp (`-webkit-line-clamp: 2`) in grids and show the full text on the product page.
6. Icons need labels or `aria-label` in the same language. Do not bake text into icons or images in our UI.
7. Layouts are fluid and flex or grid-based. Avoid absolute positioning of text.
8. Inspector panel width is fixed by the editor for stability, so inspector labels wrap to two lines and sit above their fields, not beside them, when longer than the space.
9. Minimum tap target 44 px height even when text grows.
10. Allow container growth in height. Rows in tables and sections must not have fixed heights.

### 9.2 Pseudo-localization testing

Add a fake language `en-XA` (accented, +40% length) and use it in CI and in manual checks.

| Test mode | What it does | Catches |
|---|---|---|
| Expand | Pads each string by about 40% with filler like `[~~~~ ~~~ ]` | Clipped buttons, overflow |
| Accent | Replaces letters with accented ones ("Ṕúbĺíśh") | Missing font glyphs and hard-coded text |
| Brackets | Wraps strings in `[` `]` | Concatenated strings, truncated text |
| Thai stress | Test sample with stacked vowels and tone marks ("ปั้นน้ำ", "กรุงเทพมหานคร...") | Clipped marks, bad line height |
| Long unbroken text | A 40-character Thai phrase with no spaces and a long Indonesian word ("mempertanggungjawabkan") | Overflow, bad breaking |

Run the editor and each theme's template at 390 px and 1440 px in all three languages plus `en-XA`. This is part of the "done" checklist (section 15).

### 9.3 Thai line breaking

Thai is written **without spaces between words**. Spaces mark phrases or sentences only. Browsers need a dictionary to find safe line breaks.

| Topic | Rule |
|---|---|
| CSS `word-break` | Use `normal`. **Never `break-all`** (it breaks Thai and Latin in the middle of words and syllables). Avoid `keep-all` for Thai (unverified effect; keep default) |
| `overflow-wrap` | `overflow-wrap: anywhere` (or `break-word`) as a safety net for long URLs and long product codes, not for ordinary prose |
| Language tag | Always set `lang="th"` on the element or document so browsers choose the Thai dictionary and font features. Set `lang` per element when mixing languages in one page (for example a Thai store with an English quote) |
| Browser support | Chrome, Safari and Firefox on current mobile have Thai word segmentation (ICU dictionary). Older Android WebViews may break Thai poorly (unverified). Test on the lowest device we support |
| `Intl.Segmenter` | Use `new Intl.Segmenter("th", { granularity: "word" })` for **our own** logic: character counters, search, text clamping, truncation, keyword matching, SEO excerpts. Do not use `string.split(" ")` or `.length` for Thai |
| `text-wrap: balance` / `pretty` | Use `balance` for short headings (up to a few lines), guarded by `@supports`. It helps avoid one-word last lines (support and Thai behaviour: unverified, test) |
| Manual breaks | Do not let owners type hard line breaks in headings. If needed, offer a zero-width space insertion in the rich-text tool under "Advanced" (U+200B). Do not insert it silently |
| `hyphens` | Not used for Thai. For Indonesian and English, `hyphens: manual` only |
| Counting characters | For limits (SEO titles ~60 chars) use grapheme or visual width. Thai combining marks do not add visible width, so `.length` overcounts |
| Search | Product search (editor and later storefront) must tokenise Thai with a segmenter or use trigram/ICU matching. Database search for Thai (decided): **trigram matching with `pg_trgm`** on a normalised copy of product names and tags, since Supabase is used as plain Postgres (Decisions log 2026-12-19) and Postgres full-text does not segment Thai well (unverified). No Postgres full-text search for Thai. Index details go in `docs/product/architecture.md` (Phase 3) |

---

## 10. Fonts and scripts

### 10.1 What every font pair must cover

Each store font pair (defined in `store-themes.md`) must pass these checks. This matches the risk row in `tech-options.md` (a preset must not lack Thai or Vietnamese glyphs).

| Script need | Must cover | Why |
|---|---|---|
| Latin | Basic Latin, Latin-1 | English and Indonesian |
| Thai | Thai block (U+0E00 to U+0E7F) | Thai stores |
| Vietnamese | Latin Extended Additional (U+1E00 to U+1EFF) and the extra letters (Ă Â Đ Ê Ô Ơ Ư and tone marks) | Future market. We do not want to redo every theme later |
| Punctuation and symbols | Currency symbols ฿ and ₫ (and Rp as letters), curly quotes, en/em dash, ellipsis, non-breaking space | Prices and text |
| Numerals | Lining digits that look good in prices. Tabular digits if the font offers them | Alignment in tables |
| Weights | Regular (400) and one bold (600 or 700) | Budget: at most 2 families and 2 weights per theme (per `tech-options.md`) |
| Licence | Open licence (SIL OFL) that allows self-hosting | We self-host to avoid third-party requests |

Rule: **if a family does not cover Thai, pair it with a Thai companion in the same `font-family` stack**, so the browser picks glyphs per character. Do not rely on a fallback system font for Thai. System Thai fonts differ a lot between Android makers and may look uneven.

### 10.2 Recommended open families (verify before use)

All names below are on Google Fonts under the SIL Open Font License to the best of our knowledge. Mark "unverified" means check the current Google Fonts page and licence file before shipping.

| Family | Style | Thai | Latin | Vietnamese | Notes |
|---|---|---|---|---|---|
| Noto Sans Thai | Neutral sans | Yes | Thai-only file (pair with a Latin font) | n/a | Variable font. Safe default for Thai. A Latin companion is needed. Measured Thai subset about 9 KB per weight per `tech-options.md` [81] |
| Noto Sans (Latin) | Neutral sans | via companion | Yes | Yes | Good Latin and Vietnamese companion to Noto Sans Thai (unverified for matching x-height; test visually) |
| Noto Serif Thai | Serif | Yes | Thai-only | n/a | For editorial themes. Pair with a Latin serif that has Vietnamese (for example Noto Serif, unverified) |
| IBM Plex Sans Thai | Technical, clean sans | Yes | Plex Sans Thai Looped and "Plex Sans Thai" include Latin (unverified; check) | Check (unverified) | Strong character. Good for modern brands |
| Sarabun | Humanist sans, official look | Yes | Yes | Yes (unverified) | Often used for documents. Slightly conservative |
| Prompt | Geometric, friendly, many weights | Yes | Yes | Yes (unverified) | Good for headings and fashion. Popular in Thai e-commerce |
| Kanit | Bold geometric display | Yes | Yes | Yes (unverified) | Headlines only. Too heavy for long text |
| Anuphan | Modern sans | Yes | Yes | Check (unverified) | Contemporary. Check Vietnamese coverage |
| Mitr, Pridi, Taviraj | Display or serif | Yes | Yes | Check (unverified) | Optional for special themes. Check each |
| Be Vietnam Pro | Sans | Latin Vietnamese only (no Thai) | Yes | Yes | Vietnamese subset 4,720 bytes per weight per `tech-options.md` [81]. Pair with a Thai companion |
| Inter | UI sans | No Thai | Yes | Yes | Used in the product UI (per design-system). In the editor, Thai falls back to Noto Sans Thai (see 10.3) |

Pairing guidance:

1. Choose a Thai family and a Latin family with a **similar x-height and weight**. Thai letters look smaller than Latin at the same font size. Compensate with `font-size-adjust` on the Thai font face or by setting the Thai font slightly larger (about +5% to +10%) using `size-adjust` in `@font-face` (unverified on exact values, tune visually).
2. Prefer one superfamily that covers Thai and Latin (Prompt, Sarabun, IBM Plex Sans Thai, Noto Sans Thai + Noto Sans) for "simple by default". Fewer files, steadier baseline.
3. Do not mix a loopless (modern) Thai with a looped (traditional) Thai in the same store. Do not mix a very decorative Latin with a plain Thai in body text.
4. Headline fonts may be more expressive. Body fonts must be highly legible at 16 px on a cheap phone.
5. Minimum body size: 16 px for Latin. For Thai body text use at least 16 px, and prefer 17 to 18 px for small-print readability on mobile (our recommendation).

### 10.3 Fallback stacks

Declare the stack in this order: chosen web font, matching Thai or Latin companion, then safe system fonts, then generic.

```
--font-body: "Theme Latin", "Theme Thai", "Noto Sans Thai",
             system-ui, -apple-system, "Segoe UI", Roboto,
             "Sarabun", "Leelawadee UI", "Tahoma", sans-serif;
```

Notes:

- `Tahoma` and `Leelawadee UI` cover Thai on Windows. Android usually has Noto Sans Thai or a vendor Thai font. iOS has "Thonburi" and "Sukhumvit Set" (system names: unverified for newer iOS). Keep `system-ui` before them.
- Set `font-display: swap` for body and `optional` for decorative headline fonts to reduce layout shift on slow networks. Use `size-adjust`, `ascent-override`, `descent-override` on a local fallback face to reduce shift (unverified exact numbers, tune in Phase 3).
- Set `lang` on `html`. Browsers use it to pick the right fallback.

### 10.4 Thai typography rules

| Rule | Why | Value / action |
|---|---|---|
| Taller line height | Thai has stacked vowels and tone marks above and below the line. Tight lines clip or collide | Body: **1.6 to 1.75** (Latin body is usually 1.4 to 1.5). Headings: **1.3 to 1.4** (never below 1.25). Single-line buttons: at least 1.4 plus vertical padding. Set `line-height` by language: `:lang(th) { line-height: 1.7; }`. Needs testing per font (some fonts have a large built-in ascent, so less is needed) |
| Overflow clipping | A box with `overflow: hidden` and tight height cuts marks | Never set a fixed height on text boxes. Add 2 to 4 px extra padding at the top of clamped text |
| No letter-spacing | Tracking pulls vowels and tone marks apart and breaks clusters | `:lang(th) { letter-spacing: 0; }` even if the theme uses tracking on Latin headings |
| No all-caps | Thai has no case. `text-transform: uppercase` does nothing for Thai but still changes Latin text mixed in | Do not rely on uppercase for emphasis. Themes that use uppercase labels must work with Thai unchanged |
| No faux bold or italic | The browser synthesises weights that distort Thai | Ship real weights (400 and 600/700). Disable `font-synthesis` for Thai (`font-synthesis: none`). Do not use italics for Thai emphasis (Thai has no italic tradition). Use weight or colour |
| Underline | Underlines can cut through descenders of Thai letters | Use `text-underline-offset: 0.15em` or more and `text-decoration-skip-ink: auto` |
| Text rendering | Keep ligatures and marks positioning on | `font-kerning: normal` and do not disable `font-feature-settings` for `ccmp`, `mark`, `mkmk` (OpenType features that place marks). Do not subset away GSUB and GPOS tables for Thai (font tool settings, section 10.5) |
| Mixed text | English words inside Thai text sit on a slightly different baseline | Accept, and fix with a Latin font tuned to match. Test with sample product names like "Vitamin C Serum 30 ml" |
| Digits | Use Western digits (section 6) | |
| Quotes | Thai uses straight or curly quotes mixed in practice. Use language-appropriate defaults from `Intl`-based templates. Do not auto-convert owner text |
| Vowel stacking in input | `<input>` and `contenteditable` handle Thai composition natively. Our rich-text editor (Tiptap) must be tested with Thai IME on iOS and Android, including deleting a stacked vowel (one backspace should remove one mark or one cluster as the OS does) | Add to test checklist |

Indonesian and English: standard Latin rules. Indonesian text commonly has long compound words; allow `hyphens: manual` and `overflow-wrap: anywhere` as a safety net.

### 10.5 Font subsetting and performance

Budget: storefront JavaScript about 75 KiB, mid-range Android on 4G. Fonts are separate from JS but count toward load time.

| Rule | Detail |
|---|---|
| Self-host WOFF2 | No Google Fonts requests from stores (privacy, speed, no third-party round trips) |
| Subsets by unicode-range | Split each family into `latin`, `latin-ext` (includes Vietnamese when needed), `thai`. The browser downloads a subset only if the page has characters in that range |
| Load only the pack's scripts eagerly | Thailand store: `thai` + `latin` preloaded. Indonesia store: `latin` only. The `vietnamese` and `thai` files are fetched on demand if any text needs them (for example a Thai product name in an Indonesian store) |
| Weights | Max 2 families by 2 weights per theme. A variable font replaces two weights with one file if smaller. Compare sizes per theme |
| Reference sizes | Thai subset of Noto Sans Thai: 9,088 bytes per weight. Vietnamese subset of Be Vietnam Pro: 4,720 bytes per weight (measured, `tech-options.md` [81]). Target: fonts for the first view under about 60 to 80 KB total (our target, not measured) |
| Preload | Preload only the body font file for the pack's main script, with `crossorigin`. Not every file |
| Tooling | `pyftsubset` / `glyphhanger` / `fonttools` in the theme build. Keep layout tables (`GSUB`, `GPOS`) so Thai marks position correctly. Compress with Brotli (WOFF2) |
| Owner-added text | If an owner types a character not in any subset (rare symbol), the browser uses the fallback stack. Acceptable |
| Editor | Same fonts and subsets in the canvas iframe so the preview matches the live store |

Product UI font (Inter): add `Noto Sans Thai` (or IBM Plex Sans Thai) as its Thai companion so the editor looks consistent in Thai. Do not use Inter Display tracking in Thai (section 10.4).

---

## 11. Country pack

A country pack is a versioned data bundle. Adding a country should be mostly adding a pack, not writing code.

### 11.1 Contents

| Part | Thailand (`TH`) | Indonesia (`ID`) | Notes |
|---|---|---|---|
| Pack id | `TH` | `ID` | ISO 3166-1 alpha-2 |
| Languages | `th`, `en` | `id`, `en` | default and second language |
| Default locale for formatting | `th-TH` | `id-ID` | |
| Currency | THB, exponent 2 | IDR, exponent 0 | |
| Calendar | Gregorian plus Buddhist display option | Gregorian | |
| Time zone default | `Asia/Bangkok` | `Asia/Jakarta` (choose WIB, WITA or WIT) | |
| Chat hand-off | LINE | WhatsApp | Decision in `CLAUDE.md` |
| Address form | Province, district, subdistrict, postcode, moo, soi | Provinsi, kabupaten/kota, kecamatan, kelurahan/desa, kode pos, RT/RW | Section 8 |
| Phone format | +66, 10-digit national | +62, 10 to 13-digit national | Section 8.4 |
| Font subsets | `latin`, `thai` eager. `vietnamese` lazy | `latin` eager. `thai`, `vietnamese` lazy | Section 10.5 |
| Sample content | Thai-first sample products, headings, FAQ, about text | Indonesian-first equivalents | Written natively |
| Legal templates | Privacy (PDPA B.E. 2562), terms, returns, shipping | Privacy (UU PDP), terms, returns, shipping | Need local lawyer review. PDPA and Indonesian law name from `tech-options.md` (PDPA row); exact Indonesian law name unverified in this repo |
| Date style | BE by default for Thai text | CE | Section 7 |
| Support hours text | Thai time | WIB | |
| Marketplace names for onboarding | Shopee, Lazada, TikTok Shop | Shopee, Tokopedia, TikTok Shop, Lazada | Used in copy such as "next to the marketplace". Check current marketplace names before launch |
| Payment methods (seller's own account) | PromptPay QR auto-confirmed via Omise, Stripe TH or Pay Solutions; card if the gateway offers it; bank transfer + slip; COD | QRIS and virtual accounts via Midtrans or DOKU; bank transfer + slip; COD with WhatsApp reconfirmation | Decisions log 2026-12-19; partner sub-accounts at about 1,000 stores |
| Couriers | Owner-set zones at MVP: Bangkok & vicinity / rest of Thailand / islands (optional); SHIPPOP aggregator later | Owner-set zones at MVP: same city / same island / other islands / remote (optional); Biteship (KiriminAja backup) later | `docs/research/shipping.md` |
| Taxes (VAT display) | Later | Later | No tax features at MVP (founder decision) |
| Plans and prices | Free / ฿390 / ฿890 / ฿1,890 a month; overage ฿3 per checkout | Free / Rp149.000 / Rp349.000 / Rp749.000 a month; overage Rp1.000 per checkout | Decisions log 2026-12-19; prices still tested in interviews |

### 11.2 Schema sketch

```
CountryPack {
  id: "TH"
  version: 3
  languages: { default: "th", offered: ["th","en"] }
  formatLocale: "th-TH"
  currency: { code: "THB", exponent: 2, showDecimals: "when-needed" }
  calendar: { display: "buddhist-th", storage: "iso-gregorian" }
  timeZones: ["Asia/Bangkok"]
  chat: { app: "line", linkTemplate: "..." }
  address: { fields: [...], datasetVersion: "..." }
  phone: { region: "TH", dialCode: "+66" }
  fonts: { eagerSubsets: ["latin","thai"], lazySubsets: ["vietnamese"] }
  content: { sampleSetId: "sample-th-v1", legalTemplateIds: [...] }
  payments: { methods: ["promptpay_qr","card","bank_transfer_slip","cod"], gateways: ["omise","stripe_th","paysolutions"] }  // ID: ["qris","virtual_account","bank_transfer_slip","cod"], ["midtrans","doku"]
  couriers: { mode: "owner-rates", aggregator: "shippop" }   // ID: "biteship"
  billing: { currency: "THB", collect: "promptpay-invoice-via-line" }  // ID: "xendit-recurring"
}
```

Rules: a pack is data (JSON) plus message files and templates. It must not change the page schema. New fields must have defaults so old stores keep working. Pack changes are versioned and stores record the pack version they were created with.

---

## 12. Translation workflow and tooling

### 12.1 Message files

- **Message keys from day 1.** No hard-coded user-facing text in components, ever. Lint rule fails the build on literal strings in JSX (except in test files).
- One file per language and per area: `messages/en/editor.json`, `messages/th/editor.json`, `messages/id/storefront.json`. English is the source. Keys describe meaning ("cart.add_button"), not the English text.
- **Editor (next-intl)** and **storefront (Paraglide)** use separate catalogs so the storefront bundle stays small. Paraglide compiles messages into tree-shaken functions, so a page only ships the messages it uses (per `tech-options.md`). Do not share one giant file.
- Each message has a short **translator note** (context, where it appears, max length hint, button or title).
- Keep variables named, never positional: `"Hello {name}"`. Do not build sentences by joining pieces in code (word order differs by language).

### 12.2 ICU MessageFormat and plurals

Use ICU MessageFormat for variables, plurals, select and number/date formatting.

| Language | CLDR plural categories | Consequence |
|---|---|---|
| English | `one`, `other` | Need both forms ("1 item", "2 items") |
| Thai | `other` only | One form. Still write it as a plural message so the template stays the same |
| Indonesian | `other` only | One form |
| Vietnamese (later) | `other` only | Same |
| Filipino (later) | `one`, `other` (with different rules, unverified) | Check |
| Malay (later) | `other` only | |

Example: `{count, plural, one {# item} other {# items}}` in English, `{count} รายการ` in Thai (AI draft), `{count} item` in Indonesian (AI draft). Use `select` for grammatical variants if needed. Never test only in English. CI tests each plural message with 0, 1, 2 and 21.

Other rules:

- Numbers and dates inside messages use `{n, number}` and `{d, date, short}`, which use the active locale.
- No emoji or symbols as the only meaning. Keep them out of message text unless the translator can change them.
- Honorifics and politeness: Thai has polite particles (ค่ะ, ครับ) that depend on the speaker's gender. Product UI voice: neutral, no gendered particles in our system strings. Store sample copy can use them because it is written as the owner. Decide the voice in the glossary (open question). **Indonesian (founder decision): friendly but professional, using "kamu" and "-mu"**, as on our landing page ("toko online-mu", "Cek dulu hasilnya", "Pindah saat kamu siap"). Short sentences, everyday words, no slang, no exclamation overload. **Thai:** the same friendly-professional feel in neutral polite Thai, without gendered particles in system strings.

### 12.3 Glossary of key terms (draft, AI draft)

Everything here is a proposal. Founders and native speakers decide. Prefer words that owners already see in Shopee, LINE and Instagram.

| English term | Thai (draft) | Indonesian (draft) | Note |
|---|---|---|---|
| Store (online store) | ร้านค้า / ร้านออนไลน์ | Toko / Toko online | Use "ร้านค้า" in UI |
| Publish | เผยแพร่ | Terbitkan (alt: Publikasikan) | Button should be one short word |
| Unpublish | ยกเลิกการเผยแพร่ | Batalkan penerbitan | |
| Draft | แบบร่าง | Draf | |
| Page | หน้า | Halaman | |
| Section | ส่วน (alt: เซกชัน) | Bagian (alt: Seksi) | Test with owners. "Section" as a loan word may be clearer for some |
| Block | บล็อก / ชิ้นส่วน | Blok / Elemen | |
| Theme / template | ธีม / เทมเพลต | Tema / Templat (alt: Template) | Owners know "template" |
| Color scheme | ชุดสี | Skema warna | |
| Font | ฟอนต์ | Font (alt: Jenis huruf) | |
| Layout | เลย์เอาต์ / การจัดวาง | Tata letak | |
| Inspector (right panel) | ตัวปรับแต่ง / การตั้งค่า | Pengaturan | Call it "Settings" to owners, not "Inspector" |
| Layers / outline | โครงหน้า / เลเยอร์ | Struktur halaman / Lapisan | |
| Undo / Redo | ย้อนกลับ / ทำซ้ำ | Urungkan / Ulangi | |
| Preview | ดูตัวอย่าง | Pratinjau | |
| Product | สินค้า | Produk | |
| Collection / category | หมวดหมู่ | Kategori / Koleksi | |
| Variant (size, colour) | ตัวเลือกสินค้า | Varian | |
| Add to cart | ใส่ตะกร้า | Tambah ke keranjang | Short form matters on buttons |
| Cart | ตะกร้า | Keranjang | |
| Out of stock | สินค้าหมด | Stok habis | |
| Order | คำสั่งซื้อ / ออเดอร์ | Pesanan | Thai sellers often say "ออเดอร์" |
| Customer | ลูกค้า | Pelanggan | |
| Chat to order | สั่งซื้อผ่านแชท | Pesan lewat chat (alt: Pesan via WhatsApp) | |
| Domain | โดเมน | Domain | |
| Settings | ตั้งค่า | Pengaturan | |
| Translation | การแปล | Terjemahan | |
| Needs translation | ต้องแปล | Perlu diterjemahkan | |
| Saved | บันทึกแล้ว | Tersimpan | |

Maintain the glossary as a file in the repo (`glossary.csv`) with columns: key term, language, approved term, do-not-use terms, note, reviewer, date. Machine translation and any AI drafting of UI strings must use it.

### 12.4 Workflow

1. Developers add keys with English text and a translator note.
2. **Tooling (decided, follows the AI-first decision):** no paid translation tool at MVP. The message files in the repo are the source of truth. A script finds new or changed `en` keys, drafts `th` and `id` with AI using `glossary.csv` and the translator note, and opens them for review in the same pull request. A translation management tool can be added later if outside translators join.
3. The developer (or a founder who reads the language) checks the AI draft in the pull request for placeholders, length and obvious errors. This is a sanity check, not a native review step.
4. **UI strings are AI-drafted** (founder decision). Fix wording from owner feedback and interview sessions; a native review pass can be added later if quality becomes a problem.
5. **String freeze** one week before each release: no new or changed English strings. Late changes need approval. This gives time for translation and for the pseudo-localization checks.
6. **Before launch, founders read through** the first-run, publish, checkout and order-status journeys in `th` and `id` and fix what reads badly (no separate native review step, founder decision). **Legal templates are the exception:** lawyer review per country (section 14, open question 1). Template sample copy is written natively (section 5).
7. CI checks: every key exists in `en`; unknown keys fail; every `th` and `id` key present or marked "pending"; plural forms valid; placeholders match the source.
8. Missing `th` or `id` translations show English in the editor (fallback) and appear on a dashboard so they cannot ship unnoticed.

Reviewers: founders with Thai and Indonesian fluency (per `CLAUDE.md`, our team can serve both) plus at least one outside native reader per language from the seller interviews. Budget for paid review: open question.

---

## 13. SEO for multi-language stores and right-to-left

### 13.1 URL structure

| Option | Example | Pros | Cons |
|---|---|---|---|
| **Path prefix (recommended)** | `shop.com/` main language, `shop.com/en/` extra | One domain, one certificate, one set of SEO signals, simple for owners with a custom domain | Slightly more routing work |
| Subdomain | `en.shop.com` | Clear split | Extra DNS and certificate per language, harder for non-technical owners |
| Separate domain per language | `shop.co.th`, `shop.co.id` | Strong local signal | Costly. Not for MVP |
| Query parameter | `?lang=en` | Easy | Weak SEO. Avoid |

Recommendation: **main language at the root with no prefix, extra language under `/<code>/`** (for example `/en/`). Keeps owner URLs short and links shared on LINE or WhatsApp stable. If the owner later changes the main language, keep old URLs working with redirects.

Slug rule: page slugs default to the Latin transliteration or English words ("/collections/skincare"). Thai slugs are allowed but percent-encoded URLs look ugly when pasted into chat (`/%E0%B8%AA...`), so recommend Latin slugs. Slug can be translated per language (optional).

### 13.2 What to emit

- `<html lang="th">` (or `id` / `en`) on every page.
- `<link rel="alternate" hreflang="th" href="...">` and `hreflang="en"` for each translated page, plus `x-default` pointing to the main language. Only for pages that really exist in both languages. Annotations must point to each other (reciprocal).
- `<link rel="canonical">` to the page's own language URL.
- Translated `<title>`, meta description, Open Graph title and description, image alt, product structured data (JSON-LD) text fields.
- Sitemap lists every language URL with alternates.
- Do not auto-redirect by browser language or IP (bad for crawlers and annoying for shoppers). Show a small banner "View in English?" once, dismissible, remembered.
- `og:locale` as `th_TH`, `id_ID`, `en_US` (format `language_TERRITORY`; verify the right value for `en` stores in Thailand and Indonesia).
- Search engines in Thailand and Indonesia: Google dominates (unverified here). Social previews on LINE and WhatsApp use Open Graph tags, so test link previews with Thai and Indonesian text.

### 13.3 Right-to-left (RTL)

Not needed for the MVP (Thai, Indonesian, English are left-to-right). **Do not block it.** Rules from day 1:

- Use CSS **logical properties** (`margin-inline-start`, `padding-inline-end`, `inset-inline`, `text-align: start`) instead of left/right.
- Put `dir` on `<html>` from the language data (`ltr` for all MVP languages).
- Icons that show direction (arrows, back) must be mirrorable.
- Do not bake "left" and "right" into the section schema (use "start" and "end").
- Test pass with `dir="rtl"` is out of scope for MVP and only needs to not crash.

---

## 14. Founder decisions and open questions

**Decided (2026-12-19)**
- One main store language plus at most one extra.
- Thai dates: Buddhist year (พ.ศ.) by default for Thai text, with an owner switch; storage, exports and order IDs stay ISO (CE).
- Tone: friendly but professional ("kamu" in Indonesian; neutral polite Thai).
- Translations: AI-first, no separate native review step before launch.

**Defaults we applied (tell us if you disagree)**
- Indonesian stores shown in English keep Indonesian price separators (Rp129.000).
- THB shows no decimals when the price is whole (฿1,290).
- English is offered as the extra language; it is not added automatically.

**Still open**
1. Legal page templates (terms, privacy, returns): AI drafts are risky here. A one-off lawyer review per country is our recommendation before launch.
2. Words for "section" and "colour scheme": test the glossary words in the seller interviews.
3. Address data source for provinces, districts and postcodes, and who keeps it updated.
4. Is WIB plus a time-zone picker enough for Indonesian sellers outside Java?
5. When to plan the Vietnamese pack (fonts already support it).

---

## 15. Acceptance criteria and test checklist

### 15.1 Acceptance criteria (MVP)

| # | Criterion |
|---|---|
| A1 | Editor UI works fully in `th`, `id`, `en`. Switching editor language does not change store content language |
| A2 | A store can have a main language and one extra language. Switcher shows only when the extra language is on |
| A3 | Every translatable field shows a globe icon. Missing translations show "Needs translation" and fall back to the main language on the live store |
| A4 | Machine suggestions appear only as drafts, are never published without "Accept", and are excluded from the published version |
| A5 | Prices format correctly: THB with comma grouping, IDR with dot grouping and no decimals. Money stored as integers with currency code |
| A6 | Dates are stored and exported as ISO CE. Thai display shows BE correctly (2026 shows as 2569). Selecting a date in a BE picker saves the correct CE date |
| A7 | Postcode-first address picker works for TH and ID, with a manual fallback. Phone input accepts `08…`, `+66…`, `+62…`, `62…` and saves E.164 |
| A8 | No clipped, overlapping or overflowing text at 390 px and 1440 px with `en-XA` (+40%), Thai stress text and Indonesian long words |
| A9 | Thai body line-height is at least 1.6 and no `letter-spacing` or `uppercase` applies to Thai text. `word-break: break-all` is not used anywhere |
| A10 | Every theme font pair covers Latin, Thai and Vietnamese, is OFL-licensed, self-hosted in WOFF2 with unicode-range subsets |
| A11 | Storefront font payload for the first view is within the agreed budget (target in 10.5) and storefront JS stays within the budget (about 75 KiB) with all three languages' system strings tree-shaken per page |
| A12 | `<html lang>`, hreflang, canonical, translated meta tags and sitemap alternates are correct for two-language stores |
| A13 | Country pack data for TH and ID (including payment methods, gateways, courier mode and plan prices) loads without code changes |
| A14 | No hard-coded UI strings. CI fails on missing `en` keys, bad placeholders or bad plurals |
| A15 | th and id strings for first-run, publish, checkout and order status exist for every key (AI-drafted, founder decision). String freeze was applied before release |

### 15.2 Manual test checklist

Run on a mid-range Android phone (4G throttling), an iPhone, and desktop Chrome and Safari.

- [ ] Thai text with stacked vowels and tone marks ("ปั้น", "น้ำ", "ผู้ชาย", "ที่พบบ่อย") in heading, body, button, input, price card. No clipping at any size
- [ ] Thai paragraph wraps at natural word boundaries in Chrome (Android), Safari (iOS) and Firefox. Check the oldest supported Android WebView
- [ ] Long unbroken Thai phrase and long Indonesian word do not overflow the card or the inspector
- [ ] Pseudo-locale `en-XA` through the whole editor first-run flow, and through every template at 390 and 1440 px
- [ ] Tiptap rich-text with Thai IME: type, correct, delete a stacked vowel, paste from LINE, paste from a Word document
- [ ] Add-section search matches local synonyms (for example "FAQ", "tanya jawab", "คำถามที่พบบ่อย") and Thai search works without spaces
- [ ] Switching the editor language and the store language independently, then publishing
- [ ] Missing translation: badge shown, fallback visible on the live store, count correct, publish dialog warns
- [ ] Machine draft: not visible on the live store until accepted
- [ ] IDR: no decimals anywhere (cards, cart summary, emails, exports, structured data). THB: decimals rule applied consistently in one grid
- [ ] Compare-at price, "From" price and out-of-stock states in Thai and Indonesian
- [ ] BE/CE: blog date, "last updated" on legal page, scheduled publish, export file names and order numbers
- [ ] Scheduled publish across WIB, WITA and WIT shows the correct local time
- [ ] Relative time labels update and use the right language
- [ ] Address picker: postcode with several subdistricts, a postcode not found, manual entry, mobile keyboard type
- [ ] Phone numbers typed in 6 styles all normalise. LINE and WhatsApp deep links open the right chat with Thai and Indonesian prefilled text on iOS and Android
- [ ] Font coverage test page with Thai, Vietnamese and currency symbols for each theme font pair. No "tofu" boxes
- [ ] Font files are only loaded for scripts present on the page (check the network panel)
- [ ] `hreflang` validation, link preview on LINE and WhatsApp for Thai and Indonesian store pages
- [ ] Plurals tested with 0, 1, 2, 21 in English
- [ ] Screen reader reads Thai and Indonesian correctly because `lang` is set on each language switch
- [ ] Keyboard-only use of the language switcher on the storefront and editor

### 15.3 Things this spec does not decide

Step-by-step checkout flow screens: `flows.md` (later). Payment, plan and checkout rules: `editor-spec.md` section 17. Visual design of the language switcher and badges: see `ui-system.md` and `editor-spec.md`.
