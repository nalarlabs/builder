# Synthetic study: interview guide

**Date:** 2026-12-21. **Status:** Draft — for a synthetic (AI-persona) usability study of the clickable prototype. Not a replacement for the real seller interviews in `docs/research/interview-kit.md`.
**Based on:** `docs/research/interview-prototype-guide.md` (session table, H1–H12), `docs/research/interview-kit.md` (past-behaviour questions, neutral wording), `docs/product/prd.md`, `docs/design/flows.md` section 16 (open questions), `prototype/README.md` (routes), and the Decisions log in `CLAUDE.md`.
**Prototype:** http://localhost:4173/ (local build of `prototype/`). All data is fake: no real payments, messages or sign-in.

---

## How sessions run

- **Two agents per session.** A **persona agent** plays one seller. It sees only its persona card and what is on the screen (page text, buttons, screenshots). It never sees our docs, plans or this guide. An **interviewer agent** runs the guide, drives the setup steps, and asks the questions.
- **Think aloud.** The persona does each task in its own words and says what it taps, what it expects, where it gets stuck and what confuses it.
- **Tasks, not instructions.** The interviewer gives the task wording below ("Change the text on the big button"), never click paths. If the persona is stuck, wait one turn, then ask "What are you looking for?" before giving any hint. Note every hint.
- **Follow-ups.** When an answer is vague, generic ("people would like it") or surprising, the interviewer follows up **up to 3 times** with the prompts listed per area. Then move on.
- **Neutral.** Never defend or sell the design. Ask about the persona's past behaviour ("the last time you…") before opinions. Hypothetical answers ("would you…") are noted as such.
- **Language and device.** The screen language follows the persona's country (Thai or Indonesian). Viewport: 390×844 for phone-first personas, 1440×900 for laptop personas.
- **Fake data only.** The persona uses demo values (any 6-digit code, its own shop name and product names from its card). Never real bank details, ID numbers or passwords.
- **Demo controls are not the product.** The Start screen, "Jump to a step", demo settings, dashed "Demo" boxes and "Demo: simulate payment received" are interviewer controls. Tell the persona so if it notices them.
- **Notes to keep per session:** time to first published store (M5), hints given, H1–H12 observations (see `interview-prototype-guide.md` section 6), the persona's own words for "section", "colours", "publish", "checkout" and "order", and any prototype bugs.

## Run order (6 blocks)

| # | Key | Areas | Start route |
|---|---|---|---|
| 1 | setup | Onboarding + Language | http://localhost:4173/ → Start an interview |
| 2 | editor | Editor + Templates/themes | `#/editor`, then `#/editor?tab=style` |
| 3 | products-phone | Products + Phone editing | `#/dashboard/products/new`, then `#/preview?device=phone` and `#/editor` at 390px |
| 4 | publish-checkout | Publishing + Ordering modes and checkout | `#/editor?publish=1`, then `#/shop` |
| 5 | pay-deliver | Payments (QR, bank transfer, COD) + Delivery rates | `#/dashboard/orders`, `#/dashboard/settings/payments`, `#/dashboard/settings/delivery` |
| 6 | plans-trust | Plans and pricing + Trust | `#/dashboard/plan`, then wrap-up |

Blocks run in this order because each builds on the last: the store must exist (block 1) before editing, and it **must be published (block 4, step 1) before the buyer store and checkout**. If a session resumes after a break, use "Jump to a step" on the Start screen; do not press Start interview again (it resets everything).

---

## Block 1 — setup: Onboarding + Language

**Interviewer setup:** Open http://localhost:4173/ at the persona's viewport. In the **Start an interview** card choose the persona's country (Thailand / Indonesia) and press **Start interview**. This resets everything, sets the screen language from the country, turns on demo payments and delivery (store not yet published) and opens onboarding. Start a timer for M5.

### Onboarding
**Tasks**
1. "Set up a store for your shop." (sign-in with a demo phone number and any 6-digit code; answer the setup questions; stop the timer segment when the editor shows)
2. "Tell us where you sell today and how buyers can reach you by chat."

**Questions**
1. The last time you set up a new tool or shop page for your business, how did it go? What made you stop or keep going?
2. Which question here made you hesitate, and why?
3. What did you expect to see after "Build my store"? How close is what you see to that?
4. You were asked for a phone number and a code sent by chat app. How do you usually sign in to seller tools today?
5. How much does this first store look like your shop? What would you change first?

**Follow-ups:** "Why?" · "What did you expect to happen?" · "What do you do today instead?" · "Which word or button was unclear?" · "Would you have given your real LINE ID / WhatsApp number here? Why or why not?" · "Would you rather pick from a gallery of designs? What would you look at?"

### Language
**Tasks**
1. "Check which language your buyers will read your store in."
2. "Change the language of the screens you work in, then change it back."

