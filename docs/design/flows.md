# Flows: information architecture and key user flows

Phase 2, step 2. Written 2026-12-19. Status: draft for Checkpoint 2.

This document shows where things live in the product and how an owner or buyer moves through each key task. Every flow lists the PRD acceptance criteria (AC) it covers, so each one can become a test in Phase 3.

**Inputs:** `docs/product/prd.md` (source of truth), `CLAUDE.md` (Decisions log), `docs/design/editor-spec.md` (sections 3, 10, 11, 17, 18), `docs/strategy/business-model.md` (sections 2, 3, 6), `docs/research/shipping.md` (section 7), `docs/design/localization.md` (section 8).

Where something is not specified anywhere, this document picks the simplest option and marks it **(proposal)**.

---

## Bottom line

1. **Two apps, one data set.** The owner app (dashboard and editor) and the buyer storefront share products, orders and customers. Every ordering mode creates a real order first.
2. **Onboarding ends in the editor, not in a form.** A few answers become a finished store in under 3 minutes. The owner can publish in under 15 minutes.
3. **Nothing reaches buyers until Publish,** except product data and store settings. There is no timed "Undo publish". The owner restores any version and publishes again.
4. **Money goes straight to the seller.** The QR is made through the seller's own gateway for one order and one amount. The order marks itself Paid. We never hold buyer money.
5. **Every fallback is honest.** Transfer says "Confirmed by the shop". COD is reconfirmed in LINE or WhatsApp before shipping.
6. **One status machine** drives the order list, the buyer status page and the checkout counter. Only some transitions count a checkout, and only some give a credit.
7. **The store never goes offline** because of usage or a late bill. A checkout is never blocked.

---

## 1. Information architecture

Two surfaces. The owner app has a left menu on a laptop and a bottom bar on a phone. The buyer storefront is the published store.

```mermaid
flowchart LR
  subgraph OWNER["Owner app"]
    SU["Sign-up"] --> ONB["Onboarding"]
    ONB --> DASH["Dashboard home"]
    DASH --> CHK["Setup checklist"]
    DASH --> USE["Usage bar"]
    DASH --> ED["Editor"]
    DASH --> PRO["Products"]
    DASH --> ORD["Orders"]
    DASH --> CUS["Customers"]
    DASH --> SET["Settings"]
    ED --> EP["Pages"]
    ED --> ES["Sections"]
    ED --> EY["Style"]
    ED --> EV["Version history"]
    ED --> EPUB["Preview and Publish"]
    PRO --> PIMP["Import CSV or Excel"]
    SET --> S1["Store"]
    SET --> S2["Ordering"]
    SET --> S3["Payments"]
    SET --> S4["Delivery"]
    SET --> S5["Domain"]
    SET --> S6["Staff"]
    SET --> S7["Billing and Plan"]
  end
  subgraph BUYER["Buyer storefront"]
    H["Home"] --> P["Product"]
    H --> C["Cart"]
    P --> C
    C --> K["Checkout"]
    P --> CH["Chat app hand-off: LINE or WhatsApp"]
    K --> OS["Order status"]
    CH --> OS
    OS --> CH
  end
  EPUB -. "publishes" .-> H
  K -. "creates order" .-> ORD
  CH -. "creates order" .-> ORD
```

Notes:
- **Settings** holds everything that is not design: Ordering mode, Payments, Delivery, Domain, Staff, Billing and Plan.
- **Products, prices, stock and store settings go live at once.** Design changes wait for Publish (`editor-spec.md` 10.5).
- Plan-locked items show a small plan tag and open a short comparison. No blocking screens (AC-PLAN-9).

---

## 2. Flow A. Sign-up and onboarding

**Goal:** a new owner signs in without a password and lands in the editor with a ready-made store.
**Covers:** AC-ACC-1…7, AC-ONB-1…7, AC-ED-4 (the chat section hidden until a contact is set).

### A1. Sign-up

```mermaid
flowchart TD
  A["Open sign-up"] --> B["Choose: phone or email"]
  B -->|Phone| C["Type phone number"]
  C --> D["Normalise to one number format"]
  D --> F["Send code by WhatsApp first"]
  F --> G{"Delivered in 30 s?"}
  G -->|No| H["Send by SMS, or owner taps Send by SMS"]
  G -->|Yes| I["Enter 6-digit code"]
  H --> I
  I --> J{"Code correct?"}
  J -->|"Yes"| K["Signed in for 30 days on this device"]
  J -->|"No, under 5 tries"| I
  J -->|"5 wrong tries"| L["Locked 15 minutes"]
  B -->|Email| M["Send magic link"]
  M --> N["Owner taps the link"]
  N --> K
  K --> O["Country pack set from phone code and browser language"]
  O --> P["Onboarding questions"]
```

**Key screen states and copy**
- Phone field accepts `08x…`, `+66…`, `66…` (TH) and `08…`, `+62…`, `62…` (ID). It never says "invalid format" for a leading 0.
- Code sent: "We sent a 6-digit code to WhatsApp. It works for 5 minutes."
- Slow delivery: "Didn't get it? Send by SMS."
- Wrong code: "That code isn't right. Try again." (after 5) "Too many tries. Please wait 15 minutes, or sign in with email."
- Too many sends (3 in 10 minutes): "You asked for a few codes already. Please wait a little, or use email."
- Country and language on the first screen: "Thailand · ไทย" with a "Change" link, never a long form.
- Magic link expired: "This link has expired. Send a new one."
- The PRD sends WhatsApp first in both countries. PRD open question 1 proposes SMS first in Thailand. If the founder agrees, only the first box changes.

### A2. Onboarding: answers → ready-made store

At most 6 questions. Every question except the store name has Skip.

```mermaid
flowchart TD
  S["Start"] --> Q1["1. Store name (required)"]
  Q1 --> Q2["2. What do you sell? (category)"]
  Q2 --> Q3["3. Where do you sell now?"]
  Q3 --> Q4["4. LINE ID or WhatsApp number"]
  Q4 --> Q5["5. Store language: main plus at most one extra"]
  Q5 --> Q6["6. Pick a style"]
  Q6 --> PR["Add first products: photo, name, price, up to 3"]
  PR --> GEN["Build store from answers"]
  GEN --> R["Template, palette, fonts, sample content, sections, free subdomain"]
  R --> LAND["Open editor with the store shown"]
  LAND --> T["3 first-visit tips on the canvas"]
  LAND --> CL["Setup checklist ticks itself"]
  PR -->|Skip| GEN
  Q4 -->|"Skipped"| NOC["Chat to order section stays hidden on the live site"]
  NOC --> GEN
```

