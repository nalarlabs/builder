"""Build docs/strategy/cost-model.xlsx with live formulas.

Run:  python build_cost_model.py <output.xlsx>
Every assumption lives on the Assumptions tab (blue cells). The monthly tabs
show the scenario picked on Assumptions!B5. The Scenarios tab recomputes the
same monthly engine for all three scenarios side by side, so its numbers can be
compared at once; a check cell confirms both engines agree.
"""
import sys
from datetime import date
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter as L
from openpyxl.comments import Comment
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.chart import BarChart, LineChart, Reference

OUT = sys.argv[1] if len(sys.argv) > 1 else "cost-model.xlsx"
N = 60            # months modelled, Jan 2027 to Dec 2031
C0 = 3            # first month column (C)
MC = lambda m: L(C0 + m - 1)          # column letter of month m
LASTC = MC(N)

# ---------- styles ----------
F = "Arial"
f_base = Font(name=F, size=10)
f_in = Font(name=F, size=10, color="0000FF")
f_link = Font(name=F, size=10, color="008000")
f_b = Font(name=F, size=10, bold=True)
f_title = Font(name=F, size=14, bold=True, color="02093A")
f_h = Font(name=F, size=11, bold=True, color="02093A")
f_note = Font(name=F, size=9, italic=True, color="615D59")
fill_h = PatternFill("solid", fgColor="F6F5F4")
fill_key = PatternFill("solid", fgColor="FFFF00")
fill_tot = PatternFill("solid", fgColor="E6F3FE")
thin = Side(style="thin", color="E6E6E6")
b_bot = Border(bottom=thin)
USD = '$#,##0;($#,##0);"-"'
USD2 = '$#,##0.00;($#,##0.00);"-"'
NUM = '#,##0;(#,##0);"-"'
NUM1 = '#,##0.0;(#,##0.0);"-"'
PCT = '0.0%;(0.0%);"-"'
DT = 'mmm yyyy'
THB = '"฿"#,##0;("฿"#,##0);"-"'
IDR = '"Rp"#,##0;("Rp"#,##0);"-"'

wb = Workbook()
wsA = wb.active; wsA.title = "Assumptions"
wsT = wb.create_sheet("Timeline")
wsC = wb.create_sheet("Costs by month")
wsR = wb.create_sheet("Revenue by month")
wsF = wb.create_sheet("Cash flow")
wsS = wb.create_sheet("Scenarios")
wsU = wb.create_sheet("Unit economics")
wsY = wb.create_sheet("Summary")
for ws in wb.worksheets:
    ws.sheet_view.showGridLines = False


def q(ws):
    return "'%s'" % ws.title if " " in ws.title else ws.title


def put(ws, ref, v, font=f_base, fmt=None, fill=None, bold=False):
    c = ws[ref]
    c.value = v
    c.font = Font(name=F, size=font.size, bold=bold or font.bold, italic=font.italic, color=font.color)
    if fmt:
        c.number_format = fmt
    if fill:
        c.fill = fill
    return c

# =====================================================================
# ASSUMPTIONS
# =====================================================================
A = {}       # key -> absolute ref 'Assumptions'!$B$n
LV = {}      # lever key -> row
ws = wsA
ws.column_dimensions["A"].width = 58
for col, w in zip("BCDEFG", (14, 14, 14, 14, 16, 70)):
    ws.column_dimensions[col].width = w
put(ws, "A1", "Cost model: web builder for Thailand and Indonesia", f_title)
put(ws, "A2", "All amounts in USD unless stated. Change any blue cell; every tab updates. Full explanation: docs/strategy/cost-model.md", f_note)
put(ws, "A3", "Legend: blue text = input you can change · black = formula · green = link from another tab · yellow fill = key choice", f_note)
put(ws, "A5", "Scenario shown in the monthly tabs (1 = Lean, 2 = Base, 3 = Fast)", f_b)
put(ws, "B5", 2, f_in, fill=fill_key)
put(ws, "C5", '=CHOOSE($B$5,"Lean","Base","Fast")', f_b)
dv = DataValidation(type="list", formula1='"1,2,3"', allow_blank=False)
ws.add_data_validation(dv); dv.add("B5")
put(ws, "A6", "Funding amount to test runway against (USD)", f_b)
put(ws, "B6", 800000, f_in, USD, fill_key)
put(ws, "G6", "Our placeholder: change to the amount you plan to raise or put in.", f_note)
SEL = "Assumptions!$B$5"
A["funding"] = "Assumptions!$B$6"

r = 8


def section(title, headers):
    global r
    r += 1
    put(ws, f"A{r}", title, f_h)
    r += 1
    for i, h in enumerate(headers):
        c = put(ws, f"{L(1+i)}{r}", h, f_b, fill=fill_h)
    r += 1


def inp(key, label, value, unit, source, fmt=NUM, formula=False):
    """General input: A label, B value, C unit, G source."""
    global r
    put(ws, f"A{r}", label)
    put(ws, f"B{r}", value, f_base if formula else f_in, fmt)
    put(ws, f"C{r}", unit, f_note)
    put(ws, f"G{r}", source, f_note)
    A[key] = f"Assumptions!$B${r}"
    r += 1


def lever(key, label, vals, unit, source, fmt=NUM):
    global r
    put(ws, f"A{r}", label)
    for col, v in zip("BCD", vals):
        put(ws, f"{col}{r}", v, f_in, fmt)
    put(ws, f"E{r}", f"=CHOOSE($B$5,B{r},C{r},D{r})", f_base, fmt)
    put(ws, f"F{r}", unit, f_note)
    put(ws, f"G{r}", source, f_note)
    LV[key] = r
    r += 1


section("1. Exchange rates, timing and contingency", ["Item", "Value", "Unit", "", "", "", "Source"])
inp("fx_thb", "Thai baht per US dollar", 33.5, "THB per USD", "Our estimate; check the rate on the day you use the model", '#,##0.00')
inp("fx_idr", "Indonesian rupiah per US dollar", 16500, "IDR per USD", "Our estimate; check the rate on the day you use the model")
inp("start", "Model start (month 1)", date(2027, 1, 1), "date", "Phase 2 starts January 2027 (user brief)", DT)
inp("p2", "Phase 2 length (design + interviews)", 3, "months", "docs/strategy/roadmap.md (Jan to Mar 2027)")
inp("gmonths", "Months after launch that organic sign-ups keep growing", 24, "months", "Our estimate; sign-ups stay flat after this")
inp("cont", "Contingency on all costs", 0.15, "%", "User brief: default 15%", PCT)
ws[A["cont"].split("!")[1].replace("$", "")].fill = fill_key

section("2. Scenario levers (team size, launch speed, seller growth)",
        ["Item", "Lean", "Base", "Fast", "Live (selected)", "Unit", "Source"])
lever("beta", "Closed beta starts (month number)", (13, 10, 9), "month #", "roadmap.md: base beta Oct 2027 (month 10); lean and fast are our estimates")
lever("launch", "Public launch (month number)", (16, 13, 12), "month #", "roadmap.md: base launch Jan 2028 (month 13); lean Apr 2028, fast Dec 2027")
lever("beta_n", "Founding (beta) sellers per country", (30, 50, 80), "sellers", "gtm.md 5: 50 per country in the base case; our estimate")
lever("org_th", "Organic sign-ups per month at launch, Thailand", (150, 200, 250), "sign-ups", "Our estimate (no benchmark found; gtm.md 6)")
lever("org_id", "Organic sign-ups per month at launch, Indonesia", (200, 300, 400), "sign-ups", "Our estimate (larger seller base; gtm.md 6)")
lever("org_g", "Monthly growth of organic sign-ups (first 24 months after launch)", (0.06, 0.07, 0.09), "% a month", "Our estimate", PCT)
lever("ads", "Paid ads per country per month, from launch", (500, 1500, 4000), "USD", "gtm.md 4b; our estimate", USD)
lever("conv", "Sign-up to paying seller", (0.08, 0.08, 0.09), "%", "gtm.md 6: 40% publish x 50% first checkout x 40% pay = 8%; our estimate", PCT)
lever("churn", "Monthly churn of paying sellers", (0.04, 0.04, 0.035), "% a month", "Our estimate (gtm.md 6)", PCT)
lever("sub_m", "Partner sub-accounts start (month number)", (28, 22, 20), "month #", "payments-partnership.md 2: at about 1,000 stores; month is our estimate", NUM)

section("3. Plans and prices (see docs/strategy/business-model.md section 3)",
        ["Plan", "Checkout limit", "Thailand (THB)", "Indonesia (IDR)", "Mix of paying sellers", "Avg checkouts / month", "Source"])
TIER = {}
for name, lim, th, idr, mix, avg, src in [
    ("Free", 15, 0, 0, None, 6, "business-model.md 3; free stores are not paying sellers"),
    ("Starter", 150, 390, 149000, 0.70, 60, "Price matches the interview-kit M3 threshold (฿390 / Rp150,000); mix and checkouts our estimate"),
    ("Pro", 600, 890, 349000, 0.22, 300, "business-model.md 3; our proposal"),
    ("Growth", 2000, 1890, 749000, 0.08, 1000, "business-model.md 3; our proposal"),
]:
    put(ws, f"A{r}", name)
    put(ws, f"B{r}", lim, f_in, NUM)
    put(ws, f"C{r}", th, f_in, THB)
    put(ws, f"D{r}", idr, f_in, IDR)
    if mix is not None:
        put(ws, f"E{r}", mix, f_in, PCT)
    put(ws, f"F{r}", avg, f_in, NUM)
    put(ws, f"G{r}", src, f_note)
    TIER[name] = r
    r += 1
