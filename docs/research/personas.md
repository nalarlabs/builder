# Personas and jobs-to-be-done

Phase 1 deliverable 5 of 7 (kickoff prompt, section 5). Written 2026-12-19 for the founders. Beachhead: **Thailand and Indonesia together** (approved at Checkpoint 1, 2026-12-19; `market.md` section 6 had recommended Thailand alone, and the founders changed it because the team can serve both; see CLAUDE.md Decisions log). One shared product with a country pack per market. Later: Malaysia.

How to read this document:
- **Fact** = a number or event from a source. Sources are tagged `[TH#]`, `[ID#]`, `[MY#]` (numbers from the country notes in `docs/research/notes/`), `[M#]` (numbers from `market.md`), and `[UX R#]` (recommendations in `editor-ux.md`). Full URLs and dates are in the Sources section.
- **Interpretation** = our reading of the facts. **Estimate** = arithmetic with assumptions shown. **unverified** = the researcher could not open a primary or reputable source.
- **These personas are composites built from desk research. No seller has been interviewed.** Names are fictional labels. Every behavior that is not cited is a hypothesis to test in the 15 seller interviews per country (Thailand and Indonesia) planned for Phase 2 (`market.md` section 7, `interview-kit.md`).

---

## 1. Bottom line

1. **Five personas across two countries.** Thailand: (A) Ploy, the repeat-purchase brand owner; (B) Ning, the chat-first LINE seller; (C) Khun Pete, the growing operator above the fee-relief cap. Indonesia (section 5b, shorter): (D) Sekar, the own-label brand owner; (E) Bu Rina, the WhatsApp and COD seller. A, B, D and E are the primary users; C is the best payer but the weakest fit for a design-led editor. Fit ranking comes from the segment analysis in `market.md` section 4d [M4d].
2. **All personas share one job: add a channel they own next to the marketplace, not leave it.** The evidence supports "own channel for buyers who already message me", not "migrate off Shopee". Thai sellers diversify to TikTok Shop and LINE, and we found no quantified evidence of small sellers moving to own websites [TH note Q4, Q18].
3. **The fee motive is real and large, but it is the reason to look, not the reason to stay.** Estimate: on a ฿300 order, mandatory marketplace fees are about 15% during the rollback and about 19-21% at the August 2026 peak, against about 1.65% plus VAT for a PromptPay payment [TH21]. The saving only exists when the buyer is already known; paid traffic to a new site is expensive [M223].
4. **Their top fears are "I'll break it", "it's too technical", and "buyers won't trust it".** The editor research backs the first two with documented failure points (mobile layouts that drift, changes that cannot be undone) [UX §4]. Trust is mainly about payment and chat, not about website polish (Interpretation).
5. **Success is a first order, not a published site.** For every persona the success moment is an order that arrives through the local chat app (LINE in Thailand, WhatsApp in Indonesia) with a local payment (PromptPay, QRIS or COD) and no marketplace fee. Publishing in under 15 minutes is a means to that (the 15-minute target is a kickoff-prompt example, not a researched figure).
6. **Timing is the strongest hook in Thailand.** Thailand's fee rollback runs from 1 December 2026 to 31 May 2027 and the regulator's freeze ends 27 February 2027 [TH1][TH11]. Sellers who just had six months of lower fees will feel the snap-back. Indonesia has no such cliff: its 50% service-fee discount for verified micro and small sellers started 25 Oct 2026 and has no announced end date in our notes [ID24], which lowers urgency for micro sellers and raises the weight of the repeat-buyer argument (Interpretation).
7. **Indonesia changes the channel, the payment and the price anchor; Malaysia (later) changes the language.** Indonesia is WhatsApp, COD and QRIS, phone-first, with price anchors about a third of Thai ones. Malaysia is WhatsApp order forms, English-friendly and desktop-heavy (section 6).
8. **Biggest gaps:** seller devices (phone or laptop) are unknown in all countries; willingness to pay has no survey anywhere; and Shopee catalog import feasibility was not researched for this document.

---

## 2. Who we are designing for, and who we are not

The tables in this section are Thailand. Indonesian facts are in section 5b and in the section 6a table.

**Market facts that frame the personas (Thailand)**

| Fact | Value | Source |
|---|---|---|
| Small sellers eligible for the fee rollback | About 1.2M (1.02M individuals, 180K companies); caps are 1.8M baht a year for individuals and 3.5M baht for companies, per platform | The Nation, 28 Oct 2026 [TH1]; Thai PBS, 2 Nov 2026 [TH12] |
| Operators naming fees their top problem | 96% of 500+ surveyed (H1 2026) | Posttoday, 14 May 2026 [TH13] |
| Reported total take rate; average SME net profit | 22-40% of sales; 2.3% | Posttoday, 14 May 2026 [TH13] |
| Online sales by channel, operators of all sizes and industries (2023) | Marketplaces 24.58%, own website or app 23.60%, social 22.25% | ETDA, 31 May 2024 [TH14] |
| Payment mix, B2C operators (2023) | Mobile or internet banking 68.12%; cash on delivery 7.92% | ETDA, 31 May 2024 [TH14] |
| LINE reach | 56M monthly users, 82.6% of internet users (Oct 2025 data) | DataReportal, 8 Nov 2025 [TH15] |
| Video-commerce sellers | 850K, up 175% year on year | e-Conomy SEA 2025 Thailand, Nov 2025 [TH2] |
| Tool price band sellers already pay | 390-890 baht a month (about US$12-27) | LnwShop, Tellsell, Page365, Shopify pricing pages [TH16][TH17][TH23][TH24] |