What the generated store contains (AC-ONB-2): Header, Hero, Product grid, About, FAQ and Footer on Home; sample content for the category in the store language; sample products tagged "Sample" if the owner skipped products; a free subdomain reserved from the store name. The same answers always make the same store (AC-ONB-7).

**Key screen states and copy**
- Progress: "Question 2 of 6". Skip is a plain text link.
- Store name taken as subdomain: "`ploybeauty` is taken. Try `ploybeauty-shop`." (suggestions, never a dead end)
- Building: "We are making your store…" with a progress ring. Target under 3 minutes in total (AC-ONB-5).
- First tips: "Click anything to change it" · "Your changes save by themselves" · "Press Publish when you're ready". Each closes on click and never returns. A "?" button keeps them.
- Checklist: Add your logo · Change the hero photo · Add 3 products · Add your LINE / WhatsApp · Set up payment · Publish.
- Phone-first owners: onboarding works on a phone. The result opens in the phone editor (edit only).

**Open for the prototype test:** chat-style onboarding with three generated designs vs a template gallery (H10). Both end at the same "Build store" step, so the flow above works with either.

---

## 3. Flow B. The editor

**Goal:** the owner changes anything they see, and cannot break the design or lose work.
**Covers:** AC-ED-1…4, ED-AC-1…9 (`editor-spec.md` section 16), AC-STF-2.

```mermaid
flowchart TD
  OPEN["Open editor"] --> LOCK{"Someone else editing?"}
  LOCK -->|Yes| RO["Read-only banner: Take over"]
  LOCK -->|No| EDIT["Canvas, sections list, inspector"]
  RO -->|"Take over"| SAVEOTHER["Other session's draft is saved first"]
  SAVEOTHER --> EDIT
  EDIT --> SEL["Click to select"]
  SEL --> CH["Edit in place or in the inspector"]
  CH --> AUTO["Autosave to draft after about 1 s"]
  AUTO --> ST["Status: Saved - Draft"]
  EDIT --> DEV{"Which device?"}
  DEV -->|"Laptop"| ADD["Add section with the plus button"]
  DEV -->|"Phone"| NOADD["No add control: edit only"]
  EDIT --> UND["Undo or Redo"]
  EDIT --> VH["Version history"]
  VH --> VPREV["Preview an old version"]
  VPREV --> VREST["Restore: current draft saved first"]
  EDIT --> TPL["Style, Template, Try"]
  TPL --> TUSE["Use this template"]
  TUSE --> TRP["Restore point made, then applied as one undo step"]
```

**Add a section (laptop only)**

```mermaid
flowchart TD
  P["Click the plus between sections"] --> G["Section picker, grouped and with pictures"]
  G --> PICK["Pick a section"]
  PICK --> ADD["Section added with sample content in the store language"]
  ADD --> SEL["Section is selected, inspector opens"]
  SEL --> U["One undo step"]
```

**Autosave and offline**

```mermaid
stateDiagram-v2
  [*] --> Saved
  Saved --> Saving: owner changes something
  Saving --> Saved: saved to draft
  Saving --> Retrying: save fails
  Retrying --> Saved: retry works
  Retrying --> Banner: 30 s without success
  Banner --> Saved: connection back
  Saved --> Offline: connection lost
  Offline --> Saved: synced
```

**Key screen states and copy**
- Save status: "Saving…", "Saved · Draft", "Saved · Live", "Offline – changes kept on this device", "Couldn't save – retrying".
- Save failure after 30 s: "We can't save right now. Your changes are safe on this device. Don't close this tab."
- Delete a section or item: toast "Section deleted · Undo". No "Are you sure?" box. Deleting a page asks first.
- Second editor: "Ploy is editing on another device. View only · Take over".
- Empty page on a phone: "Add sections on a computer, or start from a ready-made page."
- Template switch result: "2 sections changed layout because the new template doesn't have 'Mosaic'. Undo".
- Version preview banner: "Viewing 12 Dec version · Restore this · Back to now".
- Undo history is kept 7 days on the same device. Older history is in Version history.
- Staff: the one-editor lock is the same for the owner and for staff (AC-STF-1, AC-STF-2).

---

## 4. Flow C. Add and edit products

**Goal:** the owner adds products, with options, by hand or from a spreadsheet.
**Covers:** AC-PRD-1…9, AC-ONB-3.

```mermaid
flowchart TD
  A["Products"] --> B{"Add how?"}
  B -->|"One product"| C["Name and price"]
  C --> D["Photos, description, stock, weight (all optional)"]
  D --> E{"Has options? size, colour"}
  E -->|Yes| F["Add up to 3 options"]
  F --> G["Variants made, up to 100"]
  G --> H["Each variant: price, stock, optional photo"]
  E -->|No| SAVE
  H --> SAVE["Save"]
  SAVE --> LIVE["Live at once, no Publish needed"]
  B -->|"Many products"| I["Import CSV or Excel"]
  I --> J["Download the template in the store language"]
  J --> K["Upload the file"]
  K --> L["Preview first rows"]
  L --> M{"Any row errors?"}
  M -->|Yes| N["Show per-row errors in plain words"]
  N --> O{"Owner choice"}
  O -->|"Fix the file and upload again"| K
  O -->|"Import only the good rows"| P["Confirm"]
  M -->|No| P
  P --> Q["Products created"]
  Q --> LIVE
```

**Key screen states and copy**
- Banner on the product screen: "Changes to products go live at once."
- Only name and price are required. Everything else says "Optional".
- Photo too big or wrong type: "This photo is too big (over 15 MB). Please choose a smaller one." / "We can't use this file type. Use JPG, PNG or WebP."
- No weight: the store default of 500 g is used. Hint: "No weight? We use 500 g for delivery."
- Stock at 0: card shows "Sold out" and cannot be added to a cart.
- Import preview: "We read 240 rows. 236 are ready. 4 need a fix." Nothing is saved until the owner taps **Import 236 products**. Up to 1,000 rows.
- Row error examples: "Row 12: price is empty." · "Row 31: weight must be a number, like 250." · "Row 40: more than 3 options."
- Extra language: name and description show a second field with "Translate for me" (`localization.md` 4).
- "Import only the good rows" is **(proposal)**; the PRD says only that nothing is saved before confirming.

---

## 5. Flow D. Preview on desktop and phone, and share preview

**Goal:** the owner sees the store as a buyer will, and shows it to someone else before it is live.
**Covers:** AC-PRV-1…4, AC-QR-8.

