# PRD: Language (editor words and store language)

**Status: V1 scope set (founder decisions 2026-12-21). Based on synthetic feedback.**
**Synthetic feedback — confirm with real sellers.**

Refines `docs/product/prd.md` section 5.1 (Localization row) and the language step of section 6.2 (AC-ONB-1, AC-ACC-6). The rules themselves live in `docs/design/localization.md` (sections 3 and 12); this PRD only fixes what the synthetic study found. It does not change any approved decision.

## V1 scope (founder decisions, 2026-12-21)

Decided: decision 14. Open questions 1, 2 and 3 are closed.

**V1**
- **No leftover English** in th / id screens; build check for untranslated strings. (1, 3)
- **One native read of the ~40-word glossary** per language before launch (glossary file ready in V1).
- Plan names **Starter / Pro / Growth with a local subtitle**.
- Keep **"kamu"**.
- Two clearly named language settings; store language 2 taps from the editor. (4, 5 — Should)
- Screen-language list follows the pack; one number format. (6, 7)

**Later**
- More languages.

## Problem

Two things went wrong with language in the prototype:

1. **English words are left in the Thai and Indonesian screens.** Colour names, template names, plan names, "checkout", "spreadsheet", "Virtual account" and file names like "beauty-1". Most sellers shrug. Low-tech sellers stop: they will not tap a word they cannot read, and they wait for a relative.
2. **The two language settings are hard to find and easy to mix up.** The store language (what buyers read) only lives in Settings > Store, and Settings opens on Payments. The screen language (what the owner reads) uses the same label, "Language", and in the dashboard top bar it has no label at all.

What worked and should stay: switching screen language was instant and safe for everyone; the onboarding store-language question was clear; the Thai Buddhist year read fine; "kamu" suited most Indonesian personas.

## Evidence

