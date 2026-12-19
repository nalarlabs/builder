# Seller interview kit: Thailand and Indonesia (Phase 2)

**Date:** 2026-12-19. **Status:** draft for team review. **Owner:** founders.
**Basis:** `docs/research/summary.md` sections 2 and 9, `docs/research/market.md` section 7 (7a to 7e), `docs/research/personas.md`.

> **Machine-drafted translation: have a native speaker review before use.** The Thai and Indonesian scripts in section 4 are machine-drafted. Do not use them in the field until a native speaker has reviewed them.

**How to read labels.** Numbers in square brackets, such as [72], are source numbers from `market.md` section 8. Anything marked **(our proposal)** is a design choice by us, not data. Anything marked **unverified** has no source in our research.

---

## 1. Purpose and how it is used

Checkpoint 1 approved Thailand and Indonesia together as the beachhead. The Phase 1 evidence is desk research only, with no primary research (summary.md section 9). This kit tests the central bet with real sellers before the Phase 3 build: do sellers who feel marketplace fees already sell off-marketplace, pay for seller software, and take a concrete next step on a design-led chat-order store? We run **15 interviews of 30 minutes in each country**, 30 in total. The two countries are **judged separately against the same rule** (section 2). One country passing does not rescue the other, and results are never pooled. The verdict feeds the Phase 3 go/no-go and decides which country packs we build first.

What we are testing (the hypothesis, not a finding): a design-led, hard-to-break own store that sits next to the marketplace and works as a chat-order link (LINE in Thailand, WhatsApp in Indonesia), with order-linked QR payment that confirms itself (PromptPay in Thailand, QRIS in Indonesia), COD and bank transfer as fallbacks, a flat monthly price with a small free tier, and no cut of sales.

---

## 2. Decision rule (pass/fail thresholds)

The thresholds below are copied from `market.md` 7d and `summary.md` section 2. They were set before the interviews so we cannot move the goalposts. Sample sizes and cut-offs are **our proposal**, not market data. **Do not change them after fieldwork starts.**

### 2a. Metrics, per interview

| ID | Metric | Counts as "yes" when | Price anchor |
|---|---|---|---|
| **M1** | Off-marketplace share | Took 10% or more of last month's orders through chat, links, a website or offline | n/a |
| **M2** | Moved buyers | Actively tried to move buyers off-platform in the last 12 months and can say what happened | n/a |
| **M3** | Pays | Pays at least the threshold a month for any seller software today | **Thailand: ฿390/month** (bottom of the local tool band) [141][142]. **Indonesia: about Rp150,000/month**, inside the local tool range of Rp75k to Rp445k [126][127] (market.md 7e) |
| **M4** | Knows the pain | Can state fees in money or percent, ideally from a statement | n/a |
| **M5** | Commits | Agrees to a concrete next step: a 30-minute prototype test with their real catalog, or a paid pre-order | n/a |

### 2b. Verdict table (apply per country, out of 15 interviews)

| Result (out of 15) | Verdict | Action |
|---|---|---|
| M1 ≥ 8, M3 ≥ 6, M5 ≥ 4, **and** the same chat-order chore comes up in ≥ 5 interviews. Survey (50+): 30% or more report over 10% off-marketplace orders | **Confirms** the thesis in that country | Start product design for the chat-order store with that country's pack |
| M1 4 to 7, **or** M3 3 to 5, **or** M5 1 to 3 | **Weakens** it | Narrow to the segment where the signals cluster (for example brands only), then re-test with 5 to 10 more interviews in that segment before building |
| M1 ≤ 3, **or** M3 ≤ 2, **or** M5 = 0 | **Kills** it for that country | Do not build an own-store product for that country |
| M4 high but M1 and M2 low | **Pain without action** | Fee pain is real but not converting to behavior; treat as "Weakens" |

**Clarifications (our proposal):** (1) If a country meets conditions for more than one row, the harsher verdict wins (Kills over Weakens over Confirms). (2) The survey condition is only needed for "Confirms" and is run in parallel (market.md 7b). (3) "Same chore" means two interviewers independently tag the same chore code in the scoring sheet (section 5). (4) M2 and M4 have no pass threshold on their own; they feed the "Pain without action" row and the story we tell.

### 2c. What would change it (adapted for the joint beachhead, our proposal)

The Phase 1 table in summary.md section 2 was written for Thailand alone. Below it is adapted for two countries. Every row here is **our proposal**, not data. The trigger facts come from the cited sources.

| If the interviews show… | Then… |
|---|---|
| **Both countries Confirm** | Build the shared product with both country packs. Order the packs by the stronger M3 and M5 scores. |
| **One country Confirms, the other is Weakened** | Launch in the confirmed country first. Narrow the other pack to the segment where signals cluster and re-test with 5 to 10 more interviews before building it. |
| **One country Confirms, the other is Killed** | Launch in the confirmed country only. The other country's pack waits. Revisit it only if its trigger facts change (rows below). Keep the shared product country-neutral so a pack can be added later. |
| **Both countries Weaken** | Do not start the full Phase 3 build. Run one narrowing round (5 to 10 interviews in the segment where signals cluster in each country), then re-judge. |
| **Both countries Kill** | The evidence says these sellers do not want an own store. Revisit the product line (for example marketplace operations tools), as market.md 7d says. |
| **Thailand: fewer than 3 of 15 pay ฿390+/month for any seller software** (M3 ≤ 2) | Thailand is Killed (rule above). Before dropping it, check whether the problem is price level or software habit by comparing with Indonesian M3. |
| **Thailand: rollback is extended past 31 May 2027, or fees are capped by law** | Pressure falls in Thailand. Treat as a reason to weigh Indonesia first. Rollback end date: 31 May 2027 [7]. |
| **Thailand: 5+ of 15 already use LINE MyShop, Tellsell or LnwShop and would not switch** | Re-test the design advantage with prototypes before committing in Thailand. LINE MyShop is free and expanding [203]. |
| **Indonesia: sellers say the 50% fee discount (live since 25 Oct 2026) solved the problem** (M4 pain low once the discount is counted; few moved buyers) | Weaken Indonesia. The discount reduces urgency for eligible sellers [20]. Check eligibility: micro and small, verified in SAPA UMKM (country-id.md). Also note many sellers do not know about it yet [79]. |
| **Indonesia: 5+ of 15 already use Scalev, OrderOnline, Berdu, Mayar or Desty and would not switch** | Re-test the design advantage with prototypes before committing in Indonesia. These tools are cheap (Berdu from Rp75k, OrderOnline from Rp149k) [126][127]. |
| **Indonesia: the discount is extended or deepened, or fees are capped further** | Pressure falls in Indonesia. Re-check M1 and M3 for that cohort before keeping the pack. |
| **Founder-fit changes** (market.md 5e) | Founder fit can flip the pick (summary.md section 2). The team has now decided both countries fit, so use scores only as a tie-breaker. |