```mermaid
flowchart TD
  A["Tap Preview"] --> B["Editor chrome hidden, floating bar shown"]
  B --> C{"Device switch"}
  C -->|"Desktop 1440"| D["Show desktop"]
  C -->|"Phone 390"| E["Show phone"]
  B --> F["Share preview"]
  F --> G["Link made, valid 7 days"]
  G --> H["Copy link"]
  G --> I["Send to LINE (TH) or WhatsApp (ID)"]
  G --> J["QR code to open on own phone"]
  G --> K["Revoke link"]
  H --> V["Viewer opens link"]
  I --> V
  J --> V
  V --> W["Banner: Preview - not live yet, noindex"]
  W --> X["Cart, checkout and status pages use a sample cart"]
  X --> Y["Placeholder QR, order is a test order and is not counted"]
  B --> Z["Back to editing"]
```

**Key screen states and copy**
- Banner for viewers: "Preview – not live yet".
- Preview QR: grey placeholder with the text "Shoppers see a real QR here" (never scannable).
- Sample orders carry a "Sample order" tag and never count as a checkout (AC-PRV-4).
- Revoked or expired link: "This preview link has ended. Ask the shop for a new one."
- Share sheet on a phone: the same three options; "Send to LINE" opens LINE (TH), "Send to WhatsApp" opens WhatsApp (ID).

---

## 6. Flow E. Publish

**Goal:** the owner makes the design live, knowing what changes. Nothing is permanent: any version can be restored and published again.
**Covers:** AC-PUB-1…5, AC-DOM-1 (first-publish link), AC-ORD-3, AC-ED-4.

```mermaid
flowchart TD
  A["Tap Publish (5)"] --> B["Dialog: what changed, in plain words, by page"]
  B --> C["Phone preview of first changed page"]
  C --> D["Run checks"]
  D --> E{"Missing store contact and Chat to order section is on?"}
  E -->|Yes| BLOCK["Blocked: Add your LINE or WhatsApp to publish"]
  BLOCK --> FIX["Go to Settings, Store"]
  FIX --> A
  E -->|No| W{"Other warnings?"}
  W -->|Yes| WARN["Show warnings, owner can still publish"]
  W -->|No| F
  WARN --> F{"First publish?"}
  F -->|Yes| G["Confirm subdomain, link: Connect your own domain later"]
  F -->|No| H["Publish"]
  G --> H
  H --> I["Live site updated within 10 s"]
  I --> J["Success: live link, share by LINE, WhatsApp, copy, QR"]
  J --> K["Version saved: Published"]
```

**Change your mind after publishing**

```mermaid
flowchart TD
  A["Live site shows a change the owner dislikes"] --> B{"What does the owner do?"}
  B -->|"Keep editing"| C["Undo still works across the publish"]
  C --> D["Publish again"]
  B -->|"Go back to an old version"| E["Version history"]
  E --> F["Preview an earlier published version"]
  F --> G["Restore this version"]
  G --> H["Draft replaced, live site unchanged"]
  H --> D
  D --> I["Live site updated"]
```

**Key screen states and copy**
- Publish button: "Publish (5)". When nothing changed: disabled, tooltip "No changes to publish".
- Warnings (never block): sample content left, empty sections, broken links, missing translation, text too long on a 360px phone, missing photo description.
- The only block: "Your Chat to order section needs a LINE ID or WhatsApp number. Add it to publish."
- Before the first publish, shared links show a "Coming soon" page with the logo and a chat button, never an error.
- Success: "Your store is live. Share it with your customers."
- There is no "Undo publish" button and no time limit. The version history makes any earlier version one tap away.

---

## 7. Flow F. Connect a custom domain

**Goal:** the owner uses their own web address on Starter or above.
**Covers:** AC-DOM-1…5, AC-PLAN-9.

```mermaid
flowchart TD
  A["Settings, Domain"] --> B{"Plan"}
  B -->|Free| C["Short plan comparison, not a blocking screen"]
  C --> C2["Owner can upgrade or keep the free subdomain"]
  B -->|"Starter or above"| D["Enter the domain"]
  D --> E["Show exact DNS records: CNAME for www, A or ALIAS for root"]
  E --> F["Copy buttons and steps for common registrars in the country"]
  F --> G["We check DNS every few minutes for 72 hours"]
  G --> H{"State"}
  H -->|"DNS not set"| I["Waiting for your domain settings"]
  I --> G
  H -->|"DNS ok, certificate in progress"| J["Almost ready (securing your site)"]
  J --> G
  H -->|"All ok"| K["Connected"]
  K --> L["Subdomain redirects to the custom domain"]
  K --> M["Certificate renews by itself"]
  G -->|"72 hours and still wrong"| N["Show what is wrong, in plain words"]
  N --> O["Retry"]
  O --> G
```

**Key screen states and copy**
- Free: "Your own web address comes with Starter. Compare plans." The subdomain keeps working.
- Waiting: "Waiting for your domain settings. This can take from a few minutes to a day."
- Almost ready: "Almost ready (securing your site)."
- Connected: "Connected. Your store is at www.ploybeauty.com."
- After 72 hours: "Your domain points to another website. Change these records, then tap Try again." (other plain messages: "We can't find your domain settings yet.")
- Late payment: the custom domain keeps working until day 31, then pauses. Paying restores it with no new DNS work (AC-LATE-4). See Flow M.

---

## 8. Flow G. Connect a payment account

**Goal:** the owner connects their own gateway so QR orders confirm by themselves, or sets up transfer and COD with no gateway.
**Covers:** AC-PAY-1…8, AC-ORD-1…3, AC-PLAN-6.

### G1. Gateway list and connection

```mermaid
flowchart TD
  A["Settings, Payments"] --> B{"Country pack"}
  B -->|Thailand| TH["Omise, Stripe TH, Pay Solutions"]
  B -->|Indonesia| ID["Midtrans, DOKU"]
  TH --> C{"Has a gateway account?"}
  ID --> C
  C -->|No| D["Short guide: documents needed, how long it takes"]
  D --> NG["No-gateway path: switch on bank transfer and COD"]
  C -->|Yes| E{"Gateway offers OAuth?"}
  E -->|Yes| F["Connect with OAuth"]
  E -->|No| G["Paste API keys"]
  G --> H["Test connection"]
  H -->|Fails| I["Plain error, try again"]
  I --> G
  H -->|Passes| J["Keys stored encrypted, never shown in full again"]
  F --> J
  J --> K["Register webhook, or show what to paste"]
  K --> L["Send a test event"]
  L -->|Fails| M["Show webhook help"]
  M --> K
  L -->|Passes| N["QR switched on"]
  N --> O["Card or virtual account shown if the gateway offers it"]
```