From [findings, Language](../../research/synthetic-study/findings.md#language):

- **LNG-2** · painful for low tech · TH 5 / ID 5. English left in the UI. [noi](../../research/synthetic-study/sessions/noi.md) could not read the swatch names (Base, Soft tint, Brand, Dark) or "นำเข้าจากสเปรดชีต" and would not touch them; she sends a photo to her son when she sees an English button. [rina](../../research/synthetic-study/sessions/rina.md) stopped the same way. [pete](../../research/synthetic-study/sessions/pete.md) and [hendra](../../research/synthetic-study/sessions/hendra.md) said the rest read naturally, so the gap is missing translation, not bad translation.
- **LNG-1** · minor · TH 5 / ID 5. Store language not findable from the editor. Personas tried the editor tabs, the store "Menu" and the back arrow first; Settings opened on Payments ([noi](../../research/synthetic-study/sessions/noi.md), [rina](../../research/synthetic-study/sessions/rina.md), [hendra](../../research/synthetic-study/sessions/hendra.md)). [ning](../../research/synthetic-study/sessions/ning.md) and fajar found it only through onboarding Q5.
- **LNG-3** · minor · TH 3 / ID 3. Two controls called "Language", and an unlabelled one in the dashboard top bar. Hendra would call them "Bahasa toko" / "Bahasa pembeli" and "Bahasa tampilan". The note "your store text does not change" helped ning.
- **Weak (1 persona):** hendra (42, large business) would prefer "Anda" to "kamu"; dewi, fajar and nadia liked "kamu".
- **Prototype bugs** (same section): Thai offered as a screen language in the Indonesia pack; Thai words breaking mid-word on a template card; mixed number formats ("2,000 checkout" next to "Rp149.000").
- **Decisions log tension** (findings, "Conflicts with the Decisions log"): UI translation is AI-first with no native review. LNG-2 argues for at least a native check of the glossary.

## What to build

1. **No raw English in th / id screens.** Every visible label comes from the message files, including names we treat as "content": colour swatch names, template names, sample file names. Give swatches plain local colour words or describe their role in local words (for example "พื้นหลัง", "สีหลักของร้าน"), never "Base / Brand".
2. **Plain words for loan words.** Add these to the glossary (`localization.md` 12.3) with a plain local term and, where the loan word must stay, a short local hint next to it:
   - "spreadsheet" → "นำเข้าจากไฟล์ Excel" / "Impor dari file Excel".
   - "checkout" → describe the action ("ชำระเงิน", "Bayar") on buttons; keep the counted unit name for plans per decision below.
   - "Virtual account" → keep the term (banks use it) with a one-line hint in Indonesian.
   - Template names: local name first; English name, if kept, as a small second line.
   - Plan names (Starter, Pro, Growth): see Open questions.
   - Payment provider names (Omise, Stripe, Midtrans) stay as brand names; the plain-words explanation belongs to the payments PRD.
3. **A missing-translation check.** A build check fails when a th or id string is identical to the English source, unless the key is on an allow-list (brand names, "LINE", "COD", "QR").
4. **Two clearly named settings.**
   - Store language: label "Store language (what buyers read)" / "ภาษาของร้าน (ลูกค้าเห็น)" / "Bahasa toko (dibaca pembeli)".
   - Screen language: label "Screen language (only for you)" / "ภาษาหน้าจอ (เฉพาะคุณ)" / "Bahasa tampilan (hanya untuk kamu)", with the existing note "your store text does not change".
   - The dashboard top-bar switcher shows its label, not just "Language" or a flag.
5. **Store language reachable from the editor.** One entry in the editor's store settings / page menu: "Store language: ไทย · Change", which opens the same setting. Settings opens on the Store tab, not on Payments.
6. **Screen-language list follows the pack.** Thailand pack: ไทย, English. Indonesia pack: Bahasa Indonesia, English. Other languages only behind "More languages".
7. **Small fixes from the prototype bugs.** Thai line breaking on cards (`localization.md` 9.3) and one number format per locale (`localization.md` 6).

## Acceptance criteria

| ID | Criterion | Test |
|---|---|---|
| AC-LNG-1 | With the editor in th or id, a scan of every screen in the first-run, editor, products, publish, checkout, payments and plans journeys finds no English word outside the allow-list | [e2e] screenshot text scan + manual read |
| AC-LNG-2 | The build fails if a th or id message equals its en source and the key is not on the allow-list | [unit] |
| AC-LNG-3 | Colour swatch and template names show in the editor language | [e2e] |
| AC-LNG-4 | The import button reads "Excel file" in local words, not "spreadsheet" | [e2e] |
| AC-LNG-5 | Store language and screen language have different labels everywhere they appear, each with its one-line explanation | [e2e] |
| AC-LNG-6 | From the editor, the owner reaches the store-language setting in 2 taps or fewer at 390px and 1440px | [e2e] |
| AC-LNG-7 | Settings opens on the Store tab | [e2e] |
| AC-LNG-8 | The Indonesia pack does not list Thai as a screen language by default, and the Thailand pack does not list Indonesian | [e2e] |
| AC-LNG-9 | Prices and counts on one screen use one number format for the locale (e.g. "2.000 checkout" and "Rp149.000" in id) | [unit] |
| AC-LNG-10 | Switching screen language stays instant, keeps unsaved edits and never changes store content (keep current behaviour) | [e2e] |
| AC-LNG-11 | In usability checks with 3 low-tech owners per country, no one stops on an English word | [manual, real interviews] |

## What we're not doing

- No change to the AI-first translation decision in this PRD; a native check is an open question below.
- No more than one main store language plus one extra (approved).
- No change to the Buddhist-year default or to "kamu" as the default voice; both held up.
- Not translating brand names (LINE, Omise, Stripe, Midtrans, DOKU, PromptPay, QRIS).
- No paid translation tool or translation service.
- Payment-provider explanations, plan pricing copy and checkout field count are handled in their own area PRDs.

## Open questions

1. **Founder decision: native check of the glossary.** The Decisions log says UI strings are AI-first with no native review. LNG-2 is mostly missing translation, which the build check fixes, but loan-word choices ("เทมเพลต", "เช็กเอาต์", "Draf") are a judgement only a native low-tech reader can make. Option: one native read of the ~40-term glossary per language before launch, not a full review step. Keep as is, or add this one check?
2. **Founder decision: plan names.** Keep "Starter / Pro / Growth" as brand names with a local subtitle, or translate them? They are also used in billing invoices sent by LINE.
3. **Founder decision (weak evidence): "kamu" vs "Anda".** One persona (older, large business) preferred "Anda". Keep "kamu" and test in the 15 Indonesian interviews?
4. Where should the screen-language setting live: the account menu (`localization.md` 3 says per user, in the account menu) or Settings > Store as in the prototype? This PRD assumes the account menu plus the labelled top-bar switcher.
5. Real interviews: do low-tech sellers read "checkout", "template" and "Excel" as English, or as normal Thai/Indonesian? Ask noi- and rina-type sellers directly.

## Rough effort

**S.** Mostly strings, labels and a glossary, plus one build check and one shortcut; no new screens or data.