The ETDA channel split covers all firm sizes and eight industries, not small product sellers, so it is a ceiling signal, not a small-seller measurement [TH14].

**Segment fit (from `market.md` 4d [M4d])**

| Segment | Fit for our product | Persona |
|---|---|---|
| Brands with repeat-purchase products (beauty, skincare, supplements, fashion basics) | High | A: Ploy (TH), D: Sekar (ID) |
| Chat-first sellers with repeat buyers (LINE, Facebook) | High for a chat-order store, low for a classic website | B: Ning (TH), E: Bu Rina (ID) |
| Growing sellers above fee exemptions | Medium | C: Khun Pete (TH only) |
| Micro and casual sellers | Low: protected by relief, low order values, many quit instead | Not a persona |
| TikTok and live sellers | Low: checkout happens in the app | Not a persona |

We do not design for the last two. That is a choice to revisit after interviews, not a finding about the people.

---

## 3. Persona A (Thailand): Ploy, the repeat-purchase brand owner

**One line:** "I made my own brand. The marketplace owns my customers, and now it takes a quarter of every sale."

| | |
|---|---|
| Business (Interpretation, composite) | Own-label skincare, supplements or fashion basics. Sells on Shopee and TikTok Shop, possibly Lazada. A few hundred orders a month. Owner plus one to three helpers. Likely a registered business |
| Today's channels | Marketplaces for discovery, a LINE Official Account and Facebook or Instagram for repeat buyers (Interpretation) |
| Fee exposure | A fashion or beauty seller faces mandatory fees of about 19-21% at the August 2026 peak, 25-29% if she joins the free-shipping program (Estimate by the country researcher; assumptions in [TH note Q2]). Cheap beauty and FMCG categories sit in a similar range [TH3][TH8] |
| Evidence she exists | THECA advised brands in September 2025 to build first-party data through websites, apps and LINE [TH6]. A MarketingOops 2025 trend report reportedly says 57% of Thai brands plan to invest in their own platforms (primary not opened; **unverified**) [TH32]. In Indonesia, fashion brands M231 and Mayoutfit steer buyers to their own sites with discounts [ID17] |
| Device (Interpretation, unverified) | Phone for daily work. Laptop for catalog and photo work |
| Tools she pays for today | Probably a marketplace seller app, LINE OA, a chat tool. LINE-based builders and Thai suites sell at 390-890 baht a month [TH16][TH24] |

### Jobs to be done

| # | Job (when... I want... so I can...) | Type | Evidence |
|---|---|---|---|
| A1 | When a customer buys my cream a second time, I want that order to come to my own store so I keep the margin and the customer's contact | Functional | Repeat purchase avoids the paid-traffic problem [M4d][M223] |
| A2 | When someone sees my brand on TikTok or Instagram, I want one link that looks like my brand, not like a marketplace listing | Functional, brand | Brands push buyers to own sites [ID17][TH6] |
| A3 | When I send a LINE broadcast, I want the product link to open a store that takes PromptPay and ships by the courier I choose | Functional | LINE is the habit; PromptPay QR is default; courier aggregator API exists [TH15][TH21][TH22] |
| A4 | When the platform changes its fees again, I want my sales not to depend only on one rule I do not control | Emotional, control | Ten Shopee increases since 2022 [TH11]; 65% complain of forced logistics [TH13] |
| A5 | When a buyer wonders if I am genuine, I want to prove I am a real brand with reviews, a marketplace shop link and a LINE contact | Social, trust | Marketplace badges are used as genuineness signals [TH30]; trust likely runs through LINE and Facebook (Interpretation) |

### Fears

| Fear | Why it is plausible | Design answer (see `editor-ux.md`) |
|---|---|---|
| "I'll break my store and lose orders" | Free-form mobile layouts drift; undo is lost on save in competing editors; Shopify saves the live theme directly [UX §4] | One layout that adapts by itself, autosaved draft, separate Publish, unlimited undo, restore points [UX R7, R8, R9, R10] |
| "It will look cheap next to my brand" | She cares about brand more than any other persona (Interpretation) | Template presets and color schemes that cannot clash; font pairs [UX R6] |
| "Buyers won't trust a store they have never heard of" | Shoppers default to marketplace trust; Indonesian sellers report the same [ID18] | Show the marketplace shop link and reviews on the store; LINE contact on every page (Interpretation) |
| "I'll do the work and get no traffic" | Meta ads cost about US$4-45 per first order at SEA basket sizes (Estimate by a vendor agency, low confidence) [M223] | Position the store for existing buyers first; do not promise discovery |
| "Moving my catalog will take a week" | Re-entering products is the classic cost (Interpretation) | Product import from the marketplace is in the onboarding recommendation [UX R12]; feasibility **not researched here** |

### Success moments

1. **The first look.** She answers a few chat-style questions and sees three designs of her own products within minutes [UX R12]. The Phase 2 test target is a first published store in under 15 minutes (kickoff-prompt example).
2. **The phone check.** She opens the preview on her own phone and it looks the same as the editor (product principle 2).
3. **The first own-channel order.** A repeat buyer pays by PromptPay QR from a LINE link. Estimate: on a 300 baht order, mandatory marketplace fees are about 46 baht during the rollback (15.3%) and about 5 baht in PromptPay costs (1.65%, plus VAT). That excludes ads, program fees, shipping subsidies and the cost of reaching the buyer in the first place.
4. **The fee check.** She enters last month's marketplace statement and sees what her real take rate was. This idea comes from the interview incentive plan in `market.md` 7c [M7c].
5. **The snap-back.** In June 2027, when relief ends, a share of her orders already runs through her own store.

