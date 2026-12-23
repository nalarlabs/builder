# What to decide before this page goes live

Date: 23 December 2026. The page works, but the sign-up form sends and saves nothing.

## Decisions for the founders

| # | Decide | My suggestion |
|---|---|---|
| 1 | **Product name.** The page shows "[Brand]". "ProSeller" is only a working name. | Needed first: the AI personas would not leave a contact without a real name. |
| 2 | **Who stands behind the page.** Company name, address and a contact person. | Must be in the privacy notice in both countries. |
| 3 | **Web address.** No domain is bought. | Set `SITE_URL` and turn off `DRAFT` in `src/site.config.ts` on launch day. |
| 4 | **Where sign-ups are kept, and who can see them.** | One table in our own database in Singapore; two named people. |
| 5 | **What we ask for.** Now: name, LINE ID or WhatsApp number, talk or waitlist. | Keep it this short. No ID card, no email. |
| 6 | **How long we keep it.** | Delete 12 months after sign-up, or as soon as someone asks. |
| 7 | **Interview length and thank-you.** The page says 30 minutes, as in the interview kit. All 7 AI personas found 45 minutes too long; 15 to 20 felt fine. | Offer 20 minutes. Say the thank-you amount only once it is approved (kit proposes ฿500 / Rp150,000). |
| 8 | **Who answers, and from which account.** A LINE account for Thailand, a WhatsApp number for Indonesia. | One named person per country, reply within 2 days. |
| 9 | **Who rechecks fees every month.** | One named person. If nobody can, hide the calculator. |
| 10 | **Native read.** Thai and Indonesian are both marked "needs a native read". | One seller-side reader per language, before anyone else sees the page. |
| 11 | **Payment and order promises.** The page says buyers pay the seller directly and orders arrive complete in chat, marked as not built. | Check these lines again when the build plan changes. |

## Privacy rules for a real form

Not legal advice. **Ask a lawyer in each country before launch.**

| Rule | Thailand (PDPA) | Indonesia (UU 27/2022) |
|---|---|---|
| Asking consent | Clear, separate from other text, plain words, before or when we collect [1] | Explicit, written or recorded, plain words. We must be able to prove it (Art. 20, 22, 24) [2] |
| What we must tell people | Why, whether they must give it, how long we keep it, who gets it, who we are and how to reach us, their rights [1] | Legal basis, why, which data, how long we keep it, how long we use it, their rights (Art. 21) [2] |
| Changing their mind | Any time, as easy as signing up [1] | Any time. We must stop within 3 × 24 hours of the request (Art. 9, 40) [2] |
| Deleting | Delete when no longer needed (lawyer to confirm the exact rule) | When no longer needed, consent is withdrawn, or they ask, and tell them it is done (Art. 43 to 45) [2] |
| If data leaks | Tell the regulator within 72 hours; also tell the people if the risk is high [1] | Tell the people and the agency in writing within 3 × 24 hours (Art. 46) [2] |
| Keeping data in another country | Only with enough protection there, or an exception such as informed consent [1] | Only with equal protection, binding safeguards, or consent (Art. 56, read only in a summary) [2] |
| Young people | Under 20 may need a guardian's consent [1] | Children need a parent's consent (Art. 25) [2] |

**Lawyer must check:**
- Indonesia issued a new rule for this law in 2026, PP 33/2026 [3]. I could not open its text.
- Whether storing Indonesian and Thai contacts in Singapore is allowed, and with what paperwork.
- Whether we must register as an online service in Indonesia before collecting data there.
- The Thai rules above come from a law firm's summary, not the law itself.

**What the real form needs, both countries:**
- A short privacy notice in the page's language, linked beside the button.
- One unticked box for the interview and one for the waitlist message. Not one box for both.
- A saved record of what the person agreed to, and when.
- A simple way to say "delete me", in LINE or WhatsApp.
- Protection against spam sign-ups without tracking or cookies.
- Change the footer line and the page's security policy (`src/components/Page.astro`), which now block all sending.

## Before launch day

- Recheck every fee (`docs/fees.md`). Shopee and TikTok Shop often change fees at the start of a year.
- Try the page on two real phones, one cheap Android and one iPhone.
- Replace the sample screenshots if the templates change.

## Sources (read 23 December 2026)

1. [Linklaters, Data Protected: Thailand](https://www.linklaters.com/en/insights/data-protected/data-protected---thailand), updated June 2026
2. [UU 27/2022, text on Wikisource](https://id.wikisource.org/wiki/Undang-Undang_Republik_Indonesia_Nomor_27_Tahun_2022)
3. [Bisnis.com, 29 August 2026](https://teknologi.bisnis.com/read/20260829/84/1999753/aturan-turunan-uu-pdp-persetujuan-data-konsumen-lebih-ketat), seen only as a search result