---

## 3. Who to recruit

### 3a. Quota: 15 per country

Quota is tied to the personas (`personas.md`). Thailand uses Ploy, Ning and Khun Pete. Indonesia uses the two primary Indonesian personas being added to `personas.md` (map them to the same three segments; do not depend on their names here).

| Segment | Persona (Thailand) | Target per country | Notes |
|---|---|---|---|
| **Brands and repeat-purchase sellers** (beauty, skincare, supplements, fashion basics) | Ploy | 5 | Own-label or hard to substitute; has repeat buyers worth moving |
| **Chat-first sellers** (LINE or Facebook in Thailand; WhatsApp or Instagram in Indonesia) | Ning | 5 | Already take orders by chat; strong chat-order chores |
| **Growing marketplace operators** above the fee-relief limits | Khun Pete | 5 | See cut-offs below |

Flex rules (our proposal): any segment may be 4 to 6 as long as the total is 15. If a segment cannot be filled after 3 weeks of recruiting, fill the gap from the segment with the most strong candidates and note it in the tally.

**Relief limits that mark "growing" (check at the screener):**
- Thailand: the rollback caps are ฿1.8M a year for individuals and ฿3.5M for companies, per platform [7][48] (personas.md). Growing operators are near or above these.
- Indonesia: the 50% discount applies to micro and small sellers verified in SAPA UMKM, with turnover up to Rp2B (micro) and Rp2B to Rp15B (small) under PP 7/2021 (country-id.md; [20]). We have not verified exactly where a "growing" operator sits against these limits, so mark the Indonesian "growing" cut-off as **unverified** and set it by judgment at screening.

### 3b. Exclusions (as personas.md excludes)

- **Micro and casual sellers:** protected by relief, low order values, many quit instead of moving. Not a persona.
- **Pure live-stream (TikTok Live) sellers:** checkout happens inside the app. Not a persona.
- Agencies, marketplace employees, and staff of store-builder companies (market.md 7a screener).
- Anyone who works at, or is paid by, a competitor.
- Sellers who do not decide where to sell (employees, resellers working for another person).

We do not design for the first two groups. That is a choice to revisit after interviews, not a finding about the people (personas.md).

### 3c. Screener (7 questions, 3 minutes)

Based on market.md 7a. A seller must pass questions 1 to 4 to qualify. Questions 5 to 7 assign them to a quota segment.

| # | Question | Pass |
|---|---|---|
| 1 | Do you own or co-own this shop and decide where it sells? | Yes |
| 2 | Which platforms did you sell on in the last 3 months? | At least one of Shopee, Lazada, TikTok Shop (and Tokopedia in Indonesia) |
| 3 | About how many orders a month across all channels? | About 30 or more |
| 4 | How long have you sold online? | 6 months or more |
| 5 | What do you sell, and do you sell physical products? | Physical products. Record category |
| 6 | Do you also take orders through chat (LINE, Facebook, Instagram, WhatsApp) or your own website? | Record yes/no and rough share. Decides chat-first vs. brand |
| 7 | Roughly how much did you sell online last year? Is most of your income from live-streaming? | Record band for growing-operator quota. Exclude if mostly live-stream |

### 3d. Where to find them

**Thailand** (market.md 7c; no new research):