rs, rg = TIER["Starter"], TIER["Growth"]
put(ws, f"A{r}", "Check: mix adds up to 100%", f_note)
put(ws, f"E{r}", f"=SUM(E{rs}:E{rg})", f_base, PCT)
r += 1
MIX = f"Assumptions!$E${rs}:$E${rg}"
inp("arpu_th", "Average plan price per paying seller, Thailand (USD a month)",
    f"=SUMPRODUCT($E${rs}:$E${rg},$C${rs}:$C${rg})/{A['fx_thb']}", "USD", "Formula: mix x price / exchange rate", USD2, True)
inp("arpu_id", "Average plan price per paying seller, Indonesia (USD a month)",
    f"=SUMPRODUCT($E${rs}:$E${rg},$D${rs}:$D${rg})/{A['fx_idr']}", "USD", "Formula", USD2, True)
inp("chk_pay", "Average checkouts per paying seller a month",
    f"=SUMPRODUCT($E${rs}:$E${rg},$F${rs}:$F${rg})", "checkouts", "Formula", NUM1, True)
A["chk_free"] = f"Assumptions!$F${TIER['Free']}"
inp("overage", "Overage revenue (extra checkouts) as % of plan revenue", 0.03, "%", "Our estimate (business-model.md 3a)", PCT)
inp("disc", "Founding seller discount", 0.30, "%", "gtm.md 4a: 30% off for as long as they stay", PCT)
inp("fconv", "Beta sellers who start paying at launch", 0.60, "%", "gtm.md 5: 30 of 50 commit to pay", PCT)
inp("uptake", "Paying sellers who buy the chat automation add-on", 0.15, "%", "Our estimate", PCT)
inp("addon_th", "Chat automation add-on price, Thailand", 149, "THB a month", "business-model.md 5; our proposal", THB)
inp("addon_id", "Chat automation add-on price, Indonesia", 99000, "IDR a month", "business-model.md 5: priced above the WhatsApp cost; our proposal", IDR)
inp("msgs", "Automated messages per add-on user a month", 150, "messages", "Our estimate (quota: 500 on LINE in Thailand, 150 on WhatsApp in Indonesia)")
inp("tmpl_share", "New paying sellers who buy a premium template", 0.05, "%", "Our estimate", PCT)
inp("tmpl_th", "Premium template price, Thailand", 990, "THB one-off", "business-model.md 5; our proposal", THB)
inp("tmpl_id", "Premium template price, Indonesia", 349000, "IDR one-off", "business-model.md 5; our proposal", IDR)
inp("unpaid", "Plan fees billed but never paid", 0.05, "% of billed", "business-model.md 6c; our estimate", PCT)
inp("free_ratio", "Active free stores per paying seller", 3, "stores", "Our estimate", NUM1)
inp("ref_share", "New paying sellers who came by referral", 0.10, "%", "gtm.md 4: 10 of the first 100", PCT)
inp("aff", "Coach (affiliate) commission as % of plan revenue", 0.03, "%", "gtm.md 4: 15% of sellers via coaches x 20% commission", PCT)
inp("partner_comm", "Partner referral commission per checkout", 0, "USD", "business-model.md 5: zero until a partner confirms a rate", USD2)

section("4. Team (monthly salary in local currency; joins and headcount per scenario)",
        ["Role", "Location", "Monthly salary (local)", "On-cost %", "Tools / month (USD)", "Monthly cost (USD)", "Source"])
# extra team columns beyond G
TEAMHDR = ["Join Lean", "Join Base", "Join Fast", "Count Lean", "Count Base", "Count Fast", "Join live", "Count live", "Equipment one-off (USD)"]
hdr_row = r - 1
for i, h in enumerate(TEAMHDR):
    put(ws, f"{L(8+i)}{hdr_row}", h, f_b, fill=fill_h)
    ws.column_dimensions[L(8 + i)].width = 11
# on-cost inputs first (rows below the team table refer upward fine either way)
TEAM = [
    # role, loc, salary, tools, joins(L,B,F), counts(L,B,F), source
    ("Founder, CEO", "Jakarta", 30000000, 150, (1, 1, 1), (1, 1, 1), "Our estimate (founder pay)"),
    ("Founder, CTO", "Jakarta", 30000000, 150, (1, 1, 1), (1, 1, 1), "Our estimate (founder pay)"),
    ("Senior engineer (editor, storefront)", "Jakarta", 25000000, 150, (1, 1, 1), (1, 2, 2), "Top of IDR 15-25M senior range (notes/gtm-and-costs-notes.md 1)"),
    ("Engineer (mid)", "Jakarta", 15000000, 150, (4, 4, 2), (1, 2, 3), "Mid range IDR 10-15M (notes 1, interpretation)"),
    ("Product designer", "Jakarta", 16000000, 150, (1, 1, 1), (1, 1, 1), "Design engineer mid IDR 12-16M (notes 1)"),
    ("Product manager", "Jakarta", 22000000, 150, (13, 7, 4), (0, 1, 1), "PM IDR 15-33M senior (notes 1)"),
    ("Country lead, Thailand (sales, partners)", "Bangkok", 60000, 60, (10, 7, 5), (1, 1, 1), "Our estimate; no Bangkok sales salary found (notes 1 gap)"),
    ("Country lead, Indonesia (sales, partners)", "Jakarta", 18000000, 60, (10, 7, 5), (1, 1, 1), "Our estimate; no Jakarta sales salary found (notes 1 gap)"),
    ("Support and onboarding, Thailand", "Bangkok", 25000, 60, (13, 10, 9), (1, 1, 2), "Our estimate (notes 1 gap)"),
    ("Support and onboarding, Indonesia", "Jakarta", 7000000, 60, (13, 10, 9), (1, 1, 2), "Our estimate (notes 1 gap)"),
    ("Engineers added after launch", "Jakarta", 15000000, 150, (22, 19, 15), (1, 2, 3), "Mid range (notes 1, interpretation)"),
    ("Growth marketer (both countries)", "Jakarta", 15000000, 60, (16, 13, 9), (0, 1, 2), "Our estimate"),
]
t0 = r
r_onc = t0 + len(TEAM) + 2   # on-cost inputs placed after the team table
for i, (role, loc, sal, tools, joins, counts, src) in enumerate(TEAM):
    rr = t0 + i
    put(ws, f"A{rr}", role)
    put(ws, f"B{rr}", loc, f_in)
    put(ws, f"C{rr}", sal, f_in, '#,##0')
    # on-cost formula by country
    id_onc = (f"(MIN(C{rr},$B${r_onc+1})*$B${r_onc}+C{rr}*$B${r_onc+2}+MIN(C{rr},$B${r_onc+4})*$B${r_onc+3}"
              f"+C{rr}*($B${r_onc+5}+$B${r_onc+6}))/C{rr}+$B${r_onc+7}/12")
    th_onc = f"MIN(C{rr}*$B${r_onc+8},$B${r_onc+9})/C{rr}+$B${r_onc+10}/12"
    put(ws, f"D{rr}", f'=IF(B{rr}="Bangkok",{th_onc},{id_onc})', f_base, PCT)
    put(ws, f"E{rr}", tools, f_in, USD)
    put(ws, f"F{rr}", f'=C{rr}/IF(B{rr}="Bangkok",{A["fx_thb"]},{A["fx_idr"]})*(1+D{rr})+E{rr}', f_base, USD)
    put(ws, f"G{rr}", src, f_note)
    for j, v in enumerate(joins):
        put(ws, f"{L(8+j)}{rr}", v, f_in, NUM)
    for j, v in enumerate(counts):
        put(ws, f"{L(11+j)}{rr}", v, f_in, NUM)
    put(ws, f"N{rr}", f"=CHOOSE($B$5,H{rr},I{rr},J{rr})", f_base, NUM)
    put(ws, f"O{rr}", f"=CHOOSE($B$5,K{rr},L{rr},M{rr})", f_base, NUM)
    put(ws, f"P{rr}", 1200, f_in, USD)
t1 = t0 + len(TEAM) - 1
TEAM_R = {"sup_th": t0 + 8, "sup_id": t0 + 9}
TCOST = f"Assumptions!$F${t0}:$F${t1}"
TEQ = f"Assumptions!$P${t0}:$P${t1}"
TJOIN = {"live": f"Assumptions!$N${t0}:$N${t1}", 1: f"Assumptions!$H${t0}:$H${t1}", 2: f"Assumptions!$I${t0}:$I${t1}", 3: f"Assumptions!$J${t0}:$J${t1}"}
TCNT = {"live": f"Assumptions!$O${t0}:$O${t1}", 1: f"Assumptions!$K${t0}:$K${t1}", 2: f"Assumptions!$L${t0}:$L${t1}", 3: f"Assumptions!$M${t0}:$M${t1}"}
SUPCNT = {k: (f"Assumptions!${c1}${TEAM_R['sup_th']}", f"Assumptions!${c1}${TEAM_R['sup_id']}")
          for k, c1 in (("live", "O"), (1, "K"), (2, "L"), (3, "M"))}