**Questions**
1. In what language do you write your product posts and chat with buyers today? Any mix of languages?
2. Did anything on the screens read like a machine translation or use a word you would not use? Which one?
3. Do your buyers ever need another language? What did you do the last time that happened?

**Follow-ups:** "What word would you use instead?" · "Who are those buyers and how often?" · "(Thailand) Do you read the year as 2569 or 2026?" · "(Indonesia) Does 'kamu' feel right for a tool like this?"

---

## Block 2 — editor: Editor + Templates/themes

**Interviewer setup:** Laptop personas at 1440×900; phone-first personas still at 390×844 (they get the phone editor). Open http://localhost:4173/#/editor. Note where the first click lands (H1).

### Editor
**Tasks**
1. "Change the text on the big button at the top."
2. "Make the top part a different colour."
3. "Add a questions section with one question your buyers often ask."
4. "Put two buttons side by side at the top."

**Questions**
1. If you changed something now, would your buyers see it yet? How can you tell?
2. Where did you look first when you wanted to change the colour, and why there?
3. The last time you made a post, banner or page for your shop, what did you use and how long did it take?
4. What, if anything, did you expect to find that was not there?

**Follow-ups:** "Why?" · "What did you expect to happen when you clicked that?" · "What do you do today instead?" · "Did you look for a Save button? What made you think it saved or did not?" · "What would you call this part (section / block)?"

### Templates/themes
**Interviewer setup:** Open http://localhost:4173/#/editor?tab=style.

**Tasks**
1. "Try a different look for the whole store, then go back if you don't like it."
2. "Pick the look you would keep."

**Questions**
1. Which look did you pick, and what made you pick it?
2. What do you think "Colours 1–4" on a section means? (point at the swatches)
3. Did changing the look change anything you did not want changed?
4. How did you choose the look of your shop pages on marketplaces or social media in the past?

**Follow-ups:** "Why that one?" · "What would you call these colour options?" · "What did you expect the 'Try' button to do?" · "Is any look missing for what you sell?"

---

## Block 3 — products-phone: Products + Phone editing

**Interviewer setup:** Open http://localhost:4173/#/dashboard/products/new. For the phone tasks: open http://localhost:4173/#/preview?device=phone, then http://localhost:4173/#/editor. **Laptop personas switch the viewport to [390,844] for the phone task and back to [1440,900] after.** Phone-first personas stay at 390×844.

### Products
**Tasks**
1. "Add one of your own products with its price and sizes (or flavours / colours)." (no photo upload in the prototype; say so if asked)
2. "Find where you would add the rest of your products."
3. "Hide a product you sold out of." (optional)

**Questions**
1. How did you list your products the last time you opened a new sales channel? How long did it take?
2. How would you add your other products here? What do you expect to happen with "Import from a spreadsheet"?
3. Was anything about sizes, options or prices unclear?
4. Where do you keep your product list today (marketplace, spreadsheet, chat notes)?

**Follow-ups:** "Why?" · "What did you expect?" · "What do you do today instead?" · "How many products is that?" · "When stock changes, where do you update it first?"

### Phone editing
**Tasks**
1. "Check how your store looks on a phone."
2. On the phone editor: "Change the price text in the first section."
3. "Add a new section from your phone." (the prototype allows edit only on phone; watch what the persona does when it cannot)

**Questions**
1. In the last week, which shop tasks did you do on your phone and which on a computer?
2. Did the phone view look the way you expected? Anything you wanted to fix only for phones?
3. What did you do when you wanted to add something on the phone? What did you expect?
4. Would you do most of your store editing on the phone or a computer? Why?

**Follow-ups:** "Why?" · "What did you expect to see?" · "What do you do today instead?" · "When did you last need to change something urgently while away from a computer?"

---

## Block 4 — publish-checkout: Publishing + Ordering modes and checkout

**Interviewer setup:** Open http://localhost:4173/#/editor?publish=1. **Publishing must happen in this block before the buyer store is opened**; if the persona does not publish, publish it for them and note it. Then for checkout: on the Start screen (http://localhost:4173/), set the ordering mode to **Checkout + chat**, open http://localhost:4173/#/shop and have the persona buy once. Then return to the Start screen, switch to **Chat only**, open #/shop again and let the persona try once more. After a QR "payment", press "Demo: simulate payment received" on the order status page. Stop the M5 timer at the first Publish success.

### Publishing
**Tasks**
1. "Put the store online."
2. "Oops, you published a mistake. Go back to how it was."
3. "Find the link you would share with buyers."

**Questions**
1. Before you pressed Publish, what did you expect would happen?
2. Who would you send this link to first, and where would you post it?
3. How did you get back to how it was? What did you expect to find?
4. Was there anything on the publish screen you did not understand or skipped?