| Channel | Why | How |
|---|---|---|
| Thai e-Commerce Association (THECA); ran the 500+ operator survey [72], raised seller complaints to the competition regulator [229] | Fee-aware sellers | Ask THECA to share a call-out. No contact page found in the research |
| The Facebook group of about 8 to 9K operators THECA mentioned [72] | Self-selected, care about fees | Group name not found; ask THECA |
| Thai SME federation, whose president commented on the rollback [230] | Registered small firms | Request a member call-out |
| Bobae and Pratunam wholesale markets, Bangkok. Thai PBS interviewed fashion sellers there in Jul 2026 [46] | Many stall owners also sell online | Visit on a weekday morning |
| Sellers who registered for the rollback [48]; 1.02M individuals eligible [7] | Active intent | Approach through seller associations and training events |
| Government and TikTok e-commerce training programmes [43] | Small sellers in one room | Ask organisers for 10 minutes at the end |
| Users of LnwShop [231], Page365 [116], LINE MyShop [203], Tellsell [142] | Already sell off-marketplace; know the gaps | Find public shops in LINE or on these platforms and message them |
| Readers of "escape the GP fee" content: Southern Whale [92], Content Shifu [232], ooiweb [93] | Researching own channels | Comment threads and agency audiences |
| Pantip forum (https://pantip.com) | Large forum; no matching thread found yet | Post in the business and online-selling rooms |
| Marketplace shops showing a LINE ID or Facebook link | Already point buyers to chat | Message via LINE, not marketplace chat (platforms restrict steering off-platform) [123] |

**Indonesia** (market.md 7e; no new research):

| Channel | Why | How |
|---|---|---|
| Sellers and creators quoted in the May 2026 "kabur aja dulu" coverage [68][67] | Already left or thinking of leaving | Reach through the outlet or the seller's public channel |
| Palembang sellers interviewed about the 50% discount [79] | Know the discount; many unaware | Same |
| KiriminAja (500K+ members) [108] and Biteship (10K+ businesses) [158] | Shipping aggregators serving sellers outside marketplaces | Ask for a call-out to their users |
| Users of Scalev [106], OrderOnline [127], Berdu [126], Mayar | Already use own-channel tools | Find public shops and message them on WhatsApp |
| MicroSave's study network (458 social-commerce sellers in 7 provinces) [227] | Researched social-commerce sellers | Ask MicroSave for introductions; **unverified** whether they share contacts |
| Kaskus and Facebook seller groups | Not sampled in our research (a gap), but obvious places to post | Post a recruiting message with the admin's permission |

**Recruiting message.** Use the 7c English and Thai text from market.md. Update "15 minutes" to "30 minutes". For Indonesia, use the same structure with WhatsApp in place of LINE. Contact sellers only through channels they use for business, never through marketplace chat.

### 3e. Incentives (our proposal; amounts are not market data)

| | Thailand | Indonesia |
|---|---|---|
| Cash thank-you per 30-minute interview | ฿500 by PromptPay or e-voucher (market.md 7c suggests ฿300 to 500 for 15 minutes) | Rp150,000 by e-wallet top-up (market.md 7e suggests Rp100,000 to 150,000 for 15 minutes) |
| Plus | Free "fee check": we calculate their real take rate from last month's statement | Same |
| Plus | Free early access (for example 6 months) at launch | Same |
| Plus | Anonymized summary of what other sellers do about fees | Same |

Pay the incentive whether or not the seller passes any metric, and whether or not they accept the M5 ask. The incentive must never depend on saying yes.

### 3f. Consent and privacy

This is general guidance, not legal advice. The legal opinion for both countries is on the team-actions list.

- **Laws:** Thailand: Personal Data Protection Act B.E. 2562 (2019) (PDPA) [notes/tech-stack-hosting.md]. Indonesia: Personal Data Protection Law, UU PDP No. 27/2022, with implementing regulation GR 33/2026 issued 16 Jul 2026 and a compliance deadline of 16 Jan 2027 [notes/tech-stack-hosting.md, source S29 therein]. Whether and how these apply to a pre-launch founder interview is **unverified**; treat them as the standard to follow anyway.
- **Consent:** read the consent text in the script and get a spoken yes on the recording (or a written yes in chat if not recording). Record audio **only with consent**. Tell them they may skip any question and stop at any time.
- **Notes without real names:** give each seller a code (for example TH-07, ID-12). Store notes under the code. Keep the code-to-contact list in a separate restricted file, delete it when the study ends, and never paste it into the repo.
- **Sensitive material:** if a seller shows a fee statement, take only the numbers you need. Do not photograph customer names, phone numbers or addresses. Blur or skip them.
- **Storage:** keep recordings in a private shared drive for 90 days (our proposal), then delete after transcript notes are done. No recordings in the git repo.
- **Contact data:** only use contact details for the purposes explained in the consent text (scheduling, the incentive, the M5 follow-up).

---

## 4. The 30-minute script

Same structure in all three languages. Past behavior only, no hypotheticals (market.md 7a). Avoid "Would you use…?", "Would you pay for…?" and "Do you like this idea?". These produce polite, unreliable answers. The only forward-looking parts are the price test (block G) and the commitment ask (block H), and both are asked after the behavior questions.

**Placeholders the team fills before fieldwork:** `[X]` price (฿[X] / Rp[X]), `[N]` free-tier limit, `[LINE ID / WhatsApp number]`, interviewer name, incentive amount.

### 4a. Timing and metric map (all languages)

| Time | Block | Questions | Feeds |
|---|---|---|---|
| 0:00 to 2:00 | Intro and consent | Script | n/a |
| 2:00 to 5:00 | A. Their business and channels | Q1 to Q3 | M1 |
| 5:00 to 9:00 | B. Last order walkthrough | Q4 to Q5 | chore code (decision rule) |
| 9:00 to 13:00 | C. Fees and what they did | Q6 to Q9 | M4, M2 |
| 13:00 to 17:00 | D. Off-marketplace orders and moving buyers | Q10 to Q12 | M1, M2 |
| 17:00 to 20:30 | E. How buyers pay, and "did this order get paid" | Q13 to Q15 | chore code, payment features |
| 20:30 to 23:30 | F. Tools they pay for and how much | Q16 to Q17 | M3 |
| 23:30 to 26:30 | G. Flat monthly price test | Q18 to Q20 | price reaction (supports M3, M5; not a pass/fail metric) |
| 26:30 to 28:30 | H. Commitment ask | Q21 | M5 |
| 28:30 to 30:00 | Wrap-up | Q22 | open signal; referrals |

**Country adjustments to the English script:** Thailand: chat = LINE (also Facebook), QR = PromptPay, tools = LnwShop, Page365, Tellsell, LINE MyShop, ZORT, rollback from 1 Dec (market.md 7a Q7). Indonesia: chat = WhatsApp (also Instagram), QR = QRIS, tools = Scalev, OrderOnline, Berdu, Mayar, Desty, discount = 50% from 25 Oct 2026 and SAPA UMKM (market.md 7e Q7).

**Probes (use freely):** "Can you tell me more?" · "When was that, exactly?" · "What did you do next?" · "How much did that cost?" · "Can you show me?" · "Why do you think that happened?"

---

### 4b. English script (about 30 minutes)

**Intro and consent (0:00 to 2:00)** Read aloud.
> "Thanks for your time. My name is ___, and this is ___, who will take notes. We are studying how online sellers in [Thailand / Indonesia] handle selling across marketplaces and chat. I am not selling anything today. There are no right or wrong answers. I am interested in what you actually did recently. It takes about 30 minutes. May I record audio, only for our notes? We will not use your real name, and you can skip any question or stop at any time. We will send you [incentive] afterwards, whatever you answer. Is that OK?"
> Wait for a clear yes. Start the recording. Repeat the yes on the recording.

**A. Their business and channels (2:00 to 5:00)**
1. What do you sell, and how long have you been selling online? *(context, segment check)*
2. Last month, roughly what share of your orders came from each place: Shopee, Lazada, TikTok Shop [Tokopedia], [LINE / WhatsApp], Facebook or Instagram, your own website, offline? **[M1]**
3. How has that mix changed in the past 12 months? What caused the change? **[M1]**

**B. Last order walkthrough (5:00 to 9:00)**
4. Walk me through the last order you received. Where did it come from, and what happened from the first message or click until it was delivered? *(Ask them to show the chat or the dashboard if they can.)* **[chore]**
5. What was the most annoying step in that order? What do you do each time that you wish you did not have to? *(Listen for copying addresses, checking transfer slips, making labels, replying to the same questions.)* **[chore]**

**C. Fees and what they did (9:00 to 13:00)**
6. When did you last notice a marketplace fee change? What did you do about it? **[M4, M2]**
7. Roughly how much did the platforms keep from your sales last month, in total? How do you know? If you are willing, can I see the statement? **[M4]**
8. In the past year, did you stop selling on any platform or reduce your effort on one? What happened? **[M2]**
9. Thailand: What, if anything, did the fee rollback from 1 December change for your shop? / Indonesia: Did the 50% service-fee discount for micro and small sellers since 25 October change anything for your shop? Have you registered in SAPA UMKM? **[M4]**

**D. Off-marketplace orders and moving buyers (13:00 to 17:00)**
10. Tell me about the last time a customer bought from you outside a marketplace. How did they find you, how did they pay, and how did you ship? **[M1]**
11. Have you ever tried to bring marketplace customers to buy from you directly (a card in the parcel, [LINE OA / WhatsApp], a website)? What happened? How many came back? **[M2]**
12. Have you ever had, or tried to build, your own website or shop page? What did you use, what did it cost, and what happened to it? **[M2]**

**E. How buyers pay, and "did this order get paid" (17:00 to 20:30)**
13. When someone orders through chat, how do they pay you? Walk me through the last one. *(Probe: [PromptPay / QRIS], bank transfer, e-wallet, COD, card.)* **[chore]**
14. Tell me about the last time you were not sure whether an order had been paid. What did you do? How long did it take? Has someone ever gotten the goods without paying, or paid twice? **[chore]**
15. How do you handle COD orders and returns today? How often do they fail or come back? **[chore]**

**F. Tools they pay for and how much (20:30 to 23:30)**
16. Which apps or tools do you pay for to run the shop (for example [LnwShop, Page365, Tellsell / Scalev, OrderOnline, Berdu, Desty], accounting, ads, shipping)? How much a month for each? **[M3]** *(Record the monthly figure in local currency. M3 counts software, not ads or shipping.)*
17. Which tools have you stopped paying for, and why? The last time you started a new tool, how did you find it and what made you decide to pay? **[M3]**

**G. Flat monthly price test (23:30 to 26:30)**
*Show the price card now (screen share or printed). Placeholder text for the team to finalize:* "Your own store with a chat-order link. Flat **฿[X] / Rp[X] per month**. A free tier for up to [N] products. **No cut of your sales.** You use your own payment account. Payments by [PromptPay / QRIS] are matched to the order automatically. COD and bank transfer also work."
*Ask first, before explaining anything. Stay quiet and write down their exact words.*
18. What is your first reaction when you see this? What is it for, in your own words?
19. What would you compare this price to? What do you pay today that is closest to it? *(Do not defend the price. Do not ask "is that cheap?")*
20. At what monthly price would this feel too expensive to even consider? And at what price would it feel so cheap that you would doubt it?
*Note: answers here are hypothetical. They give a reaction and a price range. They never count as M3. Only real current spending (Q16) counts as M3.*

**H. Commitment ask (26:30 to 28:30)**
21. We are building a prototype. Would you give us 30 minutes in the next two weeks to set up your own real products in it, together with us? **[M5]** *(Or, if the team has a pre-order offer ready:)* We are also taking a small number of paid pre-orders at ฿[X] / Rp[X] for the first 6 months. Would you like to reserve one? **[M5]**
*Record exactly what they said. A "yes" counts as M5 only if they name a day or a time, or pay. "Maybe" and "sounds interesting" do not count.*

**Wrap-up (28:30 to 30:00)**
22. If you could change one thing about how you sell online today, what would it be? Why? And: who else should I talk to?
> Thank them. Confirm the incentive and how to send it. Say what happens next. End the recording.

---

### 4c. Thai script (about 30 minutes)

> **Machine-drafted translation: have a native speaker review before use.** Politeness: the interviewer picks one set and keeps it. Women use **ค่ะ** for statements and **คะ** for questions; men use **ครับ** for both. The text below shows "ครับ/ค่ะ" and "ครับ/คะ" for you to choose. Use "คุณ" for the seller and add "พี่" or "คุณ + ชื่อ" if the seller is clearly older, as the interviewer prefers. Keep the tone warm and informal-polite, not stiff.

**แนะนำตัวและขออนุญาต (0:00 ถึง 2:00)** อ่านออกเสียง
> "ขอบคุณที่สละเวลานะครับ/คะ ชื่อ ___ ครับ/ค่ะ และนี่คือ ___ ที่จะช่วยจดบันทึก ตอนนี้เรากำลังศึกษาว่าร้านค้าออนไลน์ในไทยขายผ่านมาร์เก็ตเพลสและแชทกันอย่างไร วันนี้ไม่ได้มาขายอะไรนะครับ/คะ ไม่มีคำตอบถูกหรือผิด อยากฟังสิ่งที่คุณทำจริงในช่วงที่ผ่านมา ใช้เวลาประมาณ 30 นาที ขออนุญาตอัดเสียงไว้เพื่อใช้จดบันทึกอย่างเดียวได้ไหมครับ/คะ เราจะไม่ใช้ชื่อจริงของคุณ และคุณข้ามคำถามไหนหรือหยุดตอนไหนก็ได้ หลังจบเราจะส่ง [ของขอบคุณ] ให้ไม่ว่าคุณจะตอบอย่างไร ตกลงไหมครับ/คะ"
> รอคำตอบว่าตกลงอย่างชัดเจน แล้วเริ่มอัดเสียง และให้ยืนยันซ้ำอีกครั้งในไฟล์เสียง

**ก. ร้านและช่องทางขาย (2:00 ถึง 5:00)**
1. ขายสินค้าอะไร และขายออนไลน์มานานแค่ไหนแล้วครับ/คะ
2. เดือนที่แล้ว ออเดอร์มาจากแต่ละช่องทางประมาณเท่าไร: Shopee, Lazada, TikTok Shop, LINE, Facebook หรือ Instagram, เว็บไซต์ของตัวเอง, หน้าร้าน **[M1]**
3. ใน 12 เดือนที่ผ่านมา สัดส่วนนี้เปลี่ยนไปอย่างไร อะไรเป็นสาเหตุครับ/คะ **[M1]**

**ข. เล่าออเดอร์ล่าสุด (5:00 ถึง 9:00)**
4. ช่วยเล่าออเดอร์ล่าสุดที่ได้รับให้ฟังหน่อยครับ/คะ ลูกค้ามาจากช่องทางไหน และเกิดอะไรขึ้นบ้างตั้งแต่ลูกค้าทักหรือกดสั่งจนถึงส่งของ (ถ้าได้ ขอให้เปิดแชทหรือหน้าจอให้ดู) **[chore]**
5. ขั้นตอนไหนในออเดอร์นั้นที่น่ารำคาญที่สุดครับ/คะ มีอะไรที่ต้องทำทุกครั้งแล้วอยากไม่ต้องทำ (ฟังเรื่อง: คัดลอกที่อยู่, เช็กสลิปโอนเงิน, ทำใบปะหน้า, ตอบคำถามซ้ำๆ) **[chore]**

**ค. ค่าธรรมเนียมและสิ่งที่ทำ (9:00 ถึง 13:00)**
6. ครั้งล่าสุดที่สังเกตว่ามาร์เก็ตเพลสปรับค่าธรรมเนียมคือเมื่อไร แล้วคุณทำอะไรบ้างครับ/คะ **[M4, M2]**
7. เดือนที่แล้วแพลตฟอร์มหักเงินจากยอดขายไปรวมประมาณเท่าไร รู้ตัวเลขนี้จากไหน ถ้าสะดวก ขอดูใบสรุปได้ไหมครับ/คะ **[M4]**
8. ในปีที่ผ่านมา เคยเลิกขายบนแพลตฟอร์มไหน หรือลดความพยายามลงไหมครับ/คะ เกิดอะไรขึ้น **[M2]**
9. มาตรการลดค่าธรรมเนียมที่เริ่มตั้งแต่ 1 ธันวาคม เปลี่ยนอะไรสำหรับร้านของคุณบ้างไหมครับ/คะ **[M4]**

**ง. ออเดอร์นอกมาร์เก็ตเพลสและการชวนลูกค้า (13:00 ถึง 17:00)**
10. ครั้งล่าสุดที่ลูกค้าซื้อกับคุณนอกมาร์เก็ตเพลสเป็นอย่างไรครับ/คะ ลูกค้าเจอร้านจากไหน จ่ายเงินอย่างไร และส่งของอย่างไร **[M1]**
11. เคยพยายามชวนลูกค้าจากมาร์เก็ตเพลสให้มาซื้อตรงไหมครับ/คะ เช่น ใส่การ์ดในพัสดุ, LINE OA, เว็บไซต์ ผลเป็นอย่างไร กลับมาซื้อกี่คน **[M2]**
12. เคยมีหรือเคยลองทำเว็บไซต์หรือหน้าร้านของตัวเองไหมครับ/คะ ใช้อะไรทำ ค่าใช้จ่ายเท่าไร และตอนนี้เป็นอย่างไร **[M2]**

**จ. ลูกค้าจ่ายเงินอย่างไร และเรื่อง "ออเดอร์นี้จ่ายแล้วหรือยัง" (17:00 ถึง 20:30)**
13. เวลาลูกค้าสั่งผ่านแชท เขาจ่ายเงินกับคุณอย่างไรครับ/คะ ช่วยเล่าครั้งล่าสุดให้ฟัง (ถามต่อ: พร้อมเพย์, โอนผ่านธนาคาร, e-wallet, เก็บเงินปลายทาง, บัตร) **[chore]**
14. ครั้งล่าสุดที่ไม่แน่ใจว่าออเดอร์หนึ่งจ่ายเงินแล้วหรือยังเป็นอย่างไรครับ/คะ คุณทำอย่างไร ใช้เวลานานแค่ไหน เคยมีลูกค้าได้ของไปโดยไม่จ่าย หรือจ่ายซ้ำไหม **[chore]**
15. ตอนนี้จัดการออเดอร์เก็บเงินปลายทางและการคืนสินค้าอย่างไรครับ/คะ เกิดบ่อยแค่ไหนที่ส่งไม่สำเร็จหรือตีกลับ **[chore]**

**ฉ. เครื่องมือที่จ่ายเงินและค่าใช้จ่าย (20:30 ถึง 23:30)**
16. ตอนนี้จ่ายค่าแอปหรือเครื่องมืออะไรบ้างสำหรับร้านครับ/คะ (เช่น LnwShop, Page365, Tellsell, โปรแกรมบัญชี, โฆษณา, ขนส่ง) แต่ละอย่างเดือนละเท่าไร **[M3]** (จดตัวเลขเป็นบาทต่อเดือน นับเฉพาะซอฟต์แวร์ ไม่รวมโฆษณาและค่าส่ง)
17. มีเครื่องมืออะไรที่เลิกจ่ายไปแล้ว เพราะอะไรครับ/คะ และครั้งล่าสุดที่เริ่มใช้เครื่องมือใหม่ คุณรู้จักได้อย่างไร และอะไรทำให้ตัดสินใจจ่าย **[M3]**

**ช. ทดสอบราคารายเดือนแบบเหมาจ่าย (23:30 ถึง 26:30)**
*แสดงการ์ดราคาตอนนี้ (แชร์หน้าจอหรือพิมพ์ให้ดู) ข้อความร่างให้ทีมปรับก่อนใช้จริง:* "ร้านออนไลน์ของคุณเอง พร้อมลิงก์สั่งซื้อผ่านแชท ราคาเหมาจ่าย **฿[X] ต่อเดือน** แพ็กเกจฟรีสำหรับสินค้าไม่เกิน [N] รายการ **ไม่หักเปอร์เซ็นต์จากยอดขาย** ใช้บัญชีรับเงินของคุณเอง รับชำระผ่านพร้อมเพย์แล้วจับคู่กับออเดอร์อัตโนมัติ รองรับเก็บเงินปลายทางและโอนผ่านธนาคาร"
*ถามก่อนจะอธิบายอะไรเพิ่ม เงียบฟัง และจดคำพูดของเขาให้ตรงที่สุด*
18. เห็นแล้วรู้สึกอย่างไรเป็นอย่างแรกครับ/คะ คุณคิดว่านี่คืออะไร ลองอธิบายด้วยคำพูดของคุณเอง
19. ราคานี้ใกล้เคียงกับอะไรที่คุณจ่ายอยู่ตอนนี้ครับ/คะ คุณจะเอาไปเทียบกับอะไร (อย่าปกป้องราคา และอย่าถามว่า "ถูกไหม")
20. ราคาเดือนละเท่าไรที่คุณจะรู้สึกว่าแพงเกินกว่าจะพิจารณา และราคาเท่าไรที่ถูกจนไม่น่าเชื่อถือครับ/คะ
*หมายเหตุ: คำตอบช่วงนี้เป็นการคาดการณ์ ใช้ดูปฏิกิริยาและช่วงราคาเท่านั้น ไม่นับเป็น M3 M3 นับจากค่าใช้จ่ายจริงในข้อ 16 เท่านั้น*

**ซ. ขอให้ตกลงขั้นต่อไป (26:30 ถึง 28:30)**
21. ตอนนี้เรากำลังทำต้นแบบ คุณพอจะให้เวลา 30 นาทีภายในสองสัปดาห์ข้างหน้า มาช่วยกันใส่สินค้าจริงของร้านคุณลงในต้นแบบไหมครับ/คะ **[M5]** (หรือถ้าทีมพร้อมข้อเสนอจองล่วงหน้า:) เรามีรับจองล่วงหน้าแบบชำระเงินจำนวนจำกัด ราคา ฿[X] สำหรับ 6 เดือนแรก สนใจจองสักที่ไหมครับ/คะ **[M5]**
*จดสิ่งที่เขาพูดให้ตรงตัว จะนับเป็น M5 เมื่อเขาระบุวันหรือเวลา หรือจ่ายเงินจริงเท่านั้น คำว่า "อาจจะ" หรือ "น่าสนใจนะ" ไม่นับ*

**ปิดท้าย (28:30 ถึง 30:00)**
22. ถ้าเปลี่ยนได้หนึ่งอย่างเกี่ยวกับการขายออนไลน์ของคุณตอนนี้ จะเปลี่ยนอะไร เพราะอะไรครับ/คะ และมีเพื่อนพ่อค้าแม่ค้าคนไหนที่คิดว่าเราควรคุยด้วยอีกไหมครับ/คะ
> ขอบคุณ ยืนยันของขอบคุณและวิธีส่ง บอกว่าขั้นต่อไปคืออะไร แล้วหยุดอัดเสียง

**คำถามเจาะลึก:** "ช่วยเล่าเพิ่มอีกนิดได้ไหมครับ/คะ" · "เกิดขึ้นเมื่อไรครับ/คะ" · "แล้วทำอะไรต่อ" · "ค่าใช้จ่ายเท่าไร" · "ช่วยเปิดให้ดูได้ไหมครับ/คะ" · "คิดว่าทำไมถึงเป็นแบบนั้นครับ/คะ"
**หลีกเลี่ยง:** "ถ้ามี… จะใช้ไหม" · "จะยอมจ่ายไหม" · "ชอบไอเดียนี้ไหม"

---

### 4d. Indonesian script (about 30 minutes)

> **Machine-drafted translation: have a native speaker review before use.** Blocks, numbering and timing match the English script. Questions 1 to 14 reuse and extend the wording in market.md 7e. Questions 13 to 15 (payment), 18 to 21 (price test and commitment) and the intro are new. Use "Anda" and "Bapak/Ibu" for a polite tone. Switch to "Kak" or "Mas/Mbak" if the seller is young and uses informal chat.

**Pembukaan dan persetujuan (0:00 sampai 2:00)** Bacakan.
> "Terima kasih atas waktunya. Nama saya ___, dan ini ___ yang akan mencatat. Kami sedang mempelajari bagaimana penjual online di Indonesia berjualan lewat marketplace dan chat. Hari ini saya tidak menjual apa pun. Tidak ada jawaban benar atau salah. Saya ingin mendengar apa yang benar-benar Anda lakukan belakangan ini. Waktunya sekitar 30 menit. Bolehkah kami merekam suara, hanya untuk membantu catatan kami? Nama asli Anda tidak akan kami pakai, dan Anda boleh melewati pertanyaan mana pun atau berhenti kapan saja. Setelah selesai kami akan mengirim [hadiah terima kasih], apa pun jawaban Anda. Apakah Anda setuju?"
> Tunggu jawaban "ya" yang jelas. Mulai rekam. Minta persetujuan diulang di rekaman.

**A. Bisnis dan saluran penjualan (2:00 sampai 5:00)**
1. Anda menjual apa, dan sudah berapa lama berjualan online?
2. Bulan lalu, kira-kira berapa persen pesanan Anda datang dari Shopee, Tokopedia/TikTok Shop, Lazada, WhatsApp, Instagram/Facebook, website sendiri, dan toko offline? **[M1]**
3. Dalam 12 bulan terakhir, bagaimana komposisi itu berubah? Apa penyebabnya? **[M1]**

**B. Cerita pesanan terakhir (5:00 sampai 9:00)**
4. Coba ceritakan pesanan terakhir yang Anda terima. Datang dari mana, dan apa saja yang terjadi dari chat atau klik pertama sampai barang dikirim? (Kalau bisa, minta mereka menunjukkan chat atau dashboard-nya.) **[chore]**
5. Bagian mana dari pesanan itu yang paling merepotkan? Apa yang harus Anda lakukan setiap kali dan ingin tidak perlu lagi? (Dengarkan: menyalin alamat, mengecek bukti transfer, membuat label, menjawab pertanyaan yang sama.) **[chore]**

**C. Biaya dan apa yang dilakukan (9:00 sampai 13:00)**
6. Kapan terakhir Anda sadar ada perubahan biaya admin di marketplace? Lalu apa yang Anda lakukan? **[M4, M2]**
7. Bulan lalu, kira-kira berapa total potongan dari marketplace? Dari mana Anda tahu angkanya? Kalau berkenan, boleh lihat laporannya? **[M4]**
8. Dalam setahun terakhir, apakah Anda berhenti atau mengurangi jualan di salah satu platform? Apa yang terjadi? **[M2]**
9. Apakah diskon biaya layanan 50% untuk UMKM sejak 25 Oktober mengubah sesuatu untuk toko Anda? Apakah Anda sudah mendaftar di SAPA UMKM? **[M4]**

**D. Pesanan di luar marketplace dan mengajak pembeli (13:00 sampai 17:00)**
10. Ceritakan terakhir kali pembeli membeli langsung dari Anda di luar marketplace. Dari mana mereka tahu toko Anda, bagaimana bayarnya, dan bagaimana pengirimannya? **[M1]**
11. Pernahkah Anda mencoba mengajak pembeli marketplace untuk beli langsung (kartu di paket, WhatsApp, website)? Hasilnya bagaimana? Berapa yang kembali membeli? **[M2]**
12. Pernahkah Anda punya atau mencoba membuat website atau halaman toko sendiri? Pakai apa, berapa biayanya, dan sekarang bagaimana? **[M2]**

**E. Cara pembeli membayar, dan "pesanan ini sudah dibayar atau belum" (17:00 sampai 20:30)**
13. Kalau ada yang memesan lewat chat, mereka membayar ke Anda bagaimana? Ceritakan yang terakhir. (Tanyakan: QRIS, transfer bank, e-wallet, COD, kartu.) **[chore]**
14. Ceritakan terakhir kali Anda tidak yakin apakah sebuah pesanan sudah dibayar. Apa yang Anda lakukan? Berapa lama? Pernahkah ada pembeli yang menerima barang tanpa membayar, atau membayar dua kali? **[chore]**
15. Bagaimana Anda menangani pesanan COD dan retur sekarang? Seberapa sering gagal kirim atau barang kembali? **[chore]**

**F. Alat yang dibayar dan biayanya (20:30 sampai 23:30)**
16. Aplikasi atau layanan apa saja yang Anda bayar untuk toko (misalnya Scalev, OrderOnline, Berdu, Mayar, Desty, aplikasi akuntansi, iklan, pengiriman)? Berapa per bulan untuk masing-masing? **[M3]** (Catat angka per bulan dalam rupiah. M3 hanya menghitung software, bukan iklan atau ongkir.)
17. Mana yang sudah berhenti Anda bayar, dan kenapa? Terakhir kali mulai memakai alat baru, Anda tahu dari mana, dan apa yang membuat Anda mau bayar? **[M3]**

**G. Uji harga bulanan tetap (23:30 sampai 26:30)**
*Tunjukkan kartu harga sekarang (bagikan layar atau cetak). Teks draf untuk difinalkan tim:* "Toko online milik Anda sendiri, lengkap dengan tautan pesanan lewat chat. Harga tetap **Rp[X] per bulan**. Paket gratis untuk sampai [N] produk. **Tidak ada potongan dari penjualan Anda.** Anda memakai rekening pembayaran Anda sendiri. Pembayaran lewat QRIS dicocokkan otomatis dengan pesanan. COD dan transfer bank juga bisa."
*Tanyakan lebih dulu, sebelum menjelaskan apa pun. Diam, dan catat kata-kata mereka persis.*
18. Apa kesan pertama Anda saat melihat ini? Menurut Anda ini untuk apa, dengan kata-kata Anda sendiri?
19. Harga ini Anda bandingkan dengan apa? Apa yang Anda bayar sekarang yang paling mirip? (Jangan membela harga. Jangan tanya "murah, kan?")
20. Di harga berapa per bulan ini terasa terlalu mahal untuk dipertimbangkan? Dan di harga berapa terasa terlalu murah sampai Anda ragu?
*Catatan: jawaban di bagian ini bersifat perkiraan. Gunakan hanya untuk melihat reaksi dan kisaran harga, tidak dihitung sebagai M3. M3 hanya dari pengeluaran nyata di pertanyaan 16.*

**H. Ajakan komitmen (26:30 sampai 28:30)**
21. Kami sedang membuat prototipe. Maukah Anda meluangkan 30 menit dalam dua minggu ke depan untuk memasukkan produk asli toko Anda ke prototipe itu, bersama kami? **[M5]** (Atau, kalau tim sudah menyiapkan penawaran pra-pesan:) Kami juga membuka pra-pesan berbayar dalam jumlah terbatas di Rp[X] untuk 6 bulan pertama. Mau memesan satu? **[M5]**
*Catat jawaban persis. Dihitung M5 hanya jika mereka menyebut hari atau jam, atau membayar. "Mungkin" atau "kedengarannya menarik" tidak dihitung.*

**Penutup (28:30 sampai 30:00)**
22. Kalau bisa mengubah satu hal tentang cara Anda jualan online sekarang, apa itu? Kenapa? Dan siapa lagi yang sebaiknya kami ajak bicara?
> Ucapkan terima kasih. Konfirmasi hadiah dan cara mengirimnya. Jelaskan langkah berikutnya. Hentikan rekaman.

**Pertanyaan lanjutan:** "Bisa diceritakan lebih lanjut?" · "Kapan tepatnya?" · "Lalu apa yang Anda lakukan?" · "Berapa biayanya?" · "Boleh ditunjukkan?" · "Menurut Anda kenapa itu terjadi?"
**Hindari:** "Apakah Anda akan memakai…?" · "Apakah Anda mau bayar…?" · "Anda suka ide ini?"

---

### 4e. What to listen for (all languages)

From market.md 7a, with Indonesian terms added.

| Strong signal (supports the thesis) | Weak or negative signal |
|---|---|
| 10% or more of orders already come through chat, links or a website | Everything comes through marketplaces and they have never tried otherwise |
| Has tried to move repeat buyers (parcel cards, LINE OA, WhatsApp) and can say how many came back | "I just raise prices" or "I'll wait for the government" |
| Pays for at least one seller tool, at or above the M3 line | Has never paid for software; uses free tools only |
| Can state fees in baht, rupiah or percent, ideally from a statement | Vague about fees; does not track them |
| Had a website before and can explain why it failed | Tried a website and concluded "nobody comes", with no repeat buyers to bring |
| Describes chat-order chores in detail: copying addresses, checking transfer slips, making labels | Chat orders are rare or easy |
| Raises "did this order get paid" unprompted | Has no payment-matching problem |

**Chore codes (our proposal).** Tag each interview's top chat-order chore with one code so we can count "the same chore in ≥ 5 interviews": `C1` copying addresses · `C2` checking transfer slips or QR payments · `C3` making labels or shipping · `C4` answering repeated questions · `C5` tracking stock · `C6` COD or return handling · `C7` other (write it).

---

## 5. Scoring sheet

Fill one sheet right after each interview (within 24 hours), by the note-taker, checked by the interviewer. Use the seller code, not the name. Score only what the seller **said they did**, not what they said they would do.

### 5a. Per-interview template

| Field | Entry |
|---|---|
| Seller code (TH-01 to TH-15, ID-01 to ID-15) | |
| Date, interviewer, note-taker, language | |
| Quota segment (brand / chat-first / growing operator) | |
| Category sold; orders per month; online since | |
| Channel mix last month (%): Shopee / Lazada / TikTok Shop / [Tokopedia] / LINE or WhatsApp / FB or IG / own site / offline | |
| **M1** Off-marketplace share ≥ 10% (Y/N) and the % | |
| **M2** Tried to move buyers in last 12 months (Y/N); what happened; how many came back | |
| **M3** Pays for seller software at or above ฿390 / Rp150,000 per month (Y/N); tools and amounts | |
| **M4** States fees in money or percent (Y/N); figure; statement seen? | |
| **M5** Concrete next step (Y/N): prototype test with real catalog (day/time given) or paid pre-order | |
| Top chat-order chore code(s) | |
| "Did this order get paid" pain: none / mild / strong; quote | |
| Existing tool in use (LnwShop, LINE MyShop, Page365, Tellsell, Scalev, OrderOnline, Berdu, Mayar, Desty, other) and "would not switch" (Y/N) | |
| Price test: first reaction; comparison; too-expensive / too-cheap range (hypothetical) | |
| Used the discount or rollback? Did it change behavior? | |
| Key quote (exact words, no names) | |
| Interviewer's confidence in the M-scores (high / medium / low) | |
| Referrals and follow-ups | |

### 5b. Per-country tally (one table for Thailand, one for Indonesia)

| Seller code | Segment | M1 | M2 | M3 | M4 | M5 | Chore code | Existing tool and "would not switch" |
|---|---|---|---|---|---|---|---|---|
| 01 | | | | | | | | |
| … to 15 | | | | | | | | |
| **Total (of 15)** | | | | | | | most common chore, count | count of "would not switch" |

**Apply the rule (section 2b):**

| Check | Threshold | Thailand | Indonesia |
|---|---|---|---|
| M1 total | Confirms ≥ 8; Weakens 4 to 7; Kills ≤ 3 | | |
| M3 total | Confirms ≥ 6; Weakens 3 to 5; Kills ≤ 2 | | |
| M5 total | Confirms ≥ 4; Weakens 1 to 3; Kills = 0 | | |
| Same chore, interviews | Confirms ≥ 5 | | |
| Survey: share with > 10% off-marketplace orders (50+ sellers) | Confirms ≥ 30% | | |
| M4 high, M1 and M2 low? | If yes: "Pain without action" = Weakens | | |
| "Would not switch" count (existing tool) | ≥ 5 triggers the prototype re-test (section 2c) | | |
| **Verdict** | Confirms / Weakens / Kills (harsher wins) | | |

---

## 6. Logistics and timeline (inside Phase 2)

### 6a. Who and how

- **Two people per interview (our proposal):** one interviewer who talks and listens, one note-taker who writes, times each block, and fills the scoring sheet. The note-taker does not talk except to confirm a figure.
- **Who runs each country:** a native or fluent speaker of Thai for Thailand and of Indonesian for Indonesia. The interviewer must not be someone the seller could feel obliged to please. Names: **to be assigned by the founders.**
- **Format:** video call or phone, from the channel the seller already uses (LINE call, WhatsApp call, Google Meet). In person at market stalls where needed. The price card and prototype ask need a screen or a printed page.
- **Recording:** audio only, with consent (section 3f). Auto-transcription is allowed if the tool keeps data private. Review the transcript against the scoring sheet before tallying.
- **Tools:** shared tally sheet (one tab per country), a private drive for recordings, a separate restricted file for code-to-contact mapping.
- **Cost:** incentives are 15 x ฿500 for Thailand and 15 x Rp150,000 for Indonesia, plus the pilot interviews (our proposal).

### 6b. Timeline (our proposal; Phase 2 calendar dates are not fixed in the docs yet)

| Step | When | Output |
|---|---|---|
| 1. Native-speaker review of the Thai and Indonesian scripts; fill `[X]`, `[N]`, price card; fix recruiting message | Week 1 | Final scripts and price card |
| 2. Start recruiting in both countries (section 3d). Run the 12-question survey (market.md 7b) in parallel | Week 1 onwards | Candidate list; survey results |
| 3. **Pilot: 2 interviews first** (1 in Thailand and 1 in Indonesia, or 2 in one country if capacity is tight) | End of week 1 or start of week 2 | Fix unclear questions, timing, the price card, the M5 ask. Pilot results are **not** counted in the 15 |
| 4. Run interviews: 15 per country, about 3 to 4 per week per country | Weeks 2 to 5 | Filled scoring sheets |
| 5. Weekly 30-minute review of both tallies (no early verdict, no changes to thresholds) | Weekly | Notes on patterns only |
| 6. **Verdict meeting**: apply section 2b and 2c to each country | Week 5 or 6, **before the Phase 3 build starts** | Written verdict per country, signed off by the founders |

**Rule:** Phase 3 does not begin until both countries have a verdict. A pilot interview is not counted unless the script did not change after it.

---

## 7. Sources

Source numbers refer to `docs/research/market.md` section 8. No new research was done for this kit.

| Ref | Claim in this kit | Source |
|---|---|---|
| Method and 7a to 7e | Screener, 15-minute guide, thresholds M1 to M5, survey, recruiting channels, Indonesia kit | `docs/research/market.md` section 7 |
| Thresholds, "what would change it", gaps | Beachhead rule and open gaps | `docs/research/summary.md` sections 2 and 9 |
| Segments and exclusions | Ploy, Ning, Khun Pete; micro and TikTok-live sellers excluded | `docs/research/personas.md` section 2 |
| [7] | Thailand rollback ends 31 May 2027; 1.02M individuals eligible | The Nation Thailand, 28 Oct 2026. https://www.nationthailand.com/business/economy/40072839 |
| [48] | Rollback criteria and registration | Thai PBS, 2 Nov 2026. https://www.thaipbs.or.th/news/content/572014 |
| [20] | Indonesia 50% service-fee discount live 25 Oct 2026 | ANTARA, 16 Oct 2026. https://www.antaranews.com/berita/5792173/umkm-dapat-potongan-biaya-marketplace-50-persen-mulai-25-oktober |
| [79] | Many Indonesian sellers do not know about the discount | Sumatera Ekspres, 1 Nov 2026. https://sumateraekspres.bacakoran.co/berita-utama/read/126194/banyak-pelaku-umk-belum-tahu-diskon-biaya-admin-marketplace-50-persen-mulai-25-oktober-2026 |
| [141][142] | Thai tool price band; ฿390 anchor | LnwShop pricing https://www.lnwshop.com/pricing ; Tellsell https://tellsell.app/ (both accessed 2026-12-15) |
| [126][127] | Indonesian tool prices, Rp75k to 445k; Rp150k anchor | Berdu https://berdu.id/harga ; OrderOnline https://orderonline.id/harga (accessed 2026-12-15) |
| [72] | THECA 500+ operator survey; ~8 to 9K Facebook group | Posttoday, 14 May 2026. https://www.posttoday.com/smart-sme/742381 |
| [229][230][46][43] | THECA complaints; SME federation; wholesale markets; training programmes | Thai PBS Policy Watch 12 Nov 2026 https://policywatch.thaipbs.or.th/article/economy-316 ; Pattaya Mail 2 Nov 2026 https://www.pattayamail.com/?p=570521 ; Thai PBS 8 Jul 2026 https://www.thaipbs.or.th/news/content/508035 ; Chiang Rai Times 30 Sep 2025 https://www.chiangraitimes.com/business/e-commerce-platforms-raise-fees/ |
| [231][116][203][142][92][232][93][123] | Thai recruiting channels and platform steering limits | See market.md section 8 (LnwShop FAQ, Page365, LINE MyShop https://lineforbusiness.com/th/service/myshop, Tellsell, Southern Whale, Content Shifu, ooiweb, CafeF 12 Oct 2026) |
| [68][67][108][158][106][227] | Indonesian recruiting channels | Beritasatu 15 and 17 May 2026 https://www.beritasatu.com/ekonomi/2994234/seller-ramai-ramai-kabur-aja-dulu-dari-marketplace-ngaku-tercekik ; KiriminAja https://kiriminaja.com/ ; Biteship https://biteship.com/id ; Scalev https://scalev.id/ ; MicroSave https://microfinancegateway.org/slide-deck/2025/09/landscape-and-financial-access-of-social-commerce-sellers-in-indonesia (2025-09) |
| PDPA, UU PDP, GR 33/2026 | Data-protection laws named in the consent note | `docs/research/notes/tech-stack-hosting.md` (Thailand PDPA B.E. 2562; Indonesia PDP Law 27/2022 and GR 33/2026, per Rödl & Partner, 3 Nov 2026) |

**Unverified items in this kit:**
1. Whether and how the PDPA and UU PDP apply to pre-launch founder interviews. The legal opinion on the team-actions list should settle this.
2. The Indonesian "growing operator" cut-off against the micro and small turnover limits (section 3a).
3. THECA's contact route, the name of its Facebook group, and whether MicroSave will share seller contacts.
4. Pantip, Kaskus and Facebook seller groups as recruiting channels (no matching threads sampled in our research).
5. All amounts and sample sizes marked "our proposal": incentives, the 90-day retention period, the 15-per-segment quota flex, the 2-pilot rule, and the timeline weeks.
6. The Thai and Indonesian scripts are machine-drafted. A native speaker must review them before use.
