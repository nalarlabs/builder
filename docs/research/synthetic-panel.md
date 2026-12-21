# Synthetic seller panel

Written 2026-12-21. A reusable set of seven role-played sellers from Thailand and Indonesia, built from our desk research, that we can ask for quick feedback on ideas, wording, prices and screens.

> **Synthetic feedback — confirm in real interviews.** The panel is a thinking tool built from `personas.md`, which itself is built from desk research. No seller on this panel is real, and no seller has been interviewed yet. Nothing the panel says is evidence.

## 1. What it is

Seven Claude subagents (Sonnet), one per persona, in `.claude/agents/persona-*.md`. Each file holds:
- who the seller is (age, city, what they sell, monthly orders, team, phone, daily apps, tech comfort), their week, jobs to be done, fears, what they pay for tools today, how they talk, what makes them trust or drop a tool, and the competitors they know;
- a **research facts** list with source tags from `personas.md`, `market.md`, `payments.md`, `shipping.md` and `competitors.md`; every detail not from research is tagged `[invented]`;
- the same answering rules for all seven: stay in character, be short and concrete, don't be polite to please, answer yes/no questions with **Yes / Maybe, if… / No** first, end with `(guess, not from research)` when an answer leans on invented detail, and know nothing about our product or prices unless shown.

The `/panel` skill (`.claude/skills/panel/SKILL.md`) asks them in parallel and summarises.

## 2. Who is on it

| Key | Name | Country | Who | Source | Default stance |
|---|---|---|---|---|---|
| `ploy` | Ploy | TH | Own-label skincare brand, ~400 orders/month, Shopee + TikTok Shop + LINE OA | Persona A | Interested but guarded; fears looking cheap |
| `ning` | Ning | TH | Bobae market clothing seller, ~100 orders/month, LINE + transfer slips, phone only | Persona B | Wary of monthly bills and "a website" |
| `pete` | Khun Pete | TH | Multi-marketplace reseller, ~2,000 orders/month, 4 staff, above the relief cap | Persona C (secondary) | Transactional; wants sync, not design |
| `sekar` | Sekar | ID | Own-label modest fashion, ~500 orders/month, TikTok Shop + Shopee + Tokopedia + IG | Persona D | Interested; compares with free local tools |
| `rina` | Bu Rina | ID | WhatsApp + COD daster reseller, ~150 orders/month, phone only | Persona E | Tired and money-tight; COD losses hurt |
| `skeptic-th` | Jay | TH | TikTok Live seller, checkout inside TikTok, impulse buyers | Section 2, "not a persona" | **No** — explains why |
| `skeptic-id` | Dewi | ID | Part-time micro Shopee seller, Rp15–35k items, has the 50% fee discount | Section 2, "not a persona" | **No** — explains why |

The two skeptics are sellers we chose **not** to design for (`personas.md` section 2). Their job is to say no and why, so we hear the case against us every time.

## 3. How to use it

Type in Claude Code:

| Command | What happens |
|---|---|
| `/panel <question>` | All 7 answer in parallel (Sonnet, low effort), then a summary |
| `/panel th <question>` | Ploy, Ning, Pete and Jay only |
| `/panel id <question>` | Sekar, Bu Rina and Dewi only |
| `/panel <name> <question>` | One persona at more depth; keep asking follow-ups and the same persona answers with memory of the conversation. Names: `ploy`, `ning`, `pete`, `sekar`, `rina`, `skeptic-th` (or `jay`), `skeptic-id` (or `dewi`) |

To show a screen: put a screenshot path or a prototype URL in the question (for example `/panel what would you tap first? prototype/screens/onboarding.png`). For a URL, Claude opens it, takes a 390px phone screenshot and shows that to the personas.

The summary always has: where they agree, where they split (by country or persona), the strongest objection, how strong the signal is, what to test in real interviews, the line **"Synthetic feedback — confirm in real interviews"**, and 1–3 questions to add to `interview-kit.md`.

**Tips**
- Ask neutral questions. "Would you pay ฿390 for 150 checkouts?" is fine; "Wouldn't it be great to stop paying 20% fees?" will get you flattery.
- Show exactly the words and numbers a seller would see. The personas don't know our plans or prices unless you put them in the question.
- If five or more say "Yes" and the skeptics don't push back, treat the question as leading and rephrase.

## 4. What it is good for

- **Stress-testing an idea** before spending design or build time: who would object, and why.
- **Wording**: is a label, plan name or button clear to a Thai or Indonesian seller who doesn't know tech words?
- **Pricing reactions**: which anchor each persona compares against (LINE MyShop free + 3%, Berdu Rp75k, Shopify ฿790), and where the price feels heavy.
- **Prioritising**: which of two features each persona would notice first.
- **Preparing interviews**: turning objections into open questions for the real 15 + 15 interviews.