### G2. The ordering mode switches itself, once

```mermaid
flowchart TD
  A["New store: Chat only"] --> B{"First payment method switched on?"}
  B -->|No| A
  B -->|Yes| C{"Did the owner choose a mode by hand?"}
  C -->|Yes| D["Keep the owner's choice"]
  C -->|No| E["Switch to Checkout + chat"]
  E --> F["Tell the owner: Buyers can now check out. Change this in Ordering"]
  G["Owner opens Ordering settings"] --> H{"Payment method on?"}
  H -->|No| I["Checkout options show: Set up payments first"]
  H -->|Yes| J["All modes can be chosen"]
  G --> K{"LINE or WhatsApp set?"}
  K -->|No| L["Chat options cannot be chosen"]
```

Delivery rates must also be set before checkout can be on (AC-DLV-7). See Flow N.

### G3. Gateway disconnection

```mermaid
flowchart TD
  A["Keys revoked, or webhook failing for 1 hour"] --> B["Hide QR, card and VA from checkout"]
  B --> C["Tell owner by LINE or WhatsApp and email"]
  C --> D["Transfer and COD keep working"]
  D --> E["Owner reconnects in Settings, Payments"]
  E --> F["Test connection and test event"]
  F --> G["QR shown again"]
```

**Key screen states and copy**
- Gateway card: "Omise · Not connected" / "Connected · QR is on".
- Test connection: "Testing… Connected." / "We couldn't connect. Check the key and try again."
- Webhook step: "Last step: we are checking that your gateway can tell us when someone pays."
- No gateway: "No payment account yet? Buyers can still pay by bank transfer or cash on delivery." with "How to open an Omise account" style guides.
- Bank transfer form: bank name, account name, account number (or PromptPay ID in TH). Buyers always see "Confirmed by the shop".
- COD: on/off, optional COD fee (off by default), optional maximum order value.
- Auto-switch notice: "Payments are on. Your store now takes orders by checkout and chat."
- Disconnected alert: "Your payment account stopped working. QR payments are paused. Bank transfer and COD still work. Fix it →".
- Keys and webhook secrets never appear in logs, client code or exports (AC-PAY-8).

---

## 9. Flow H. Buyer checkout, by ordering mode

**Goal:** whatever mode the store uses, the buyer ends with a real order in the owner's list.
**Covers:** AC-ORD-1…4, AC-CHK-1…8, AC-CHAT-1, AC-DLV-6, AC-OSP-1.

```mermaid
flowchart TD
  A["Buyer opens a product"] --> M{"Store ordering mode"}
  M -->|"Checkout + chat"| B1["Add to cart, Buy now, and Order via LINE or WhatsApp"]
  M -->|"Checkout only"| B2["Add to cart, Buy now"]
  M -->|"Chat only"| B3["Order via LINE or WhatsApp"]
  B1 --> C{"Buyer picks"}
  C -->|"Cart or Buy now"| CHK
  C -->|"Chat"| CHAT
  B2 --> CHK["One-page checkout"]
  B3 --> CHAT["Create order: Waiting for the shop"]
  CHK --> D["Contact, delivery, delivery option, payment, summary"]
  D --> E["Re-check price and stock"]
  E -->|"Changed"| F["Show message and new total"]
  F --> D
  E -->|"Same"| G["Place order or Pay"]
  G --> H["Order created"]
  H --> I["Order status page"]
  CHAT --> J["Open LINE or WhatsApp with prefilled message"]
  J --> I2["Owner confirms in order list, see Flow J"]
```

**The checkout page (one page, top to bottom)**

```mermaid
flowchart TD
  A["1. Contact: name, phone, email optional"] --> B["2. Delivery: postcode first, or Pick up at the shop"]
  B --> C{"Postcode matches a delivery zone?"}
  C -->|No| X["The shop doesn't deliver here yet - chat with the shop"]
  C -->|Yes| D["3. Delivery option and price"]
  D --> E["4. Payment method: only those switched on"]
  E --> F["5. Discount code: Pro stores that have codes"]
  F --> G["6. Summary: items + delivery + COD fee - discount, no tax"]
  G --> H{"Method"}
  H -->|"QR, card, VA"| I["Button: Pay ฿880 or Bayar Rp88.000"]
  H -->|"Transfer, COD"| J["Button: Place order"]
```

**Key screen states and copy**
- Totals: items + delivery + COD fee (if on) − discount. There is no tax line.
- Price or stock changed: "The price of Rose cream changed to ฿290. Your new total is ฿920. Continue?" / "Only 1 left of Rose cream. We updated your cart."
- Stock 0: "Sold out" and the cart button is off.
- Free delivery: "Add ฿120 more for free delivery" before the threshold, then "Free delivery".
- Required: name, phone, address (or pick-up). Phone errors never mention the leading 0.
- Address form: postcode first (5 digits, numeric keyboard); a manual fallback is always there ("Can't find your area? Type it in").
- Payment list order: TH = PromptPay QR, Card (if offered), Bank transfer, COD. ID = QRIS, Virtual account, Bank transfer, COD.
- Chat only mode: no cart and no checkout page. The buyer sees "Order via LINE" (TH) or "Pesan via WhatsApp" (ID).
- No payment on and delivery not set: the store runs in Chat only (AC-DLV-7).
- Chat-only buyers do not need delivery rates, so the owner's delivery price is typed in the chat as today. **(proposal)** The prefilled message says "Delivery: to be confirmed" in Chat only mode.

---

## 10. Flow I. Buyer payment, by method

**Goal:** each payment method is clear to the buyer and ends in a status the owner can trust.
**Covers:** AC-QR-1…9, AC-TRF-1…3, AC-COD-1, AC-CHK-4, AC-CHK-7, AC-OSP-2, AC-PLAN-6.

### I1. Order-linked QR with automatic confirmation

```mermaid
sequenceDiagram
  actor B as Buyer
  participant S as Store
  participant W as Our server
  participant G as Seller's gateway
  B->>S: Place order, choose PromptPay or QRIS
  S->>W: Create order and ask for a QR
  W->>G: Create QR for this order and exact amount
  G-->>W: QR image and gateway reference
  W-->>B: Status page with QR and 15-minute timer
  B->>B: Save QR, open own bank or wallet app
  B->>G: Pay in the bank or wallet app
  G->>W: Webhook: payment done
  W->>G: Verify event (signature or fetch-back)
  W->>W: Match by gateway reference, mark Paid (once)
  W-->>B: Status page updates to Paid without reload
  W-->>S: Owner gets LINE or WhatsApp and email notice
```

