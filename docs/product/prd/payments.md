# PRD: Payments (QR, bank transfer, COD)

**Status: V1 scope set (founder decisions 2026-12-21). Based on synthetic feedback.**
**Synthetic feedback — confirm with real sellers.**

Refines [prd.md](../prd.md) sections 7.4 (methods by country), 7.5 (connect a payment account), 7.7 (bank transfer and COD) and 7.9 (what counts as a checkout), and flows G and I in [flows.md](../../design/flows.md). It does not change the approved payment model in the `CLAUDE.md` Decisions log: the seller's own gateway for auto-confirmed QR, bank transfer and COD as labelled fallbacks, and we never hold buyer money. Where the evidence pushes against that model, it is listed under Open questions for the founder. Note: section A puts the no-gateway path (PromptPay number, bank account, QRIS sticker) first on the setup screen and adds a per-order PromptPay QR built from the seller's own number. That keeps the model (no funds held, gateway still offered) but changes which path small sellers meet first, so it is flagged as open questions 1 and 2 and needs a founder yes before it is built.

## V1 scope (founder decisions, 2026-12-21)

Decided: decision 9 and 15. Open questions 1 and 2 are closed.

**V1**
- "Get paid directly" is the default for small sellers. TH: type a PromptPay number or bank account. ID: upload your static QRIS. (A1–A4)
- Per-order PromptPay QR from the seller's own number, labelled "Confirmed by the shop". ID: QRIS image + exact amount + copy. (A2)
- Unique amount per order to match the bank app. (C1)
- Buyer uploads a slip; seller confirms with the amount shown and one confirm step. (C2, C3)
- "Slips to check (n)" list; same slip twice warning. (C5, C6 — Should)
- Connecting Omise / Stripe / Pay Solutions / Midtrans / DOKU is optional, in plain words: where money goes, how fast, fees, documents. (A1, B)
- COD: 3 steps in one block; reminder opens the owner's chat app; who confirmed and when. (D)
- New store has nothing set and no other shop's name; COD counts only after reconfirm; disconnect asks first; disabled Place order says why. (E)
- We never hold money.

- **Demo "Get paid automatically" sign-up** inside our app (simulates a partner sub-account: one form, partner checks, "Paid" by itself). Shows "Free plan: 1% per auto-confirmed payment, paid plans 0%" plus the partner's own fee. Prototype only; no real partner yet.

**Later**
- Slip-check service (SlipOK / EasySlip).
- Real partner sub-accounts (Stripe Connect TH; xenPlatform / DOKU ID) and the 1% platform fee, after written partner answers.
- Partner sub-accounts earlier than ~1,000 stores.
- Slip alert by LINE / WhatsApp (C4; prototype shows a badge only).

## Problem

1. **Most small sellers will never connect a gateway.** To get a QR that confirms itself, the seller has to open an Omise, Stripe or Pay Solutions account (TH) or a Midtrans or DOKU account (ID) and paste a key. Low-tech and micro sellers expected to type their PromptPay number or bank account, or upload the QRIS sticker they already use. For them the no-gateway path *is* the product, and today it reads like a consolation prize.
2. **The gateway page doesn't answer the seller's real questions:** which bank account gets the money, how fast, what it costs, and what papers an individual needs.
3. **Confirming a transfer means eyeballing a slip.** There is no amount check, no unique amount to match against the bank statement, no alert when a slip comes in, and "Mark as paid" has no confirm step. That works for 3–4 orders a month, not for 180–600.
4. **It's unclear who confirms a COD order,** and whether "Ask again" sends anything.
5. **The prototype shows another shop's bank account and an "Active" gateway on a brand-new store.** Buyers would read that as a scam. It also counts a COD order before reconfirmation, which goes against the Decisions log.

## Evidence