A["supcost_th"] = f"Assumptions!$F${TEAM_R['sup_th']}"
A["supcost_id"] = f"Assumptions!$F${TEAM_R['sup_id']}"
r = t1 + 1
put(ws, f"A{r}", "Equipment: laptop per new hire (column P), our estimate. Tools: AI coding assistant (about USD 100, our estimate, unverified) plus other software.", f_note)
r = r_onc
for key, label, v, unit, src, fmt in [
    ("bpjs_kes", "Indonesia: BPJS Kesehatan (employer)", 0.04, "% of salary", "aseanbriefing.com social insurance guide; notes 1", PCT),
    ("kes_cap", "Indonesia: BPJS Kesehatan salary cap", 12000000, "IDR", "notes 1", '#,##0'),
    ("jht", "Indonesia: JHT old-age savings (employer)", 0.037, "% of salary", "bpjsketenagakerjaan.go.id; notes 1", PCT),
    ("jp", "Indonesia: JP pension (employer)", 0.02, "% of salary", "bpjsketenagakerjaan.go.id; notes 1", PCT),
    ("jp_cap", "Indonesia: JP salary cap", 11090000, "IDR", "notes 1 (from Mar 2026)", '#,##0'),
    ("jkk", "Indonesia: JKK work accident (lowest risk class)", 0.0024, "% of salary", "notes 1 (0.24% to 1.74%)", '0.00%'),
    ("jkm", "Indonesia: JKM death benefit", 0.003, "% of salary", "notes 1", '0.00%'),
    ("thr", "Indonesia: THR holiday bonus", 1, "months of salary a year", "By law after 12 months; unverified in our research (notes 1)", NUM1),
    ("th_sso", "Thailand: social security (employer)", 0.05, "% of wages", "KPMG Thailand tax flash 157; notes 1", PCT),
    ("th_cap", "Thailand: social security cap per employee", 875, "THB a month", "5% x THB 17,500 wage ceiling 2026-28; notes 1", '#,##0'),
    ("th_bonus", "Thailand: customary bonus", 1, "months of salary a year", "Customary, not law; unverified (notes 1)", NUM1),
]:
    inp(key, label, v, unit, src, fmt)

section("5. Infrastructure and tools", ["Item", "Value", "Unit", "", "", "", "Source"])
inp("dev_fixed", "Development and test hosting, from month 1", 150, "USD a month", "Our estimate (tech-options.md 7)", USD)
inp("prod_fixed", "Production hosting, database, monitoring, from beta", 450, "USD a month", "tech-options.md 7: under USD 1,000 a month below 1,000 stores; our split", USD)
inp("per_store", "Hosting, database and images per active store", 0.60, "USD a month", "tech-options.md 7: about USD 706 a month at 1,000 stores (deck v2 slide 9)", USD2)
inp("free_share", "Hosting cost of a free store, as share of a paying store", 0.25, "%", "Our estimate: free stores are small and get little traffic", PCT)
inp("email", "Email per checkout (2 emails)", 0.0002, "USD", "Amazon SES USD 0.10 per 1,000 (tech-options.md 5)", '$0.0000')
inp("otp_n", "Phone-login codes per seller a month", 2, "codes", "Our estimate (passkeys and long sessions cut codes; tech-options.md 5)")
inp("otp_th", "WhatsApp login code, Thailand", 0.0113, "USD", "tech-options.md 7.5 [69]", '$0.0000')
inp("otp_id", "WhatsApp login code, Indonesia", 0.025, "USD", "tech-options.md 7.5 [69]", '$0.0000')
inp("msg_th", "Automated LINE message, Thailand (LINE OA Pro extra message)", "=0.06/" + A["fx_thb"], "USD", "THB 0.06 per message; third party, help centre says 0.6 (notes 3)", '$0.0000', True)
inp("msg_id", "Automated WhatsApp utility message, Indonesia", 0.0263, "USD", "Third-party rate card, unverified (notes 3)", '$0.0000')
inp("saas", "Company software (workspace, design, code hosting, domains)", 100, "USD a month", "Our estimate", USD)

section("6. Payment costs we pay", ["Item", "Value", "Unit", "", "", "", "Source"])
inp("subfee_th", "Partner fee per active seller, Thailand (Stripe Connect, we set prices)", "=60/" + A["fx_thb"], "USD a month", "THB 60 (stripe.com/en-th/connect/pricing). Set to 0 if Stripe sets prices", USD2, True)
inp("subfee_id", "Partner fee per active sub-account, Indonesia (xenPlatform)", "=25000/" + A["fx_idr"], "USD a month", "About IDR 25,000, unverified (payments.md 3.1)", USD2, True)
inp("sub_share", "Paying sellers on partner sub-accounts once they start", 0.40, "%", "Our estimate", PCT)
inp("coll_pct", "Cost to collect our plan fee", 0.025, "% of collected", "Blend of card, QRIS 0.7%, PromptPay 1.65% (business-model.md 6b); our estimate", PCT)
inp("coll_fix", "Fixed collection cost per paying seller", 0.10, "USD a month", "Xendit Recurring about IDR 2,500 per plan, unverified (business-model.md 6a)", USD2)

section("7. One-off setup, research and launch items", ["Item", "Cost (USD)", "1 = setup, 2 = research and GTM", "Timing: 0 = start, 1 = beta, 2 = launch", "Months after that point", "Month (live)", "Source"])
ONE = [
    ("Indonesia PT setup", 2500, 1, 0, 0, "legal-setup.md 3; our estimate (lawyer fee not found)"),
    ("Accounting setup, Indonesia", 500, 1, 0, 0, "legal-setup.md 3; our estimate"),
    ("Trademarks, both countries, 3 classes each", 1100, 1, 0, 1, "DJKI about IDR 0.6-1M per class; DIP about EUR 47 per class; plus agent (legal-setup.md)"),
    ("Payment legal opinions (Thailand and Indonesia)", 8000, 1, 0, 3, "legal-setup.md 3; our estimate"),
    ("PSE registration help (Indonesia)", 500, 1, 1, -4, "Registration is free (Komdigi); adviser help our estimate"),
    ("Thai company setup", 1500, 1, 1, -3, "Consultant THB 25,000-50,000 (notes 2)"),
    ("Accounting setup, Thailand", 500, 1, 1, -3, "Our estimate"),
    ("Terms, privacy notices, data-processing agreements", 3000, 1, 1, -2, "legal-setup.md 3; our estimate"),
    ("Payment partner integration testing", 1000, 1, 1, -2, "Our estimate"),
    ("Singapore holding (option 2 only; set 1,350 to include)", 0, 1, 0, 0, "S$315 fees, packages S$600-1,800 (notes 2)"),
    ("Brand, waitlist page and fee calculator", 2000, 2, 0, 1, "Our estimate"),
    ("Interview thank-yous, Thailand (15 x THB 500)", "=15*500/" + A["fx_thb"], 2, 0, 1, "interview-kit.md 3e"),
    ("Interview thank-yous, Indonesia (15 x Rp150,000)", "=15*150000/" + A["fx_idr"], 2, 0, 1, "interview-kit.md 3e"),
    ("Interview recruiting and travel", 1500, 2, 0, 1, "Our estimate"),
    ("Prototype tests, 20 sellers per country", "=20*(500/" + A["fx_thb"] + "+150000/" + A["fx_idr"] + ")", 2, 0, 5, "Same thank-you as interviews (our proposal)"),
    ("Beta onboarding (setup calls, seller kit)", 2000, 2, 1, 0, "Our estimate"),
    ("Launch marketing, Thailand (events, coaches, PR)", 6000, 2, 2, 0, "Our estimate"),
    ("Launch marketing, Indonesia (events, coaches, PR)", 6000, 2, 2, 0, "Our estimate"),
]
o0 = r
for i, (item, cost, cat, anc, off, src) in enumerate(ONE):
    rr = o0 + i
    put(ws, f"A{rr}", item)
    isf = isinstance(cost, str)
    put(ws, f"B{rr}", cost, f_base if isf else f_in, USD)
    put(ws, f"C{rr}", cat, f_in, NUM)
    put(ws, f"D{rr}", anc, f_in, NUM)
    put(ws, f"E{rr}", off, f_in, '0;-0;0')
    put(ws, f"F{rr}", f"=IF(D{rr}=0,E{rr}+1,IF(D{rr}=1,$E${LV['beta']}+E{rr},$E${LV['launch']}+E{rr}))", f_base, NUM)
    put(ws, f"G{rr}", src, f_note)
o1 = o0 + len(ONE) - 1
ONE_R = {k: f"Assumptions!${k}${o0}:${k}${o1}" for k in "BCDE"}
r = o1 + 1
put(ws, f"A{r}", "Not a cost, but cash to plan for: a foreign-owned PT PMA needs IDR 2.5bn (about USD 152,000) paid up and locked 12 months (legal-setup.md option 2).", f_note)
r += 1

