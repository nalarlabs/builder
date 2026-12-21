# PRD: Plans and pricing, explained in seller words

**Status: V1 scope set (founder decisions 2026-12-21). Based on synthetic feedback.**
**Synthetic feedback — confirm with real sellers.**

Refines `../prd.md` section 10.1 (Plans, US-PLAN-1, AC-PLAN-1…9) and section 7.9 (What counts as a checkout, AC-CNT-10), and Flow M in `../../design/flows.md`. It changes **words, layout and one helper**. It does not change the model, the tiers, the prices, the counting rules or the bill formula, which stay as approved in the Decisions log (2026-12-19: "monthly plan priced by checkouts", "Tiers").

## V1 scope (founder decisions, 2026-12-21)

Decided: decision 10 and 14. Open questions 1 and 2 are closed.

**V1**
- Unit word is **"orders"** (ออเดอร์ / pesanan), counted when confirmed. Replaces "paid orders" in item 1. (1)
- "What counts" box, one tap from plan page, dashboard and Orders. (2)
- Free is never charged, said in words. (3)
- One clear over-limit rule per plan, with a worked example. (3)
- No counter pop-ups on order screens; one counter line on Orders; tag only on orders that don't count. (4)
- Plan names Starter / Pro / Growth with a local subtitle. (language decision 14)
- "Which plan fits me?" helper. (5 — Should)
- Staff and templates as plain lines on each card. (6 — Should)
- Upgrade confirm shows today's amount. (7 — Should)

- **Free plan: no monthly fee + 1% on automatically confirmed payments** (partner sub-account). Paid plans: 0%. Transfer, slip and COD: never a %. Plan page says it in one line with an example: "Sell ฿10,000 by auto-confirmed QR → we take ฿100." (founder decision 2026-12-21)
- Free keeps the 15-orders limit in the prototype (see decisions-pending D15).

**Later**
- Any price, tier or seat change (test in real interviews).

**Change to "What we're not doing":** "A percentage-per-sale option" is now in scope for the Free plan only (1%).

## Problem

Sellers find the number (15 free, 3 used) in seconds, but they do not know what it counts or what happens past it.
- "Checkout" (and Thai "เช็กเอาต์") is not a seller word. Sellers say order / ออเดอร์ / pesanan. Nobody could say if chat orders, Shopee orders or test orders count.
- The over-limit text mixes two rules (Free loses payment matching; paid plans pay ฿3 / Rp1,000 each, capped) in one grey sentence with jargon ("QR will no longer be auto-matched"). It does not say whether Free is ever charged.
- "Counted: 2 of 15" toasts and badges on order screens read as a fee per sale, which is the thing sellers fear most about any tool.
- Choosing a plan needs mental maths (Starter + extras vs Pro), and for teams the deciding factor is staff seats, which are easy to miss.

If the unit reads as a per-sale fee, the "no cut of sales" promise is lost even though it is true.

## Evidence

