# Why we did it this way

Written 2026-12-23 from the founder's working sessions with Claude, 15 to 23 December. **The founder has not checked this page yet.** If something here surprises you, ask.

The [Decisions log](../../CLAUDE.md) says what was decided. This page adds the discussion behind it that was never written down. If the two disagree, the log wins.

## Payments: three ideas we looked at

**The problem.** The first prototype asked sellers to open an account with a payment company and paste a key. 8 of 12 AI personas stopped there. They expected to type a PromptPay number, or upload the QRIS picture they already use.

**"Can we do it like Shopify?"** Shopify signs sellers up itself, because it sits between the buyer's money and the seller. Copying that would put buyer money in an account we control. We ruled that out: we never hold money.

**What we chose, in steps:**

| Step | Who confirms the payment | Status |
|---|---|---|
| 1. Get paid directly | The seller, with help: an odd amount such as ฿450.37, and the buyer's slip next to it | Decided, shown in the prototype |
| 2. Slip check | A service reads the slip and asks the bank. Thailand first; for Indonesia, nobody has checked | Later |
| 3. Partner sub-accounts | The partner tells us | Later, needs written answers from partners |

**Known gap in step 1.** If the seller never taps "Mark as paid", we don't know the order was paid, so it doesn't count towards their plan. The suggested fix is to count an order after 7 days unless it was cancelled. This is still open: D13 in [decisions-pending.md](../product/decisions-pending.md).

## The 1% on the Free plan

- We started with "no cut of sales", because a cut looks like the marketplace fees sellers complain about.
- The panel was split. Ploy, Sekar and Pete were against a cut. Ning preferred "free, pay only when I sell".
- Claude suggested waiting and testing it in interviews. The founder chose to show it in the prototype now: Free pays 1%, paid plans pay 0%.
- It only works on payments that go through a partner. Transfers, slips and cash on delivery never pass through us.
- **Risk:** sellers may push buyers to transfer instead, to avoid the 1%.
- **Not known yet:** whether the partners accept individual sellers and let us take a fee. Stripe looks possible, and we found no such product at Midtrans. See D14 to D16.

## Pricing by number of orders

The founder asked for an honest check of this idea. The weak points are in [business-model.md](../strategy/business-model.md) section 1. The main one: we charge for the thing we are least sure of, which is whether sellers move orders to their own store at all.

## Publishing has no "Undo" button

A timed "Undo publish" was in the first spec. The founder removed it: people should keep editing and publish again, as in any what-you-see editor. Going back means restoring an old version.

## Templates and other shops' designs

The founder's rules for the study of real shops still apply to any new design work:

- A layout pattern counts only if at least 5 different sites use it.
- Never reuse a site's code, text, photos, logo, name, icons or paid fonts.
- Look at public pages only, at a normal pace. No sign-in, forms or purchases.
- If a site blocks us, skip it. Don't work around it.
- Screenshots of other shops stay on one laptop and are never committed.

## Sample photos

- The founder wanted sellers to see that the pictures are ours. So every sample product is called "Nalar" and is a 3D scene made with code, not a stock photo.
- Indonesian photos are done for all 24 templates. Thai stores still show the older pictures.
- When offered the Thai set next, the founder said to **develop the Indonesian version first** (2026-12-23). It isn't in the Decisions log. Ask whether it means only the photos or the whole product.

## The first landing page draft

The pictures in `reference/landing-page/` came from a teammate. We kept the look and the friendly "kamu" voice. The draft also promises stock syncing, a cash register and pay-per-module prices, which we are not building now. Details: [NOTES.md](../../reference/landing-page/NOTES.md). The newer page is in `landing/`.

## Why building started before the interviews

The plan was 15 interviews per country first. On 2026-12-23 the founder started Part 1, which has no cart and no payments. Part 2 still waits for about 15 interviews in total. That smaller round can change the product, but the go / no-go for a country still needs 15 in that country.

## AI personas are not evidence

The 12-persona study and the `/panel` skill are good for finding confusing screens. No real seller has been interviewed yet. Never quote persona numbers as market proof.