section("8. Running costs: admin and go-to-market", ["Item", "Value", "Unit", "", "", "", "Source"])
inp("book_id", "Bookkeeping and tax filing, Indonesia, from month 1", 250, "USD a month", "Our estimate (not found; notes 2)", USD)
inp("book_th", "Bookkeeping and tax filing, Thailand, from Thai company setup", 300, "USD a month", "Our estimate (not found; notes 2)", USD)
inp("travel", "Travel between Jakarta and Bangkok, from month 4", 800, "USD a month", "Our estimate", USD)
inp("content", "Local-language content per country, from beta", 600, "USD a month", "gtm.md 4; our estimate", USD)
inp("community", "Community and partner programme per country, from 2 months before launch", 500, "USD a month", "gtm.md 4; our estimate", USD)
inp("events", "Seller meetups per country, from launch", 500, "USD a month", "Our estimate", USD)
inp("cps", "Cost per sign-up from paid ads", 8, "USD", "Meta CPM USD 1-4 (third party), CPC not found; our estimate (gtm.md 4b)", USD2)
inp("spa", "Paying sellers one support person can handle", 400, "sellers", "Our estimate")

section("9. Cost to acquire a seller by channel (for Unit economics)", ["Channel", "Cost per paying seller (USD)", "", "", "", "", "Source"])
CH0 = r
CHANNELS = [
    ("Design partners from interviews", 50, "gtm.md 4"),
    ("Waitlist and closed beta", 30, "gtm.md 4"),
    ("Communities", 50, "gtm.md 4"),
    ("Coaches and course creators", 50, "gtm.md 4 (USD 40 to 60)"),
    ("Referrals", 35, "gtm.md 4"),
    ("Payment and courier partners", 30, "gtm.md 4"),
    ("Local-language content", 40, "gtm.md 4"),
    ("Paid ads", f"={A['cps']}/$C${LV['conv']}", "Cost per sign-up / base sign-up-to-paying rate"),
]
for i, (ch, v, src) in enumerate(CHANNELS):
    rr = CH0 + i
    put(ws, f"A{rr}", ch)
    put(ws, f"B{rr}", v, f_base if isinstance(v, str) else f_in, USD)
    put(ws, f"G{rr}", src, f_note)
CH1 = CH0 + len(CHANNELS) - 1
r = CH1 + 2
put(ws, f"A{r}", "Sources: docs/strategy/notes/*.md and docs/research/*.md as named; 'our estimate' means no outside source. All accessed 2026-12-19.", f_note)
ws.freeze_panes = "B8"

# =====================================================================
# ENGINE (same row logic for the live scenario and for each of the 3)
# =====================================================================

def lv(key, s):
    col = {"live": "E", 1: "B", 2: "C", 3: "D"}[s]
    return f"Assumptions!${col}${LV[key]}"


SPECS = []   # (key, label, sheet_key, fmt, total, fn)


def row(key, label, sheet, fmt, total, fn):
    SPECS.append(dict(key=key, label=label, sheet=sheet, fmt=fmt, total=total, fn=fn))


def hdr(text, sheet):
    SPECS.append(dict(key=None, label=text, sheet=sheet))

# ---- Timeline
hdr("Timeline", "T")
row("m", "Month number", "T", NUM, False, lambda m, R, s: m)
row("date", "Month", "T", DT, False, lambda m, R, s: (f"={A['start']}" if m == 1 else f"=DATE(YEAR({R('date',-1)}),MONTH({R('date',-1)})+1,1)"))
row("ph", "Phase code (1-6)", "T", NUM, False, lambda m, R, s:
    f"=IF({R('m')}<={A['p2']},1,IF({R('m')}<{lv('beta',s)},2,IF({R('m')}<{lv('launch',s)},3,IF({R('m')}<{lv('launch',s)}+12,4,IF({R('m')}<{lv('launch',s)}+24,5,6)))))")
row("phn", "Phase", "T", None, False, lambda m, R, s:
    f'=CHOOSE({R("ph")},"Phase 2: design + interviews","Phase 3: build","Closed beta","Launch year 1","Launch year 2","After year 2")')
row("mal", "Months after launch", "T", NUM, False, lambda m, R, s: f"=IF({R('m')}>={lv('launch',s)},{R('m')}-{lv('launch',s)}+1,0)")

# ---- Revenue: sellers by country
for c, C in (("th", "Thailand"), ("id", "Indonesia")):
    hdr(f"Sellers, {C}", "R")
    row(f"{c}_org", f"Organic sign-ups, {C}", "R", NUM, True, lambda m, R, s, c=c:
        f"=IF({R('m')}>={lv('launch',s)},{lv('org_'+c,s)}*(1+{lv('org_g',s)})^MIN({R('m')}-{lv('launch',s)},{A['gmonths']}),0)")
    row(f"{c}_ads_su", f"Sign-ups from paid ads, {C}", "R", NUM, True, lambda m, R, s, c=c: f"={R(c+'_ads')}/{A['cps']}")
    row(f"{c}_su", f"Total sign-ups, {C}", "R", NUM, True, lambda m, R, s, c=c: f"={R(c+'_org')}+{R(c+'_ads_su')}")
    row(f"{c}_new", f"New paying sellers, {C}", "R", NUM1, True, lambda m, R, s, c=c: f"={R(c+'_su')}*{lv('conv',s)}")
    row(f"{c}_found", f"Founding sellers still paying, {C}", "R", NUM1, False, lambda m, R, s, c=c:
        (f"=IF({R('m')}={lv('launch',s)},{lv('beta_n',s)}*{A['fconv']},0)" if m == 1 else
         f"=IF({R('m')}={lv('launch',s)},{lv('beta_n',s)}*{A['fconv']},IF({R('m')}>{lv('launch',s)},{R(c+'_found',-1)}*(1-{lv('churn',s)}),0))"))
    row(f"{c}_reg", f"Other paying sellers, {C}", "R", NUM1, False, lambda m, R, s, c=c:
        (f"=IF({R('m')}>={lv('launch',s)},{R(c+'_new')},0)" if m == 1 else
         f"=IF({R('m')}>={lv('launch',s)},{R(c+'_reg',-1)}*(1-{lv('churn',s)})+{R(c+'_new')},0)"))
    row(f"{c}_pay", f"Paying sellers, {C}", "R", NUM, False, lambda m, R, s, c=c: f"={R(c+'_found')}+{R(c+'_reg')}")
    row(f"{c}_sub", f"Plan revenue, {C} (USD)", "R", USD, True, lambda m, R, s, c=c:
        f"=({R(c+'_reg')}+{R(c+'_found')}*(1-{A['disc']}))*{A['arpu_'+c]}")
    fx = A["fx_thb"] if c == "th" else A["fx_idr"]
    row(f"{c}_addon", f"Add-on revenue, {C} (USD)", "R", USD, True, lambda m, R, s, c=c, fx=fx:
        f"={R(c+'_pay')}*{A['uptake']}*{A['addon_'+c]}/{fx}+{R(c+'_new')}*{A['tmpl_share']}*{A['tmpl_'+c]}/{fx}")

hdr("All sellers", "R")
row("pay", "Paying sellers, total", "R", NUM, False, lambda m, R, s: f"={R('th_pay')}+{R('id_pay')}")
for tn in ("Starter", "Pro", "Growth"):
    row(f"t_{tn}", f"  of which on {tn}", "R", NUM, False, lambda m, R, s, tn=tn: f"={R('pay')}*Assumptions!$E${TIER[tn]}")
row("new", "New paying sellers, total", "R", NUM1, True, lambda m, R, s: f"={R('th_new')}+{R('id_new')}")
row("free", "Active free stores (incl. beta stores)", "R", NUM, False, lambda m, R, s:
    f"={R('pay')}*{A['free_ratio']}+IF(AND({R('m')}>={lv('beta',s)},{R('m')}<{lv('launch',s)}),2*{lv('beta_n',s)},0)")
row("chk", "Checkouts through our stores", "R", NUM, True, lambda m, R, s: f"={R('pay')}*{A['chk_pay']}+{R('free')}*{A['chk_free']}")
hdr("Revenue (USD)", "R")
row("sub", "Plan revenue", "R", USD, True, lambda m, R, s: f"={R('th_sub')}+{R('id_sub')}")
row("ovg", "Overage revenue (extra checkouts)", "R", USD, True, lambda m, R, s: f"={R('sub')}*{A['overage']}")
row("addon", "Add-on revenue", "R", USD, True, lambda m, R, s: f"={R('th_addon')}+{R('id_addon')}")
row("pcomm", "Partner referral commissions", "R", USD, True, lambda m, R, s: f"={R('chk')}*{A['partner_comm']}")
row("billed", "Billed revenue", "R", USD, True, lambda m, R, s: f"={R('sub')}+{R('ovg')}+{R('addon')}+{R('pcomm')}")
row("unpaid", "Less: fees never paid", "R", USD, True, lambda m, R, s: f"=-{R('billed')}*{A['unpaid']}")
row("coll", "Collected revenue", "R", USD, True, lambda m, R, s: f"={R('billed')}+{R('unpaid')}")
row("collc", "Less: cost to collect our fee", "R", USD, True, lambda m, R, s: f"=-({R('coll')}*{A['coll_pct']}+{R('pay')}*{A['coll_fix']})")
row("netrev", "Net revenue", "R", USD, True, lambda m, R, s: f"={R('coll')}+{R('collc')}")