All from [findings](../../research/synthetic-study/findings.md#plans-and-pricing). Synthetic personas, not real sellers.
- **PRC-1** (painful, TH 6 / ID 6): "checkout" not understood; no sentence says what counts. "Short, with the word orders, not checkouts, and a number I can see." ([jay](../../research/synthetic-study/sessions/jay.md)). Also [rina](../../research/synthetic-study/sessions/rina.md), [dewi](../../research/synthetic-study/sessions/dewi.md) (do Shopee orders count?), [noi](../../research/synthetic-study/sessions/noi.md), [sekar](../../research/synthetic-study/sessions/sekar.md).
- **PRC-2** (painful, TH 6 / ID 6): over-limit rule not understood; "matched" is jargon; unclear if Free is charged ([ning](../../research/synthetic-study/sessions/ning.md), [dewi](../../research/synthetic-study/sessions/dewi.md), [nadia](../../research/synthetic-study/sessions/nadia.md)).
- **PRC-3** (minor, TH 5 / ID 5): counter toasts and "Counted / Not counted" badges read as a fee meter ([ploy](../../research/synthetic-study/sessions/ploy.md): "I worried it's a fee per sale, which is exactly what I hate"; [fajar](../../research/synthetic-study/sessions/fajar.md): two similar words, "Terhitung" and "Dibayar").
- **PRC-4** (price reactions, synthetic, not M3): 5 micro/small stay Free and call Starter expensive; 7 would pay Starter or Pro. Feeds open questions only; no price change here.
- **PRC-5** (minor, TH 2 / ID 2): staff seats drive plan choice for teams ([pete](../../research/synthetic-study/sessions/pete.md), [hendra](../../research/synthetic-study/sessions/hendra.md)).
- **PRC-6** (minor, TH 2 / ID 1): no calculator; [nat](../../research/synthetic-study/sessions/nat.md) worked out that Starter + extras (~฿480) beats Pro at 180 orders; [fajar](../../research/synthetic-study/sessions/fajar.md) asked for "type 250 orders, see my bill".
- Weak (1–2 personas): fear that Upgrade charges at once with no confirm (ning, noi); unclear which templates come with which plan (sekar, nat).
- [Conflicts with the Decisions log](../../research/synthetic-study/findings.md#conflicts-with-the-decisions-log): strong on wording (12/12), weak on the model (1/12, ning prefers a %).

## What to build

1. **Seller word for the unit.** In the UI, the counted unit is called **"paid orders"** (TH ออเดอร์ที่ชำระแล้ว, ID pesanan dibayar; wording to confirm, see Open questions). "Checkout" stays as the internal and billing term. Plan cards read "15 paid orders a month", not "15 checkouts".
2. **One plain "What counts" box** on the plan page, the dashboard usage bar and the Orders page (a tap on "?" opens it). Three lines, from AC-CNT-1…9:
   - Counts: an order that is paid (QR, bank transfer marked paid) or a COD order the buyer confirmed in chat.
   - Never counts: Shopee, Lazada, TikTok or other marketplace orders; chat messages that never became an order; unpaid or cancelled orders; test orders; orders you only write down.
   - Given back: cancelled within 7 days; COD returns (up to a limit).
3. **Over-the-limit text split by plan**, each in one or two short sentences with a worked example in the seller's currency:
   - Free: "Free never costs money. After 15 paid orders this month, your shop still takes every order. QR payments then need you to check them yourself, like a bank transfer. Next month it resets."
   - Starter / Pro: "Extra orders are ฿3 each, and your bill never goes over ฿890 (the next plan). Example: 180 orders on Starter = ฿390 + 30 × ฿3 = ฿480."
   - Growth: the ฿0.90 / Rp300 rule appears only on the Growth card.
   - Always beside it: "We never stop your orders. We never change your plan without your tap."
   - Replace "auto-matched" everywhere with "confirmed for you" / "you check it yourself" (same words as the checkout payment labels).
4. **Quieter counter.** Remove the per-order "Counted N of 15" toasts. Keep the count in three calm places: dashboard usage bar (AC-PLAN-1), plan page, and one line at the top of Orders ("3 of 15 paid orders this month · What counts?"). On each order row, replace "Counted / Not counted" with a small neutral tag only on orders that do **not** count ("Not in your plan count"), so paid orders carry one status word, not two.
5. **"Which plan fits me?" helper** on the plan page: the seller types orders a month (and, optionally, number of staff); it shows the cheapest plan and the monthly bill using the AC-PLAN-2 formula, plus the next plan up for comparison. No sign-up, no payment. The same logic can serve the waitlist fee calculator (GTM decision).
6. **Plan cards show staff and templates as plain lines**: "Staff: 1 / 3 / 10"; "Premium templates: ฿990 each / included". Staff is near the top of each card, under the order limit.
7. **Upgrade confirm states the money.** Before an upgrade, one screen shows "You pay ฿X today for the rest of this month, then ฿Y a month" and a clear Confirm; nothing is charged before it (sharpens AC-PLAN-8).

## Acceptance criteria

| ID | Criterion | Test |
|---|---|---|
| AC-PRC-1 | No owner-facing screen in th, id or en shows the word "checkout" / "เช็กเอาต์" for the plan unit; plan cards, usage bar, notices (AC-PLAN-3) and statements (AC-PLAN-7) use the agreed seller word | [e2e] string scan of plan, dashboard, orders and notice screens |
| AC-PRC-2 | The "What counts" box is reachable in one tap from the plan page, dashboard usage bar and Orders page, and names marketplace orders, chat messages, test orders and record-only orders as never counted | [e2e] |
| AC-PRC-3 | The "What counts" text matches AC-CNT-1…9 (reviewed against the table; any rule change updates both) | review |
| AC-PRC-4 | The Free card says in words that Free is never charged and what changes after 15; it shows no ฿3 / Rp1,000 price | [e2e] |
| AC-PRC-5 | Starter and Pro cards show the extra price, the cap as an amount, and one worked example computed by the AC-PLAN-2 formula; the ฿0.90 / Rp300 rule appears only on Growth | [unit] example values + [e2e] |
| AC-PRC-6 | The words "matched" / "จับคู่" / "dicocokkan" do not appear on owner screens; the over-limit text uses the same "confirmed for you / you check it yourself" labels as checkout | [e2e] string scan |
| AC-PRC-7 | Confirming or marking an order paid shows no plan-counter toast; the Orders page shows one counter line; only orders that do not count carry a plan tag | [e2e] 390px + 1440px |
| AC-PRC-8 | The plan helper returns the cheapest plan and bill for any 0–5,000 orders and 0–10 staff; results equal AC-PLAN-2 for the table 10, 15, 16, 150, 180, 250, 600, 700, 2,000, 3,000 orders in THB and IDR | [unit] |
| AC-PRC-9 | The helper never selects or changes a plan; picking a result only opens the normal upgrade screen | [e2e] |
| AC-PRC-10 | Every plan card shows staff seats and premium-template access as plain lines; only the owner's current plan carries "Current plan"; no card is styled as recommended unless the helper picked it | [e2e] |
| AC-PRC-11 | The upgrade screen shows today's pro-rated amount and the monthly price before Confirm; no charge or invoice is created until Confirm | [int] |
| AC-PRC-12 | A low-tech seller (real interview) can answer "Do my Shopee orders count?" and "What happens after 15?" from the plan page without help | [manual] Phase 2 interview task |

## What we're not doing

- Changing prices, tiers, limits, the overage price or cap, or the counting rules. Price reactions (PRC-4) are synthetic and go to the real interviews.
- A percentage-per-sale option (ning only; conflicts with "no cut of sales").
- Staff roles or permissions (hendra's "packers see orders only"); seats only. Roles belong with the omnichannel / order tooling later.
- A new micro tier or a cheaper Starter.
- Fixing prototype-only issues (demo box on the plan page, wrong "Current plan" label in the accessibility tree), except where AC-PRC-10 covers the real product.

## Open questions

1. **Founder decision: the seller word.** "Paid orders" (ออเดอร์ที่ชำระแล้ว / pesanan dibayar) vs "confirmed orders" vs plain "orders". "Paid" fits QR and transfer but not COD (counted at chat reconfirmation, before cash). Test 2–3 options in the real interviews.
2. **Founder decision: is Free ever charged?** This PRD assumes Free is never billed (our reading of AC-PLAN-6: after 15, matching stops, nothing is charged). Confirm, since the plan page must say it in words.
3. **Founder decision (pushes on the "Tiers" decision): staff on Starter.** Teams choose by seats, and Starter's 1 seat pushes a 4-staff shop (pete) to Pro regardless of orders. Keep, or raise Starter to 2? Evidence is 4 synthetic personas.
4. **Founder decision (pushes on the "Tiers" decision): Starter price for micro and small sellers.** 5 of 12 synthetic personas stay Free and call ฿390 / Rp149,000 expensive. Test the price and a lower anchor in the real interviews before any change.
5. Should the order-row tag show on every order (as AC-CNT-10 says today) or only on orders that do not count (this PRD)? Updating AC-CNT-10 needs sign-off.
6. Free over 15: is "you check QR payments yourself" a fair, understandable trade, or does it feel like a penalty to buyers? Check in the interviews.

## Rough effort

**S.** Copy in three languages, plan-page and Orders layout changes, removing toasts, and a small helper that reuses the existing AC-PLAN-2 bill formula; no billing, counting or payment logic changes.