---

## 4. Persona B (Thailand): Ning, the chat-first LINE seller

**One line:** "My customers already talk to me on LINE. I just want it to stop being copy and paste."

| | |
|---|---|
| Business (Interpretation, composite) | Clothing, accessories or home goods. Stall or shophouse, possibly in a wholesale market. Solo or with family. About 30-150 orders a month across channels. Often an individual, not a company (1.02M of the 1.2M eligible sellers are individuals [TH1]) |
| Today's channels | A marketplace for volume. LINE chats and Facebook live for regulars. Orders taken as messages, payment by transfer and a photo of the slip |
| Fee exposure | A Bobae clothing seller told Thai PBS that on a 180 baht sale about 60 baht goes to fees and she keeps about 20 baht. A Pratunam seller absorbs the loss and has cut platform promotions [TH10] |
| Behavior (fact) | Mobile or internet banking is 68.12% of B2C payments; cash on delivery is 7.92% [TH14]. Page365 sells fake-slip detection, which shows slip fraud is a real concern [TH17] |
| Behavior (Interpretation) | Phone is the main tool. Typing orders into a spreadsheet at night. Does not think of herself as having a "website" |
| Evidence a catalog plus LINE works | An agency suggests a catalog site plus LINE ordering as the lowest-cost own channel [TH31]. LINE MyShop takes orders inside LINE with a 3.21% payment fee [TH18]. Tellsell runs its store through LINE [TH24] |

### Jobs to be done

| # | Job | Type | Evidence |
|---|---|---|---|
| B1 | When a regular asks "what's new?", I want to send one link with photos, sizes and prices, not 12 pictures | Functional | Chat commerce is entrenched [TH15][TH31] |
| B2 | When someone orders, I want the cart to arrive as one clean message in LINE with name, address and total, not typed by hand | Functional | Integration across steps is the named pain in tool reviews [M4d] |
| B3 | When someone pays, I want a PromptPay QR with the exact amount and a way to know it is real | Functional | Amount-filled QR is on Tellsell's free plan [TH24]; fake-slip risk [TH17] |
| B4 | When I ship, I want a courier label without re-typing the address | Functional | SHIPPOP aggregates 11 carriers by API, COD from 2% [TH22] |
| B5 | When fees take most of my profit on a cheap item, I want somewhere to sell the same item without the cut | Emotional, relief | [TH10] |
| B6 | When I add a new item, I want to do it from my phone while I am at the stall | Functional | Phone-first is likely but **unverified** [TH note Q9] |

### Fears

| Fear | Why it is plausible | Design answer |
|---|---|---|
| "It's too technical. I'm not a computer person" | ETDA 2023: operators cite lack of skilled staff, unclear use cases and complexity as barriers to new tools (AI context) [TH14]. In Indonesia, sellers expect even a fee-discount sign-up to be "ribet" (complicated) [ID26] | Setup as a chat-style conversation in Thai; no jargon; short in-editor tips in her language [UX R12, R14] |
| "I'll press something and my shop disappears" | Same as Ploy, higher stakes: no one else can fix it | Content-only editing on phone, with undo and one-tap restore [UX R8, R9, R13] |
| "Customers will not pay a stranger's website" | Thai shoppers trust direct transfer through LINE with a known seller (Interpretation, [TH note Q12]) | Keep the conversation in LINE: store link in, order message out, payment by QR she recognizes |
| "Another monthly bill" | Margins are thin (2.3% average net profit) [TH13]; the established tool band is 390-890 baht a month [TH16][TH24] | A free tier or per-order pricing option to test; no research yet on what works (gap) |
| "LINE changes things on me" | LINE VOOM shut down in Thailand on 28 September 2026 (search snippet, **unverified**) [TH note S6] | Do not depend on one LINE surface; store link works anywhere |

### Success moments

1. **The catalog link.** Her first link sent to a regular shows photos and prices on her own phone.
2. **The first order that needs no typing.** A message lands in LINE with everything filled in.
3. **The first QR payment she did not chase.** The amount is correct and she can tell it was paid.
4. **The Sunday evening.** She sees the week's orders in one list, not in five chat windows (Interpretation).
5. **The fee gap.** She compares one item sold on both channels and sees what she kept.

---

## 5. Persona C (Thailand): Khun Pete, the growing marketplace operator

**One line:** "I'm over the cap, so I got no relief. I need a channel with no per-order fees and sync with what I already run."