# ---- Costs
hdr("Team", "C")
row("team_base", "Salaries and on-costs, planned team", "C", USD, True, lambda m, R, s:
    f"=SUMPRODUCT(({TJOIN[s]}<={R('m')})*{TCNT[s]}*{TCOST})")
for c, C in (("th", "Thailand"), ("id", "Indonesia")):
    row(f"{c}_xh", f"Extra support staff, {C} (people)", "C", NUM, False, lambda m, R, s, c=c:
        f"=IF({R('m')}>={lv('launch',s)},MAX(0,ROUNDUP({R(c+'_pay')}/{A['spa']},0)-{SUPCNT[s][0 if c=='th' else 1]}),0)")
    row(f"{c}_xc", f"Extra support cost, {C}", "C", USD, True, lambda m, R, s, c=c: f"={R(c+'_xh')}*{A['supcost_'+c]}")
row("equip", "Equipment for new hires", "C", USD, True, lambda m, R, s: f"=SUMPRODUCT(({TJOIN[s]}={R('m')})*{TCNT[s]}*{TEQ})")
row("team", "Team total", "C", USD, True, lambda m, R, s: f"={R('team_base')}+{R('th_xc')}+{R('id_xc')}+{R('equip')}")
row("heads", "Headcount", "C", NUM, False, lambda m, R, s: f"=SUMPRODUCT(({TJOIN[s]}<={R('m')})*{TCNT[s]})+{R('th_xh')}+{R('id_xh')}")
hdr("Infrastructure", "C")
row("inf_fix", "Fixed hosting and software", "C", USD, True, lambda m, R, s:
    f"={A['dev_fixed']}+{A['saas']}+IF({R('m')}>={lv('beta',s)},{A['prod_fixed']},0)")
row("inf_var", "Hosting per active store, and email", "C", USD, True, lambda m, R, s:
    f"=({R('pay')}+{R('free')}*{A['free_share']})*{A['per_store']}+{R('chk')}*{A['email']}")
row("otp", "Login codes (WhatsApp)", "C", USD, True, lambda m, R, s:
    f"={A['otp_n']}*({R('th_pay')}*{A['otp_th']}+{R('id_pay')}*{A['otp_id']})*(1+{A['free_ratio']})")
row("msg", "Automated chat messages (add-on)", "C", USD, True, lambda m, R, s:
    f"={A['uptake']}*{A['msgs']}*({R('th_pay')}*{A['msg_th']}+{R('id_pay')}*{A['msg_id']})")
row("infra", "Infrastructure total", "C", USD, True, lambda m, R, s: f"={R('inf_fix')}+{R('inf_var')}+{R('otp')}+{R('msg')}")
hdr("Payment", "C")
row("subfee", "Partner fees for seller sub-accounts", "C", USD, True, lambda m, R, s:
    f"=IF({R('m')}>={lv('sub_m',s)},{A['sub_share']}*({R('th_pay')}*{A['subfee_th']}+{R('id_pay')}*{A['subfee_id']}),0)")
hdr("Setup and admin", "C")
MM = lambda R, s: (f"(({ONE_R['D']}=0)*({ONE_R['E']}+1={R('m')})+({ONE_R['D']}=1)*({lv('beta',s)}+{ONE_R['E']}={R('m')})"
                   f"+({ONE_R['D']}=2)*({lv('launch',s)}+{ONE_R['E']}={R('m')}))")
row("setup1", "One-off setup (company, legal, trademarks)", "C", USD, True, lambda m, R, s:
    f"=SUMPRODUCT({ONE_R['B']}*({ONE_R['C']}=1)*{MM(R,s)})")
row("admin", "Bookkeeping and travel", "C", USD, True, lambda m, R, s:
    f"={A['book_id']}+IF({R('m')}>={lv('beta',s)}-3,{A['book_th']},0)+IF({R('m')}>=4,{A['travel']},0)")
row("setup", "Setup and admin total", "C", USD, True, lambda m, R, s: f"={R('setup1')}+{R('admin')}")
hdr("Research and go-to-market", "C")
row("gtm1", "Research and launch one-offs", "C", USD, True, lambda m, R, s:
    f"=SUMPRODUCT({ONE_R['B']}*({ONE_R['C']}=2)*{MM(R,s)})")
for c, C in (("th", "Thailand"), ("id", "Indonesia")):
    row(f"{c}_ads", f"Paid ads, {C}", "C", USD, True, lambda m, R, s: f"=IF({R('m')}>={lv('launch',s)},{lv('ads',s)},0)")
row("cont_m", "Local-language content", "C", USD, True, lambda m, R, s: f"=IF({R('m')}>={lv('beta',s)},2*{A['content']},0)")
row("comm", "Community and partner programme", "C", USD, True, lambda m, R, s: f"=IF({R('m')}>={lv('launch',s)}-2,2*{A['community']},0)")
row("evt", "Seller meetups", "C", USD, True, lambda m, R, s: f"=IF({R('m')}>={lv('launch',s)},2*{A['events']},0)")
row("ref", "Referral rewards (a free month for both sellers)", "C", USD, True, lambda m, R, s:
    f"={A['ref_share']}*2*({R('th_new')}*{A['arpu_th']}+{R('id_new')}*{A['arpu_id']})")
row("affc", "Coach commissions", "C", USD, True, lambda m, R, s: f"={R('sub')}*{A['aff']}")
row("gtm", "Research and go-to-market total", "C", USD, True, lambda m, R, s:
    f"={R('gtm1')}+{R('th_ads')}+{R('id_ads')}+{R('cont_m')}+{R('comm')}+{R('evt')}+{R('ref')}+{R('affc')}")
hdr("Totals", "C")
row("subtot", "Costs before contingency", "C", USD, True, lambda m, R, s:
    f"={R('team')}+{R('infra')}+{R('subfee')}+{R('setup')}+{R('gtm')}")
row("contc", "Contingency", "C", USD, True, lambda m, R, s: f"={R('subtot')}*{A['cont']}")
row("cost", "Total costs", "C", USD, True, lambda m, R, s: f"={R('subtot')}+{R('contc')}")
row("varc", "  of which variable with sellers (incl. contingency)", "C", USD, True, lambda m, R, s:
    f"=({R('inf_var')}+{R('otp')}+{R('msg')}+{R('subfee')}+{R('th_xc')}+{R('id_xc')}+{R('ref')}+{R('affc')})*(1+{A['cont']})")
row("supc", "  support cost serving sellers (for unit economics)", "C", USD, False, lambda m, R, s:
    f"=IF({R('m')}>={lv('launch',s)},{SUPCNT[s][0]}*{A['supcost_th']}+{SUPCNT[s][1]}*{A['supcost_id']}+{R('th_xc')}+{R('id_xc')},0)")

# ---- Cash flow
hdr("Cash flow (USD)", "F")
row("f_rev", "Net revenue", "F", USD, True, lambda m, R, s: f"={R('netrev')}")
row("f_cost", "Total costs", "F", USD, True, lambda m, R, s: f"=-{R('cost')}")
row("ncf", "Net cash flow (burn when negative)", "F", USD, True, lambda m, R, s: f"={R('f_rev')}+{R('f_cost')}")
row("cum", "Cumulative cash (money needed when negative)", "F", USD, False, lambda m, R, s:
    f"={R('ncf')}" if m == 1 else f"={R('cum',-1)}+{R('ncf')}")
row("bal", "Cash left if funded with the amount on Assumptions!B6", "F", USD, False, lambda m, R, s: f"={A['funding']}+{R('cum')}")
row("be", "Break-even flag (1 = net cash flow positive after launch)", "F", NUM, False, lambda m, R, s:
    f"=IF(AND({R('m')}>={lv('launch',s)},{R('ncf')}>=0),1,0)")
row("neg", "Out-of-cash flag (1 = funding used up)", "F", NUM, False, lambda m, R, s: f"=IF({R('bal')}<0,1,0)")

SHEETS = {"T": wsT, "R": wsR, "C": wsC, "F": wsF}


def instantiate(s, placement):
    """placement: dict key -> (ws, row). Writes all spec rows for scenario s."""
    def make_R(ws_here, m):
        def R(key, dm=0):
            wsk, rk = placement[key]
            ref = f"{MC(m+dm)}{rk}"
            return ref if wsk is ws_here else f"{q(wsk)}!{ref}"
        return R
    for sp in SPECS:
        if sp["key"] is None:
            continue
        wsk, rk = placement[sp["key"]]
        for m in range(1, N + 1):
            R = make_R(wsk, m)
            v = sp["fn"](m, R, s)
            cell = wsk[f"{MC(m)}{rk}"]
            cell.value = v
            cell.font = f_base
            if sp["fmt"]:
                cell.number_format = sp["fmt"]
        lab = wsk[f"A{rk}"]
        lab.value = sp["label"]
        lab.font = f_b if sp["key"] in ("pay", "netrev", "team", "infra", "setup", "gtm", "cost", "ncf", "cum", "subfee") else f_base
        if sp["total"]:
            t = wsk[f"B{rk}"]
            t.value = f"=SUM({MC(1)}{rk}:{LASTC}{rk})"
            t.font = f_b
            t.number_format = sp["fmt"]
        if sp["key"] in ("netrev", "cost", "cum", "pay"):
            for m in range(0, N + 1):
                wsk[f"{L(2+m)}{rk}"].fill = fill_tot