**Webhook missing, expiry, and late payment**

```mermaid
flowchart TD
  A["QR shown, order Waiting for payment"] --> B{"Webhook arrives?"}
  B -->|Yes| C["Verify and match by gateway reference"]
  C --> PAID["Paid within 5 s, counted as a checkout"]
  B -->|No| D["Poll gateway: every minute for 30 min, then every 10 min"]
  D -->|"Gateway says paid"| C
  D -->|"15 min pass, not paid"| E["QR expired, never shown again"]
  E --> F{"Buyer action"}
  F -->|"Get a new QR"| G["New QR, same order"]
  G --> A
  F -->|"Leaves"| H["Order expires, not counted"]
  H --> I{"Payment arrives later?"}
  I -->|Yes| J["Flag: Paid after cancel - check and refund"]
  I -->|No| K["Stays expired"]
```

### I2. Card or virtual account through the gateway

```mermaid
sequenceDiagram
  actor B as Buyer
  participant S as Store
  participant W as Our server
  participant G as Seller's gateway
  B->>S: Choose card or virtual account, tap Pay
  S->>W: Create order
  W->>G: Create payment, ask for hosted page or VA number
  G-->>W: Redirect link or VA number
  W-->>B: Redirect to the gateway page, or show VA number and bank
  B->>G: Enter card on gateway page, or transfer to the VA
  G->>W: Webhook: payment done
  W->>W: Verify, mark Paid, count the checkout
  G-->>B: Redirect back to the order status page
  W-->>B: Status shows Paid
```

We never see or store card data. If the buyer closes the gateway page, the status page shows "Waiting for payment" with a "Pay again" button.

### I3. Bank transfer with slip

```mermaid
flowchart TD
  A["Buyer picks Bank transfer, Place order"] --> B["Status page: account details with copy buttons, exact amount"]
  B --> C["Buyer pays in bank app"]
  C --> D["Upload slip photo"]
  D --> E["Status: Slip received - the shop will check it"]
  E --> F["Owner sees slip next to the order"]
  F --> G{"Owner decides"}
  G -->|"Mark as paid"| H["Paid, counted as a checkout now"]
  G -->|"Not received"| I["Waiting for payment, buyer asked to check"]
  B --> J{"No slip after 24 h?"}
  J -->|Yes| K["Waiting for payment, reminder to the owner"]
```

### I4. Cash on delivery (COD)

```mermaid
flowchart TD
  A["Buyer picks COD, Place order"] --> B["Status: To confirm"]
  B --> C["Buyer sees: The shop will confirm your order on LINE or WhatsApp"]
  C --> D["Owner reconfirms in chat, see Flow K"]
```

**Key screen states and copy**
- QR page: "Scan with your banking app" and "Pay ฿880 within 14:32". **Save QR** is the main button on a phone (a buyer cannot scan their own screen), with "Pay with another app".
- Expired: "This QR has expired. Get a new QR."
- Paid: "Paid. The shop has your order."
- Transfer label on the checkout: "Bank transfer · Confirmed by the shop".
- Slip: "Slip received. The shop will check it."
- Free plan over 15 checkouts: QR is replaced by transfer + slip, labelled for the buyer ("Pay by bank transfer. The shop will confirm"). The owner sees "Upgrade to keep payment matching". Orders are never blocked (AC-PLAN-6).
- Editor preview shows a grey placeholder QR only (AC-QR-8).
- **Thailand:** PromptPay QR, card, transfer + slip, COD. **Indonesia:** QRIS, virtual account (bank list from the gateway), transfer + slip, COD.

---

## 11. Flow J. Chat order

**Goal:** a buyer who prefers to talk sends a complete order in one tap, and the owner turns it into a paid or confirmed order.
**Covers:** AC-CHAT-1…6, AC-ORD-4, AC-CNT-4, AC-CNT-7.

```mermaid
sequenceDiagram
  actor B as Buyer
  participant S as Store
  participant W as Our server
  participant C as LINE or WhatsApp
  actor O as Owner
  B->>S: Tap Order via LINE (TH) or Pesan via WhatsApp (ID)
  S->>W: Create order: Waiting for the shop
  W-->>S: Order number and order link
  S->>C: Open chat with prefilled message
  Note over B,C: Items, quantities, total, order number, order link
  B->>C: Send the message
  C-->>O: Owner reads the order
  W-->>O: Owner gets a new-order notice
  O->>W: Open the order list, tap Confirm
  O->>W: Choose how the buyer pays: QR link, transfer, or COD
  W-->>O: Order link with the right payment step, ready to share
  O->>C: Paste the link in the chat
  C-->>B: Buyer opens the order link
  B->>W: Pay (see Flow I) or wait for COD reconfirmation (Flow K)
```

**Owner choices on Confirm**

```mermaid
flowchart TD
  A["Order: Waiting for the shop"] --> B["Owner taps Confirm"]
  B --> C{"How will the buyer pay?"}
  C -->|"QR link"| D["Status: Waiting for payment, buyer gets QR link"]
  C -->|"Bank transfer"| E["Status: Waiting for payment, buyer gets account details"]
  C -->|"COD"| F["Status: To confirm, owner reconfirms in chat"]
  D --> G["Paid, counted"]
  E --> H["Owner marks paid, counted"]
  F --> I["Buyer confirmed, counted"]
  A --> N["Owner taps Cancel"]
  N --> X["Cancelled, never counted"]
```

**Record-only manual order:** the owner can type an order from a chat into the list. It is a "Free record" and never counts. If the owner sends our payment QR or link for it, the order becomes a normal order and counts when paid.

**Key screen states and copy**
- Prefilled message (editable template, fixed placeholders): "Hi! I'd like to order: 2 × Rose cream 50 ml (฿780). Total ฿880 incl. delivery. Order #1042: <order link>".
- WhatsApp link: `wa.me/<number without +>?text=…`. LINE link opens the shop's LINE account. Thai and Indonesian text is URL-encoded.
- Chat button not set: the Chat to order section is hidden on the live site and the Publish check blocks (AC-ED-4, AC-PUB-2).
- Buyer status page: "Waiting for the shop" with a chat button.
- Owner list row: source "Chat", status chip, **Confirm** button within 2 taps.

---

## 12. Flow K. COD reconfirmation over LINE or WhatsApp

**Goal:** the owner confirms every COD order in chat before shipping, so fake orders cost less.
**Covers:** AC-COD-1…6, AC-CNT-3, AC-CNT-5, AC-CNT-6, AC-CNT-7.

