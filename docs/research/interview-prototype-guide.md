# Using the prototype in seller interviews

**Date:** 2026-12-19, updated 2026-12-21 for Prototype V1 (branch `prototype-v1`). **Status:** draft for team review. **Owner:** founders.
**Goes with:** `docs/research/interview-kit.md` (the 30-minute interview, metrics M1–M5, scoring sheet), `docs/design/editor-spec.md` section 15 (tests H1–H12), `docs/design/flows.md` (H10), `docs/product/prd.md` section 3 (metric M5: time to first published store).
**Prototype:** `prototype/` (how to run it: `prototype/README.md`).

> The prototype is fake. No payment, message or order leaves the laptop. Say so to the seller, and never let them type real bank details, ID numbers or passwords into it.

---

## 1. When to show it (and when not to)

The interview kit asks about **past behaviour first** and treats "would you use this?" answers as unreliable. Showing the prototype too early turns the interview into a sales pitch and spoils M1–M4. So:

| Session | Prototype? | Why |
|---|---|---|
| **The 30-minute interview** (interview-kit section 4) | **No**, not before Q21. If there is time after Q22, you may show the buyer checkout for 2 minutes as a thank-you. Do not score anything from it | Keeps M1–M5 clean. Q21 (M5) asks for the prototype session; showing it first would bias the yes |
| **The 30-minute prototype session** (the M5 next step) | **Yes, this guide** | The seller has already committed time. Now we watch them use it |

Run the prototype session with **5–8 sellers per country** (editor-spec 15), in their language, ideally on their own laptop or the team laptop **and** their own phone for the phone tasks.

## 2. Before the session (10 minutes)

1. Start the prototype (`prototype/README.md`). Open `http://localhost:5173`.
2. It opens on the sign-in screen. Choose the country (Thailand / Indonesia), then check the language at the top right: it opens in English the first time, and after that in the last language used.
3. **Clear the last seller's shop first**, if this device was used before: sign in once yourself with any number, then refresh the page. The **Continue where you left off** button is then gone, so the next seller cannot open someone else's shop. Hand it over on the sign-in screen. When the seller presses **Send me a code**, everything from the last interview is cleared, so they start clean. It also turns on demo "Get paid directly" (PromptPay number in TH, a demo QRIS image in ID, account name = the seller's store name) and per-parcel delivery (not published yet), and empties the buyer cart. No chat contact is set. **After a break, do not sign in again:** open the page and press **Continue where you left off**. To open one step directly, use its address from the table in `prototype/README.md`.
4. Ask the seller beforehand for **3 real product photos, names and prices** (from their marketplace shop). V1 can add up to 9 photos per product from the phone or laptop; the photos stay in that browser only.
5. For the phone tasks: open the same address on the seller's phone over the same Wi-Fi (`npm run dev -- --host`, then the "Network" address Vite prints), or use the team phone.
6. Recording: screen recording with audio, with the same consent wording as interview-kit 3f. Note-taker fills the sheet in section 6.

**Interviewer rules:** give tasks, not instructions ("Change the button text", not "Click the button, then…"). When they get stuck, wait 20 seconds, then ask "What are you looking for?" before helping. Write down the exact words they use for things (they feed the glossary, `localization.md` 12.3). Never defend the design.

## 3. The session, screen by screen (about 30 minutes)

Times are a guide. The step numbers are the ones in the table in `prototype/README.md`.

| # | Time | Screen (step) | Task you give | Ask after the task | Watch for | Feeds |
|---|---|---|---|---|---|---|
| 0 | 0:00–2:00 | Sign-in screen | Intro and consent. "This is an early, fake version. Nothing you do here is real. We are testing the design, not you." | – | – | – |
| 1 | 2:00–6:00 | **Onboarding** (step 1) | "Set up a store for your shop." Start a timer when they press Send me a code, stop it when the editor shows | "Was any question unclear?" "Is this what you expected to see?" "Does the template we picked fit your shop?" | Which of the two first cards they choose (describe the business, or pick a template); whether they use the recommended template or scroll to another; which question makes them hesitate; whether they skip the LINE ID / WhatsApp question; first reaction to the generated store ("looks like mine" vs "looks like a template") | PRD M5 (time), H10 |
| 2 | 6:00–12:00 | **Editor** (step 2) | a) "Change the text on the big button at the top." b) "Make the top part a different colour." c) "Add a questions section with one question your buyers often ask." d) "Put two buttons side by side at the top." | "If you changed something now, would your buyers see it yet?" | First click lands on the item or the section (H1); action bar or inspector first (H2); time to add FAQ, under 2 minutes (H3); finds the layout pictures (H4); opens "More options" or not (H5); explains Draft vs live correctly (H9); uses the Sections tab on the left at all (H12) | H1, H2, H3, H4, H5, H9, H12 |
| 3 | 12:00–14:00 | **Style → Template** (step 3) | "Try a different look for the whole store, then go back if you don't like it." | "What do you think 'Colours 1–4' means?" (point at the colour swatches in a section) | Uses Try before Use; finds Undo after switching; their word for colour schemes | H6, editor-spec 10.9 |
| 4 | 14:00–17:00 | **Add a product** (step 4) | "Add one of your own products with its price and sizes." | "How would you add your other 200 products?" | Finds options/variants; reaction to "Import from a spreadsheet"; asks about Shopee import (note it) | PRD 6.4, should-have Shopee import |
| 5 | 17:00–19:00 | **Phone preview** (step 5), then the phone editor on their phone | "Check how your store looks on a phone." Then on the phone: "Change the big heading." and "Add a questions section with one question." (V1: Questions is a ready section to switch on; adding new sections needs a computer) | "Would you do most of your editing on the phone or a computer?" | Expects to fix phone layout separately (H7); edits on phone without help; answer to the phone question | H7, H11 |
| 6 | 19:00–21:00 | **Publish** (step 6) | "Put the store online." Then: "Oops, you published a mistake. Go back to how it was." | "Who would you send this link to first?" | Reads the change list; the LINE ID / WhatsApp check (blocks only the chat section); finds Version history or Undo after publishing (H8); who they would share with | H8, PRD 6.6 |
| 7 | 21:00–25:00 | **Buy as a customer** (step 7), on the phone if possible | Interviewer switches the ordering mode in Settings → Ordering (both chat modes need a chat contact first, in Settings → Store; without one only **Checkout only** can be chosen). "Buy this as if you were your own customer." Do it once in **Checkout + chat**, then let them try **Chat only** | "Which of these would your buyers use? Which would you switch on?" "What happens after you press Pay?" | Picks QR, transfer or COD; reaction to the QR with the timer and "Save QR"; reaction to the simulated LINE / WhatsApp message; trust words ("is this safe?") | Ordering modes (PRD 7.1), QR auto-confirm (7.6), COD (7.7) |
| 8 | 25:00–28:00 | **Orders and plan** (step 8) | "Find the order you just placed. Is it paid? What do you do next?" (V1: check the slip, then Mark as paid.) For a COD order: "Confirm it with the buyer." | "In your own words: what counts as an order, and what happens after 15?" Then the plan page: "Free with 1% on payments that confirm themselves, or ฿390 / Rp149,000 a month with none. Which and why?" | Can tell paid from unpaid at a glance (PRD G2); understands "checkout" as a word; reaction to the counter and to "never blocks a sale"; compares to what they pay now (do not defend) | PRD 7.9, 10.1; price reaction only (not M3) |
| 9 | 28:00–30:00 | Wrap-up | "What was the most confusing moment? What would stop you from using this?" Ask for referrals | – | – | – |