## 5. What it is NOT

- **Not evidence.** It can only recombine what's already in our research and fill gaps with guesses. It cannot tell us anything new about real sellers.
- **Not a replacement for interviews** or the decision thresholds in `interview-kit.md` section 2. Never count a panel answer toward M1–M5.
- **Not a market size or willingness-to-pay number.** Seven role-plays are not a sample.
- **Not neutral by default.** Language models lean agreeable; the rules and skeptics push against that, but check the "(guess, not from research)" notes and the signal-strength line.
- **Not a native-speaker check.** Thai and Indonesian words in answers are flavour, not reviewed translations.

## 6. Test runs (2026-12-21)

Run with the persona files through the general-purpose fallback described in the skill (Sonnet, low effort), because new agent types only load in a fresh session.

**Test 1: "Would you pay ฿390 / Rp149,000 a month for 150 checkouts?"** (all 7, question exactly as written)

| Persona | Answer | Main reason |
|---|---|---|
| Ploy (TH) | Maybe, if… | ฿390 is fine next to what she pays, but only ~60 own-channel orders; wants a free trial, no surprise overage, catalog moved fast |
| Ning (TH) | Maybe, leaning no | ฿390 = 15–20 tops' profit; prefers LINE MyShop's "free + 3%, pay only when I sell"; would pay to stop copying addresses and checking slips |
| Khun Pete (TH) | No (maybe if it syncs stock) | Price irrelevant; it replaces nothing he pays for; wants overage price up front |
| Sekar (ID) | Maybe, leaning no | Price inside her range; 150 is 3× her own-link orders; compares with Scalev free |
| Bu Rina (ID) | No | Pays nothing today; half her orders are COD, so a "checkout" isn't money in hand; would rather pay per completed order |
| Jay (TH skeptic) | No | Buyers pay inside TikTok Live; never paid monthly |
| Dewi (ID skeptic) | No | 40 orders of Rp20k; 50% fee discount; free tools exist |

What it showed: 0 of 7 yes. Five of seven asked **"what is a checkout?"** (does COD count, chat orders, only paid ones?). Four think 150 is far more than their own-channel volume. Two anchor on "pay only when I sell" (LINE MyShop 3%).

**Test 2: first reaction to a prototype screen** (TH personas: `docs/design/prototype-screens/TH-390-02-editor.png`; ID personas: `ID-390-08-dashboard.png`)

- Sample content read as someone else's shop ("Rin Skin isn't me", "Sekar Studio, is this somebody's?"). Say plainly that it is sample content.
- TH editor: the blue **เผยแพร่ (Publish)** is the loudest button, and all four Thai personas were afraid to press it. **ส่วนต่าง ๆ** (sections) was unclear to all four. No visible way to add products. Ploy worried the sample "free shipping over ฿1,000" banner would go live.
- ID home: the **4/7 checklist shows payment and publish already ticked**, which confused or scared all three ("did it take my KTP?", "is my empty shop live?"). The toast "…**contoh** sudah aktif" (sample … already active) made them unsure whether payment is real. **Paket** was read as a parcel, not a price plan. Sekar asked for a "see my shop" button.
- The skeptics stayed in role: Jay said "buyers won't leave the live", and Dewi said she'd add one product and quit.

**Fixes made after testing:** Bu Rina answered entirely in Indonesian and Dewi opened in Indonesian. The rule is now "write in English, only single words in Thai/Indonesian". Every answer ended with a bare "(guess, not from research)", which made the tag meaningless. The tag now has to name what is guessed, and appears only when the answer depends on it. A Bu Rina re-run confirmed both fixes. The personas were distinct and not too positive, so their character content was not changed.

## 7. Log: panel vs real sellers

Add a row each time a panel answer is worth checking. Fill the last two columns after the Phase 2 interviews.

| Date | Question (short) | Who asked | What the panel said | What real sellers said (date, n) | Match? |
|---|---|---|---|---|---|
| 2026-12-21 | Pay ฿390 / Rp149,000 a month for 150 checkouts? | All 7 | 0 yes, 3 maybe (leaning no), 4 no. "Checkout" unclear (5/7); 150 too many for own-channel volume; "pay only when I sell" anchor | | |
| 2026-12-21 | First reaction: TH phone editor, ID phone home | All 7 | Afraid to tap Publish; pre-ticked checklist scares; "contoh", "Paket", "ส่วนต่าง ๆ" unclear; sample shop read as someone else’s | | |