All counts are role-played personas, not real sellers. Findings: [findings.md › Payments](../../research/synthetic-study/findings.md#payments-qr-bank-transfer-cod).

- **PAY-1 · blocker for low-tech and micro sellers · TH 4 / ID 4.** 8 of 12 would not open a gateway account: [ploy](../../research/synthetic-study/sessions/ploy.md), [ning](../../research/synthetic-study/sessions/ning.md), [noi](../../research/synthetic-study/sessions/noi.md), [jay](../../research/synthetic-study/sessions/jay.md), [dewi](../../research/synthetic-study/sessions/dewi.md), [fajar](../../research/synthetic-study/sessions/fajar.md), [nadia](../../research/synthetic-study/sessions/nadia.md), [rina](../../research/synthetic-study/sessions/rina.md). Ning gave up, and noi, rina and ning would "ask a relative". Fajar would keep his static QRIS sticker. [pete](../../research/synthetic-study/sessions/pete.md) and [hendra](../../research/synthetic-study/sessions/hendra.md) were fine with the idea.
  > "I expected to just put my PromptPay number or K PLUS account, that's all. ... Why a third company, and paste a test key?" — ning
- **PAY-2 · painful · TH 4 / ID 3.** No settlement time, fees, receiving bank or documents shown (ploy, nat, pete, jay · fajar, hendra, sekar). Sekar asked "do I need a PT?"
  > "It does not say settlement time, T+1 or T+2, the QRIS fee, or which bank receives it." — hendra
- **PAY-3 · painful · TH 5 / ID 2.** Slip checking doesn't scale and doesn't help against fake slips (ploy, nat, pete, jay, ning · hendra, sekar). Dewi trusts only "paid because the money really arrived".
- **PAY-4 · minor (liked, with one gap) · TH 4 / ID 4.** 8 personas liked COD reconfirmation, and rina said it matches her routine. Who confirms, and whether anything gets sent, was unclear to ploy, hendra, jay, pete and sekar. Jay would not chat with every buyer.
- **Bugs (findings › Payments › Prototype bugs).** All 12 saw the gateway as "Active" and a bank account named "Rin Skin" or "Sekar Studio" on their new store and on the buyer's transfer page. Ning, fajar, hendra, dewi and nadia read it as a scam. A COD order was counted at the seller's Confirm, before buyer reconfirmation (nadia). Disconnecting the gateway had no confirm step (pete). "Confirm order" was disabled with no reason (rina).
- **Decisions-log conflict:** see [findings › Conflicts](../../research/synthetic-study/findings.md#conflicts-with-the-decisions-log), the first row.

## What to build

### A. No-gateway setup comes first (PAY-1)
1. Settings › Payments opens with **"How buyers pay you"** and three plain choices, in this order:
   - **Transfer to my account / QR**, the default and the first thing to set up. TH: type your PromptPay number (phone or ID card number) **or** a bank account. ID: a bank account, plus an optional **upload of your own QRIS sticker** image.
   - **Cash on delivery**, on/off as in AC-PAY-6.
   - **"Confirm payments automatically" (optional, for later)**: the gateway cards, behind one line that explains what you gain ("orders turn Paid by themselves, no slips") and what it takes (an account with a payment company and a few days of checks).
2. **TH: we make a PromptPay QR with the exact amount for each order**, built from the seller's PromptPay number on our side. No gateway is involved and no money passes through us. Buyers see it labelled "Confirmed by the shop", the same as a transfer. **ID:** we show the seller's uploaded QRIS sticker with the exact amount to type in and a "copy amount" button, also labelled "Confirmed by the shop".
3. Words: no "API key", "test key", "webhook" or gateway brand names on the first screen. Gateway names appear only inside the optional section.
4. Setup takes 1 field plus the account name. The checklist item "Set up payment" is done once one method is on.

### B. Honest gateway cards (PAY-2)
For each gateway in the country pack, show before connecting: **where the money goes** ("to the bank account you give [gateway]"), **how fast** (for example "next working day"), **fees** for QR, VA and card, **who can open an account** (individual or company only) and **documents** (ID card, bank book, company papers). Every number carries a source and an "as of" date taken from `docs/research/payments.md`, and anything unverified is marked "check with [gateway]".

### C. Faster, safer transfer checks (PAY-3)
1. **Unique amount per order.** Add a small odd amount to each transfer order (ID: Rp1–999, the familiar "kode unik"; TH: ฿0.01–0.99) so the seller can match a payment in the bank app by its amount. Show the buyer "Transfer exactly Rp149.237" with a copy button.
2. **Slip review shows what to check:** the expected amount (big), the order number and the buyer name next to the slip, plus the line "Open your bank app and look for Rp149.237".
3. **Mark as paid asks once:** "Did Rp149.237 arrive in your account?" Yes / Not yet.
4. **Slip alert:** the owner gets a LINE (TH) or WhatsApp (ID) message and a badge when a slip is uploaded. This reuses the notice channel in AC-PAY-7.
5. **Same slip twice:** if a slip image is uploaded again for another order, flag it with "This slip was already used on #1003".
6. **List view:** "Slips to check (n)" with the expected amount on each row, so the owner can clear several in one sitting.

### D. Clear COD reconfirmation (PAY-4)
1. The reconfirm screen says who does what, in one block: "1. Tap the button. Your LINE / WhatsApp opens with a message ready. 2. You press send. 3. The buyer taps the link to confirm, or replies and you tap Buyer confirmed." We send nothing by ourselves (matches AC-COD-6).
2. Rename "Ask again" to **"Send reminder on LINE / WhatsApp"**. It opens the owner's chat app, and Back returns to the owner's order list.
3. The order shows who confirmed and when ("Confirmed by buyer link, 14:02" or "Marked by you, 14:05").

### E. Fix what reads as a scam or a billing error (bugs)
1. A new store has **no** payment method on, no gateway connected, and empty bank fields. Sample data never appears in Payments settings or on any buyer page.
2. The account name buyers see is exactly what the owner typed. Owner-side check: if the account name doesn't match the store or owner name, show "Buyers check this name. Make sure it's yours." (a warning only, never a block).
3. A COD order counts only at reconfirmation (buyer link or Buyer confirmed), never when the owner presses Confirm on the order (AC-CNT-3).
4. Disconnecting a gateway asks first: "QR and card will turn off. Transfer and COD keep working. Disconnect?"
5. A disabled "Place order" says why ("Choose how to pay").

## Acceptance criteria

New IDs extend [prd.md](../prd.md) section 7. Test types as in prd.md.

| ID | Criterion | Test |
|---|---|---|
| AC-PAY-9 | A new store's Payments page shows no method on, no gateway connected and empty bank fields; no sample account name appears anywhere in settings or the storefront | [e2e] |
| AC-PAY-10 | A Thai owner can turn on payments by entering only a PromptPay number (or bank account) and account name, at 390px, with no gateway, in 2 minutes or less in a moderated test | [e2e] 390px + [manual] |
| AC-PAY-11 | For a TH order paid this way, the buyer sees a PromptPay QR for that order's exact amount, and scanning it in a Thai bank app pre-fills the amount and the seller's account name | [unit] payload + [manual] |
| AC-PAY-12 | An ID owner can upload a QRIS image; the buyer sees it with the exact amount and a copy button, labelled "Confirmed by the shop" | [e2e] |
| AC-PAY-13 | The first Payments screen contains none of: "API", "key", "webhook", or a gateway brand name; gateways appear only after opening "Confirm payments automatically" | [e2e] |
| AC-PAY-14 | Each gateway card shows receiving account, payout speed, fees, who can sign up and documents, each with a source and "as of" date | [manual] content review |
| AC-TRF-4 | Each transfer order gets a unique amount (ID Rp1–999, TH ฿0.01–0.99) that differs from all of that store's open transfer orders; the buyer sees and can copy it; the added amount is shown in the order summary | [unit] + [e2e] |
| AC-TRF-5 | The slip review shows expected amount, order number and buyer name; "Mark as paid" requires a second tap that repeats the amount | [e2e] |
| AC-TRF-6 | When a slip is uploaded, the owner gets a LINE (TH) or WhatsApp (ID) notice within 1 minute and the order list shows a "Slips to check" count | [int] |
| AC-TRF-7 | A slip image already attached to another order of the same store is flagged on the second order | [unit] |
| AC-COD-7 | The reconfirm screen states the 3 steps and that we send nothing ourselves; the reminder button opens the owner's chat app and Back returns to the owner's order list | [e2e] |
| AC-COD-8 | The order shows who confirmed and when (buyer link or owner) | [e2e] |
| AC-CNT-3b | A COD order is not counted when the owner presses Confirm; it is counted only when the buyer taps the link or the owner taps Buyer confirmed | [unit] |
| AC-PAY-15 | Disconnecting a gateway shows a confirm step naming what turns off and what keeps working | [e2e] |
| AC-PAY-16 | An owner whose account name doesn't match the store or owner name sees a warning; nothing is blocked | [e2e] |

## What we're not doing

- **Holding buyer money, or acting as the merchant on a QR.** The PromptPay QR and QRIS sticker pay straight into the seller's account.
- **Auto-confirming a payment without a gateway.** No bank-statement reading, no screen-scraping, and no paid slip-verification API at MVP (see Open questions).
- **Bringing partner sub-accounts forward.** That stays at about 1,000 stores, per Checkpoint 1b, unless the founder decides otherwise.
- **Sending WhatsApp or LINE messages from our side** (no WhatsApp Business API, no LINE OA messaging at MVP; AC-COD-6 stands).
- **Changing the checkout counting rules.** A transfer counts when the owner marks it paid (AC-CNT-2), whether it was paid by QR from the PromptPay number or by bank transfer.
- **Answering the skeptics' fit problem** (jay, dewi). Their no is about where buyers are, not about payments.

## Open questions

1. **Founder decision: what is the default for small sellers?** If PAY-1 holds in the real interviews, most small sellers will run on "Confirmed by the shop" (PromptPay number / QRIS sticker + slip), and the "paid by itself" promise reaches only medium and large sellers. Do we (a) keep the approved model and accept that, (b) bring sub-accounts forward from about 1,000 stores, or (c) add a paid slip-check service in Thailand (SlipOK / EasySlip, per `payments.md`) as an optional auto-check? This PRD assumes (a).
2. **Founder decision: is a per-order PromptPay QR from the seller's own number OK as a "fallback"?** It is still "confirmed by the shop" and holds no funds, but buyers may not tell it apart from the auto-confirmed QR. Is the "Confirmed by the shop" label enough, or should we use a different look?
3. **Counting:** does a "Confirmed by the shop" order on the Free plan, past 15 checkouts, change anything? Flows.md I says over-limit Free stores already fall back to transfer + slip, so this path may become what most Free stores run on. Check whether that weakens the upgrade reason.
4. **Static QRIS without an amount:** do Indonesian buyers type the exact unique amount correctly? Test in the real interviews (fajar's 5–8 mix-ups a month suggest not always).
5. **Thai unique satang amount:** do Thai bank apps and buyers keep satang when they transfer? Unverified.
6. **COD for sellers who won't chat** (jay): is the buyer link alone, with no chat, acceptable as reconfirmation? Today AC-COD-3 allows it, but the owner still has to send the link.

**Check in the real interviews:** would the seller open a gateway account, and after how many orders? What do they type today to get paid (PromptPay number, account, QRIS sticker)? How many slips a week, and how do they catch fakes?

## Rough effort

**M.** Mostly settings screens, copy and order-list changes on flows that already exist. The new logic is small: a local PromptPay QR payload, a QRIS image upload, the unique amount, slip de-duplication and one notice. There are no new payment integrations. It becomes **L** if the founder picks option 1(b) or 1(c).
