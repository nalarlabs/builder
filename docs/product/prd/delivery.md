# PRD: Delivery rates

**Status: V1 scope set (founder decisions 2026-12-21). Based on synthetic feedback.**
**Synthetic feedback — confirm with real sellers.**

Refines [prd.md section 8, "User stories: delivery rates"](../prd.md) (US-DLV-1, AC-DLV-1 to AC-DLV-7). Where this file and section 8 differ, section 8 still stands until the founder decides the open questions below. Source: [findings, Delivery rates](../../research/synthetic-study/findings.md#delivery-rates).

## V1 scope (founder decisions, 2026-12-21)

Decided: decisions 12 and 15. Open question 1 is closed (per parcel is the default).

**V1**
- **Flat price per parcel** by default; per kg behind "Charge by weight instead". (1)
- **Free above an amount**, suggested from the store's prices. (5)
- Free-delivery text on the store reads the saved rule only. (6)
- Money fields show ฿ / Rp with separators. (7)
- No pre-picked shop city; Save always visible; helper text follows state. (4, 8)

**Later**
- Courier integration (live prices, labels, tracking).
- Up to 3 named options per zone; city / district zones. (2, 3)

## Problem

Sellers must set delivery before checkout can be turned on (AC-DLV-7), so this screen sits on the path to the first sale. Today's model, zones × "first kg + each extra kg", does not match how any of the 10 sellers who hit it actually charge:

- Small Thai sellers charge a **flat price per parcel** ("Bangkok 40, upcountry 60"), taken from the Flash drop-off price by parcel size, not weight.
- Local food sellers charge **by area** for same-day riders (Bekasi one price, East Jakarta another, neighbours pick up free).
- Larger sellers think **per courier** (Flash, J&T, Kerry; J&T vs JNE) and per island.

Everyone could type numbers into the boxes; few could say the result was what they charge. On top of that, the prototype **promised free shipping that was not set** and **matched zones by province instead of city**, so buyers saw wrong prices. For a seller, a wrong delivery price is money lost on every parcel.

## Evidence

- **DLV-1 · painful · TH 5 / ID 5** (ploy, ning, noi, nat, pete · dewi, fajar, hendra, nadia, sekar): per-kg zones do not match practice; 5 asked for courier choice (pete, nat, hendra, nadia, sekar). Jay and rina found per-kg fine. [findings](../../research/synthetic-study/findings.md#delivery-rates) · [ning](../../research/synthetic-study/sessions/ning.md) · [fajar](../../research/synthetic-study/sessions/fajar.md) · [pete](../../research/synthetic-study/sessions/pete.md)
  > "I don't think in kilos, my tops are 200 grams and Flash charges by the size of the bag." — ning
- **DLV-2 · painful, weak count · TH 1 / ID 1** (jay, dewi; both skeptics): shipping is a big share of cheap items (฿60 on ฿120; Rp15,000 on Rp25,000) and buyers compare with marketplace free-shipping vouchers. Pete (not counted in DLV-2) said the same of ฿40 on an ฿89 cable and would set "free above ~฿300, ฿20 below". [jay](../../research/synthetic-study/sessions/jay.md) · [dewi](../../research/synthetic-study/sessions/dewi.md) · [pete](../../research/synthetic-study/sessions/pete.md)
- **DLV-3 · minor · ID 5** (fajar, hendra, nadia, rina, sekar): price fields show raw digits (15000), no "Rp", no thousand separators; the page jumped while typing. [findings](../../research/synthetic-study/findings.md#delivery-rates)
- **Weak (1–2):** suggested ฿1,000 free-delivery threshold too high for cheap items (jay, ning); packaging fee for fragile goods (nat); weight per variant (hendra).
- **Prototype bugs:** store banner advertised free shipping before the setting was on, or a different threshold, and hendra was charged on a "free" order (6 personas); shop city defaults wrong and zones do not follow a city change (6); a Bekasi buyer got the Jakarta Timur rate because zones matched by province (fajar); "off by default" helper text stays after switching on (3); Save only at the very bottom (2). [findings](../../research/synthetic-study/findings.md#delivery-rates)
- **What worked:** all 12 found and set "Free delivery above" easily. Keep it.

## What to build

1. **Choose how you charge, per zone.** Two simple choices:
   - **Same price per parcel** (default): one price per zone, e.g. Bangkok ฿40.
   - **By weight**: first kg + each extra kg (today's model), behind "Charge by weight instead".
   Prefilled zone prices (AC-DLV-1) stay; only the per-kg fields move behind the second choice.
2. **Zones made of real places.** Each zone is a list of provinces, and optionally cities / districts (ID: kota/kabupaten; TH: amphoe for Bangkok and vicinity). The buyer's zone is found from the **most specific match first**: district or city, then province, then "rest of country". This fixes the Bekasi → Jakarta Timur error and lets a seller make "Bekasi same-day" and "East Jakarta" zones.
3. **Up to 3 named delivery options per zone, owner-set.** E.g. "J&T regular ฿40, 2–3 days" and "Flash ฿45, 1–2 days", or "GoSend same-day Rp15.000". Each has a name, a price (per parcel or by weight) and an estimate typed by the owner. The buyer picks one at checkout. No live courier prices, no labels (see "Not doing").
4. **Shop city drives the defaults.** Set-up asks the shop city (already in AC-DLV-1) with no pre-filled guess. Changing the city later asks "Update the suggested zones for [city]?" and never overwrites edited prices without a yes.
5. **Free-delivery threshold suggested from the seller's prices.** Suggest about 3× the store's median product price, rounded (a ฿120 jar → ฿350; not a fixed ฿1,000). Keep "Add ฿X more for free delivery" at checkout (AC-DLV-4). A flat price below the threshold is already possible with item 1.
6. **One source of truth for free-delivery text.** The announcement bar and any "free shipping" text on the store read from the saved rule. Rule off → no free-shipping text. Threshold changed → text updates on next publish. The owner cannot type a free-shipping promise that differs from the rule without a warning.
7. **Money fields that look like money.** Currency sign in the field (฿ / Rp), thousand separators as you type (Rp15.000, ฿1,000), numeric keypad on phones, no layout jump while typing.
8. **Small fixes:** helper text shows the current state ("On: free above ฿350"); Save is always visible (sticky bar) on phone and desktop; "Use default zones again" moves away from the zone list and its confirm says what will be lost.

## Acceptance criteria

| ID | Criterion | Test |
|---|---|---|
| AC-DLV-R1 | A new store's zones default to "Same price per parcel"; the per-kg fields are not shown until the owner taps "Charge by weight instead" | [e2e] 390px + 1440px |
| AC-DLV-R2 | Per parcel: delivery price = zone (or option) price, whatever the basket weight. By weight: AC-DLV-3 unchanged | [unit] |
| AC-DLV-R3 | Zone matching picks the most specific match: district/city, then province, then any "rest of country" zone. Table test includes Bekasi (Jawa Barat) with a Bekasi zone and a Jakarta Timur zone → Bekasi rate | [unit] |
| AC-DLV-R4 | A zone can hold 1–3 named options, each with name, price and estimate; checkout lists them with price and estimate, cheapest selected by default; order shows the chosen option name | [unit] + [e2e] |
| AC-DLV-R5 | Set-up shows no pre-selected shop city. Changing the city prompts before changing zones; with "No", zones and prices are unchanged | [e2e] |
| AC-DLV-R6 | Suggested free-delivery threshold = 3 × median active product price, rounded up to the nearest ฿50 / Rp10.000; with no products, falls back to ฿500 / Rp150.000 | [unit] |
| AC-DLV-R7 | With free delivery off, no page of the live store shows "free shipping / ส่งฟรี / gratis ongkir" from our templates; with it on, every such text shows the saved threshold. Order total matches the banner for a basket just above and just below the threshold | [e2e] |
| AC-DLV-R8 | Price fields show ฿ / Rp, format separators while typing (th-TH "1,000"; id-ID "15.000"), store the integer, and open the numeric keypad on phone | [unit] + [e2e] 390px |
| AC-DLV-R9 | Helper text under "Free delivery above" reflects the current state; Save stays visible without scrolling at 390px and 1440px | [e2e] |
| AC-DLV-R10 | A seller with a per-parcel price can complete the delivery task in set-up without opening any weight field (prototype re-test with 3 TH + 3 ID sellers) | [manual] |

## What we're not doing

- **Live courier prices, labels, booking or tracking.** Courier aggregator stays "later" per the Decisions log (`shipping.md` 7). Pete ranked labels and tracking above live prices; that is input for the aggregator work, not this PRD.
- **Parcel-size (S/M/L box) pricing.** Ning's Flash-by-size practice is covered by a flat price per parcel; box sizes wait for real-interview evidence.
- **Distance-based rider pricing** (km × rate for GoSend / Grab / Lalamove). Area zones cover fajar's case.
- **Paying for buyers' shipping or vouchers.** We never hold money; free shipping is the seller's own rule.
- **Weight per variant, packaging fees, tax.** Weak signal (1 persona each); no tax at MVP per Decisions log.

## Open questions

1. **Default to per-parcel instead of per-kg?** This changes AC-DLV-2 / AC-DLV-3 in prd.md section 8 from the default to an option. Not a Decisions-log conflict (that only says "owner-set rates"), but a change to the approved spec. *Founder decision.*
2. **Named courier options at launch?** They are still owner-set rates, so consistent with "courier aggregator later", but 5 personas will read them as "you support J&T". Ship names as free text, or a fixed list of couriers per country pack? *Founder decision.*
3. **District-level address data.** City/district matching needs a clean province → city → district list for TH (77 provinces, ~928 districts) and ID (38 provinces, ~514 kota/kabupaten), and the checkout must collect it. Pete saw only ~15 provinces in the prototype checkout. Which source, and do we ask district or derive it from the postcode?
4. **Is shipping cost a reason to stay on marketplaces?** DLV-2 comes from the two skeptics only. Ask real sellers what they charge on their cheapest item and whether "free above ฿X" is enough.
5. **Real interviews:** for 15 + 15 sellers, record how they price delivery today (flat / by size / by weight / by area / by courier) to confirm the per-parcel default.

## Rough effort

**M.** The pricing change, named options and money fields are small; matching by city/district needs address data for two countries, and the banner fix touches the storefront renderer.