| | |
|---|---|
| Business (Interpretation, composite) | Reseller or small brand with 2-5 staff and a few hundred to a few thousand orders a month. Above the rollback caps of 1.8M baht (individual) or 3.5M baht (company) per platform, so no mandatory-fee relief [TH1][TH12]. A seller below the caps on one platform and above on another is possible (caps are per platform) |
| Today's channels | Shopee, Lazada and TikTok Shop, plus a spreadsheet or order tool (Interpretation). May already have a LnwShop or Shopify store |
| Fee and cost exposure | Mandatory fees about 19-21% at the August 2026 peak, 25-29% with programs (Estimate [TH note Q2]). 58% cite restricted visibility unless they pay for ads; 74% cite unfair refund decisions; 65% cite forced logistics [TH13]. Courier surcharge of 3 baht a parcel from April 2026 is about 9,000 baht a month at 100 parcels a day [TH28] |
| Voice | The SME federation president called the rollback short-term help, not a fix [TH34] |
| Tools he already pays for (fact) | LnwShop with marketplace sync (242-890 baht a month), Shopify (790 baht a month), MakeWebEasy, Page365 (799-5,999 baht a month) [TH16][TH23][TH17][TH20] |
| Evidence he exists | Not directly measured. Inferred from the 100-order threshold that appears in fee rules (Malaysia) and from growers paying the most per-order fees [M4d]. Thai-specific size: **unknown** |

### Jobs to be done

| # | Job | Type | Evidence |
|---|---|---|---|
| C1 | When fees stack up, I want a second channel with predictable costs (payment fee only) so one platform cannot set my margin | Functional | [TH13][TH21] |
| C2 | When I list a product, I want to enter it once and see it on every channel | Functional | LnwShop already syncs marketplaces [TH16]; this overlaps the later omnichannel product, so keep it out of v1 scope (CLAUDE.md) |
| C3 | When a platform forces its courier, I want to choose my own and print labels | Functional | 65% complain of forced logistics [TH13]; a TCC draft would let sellers use other carriers [TH33] |
| C4 | When my staff edits the store, I want them unable to break it | Functional, risk | [UX R5] content-only role idea [UX §3] |
| C5 | When I look at my accounts, I want one place that shows what sold where | Functional | Not evidenced for Thailand; omnichannel territory (gap) |

### Fears

| Fear | Why it is plausible | Design answer |
|---|---|---|
| "Another tool that does half of what I need" | Competitors already offer marketplace sync [TH16] | Be clear on what v1 does; shared product, order and customer data so omnichannel can plug in later (CLAUDE.md) |
| "My staff will break it" | Shared logins and mixed skills (Interpretation) | Content-only roles; versions; restore [UX R9] |
| "I'll lose search rank or my marketplace standing" | Sellers report shadow-bans when they skip ads or campaigns [TH13]; platforms restrict steering buyers off-platform [M123] | Never push him to link out aggressively; position as a channel for existing buyers |
| "Setup will take staff time I do not have" | Interpretation | Import, preset themes, a short checklist |

### Success moments

1. **The comparison.** He sees one month of marketplace fees next to what the same orders would cost in his own store.
2. **Staff edit without calling him.** A helper updates prices and banners and nothing breaks.
3. **Courier freedom.** A label prints from the order, using the courier he picked.
4. **The snap-back is a non-event.** When the rollback ends in June 2027, he has already moved his repeat buyers.

**Caution on this persona.** He pays most and cares least about design. If interviews show he wants inventory sync more than a good-looking store, he belongs to the later omnichannel product, not to this one.

---

## 5b. Indonesian personas D and E (shorter)