**Interviewer controls inside the prototype** (tell the seller they are not part of the product): the "Phone / Full width" toggle on the buyer store, and "Demo: simulate payment received" on the order status page (press it after the buyer "pays" by QR, so the page shows Paid as it would after the bank confirms).

If time is short, drop rows 3 and 4 first. Never drop rows 2, 7 and 8.

### V1 changes to watch (2026-12-21)

| Flow | What V1 does | Watch for |
|---|---|---|
| Sign-in | Thailand: code by SMS; Indonesia: WhatsApp | Any seller who can't receive it |
| First store | No sample products; empty "Add your product" cards; no reviews or promises | "Looks like my shop" score (target 7/10 once they add products) |
| Phone editing | Tap selects; second tap edits; small sheet; "Ready to switch on" sections | Do they try a single tap to type? (decision D9) |
| Publish | "Back to last version" on the phone Publish sheet; "Restore and publish" in Versions | Undo a published mistake without help (target 4 of 5 phone sellers) |
| Get paid | "Get paid directly" first; optional "Get paid automatically" (demo, Free 1%) | Would they open the automatic option? After how many orders? |
| Chat order | "Who is this for?" before the chat opens | Does it annoy buyers? Is the message complete enough? |
| Plan | "orders"; Free never charged a monthly bill; 1% on auto-confirmed | Can they explain it back? Free + 1% vs Starter |

## 4. What to ask, by country

| Topic | Thailand | Indonesia |
|---|---|---|
| Chat app | LINE: "Would you put your LINE OA or your personal LINE?" | WhatsApp: "Your WhatsApp Business number or a personal one?" |
| QR | PromptPay: "Do your buyers save a QR and open it in their bank app?" | QRIS: "Do buyers pay QRIS from GoPay, OVO, DANA or a bank app?" |
| Payment account | "Do you have Omise, Stripe or Pay Solutions? Would you fill one form in the app to get paid automatically, for 1% on Free?" | "Do you have Midtrans or DOKU? Is your shop registered? Would you fill one form in the app to get paid automatically?" |
| COD | "How often do COD orders get refused?" (only if they offer COD) | "Would you call or WhatsApp every COD buyer before shipping?" |
| Delivery price | "V1 uses one price per parcel: is ฿40 Bangkok / ฿60 other provinces close to what you charge?" | "V1 uses one price per parcel: is Rp10.000 same city / Rp15.000 same island / Rp30.000 other islands close?" |
| Thai dates | "Do you read the year as 2569 or 2026?" | – |