```mermaid
flowchart TD
  A["COD order placed: To confirm"] --> B["Owner sees it in Needs action"]
  B --> C["Owner taps Reconfirm on LINE (TH) or WhatsApp (ID)"]
  C --> D["Chat opens with order summary, total, confirm link"]
  D --> E{"What happens?"}
  E -->|"Buyer taps the confirm link"| F["Confirmed, counted as a checkout"]
  E -->|"Buyer replies in chat"| G["Owner taps Buyer confirmed"]
  G --> F
  E -->|"No reply"| H["Reminder to owner at 24 h"]
  H --> I["Owner taps Buyer didn't reply"]
  I --> J["Cancelled, not counted"]
  E -->|"Owner thinks it is fake"| K["Owner taps Fake order"]
  K --> L["Cancelled, number flagged for this store"]
  F --> M["Owner taps Shipped"]
  M --> N{"After delivery"}
  N -->|"Delivered"| O["Done"]
  N -->|"Refused or returned"| P["Owner taps Returned"]
  P --> Q["Credit back, capped at 20% of the month's COD checkouts"]
```

```mermaid
sequenceDiagram
  actor B as Buyer
  participant W as Our server
  actor O as Owner
  participant C as LINE or WhatsApp
  B->>W: Place COD order
  W-->>B: Status: To confirm
  W-->>O: New COD order notice
  O->>C: Tap Reconfirm, open chat with prefilled message
  C-->>B: Message with summary, total and confirm link
  B->>W: Tap the confirm link, one tap, no login
  W->>W: Status: Confirmed, count a checkout
  W-->>O: Notice: Buyer confirmed
  W-->>B: Status page: Confirmed
```

**Key screen states and copy**
- Buyer after ordering: "The shop will confirm your order on LINE." (ID: "...on WhatsApp.")
- Prefilled reconfirmation (store language): "Hi Nok, please confirm your COD order #1042: 2 items, total ฿880 payable on delivery. Tap to confirm: <link>".
- Confirm page for the buyer: "Thank you. Your order is confirmed." No login.
- Owner buttons on a To confirm order: **Reconfirm on LINE / WhatsApp**, **Buyer confirmed**, **Buyer didn't reply**, **Fake order**.
- At MVP WhatsApp messages are sent by the owner from their own app (click-to-chat). No WhatsApp Business API is needed.
- The credit on **Returned** is applied in the month of the return, capped at 20% of that month's COD checkouts (AC-CNT-6, AC-CNT-9).
- Fake-order flag: a small warning on later orders from the same phone number in this store ("This number was marked fake before").

---

## 13. Flow L. Order management

**Goal:** one list of every order, each with a clear next step. One state machine decides what the buyer sees and what counts.
**Covers:** AC-OM-1…8, AC-OSP-1…3, AC-CNT-1…10, AC-PRD-7, AC-CHAT-6.

### L1. Order status machine

```mermaid
stateDiagram-v2
  direction LR
  [*] --> WaitingShop: chat order
  [*] --> WaitingPay: checkout with QR, VA, card or transfer
  [*] --> ToConfirm: checkout with COD
  WaitingShop --> WaitingPay: owner Confirm: QR link or transfer
  WaitingShop --> ToConfirm: owner Confirm: COD
  WaitingShop --> Cancelled: owner cancels
  WaitingPay --> SlipReceived: buyer uploads slip
  SlipReceived --> Paid: owner Mark as paid
  SlipReceived --> WaitingPay: owner Not received
  WaitingPay --> Paid: gateway confirms - COUNTS
  WaitingPay --> Expired: not paid in time - not counted
  WaitingPay --> Cancelled: owner or buyer cancels
  Expired --> Paid: late payment, flagged Paid after cancel
  ToConfirm --> Confirmed: buyer link or Buyer confirmed - COUNTS
  ToConfirm --> Cancelled: Didn't reply or Fake order - not counted
  Paid --> Shipped: owner Shipped
  Confirmed --> Shipped: owner Shipped
  Paid --> Cancelled: cancel - credit if within 7 days
  Confirmed --> Cancelled: cancel - credit if within 7 days
  Shipped --> Done: owner Done
  Shipped --> Returned: COD refused or returned - credit, capped 20 percent
  Done --> [*]
  Returned --> [*]
  Cancelled --> [*]
```

Notes on the diagram: "Paid" after a transfer is the owner's mark, and it counts at that moment. "Done" and "Returned" are owner statuses. The buyer sees the eight words from AC-OSP-2: Waiting for the shop, Waiting for payment, Paid, Slip received, To confirm, Confirmed, Shipped, Cancelled. "Done" shows to the buyer as "Shipped", and "Expired" as "Cancelled" **(proposal)**.

### L2. What counts and what credits

| Transition | Counted | Credit | Rule |
|---|---|---|---|
| Waiting for payment → Paid (QR, VA, card) | Yes, now | – | AC-CNT-1 |
| Slip received → Paid (owner marks) | Yes, now | – | AC-CNT-2, AC-TRF-3 |
| To confirm → Confirmed (COD) | Yes, now | – | AC-CNT-3 (not on delivery) |
| Chat order → paid or confirmed through our link | Yes, now | – | AC-CNT-4 |
| Paid or Confirmed → Cancelled within 7 days | – | Yes, minus 1 | AC-CNT-5 |
| Shipped → Returned (COD) | – | Yes, minus 1, capped at 20% of the month's COD checkouts | AC-CNT-6 |
| Expired, abandoned cart, sample order from preview, manual record-only order | Never | – | AC-CNT-7 |
| Refund after payment | Stays counted | – | AC-CNT-8 |
| Credit in a later month | – | Reduces that later month | AC-CNT-9 |

An order counts at most once. The order list shows "Counted" or "Free record" on every row (AC-CNT-10).

Stock drops when an order is confirmed and rises when it is cancelled (AC-PRD-7).

### L3. The owner's order list

```mermaid
flowchart TD
  A["Orders"] --> B["Filters: Needs action, Paid, Shipped, Done, Cancelled"]
  B --> C["Order row: source, payment method, status, zone and delivery price, buyer chat button, Counted or Free record"]
  C --> D{"Action offered by status"}
  D -->|"Waiting for the shop"| E["Confirm: pick QR link, transfer or COD"]
  D -->|"Slip received"| F["Mark as paid, or Not received"]
  D -->|"To confirm"| G["Reconfirm on LINE or WhatsApp"]
  D -->|"Paid or Confirmed"| H["Shipped: optional tracking number and courier name as text"]
  D -->|"Shipped"| I["Done, or Returned for COD"]
  D -->|"Any open order"| J["Cancelled with a reason"]
  A --> K["Add a manual order: record only"]
  A --> L["Export to CSV"]
```

