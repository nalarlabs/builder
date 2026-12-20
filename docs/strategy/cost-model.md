# Cost model: how much money we need to prepare

File: `docs/strategy/cost-model.xlsx`. It is built by `docs/strategy/cost-model-build/build_cost_model.py` and checked by `calc_and_check.py`, so it can be rebuilt after a structural change. Day-to-day, edit the blue cells in the xlsx directly.
Status: **proposal for founder review** (2026-12-19). All amounts in USD unless stated. Rates: USD 1 = THB 33.5 = IDR 16,500 (editable).

---

## 1. The answer (base case)

| Headline number | Lean | **Base** | Fast |
|---|---|---|---|
| **Total money to prepare** (lowest point of cumulative cash) | $751,000 | **$855,000** (about Rp14.1bn / ฿28.6M) | $805,000 |
| Monthly burn now (Jan 2027) | $18,400 | $21,900 | $21,900 |
| Net monthly burn at launch | $36,000 | $45,900 | $53,400 |
| Public launch | Apr 2028 | Jan 2028 | Dec 2027 |
| Break-even month | Oct 2031 | **Aug 2030** | Sep 2029 |
| Months from launch to break-even | 43 | 32 | 22 |
| Paying sellers needed to break even | 1,828 | 3,250 | 3,947 |
| Paying sellers 24 months after launch | 1,199 | 2,200 | 5,024 |
| Cost to serve one paying seller a month | $4.95 | $5.92 | $4.98 |
| Cost to acquire one paying seller | $111 | $86 | $71 |
| Payback on that cost (months) | 9.9 | 8.4 | 6.3 |
| Team at launch | 9 | 13 | 17 |
| Runway on $800,000 | lasts | 34 months (runs out Oct 2029) | 30 months |

**What this says, in plain words**

1. **Plan to prepare about $1.0M for the base case:** $855,000 to reach break-even (15% contingency already inside) plus a buffer of about 3 to 4 months of launch-level burn. $800,000 runs out in October 2029, ten months before break-even.
2. **Lean is not cheaper, only slower.** A smaller team saves money each month but brings fewer sellers, so it burns for 43 months after launch and needs $751,000, almost as much as the base case.
3. **Fast needs less money than base**, because it reaches break-even 10 months sooner. It is also the riskiest case: it assumes 9% sign-up-to-paying, 3.5% churn and 9% monthly sign-up growth, none of which we have measured.
4. **The number that matters most is paying sellers.** The base case needs about 3,250 paying sellers to break even, about 1,600 per country. Changing base sign-up-to-paying from 8% to 6% raises the money needed from $855,000 to $1.11M and pushes break-even to month 47 after launch (test run below).

### Where the base-case money goes (until the lowest cash point, July 2030)

| Category | Cost |
|---|---|
| Team | $914,000 |
| Research and go-to-market | $253,000 |
| Infrastructure | $97,000 |
| Setup and admin | $72,000 |
| Payment (partner fees) | $26,000 |
| Contingency (15%) | $204,000 |
| **Total costs** | **$1,567,000** |
| Paid for by seller revenue | $712,000 |
| **Money we must prepare** | **$855,000** |

### Base-case costs by phase

| Phase | Months | Total costs |
|---|---|---|
| Phase 2: design and interviews | Jan to Mar 2027 | $50,800 |
| Phase 3: build | Apr to Sep 2027 | $134,300 |
| Closed beta | Oct to Dec 2027 | $82,400 |
| Launch year 1 | 2028 | $443,000 |
| Launch year 2 | 2029 | $512,900 |

---

## 2. Tabs

| Tab | What it holds |
|---|---|
| **Assumptions** | Every input in one place: blue cells, each with a source or "our estimate". B5 picks the scenario the monthly tabs show; B6 is the funding amount used for runway. Sections: exchange rates and timing, scenario levers, plans and prices, team (salary, on-costs, joins and headcount per scenario), infrastructure, payment costs, one-off items, running admin and go-to-market, cost to acquire by channel |
| **Timeline** | 60 months from January 2027: phase per month (Phase 2, Phase 3 build, closed beta, launch year 1, launch year 2, after year 2) |
| **Costs by month** | Team, infrastructure, payment, setup and admin, research and go-to-market, contingency; totals per phase and up to the lowest cash point at the bottom |
| **Revenue by month** | Sign-ups, new and paying sellers per country (founding sellers tracked apart, with their discount), sellers by plan, checkouts, plan fees, overage, add-ons, unpaid fees and the cost to collect |
| **Cash flow** | Net cash flow, cumulative cash, lowest point (= money to prepare), break-even month, runway against B6 |
| **Scenarios** | The full monthly model run three times (lean, base, fast) with a comparison table on top. A check cell confirms the selected scenario matches the Cash flow tab |
| **Unit economics** | Cost to serve and gross margin per plan and country; blended revenue, contribution, cost to acquire, payback and lifetime value; cost to acquire by channel |
| **Summary** | The 6 headline numbers per scenario (money rows also in rupiah and baht), context rows, model checks, and two charts: money to prepare and cumulative cash by month |