Sources: `notes/country-id.md` [ID#], `notes/payments-methods-id-ph.md` [PM-S#], `notes/competitors-id.md` [CI-S#]. Scope note: the country note rates Indonesia "MODERATE". Small sellers diversify mostly to WhatsApp, live selling and offline, and own sites are mainly a brand move [ID note F]. The winning wedge is "own your repeat customers", not "leave Shopee". Both personas below are composites; no seller has been interviewed.

### Persona D: Sekar, the own-label brand owner

**One line:** "Every month the marketplace takes a bigger cut. I want my own link for the buyers who already know my brand."

| | |
|---|---|
| Profile (Interpretation, composite) | Own-label fashion or beauty. Sells on TikTok Shop, Tokopedia and Shopee, promotes on Instagram. Owner plus a few helpers. Phone-first; laptop use for photos and catalog is **unverified** [ID note C9] |
| Fee exposure | An opt-in fashion seller on Shopee gives up about 21% before ads and about 26% with ads, against roughly 12-14% in 2023 (Estimate by the country researcher, Rp100k order) [ID note A2]. TikTok Shop beauty is about 26-28% before ads [ID note A2][ID7] |
| Evidence she exists | Fashion brands M231 and Mayoutfit steer buyers to official sites with discounts [ID17][ID15] |
| Tools today | Local checkout and landing-page tools at Rp75k-499k a month [ID44][ID45]; Scalev has a free plan [ID47]; none is design-led (Interpretation) [ID note E17] |

**Jobs to be done**
- D1. When a repeat buyer wants my product again, I want them to order from my own store so I keep the margin and their contact [ID17].
- D2. When someone sees my brand on TikTok or Instagram, I want one link that looks like my brand, not a marketplace listing (Interpretation).
- D3. When a buyer pays, I want QRIS or a virtual account that confirms itself, so I stop checking transfers by hand [PM-S46].
- D4. When platforms change fees again, I want sales that do not depend on one rule [ID15][ID16].

**Fears**
- "It will look cheap next to my brand" (Interpretation).
- "Buyers trust Shopee and its vouchers, not my site" [ID18].
- "I will do the work and get no traffic" (Interpretation; same traffic risk as Ploy [M223]).

**Success moments**
1. She sees three designs of her own products in minutes and checks them on her phone.
2. A repeat buyer pays by QRIS from her Instagram or WhatsApp link, with no marketplace fee. Estimate: QRIS through a gateway costs about 0.7%, against the 21-26% above [ID40][ID note A2].
3. She compares one month of marketplace statements with the same orders on her own store (idea from `market.md` 7c [M7c]).

### Persona E: Bu Rina, the WhatsApp and COD seller

**One line:** "My customers already ask me on WhatsApp. I want orders to stop being typed by hand, and COD to stop coming back."

| | |
|---|---|
| Profile (Interpretation, composite) | Reseller or small maker (clothes, food, home goods). Solo or family. Marketplace for volume, WhatsApp groups and Instagram for regulars. Most customers still order by WhatsApp or phone, as a Palembang fruit seller says [ID26]. Phone is her only tool (Interpretation; **unverified**) |
| Payment and risk | Small online businesses mostly take cash or COD: about 75% (BPS 2024, via GoodStats) [PM-S44]. A logistics aggregator reports about a quarter of its COD orders involve prank or non-serious buyers (vendor claim, no method given) [PM-S49]. A failed COD costs about Rp5,000 each way [ID14] |
| Fee exposure | A Mojok essay describes about Rp2,000 left on a Rp20,000 item after fees; she stays because Shopee has the buyers and vouchers [ID18]. She may qualify for the 50% service-fee discount, and some sellers have not heard of it [ID24][ID26] |
| Price anchor | Berdu from Rp75k (about US$4), OrderOnline from Rp149k (about US$8). Hard to charge US$15 or more [ID44][ID45] |

**Jobs to be done**
- E1. When a regular asks "what is new?", I want to send one catalog link instead of many photos (Interpretation, same as B1).
- E2. When someone orders, I want the cart to reach my WhatsApp as one clean message with name, address and total (Interpretation).
- E3. When a buyer chooses COD, I want to reconfirm the order on WhatsApp first, to cut fake orders [PM-S49].
- E4. When I ship, I want a courier and COD label without retyping the address; Biteship and KiriminAja offer this by API [ID50][ID51].

**Fears**
- "It is ribet (complicated)" [ID26].
- "A stranger's site will not get paid or trusted"; buyers default to marketplace trust, and COD, QRIS and WhatsApp contact are the trust builders [ID note D12].
- "Another monthly bill": local tools are free or cheap, and per-order models are common [ID note C10].

**Success moments**
1. Her first catalog link opens on her own phone and shows photos and prices.
2. An order arrives in WhatsApp fully filled in, and a COD order is reconfirmed before she ships.
3. A QRIS payment confirms itself without a screenshot (QRIS is 0% MDR for micro merchants up to Rp500k at the licensed provider; a gateway charges about 0.7%) [ID38][ID40][PM-S7]. Whether a seller can keep the 0% route with automatic confirmation is **unverified** [PM note, QRIS section].

---

## 6. How the personas differ in the next countries

Thailand and Indonesia are now the joint beachhead. Fit rankings are from `market.md` [M5, M6]. Malaysia stays a later market and is shown for planning only; Vietnam, the Philippines and Singapore stay out of scope. The Indonesian column is the main design brief for personas D and E (section 5b).

### 6a. Country comparison table

| Dimension | Thailand (beachhead 1) | Indonesia (beachhead 2) | Malaysia (later) |
|---|---|---|---|
| Main chat channel | LINE, 56M monthly users [TH15] | WhatsApp; 95.33% of e-commerce businesses sell through instant messaging (BPS 2023) [M4] | WhatsApp plus order forms and sales pages (OnPay 72,023 users, Orderla 21,000+ merchants, both vendor claims) [MY51][MY50] |
| Language | Thai UI and Thai typography are mandatory (EF rank 107) [TH25] | Bahasa Indonesia mandatory (EF 469, rank 73) [ID37] | English usable (EF rank 23); Malay first for micro-sellers; Simplified Chinese soon after (researcher recommendation) [MY43][MY51] |
| Device (all unverified for sellers) | Phone-first likely [TH note Q9] | Every seller story is phone-based; design mobile as primary [ID note C9] | Web traffic 50.14% mobile, 48.59% desktop, so laptops are common; still has mobile admin apps [MY42][MY50] |
| Payment habit | PromptPay QR and bank transfer; COD 7.92% [TH14] | QRIS (0% for micro merchants up to Rp500k; Midtrans QRIS 0.7%); COD with failures costing about Rp5,000 each way [ID38][ID40][ID14] | FPX and DuitNow; CHIP FPX RM1.00 and QR 1.0%; COD supported by EasyParcel [MY53][MY56] |
| Trust anchor | Transfer via LINE chat with known seller (Interpretation) | Buyers default to the marketplace for vouchers and free shipping; COD, QRIS and WhatsApp contact build trust (Interpretation) [ID18] | FPX and DuitNow familiarity (Interpretation); shopper data **unverified** [MY note Q12] |
| Price anchors for tools | 390-890 baht (US$12-27) [TH16][TH24] | Berdu Rp75k (US$4.1); OrderOnline Rp149k (US$8.1); Shopify Rp445k (US$24) [ID44][ID45][ID41] | Orderla RM30 (US$7.2); OnPay RM33-72 (US$8-17); Shopify RM89-99; EasyStore RM139-249 [MY50][MY51][MY47][MY48] |
| Relief that reduces urgency | Rollback to 31 May 2027 for eligible sellers [TH1] | At least 50% off service fees for verified micro and small sellers from 25 Oct 2026; some Palembang sellers had not heard of it [ID24][ID26] | RM0.50 per-order fee waived under 100 orders a month [MY8] |
| Registration | DBD e-commerce registration needed for the rollback [TH12]; informal share **unverified** | NIB via OSS; individuals can verify with a national ID on Shopee [ID note D15] | SSM sole proprietorship RM30 a year [MY46] |

### 6b. What changes for each persona

| Persona | Indonesia (see 5b) | Malaysia (later) |
|---|---|---|
| **A: Brand owner** | Now persona D (Sekar). Same job. Brands already push buyers to own sites [ID17]. Needs Bahasa templates, QRIS and COD at checkout. The 50% fee discount may lower urgency for micro and small brands [ID24] | Same job but in English or Malay. Buyers pay by FPX or DuitNow QR. Willing to pay more: growing brands already pay RM139-259 [MY48][MY47] |
| **B: Chat-first seller** | Now persona E (Bu Rina). Likely the largest persona: a WhatsApp seller with COD. Chat-order store fits; checkout must hand off to WhatsApp and book a courier with COD (Biteship, KiriminAja) [ID50][ID51]. Price anchor is the lowest, so this persona is hard to monetize at US$15+ [ID44][ID45] | Closest to an Orderla or OnPay user. "Order form plus WhatsApp" is already a habit and they pay RM30-100 a month [MY50][MY51]. The new product must beat an order form, not a catalog site |
| **C: Growing operator** | Likely larger group in absolute terms because of market size (US$85B in 2026 estimate [ID33]). Watch the 0.5% income-tax withholding that started 1 Oct 2026 (individuals up to Rp500M can opt out) [ID28] | The 100-orders-a-month line from the RM0.50 waiver is the natural definition of this persona [MY8]. EasyStore and Shopify already serve them [MY47][MY48] |

### 6c. Implications for product architecture (Interpretation)

- **Locale is a data decision, not a translation.** Chat channel (LINE in Thailand, WhatsApp in Indonesia), payment methods (PromptPay in Thailand; QRIS, virtual accounts and COD in Indonesia) and courier aggregators differ by country. That is the "country pack": checkout and "contact" blocks are country-driven from day 1 (CLAUDE.md principle 5).
- **Phone editing matters most in Indonesia** and probably Thailand. Malaysia (later) is likelier to use a laptop. The editor-UX plan (content edits, reorder and hide on phone) fits all three [UX §6].
- **Pricing will differ by persona and country.** Indonesian anchors are about a third of Thai ones, so one flat price needs a separate THB and IDR price point and a free tier. No survey backs any price (gap).

Not covered in this document: Vietnam, the Philippines and Singapore (not in scope now). `market.md` recommends not entering them now [M6].

---

## 7. How to use these personas

1. **PRD and roadmap.** Use A, B, D and E as the primary users of v1; keep C as a secondary persona and watch for omnichannel pull.
2. **Interviews.** Add three persona questions to the `market.md` 7a guide: where do you take repeat orders today, what happens when someone orders in LINE, and what stops you from trusting a new store link. Decision thresholds already exist and apply per country (15 interviews each): fewer than 4 of 15 sellers with 10% or more of orders off-marketplace, or fewer than 3 of 15 paying 390 baht or more for tools, should change the beachhead [M6].
3. **Phase 2 prototype tests.** Run the editor tasks from `editor-ux.md` with 5-8 sellers per beachhead country, recruiting at least two chat-first (Ning or Bu Rina type) and two brand-owner (Ploy or Sekar type) owners in each.

---

## 8. Gaps and unverified items

| Gap | Why it matters |
|---|---|
| No seller interviews (15 per country planned) | All persona behaviors beyond the cited facts are hypotheses |
| No Thai or Indonesian data on seller devices (phone or laptop) | Decides the phone editor's priority [UX §6] |
| No quantified small-seller move to own websites in any country [M4a] | Core thesis risk; personas are built for "channel next to the marketplace" |
| Willingness to pay: only price lists, no survey [M3c] | Pricing for Ning and Bu Rina in particular |
| Whether an individual can use DOKU Personal or Midtrans with auto-confirmed QRIS and virtual accounts (DOKU Personal is reported to accept individuals, with limits before verification [PAY GI-S12]; Midtrans individual sign-up is **unverified**) | Could block Bu Rina's checkout |
| Share of Indonesian small sellers who use COD vs transfer vs QRIS (BPS 2024 proxy only [PM-S44]) | Sets how much COD risk control the MVP needs |
| Whether an individual (no company) can open a PromptPay or card gateway account in Thailand | Could block Ning's checkout [TH note Q13] |
| Shopee catalog import feasibility | Success moment A1 depends on it; not researched in this document |
| Thailand's count of persona C-type operators | No size estimate |
| LINE channel stability (LINE VOOM shutdown is a snippet only) | Affects the Ning design |
| Seller voices from Pantip and Facebook groups | The 8-9K-member operator group was not found [TH note gap 8] |
| The 57% of Thai brands investing in own platforms figure | Primary not opened [TH32] |

---

## 9. Sources

Source numbers keep the numbering of the note they come from.

**Thailand, `notes/country-th.md` (researched 2026-12-15)**
- [TH1] The Nation Thailand, "Thai Commerce Ministry joins 3 e-commerce platforms to cut SME fees", 28 Oct 2026. https://www.nationthailand.com/business/economy/40072839
- [TH2] Google, Temasek, Bain, e-Conomy SEA 2025, Thailand, Nov 2025. https://services.google.com/fh/files/misc/thailand_e_conomy_sea_2025_report.pdf
- [TH3] Cube Asia, Shopee Take-Rate Tracker, updated 1 Nov 2026. https://cube.asia/shopee-take-rate-tracker/
- [TH6] Chiang Rai Times, "E-commerce platforms raise fees", 30 Sep 2025. https://www.chiangraitimes.com/business/e-commerce-platforms-raise-fees/
- [TH8] FlowAccount blog, fee update 2026, updated 10 Aug 2026. https://flowaccount.com/blog/commission-fees-ecommerce-shopee-lazada-tiktok/
- [TH10] Thai PBS, "ผู้ค้าสะเทือน 'ช้อปปี้' ปรับค่าธรรมเนียม 1-2%", 8 Jul 2026. https://www.thaipbs.or.th/news/content/508035
- [TH11] Positioning Magazine, 30 Oct 2026. https://positioningmag.com/digital/116741
- [TH12] Thai PBS, "พาณิชย์เปิดเกณฑ์ลดค่า GP ร้านค้าออนไลน์", 2 Nov 2026. https://www.thaipbs.or.th/news/content/572014
- [TH13] Posttoday (Smart SME), THECA survey of 500+ operators, 14 May 2026. https://www.posttoday.com/smart-sme/742381
- [TH14] ETDA, Value of e-Commerce Survey 2023, 31 May 2024. https://www.etda.or.th/th/pr-news/Dgt_ecom_survey2024.aspx
- [TH15] DataReportal, Digital 2026: Thailand, 8 Nov 2025. https://datareportal.com/reports/digital-2026-thailand
- [TH16] LnwShop pricing, accessed 2026-12-15. https://www.lnwshop.com/pricing
- [TH17] Page365 pricing, accessed 2026-12-15. https://www.page365.net/pricing
- [TH18] Tellsell guide, "LINE MyShop vs own website", 13 Oct 2026. https://tellsell.app/guides/line-myshop-vs-own-website/
- [TH20] MakeWebEasy package page, accessed 2026-12-15. https://www.makewebeasy.com/en/website-package
- [TH21] Omise (Opn) Thailand pricing, accessed 2026-12-15. https://www.omise.co/en/pricing/thailand
- [TH22] SHIPPOP, accessed 2026-12-15. https://www.shippop.com/
- [TH23] Shopify Thailand pricing, accessed 2026-12-15. https://www.shopify.com/th/pricing
- [TH24] Tellsell homepage and pricing, accessed 2026-12-15. https://tellsell.app/
- [TH25] EF English Proficiency Index, Thailand, accessed 2026-12-15. https://www.ef.com/wwen/epi/regions/asia/thailand/
- [TH28] Thairath English, courier surcharge, 1 Apr 2026. https://en.thairath.co.th/money/economics/thai_economics/2923907
- [TH30] Thairath English (Scoop), platform fee breakdown, 3 Jul 2026. https://en.thairath.co.th/scoop/interview/2943825
- [TH31] Southern Whale blog, 7 Aug 2026 (agency content). https://southernwhale.com/blog/sell-online-thailand-guide/
- [TH32] Content Shifu, 23 Apr 2026, citing MarketingOops 2025 (unverified). https://contentshifu.com/blog/marketplace-vs-owned-website-ecommerce/
- [TH33] Thai PBS Policy Watch, TCC draft, 12 Nov 2026. https://policywatch.thaipbs.or.th/article/economy-316
- [TH34] Pattaya Mail, 2 Nov 2026. https://www.pattayamail.com/?p=570521
- [TH note S6] Marketing Oops, LINE VOOM Thailand shutdown 28 Sep 2026 (snippet only). https://www.marketingoops.com/news/line-voom-thailand-shutdown/

**Indonesia, `notes/country-id.md` (researched 2026-12-15)**
- [ID7] CNBC Indonesia, 18 May 2026. https://www.cnbcindonesia.com/tech/20260518132932-37-735586/komisi-tiktok-shop-naik-potongan-ke-penjual-bisa-naik-16-kali-lipat
- [ID14] Katadata, 13 May 2026. https://katadata.co.id/amp/digital/e-commerce/6a0448d937533/biaya-di-marketplace-bisa-tembus-30-seller-umkm-keluhkan-margin-kian-tipis
- [ID15] Beritasatu, 15 May 2026. https://www.beritasatu.com/ekonomi/2994234/seller-ramai-ramai-kabur-aja-dulu-dari-marketplace-ngaku-tercekik
- [ID16] Beritasatu, 17 May 2026. https://www.beritasatu.com/ekonomi/2994737/seller-mulai-tinggalkan-marketplace-potongan-biaya-dinilai-mencekik
- [ID17] digitalMamaID, 22 May 2026. https://digitalmama.id/2026/05/biaya-admin-marketplace-naik-banyak-brand-mulai-pindah-ke-website-sendiri/
- [ID18] Mojok Terminal, 26 Jun 2025. https://mojok.co/terminal/seller-shopee-frustrasi-dengan-tekanan-biaya-admin-yang-mencekik/amp/
- [ID24] ANTARA, 16 Oct 2026. https://www.antaranews.com/berita/5792173/umkm-dapat-potongan-biaya-marketplace-50-persen-mulai-25-oktober
- [ID26] Sumatera Ekspres, 1 Nov 2026. https://sumateraekspres.bacakoran.co/berita-utama/read/126194/banyak-pelaku-umk-belum-tahu-diskon-biaya-admin-marketplace-50-persen-mulai-25-oktober-2026
- [ID28] Directorate General of Taxes, accessed 2026-12-15. https://pajak.go.id/id/tentang-pajak/marketplace
- [ID33] e-Conomy SEA 2026 Indonesia, late 2026. https://services.google.com/fh/files/misc/indonesia_e_conomy_sea_2026_report.pdf
- [ID37] EF EPI Indonesia, accessed 2026-12-15. https://www.ef.com/wwen/epi/regions/asia/indonesia/
- [ID38] Bank Indonesia, QRIS, accessed 2026-12-15. https://www.bi.go.id/id/fungsi-utama/sistem-pembayaran/ritel/kanal-layanan/qris/default.aspx
- [ID40] Midtrans pricing, accessed 2026-12-15. https://midtrans.com/id/pricing
- [ID41] Shopify Indonesia pricing, accessed 2026-12-15. https://www.shopify.com/id/pricing
- [ID44] Berdu pricing, accessed 2026-12-15. https://berdu.id/harga
- [ID45] OrderOnline.id pricing, accessed 2026-12-15. https://orderonline.id/harga
- [ID47] Scalev, accessed 2026-12-15. https://scalev.id/
- [ID50] Biteship, accessed 2026-12-15. https://biteship.com/id
- [ID51] KiriminAja, accessed 2026-12-15. https://kiriminaja.com/
- [ID note A2, C9, C10, D12, E17, F] same note, sections A2 (take-rate estimate), C9 (devices), C10 (tool prices), D12 (trust), E17 (competitors), F (verdict)

**Indonesia payments, `notes/payments-methods-id-ph.md` (researched 2026-12-16) and `payments.md`**
- [PM-S7] Bank Indonesia, QRIS MDR, 13 Oct 2026. https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/mdr-QRIS.aspx
- [PM-S44] GoodStats, 13 Dec 2025, citing BPS Statistik E-Commerce 2024. https://data.goodstats.id/statistic/metode-pembayaran-tunai-dominasi-transaksi-e-commerce-2024-smjEM
- [PM-S46] JPNN, 11 Jun 2026 (GoPay Merchant "Tagih via QRIS"). https://www.jpnn.com/news/gopay-merchant-hadirkan-fitur-tagih-via-qris-penjual-kini-makin-praktis-terima-pembayaran
- [PM-S49] Metro TV News, 5 Sep 2025 (Lincah.id COD claim). https://www.metrotvnews.com/read/NgxCDwpR-90-transaksi-di-pakai-sistem-cod-tapi-banyak-yang-iseng
- [PAY GI-S12] DOKU docs, business account activation, accessed 2026-12-16 (as cited in `payments.md`). https://docs.doku.com/get-started/activate-business/business-account
- [PM note, QRIS section] `notes/payments-methods-id-ph.md`, QRIS and own-merchant-account discussion.

**Malaysia, `notes/country-my.md` (researched 2026-12-15)**
- [MY8] Lowyat.NET, 17 Jul 2025. https://www.lowyat.net/2025/359809/shopee-no-platform-support-fee-for-sellers-with-fewer-than-100-orders-a-month/
- [MY42] StatCounter, Malaysia, Nov 2026 data, accessed 2026-12-15. https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/malaysia
- [MY43] EF EPI Malaysia, 2026 edition. https://www.ef.com/wwen/epi/regions/asia/malaysia/
- [MY46] SSM table of fees, accessed 2026-12-15. https://www.ssm.com.my/Pages/Services/Registration-of-Business-(ROB)/table-of-fees/Table-of-Fees.aspx
- [MY47] Shopify Malaysia pricing. https://www.shopify.com/my/pricing
- [MY48] EasyStore Malaysia pricing. https://www.easystore.co/en-my/pricing
- [MY50] Orderla.my. https://orderla.my/
- [MY51] OnPay (Malay). https://onpay.my/
- [MY53] CHIP pricing. https://www.chip-in.asia/pricing
- [MY56] EasyParcel Malaysia. https://easyparcel.com/my/en/
- [MY note Q12] same note, section Q12 (trust; no verified data)

**From `market.md` (numbers as in that document; written 2026-12-16)**
- [M4] GoodStats citing BPS Statistik E-Commerce 2023, 28 Feb 2025. https://goodstats.id/article/mayoritas-usaha-e-commerce-berjualan-lewat-aplikasi-pesan-instan-HmFph
- [M123] CafeF, 12 Oct 2026. https://cafef.vn/vi-sao-nha-ban-than-phi-nhung-khong-dam-roi-san-188261012151233405.chn
- [M223] Sotros Infotech (vendor agency), 12 Jun 2026. https://sotrosinfotech.com/blog/paid-social-ads-benchmarks-india-southeast-asia-2026/
- [M4a, M4d, M3c, M5, M6, M7c] sections of `docs/research/market.md` (internal synthesis; sources are listed there)

**Internal**
- [UX §3, §4, §6; UX R5-R14] `docs/research/editor-ux.md`, dated 2026-12-16.
- Kickoff prompt, section 5 and PRD target: `docs/setup/2-KICKOFF-PROMPT.md`. Project principles: `CLAUDE.md`.
- Country-note tags such as [TH note Q2, Q9, Q12, Q18] mean the section of `notes/country-th.md` with that question number.