**Key screen states and copy**
- Every action the owner needs most (Confirm, Mark as paid, Reconfirm, Shipped) is reachable in at most 2 taps from the list on a 390px phone (AC-OM-7).
- New-order notice by LINE (TH) or WhatsApp (ID) and email: "New order #1042 · ฿880 · PromptPay · Paid". Each channel can be turned off (AC-OM-4).
- Paid-after-cancel flag: "Paid after cancel – check and refund". We do not refund for the owner. The owner refunds in their own gateway or bank app.
- Cancel dialog: "Why are you cancelling?" with short choices and "Other". The reason is kept on the order.
- Every order links to a customer. The same phone number in the same store is the same customer (AC-OM-5).
- Empty list: "No orders yet. Share your store link to get the first one." with a Share button.

---

## 14. Flow M. Plan usage, upgrade, billing and late payment

**Goal:** the owner always knows how many checkouts they used and what the bill will be. A late bill never hurts their sales.
**Covers:** AC-PLAN-1…9, AC-BILL-1…5, AC-LATE-1…5, AC-STF-1.

### M1. Usage and notices

```mermaid
flowchart TD
  A["Checkout counted"] --> B["Dashboard usage bar: 112 of 150 this month, reset date, bill so far"]
  B --> C{"Used vs plan limit"}
  C -->|"Under 80%"| D["No message"]
  C -->|"80%"| E["LINE or WhatsApp message and a dismissible editor top-bar notice"]
  C -->|"100%"| F["Same message: extra ones cost ฿3, never more than the next plan"]
  F --> G["Checkouts keep working: never blocked"]
  G --> H["Bill = plan + extra x ฿3 (or Rp1,000), capped at next plan price"]
  H --> I{"Over the limit 2 months in a row?"}
  I -->|Yes| J["One-tap suggestion: Switch to the next plan"]
  J --> K{"Owner taps?"}
  K -->|Yes| UP["Upgrade, see M2"]
  K -->|No| L["Nothing changes, never auto-upgrade"]
  I -->|No| M["Keep going"]
```

**Free plan over 15 checkouts**

```mermaid
flowchart TD
  A["Free store, 15 checkouts used"] --> B["Store stays online and takes orders"]
  B --> C["Checkout 16 and later: no automatic payment matching"]
  C --> D["QR falls back to transfer + slip, labelled for the buyer"]
  C --> E["Owner sees: Upgrade to keep payment matching"]
  E --> F["Upgrade, see M2"]
  A --> G["Next month: counter resets, matching is back"]
```

### M2. Upgrade and downgrade

```mermaid
flowchart TD
  A["Settings, Billing and Plan"] --> B["Compare plans"]
  B --> C{"Owner picks"}
  C -->|"Higher plan"| D["Show what changes and the pro-rated charge for the rest of the month"]
  D --> E["Offer annual prepay: pay 10 months, get 12"]
  E --> F["Pay: TH PromptPay or card, ID QRIS or auto-debit"]
  F --> G["Upgrade applies at once"]
  C -->|"Lower plan"| H["Show which features change, for example custom domain, staff, discount codes"]
  H --> I["Confirm"]
  I --> J["Downgrade applies on the next billing date"]
```

Plan-locked features show a small tag ("Starter") and open this comparison. No pop-ups, no countdowns, no blocking screens (AC-PLAN-9).

### M3. Collecting our fee

**Thailand**

```mermaid
sequenceDiagram
  actor O as Owner
  participant W as Our server
  participant L as LINE
  participant P as PromptPay
  W->>L: Billing date: invoice with one-tap pay page
  L-->>O: Message: Your plan is due, ฿390
  O->>W: Open pay page, see PromptPay QR
  O->>P: Pay in bank app
  P->>W: Payment confirmed
  W-->>O: Receipt by LINE and email
  Note over O,W: Option: card auto-pay (Stripe Billing or Omise) in Billing settings
```

**Indonesia**

```mermaid
flowchart TD
  A["Billing date"] --> B{"Xendit Recurring set up?"}
  B -->|Yes| C["Auto-charge: card, e-wallet or direct debit"]
  C -->|"Charged"| R["Receipt by WhatsApp and email"]
  C -->|"Failed"| Q
  B -->|No| Q["QRIS invoice by WhatsApp and email"]
  Q --> P["Owner pays by QRIS"]
  P --> R
  Q -->|"Not paid"| LATE["Late payment, see M4"]
```

Our billing account is separate from every seller payment account. Plan fees never mix with buyer money (AC-BILL-4). Every invoice shows plan, overage, credits and total (AC-BILL-5), and a monthly statement lists each counted checkout and each credit (AC-PLAN-7).

### M4. Late payment: the store never goes offline

```mermaid
flowchart TD
  D0["Day 0: invoice by LINE or WhatsApp and email"] --> D1["Days 1 to 14: store normal, editor normal, calm banner"]
  D1 --> R3["Reminders on day 3 and day 7"]
  D1 --> D15["Days 15 to 30: store online and takes orders"]
  D15 --> RO["Editor read-only: view, preview, share. No edit or publish. Orders and products still work. Paid features pause"]
  RO --> D31["Day 31: store moves to Free plan limits"]
  D31 --> FREE["Badge back, custom domain paused, 15 checkouts with matching. Editor works again under Free"]
  FREE --> D90["Day 90: data kept"]
  D90 --> KEEP["Paying restores everything"]
  D1 -->|"Owner pays"| OK["Back to normal at once"]
  RO -->|"Owner pays"| OK2["Editor unlocked within 1 minute"]
  FREE -->|"Owner pays"| OK3["Previous plan restored, domain reconnects with no new DNS work"]
```

| Days after due date | Live store | Editor and dashboard | Message |
|---|---|---|---|
| 0 | Normal | Normal | Invoice |
| 1–14 | Normal | Banner: "Your plan payment is due. Pay with PromptPay →" (ID: "QRIS →") | Day 3 and 7 |
| 15–30 | Online, takes orders | Read-only editor, banner with a pay button | Day 15 |
| 31+ | Free limits | Editor works under Free | Day 31 |
| 90 | Same | Data kept | – |