# ---- main placement
main = {}
start_rows = {"T": 6, "R": 6, "C": 6, "F": 6}
cur = dict(start_rows)
main_hdr_rows = []
for sp in SPECS:
    sk = sp["sheet"]
    wsk = SHEETS[sk]
    if sp["key"] is None:
        if cur[sk] != start_rows[sk]:
            cur[sk] += 1
        main_hdr_rows.append((wsk, cur[sk], sp["label"]))
        cur[sk] += 1
        continue
    main[sp["key"]] = (wsk, cur[sk])
    cur[sk] += 1
instantiate("live", main)
for wsk, rr, text in main_hdr_rows:
    put(wsk, f"A{rr}", text, f_h)

# monthly sheet headers
for wsk, title, note in [
    (wsT, "Timeline", "Month-by-month dates and phases for the scenario chosen on Assumptions!B5."),
    (wsC, "Costs by month (USD)", "Scenario chosen on Assumptions!B5. Totals per phase are at the bottom."),
    (wsR, "Revenue by month (USD)", "Scenario chosen on Assumptions!B5. Paying sellers by tier, plan fees, add-ons and the cost to collect them."),
    (wsF, "Cash flow (USD)", "Scenario chosen on Assumptions!B5. The lowest point of cumulative cash is the money we must prepare."),
]:
    put(wsk, "A1", title, f_title)
    put(wsk, "B1", f'=" Scenario: "&Assumptions!$C$5', f_b)
    put(wsk, "A2", note, f_note)
    put(wsk, "A4", "Month", f_b, fill=fill_h)
    put(wsk, "B4", "Total", f_b, fill=fill_h)
    put(wsk, "A5", "Phase", f_note)
    wsk.column_dimensions["A"].width = 52
    wsk.column_dimensions["B"].width = 14
    for m in range(1, N + 1):
        col = MC(m)
        wsk.column_dimensions[col].width = 11
        if wsk is wsT:
            c = wsk[f"{col}4"]; c.value = f"={col}{main['date'][1]}"
            c5 = wsk[f"{col}5"]; c5.value = f"={col}{main['phn'][1]}"
        else:
            c = wsk[f"{col}4"]; c.value = f"=Timeline!{col}{main['date'][1]}"
            c5 = wsk[f"{col}5"]; c5.value = f"=Timeline!{col}{main['phn'][1]}"
            c.font = f_link; c5.font = Font(name=F, size=8, color="008000")
        c.number_format = DT
        if wsk is wsT:
            c.font = f_b; c5.font = Font(name=F, size=8)
        c.fill = fill_h
        c5.alignment = Alignment(wrap_text=True, vertical="top")
    wsk.row_dimensions[5].height = 24
    wsk.freeze_panes = "C6"

CUMROW = main['cum'][1]
# ---- Costs: totals per phase
rr = cur["C"] + 2
put(wsC, f"A{rr}", "Totals per phase (USD)", f_h)
rr += 1
PHN = ["Phase 2: design + interviews", "Phase 3: build", "Closed beta", "Launch year 1", "Launch year 2", "After year 2"]
put(wsC, f"A{rr}", "Category", f_b, fill=fill_h)
for i, p in enumerate(PHN):
    c = put(wsC, f"{L(2+i)}{rr}", p, f_b, fill=fill_h)
    c.alignment = Alignment(wrap_text=True)
put(wsC, f"{L(8)}{rr}", "All months", f_b, fill=fill_h)
put(wsC, f"{L(9)}{rr}", "Until the lowest cash point", f_b, fill=fill_h)
wsC[f"{L(9)}{rr}"].alignment = Alignment(wrap_text=True)
wsC.column_dimensions["I"].width = 14
wsC.row_dimensions[rr].height = 30
phrow = f"Timeline!$C${main['ph'][1]}:${LASTC}${main['ph'][1]}"
PHASE_TABLE = {}
rr += 1
for key, lab in [("team", "Team"), ("infra", "Infrastructure"), ("subfee", "Payment (partner fees)"),
                 ("setup", "Setup and admin"), ("gtm", "Research and go-to-market"), ("contc", "Contingency"), ("cost", "Total")]:
    put(wsC, f"A{rr}", lab, f_b if key == "cost" else f_base)
    kr = main[key][1]
    for i in range(6):
        put(wsC, f"{L(2+i)}{rr}", f"=SUMIF({phrow},{i+1},$C${kr}:${LASTC}${kr})", f_b if key == "cost" else f_base, USD)
    put(wsC, f"{L(8)}{rr}", f"=SUM(B{rr}:G{rr})", f_b, USD)
    mrow = f"Timeline!$C${main['m'][1]}:${LASTC}${main['m'][1]}"
    cr = f"'Cash flow'!$C${CUMROW}:${LASTC}${CUMROW}"
    put(wsC, f"{L(9)}{rr}", f"=SUMPRODUCT(({mrow}<=MATCH(MIN({cr}),{cr},0))*$C${kr}:${LASTC}${kr})", f_b if key == "cost" else f_base, USD)
    PHASE_TABLE[key] = rr
    rr += 1
put(wsC, f"A{rr}", "Check: phase totals equal the Total column (should be 0)", f_note)
put(wsC, f"H{rr}", f"=ROUND(H{PHASE_TABLE['cost']}-B{main['cost'][1]},2)", f_base, USD)
PHASE_CHECK = f"'Costs by month'!H{rr}"

# ---- Cash flow headline block (to the right of nothing: put below rows)
rr = cur["F"] + 2
put(wsF, f"A{rr}", "Headline numbers (selected scenario)", f_h)
cumr = f"$C${main['cum'][1]}:${LASTC}${main['cum'][1]}"
datr = f"Timeline!$C${main['date'][1]}:${LASTC}${main['date'][1]}"
CF = {}
items = [
    ("low", "Lowest point of cumulative cash", f"=MIN({cumr})", USD),
    ("need", "Total money we must prepare", f"=-MIN(0,B{rr+1})", USD),
    ("lowm", "Month of the lowest point", f"=INDEX({datr},MATCH(B{rr+1},{cumr},0))", DT),
    ("beidx", "Break-even month number", f"=IFERROR(MATCH(1,$C${main['be'][1]}:${LASTC}${main['be'][1]},0),\"Not within 60 months\")", NUM),
    ("bem", "Break-even month", f"=IFERROR(INDEX({datr},B{rr+4}),\"Not within 60 months\")", DT),
    ("burn1", "Monthly burn in month 1", f"=-C{main['ncf'][1]}", USD),
    ("burnL", "Net burn in the launch month", f"=-INDEX($C${main['ncf'][1]}:${LASTC}${main['ncf'][1]},{lv('launch','live')})", USD),
    ("runway", "Runway with the funding on Assumptions!B6 (months)", f"=IFERROR(MATCH(1,$C${main['neg'][1]}:${LASTC}${main['neg'][1]},0)-1,\"Lasts all 60 months\")", NUM),
]
for i, (k, lab, fml, fmt) in enumerate(items):
    put(wsF, f"A{rr+1+i}", lab, f_b if k == "need" else f_base)
    put(wsF, f"B{rr+1+i}", fml, f_b if k == "need" else f_base, fmt, fill_tot if k == "need" else None)
    CF[k] = f"'Cash flow'!$B${rr+1+i}"

# =====================================================================
# SCENARIOS: three full engines below a comparison table
# =====================================================================
ws = wsS
put(ws, "A1", "Scenarios: lean, base and fast growth", f_title)
put(ws, "A2", "Each scenario runs the full monthly model (workings below). Levers are in Assumptions section 2 and the team table.", f_note)
ws.column_dimensions["A"].width = 52
ws.column_dimensions["B"].width = 14
for m in range(1, N + 1):
    ws.column_dimensions[MC(m)].width = 11
for col in "CDE":
    ws.column_dimensions[col].width = 16
keys = [sp for sp in SPECS if sp["key"]]
blk = len(SPECS) + 4
W0 = 34
places = {}
for s in (1, 2, 3):
    base = W0 + (s - 1) * blk
    put(ws, f"A{base}", f"Workings: {['Lean','Base','Fast'][s-1]} scenario", f_h)
    put(ws, f"A{base+1}", "Month", f_b, fill=fill_h)
    put(ws, f"B{base+1}", "Total", f_b, fill=fill_h)
    for m in range(1, N + 1):
        c = ws[f"{MC(m)}{base+1}"]
        c.value = f"=Timeline!{MC(m)}{main['date'][1]}"
        c.number_format = DT; c.font = f_link; c.fill = fill_h
    pl = {}
    rr = base + 2
    for sp in SPECS:
        if sp["key"] is None:
            continue
        pl[sp["key"]] = (ws, rr)
        rr += 1
    instantiate(s, pl)
    places[s] = pl