**Follow-ups:** "Why?" · "What did you expect?" · "What do you do today instead when you post something wrong?" · "Where do your buyers find you today?"

### Ordering modes + checkout
**Tasks**
1. "Buy this product as if you were your own customer." (Checkout + chat)
2. "Now buy it again." (after the switch to Chat only)
3. "Find out whether your order is paid." (as the buyer, on the order status page)

**Questions**
1. Walk me through how your last buyer ordered from you outside a marketplace. How does this compare?
2. Which of these two ways would your buyers use, and which would you switch on? Why?
3. What did you expect to happen after you pressed Pay / Order?
4. What, if anything, made you hesitate as a buyer?
5. What happens next in the chat, from your side as the seller?

**Follow-ups:** "Why?" · "What did you expect?" · "What do you do today instead?" · "Which buyers would want chat, and which would not?" · "How many messages does an order take you today?"

---

## Block 5 — pay-deliver: Payments (QR, bank transfer, COD) + Delivery rates

**Interviewer setup:** Demo payments and delivery are already on (from Start interview). If not, press "Turn on demo payments and delivery" on the Start screen. Open http://localhost:4173/#/dashboard/orders, then http://localhost:4173/#/dashboard/settings/payments and http://localhost:4173/#/dashboard/settings/delivery. To test transfer and COD as a buyer, place an order at #/shop choosing that method.

### Payments (QR, bank transfer, COD)
**Tasks**
1. "Find the order you just placed. Is it paid? What do you do next?"
2. "Place an order paying by bank transfer, then confirm it as the seller."
3. "Place a cash-on-delivery order, then confirm it with the buyer."
4. "Find out how buyers' QR payments would reach your own account."

**Questions**
1. Tell me about the last time you were not sure if an order had been paid. What did you do, and how long did it take?
2. How do your buyers pay you today (PromptPay / QRIS, transfer, e-wallet, COD)? Roughly what share each?
3. What did you understand from the QR screen (timer, "Save QR")? What would your buyers do with it?
4. Do you have a payment account (Thailand: Omise, Stripe, Pay Solutions; Indonesia: Midtrans, DOKU)? What would it take to open one?
5. How often do COD orders get refused or come back? Would you reconfirm every COD order by chat?

**Follow-ups:** "Why?" · "What did you expect?" · "What do you do today instead?" · "How do you check slips today?" · "Is your shop registered as a business? Does that matter here?"

### Delivery rates
**Tasks**
1. "Set the delivery prices you charge today."
2. "Add free delivery above an amount, if you offer that."

**Questions**
1. How did you decide your delivery price for the last chat order you shipped?
2. How close are the suggested prices to what you charge? (Thailand: ฿40 Bangkok / ฿60 other provinces; Indonesia: Rp10.000 same city / Rp15.000 same island / Rp30.000 other islands)
3. Which couriers do you use, and how do you get the shipping cost today?
4. Was anything about zones or weights unclear?

**Follow-ups:** "Why?" · "What did you expect?" · "What do you do today instead?" · "What happens when a buyer is in a far area?" · "Would you want the courier's live price? Why?"

---

## Block 6 — plans-trust: Plans and pricing + Trust

**Interviewer setup:** Open http://localhost:4173/#/dashboard/orders first to show the checkout counter ("1 of 15 free checkouts"), then http://localhost:4173/#/dashboard/plan. Do not use the "Set days late" demo box unless the persona asks what happens if they pay late. Price questions give a reaction only; they never count as M3.

### Plans + pricing
**Tasks**
1. "Find out how many orders you can take for free this month."
2. "Find out what happens when you go over that."
3. "Pick the plan you would choose for your shop."

**Questions**
1. What do you think a "checkout" is here? What counts as one?
2. Which seller apps or tools do you pay for today, and how much a month?
3. What do you compare this price to?
4. At what price would this feel too expensive to consider? And so cheap you would doubt it?
5. What did you understand happens after 15 checkouts on the Free plan?

**Follow-ups:** "Why?" · "What did you expect?" · "What do you pay today instead?" · "How many orders do you get outside marketplaces in a normal month?" · "How would you rather pay us (PromptPay / QRIS invoice, card, yearly)?"

### Trust
**Tasks**
1. "Look at your store as a buyer who has never heard of you. Decide if you would pay."
2. "Find out who holds the buyers' money."

**Questions**
1. What, if anything, would stop a buyer from paying on this store? What would stop you from using it?
2. The last time you tried a new seller tool, what made you trust it or not?
3. Who do you think holds the money when a buyer pays here? What made you think so?
4. What was the most confusing moment today?

**Follow-ups:** "Why?" · "What did you expect?" · "What do you do today instead to show buyers you are real?" · "What would make a buyer trust this more than a marketplace?" · "Who else would you ask before starting?"

### Wrap-up
"If you could change one thing about this, what would it be?" Record the exact words.