**Key screen states and copy**
- Usage bar: "112 of 150 checkouts this month · Resets 1 Jan · Bill so far ฿390".
- 80% notice: "You've used 120 of 150 checkouts this month. Extra ones cost ฿3 each, never more than ฿890."
- 2-month suggestion: "You went over your plan two months in a row. Pro would cost less. Switch to Pro?" with **Switch** and **Not now**.
- Read-only editor banner: "Your plan payment is late, so the editor is view only. Your store is still online and taking orders. Pay now →".
- Day 31 notice: "Your store is now on the Free plan limits. Pay to get your plan back."
- No message is sent outside 08:00–20:00 store time (AC-LATE-5). Dates use the store's time zone.
- During every late state the live store loads and checkout works (AC-LATE-3).
- During days 15 to 30 the custom domain keeps working (the PRD's reading of an open point). It pauses on day 31.

---

## 15. Flow N. Delivery rates setup

**Goal:** the owner sets delivery prices once, and checkout shows the right price to each buyer.
**Covers:** AC-DLV-1…7, AC-CHK-3, AC-CHK-5, AC-PRD-5.

### N1. Owner set-up

```mermaid
flowchart TD
  A["Settings, Delivery"] --> B["Where do you ship from? Shop city"]
  B --> C{"Country pack"}
  C -->|Thailand| TH["Zones: A Bangkok and vicinity ฿40, B Rest of Thailand ฿60, C Islands and remote optional"]
  C -->|Indonesia| ID["Zones: A Same city Rp10.000, B Same island Rp15.000, C Other islands Rp30.000, D Remote optional"]
  TH --> E["Edit each zone"]
  ID --> E
  E --> F["First-kg price, optional price per extra kg, delivery estimate text"]
  F --> G["Options: Free delivery above amount (off), Pick up at the shop, COD fee (off)"]
  G --> H["Save"]
  H --> I["Checkout can now be switched on"]
```

In Indonesia the shop city decides zone A (same city) and zone B (same island). "Other islands" means every island except the seller's own (`shipping.md` section 7).

### N2. How checkout picks the zone and price

```mermaid
flowchart TD
  A["Buyer enters address"] --> B{"Country"}
  B -->|Thailand| C["Match postcode and province to a zone"]
  B -->|Indonesia| D["Match city and province to a zone"]
  C --> E{"Zone found and active?"}
  D --> E
  E -->|No| X["The shop doesn't deliver here yet - chat with the shop, with the chat button"]
  E -->|Yes| F["Total weight = sum of product weights or store default 500 g"]
  F --> G["Price = first-kg price + extra kg (rounded up) x extra-kg price"]
  G --> H{"Free delivery above amount is on and reached?"}
  H -->|Yes| FREE["Free delivery"]
  H -->|No| I{"Free delivery is on?"}
  I -->|Yes| J["Add ฿120 more for free delivery"]
  I -->|No| K["Show price"]
  J --> K
  FREE --> L["Add COD fee if COD and fee on"]
  K --> L
```

**Key screen states and copy**
- Intro: "Set your delivery prices once. Change them any time. These are your own prices, not courier rates."
- Zone card: "Zone A · Bangkok and vicinity · ฿40 for the first kg · ฿10 each extra kg · Estimate: 1–2 days". The estimate is shown as text, not a promise.
- Suggested prices are only starting points: "We suggest ฿40. Check your courier's price and change it."
- Free delivery: "Free delivery above ฿1,000" (suggested, off by default).
- Pick-up: address and a note, for example "Open 10:00–18:00".
- COD fee: off by default.
- Unmatched address at checkout: "The shop doesn't deliver here yet. Chat with the shop." (AC-DLV-6)
- Store with no delivery set: checkout cannot be turned on. Chat only still works (AC-DLV-7). Ordering settings shows "Set up delivery first" with a link.
- A Thai province list for zone C and an Indonesian list for zone D are picked by the owner with a search box and tick marks. **(proposal)**

---

## 16. Open questions for the prototype test

From the PRD and the editor spec, to test with real owners before the Phase 3 build.

1. **H10. Onboarding style.** Chat-style questions with three generated designs, or a template gallery. Measure time to a store the owner likes, and the share who finish.
2. **H11. Phone owners.** What share of owners edit mostly on a phone? If high, bring "add a section on a phone" forward.
3. **H6. Colour words.** Which word do owners understand for "Colours 1–4"?
4. **Sign-up channel.** Does a Thai owner get and trust a WhatsApp code, or is SMS better first? (PRD open question 1.)
5. **"Save QR" step.** Do buyers on a phone find Save QR, open the bank app and pay? Count steps and drop-off.
6. **Free plan over 15.** Do owners and buyers understand "payment matching paused, pay by transfer"? (PRD risk R6.)
7. **COD reconfirmation.** Will owners tap Reconfirm for every COD order, and do buyers tap the link? Test the message wording in Thai and Bahasa.
8. **Delivery defaults.** Are the suggested zones and prices close to what owners really charge? (PRD risk R12.)
9. **Time to first publish.** Is under 15 minutes real, with an empty product list?
10. **Import errors.** Can an owner fix row errors from the message alone?

## 17. Things unclear in the PRD (for the author)

- **Sign-up channel in Thailand.** PRD 6.1 says WhatsApp first for everyone; open question 1 proposes SMS first in Thailand. Flow A follows the PRD.
- **Order expiry time.** AC-QR-2 sets the QR to 15 minutes, but no rule says when an unpaid order becomes Expired or Cancelled. Flow I and the state machine only say "not paid in time". **(proposal)** Expire an unpaid QR, VA or card order 24 hours after it is made, and a transfer order with no slip after 72 hours.
- **Statuses the buyer sees.** AC-OSP-2 lists eight. The owner list also has Done, Returned and Expired. Mapping proposed in L1.
- **Where the COD confirm link lands.** AC-COD-3 says the buyer confirms by a link with no login. The link is a one-use token, and it should stop working once the order is cancelled. Not stated in the PRD.
- **"Waiting for payment" after "Not received" on a transfer.** The PRD does not say how many times the owner can do this. Left open.
- **Billing page in a late state.** The PRD says paying unlocks the editor within 1 minute (AC-LATE-2) but not how a PromptPay or QRIS payment is matched to the invoice. Assumed: the invoice has its own QR, so matching is automatic.
- **Chat only and delivery.** AC-DLV-7 lets Chat only run with no delivery rates. The prefilled message then has no delivery line. Proposed wording in Flow H.
- **Refunds.** The PRD flags "Paid after cancel" but never says how the owner refunds. Flows tell the owner to refund in their own gateway or bank app.
- **Discount code field.** AC-CHK-1 shows it for Pro stores that have codes. How an owner creates codes is not specified in this MVP.