put(ws, "A4", "Comparison", f_h)
put(ws, "A5", "Item", f_b, fill=fill_h)
for i, n in enumerate(("Lean", "Base", "Fast")):
    put(ws, f"{L(2+i)}5", n, f_b, fill=fill_h)
SC = {}
rows = [
    ("teamL", "Team size at launch (people)", NUM, lambda pl, s: f"=INDEX($C${pl['heads'][1]}:${LASTC}${pl['heads'][1]},{lv('launch',s)})"),
    ("launchd", "Public launch", DT, lambda pl, s: f"=INDEX($C${pl['date'][1]}:${LASTC}${pl['date'][1]},{lv('launch',s)})"),
    ("pay24", "Paying sellers 24 months after launch", NUM, lambda pl, s: f"=INDEX($C${pl['pay'][1]}:${LASTC}${pl['pay'][1]},{lv('launch',s)}+23)"),
    ("mrr24", "Monthly net revenue 24 months after launch", USD, lambda pl, s: f"=INDEX($C${pl['netrev'][1]}:${LASTC}${pl['netrev'][1]},{lv('launch',s)}+23)"),
    ("need", "Total money we must prepare (lowest cash point)", USD, lambda pl, s: f"=-MIN(0,MIN($C${pl['cum'][1]}:${LASTC}${pl['cum'][1]}))"),
    ("lowm", "Month of the lowest cash point", DT, lambda pl, s: f"=INDEX($C${pl['date'][1]}:${LASTC}${pl['date'][1]},MATCH(MIN($C${pl['cum'][1]}:${LASTC}${pl['cum'][1]}),$C${pl['cum'][1]}:${LASTC}${pl['cum'][1]},0))"),
    ("bem", "Break-even month (net cash flow turns positive)", DT, lambda pl, s: f"=IFERROR(INDEX($C${pl['date'][1]}:${LASTC}${pl['date'][1]},MATCH(1,$C${pl['be'][1]}:${LASTC}${pl['be'][1]},0)),\"Not within 60 months\")"),
    ("bemal", "Months from launch to break-even", NUM, lambda pl, s: f"=IFERROR(MATCH(1,$C${pl['be'][1]}:${LASTC}${pl['be'][1]},0)-{lv('launch',s)}+1,\"-\")"),
    ("runway", "Runway with the funding on Assumptions!B6 (months)", NUM, lambda pl, s: f"=IFERROR(MATCH(1,$C${pl['neg'][1]}:${LASTC}${pl['neg'][1]},0)-1,\"Lasts all 60 months\")"),
    ("burn1", "Monthly burn now (month 1)", USD, lambda pl, s: f"=-C{pl['ncf'][1]}"),
    ("burnL", "Net burn in the launch month", USD, lambda pl, s: f"=-INDEX($C${pl['ncf'][1]}:${LASTC}${pl['ncf'][1]},{lv('launch',s)})"),
]
# unit economics at the reference month: 12 months after launch
REFM = lambda s: f"{lv('launch',s)}+11"
def at(pl, key, s):
    return f"INDEX($C${pl[key][1]}:${LASTC}${pl[key][1]},{REFM(s)})"
def win(pl, key, s):
    mr = f"$C${pl['m'][1]}:${LASTC}${pl['m'][1]}"
    return f"SUMPRODUCT(({mr}>={lv('launch',s)})*({mr}<{lv('launch',s)}+12)*$C${pl[key][1]}:${LASTC}${pl[key][1]})"
rows += [
    ("rps", "Net revenue per paying seller a month (12 months after launch)", USD2, lambda pl, s: f"={at(pl,'netrev',s)}/{at(pl,'pay',s)}"),
    ("cts", "Cost to serve one paying seller a month (infra, messages, payment, support)", USD2, lambda pl, s:
        f"=({at(pl,'inf_var',s)}+{at(pl,'otp',s)}+{at(pl,'msg',s)}+{at(pl,'subfee',s)}+{at(pl,'supc',s)}-{at(pl,'collc',s)})/{at(pl,'pay',s)}"),
    ("contrib", "Contribution per paying seller a month", USD2, lambda pl, s: None),
    ("cac", "Cost to acquire one paying seller (first 12 months after launch)", USD, lambda pl, s: f"={win(pl,'gtm',s)}/{win(pl,'new',s)}"),
    ("payback", "Payback (months)", NUM1, lambda pl, s: None),
    ("ltv", "Lifetime value per paying seller (contribution / churn)", USD, lambda pl, s: None),
    ("fixed", "Fixed costs a month, 12 months after launch", USD, lambda pl, s: f"={at(pl,'cost',s)}-{at(pl,'varc',s)}"),
    ("bes", "Paying sellers needed to break even", NUM, lambda pl, s: None),
]
rr = 6
for k, lab, fmt, fn in rows:
    put(ws, f"A{rr}", lab, f_b if k in ("need", "bem") else f_base)
    for i, s in enumerate((1, 2, 3)):
        col = L(2 + i)
        pl = places[s]
        if k == "contrib":
            v = f"={col}{SC['rps']}-{col}{SC['cts']}"
        elif k == "payback":
            v = f"=IFERROR({col}{SC['cac']}/{col}{SC['contrib']},\"-\")"
        elif k == "ltv":
            v = f"={col}{SC['contrib']}/{lv('churn',s)}"
        elif k == "bes":
            v = f"=ROUNDUP({col}{SC['fixed']}/({col}{SC['rps']}-{at(pl,'varc',s)}/{at(pl,'pay',s)}),0)"
        else:
            v = fn(pl, s)
        put(ws, f"{col}{rr}", v, f_b if k in ("need", "bem") else f_base, fmt, fill_tot if k == "need" else None)
    SC[k] = rr
    rr += 1
put(ws, f"A{rr}", "Funding amount tested for runway (from Assumptions!B6)", f_note)
put(ws, f"B{rr}", f"={A['funding']}", f_link, USD)
rr += 1
put(ws, f"A{rr}", "Check: the selected scenario here equals the Cash flow tab (should be 0)", f_note)
put(ws, f"B{rr}", f"=ROUND(INDEX(B{SC['need']}:D{SC['need']},{SEL})-{CF['need']},2)", f_base, USD)
SCEN_CHECK = f"Scenarios!B{rr}"
rr += 1
put(ws, f"A{rr}", "Notes: 'sellers needed to break even' = fixed costs / (net revenue per seller - variable cost per seller), 12 months after launch. Variable costs grow with sellers: hosting per store, messages, partner fees, extra support, referral and coach payouts.", f_note)
ws.freeze_panes = "B6"

# =====================================================================
# UNIT ECONOMICS (selected scenario)
# =====================================================================
ws = wsU
put(ws, "A1", "Unit economics", f_title)
put(ws, "B1", f'=" Scenario: "&Assumptions!$C$5', f_b)
put(ws, "A2", "Per paying seller, per month, in USD. Plan-level table uses list prices; the blended view uses the model 12 months after launch.", f_note)
ws.column_dimensions["A"].width = 52
for col in "BCDEFGH":
    ws.column_dimensions[col].width = 14
put(ws, "A4", "1. By plan (list price, after sub-accounts start)", f_h)
hdrs = ["Thailand Starter", "Thailand Pro", "Thailand Growth", "Indonesia Starter", "Indonesia Pro", "Indonesia Growth"]
put(ws, "A5", "Item", f_b, fill=fill_h)
for i, h in enumerate(hdrs):
    c = put(ws, f"{L(2+i)}5", h, f_b, fill=fill_h); c.alignment = Alignment(wrap_text=True)
ws.row_dimensions[5].height = 28
U = {}
lines = ["price", "chk", "infra", "msg", "coll", "sub", "sup", "cts", "gm", "gmp"]
labels = {"price": "Plan price (USD a month)", "chk": "Average checkouts", "infra": "Hosting, email and login codes",
          "msg": "Unpaid fees (5% of price)", "coll": "Cost to collect our fee", "sub": "Partner sub-account fee (x share on sub-accounts)",
          "sup": "Support (one person's cost / sellers per person)", "cts": "Cost to serve", "gm": "Gross margin (USD)", "gmp": "Gross margin %"}
for j, k in enumerate(lines):
    U[k] = 6 + j
    put(ws, f"A{6+j}", labels[k], f_b if k in ("cts", "gm", "gmp") else f_base)