The model runs 60 months, not the 36 that "months 1 to 24 after launch" needs, because the base case breaks even 32 months after launch. Months 1 to 24 after launch are labelled "Launch year 1" and "Launch year 2".

---

## 3. Key assumptions and where they come from

| Area | Base value | Source |
|---|---|---|
| Plans | Starter ฿390 / Rp149,000; Pro ฿890 / Rp349,000; Growth ฿1,890 / Rp749,000; mix 70 / 22 / 8% | `business-model.md` 3; mix is our estimate |
| Average plan price per paying seller | $18.51 Thailand, $14.61 Indonesia | Formula from the above |
| Sign-ups at launch, per month | 200 organic + 187 from ads in Thailand; 300 + 187 in Indonesia | `gtm.md` 6; our estimate |
| Organic growth | 7% a month for 24 months after launch, then flat | Our estimate |
| Sign-up to paying | 8% | `gtm.md` 6 funnel; our estimate |
| Churn | 4% a month | Our estimate |
| Founding sellers | 50 per country, 60% start paying at launch, 30% off for life | `gtm.md` 4a, 5 |
| Salaries | Jakarta senior engineer IDR 25M, mid IDR 15M, designer IDR 16M, PM IDR 22M; Bangkok country lead THB 60,000 | `notes/gtm-and-costs-notes.md` 1; support and sales roles are our estimates (no source found) |
| On-costs | Indonesia BPJS (Kesehatan 4% capped, JHT 3.7%, JP 2% capped, JKK 0.24%, JKM 0.3%) plus THR; Thailand social security 5% capped at ฿875 plus one month's bonus | notes 1; THR and Thai bonus unverified |
| Hosting | $150 dev + $450 production fixed; $0.60 per paying store, free stores at 25% of that | `tech-options.md` 7; split is our estimate |
| Messages | WhatsApp login code $0.025 (ID), $0.0113 (TH); automation $0.0263 per WhatsApp message (ID), ฿0.06 per LINE message (TH) | `tech-options.md` 7.5; notes 3 (third party) |
| Partner sub-accounts | From month 22 (Oct 2028), 40% of paying sellers; ฿60 (Stripe TH) and Rp25,000 (xenPlatform, unverified) per seller a month | `payments-partnership.md` 2 |
| Collecting our fee | 2.5% + $0.10 per paying seller; 5% never paid | `business-model.md` 6 |
| Company and legal | $21,600 of one-off setup | `legal-setup.md` 3 |
| Go-to-market | Ads $1,500 per country a month; content $600, community $500, meetups $500 per country a month; launch $6,000 per country | `gtm.md`; our estimates |
| Contingency | 15% on all costs | User brief |

Not included: founders' past costs, a PT PMA's IDR 2.5bn paid-up capital (legal-setup option 2; a cash timing item, not a cost), partner referral commissions (zero until confirmed), annual-prepay cash timing, taxes on profit.

---

## 4. How it was checked

- **Recalculated outside Excel.** This Mac has no LibreOffice, and Excel automation was blocked, so every formula was calculated with the open-source `formulas` Python engine: **19,469 formulas, 0 errors** (no #REF!, #DIV/0!, #NAME? or #VALUE!). The calculated values are saved in the file, and Excel recalculates everything on open.
- **Built-in checks, all 0:** the Scenarios engine equals the monthly tabs for the selected scenario; phase totals equal the monthly total; the plan mix adds to 100%.
- **Two-assumption test:** base sign-up-to-paying 8% to 6%, and senior engineer salary IDR 25M to 35M:

| | Before | After |
|---|---|---|
| Base money to prepare | $855,082 | $1,107,272 |
| Base break-even | 32 months after launch | 47 months after launch |
| Month-1 burn (base and fast) | $21,918 | $23,487 |
| Month-1 burn (lean, 1 senior engineer) | $18,355 | $19,140 |
| Fast money to prepare | $804,840 | $855,055 (salary only) |

  Totals moved in the right direction and only where they should: the conversion change hit only the base case.
- **Not checked:** the workbook has not been opened in Excel or Google Sheets by us. Please open it once and confirm the Summary tab matches the table in section 1.

---

## 5. What would change the answer most

| If this is wrong | Effect |
|---|---|
| Sign-up to paying is 6%, not 8% | +$252,000 needed; break-even 15 months later |
| Churn is 6%, not 4% | Fewer sellers stay; break-even moves out of reach for lean (not run; try it in C28) |
| Most store orders stay on the marketplace, so sellers sit on Free or Starter | Average price falls; change the mix in Assumptions section 3 |
| A Thai lead or senior engineers cost more | Each extra $1,000 a month of team cost from month 1 adds about $49,000 to the money needed (our arithmetic: 43 months to the lowest cash point × $1,000 × 1.15 contingency) |
| Partners charge per sub-account and we absorb it | About $0.66 per paying seller a month; choose Stripe's "Stripe handles pricing" option in Thailand |
