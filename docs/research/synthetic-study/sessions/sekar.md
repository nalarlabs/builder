# Session: Sekar (sekar, ID)
> Synthetic feedback — confirm with real sellers. Persona card: ../personas/sekar.md. Device: phone (390px). Screen language: Indonesian. Prototype: local build of prototype/ (http://localhost:4173/).

## 1. Block 1 — setup: Onboarding + Language

**Tasks**
1. [Onboarding] "Set up a store for your shop." (sign-in with a demo phone number and any 6-digit code; answer the setup questions; stop the timer segment when the editor shows)
2. [Onboarding] "Tell us where you sell today and how buyers can reach you by chat."
3. [Language] "Check which language your buyers will read your store in."
4. [Language] "Change the language of the screens you work in, then change it back."

**Results**

| Task | Outcome | Note |
|---|---|---|
| [Onboarding] Set up a store for your shop (demo phone sign-in, setup questions, until the editor shows) | done | Phone with WhatsApp code, 6 questions plus an optional products step, editor opened. About 12 taps, no blocker. Muslim wear category exists; style Modest Elegant was suggested automatically. Small friction: Lanjut button below the fold on the category screen, squashed cards with empty space below on later steps. |
| [Onboarding] Tell us where you sell today and how buyers can reach you by chat | done | Marketplace chips (Shopee, TikTok Shop, Tokopedia, WhatsApp, Instagram) and a WhatsApp number step in onboarding. Missing: no import from marketplaces, and the number is shown only as a plain field. Style-picker preview showed a placeholder WhatsApp number instead of mine. |
| [Language] Check which language your buyers will read your store in | done-with-hint | Found only via dashboard > Atur > Toko > Bahasa (primary Indonesian, second English). Not reachable from the editor; I had to guess Atur and the default tab there was Pembayaran. Took about 6 taps and two wrong tries (Gaya, Halaman). |
| [Language] Change the language of the screens you work in, then change it back | done | Bahasa layar dropdown in Settings > Toko (also in the top bar of the onboarding), switched to English and back to Indonesia instantly. Store language unchanged. Note explains the difference. Two similar language boxes on one page is slightly confusing. |

**Think-aloud**

**Setup (interviewer, quiet):** set viewport 390x844, opened the Start-an-interview card. It was in Thai, so I picked Indonesia, pressed start, and the screens switched to Indonesian.

**Task 1: set up a store.**
- First screen: "Toko online milikmu sendiri, siap hari ini". Nice, and it says I can keep selling on marketplaces. That is exactly my positioning, so good start.
- It asks for a phone number, no password. I typed a made-up 0812 number. It says it sends the code via WhatsApp. I like that (everyone is on WA), and there is an SMS fallback. Typed 123456 into the six boxes. It auto-advanced, which is smooth.
- Q1 store name: "Sekar Studio". Fast.
- Q2 what do you sell: the cards have nice product images. There is a "Busana muslim" tile (Hijab, tunik, abaya), which is mine. Jujur, I'm a bit impressed that it is there. It sits at the bottom of the grid (5th), so I had to look. My first Lanjut click missed because the button was below the fold. I clicked the tile, then had to scroll/find Lanjut. Minor, but the sticky footer wasn't visible at first.
- Q3 where do you sell today: chips for Shopee, Lazada, TikTok Shop, Tokopedia, WhatsApp, Instagram/Facebook. Selected all but Lazada. It says nothing gets connected, just so they know me. Okay. I wondered whether they would import my products from Shopee. They don't, and I'd want that (ribet to retype 200 SKUs).
- Q4 WhatsApp number: typed it, clear explanation that buyers tap a button to chat. Good.
- Q5 store language: Bahasa Indonesia or English, with a checkbox for an extra English version. I ticked English. My buyers are Indonesian. Occasionally foreign followers, so fine. The card got squished, with a big empty space under it, and the small text under the checkbox hid behind the footer. Looks slightly off.
- Q6 pick a style: Modest Elegant was pre-selected as "Disarankan untukmu". Smart, it knew I'm modest wear. Previews look decent. My first thought: does it look cheap next to M231? The hero with the dusty rose and navy pieces looks okay, calm. Not as branded as my own, but not bad. I kept the suggestion.
- Next: optional "add up to 3 products" with name and price only. I skipped (I have 200 SKUs, so 3 is pointless). The card is tiny again with empty space below.
- Pressed "Lewati dan buat tokoku", the editor opened with my store: "Busana sopan, awet dipakai", sample products labeled hijab voal, tunik, rok, ciput. Very fast, no waiting. Time to editor was about 8 taps. I expected a week of admin work and this took a couple of minutes.

**Task 2: where you sell and how buyers reach you by chat.** I already answered this inside onboarding (Q3 and Q4). I also checked the store preview: it shows "Pesan via WhatsApp" buttons everywhere, which is good for repeat buyers. In the first style-picker preview the footer showed WhatsApp +6281234567890, not my number. In Settings > Toko my number is correct (+6281255501234). So the preview in onboarding showed a placeholder number. Not a big deal, but if the editor shows the wrong number I'd panic a bit.

**Task 3: check which language buyers read.** I went looking. The editor had Halaman / Bagian / Gaya / Pratinjau, none of them language. I tried Gaya (templates) and Halaman (page list), neither. I went back via the arrow to the dashboard, then Atur (Settings), then the Toko tab. There is "Bahasa" with "Bahasa utama: Bahasa Indonesia" ("Bahasa teks tokomu") and "Bahasa kedua: English" ("pembeli bisa beralih"), and it says they translate my text. It took me about 6 taps and I only found it because I guessed "Atur". Atur opened on the Pembayaran tab by default, not Toko, which was a small detour. Result: buyers read Indonesian, with an English option. Done, but not discoverable from the editor.

**Task 4: change the screen language and back.** In the same Toko tab there is a separate "Bahasa layar" (screen language) dropdown with ไทย / Indonesia / English, plus a note that it is the menu language and my store text does not change. I picked English and the whole dashboard flipped (Settings...), then I picked Indonesia and it returned. The store language fields stayed intact. I like that there are two clearly different settings and the note explains it. One confusion: two language boxes on one page with similar names ("Bahasa layar" vs "Bahasa"), and the screen-language dropdown also lists Thai, which is odd for an Indonesian seller (it also appears in the top bar). Minor.

Overall for onboarding: fast, friendly "kamu" voice, local (WhatsApp OTP, modest wear). My concerns: no import from Shopee/TikTok, and the layout is only passable. Would I keep going? Yes, curious about the editor and price (the dashboard shows "Gratis, 0 dari 15 checkout"; I'll ask about it later).

**Screenshots**

![WhatsApp code screen after entering the demo phone number: six boxes, SMS and email fallbacks](img/sekar/setup-1.jpg)
*WhatsApp code screen after entering the demo phone number: six boxes, SMS and email fallbacks*

![Style picker (question 6): Modest Elegant pre-selected as suggested for me](img/sekar/setup-2.jpg)
*Style picker (question 6): Modest Elegant pre-selected as suggested for me*

![Optional add-3-products step: card shrinks, big empty space below, last step before the editor](img/sekar/setup-3.jpg)
*Optional add-3-products step: card shrinks, big empty space below, last step before the editor*

**Interview**

**Q:** Think back to the last time you set up a new tool or shop page for your business. How did it go, and what made you stop or keep going?

**Sekar:** Jujur, I tried a free landing-page tool for an ads campaign and gave up on the editor. It was ribet, too many blocks to drag around and my phone preview kept looking off. I stop when I can't get something that looks like my brand within about 30 minutes. I keep going when the first screen already looks decent, like today.

**Q:** You just went through the setup questions. Which one made you hesitate, and why?

**Sekar:** The optional 'add up to 3 products' step, dong. I have 200 SKUs, so typing 3 felt pointless, I just skipped. I also hesitated on the language step because the card got squished with empty space and the small text hid behind the footer. It looked a bit broken for a second.

**Q:** On the "what do you sell" step, what were you looking for, and how did you find your category?

**Sekar:** I was scanning for 'Busana muslim' or hijab. It was there (Hijab, tunik, abaya), but at the 5th tile at the bottom, so I had to scroll. Then the Lanjut button was below the fold and my first tap missed. Fine, but I'd put modest wear higher for Indonesia.

**Q:** You mentioned wanting to bring in your products from Shopee or TikTok Shop. What do you do today when you add a product to a new place?

**Sekar:** Today my admin copies photos, title and price by hand from Shopee into TikTok Shop or Tokopedia, or uses the marketplace's own bulk-upload Excel when it exists. For 200 SKUs that is days of work, so yes, an import is a big deal for me. If I have to retype everything here, I probably only list my best 20 products.

**Q:** You looked for the language setting in the editor and tried a few places first. What did you expect to find, and where did you expect it to be?

**Sekar:** I expected it inside the editor, in Gaya or maybe a gear icon near Pratinjau, because that's where I'm thinking about my store. I tried Gaya and Halaman first, both wrong. I only found it by guessing Atur on the dashboard, and that opened on Pembayaran, not Toko, so one more detour. About 6 taps, too many.

**Q:** You saw two language settings on one page, one for the screens and one for your store. What did each one mean to you?

**Sekar:** 'Bahasa layar' is the menu language for me and my admin, and 'Bahasa' is what my buyers read in the store. The note under it made that clear, I like that. But the names are too similar, sih. Maybe call them 'Bahasa dashboard' and 'Bahasa toko'. And why is Thai in the list for an Indonesian seller?

**Q:** What language do you write your product posts and chat with buyers in today? Do you mix languages, and do buyers ever ask for a different one?

**Sekar:** Indonesian, casual 'kak' style, daily on WhatsApp, TikTok and Instagram. Sometimes I mix a bit of English in captions, like 'new drop', 'ready stock'. Foreign buyers are rare, maybe a few a month from followers in Malaysia, who ask in English, so an English option is a nice extra, not a must.

**Q:** Did any word or sentence on the screens sound like a machine translation, or a word you would not use? Which one, and what would you say instead?

**Sekar:** Mostly it sounded natural, the kamu voice is good and 'Lanjut' and 'Lewati dan buat tokoku' are fine. 'Busana sopan, awet dipakai' on the sample hero sounded a bit stiff to me, I'd say 'Busana muslim, nyaman dipakai'. I'd also write 'Pesan via WhatsApp' as 'Pesan lewat WhatsApp' for a more casual feel, but honestly that is small.

**Q (follow-up):** You said you'd only list your best 20 products if you had to retype everything. Walk me through what you'd do the first week after setup if there is no import: what would you put in the store, and what would you leave on Shopee or TikTok Shop?

**Sekar:** Maybe, if it's quick per product. Week one my admin would copy about 20 bestsellers (hijab voal, the everyday sets, tunik) with photos and prices from Shopee, maybe 2 hours a day. Everything else, the long tail and new drops, stays on Shopee and TikTok Shop, and I'd only send repeat buyers from WhatsApp to the own store. If the first 20 get real orders I'd add more, otherwise I stop there.

**Q (follow-up):** You said you'd put modest wear higher in the category list for Indonesia. When you first looked at the category screen, what did you expect the order to be, and what made you scroll to find yours?

**Sekar:** I expected fashion first, then modest wear right next to it, because in Indonesia busana muslim is basically its own big category, jujur. It was the 5th tile at the bottom, below the fold, so I had to scroll and then my Lanjut tap missed. Easy fix: for the Indonesia pack, put Busana muslim in the top 2 and keep the Lanjut button sticky.

**Q (follow-up):** You said you stop when you can't get something that looks like your brand within about 30 minutes, and that the style looked okay but not as branded as your own. What would the store need to look like for you to feel it matches your brand, and what would you change first?

**Sekar:** Maybe, if I can change colours and fonts quickly. First I'd swap the palette to my label's colours, upload my logo and put my own product photos in the hero, because that's what I do in Canva every day. Then it should feel close to M231 or Mayoutfit: big clean photos, less template-looking text. If I can get that in 30 minutes on my phone, I stay. If it keeps the sample dusty-rose look, buyers will think it's a generic shop.

**Q (follow-up):** You said you'd only list your best 20 products and keep the rest on Shopee or TikTok Shop. If an import from Shopee existed, what exactly would you expect it to bring over (photos, titles, prices, variants, stock), and how many of the 200 would you move?

**Sekar:** Maybe, if it's clean. I'd expect photos, titles, descriptions, prices and variants (size and colour), because retyping variants is the worst part. Stock I'd want too, but I'd be careful about syncing it, since Shopee stock changes all day. If the import works, I'd move most of the 200 active SKUs, maybe 150, and skip the dead ones. I'd still check the first 10 by hand before trusting it.

**Q (follow-up):** You said that if the sample dusty-rose look stays, buyers will think it's a generic shop. What does a generic-looking shop make a buyer think or do, and have you seen that happen with a page of yours before?

**Sekar:** Jujur, buyers think it's a dropship or a new, untrusted shop, and they go back to Shopee because of the vouchers and the buyer protection. Yes, I've seen it. On the free landing-page tool I used for an ads campaign, traffic came in but almost nobody checked out, and chat messages asked 'ini official kak?'. My brand pages on Instagram convert much better because they look like us.

**Q (follow-up):** You said Thai in the language list felt odd for an Indonesian seller. What would you expect to see in that list instead, and would you notice or care if it was just Indonesian and English?

**Sekar:** No, I wouldn't miss Thai at all. I'd expect just Indonesia and English, maybe Malay later because of my Malaysian followers. I did notice it, because it made me wonder if the tool is really made for Indonesia. It's small, but it dents the trust a bit, sih. Simple fix: show only the languages for my country pack.

**Q (follow-up):** You said you'd only move most of the 200 SKUs if the import is clean and you'd still check the first 10 by hand. Tell me about the last time you moved products between two marketplaces: what went wrong, and what did you have to fix afterwards?

**Sekar:** Last time my admin copied our hijab voal range from Shopee into TikTok Shop, and the variants broke: colour and size got merged, so some sizes showed wrong stock. Prices also changed because each platform has different fee rules. The photos got auto-cropped badly too. She spent about two days fixing titles and variants by hand, jujur that is why I only trust an import after checking 10 myself.

**Q (follow-up):** You said you'd keep going if you can match your brand in 30 minutes on your phone. Walk me through what you'd expect to do in those 30 minutes, step by step, and which of those steps you've seen in this prototype so far.

**Sekar:** Step 1, swap the palette to my label colours (about 5 minutes). Step 2, upload my logo. Step 3, replace the hero photo with my own, then fix the headline text. Step 4, add about 10 bestseller products with real photos and prices. Step 5, check the phone preview and publish. In the prototype so far I only saw the style picker and the sample store with fake products. I haven't seen palette, logo or photo upload yet, so that is exactly what I'd test next, because that decides if I stay.

**Prototype bugs seen**
- Onboarding style-picker previews and the first editor preview showed WhatsApp +6281234567890 (placeholder), while Settings > Toko correctly showed the number I entered (+6281255501234).
- Onboarding steps 5 (language) and the optional products step render as a short card with a large empty area below; the helper text under the English checkbox is partly hidden behind the sticky footer.
- On the category screen (Q2) the Lanjut button is below the fold at 390x844; the first click on it right after picking Busana muslim failed until I located the button again.
- Settings opens on the Pembayaran tab instead of Toko when entered via Atur from the dashboard; language settings are not reachable from the editor.
- The screen-language dropdown offers Thai to an Indonesian seller (minor).

<!-- block:setup done -->

## 2. Block 2 — editor: Editor + Templates/themes

**Tasks**
1. [Editor] "Change the text on the big button at the top."
2. [Editor] "Make the top part a different colour."
3. [Editor] "Add a questions section with one question your buyers often ask."
4. [Editor] "Put two buttons side by side at the top."
5. [Templates/themes] "Try a different look for the whole store, then go back if you don't like it."
6. [Templates/themes] "Pick the look you would keep."

**Results**

| Task | Outcome | Note |
|---|---|---|
| [Editor] Change the text on the big button at the top | done | Tapped the button, Banner utama sheet opened, typed new label in 'Tombol' field after scrolling the sheet; preview updated live. Sheet covers the preview while editing; stray 'Ubah teks' chip looked odd. |
| [Editor] Make the top part a different colour | done | Used the Warna swatches in the banner sheet and picked Brand (green). Only 4 swatches with English labels (Base/Soft tint/Brand/Dark), no custom colour; it recolours the text card, not the whole top area. |
| [Editor] Add a questions section with one question your buyers often ask | gave-up | Checked Bagian and Halaman tabs: sections can be reordered or hidden but there is no 'add section' or FAQ option on the phone editor. Footer has a 'Tanya jawab' link but no obvious place to write questions. |
| [Editor] Put two buttons side by side at the top | done | Banner already shows two buttons side by side (Tombol + Tombol kedua). Just edited the labels; nothing to add. |
| [Templates/themes] Try a different look for the whole store, then go back if you don't like it | done | Gaya tab, Coba on Soft Glow gave a yellow 'trying, nothing saved' banner; Berhenti mencoba reverted cleanly. Only fonts visibly changed, my green colour stayed, so the try-out did not show the true template look. |
| [Templates/themes] Pick the look you would keep | done | Chose Soft Glow via 'Pakai template ini'; toast warned '2 bagian berganti tata letak' with Urungkan. Cards only show colour chips, no real preview of my own shop, so the choice felt blind. |

**Think-aloud**

**First impression (editor-1).** The store already looks like a real brand site: big photo, serif title, two buttons. Honestly better than I expected. I expected a blank builder like the landing-page tool I quit on. Phone-first and it opened straight on the shop preview, no scary canvas. Nice.

**Task 1: change big button text.** I tapped "Belanja sekarang" directly. A bottom sheet "Banner utama" opened. There is also a weird floating white square with "Ubah teks" at the left (looks like a half-styled chip, bug-ish). The sheet covers more than half the preview, so I could not see the button while editing. Fields (Judul, Teks, Tombol, Tombol kedua) are below the fold, I had to scroll inside the sheet. Typed "Beli sekarang" and it updated live. Done, but "Ubah teks" chip did nothing useful for me and the sheet hides my work.

**Task 2: different colour for the top part.** In the sheet there is a "Warna" row with 4 little swatches. Labels are English (Base, Soft tint, Brand, Dark), in an Indonesian UI, and only visible as accessibility labels, I just saw 4 chips. Tapped the green "Brand" one, closed the sheet. The text card turned dark green with white button, looks good, hard to make ugly. But it only recolours the card, not the whole top photo area. And only 4 choices, no custom brand colour here. As a brand owner I want my exact hex. Fine for now, I would say "lumayan".

**Task 3: add a questions (FAQ) section.** I opened "Bagian". It lists sections (banner, kategori, produk, galeri, ulasan, keunggulan, pesan lewat chat) with reorder arrows and eye icons, but no "Tambah bagian" button anywhere. Also checked "Halaman", only Beranda plus produk/keranjang/checkout. Footer has a "Tanya jawab" link but I can't find where to write the question. Tried 2-3 times, then gave up. Jujur, this is the blocker: I can hide or reorder, not add. I know phone is edit-only maybe, but I would not know that and a laptop is not at hand.

**Task 4: two buttons side by side.** The banner already shows two buttons next to each other (Belanja sekarang + Chat kami) and the sheet has "Tombol kedua". So I just edited the second one's label. Done, easy. I could not tell if I can have a third or change where it links.

**Task 5: try a different look.** Tapped "Gaya". Three templates: Soft Glow, Clean Minimal, Calm Home (and a fourth below the fold, peach/orange). No modest-fashion or hijab-specific one, names are generic. Tapped "Coba" on Soft Glow. Yellow banner at top: "Kamu sedang mencoba Soft Glow. Belum ada yang disimpan" with Berhenti mencoba. Clear and safe. But the sheet still covers the preview, I had to close it to see. The change was mostly the font (serif to a different serif/sans); my green colour stayed, so I could not tell what Soft Glow pink would really look like on my store. Hit "Berhenti mencoba", went back fine.

**Task 6: pick the look to keep.** I would keep Soft Glow (lembut, bersih). Tapped "Pakai template ini", got "Dipakai" and a toast: "Template diganti. 2 bagian berganti tata letak karena template baru tidak punya yang lama" with Urungkan. Good that undo exists, but "2 bagian berganti tata letak" is scary and unspecific, which ones? I would worry a template swap breaks my banner. Template previews are only little colour chips, not a real look of my shop, so I am picking blind. I want to see M231-like full preview.

**Overall.** Looks premium, fast to edit text and colour on phone. Blockers: cannot add sections (FAQ), preview hidden behind the sheet, colour choices limited and English labels, template cards do not show real store.

**Screenshots**

![First impression: phone editor opens on the shop preview, looks like a real brand site with two banner buttons](img/sekar/editor-1.jpg)
*First impression: phone editor opens on the shop preview, looks like a real brand site with two banner buttons*

![After changing button text to 'Beli sekarang' and banner colour to Brand green; Terbitkan (2) shows pending changes](img/sekar/editor-2.jpg)
*After changing button text to 'Beli sekarang' and banner colour to Brand green; Terbitkan (2) shows pending changes*

![Gaya tab: template list (Soft Glow, Clean Minimal, Calm Home) with colour chips only, no modest-fashion look, sheet covers preview](img/sekar/editor-3.jpg)
*Gaya tab: template list (Soft Glow, Clean Minimal, Calm Home) with colour chips only, no modest-fashion look, sheet covers preview*

**Interview**

**Q:** When you tapped 'Belanja sekarang' and the sheet opened, what did you expect to happen, and how did the sheet covering the preview affect you?

**Sekar:** Maybe, if... I expected a small edit box, like in Canva, while the shop stays visible. Instead the sheet took more than half the screen, so I could not see the button while typing, kak. Jujur it felt a bit blind. I had to close it to check my work, and that's ribet on a phone.

**Q:** What did you think the small 'Ubah teks' chip on the left was for?

**Sekar:** No idea at first. It floated on its own, looked half-styled, like a bug. I thought maybe it's a shortcut to edit text directly, but tapping it did nothing useful for me. The sheet already had the fields, so the chip just felt confusing.

**Q:** If you changed the button text just now, would your buyers see it yet? How can you tell?

**Sekar:** No, I don't think so. It updated in the preview, but I did not see any 'Publish' state or 'Saved' sign nearby, so I can't tell. On Shopee things are live right away, so I'd need a clear label like 'Draft, belum tayang'. I'd be nervous my admin or I assume it's live and it isn't.

**Q:** You picked the green swatch. What do you think those four colour options mean, and what would you call them?

**Sekar:** Honestly I just saw 4 chips and guessed. The names Base, Soft tint, Brand, Dark are English and I only found them as hidden labels. I'd call them 'Terang, Lembut, Warna brand, Gelap' in Bahasa. And I want my own hex, because my label has an exact green and brand colour matters to me.

**Q:** When you wanted a different colour for the top part, where did you look first, and why there?

**Sekar:** I tapped the banner itself first, because on Canva and Instagram you tap the thing you want to change. Then I found 'Warna' inside the sheet. I did not go to 'Gaya' because I thought that was for whole templates, not one section. It only recoloured the text card though, not the whole top photo area, which I expected.

**Q:** You wanted to add a FAQ section and could not find it. Where did you expect to find it, and what do you do today to add one?

**Sekar:** I expected a big '+ Tambah bagian' button in the Bagian list, like Shopify or Canva pages. Today I don't have a FAQ on a site, I just put answers in Instagram highlights and my admin pastes replies on WhatsApp Business (quick replies). Here I only saw reorder and hide, so I gave up after 2-3 tries. If it's edit-only on phone, tell me, dong, and say use a laptop.

**Q:** When you tried Soft Glow, what did you expect 'Coba' to show you, and was that what you saw?

**Sekar:** I expected my whole shop re-skinned in the pink look, my photos and products included, like a real preview. What I saw was mostly the font changing, and my green stayed. So I couldn't judge the template, sih. The yellow 'belum disimpan' banner was good though, I felt safe trying.

**Q:** Which look did you pick and why? Is any look missing for what you sell?

**Sekar:** I picked Soft Glow, lembut and clean, fits hijab and tunik okay. But the names are generic, there's nothing for modest fashion. I want something like M231 or Mayoutfit: big editorial photos, neutral tones, and I'd want to see it with my real products before choosing.

**Q:** After 'Pakai template ini' the message said '2 bagian berganti tata letak'. What did you understand by that, and did anything change that you did not want changed?

**Sekar:** I understood two sections got a different layout, but not which ones. It's scary and vague, jujur. I worried my banner or product grid broke. I didn't spot anything ugly, but I'd want the message to name the sections, like 'Banner dan Galeri', and the Urungkan button was good to have.

**Q (follow-up):** You said you did not see a 'Publish' or 'Saved' sign after changing the button text. Where on the screen did you look for it, and what would you do next to put the change live on your shop?

**Sekar:** I looked at the top bar and near the preview first, because that's where Shopee seller centre and Canva put 'Simpan' or 'Publish'. I didn't find it, so I would scroll the sheet again and then probably ask my admin, which is ribet. Jujur, I'd want a clear button like 'Terbitkan' with a 'Draft, belum tayang' label, so I don't assume it's live.

**Q (follow-up):** You said you would keep Soft Glow even though your green stayed and you only saw the font change. Tell me about what made you confident enough to pick it, and what you expected your shop to look like after.

**Sekar:** Maybe, if... honestly I wasn't fully confident, sih. I picked it because the name and the little colour chips felt lembut and clean, and the 'Urungkan' button meant I could undo. I expected my photos and products to be re-skinned in soft pink with the same layout, like M231's clean look, but I couldn't see that before choosing.

**Q (follow-up):** You said you want your own exact hex for the brand colour. What do you do today to keep that green consistent across Instagram, your packaging and your other channels?

**Sekar:** I keep the brand hex in Canva Pro's Brand Kit, and my content person uses it for every Instagram post, story highlight and TikTok cover, so it's the same green every time. Packaging stickers and hang tags use the same code when we reorder from the printer, about once a month. On Shopee and TikTok Shop I paste the same hex into the banner designs, so a preset 'Brand' green that's close but not exact would look off to me.

**Q (follow-up):** You said you would assume the change is live on Shopee-style 'right away'. Tell me about the last time you edited something on a platform and found out it wasn't live yet. What happened?

**Sekar:** Yes, it happened on TikTok Shop, kak. My content person changed a product title and the price for a campaign, and we thought it was live, but it was still in review for about a day, so the old price ran during the 12.12 promo. I only noticed when an admin screenshot showed the old title. Since then we always open the live link on a second phone to check.

**Q (follow-up):** When you imagined the full-shop preview before choosing a template, what exactly did you want to see (your own products, your own colours, mobile or laptop)? What do you do today to judge a look before committing?

**Sekar:** I want my own products, my own photos and my brand green, on mobile first, because 90% of my buyers come from TikTok and Instagram on their phones. Laptop is secondary, maybe a quick toggle. Today I make a mockup in Canva Pro with my real product photos, send it to my content person and admin on WhatsApp, and we vote before changing any Shopee or TikTok banner. I do that every campaign, about twice a month.

**Q (follow-up):** You said you'd ask your admin if you couldn't add a FAQ. What would the admin do instead, and would you still want to do it yourself in the builder?

**Sekar:** Maybe, if it's quick. My admin would just paste the usual answers (ongkir, size chart, COD, retur) into a WhatsApp Business quick reply, which she does now, so buyers still get answered. But I'd still want to add the FAQ myself in the builder, because a FAQ on the site cuts the same 'bisa COD?' and size questions in DMs, and I don't want to depend on my admin for every small edit. If it's laptop-only, just tell me, dong, and I'll do it on my laptop at night.

**Q (follow-up):** You tried the 'Tanya jawab' link in the footer and then gave up. What did you expect to happen when you tapped it, and what message or sign on the screen would have told you straight away that adding a FAQ needs a laptop?

**Sekar:** I expected it to open a FAQ page with an edit box, or at least a '+ Tambah pertanyaan' button, like when I add a Q&A on a Shopee product page. Nothing told me it was missing, so I wasted 2-3 tries. A small note in the Bagian tab like 'Tambah bagian hanya di laptop, buka di komputer ya' would have saved me, kak, then I'd just do it on my laptop at night.

**Q (follow-up):** You said you expected the whole top photo area to change colour, not just the text card. What did you picture happening to the photo itself, and what do you do today when you change the colour of a Shopee or TikTok banner?

**Sekar:** I pictured a colour overlay or tint on the photo, or the background behind the text switching to my brand green, so the whole top feels on-brand. Today I don't recolour the photo itself, my content person swaps the banner in Canva Pro with the brand kit green and uploads a new image to Shopee and TikTok Shop, about twice a month per campaign. So here I expected a quick tint instead of redoing the design, sih.

**Q (follow-up):** After 'Pakai template ini' you said you worried your banner or product grid might have broken. What did you do right then to check, and what would you want the screen to show you to feel sure nothing broke?

**Sekar:** I closed the sheet and scrolled the whole preview from top to bottom, looking at the banner and product grid, and it looked fine but I wasn't sure which 2 sections changed. Then I'd normally open the live link on a second phone, like we do for TikTok Shop since the 12.12 price mistake. I want the message to name the sections ('Banner dan Galeri') and a quick 'Lihat perubahan' before and after, so I can trust it, jujur.

**Prototype bugs seen**
- Floating white square with the label 'Ubah teks' appears at the left edge of the banner when a section is selected on phone; unstyled and looks broken.
- Colour swatch labels in the banner sheet are English (Base, Soft tint, Brand, Dark) in the Indonesian UI and have no visible text.
- Bottom sheet covers more than half of the preview, so edits cannot be seen while typing; the Tombol fields are below the fold inside the sheet.
- Scrolling the page at the screenshot position did not scroll the template sheet list, so the fourth template was hard to reach.
- Applying a template shows 'Template diganti. 2 bagian berganti tata letak' without saying which sections changed.
- Trying Soft Glow changed only fonts, not the pink colours, so the try preview does not match the template card.

<!-- block:editor done -->

## 3. Block 3 — products-phone: Products + Phone editing

**Tasks**
1. [Products] "Add one of your own products with its price and sizes (or flavours / colours)." (no photo upload in the prototype; say so if asked)
2. [Products] "Find where you would add the rest of your products."
3. [Products] "Hide a product you sold out of." (optional)
4. [Phone editing] "Check how your store looks on a phone."
5. [Phone editing] On the phone editor: "Change the price text in the first section."
6. [Phone editing] "Add a new section from your phone." (the prototype allows edit only on phone; watch what the persona does when it cannot)

**Results**

| Task | Outcome | Note |
|---|---|---|
| [Products] Add one of your own products with its price and sizes | done | Name, price and S/M/L via the one-tap 'Coba: Ukuran S/M/L' chip; saved, shows at the top of the list. Only a stock photo could be picked (no upload, as stated). Stock is one switch per product, not per size. Default photo is a headscarf for a tunik. |
| [Products] Find where you would add the rest of your products | done | Found 'Impor dari spreadsheet' beside 'Tambah produk' on the products list. Template, CSV/Excel up to 1,000 rows, row-by-row check with inline fixes. On a phone the preview table is clipped (Stok and check columns, 'Pilih berkas lain' button). Unclear whether photos and variants can be imported. |
| [Products] Hide a product you sold out of (optional) | gave-up | No hide or deactivate option on the product screen. Only 'Lacak stok' (shows 'Habis' at 0) and a red 'Hapus' (delete). Stock 0 is a workaround, not a hide. |
| [Phone editing] Check how your store looks on a phone | done | Phone preview looks decent and on-brand (rose hero, serif title). New product appears in the grid. Floating bottom bar crowds the screen and 'Bagikan pratinjau' is cut off; 'Tambah ke keranjang' wraps to two lines. |
| [Phone editing] Change the price text in the first section | done | Tapped the announcement bar text 'Gratis ongkir di atas Rp200.000', a small bottom sheet with a Teks field opened, changed to Rp250.000, preview updated instantly and the publish counter rose to 4. The hero itself has no price. |
| [Phone editing] Add a new section from your phone | not-possible | The Bagian tab only lists sections with up/down arrows, drag handles and hide (eye). No add button and no message saying adding is not available on a phone or where to do it. |

**Think-aloud**

**Setup (interviewer):** opened the new-product screen at 390px, Indonesian.

**Task 1 - add a product.**
- First look at the form: name, price, description, and a photo grid. Clean, but the photo grid is just 20 stock images (beauty, fashion, home, food, modest). No upload. I accept that because I was told there is no photo upload in this prototype. Jujur, it is odd that my new tunik got the headscarf stock image by default and I never picked it.
- Typed "Tunik Sekar Linen" and 189000. The price field shows "Rp189.000" once I leave it. Good.
- "Pilihan" says "Misalnya ukuran atau warna". I tapped the suggestion chip "Coba: Ukuran S / M / L". It made S, M and L in one tap, and a table of per-size prices appeared, already filled with 189000 each. Nice, fast. I expected to type each size, so this is easier than Shopee's variant form.
- I did not see a "Lacak stok" count per size. It is a single stock switch for the whole product. For me that is weak, because I have S/M/L stock separately. Not a blocker for this test.
- Tapped Simpan. A toast says "Produk tersimpan". The product is at the top of the list. The note says product changes go live at once, no publish needed. I like that. But I wonder: does it show on the real store already, when the store is still "Draf"?

**Task 2 - where to add the rest.** I have about 200 SKUs, so one by one is out of the question. I saw "Impor dari spreadsheet" next to "Tambah produk" at the top of the list. Tapped it. It offers a template to download, a drag area (CSV or Excel up to 1,000 rows), and a demo sample. It says nothing is saved before I confirm. That is exactly what I'd want. I used the sample. It found 8 rows, 2 with errors (empty price, "harga khusus" text), and let me fix the price inline or import only the 6 good rows. Good error handling. Problems on a phone: the table is wider than the screen, so the Stok and Pemeriksaan (check) columns are cut off, and the "Pilih berkas lain" button is clipped at the left edge. Also the sample is a beauty shop (serum, lip balm), not my modest wear; I know it is a demo. My real question: does it import photos and variants (S/M/L, colours)? The template does not say. Admin would do this on a laptop anyway.
- Closing the modal: tapping the word "Tutup" by text did not close it, only the element tap worked. Minor.

**Task 3 - hide a sold-out product.** Opened "Ciput, isi 3" (it is marked "Contoh", an example). The form only has: stock tracking switch ("Menampilkan 'Habis' saat 0"), weight, Simpan, Batal, and a red "Hapus". I looked for "Sembunyikan" or "Nonaktifkan" and did not find it. Turning on stock tracking and setting 0 would show "Habis", which is the Shopee behaviour, so I could live with that. But Hapus deletes, and I do not want to delete a product I will restock next week. So partly done: I would use stock 0 to show "Habis". No real hide.

**Task 4 - check on phone.** Opened the preview. First impression: the top has a dark "Pratinjau - belum tayang" bar, then "Gratis ongkir di atas Rp200.000", then my store name, and a hero in dusty rose with "Busana sopan, awet dipakai" and two buttons. Honestly it looks decent, not cheap. The tone fits modest fashion. Scrolling down, my new Tunik Sekar Linen is in the grid with Rp189.000 and a "Tambah ke keranjang" button, but it has the headscarf stock image, so it looks wrong for a tunik. The "Tambah ke keranjang" label wraps to two lines and the chat icon button next to it is cramped. The floating bar (device switch, "Kembali mengubah", "Bagikan pratinjau") covers the bottom of the screen and "Bagikan pratinjau" is cut off at the right edge. That is a visible layout problem on 390px.

**Task 5 - change the price text in the first section.** Went to the editor. A style/template sheet was still open from before, so I closed it first. The first thing at the top is the announcement bar "Gratis ongkir di atas Rp200.000". That is the only price in the first section; the hero has none. I tapped it directly, and a bottom sheet came up with a "Teks" field. I changed it to Rp250.000. It updated on the page at once. Counter on Terbitkan went from 3 to 4. Easy, 1 tap, and the sheet is smaller than the earlier one so the shop stays visible. Good. One doubt: if someone expects to change the price of a product, this does not do it. That is done in Produk. Is that clear? For me yes, but a new person may look for it in the hero.

**Task 6 - add a section on the phone.** Opened "Bagian" at the bottom. It shows a list of the sections on the page: Banner utama, Kategori, Produk, Foto dengan teks, Galeri foto, Ulasan pembeli, Keunggulan toko, Pesan lewat chat. Each one has up/down arrows, a drag handle and an eye to hide. No "+ Tambah bagian" anywhere; I scrolled the sheet and the list ended with the footer. I tried the Halaman tab idea too, but nothing there said add. So I could not add a section. There is no message that explains why or says "use a laptop". I would assume it is a bug or that I missed a button. I would give up and say: kak, I need to add a banner for Harbolnas on my phone and I cannot.

**Overall:** Product entry is quick (variants in one tap, import is great), editing text on phone works. Gaps are hiding a product, no explanation on why section adding is missing, and a few clipped bits on the 390px screens.

**Screenshots**

![Add product form after tapping the S/M/L chip: per-size price table pre-filled, stock switch, weight, Simpan](img/sekar/products-phone-1.jpg)
*Add product form after tapping the S/M/L chip: per-size price table pre-filled, stock switch, weight, Simpan*

![Import from spreadsheet dialog on a phone: template, drop area, sample file](img/sekar/products-phone-2.jpg)
*Import from spreadsheet dialog on a phone: template, drop area, sample file*

![Phone preview of the store: hero with rose card, announcement bar, floating bottom bar with cut-off Bagikan pratinjau](img/sekar/products-phone-3.jpg)
*Phone preview of the store: hero with rose card, announcement bar, floating bottom bar with cut-off Bagikan pratinjau*

![Editor Bagian (sections) sheet on the phone: reorder and hide only, no add-section button](img/sekar/products-phone-4.jpg)
*Editor Bagian (sections) sheet on the phone: reorder and hide only, no add-section button*

**Interview**

**Q:** 1. Last time you opened a new sales channel, how did you list your products, and how long did it take?

**Sekar:** When we opened Tokopedia, my admin uploaded in bulk with the marketplace Excel template, about 200 SKUs. It took her around 3 days, mostly fixing photos and categories. TikTok Shop was faster because we synced from Shopee. I never typed products one by one, that is too ribet.

**Q:** 2. You have about 200 SKUs. What did you expect 'Impor dari spreadsheet' to do, and what would you check before trusting it? (Follow up: did you expect photos and S/M/L or colour variants to come in too? What do you do today instead?)

**Sekar:** I expected one upload and all 200 products show up, with a preview before saving. Before trusting it I would check the prices, the stock, and that nothing gets overwritten. Yes, I expected photos and S/M/L or colour variants too, because that is what the Shopee template does, and the template here does not say. Today my admin uses the Shopee Excel template and copies it across, photos by link.

**Q:** 3. When you set the S/M/L sizes, what did you expect for stock and price per size? (Follow up: where do you update stock first today?)

**Sekar:** I expected price per size, which I got, and stock per size too, and that is missing. One stock switch for the whole tunik is weak because S sells out before L. Today I update stock first in Shopee, then my admin changes it by hand on Tokopedia and TikTok. That mismatch is why we get oversold orders.

**Q:** 4. You wanted to hide the sold-out 'Ciput, isi 3' and could not find a way. What did you expect to see, and what would you do today instead?

**Sekar:** I expected a 'Sembunyikan' or 'Nonaktifkan' toggle right on the product, like Shopee's 'Tidak aktif'. Today I deactivate the listing and bring it back when I restock. Here, stock 0 showing 'Habis' is a workaround, but the red Hapus is scary because I do not want to lose the product and its photos.

**Q:** 5. Your new tunik got a headscarf photo without you choosing it. What did you expect to happen there?

**Sekar:** I expected an empty placeholder with 'Tambah foto', not a random photo. A headscarf image on a tunik looks wrong, and a buyer could think it is a mistake. I know there is no upload in this prototype, but a default image I never picked still confuses me.

**Q:** 6. In the last week, which shop tasks did you do on your phone and which on a computer?

**Sekar:** Phone: replying to buyers on WhatsApp, checking orders in Seller Center, posting on Instagram and TikTok, and changing prices for a promo. Laptop: product photos and catalog work in Canva, and the big spreadsheets. Most of my day is phone, laptop only a few hours a week.

**Q:** 7. You tried to add a section on your phone and found no add button. What did you expect to happen, and what would you do next? (Follow up: when did you last need to add a banner while away from a computer?)

**Sekar:** I expected a '+ Tambah bagian' button at the bottom of the list. There was nothing and no message, so I thought it was a bug. Next I would try again, then ask my content person to do it on the laptop. Last time was Harbolnas prep: I was at an event and needed a promo banner up that night. If the tool says 'use a laptop for this' I accept it, silence is what annoys me.

**Q:** 8. On the phone preview, which parts looked wrong or crowded to you, such as the bottom bar or the 'Tambah ke keranjang' button? Would you do most of your store editing on the phone or a computer, and why?

**Sekar:** The floating bottom bar covers too much and 'Bagikan pratinjau' is cut off. 'Tambah ke keranjang' wraps to two lines and the chat icon is cramped, which looks cheap next to my brand. Maybe, if the bugs are fixed: I would do quick edits like text, price and hiding things on the phone, and layout and bulk catalog work on the laptop. Phone is where I am all day, so quick fixes must work there.

**Q (follow-up):** 1. You said a default image you never picked still confuses you. What would you have wanted to see on the product card for a tunik with no photo yet, and how would a buyer react to the headscarf image?

**Sekar:** I would want a plain grey box with "Tambah foto" on it, so I know the photo is still missing. A buyer who sees a headscarf image on a tunik listing will think I uploaded the wrong item, and honestly they will just scroll past or DM me "kak, ini tunik atau hijab?". On Shopee a wrong photo like that gets us questions in chat and fewer clicks, so I would never leave it live.

**Q (follow-up):** 2. You said S sells out before L and mismatched stock causes oversold orders. Tell me about the last time that happened: what did you do, and what did it cost you?

**Sekar:** Last month during a TikTok live, size S of our best tunik sold out on Shopee but stayed available on Tokopedia for about two hours because my admin updates it by hand. We got 6 oversold orders on Tokopedia; I cancelled them and gave a small voucher to apologise. The cancellations hurt our Tokopedia seller score, and it cost us roughly Rp1 million in vouchers and lost sales. That is why per-size stock matters so much to me.

**Q (follow-up):** 3. You said silence is what annoys you when you cannot add a section on the phone. What exactly would you want the screen to say or offer instead, and would you then do it on a laptop that night or skip the banner?

**Sekar:** I would want a short message like "Menambah bagian belum bisa di HP, buka di laptop" plus a button to send myself the link by WhatsApp. Even better, a way to turn on a ready-made promo banner that already exists in the list, so I can show it with the eye icon. Maybe, if the message is clear: I would do it on the laptop that night, or tell my content person to do it, because a Harbolnas banner is worth the effort. If the screen stays silent, I would skip it and post the promo on Instagram instead.

**Q (follow-up):** You wondered whether your new tunik shows on the real store while the store is still "Draf". What did you expect to happen, and how would you want it to work?

**Sekar:** I expected products to stay hidden from buyers while the store is Draf, and only appear after I press Terbitkan. The screen said product changes go live at once, so I was not sure if that means buyers can see it already. I would want one clear line like "Toko belum tayang, produk ini belum terlihat pembeli", so I can add 200 SKUs safely before launch, like a Shopee listing I keep as draft.

**Q (follow-up):** You said you change prices for a promo on your phone. Tell me about the last time you did that: which app, what did you change, and for how many products?

**Sekar:** Last Harbolnas prep, I used the Shopee Seller Center app on my Samsung and changed prices for about 15 best-sellers with the bulk price tool, then my admin copied the same prices to Tokopedia and TikTok Shop by hand. It took around 30 minutes on the phone. For my own store I would need that same bulk edit, because changing 15 products one by one on a 390px screen is ribet.

**Q (follow-up):** You said "maybe" to editing your store mostly on the phone. What would make you trust it, and what would make you wait until you are at a laptop?

**Sekar:** Maybe, if quick edits like text, price, hide a product and swap a banner work every time and I see a clear "Tersimpan" or Terbitkan state, so I know it is live. I would trust it more if the layout does not break on my Galaxy, no clipped buttons, and if it tells me honestly when something needs a laptop instead of staying silent. I would wait for the laptop for adding sections, bulk imports with photos and variants, and anything about the look of the brand, because one mistake there looks cheap next to my brand.

**Q (follow-up):** 1. You said changing 15 products one by one on a 390px screen is ribet. In the Shopee bulk price tool, what exactly do you select and type, and what would you expect to see here before you trust a price change on 15 products?

**Sekar:** In Seller Center I tick the 15 products in the list, tap "Ubah massal" (bulk edit), pick "Harga", then either type one new price or a percentage discount, and hit save. I do this on my Samsung before every big sale, about once a month. Before I trust it here I would want a preview list showing old price, new price and the product name for all 15, plus a confirm button, because one wrong zero on a best-seller is expensive.

**Q (follow-up):** 2. When asked to change the price text in the first section, you ended up at the announcement bar. What did you expect to find in the first section, and where would you have looked first to change a product's price?

**Sekar:** Jujur, I expected the hero to maybe have a promo price or "mulai dari Rp..." text, so I looked for a number in the first section and the announcement bar was the only one. For a product's price I would go to Produk first, like Seller Center, not the page editor. A new person might tap the product card in the preview and expect to change the price there, so tapping it should take them to that product's edit screen.

**Prototype bugs seen**
- Phone import preview (390px): the table is wider than the screen so the Stok and Pemeriksaan columns are cut off, and the 'Pilih berkas lain' button is clipped on the left.
- Phone preview (390px): the floating bottom bar overlaps the page and the 'Bagikan pratinjau' button is cut off at the right edge.
- Product cards on phone: 'Tambah ke keranjang' wraps to two lines and the chat icon button is cramped beside it.
- New product gets the first modest stock image (a headscarf) by default, even for a tunik, so the grid shows a wrong photo unless the seller picks another.
- Clicking the visible text 'Tutup' on the import dialog by text did not close it; only tapping the close button element worked (possible overlapping text/hit-target issue).
- The editor opened with the Gaya (templates) sheet still open from the earlier session part, hiding the page.
- Product screen has no hide or inactive option for a sold-out product; only stock tracking and delete.
- Phone editor has no add-section control and no message explaining it is unavailable or where to add a section.

<!-- block:products-phone done -->

## 4. Block 4 — publish-checkout: Publishing + Ordering modes and checkout

**Tasks**
1. [Publishing] "Put the store online."
2. [Publishing] "Oops, you published a mistake. Go back to how it was."
3. [Publishing] "Find the link you would share with buyers."
4. [Ordering modes + checkout] "Buy this product as if you were your own customer." (Checkout + chat)
5. [Ordering modes + checkout] "Now buy it again." (after the switch to Chat only)
6. [Ordering modes + checkout] "Find out whether your order is paid." (as the buyer, on the order status page)

**Results**

| Task | Outcome | Note |
|---|---|---|
| [Publishing] Put the store online. | done | Publish sheet with phone preview, 4 sample-product warning and address; success dialog 'Tokomu sudah tayang!'. Button label 'Terbitkan (4)' unexplained; interviewer had to tap Terbitkan by index because the text click timed out. |
| [Publishing] Oops, you published a mistake. Go back to how it was. | gave-up | Looked in Halaman, Bagian, Gaya, Pratinjau and dashboard Atur tabs; no version history or restore found. Undo only covers unpublished edits. |
| [Publishing] Find the link you would share with buyers. | done | Link, copy, WhatsApp and QR shown in the success dialog; dashboard also has Salin/Bagikan. |
| [Ordering modes + checkout] Buy this product as if you were your own customer. (Checkout + chat) | done | Cart then Checkout, QRIS, paid. Only one shipping option (Dalam kota Rp10.000) for Bandung. Cart thumbnail showed a hijab photo for the tunik. |
| [Ordering modes + checkout] Now buy it again. (Chat only) | done | Pesan via WhatsApp opens simulated chat with prefilled order and auto-reply. Page still advertises COD/QRIS/'Pembayaran aman' in chat-only mode. |
| [Ordering modes + checkout] Find out whether your order is paid. (buyer, order status page) | done | After demo payment the page auto-changed to 'Sudah dibayar. Toko sudah menerima pesananmu'. Clear. No tracking or receipt. |

**Think-aloud**

**Block 4 - Publish + checkout (Sekar, 390px, Indonesian UI)**

**Task 1, put the store online.** The publish sheet ("Siap diterbitkan?") was already open when I arrived. I see a phone preview, "Yang berubah: Seluruh tokomu baru", a yellow warning "Masih ada 4 produk contoh di tokomu", the address sekar-studio.proseller.shop, and "Sambungkan domain sendiri nanti [Starter]". Good: I like the phone preview before going live. But the 4 sample products warning has no button to fix them, so I just ignored it. Honestly I'd want a "Lihat produk contoh" link. The first Terbitkan tap by text failed, so the interviewer tapped it by index. After publishing I got "Sudah terbit - Tokomu sudah tayang!" with the link, Salin tautan, WhatsApp, QR and "Buka tokomu". Clear and quick. It said "(4)" on the button earlier, and I didn't know what the 4 meant (probably 4 changes) until the sheet.

**Task 2, go back to how it was.** I looked for version history. Closed the sheet, checked Halaman (Beranda, Halaman produk, Keranjang, Checkout), Bagian, Gaya (templates), Pratinjau (only "Kembali mengubah" and "Bagikan pratinjau"), then went back to the dashboard and tried Atur (Toko, Cara pesan, Pembayaran, Pengiriman, Domain, Staf). Nothing called Riwayat or Versi anywhere. After publishing, the Terbitkan button just turns grey and disabled, so no hint of how to roll back. Urungkan (undo) is only for edits, not for what's already live. I gave up. On Shopee/Canva I'd expect "Riwayat versi" somewhere in a menu. Jujur, this scares me: if my admin publishes a wrong price, I have no panic button.

**Task 3, find the link to share.** Easy: it was right in the "Sudah terbit" dialog (Salin tautan, WhatsApp, QR). Also the dashboard has "Salin" and "Bagikan". I'd want a TikTok/Instagram bio-friendly short link, and my own domain is "later, Starter", so the proseller.shop subdomain is a bit meh for brand. Done.

**Task 4, buy as a customer (Checkout + chat).** Opened the shop. Looks nice on a phone, brand-ish. First I picked a product, chose size M and tapped a button near the bottom; it jumped into a simulated WhatsApp chat with my order text (I think I hit "Pesan via WhatsApp" because the buttons are close together, not sure). Went back and saw an order page "Menunggu toko" - good that it exists. Then I did the real checkout path: Tunik Sekar Linen, Tambah ke keranjang, a toast with "Lihat keranjang" that disappeared before I could tap it, so I used the cart icon. Cart: image shows a hijab picture for the tunik (wrong photo, a sample image I guess). Subtotal, "Ongkir dihitung saat checkout". Tapped Checkout. Form: name, phone, email optional, kode pos, provinsi, kota, jalan, catatan. Fast enough, 3 steps. Shipping: only one option "Dalam kota 1 hari Rp10.000" for Bandung. I expected J&T/SPX/JNE choices by weight and city. A single flat rate would not work for my shipments to Medan. Payment: QRIS, Virtual account (both "Dikonfirmasi otomatis"), Transfer bank ("Dikonfirmasi oleh toko"), COD ("Toko akan konfirmasi lewat WhatsApp"). That's exactly my wish list, and the labels about who confirms are clear. Paid with QRIS: QR page with 15 min countdown, "Simpan QR", "Bayar dengan aplikasi lain", and "Halaman ini otomatis berubah saat pembayaranmu masuk. Tidak perlu bukti transfer." That line is gold, it kills the mutasi checking.

**Task 5, buy again (Chat only).** Product page now only has "Pesan via WhatsApp" and quantity. Tapped it and landed in a simulated WhatsApp thread with prefilled order text, order number and link, and an auto-reply "Kami cek stok dan kirim cara bayarnya di sini". Works. But the page still says "Bisa bayar di tempat (COD)", "Bayar dengan QRIS" and "Pembayaran aman" even though there is no checkout in this mode, which is misleading. The cart icon also still appears. For my admin this would be fine (she already does it by hand), but I don't want chat-only: it's the thing I'm trying to escape.

**Task 6, is my order paid?** After the interviewer pressed the demo "simulasikan pembayaran masuk", the page flipped to "Sudah dibayar. Toko sudah menerima pesananmu" plus a thank-you text and the order summary, with no reload. Very clear as a buyer. Missing: no tracking, no invoice or receipt link, no mention of when it ships beyond "toko akan mengemas". I'd also want a WhatsApp notification.

Overall: publishing is smooth, checkout looks credible and payment-status UX is the best part. Blockers for me: no way to roll back a publish, one flat shipping rate, and misleading payment claims in chat-only.

**Screenshots**

![Publish success dialog with link, copy, WhatsApp, QR](img/sekar/publish-checkout-1.jpg)
*Publish success dialog with link, copy, WhatsApp, QR*

![QRIS order page waiting for payment with 15 minute countdown](img/sekar/publish-checkout-2.jpg)
*QRIS order page waiting for payment with 15 minute countdown*

![Order status after demo payment: Sudah dibayar (scrolled to summary)](img/sekar/publish-checkout-3.jpg)
*Order status after demo payment: Sudah dibayar (scrolled to summary)*

**Interview**

**Q:** Before you pressed Terbitkan, what did you expect would happen to your store?

**Sekar:** Honestly, I expected it to just go live on that sekar-studio link, with the whole store as I saw it in the phone preview. The "Seluruh tokomu baru" line told me it's everything, which is fine for a first publish. What I didn't get was what the "(4)" on the button meant until I opened the sheet.

**Q (follow-up):** You said the missing rollback scares you. Tell me about the last time you or your admin changed a price or product by mistake. What did you do to fix it, and how long did it take?

**Sekar:** Jujur, it happens about once a month. Last time my admin typed Rp95.000 instead of Rp195.000 on a tunik in Shopee Seller Centre during a flash sale prep, and we only noticed after 4 orders came in. She edited the price back in maybe 5 minutes, but we had to cancel those 4 orders and eat the bad review, so it cost us a few hours of chat apologizing. On Shopee at least I can see the edit history, so I want the same panic button here.

**Q (follow-up):** You said one flat shipping rate would not work for your Medan shipments. What do you do today to quote shipping to a buyer in a different city, and what would you expect to see here instead?

**Sekar:** For direct orders my admin opens the J&T app or the website, puts in origin Bandung, the buyer's kecamatan and the weight, then copies the ongkir into WhatsApp. It takes about 2 minutes per order, a few times a day. Here I expect the buyer to see J&T, SPX and JNE options with price by weight and city, like Shopee checkout. Even a simple table I set per zone and per kilo would be OK, but one flat Rp10.000 is not.

**Q (follow-up):** You said you don't want chat-only because it is what you are trying to escape. What exactly happens in your day today when orders come in by chat, and what part of that do you most want gone?

**Sekar:** Every day on WhatsApp Business, my admin gets 30 to 50 repeat-buyer chats asking 'ready kak?' and 'bisa COD?'. She checks stock, types the total and ongkir, sends the BCA account number, then waits for the transfer screenshot and checks the mutasi by hand. That last part, chasing proof of payment and checking the mutasi, is what I most want gone. I'd keep WhatsApp for questions, but the paid-or-not part must be automatic.

**Q (follow-up):** You said you ignored the yellow warning about 4 sample products. What did you expect would happen to those products once the store went live, and what would you have done next if there had been a button?

**Sekar:** Jujur, I assumed they'd go live too, with fake prices and a wrong photo, and that scared me a bit. If there was a "Lihat produk contoh" button I'd tap it, delete or hide all 4 in one go, then publish. Right now my admin would have to hunt for them in Produk, and she'd probably miss one.

**Q (follow-up):** In the Checkout + chat store, you ended up in WhatsApp when you meant to buy. What did you expect that WhatsApp button to do next to the cart button, and when would you want your own buyers to use it instead of checkout?

**Sekar:** I expected it to be just a small "Tanya via WhatsApp" link for questions, like asking 'ready kak?' or size advice, not something that looks the same weight as Tambah ke keranjang. The buttons were too close and similar, so I tapped the wrong one on my phone. I want buyers to use checkout for paying, and WhatsApp only when they have a question or want COD confirmation, maybe 1 in 10 orders.

**Q (follow-up):** Imagine your admin publishes a wrong price tomorrow. Walk me through what you would want to see and tap in the first minute to fix it, and what would make you trust it worked?

**Sekar:** I'd open the shop settings, tap "Riwayat versi", and see a list with time and who published, like 'Admin, 10:42, Harga diubah'. Tap the previous version, see a preview, then "Pulihkan dan terbitkan" in one tap, like Canva version history. To trust it, I'd open the live link on my phone and see the old price, plus get a "Berhasil dipulihkan" confirmation with the time.

**Q (follow-up):** You said you'd want to see 'Admin, 10:42, Harga diubah' in the version list. Besides who and when, what would you need on each entry to be sure which version is the right one to go back to?

**Sekar:** A small thumbnail of the shop plus a short summary of what changed, like 'Harga Tunik Linen: Rp195.000 jadi Rp95.000', so my admin and I don't have to open five versions to find the good one. I'd also want a label on the version that is live right now, and a Preview button before I restore. On Canva I always pick by thumbnail and time, so same idea here.

**Q (follow-up):** You said the 4 sample products scared you and your admin might miss one. If the store had been blocked from publishing until those were dealt with, would that have felt helpful or annoying, and why?

**Sekar:** Maybe, if... it's a hard block only on the first publish and the sheet has one button 'Hapus semua produk contoh', then helpful. Jujur, a wrong-photo tunik at fake prices on my live link would be embarrassing in front of 25k followers. But if I must delete them one by one in Produk before I can publish, I'd be annoyed, and I'd rather have a warning I can override when I'm in a rush before a campaign.

**Q (follow-up):** In chat-only mode the page still said COD, QRIS and 'Pembayaran aman'. What did you think would happen when a buyer read that, and what would you want the page to say instead?

**Sekar:** I thought a buyer would expect to pay on the spot, tap Pesan via WhatsApp, and then be confused when the admin asks 'transfer ke BCA ya kak', then they ask 'katanya bisa QRIS?' and my admin has to explain it again, 30 to 50 chats a day already. I'd want the page to say something simple like 'Pesan via WhatsApp, kami kirim cara bayar di chat' and hide the QRIS, COD and 'Pembayaran aman' lines entirely. Mislabeling payment is a trust problem, not just a wording bug.

**Prototype bugs seen**
- No version history / restore-previous-publish found anywhere in editor or dashboard (task 2 impossible).
- Add-to-cart toast with 'Lihat keranjang' disappears in a few seconds; tapping it timed out.
- Cart and checkout thumbnail for 'Tunik Sekar Linen' shows a hijab image (wrong sample photo).
- Chat-only mode: product page still shows 'Bisa bayar di tempat (COD)', 'Bayar dengan QRIS', 'Pembayaran aman', and cart icon remains in header.
- Checkout offers only one shipping option 'Dalam kota 1 hari Rp10.000' for Bandung; no courier choice.
- Publish sheet warning '4 produk contoh' has no action to fix or view them; button label 'Terbitkan (4)' not explained.
- Publish sheet 'Terbitkan' could not be tapped by visible text (clickText timeout), likely because 'Terbitkan' text also matches the header button behind the sheet.
- The order-status screenshot is auto-scrolled so the payment-status headline is not visible in the saved image.

<!-- block:publish-checkout done -->

## 5. Block 5 — pay-deliver: Payments (QR, bank transfer, COD) + Delivery rates

**Tasks**
1. [Payments] "Find the order you just placed. Is it paid? What do you do next?"
2. [Payments] "Place an order paying by bank transfer, then confirm it as the seller."
3. [Payments] "Place a cash-on-delivery order, then confirm it with the buyer."
4. [Payments] "Find out how buyers' QR payments would reach your own account."
5. [Delivery rates] "Set the delivery prices you charge today."
6. [Delivery rates] "Add free delivery above an amount, if you offer that."

**Results**

| Task | Outcome | Note |
|---|---|---|
| [Payments] Find the order you just placed. Is it paid? What do you do next? | done | Found #1002 (QRIS, Dibayar, Terhitung). Next step text 'Kemas pesanan lalu tandai dikirim' was clear. 'Belum dihitung' on chat orders was unclear until reading the checkout-count note. |
| [Payments] Place an order paying by bank transfer, then confirm it as the seller. | done | Order #1004 placed with BCA transfer, uploaded demo proof, seller opened it, checked proof and tapped 'Tandai sudah dibayar'. Missing a unique transfer code to match the mutasi. Had to switch store to Checkout + chat first. |
| [Payments] Place a cash-on-delivery order, then confirm it with the buyer. | done | Order #1005 COD; seller saw prefilled WhatsApp reconfirm message and buttons; 'Konfirmasi ulang di WhatsApp' navigated away to a simulated chat; 'Pembeli konfirmasi' set Terkonfirmasi. Liked it, but it is a manual per-order step. |
| [Payments] Find out how buyers' QR payments would reach your own account. | done-with-hint | Found Midtrans/DOKU on Pembayaran settings and the 'Aku belum punya akun' steps (KTP, wait days, paste test key). Page says buyers pay to my own account and the platform never holds money, but not which bank receives the money, QRIS fee, or whether a PT is needed. |
| [Delivery rates] Set the delivery prices you charge today. | done | Edited three zone prices (9.000 / 12.000 / 28.000) and saved. Zones are by island with per-kg price, not per courier or kecamatan like J&T, so only an approximation of what I charge today. |
| [Delivery rates] Add free delivery above an amount, if you offer that. | done | Toggled free ongkir, set Rp250.000, saved. Easy; default suggestion Rp200.000. |

**Think-aloud**

**Task 1 - find my order, is it paid?** I open Pesanan. Three orders: #1003 and #1001 are "Pesanan chat baru / Belum dihitung", #1002 "Dewi Test Rp199.000 Dibayar / Terhitung". The one from my checkout is #1002, paid by QRIS (the demo marked it paid). I tap it: "Dibayar", the next step says "Sudah dibayar. Kemas pesanan lalu tandai dikirim", and there is a "Hitungan checkout: Terhitung" note. Clear, that part is good. But the status filter chips are cut off on the right and I only see "Dikir..." and have to swipe. The chat orders say "Belum dihitung" with no explanation, jujur I don't get what "dihitung" means until I read the line at the bottom (it uses one checkout of my plan). As a seller I only care "uangnya masuk atau belum", and that is answered. Next step is obvious.

**Task 2 - transfer.** The store was in Chat only mode, so there was no cart. I went to Cara pesan and switched to "Checkout + chat" (I only know to do this because I did it before). Then Tambah ke keranjang, Lihat keranjang, Checkout. The form is long on a phone: contact, postal code, province dropdown (I wonder why I pick province when the postal code should fill it, the hint says it fills in from the postal code but it did not for me), city, street, then one shipping option appears. Payment: QRIS, VA, Transfer bank, COD. I pick transfer. The order page shows BCA, name, number and amount with Salin buttons, which is nice. But there is no kode unik (the few Rupiah added to the total so I can match the transfer). Without it, my admin still has to hunt through the mutasi by hand, which is exactly my pain. Upload proof (I used the demo sample), status changes to "Bukti transfer diterima - toko akan memeriksa". On the seller side the order says "Cek bukti transfer", with "Lihat bukti transfer", "Tandai sudah dibayar", "Belum diterima". The note says to check the banking app. I tap Tandai sudah dibayar, the order goes to Dibayar and a toast says "Terhitung: 2 dari 15 checkout bulan ini". Fine, works. Concern: the toast about 15 checkouts makes me wonder what happens at 16. I have 500 orders a month, so Free is a joke, but that is the pricing block.

**Task 3 - COD.** Same flow, pick "Bayar di tempat (COD)". Buyer sees "Perlu konfirmasi - toko akan menghubungimu". Seller side: "Konfirmasi COD", a prefilled WhatsApp message with a confirm link, buttons Konfirmasi ulang di WhatsApp, Pembeli konfirmasi, Pembeli tidak membalas, Pesanan palsu. I like this, it is exactly what my admin does by hand (fake COD orders are a real problem, "bisa COD?" in the DMs). Tapping "Konfirmasi ulang di WhatsApp" opened a simulated chat page and took me out of the dashboard, I had to go back to the order. My first tap on "Pembeli konfirmasi" did not register (clicked by text), second tap by button worked and the status became Terkonfirmasi. Missing: no COD fee on the buyer side (setting is off by default, ok), and no automatic reminder, I must press it myself for every order. With 500 orders a month I would not do that one by one.

**Task 4 - how QR reaches my account.** Settings > Pembayaran. Midtrans is shown Aktif (demo) and DOKU Belum diatur. The text says buyers pay straight to my own account and "kami tidak pernah memegang uangmu", which answers my potongan fear. The accordion "Aku belum punya akun" says registration takes days, bring KTP and bank account, then come back, press Hubungkan and paste the test key. Good that it is honest. But: it never says which bank account receives the money (settlement is decided at Midtrans, not here), what the QRIS fee (MDR 0.7%) is, or whether I need a PT. I only get the answer "Midtrans handles it" if I already know Midtrans. There is no link to the Midtrans sign-up either. "Tempel kunci ujicobamu" (paste your test key) is scary for a non-technical admin.

**Task 5 - delivery rates.** Settings > Pengiriman. It is prefilled with zones (Dalam kota, Satu pulau, Pulau lain, Terpencil) by 1 kg first price and per kg extra, based on my store city Bandung. I changed to 9000, 12000, 28000 and saved: "Pengiriman tersimpan". It is quick, but it is not how I price: my admin copies the J&T price per kecamatan and weight, and J&T prices differ per city (Bandung to Surabaya is not the same as to Medan, both are "Pulau lain"/Satu pulau buckets here). Zones by island will be wrong for many orders, either I lose money or buyers see an ongkir higher than Shopee's. Also the checkout showed only one option, "Dalam kota Rp10.000", for a Bandung address, no J&T/SPX choice, and no way to name the courier. And on my phone the fields are plain text inputs with raw numbers (no "Rp", no thousands separators).

**Task 6 - free shipping above an amount.** Toggle "Gratis ongkir di atas jumlah tertentu", it suggests Rp200.000, I set 250000 to match the banner on my shop ("Gratis ongkir di atas Rp250.000"), saved. Easy. The banner in the shop was already saying 250k before I touched this setting, so the two seem disconnected (guess: banner is sample text). I did not test the checkout again to see free ongkir applied. Also gratis ongkir here is paid by me, not subsidised like Shopee's, which should be said.

Overall: payments block is clear and honest; the transfer and COD confirmation flows are close to what I do today. Main gaps: no unique transfer code, no bulk handling for confirmations, zone-based ongkir instead of real courier rates, and the order status chips cut off on phone.

**Screenshots**

![Order #1002 detail: Dibayar (QRIS), next step 'Kemas pesanan lalu tandai dikirim', checkout counted](img/sekar/pay-deliver-1.jpg)
*Order #1002 detail: Dibayar (QRIS), next step 'Kemas pesanan lalu tandai dikirim', checkout counted*

![Buyer bank-transfer screen for #1004: BCA details with Salin buttons, upload proof; no unique transfer code](img/sekar/pay-deliver-2.jpg)
*Buyer bank-transfer screen for #1004: BCA details with Salin buttons, upload proof; no unique transfer code*

![Seller COD confirmation: prefilled WhatsApp reconfirm message, Pembeli konfirmasi / tidak membalas / palsu](img/sekar/pay-deliver-3.jpg)
*Seller COD confirmation: prefilled WhatsApp reconfirm message, Pembeli konfirmasi / tidak membalas / palsu*

**Interview**

**Q:** Think back to the last time you weren't sure an order had been paid. What did you do, and how long did it take?

**Sekar:** Jujur, it happens a few times a week on direct orders. A buyer says "udah transfer kak", my admin opens the BCA app, scrolls the mutasi and matches by name and amount. It takes 5 to 15 minutes if she is free, and sometimes the buyer waits until the next morning. Marketplace orders I never worry about, Shopee tells me.

**Q:** Today, what share of your buyers pay by QRIS, bank transfer, e-wallet or COD? How do you check each one?

**Sekar:** Roughly 90% of my orders are on marketplaces, so the payment is checked by Shopee or TikTok. Of the direct orders from WhatsApp, maybe 60% transfer to BCA, 25% ask COD, and the rest QRIS or e-wallet (guess). Transfer is checked by hand in mutasi, COD my admin reconfirms on WhatsApp, and QRIS I would like to check automatically but we have no setup for it yet.

**Q:** On bank transfer, you said you'd still hunt through the mutasi by hand. How does that work for you today, and what would make matching easier?

**Sekar:** My admin looks for the buyer's name and the amount, and if two buyers pay the same Rp150.000 she has to ask for the proof. A kode unik, like Rp150.123, would fix most of it, or a virtual account per order. Even better if the system matches the transfer itself, but at least the unique code, dong.

**Q:** On COD, you press 'Konfirmasi ulang di WhatsApp' for each order. What do you do today for COD orders, and how many get refused or fake?

**Sekar:** Today my admin writes on WhatsApp "kak, konfirmasi ya alamat dan COD-nya" for every COD order, by hand, copy-paste. Fake or refused is around 10 to 15% on direct COD (guess), which is why I like the button. But with 500 orders I need it automatic, sent when the order comes in, not one tap per order.

**Q:** You looked at how QR payments reach your own account. What did you expect to see there, and what were you unsure about?

**Sekar:** I expected to see "QRIS, money goes to this bank account, fee is X%" in one screen. What I saw was Midtrans and DOKU, and I was unsure which bank gets the money, what the potongan is (I think 0.7% for QRIS, but it should say), and whether I need a PT. Also "tempel kunci uji coba" is scary, my admin would not touch that without a guide or a sign-up link.

**Q:** How did you set the delivery price for your last chat order? Which couriers do you use, and how do you get the cost?

**Sekar:** My admin opens the J&T app, puts in origin Bandung, the buyer's kecamatan and the weight, then copies the ongkir into the WhatsApp chat. For marketplace orders it is SPX and J&T handled by the platform. It takes about 2 minutes per order, and we use J&T mostly, sometimes SiCepat (guess).

**Q:** The zones here are Dalam kota, Satu pulau and Pulau lain. How close are they to what you actually charge, and what happens when a buyer is in a far area?

**Sekar:** Only roughly close. Bandung to Jakarta and Bandung to Cirebon are both "satu pulau" here but J&T charges differently, and Surabaya versus Medan are very different too. For far areas I would either lose money or show a higher ongkir than Shopee, and then the buyer just goes back to Shopee.

**Q:** Would you want the courier's live price at checkout instead of fixed zones? Why or why not?

**Sekar:** Yes. Live J&T or SPX price at checkout is what buyers see on Shopee, so it feels honest, and my admin stops copying prices by hand. If it is not possible at launch, Maybe, if I can at least upload a J&T price table per city or kecamatan instead of island zones.

**Q (follow-up):** You said you would skip a transfer flow if there is no unique code or automatic match. Tell me about the last time a buyer's transfer could not be matched. What happened to that order?

**Sekar:** Last week a buyer said "udah transfer kak" for Rp150.000, and my admin saw two transfers of the same amount in the BCA mutasi, one without a name. She had to ask both buyers for screenshots on WhatsApp. The order shipped the next day instead of the same day, and one buyer complained. It happens a few times a month, jujur, which is why a kode unik would help a lot.

**Q (follow-up):** You said you would not press the WhatsApp reconfirm button one by one at 500 orders a month. Tell me how many direct orders you actually get from WhatsApp each month, and who handles them today.

**Sekar:** Of the 500 orders, around 90% are marketplace, so direct WhatsApp orders are maybe 40 to 60 a month (guess), and that would grow if repeat buyers move to our own shop. My admin handles all of them: she replies on WhatsApp Business, copies the J&T ongkir, checks mutasi and reconfirms COD. At 50 orders one tap each is okay-ish, but if direct orders grow to 200, I need it automatic, dong.

**Q (follow-up):** You said paste your test key is scary and your admin would not touch it. What would you need to see on that screen to feel safe connecting Midtrans, and who would do it?

**Sekar:** I would need a short step-by-step with screenshots, a direct link to the Midtrans sign-up and the page where the key is, and plain words like "this key only lets us create payments, not take your money". Also a line saying which bank gets the settlement and the QRIS fee. Probably I or my admin would do it together once, with a video guide in Bahasa. Better still if there is a "Hubungkan Midtrans" button, so nobody pastes keys at all.

**Q (follow-up):** You said that if live courier prices are not possible, you could upload a J&T price table per city or kecamatan. Tell me about the last time J&T changed its prices or you found a price was wrong. Who would keep that table up to date, and how often?

**Sekar:** Jujur, last quarter my admin quoted a buyer in Medan using an old J&T number and we lost about Rp15.000 on that parcel, we only noticed when the invoice came. J&T changes rates maybe once or twice a year, plus fuel surcharges (guess). My admin would keep the table, but she should only update it a few times a year, not every week. If the table is by kecamatan it becomes thousands of rows, so a city-level table with a CSV upload would be okay.

**Q (follow-up):** You set free ongkir above Rp250.000 to match the banner on your shop. What do you do today for free ongkir on direct WhatsApp orders, and who pays the shipping cost when you offer it?

**Sekar:** On direct WhatsApp orders my admin offers free ongkir only when the basket is above Rp250.000, same as the Shopee banner, so repeat buyers don't feel it's worse than the marketplace. I pay the shipping myself and it comes out of the margin, there is no Shopee subsidy. That is why I want the amount threshold, and I would also like to cap it by area, for example free only for Java, because free ongkir to Papua would kill the margin, dong.

**Q (follow-up):** You said you'd want the COD reconfirmation message sent automatically when the order comes in. What would you want that message to say, and what should happen if the buyer doesn't reply? What does your admin do today in that case?

**Sekar:** The message should say: order number, items, total with COD fee, the address, and one button or reply "YA" to confirm, in friendly Bahasa with kamu. If there's no reply in a few hours, it should send one reminder, and after 24 hours mark the order as "tidak membalas" so we don't pack it. Today my admin sends the first message by copy-paste, and if the buyer is silent she nudges once the next morning, then cancels after about two days, and we still sometimes ship to someone who then refuses at the door.

**Q (follow-up):** You said the 'Belum dihitung' label on chat orders was unclear, and the toast said '2 dari 15 checkout bulan ini' and made you wonder about number 16. What did you think 'dihitung' meant when you first saw it, and what did you expect to happen at checkout 16?

**Sekar:** Jujur, I first read 'belum dihitung' as 'not calculated yet', like the total or ongkir isn't counted, not 'not counted against my plan'. Only the line at the bottom made it clear. For checkout 16 I expected a warning first, like 'tinggal 2 lagi', and then either the store keeps taking orders with a small extra fee or it asks me to upgrade. What I fear is that buyers get blocked, because with Shopee that never happens and I'd lose the sale, dong.

**Q (follow-up):** You set free ongkir to Rp250.000 and noticed the shop banner already said 250k before you changed anything. What did you expect the banner to do when you saved the setting, and what would you do today if the banner and the real rule did not match?

**Sekar:** Maybe, if the banner reads from the setting. I expected it to update by itself, so if I set 300k the banner says 300k, otherwise I have to edit two places and forget one. Today on Shopee Seller Centre the voucher banner and the real rule are separate too, and once a buyer complained on WhatsApp 'kok di banner gratis ongkir tapi kena ongkir', so my admin had to refund the ongkir manually. A mismatch like that kills trust fast.

**Q (follow-up):** At checkout on your phone you picked the province yourself even though the hint said it fills in from the postal code. Tell me what you did at that point, and what a buyer in a hurry would do on a form that long.

**Sekar:** I typed the postal code, waited, nothing filled in, so I scrolled the province dropdown and picked Jawa Barat myself, then city, then street, that's 3 extra taps on a small screen. A buyer in a hurry would not do that, jujur. They'd close the tab and go back to the Shopee link or just chat my admin on WhatsApp 'kak, ongkir ke sini berapa?', which is what already happens a few times a day. Shopee has saved addresses and autofill, so my form feels ribet next to it.

**Prototype bugs seen**
- Province and city did not auto-fill from postal code even though the hint says 'Provinsi dan kota terisi dari kode pos'; had to pick province manually.
- Checkout only offered one shipping option ('Dalam kota Rp10.000') for a Bandung address; no courier choice. Likely by design for owner-set zones but it looks incomplete.
- Tapping 'Pembeli konfirmasi' by visible text did not register the first time (status unchanged); worked when tapped by element.
- 'Konfirmasi ulang di WhatsApp' navigates the dashboard to the simulated chat page (#/chat/o1005) with no obvious way back to the order except browser navigation (only 'Kembali ke toko').
- Order status filter chips are cut off at the right edge on 390px (Dikirim/Selesai/Dibatalkan need horizontal swipe, no scroll hint).
- Delivery price fields are plain unformatted numbers (10000) with no Rp prefix or thousands separators.
- Shop banner 'Gratis ongkir di atas Rp250.000' appeared before the free-shipping setting was configured and does not match the 200.000 default in settings.

<!-- block:pay-deliver done -->

## 6. Block 6 — plans-trust: Plans and pricing + Trust

**Tasks**
1. [Plans + pricing] "Find out how many orders you can take for free this month."
2. [Plans + pricing] "Find out what happens when you go over that."
3. [Plans + pricing] "Pick the plan you would choose for your shop."
4. [Trust] "Look at your store as a buyer who has never heard of you. Decide if you would pay."
5. [Trust] "Find out who holds the buyers' money."

**Results**

| Task | Outcome | Note |
|---|---|---|
| [Plans + pricing] Find out how many orders you can take for free this month. | done | Found 3 of 15 free checkouts on Paket page and Beranda, with reset date 1 Jan. Had to infer from the Orders badges that chat orders show 'Belum dihitung' and confirmed ones 'Terhitung'; no sentence says what counts. |
| [Plans + pricing] Find out what happens when you go over that. | done | Read the Free-plan note: store still takes orders but QR is no longer matched automatically. Overage Rp1.000 per checkout capped at the next plan is in small text. Wants a visible warning before hitting 15. |
| [Plans + pricing] Pick the plan you would choose for your shop. | done | Starter Rp149.000 to start (about 50 direct orders a month now), likely Pro later for discount codes and 3 staff. Unclear whether the premium templates are locked to Pro. Price felt OK next to her Rp150k tool spend; Berdu Rp75k is cheaper. |
| [Trust] Look at your store as a buyer who has never heard of you. Decide if you would pay. | done-with-hint | Reached the store view through 'Ubah toko' preview because 'Lihat toko' did nothing visible. Look is better than feared. As a cold buyer she would not pay: only two first-name reviews, no sales count, no return policy, no address, 'Dibuat dengan ProSeller' footer. Repeat or Instagram buyers would. |
| [Trust] Find out who holds the buyers' money. | done | Found 'Pembeli membayar langsung ke akunmu sendiri. Kami tidak pernah memegang uangmu' under Atur > Pembayaran in 3 taps. Not stated on the Paket page, and the buyer never sees it on the store; also no buyer protection story. |

**Think-aloud**

**Setup (interviewer, quiet).** Orders screen then Paket screen in Indonesian. The counter reads "3 dari 15 checkout", not 1 (the demo data has 3 counted orders). Not a problem for me.

**Task 1: how many free orders this month.**
- I see the Paket & tagihan screen on my phone. The first card is Gratis, "15 checkout per bulan", with a blue "Paket saat ini" tag. Easy.
- I scroll down. "3 dari 15 checkout bulan ini", a progress bar, "Direset pada 1 Jan 2027". Clear, jujur nice.
- But "checkout" is a loose word. Does a WhatsApp order count? On Orders, #1003 and #1001 (chat orders) say "Belum dihitung", while the confirmed ones say "Terhitung". So I worked out that only confirmed ones count. I had to read that badge myself, though. No sentence explains it on the Paket page.
- Also: my marketplace orders obviously do not count, I assume. 15 is nothing for me anyway, but I only push repeat buyers here.

**Task 2: what happens when I go over.**
- Free card text, at the bottom: "Setelah 15 checkout, tokomu tetap menerima pesanan, tetapi pembayaran QR tidak lagi dicocokkan otomatis." So the store does not shut down. Good. But the QR no longer auto-matches. That is the whole reason I would use it. So free quietly turns into "your admin checks mutasi again". Fair, but it should be a red warning before I reach 15, not small text.
- For paid plans: "kelebihan checkout Rp1.000 per checkout, tagihan tidak pernah melebihi paket berikutnya (untuk Starter, Rp349.000)". Good that there is a cap. I like "never more than next plan". But the sentence is long and in small grey text, I had to read it twice.
- I did not touch the "Terlambat" demo box, it says it is for interviewers.

**Task 3: pick a plan.**
- My math: 500 orders a month, about 90% on marketplaces, so about 50 direct orders now. If it works, repeat buyers could double or triple that. Starter 150 checkout at Rp149.000 fits. Equal to my Canva+CapCut spend, Rp150k, so mental limit is OK. Berdu is Rp75k, so I compare: Berdu is cheaper but it is not a design-led store.
- Starter gives own domain, no badge, auto payment matching, 1 staff. I have an admin plus a packer, so 1 staff is tight; Pro has 3 staff and "templat premium" and discount codes. Discount codes matter to me, since buyers love vouchers (my fear about Shopee vouchers). So Pro at Rp349.000 is tempting, but I would start with Starter and upgrade after I see the numbers.
- Confusion: "Pro: Termasuk templat premium". So are the templates I saw in the editor free on Starter? Not clear. If my store look needs Pro, that is the look I judge first. Also "Alamat gratis: namatoko.proseller.shop" on Free is fine, but I want sekarstudio.com.
- Annual toggle "Bayar tahunan: gratis 2 bulan": nice, 10 for 12. I would not prepay before testing.
- Taps: Upgrade buttons. I did not press them (no wish to change the account in a test).

**Task 4: buyer view, would I pay?**
- I looked for "Lihat toko" on Beranda. It is below the fold, under "Tautan tokomu". I tapped it twice and nothing visibly happened on my screen (maybe a new tab I can't see). Bug-ish for me. So I opened it through "Ubah toko", which is the editor preview, not the real store.
- First impression of the store: the dusty-rose colour, serif headline "Busana sopan, awet dipakai". Honestly cute, much better than I feared. Does not look cheap. Hero text card is a bit heavy covering the photo.
- Trust things I see: "Bayar dengan QRIS atau VA", "Bisa COD", "Dibalas orang sungguhan di WhatsApp", a footer with WhatsApp number and payment logos (QRIS, Virtual account, Transfer bank, COD), "Kata pembeli" with Siti and Aisyah, "Setiap produk dicoba tim kami".
- What is missing as a stranger: no rating count, no photos of buyers, no return policy, no real address, no "Gratis ongkir" voucher feeling beyond the top bar (there is "Gratis ongkir di atas Rp250.000", good). Two reviews with only first names looks made up. On Shopee I see 4.9 stars with 10k sold. Here nothing proves I am real.
- Also the footer says "Dibuat dengan ProSeller" which on Free plan is OK but a stranger may think it is a template shop.
- Would I pay? As a stranger who never heard of Sekar: only if I came from Instagram or TikTok and already liked the brand. As a cold buyer, no, I would go to Shopee where there is buyer protection. For a repeat buyer from WhatsApp, yes.

**Task 5: who holds the buyers' money.**
- Plan page says "Kami tidak pernah memotong hasil penjualanmu" (never cut your sales). That is about the cut, not about who holds money.
- I went Atur > Pembayaran. Top line: "Pembeli membayar langsung ke akunmu sendiri. Kami tidak pernah memegang uangmu." Good, found in 3 taps. Midtrans is connected, DOKU not set. So Midtrans holds it before settlement to my account, which the page does not say. I know Midtrans settles T+1 or so, but a newbie would not.
- A buyer cannot see this anywhere on the store, they only see QRIS/VA logos. So who protects the buyer if I never ship? Nobody; Shopee does that. That is the real trust gap.
- Also bank transfer: "Pembeli melihat Dikonfirmasi oleh toko": means the buyer sees it was me. OK.

**Wrap-up: "If you could change one thing about this, what would it be?"** Exact words: "Jujur, kasih buyer proof on the store itself: real review count, a clear return and refund promise and the seller's real address, so a stranger from TikTok trusts it the way they trust a Shopee badge."

**Screenshots**

![Paket & tagihan top: Gratis plan card (15 checkout) with Starter below](img/sekar/plans-trust-1.jpg)
*Paket & tagihan top: Gratis plan card (15 checkout) with Starter below*

![Paket page lower part: billing note, Xendit auto-pay toggle, QRIS invoice by WhatsApp](img/sekar/plans-trust-2.jpg)
*Paket page lower part: billing note, Xendit auto-pay toggle, QRIS invoice by WhatsApp*

![Beranda counter '3 dari 15 checkout bulan ini' and store link card with 'Lihat toko'](img/sekar/plans-trust-3.jpg)
*Beranda counter '3 dari 15 checkout bulan ini' and store link card with 'Lihat toko'*

**Interview**

**Q:** What do you think counts as a "checkout" here? You mentioned the Orders badges said "Terhitung" and "Belum dihitung" - what did you make of those?

**Sekar:** I think a checkout is an order that is confirmed through the store, so a paid QR order or a chat order I confirm. Chat orders showed "Belum dihitung" and confirmed ones "Terhitung", so I guessed it only counts once confirmed. Jujur, I had to work that out from the badges myself, because the Paket page has no sentence saying what counts.

**Q:** You read the Free plan note about what happens after 15 checkouts. In your own words, what do you expect to happen when you reach 15?

**Sekar:** My store stays online and still takes orders, but the QR payments are no longer matched automatically, so my admin is back to checking the BCA mutasi by hand. That is the part I care about most, so it should be a red warning before I hit 15, not small text. I would not be angry, it is fair, I just do not want to find out on the 16th order.

**Q:** Which seller apps or tools do you pay for today, and roughly how much a month? What do you compare this price to?

**Sekar:** I pay for Canva Pro and CapCut Pro, about Rp150k a month together. I compare this to that, so Rp149.000 for Starter feels like the same budget I already accept. I also compare to Berdu at Rp75k, which is cheaper but not design-led, and to Shopify at about Rp445k, which is mahal and in English.

**Q:** You chose Starter at Rp149.000 to begin with. At what monthly price would this feel too expensive to consider, and at what price so cheap that you would doubt it?

**Sekar:** Above roughly Rp250.000 a month I would hesitate for just 150 checkouts, because I only push repeat buyers here, about 50 orders now. Below about Rp50.000 I would doubt it, like it is a free toy that disappears or hides a potongan somewhere. Rp149.000 to Rp199.000 feels right to me (a guess, I have not tested it).

**Q:** You were unsure about "templat premium" on Pro. What did you expect to be included on Starter, and what would you do if the look you saw needed Pro?

**Sekar:** I expected the templates I saw in the editor to be included on Starter, since the look is the first thing I judge. If the look I liked needed Pro at Rp349.000, I would probably jump to Pro for the discount codes and 3 staff anyway. But if it feels like a bait-and-switch, I would stop and try Scalev or Berdu instead, so please say clearly which templates are free.

**Q:** How would you rather pay us: QRIS invoice, card, or yearly? Why?

**Sekar:** Maybe, if... QRIS invoice monthly, because it is how my admin pays everything and it works on my phone without a card. I would not prepay yearly before I see real numbers, even with 2 months free. Card auto-pay is OK later, once I trust it, but I do not like surprise charges.

**Q:** You said you would not buy as a cold buyer who has never heard of the shop. What exactly would stop a stranger from paying here, and what do you do today to show buyers you are real?

**Sekar:** Only two reviews with first names, no sales count, no return policy, no real address, and a "Dibuat dengan ProSeller" footer, so it looks like a template shop. On Shopee I show 4.9 stars with 10k sold, vouchers, gratis ongkir and buyer protection, and on Instagram I show real buyer photos and our studio in Bandung. On my own store I need that proof built in, otherwise a stranger goes back to Shopee.

**Q:** You found the line saying buyers pay straight to your own account. Before you found it, who did you think held the money when a buyer pays? What made you think so?

**Sekar:** Honestly I assumed the tool or its payment partner held it first, like Shopee holds money until the buyer confirms. That is how every platform I know works, Shopee, TikTok Shop, Tokopedia. Then I found the line under Atur > Pembayaran in 3 taps, which is good, but it was not on the Paket page and buyers never see it on the store.

**Q:** You tapped "Lihat toko" twice and nothing visibly happened. What did you expect to see, and what was the most confusing moment today?

**Sekar:** I expected my live store to open right away, in a new tab or the same screen, like a shop link on Shopee. Nothing visible happened, so I went through "Ubah toko" and saw only the editor preview. The most confusing moment was a floating thing in the editor that looked half-styled like a bug, and also not seeing any "Saved" or publish state after I edited, so I could not tell whether it was live.

**Q (follow-up):** You said you assumed the tool or its payment partner held the money first. Before you found the line, what would that have meant for you choosing this? Would you have hesitated to connect Midtrans?

**Sekar:** Maybe, if... I would have hesitated. If I thought you hold the money, I would ask whether you have a licence and what happens if you disappear, and I would not connect Midtrans until I knew that. Jujur, I would have asked my admin to read the Atur > Pembayaran page first, and if I could not find a clear line, I would have stayed on Scalev, where I already know how the money flows.

**Q (follow-up):** You said you would put a red warning before the 15th checkout. What would you want it to say, and when would you want to see it (at 10, at 13, on the order screen)?

**Sekar:** I want it at 12 of 15, on the Beranda counter and on the Orders screen, so my admin sees it too. Something like "Sisa 3 checkout gratis. Setelah 15, pembayaran QR tidak dicocokkan otomatis. Upgrade ke Starter Rp149.000?" in red or orange with one Upgrade button. A second, stronger one at 14. I do not want to find out on the 16th order when a buyer says "udah transfer kak".

**Q (follow-up):** You mentioned a floating half-styled thing in the editor and not seeing any Saved or publish state. What did you do next to find out whether your changes were live, and what did you expect to see?

**Sekar:** I scrolled around the editor looking for a Publish or Saved label, found nothing clear, then opened "Ubah toko" again and checked if my price text was still there. I expected a small "Tersimpan" with the time, plus a status like "Draf" or "Tayang" at the top, like Canva shows "All changes saved". I did not open the real link to check, because "Lihat toko" did nothing for me. So I honestly could not tell if buyers saw my changes.

**Q (follow-up):** You said you expected the templates you saw in the editor to be included on Starter. Which exact template or look were you picturing when you said that, and what would make you feel it was a bait-and-switch?

**Sekar:** The dusty-rose one with the serif headline "Busana sopan, awet dipakai", the exact store I was editing on my phone. If I build my whole look on it, then at Publish or when I pick Starter it says "templat premium, Pro only" and I have to jump from Rp149.000 to Rp349.000, that is bait-and-switch. I want the Paket page to list which templates are free per plan before I spend an hour on colours and photos.

**Q (follow-up):** You tapped "Lihat toko" twice with nothing visible happening. What did you do right after the second tap, and how long would you wait before deciding the link was broken?

**Sekar:** Right after the second tap I scrolled up and down to see if a new tab or something had opened, then went to "Ubah toko" instead. Honestly I wait about 3 seconds, maybe 5 on a slow 4G, and then I decide it is broken. If a shop link does nothing, my admin would also say 'rusak', and we would just copy the link manually and test it in Chrome.

**Q (follow-up):** You said the buyer never sees on the store that you are paid directly. What would you want a buyer to see on the store about who they are paying and what happens if the goods never arrive?

**Sekar:** At checkout I want a short line like "Kamu bayar langsung ke Sekar Studio (BCA / QRIS atas nama PT/nama pemilik)", plus a clear return and refund promise, for example 7 days to return and refund by transfer if the goods are wrong or do not arrive. Add my real studio address in Bandung and my WhatsApp, which I already show on Instagram. On Shopee buyers get protection automatically, so on my own store a stranger needs those lines to feel safe, otherwise they go back to Shopee.

**Q (follow-up):** You said a stranger from TikTok needs proof on the store. Which one would matter most to you: review count, return promise, or real address? What would you put there if you had to pick one?

**Sekar:** If I had to pick one, the return and refund promise, like "7 hari retur, uang kembali by transfer kalau barang salah atau tidak sampai". Review count I can build over time, and my address I already show on Instagram, but the promise is what replaces Shopee buyer protection. I would put it right at checkout next to the QRIS button and in the footer, with my WhatsApp number.

**Q (follow-up):** You said you would stay on Scalev if you could not find who holds the money. What does Scalev show you today that makes you sure about the money flow?

**Sekar:** Honestly, I am not 100% sure, I use it less than my admin does. What I know is that my admin connects the payment account in Scalev's settings and the buyer's money goes to our own account, and I can see the order status change to paid in the dashboard. Maybe, if I am being fair, it is more that I already asked their WhatsApp support once and they answered in a few minutes, so I trust it.

**Q (follow-up):** You said Starter is fine but you would jump to Pro for discount codes. Tell me about the last time a buyer asked you for a voucher or discount, and what you did.

**Sekar:** Last week a repeat buyer on WhatsApp asked "kak ada voucher nggak?" before ordering two tunik. My admin gave a manual Rp10.000 off and then sent the Shopee link, since the Shopee voucher was bigger anyway. That happens a few times a week, so if the store can do a code like SEKAR10 that she just pastes, I would use it right away, and it is the main reason I would pay for Pro.

**Prototype bugs seen**
- Beranda > Tautan tokomu > 'Lihat toko' does nothing visible in the test browser (tapped twice, stayed on /dashboard); may open a new tab, but the persona could not see the store that way.
- Interviewer setup expects '1 of 15' on the counter, but demo data shows '3 dari 15' (not a product bug, a script mismatch).
- The 'Terhitung / Belum dihitung' order badges are the only hint of what counts as a checkout; the Paket page does not explain it.
- Plan card does not say whether premium templates are included on Starter, only listed under Pro.
- Scrolling in the editor preview did not move the screenshot (inner scroll container), so lower store sections were read from text only.

<!-- block:plans-trust done -->