Delivery and courier questions also come from `docs/research/shipping.md` ("Interview questions to add").

## 5. What to watch for (strong and weak signals)

| Strong signal | Weak or negative signal |
|---|---|
| Publishes in under 15 minutes without help (PRD M5) | Needs help more than twice in the editor |
| Edits text and photos on the page itself, not through the right panel | Looks for a "save" button or asks "did it save?" |
| Says "my buyers would…" and names real buyers | Talks only about "people" or "customers" in general |
| Raises "did this order get paid" when seeing the QR auto-confirm | Indifferent to automatic confirmation ("I check the bank app anyway") |
| Wants to switch on Checkout + chat, or Chat only, for a stated reason | Cannot see why a buyer would use the store instead of the marketplace |
| Asks how to bring their marketplace products in | Asks for features we excluded (marketplace stock sync, POS); note it, it is product 2 |
| Explains "what counts" and the over-limit rule back on the first try | Reads the order count as a fee per sale |

## 6. Note-taker sheet (one per session)

Add this to the interview-kit section 5a sheet for the same seller code (TH-xx / ID-xx).

| Field | Entry |
|---|---|
| Device(s) used: laptop model and screen size; phone model | |
| Time to first published store (minutes, from Send me a code to Publish success) | |
| H1 selection: first try on laptop / phone (Y/N) | |
| H2 colours: action bar or inspector first | |
| H3 add FAQ: time (min) | |
| H4 two buttons side by side without help (Y/N) | |
| H5 opened "More options" (Y/N, where) | |
| H6 "Colours 1–4" explained correctly (Y/N); their word | |
| H7 wanted phone-only changes beyond Hide (Y/N; what) | |
| H8 recovered after publishing without help (Y/N; how) | |
| H9 Draft vs live explained correctly (Y/N) | |
| H10 onboarding: expected a chat-style flow or a template gallery? (their words) | |
| H11 mainly edits on: phone / laptop / both | |
| H12 used the Sections tab (Y/N) | |
| Ordering mode they would choose and why | |
| Payment methods they would switch on; has a payment account (Y/N, which) | |
| "What counts" explained back (Y/N); Free + 1% or Starter, and why (exact words) | |
| Restored a published mistake on the phone without help (Y/N; which button) | |
| Opened "Get paid automatically" (Y/N); words about the 1% | |
| Words they used for: section, colours, publish, checkout, order | |
| Biggest confusion (exact words) | |
| Bugs seen in the prototype (screen, what happened) | |

## 7. Turning sessions into decisions

After 5 sessions per country, tally the H rows against the pass rules in editor-spec 15 and act on each "If it fails" column there. Report:
- Median time to first published store per country (target under 15 minutes).
- H1–H9 pass counts; H10, H11, H12 as data.
- Ordering mode choices and payment-account readiness (feeds PRD risk R3 and the open question on card payments).
- Words for the glossary (`localization.md` 12.3) and the "Colours 1–4" label (editor-spec 18, still open).

Prototype sessions do not change the interview verdict (interview-kit 2b). They change the design.

## 8. Top 10 to check in real interviews (from the synthetic study, 2026-12-21)

Ask about past behaviour first. Source: `docs/research/synthetic-study/SYNTHESIS.md`.

1. **Own store vs marketplace:** "Tell me about the last order from a buyer who already knew you. Where did it happen, and what fee did you pay on it?"
2. **Own store vs marketplace:** "What would have to be true for you to send some buyers to your own link instead of Shopee / TikTok Shop / LINE MyShop?"
3. **Getting paid:** "How did your last 5 buyers pay you? What did you type or send them (PromptPay number, account, QRIS)?"
4. **Gateway:** "Have you ever opened an account with a payment company? What happened? After how many orders would you?"
5. **Slips:** "How many slips did you check last week? Tell me about the last fake or wrong one."
6. **Plan unit:** After the plan page: "In your own words, what counts as an order, and what happens after 15?"
7. **Price:** "What do you pay each month for tools today? Where would ฿390 / Rp149,000 sit in that?"
8. **Phone only:** "Where did you last change something on your shop: phone or computer? Can you undo a published mistake here without help?"
9. **Chat orders:** "What do you ask every buyer in chat before you ship? Would your buyers fill name and address before the chat opens?"
10. **Delivery:** "How did you charge delivery on your last order: flat per parcel, by weight, by area, by courier?"
11. **Free + 1%:** After the plan page: "Which would you pick for your shop: free with 1% on QR payments that confirm themselves, or ฿390 / Rp149,000 a month with none? Why?" Then: "How much did you sell last month by QR or transfer?"