for i, (cty, tn) in enumerate([(c, t) for c in ("th", "id") for t in ("Starter", "Pro", "Growth")]):
    col = L(2 + i)
    pcol = "C" if cty == "th" else "D"
    fx = A["fx_thb"] if cty == "th" else A["fx_idr"]
    tr = TIER[tn]
    put(ws, f"{col}{U['price']}", f"=Assumptions!${pcol}${tr}/{fx}", f_link, USD2)
    put(ws, f"{col}{U['chk']}", f"=Assumptions!$F${tr}", f_link, NUM)
    put(ws, f"{col}{U['infra']}", f"={A['per_store']}*(1+{A['free_ratio']}*{A['free_share']})+{col}{U['chk']}*{A['email']}+{A['otp_n']}*{A['otp_'+cty]}*(1+{A['free_ratio']})", f_base, USD2)
    put(ws, f"{col}{U['msg']}", f"={col}{U['price']}*{A['unpaid']}", f_base, USD2)
    put(ws, f"{col}{U['coll']}", f"={col}{U['price']}*(1-{A['unpaid']})*{A['coll_pct']}+{A['coll_fix']}", f_base, USD2)
    put(ws, f"{col}{U['sub']}", f"={A['sub_share']}*{A['subfee_'+cty]}", f_base, USD2)
    put(ws, f"{col}{U['sup']}", f"={A['supcost_'+cty]}/{A['spa']}", f_base, USD2)
    put(ws, f"{col}{U['cts']}", f"=SUM({col}{U['infra']}:{col}{U['sup']})", f_b, USD2)
    put(ws, f"{col}{U['gm']}", f"={col}{U['price']}-{col}{U['cts']}", f_b, USD2)
    put(ws, f"{col}{U['gmp']}", f"=IFERROR({col}{U['gm']}/{col}{U['price']},0)", f_b, PCT)
put(ws, f"A{U['gmp']+1}", "Hosting cost includes the free stores each paying seller carries (Assumptions: active free stores per paying seller).", f_note)

r0 = U["gmp"] + 3
put(ws, f"A{r0}", "2. Blended, 12 months after launch (from the selected scenario)", f_h)
selcol = lambda k: f"=INDEX(Scenarios!$B${SC[k]}:$D${SC[k]},{SEL})"
BL = [("Net revenue per paying seller a month", "rps", USD2), ("Cost to serve one paying seller a month", "cts", USD2),
      ("Contribution per paying seller a month", "contrib", USD2), ("Cost to acquire one paying seller", "cac", USD),
      ("Payback (months)", "payback", NUM1), ("Lifetime value per paying seller", "ltv", USD)]
for i, (lab, k, fmt) in enumerate(BL):
    put(ws, f"A{r0+1+i}", lab)
    put(ws, f"B{r0+1+i}", selcol(k), f_link, fmt)
rL = r0 + 1 + len(BL)
put(ws, f"A{rL}", "Lifetime value / cost to acquire")
put(ws, f"B{rL}", f"=IFERROR(B{r0+6}/B{r0+4},0)", f_base, '0.0"x"')
put(ws, f"A{rL+1}", "Monthly churn of paying sellers")
put(ws, f"B{rL+1}", f"={lv('churn','live')}", f_link, PCT)

r1 = rL + 3
put(ws, f"A{r1}", "3. Cost to acquire by channel (gtm.md 4) and payback", f_h)
put(ws, f"A{r1+1}", "Channel", f_b, fill=fill_h)
put(ws, f"B{r1+1}", "Cost per paying seller", f_b, fill=fill_h)
put(ws, f"C{r1+1}", "Payback (months)", f_b, fill=fill_h)
for i in range(len(CHANNELS)):
    rr = r1 + 2 + i
    put(ws, f"A{rr}", f"=Assumptions!A{CH0+i}", f_link)
    put(ws, f"B{rr}", f"=Assumptions!B{CH0+i}", f_link, USD)
    put(ws, f"C{rr}", f"=IFERROR(B{rr}/$B${r0+3},\"-\")", f_base, NUM1)

# =====================================================================
# SUMMARY
# =====================================================================
ws = wsY
put(ws, "A1", "Summary: how much money we need and when we break even", f_title)
put(ws, "A2", "Six headline numbers per scenario. Money rows are also shown in rupiah and baht (rates on Assumptions). Full model: docs/strategy/cost-model.xlsx", f_note)
ws.column_dimensions["A"].width = 56
for col in "BCD":
    ws.column_dimensions[col].width = 20
put(ws, "A4", "Headline number", f_b, fill=fill_h)
for i, n in enumerate(("Lean", "Base", "Fast")):
    put(ws, f"{L(2+i)}4", n, f_b, fill=fill_h)
YS = {}
summ = [
    ("need", "1. Total money to prepare (USD)", "need", USD, None),
    ("need_idr", "     in rupiah", "need", IDR, "fx_idr"),
    ("need_thb", "     in baht", "need", THB, "fx_thb"),
    ("burn1", "2a. Monthly burn now, month 1 (USD)", "burn1", USD, None),
    ("burnL", "2b. Net monthly burn at launch (USD)", "burnL", USD, None),
    ("bem", "3. Break-even month", "bem", DT, None),
    ("bemal", "     months after launch", "bemal", NUM, None),
    ("bes", "4. Paying sellers needed to break even", "bes", NUM, None),
    ("cts", "5. Cost to serve one paying seller a month (USD)", "cts", USD2, None),
    ("payback", "6. Payback on the cost to acquire a seller (months)", "payback", NUM1, None),
]
rr = 5
for k, lab, sk, fmt, fx in summ:
    put(ws, f"A{rr}", lab, f_b if not lab.startswith("  ") else f_base)
    for i in range(3):
        col = L(2 + i)
        v = f"=Scenarios!{col}{SC[sk]}" + (f"*{A[fx]}" if fx else "")
        put(ws, f"{col}{rr}", v, f_link, fmt, fill_tot if k == "need" else None)
    YS[k] = rr
    rr += 1
rr += 1
put(ws, f"A{rr}", "Context", f_h); rr += 1
ctx = [("Public launch", "launchd", DT), ("Team size at launch", "teamL", NUM), ("Paying sellers 24 months after launch", "pay24", NUM),
       ("Monthly net revenue 24 months after launch (USD)", "mrr24", USD), ("Runway with the funding on Assumptions!B6 (months)", "runway", NUM)]
for lab, sk, fmt in ctx:
    put(ws, f"A{rr}", lab)
    for i in range(3):
        col = L(2 + i)
        put(ws, f"{col}{rr}", f"=Scenarios!{col}{SC[sk]}", f_link, fmt)
    YS[sk] = rr
    rr += 1
rr += 1
put(ws, f"A{rr}", "Model checks (all should read 0)", f_h); rr += 1
put(ws, f"A{rr}", "Scenarios engine equals the monthly tabs"); put(ws, f"B{rr}", f"={SCEN_CHECK}", f_link, USD); rr += 1
put(ws, f"A{rr}", "Phase totals equal the monthly total"); put(ws, f"B{rr}", f"={PHASE_CHECK}", f_link, USD); rr += 1
put(ws, f"A{rr}", "Plan mix adds to 100% (shows 0 when it does)"); put(ws, f"B{rr}", f"=ROUND(Assumptions!E{TIER['Growth']+1}-1,4)", f_link, PCT); rr += 1
CHECKS_END = rr

# chart 1: money to prepare per scenario
ch = BarChart(); ch.type = "col"; ch.title = "Total money to prepare (USD)"
ch.add_data(Reference(ws, min_col=2, max_col=4, min_row=YS["need"], max_row=YS["need"]), from_rows=True, titles_from_data=False)
ch.set_categories(Reference(ws, min_col=2, max_col=4, min_row=4, max_row=4))
ch.legend = None; ch.roundedCorners = False
ch.x_axis.delete = False; ch.y_axis.delete = False
ch.y_axis.numFmt = '$#,##0'; ch.y_axis.majorGridlines = None
ch.title.overlay = False
from openpyxl.chart.label import DataLabelList
ch.dataLabels = DataLabelList(); ch.dataLabels.showVal = True
ch.series[0].graphicalProperties.solidFill = "0075DE"
ch.height = 7.5; ch.width = 13
ws.add_chart(ch, "F4")
# chart 2: cumulative cash per scenario (from Scenarios workings)
lc = LineChart(); lc.title = "Cumulative cash by month (USD)"
for s, color in ((1, "757575"), (2, "0075DE"), (3, "02093A")):
    rr_c = places[s]["cum"][1]
    ref = Reference(wsS, min_col=C0, max_col=C0 + N - 1, min_row=rr_c, max_row=rr_c)
    lc.add_data(ref, from_rows=True, titles_from_data=False)
    ser = lc.series[-1]
    from openpyxl.chart.series import SeriesLabel
    ser.tx = SeriesLabel(v=["Lean", "Base", "Fast"][s - 1])
    ser.graphicalProperties.line.solidFill = color
    ser.graphicalProperties.line.width = 22000
    ser.smooth = False
lc.set_categories(Reference(wsT, min_col=C0, max_col=C0 + N - 1, min_row=main["date"][1], max_row=main["date"][1]))
lc.x_axis.number_format = 'mmm yy'; lc.y_axis.numFmt = '$#,##0'
lc.roundedCorners = False; lc.x_axis.delete = False; lc.y_axis.delete = False
lc.legend.position = "b"; lc.legend.overlay = False; lc.title.overlay = False
lc.height = 7.5; lc.width = 18
ws.add_chart(lc, "F20")
ws.freeze_panes = "A5"

# put Summary first in the tab order? Keep the user's order (Assumptions ... Summary) but open on Summary.
wb.active = wb.sheetnames.index("Summary")
for w in wb.worksheets:
    w.sheet_view.tabSelected = (w.title == "Summary")
wb.calculation.fullCalcOnLoad = True
wb.save(OUT)
print("saved", OUT)
