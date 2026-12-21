# Session: Fajar (fajar, ID)
> Synthetic feedback — confirm with real sellers. Persona card: ../personas/fajar.md. Device: phone (390px). Screen language: Indonesian. Prototype: local build of prototype/ (http://localhost:4173/).

## 1. Block 1 — setup: Onboarding + Language

**Tasks**
1. [Onboarding] "Set up a store for your shop." (sign-in with a demo phone number and any 6-digit code; answer the setup questions; stop the timer segment when the editor shows)
2. [Onboarding] "Tell us where you sell today and how buyers can reach you by chat."
3. [Language] "Check which language your buyers will read your store in."
4. [Language] "Change the language of the screens you work in, then change it back."

**Results**

| Task | Outcome | Note |
|---|---|---|
| [Onboarding] Set up a store for your shop | done | Phone, 6-digit code, six questions (name, category, channels, WhatsApp, language, template) plus optional 3 products; editor shown without help in about 9 screens. Input fields half-hidden behind sticky footer on Q1 and Q4 but still usable. |
| [Onboarding] Tell us where you sell today and how buyers can reach you by chat | done | Q3 chips (picked WhatsApp, Instagram) and Q4 WhatsApp number. Clear; the only worry is WhatsApp groups are not mentioned. |
| [Language] Check which language buyers will read your store in | done | Onboarding Q5 states it, and Atur > Toko shows store language and a second-language choice, separate from screen language. Found without help. |
| [Language] Change the language of the screens you work in, then change it back | done | Found Bahasa layar in Atur > Toko after a few taps (Atur opens on Pembayaran, not Toko). Switch to English and back was instant and store text did not change. |

**Think-aloud**

**Setup (interviewer, quiet):** Opened the start page (it was in Thai), picked Indonesia, Start interview. Onboarding opened in Indonesian.

**Task 1 - Set up a store**
- First screen: "Toko online milikmu sendiri, siap hari ini". Short and friendly, uses "kamu". I like that it says I can still sell on marketplaces. A "Demo" label is there. Asks for a phone number, no password. Mantap, easy. I typed a fake number.
- Next it says it sent a code via WhatsApp (not SMS). Good for me, I live in WhatsApp. "Demo: any 6 digits" so I typed 123456. It went straight on.
- Q1/6 store name: I typed "Dapur Fajar Frozen". The input is half-covered by the sticky Lanjut bar at first (see setup-2 style problem). The card is short and the rest of the screen is empty, so it feels cramped. I could still type.
- Q2/6 "Kamu jual apa?": big picture cards. No "frozen" option. Closest is "Makanan & camilan" (sambal jar picture). It is OK, but the picture is a jar of sambal, not my dimsum. I picked it. Lumayan.
- Q3/6 "Sekarang kamu jualan di mana?": chips Shopee, Lazada, TikTok Shop, Tokopedia, WhatsApp, Instagram/Facebook. I picked WhatsApp and Instagram. It says nothing gets connected, just so they know me. Fine, no worry. (Task 2 part 1: where I sell today.)
- Q4/6 "Apa nomor WhatsApp-mu?": buyers can tap a button to chat with me. The input is half-hidden behind the footer, I saw only the top of the placeholder (setup-2). I typed a fake number. Task 2 done: it is clear that buyers will chat via WhatsApp. I did not see anything about WhatsApp Business or a group, though. My buyers are in WhatsApp groups, not one-to-one chat. I wonder if that fits.
- Q5/6 "Toko kamu pakai bahasa apa?": Bahasa Indonesia (default selected) or English, plus an optional "also English version" checkbox. "Ini bahasa yang dibaca pembelimu." Clear. (Task 3 answered here, see below.)
- Q6/6 "Pilih gaya toko": template cards, "Warm Kitchen Food" marked "Disarankan untukmu". Good guess. But all previews show "Sekar Studio" and hijab/jars, not my shop name or my food. Slightly confusing: "is that my store?". I accepted the recommended one.
- Then an optional "Tambah hingga 3 produk" screen: name and price only. Better than Google Forms. I added Dimsum ayam isi 10 at 45000 and pressed "Buat tokoku". The price field was a plain number, no "Rp" hint and no separators.
- The editor opened with my name at the top. I see a hero with the headline "Buatan rumah, selalu segar" and text "Pesan sebelum jam 12, kami masak dan kirim hari itu juga." That is wrong for me, I do weekly PO and deliver Saturday. The hero shows a sambal jar with a "Dimsum ayam isi 10" tag. The sample products below include "Bubuk teh Thailand 500 g" which is odd for an Indonesian frozen food shop. Total about 9 screens, quick, maybe 2-3 minutes.

**Task 2 - where I sell and chat contact**: Done in onboarding Q3 and Q4. Also found later in Atur > Toko (WhatsApp number shown again, "Akan disimpan sebagai +62...").

**Task 3 - Which language do buyers read**: In onboarding Q5 it said clearly "Bahasa yang dibaca pembelimu" = Bahasa Indonesia. Later I looked in Atur > Toko, there is a "Bahasa layar" with note "Bahasa menu ini. Teks tokomu tidak berubah." So the buyer language is the store language set in Q5 and the screen language is a separate thing. I also saw a dropdown for a second language ("Tidak ada / English") below. Good enough, but I first tapped "Menu" in the editor and it opened a section editor (Logo dan menu), not a menu of the app. Confusing label for me.

**Task 4 - Change screen language and back**: I went out of the editor with the back arrow, landed on Beranda (dashboard), tapped Atur, it opened Pembayaran first (not Toko), I tapped the Toko chip and found "Bahasa layar". Switched to English: the whole screen changed immediately (Settings, Ordering, Payments, Delivery...). My store name stayed. Switched back to Indonesia, worked. Took me about 4 taps. I didn't find the language in the editor itself; only the page top selector existed in onboarding (select "Bahasa" in the header), which I noticed too.

Overall: faster and friendlier than making a Google Form. Main worries: (1) it assumes same-day single orders, not a weekly PO that closes on Wednesday, (2) the preview content is for another shop (Sekar Studio, hijab), (3) layout cut-offs of input fields behind the footer.

**Screenshots**

![WhatsApp code screen right after entering the demo phone number](img/fajar/setup-1.jpg)
*WhatsApp code screen right after entering the demo phone number*

![Onboarding Q4: WhatsApp number input half-hidden behind the sticky Lanjut bar, card short with empty space below](img/fajar/setup-2.jpg)
*Onboarding Q4: WhatsApp number input half-hidden behind the sticky Lanjut bar, card short with empty space below*

![Editor on phone at the end of setup: hero says same-day cook and ship, sambal jar image tagged with my dimsum](img/fajar/setup-3.jpg)
*Editor on phone at the end of setup: hero says same-day cook and ship, sambal jar image tagged with my dimsum*

**Interview**

**Q:** Think back to the last time you set up a new tool or shop page for your business (for example a Google Form for pre-orders). How did it go, and what made you keep going or stop?

**Fajar:** Maybe, if it's quick. My Google Form for PO took about an hour. I kept going because it's free and ibu-ibu already know how to fill it. I'd stop when it gets ribet or asks for too much upfront. This setup took me maybe 3 minutes, so lumayan, but my Form already closes on Wednesday and adds up the orders.

**Q:** Which of the questions in the setup made you hesitate, and what were you thinking at that moment?

**Fajar:** Two. Q2 shop type: no frozen option, I thought 'which one is closest, makanan?'. Q4 WhatsApp number: I wondered 'my buyers are in groups, does this work for groups?'. The input also sat half behind the bottom bar on Q1 and Q4, so I stopped for a second to check my typing was going in.

**Q:** When you picked your shop type, you said there was no 'frozen' option and the picture was a sambal jar. What were you expecting to see there, and what did you do about it?

**Fajar:** I expected something like 'Frozen food' or 'Makanan beku', or at least a picture of dimsum or a pack in a freezer. I picked 'Makanan & camilan' because it was the nearest. It's OK, but my shop's picture is a sambal jar, so it feels like it's not for me. Lumayan, I just moved on.

**Q:** After you tapped 'Buat tokoku', what did you expect to see? How close was the store you got to that?

**Fajar:** I expected a store with my name and my dimsum, with a Pesan or PO button. I got my name at the top, but the hero said 'Buatan rumah, selalu segar' with a sambal jar, and the samples had Thai tea powder. So about half. Yes, it's a store, but it's not clearly mine, and I thought 'is that my store?'.

**Q:** You said the store text talks about cooking and shipping the same day. What would you expect it to say for your shop, and what would you change first?

**Fajar:** Something like 'PO dibuka sampai Rabu, kirim Sabtu'. My hero says 'pesan sebelum jam 12, kami masak dan kirim hari itu juga', which is wrong because we do weekly PO. First thing I'd change is that hero text, then replace the sample products with my dimsum, risoles and nugget.

**Q:** You were asked for your phone number and a code sent by WhatsApp. How do you usually sign in to the seller tools you use today, and how did this feel next to that?

**Fajar:** Yes, I liked it. Today I use my Google account for Forms and a phone number with OTP for WhatsApp Business and Shopee. Mantap, WhatsApp code is easier for me than email and password. I only wondered if it's safe when I lose my phone, but no password to forget is a plus.

**Q:** You mentioned your buyers are in WhatsApp groups. How do you take orders from them today, and what did you expect the WhatsApp number question to do for that?

**Fajar:** Every week I post the PO in the housing-complex groups. Buyers reply 'kak, PO dimsum 2 pack ya', and I add it up by hand in Excel on my phone, around 250 orders a month. I expected the WhatsApp number to let them order through a link and give me a total, but it seemed to be only one-to-one chat. Maybe, if I can paste the store link into the groups, that works.

**Q:** In what language do you write your product posts and talk with buyers today? Does it mix languages, and do any buyers need another one?

**Fajar:** Bahasa Indonesia, casual: 'kak', 'ya', 'mantap'. A bit of English product words like 'frozen' sometimes. Nobody needs another language, my buyers are neighbours in Bekasi. So I'd skip the English version.

**Q:** Did any word or button in the screens read oddly to you, like a machine translation, or not the word you would use? For example, what did you expect 'Menu' in the editor to open? What word would you use instead?

**Fajar:** Yes, 'Menu' was the odd one. I expected the app menu, like settings and orders, and it opened the section editor 'Logo dan menu', which is the website navigation. I'd call that 'Navigasi toko' or 'Header'. Also 'Atur' opening on Pembayaran instead of Toko was a bit odd. The rest was friendly with 'kamu', so I'm OK with it.

**Q (follow-up):** You said your buyers reply in the WhatsApp groups and you add the orders up by hand. If the store could not take orders from a link pasted in a group, what would you do with it instead, and would you still use it?

**Fajar:** Maybe, if it still shows my menu nicely. If a link in the group can't take orders and add up totals, I'd just keep using my Google Form and Excel for the weekly PO. I might use the store as a catalogue to paste in Instagram, but it wouldn't replace the Form. Honestly, without the order link it's not worth the ribet for me.

**Q (follow-up):** You said the hero text 'pesan sebelum jam 12, kami masak dan kirim hari itu juga' was wrong for you. Where in the editor did you look to change it, and what did you expect to find there?

**Fajar:** I tapped the hero at the top of the preview, because on a phone that's the natural thing, like editing a WhatsApp Business profile. I expected to type straight into the headline and the small text under it. I also first tapped 'Menu' by mistake, and it opened the logo and navigation editor, which wasn't it. I'd want the hero text to be the first thing I can change, plus a way to swap the sample products for my dimsum.

**Q (follow-up):** You said the setup took about 3 minutes and was lumayan, but your Google Form already closes on Wednesday and adds up the orders. What would this store have to do for you to stop using the Form?

**Fajar:** Yes, if it does four things. One: a PO that closes automatically on Wednesday and shows 'PO ditutup' after. Two: a stock limit per product so it stops selling when the batch is sold out, like 100 packs of dimsum. Three: delivery fee by area, so I stop checking GoSend for every buyer. Four: QRIS where I can see which payment belongs to which order. If all that works and ibu-ibu can order in two taps from the group link, I'd drop the Form, as long as the monthly fee stays small for my 250 orders.

**Q (follow-up):** Fajar, you said QRIS where you can see which payment belongs to which order is one of four must-haves. How do you match payments to orders today, and how many do you get wrong in a month?

**Fajar:** Today buyers pay to my static QRIS sticker or bank transfer, then send a screenshot in WhatsApp. I check my bank app and tick it off in Excel on my phone, order by order. Out of about 250 orders a month, maybe 5 to 8 get mixed up, usually when two neighbours pay the same amount, like Rp90,000. Lumayan annoying on Friday night.

**Q (follow-up):** You said you tapped the hero first and expected to type straight into the headline. When you tapped it, what actually happened, and what did you try next?

**Fajar:** I tapped the hero and it selected the block, but I did not see the text field to type in right away. I could not tell if I was supposed to type on the preview or open something. So I tapped again, then tried the 'Menu' button by mistake, which opened Logo dan menu. In the end I looked for a pencil or edit option on the hero, because I expected to just type the headline like in WhatsApp Business profile.

**Q (follow-up):** You said ibu-ibu order in two taps from a group link. Walk me through how a buyer in your group would go from the link to a finished order today, and where they usually get stuck.

**Fajar:** Today I post the Google Form link in the complex group every Sunday. Ibu-ibu open it, pick the pack quantity, type their name, address and block number, then choose cash or transfer and submit. Where they get stuck: some can't scroll the long form, some forget to send the transfer screenshot, and some just reply 'kak, PO dimsum 2 pack ya' in the group anyway. So for the store link, it has to be really short, mantap, no sign-up and no password, or they will go back to chatting me.

**Q (follow-up):** You said a link in the group has to be very short with no sign-up. Show me what a buyer sees right after tapping the store link, and what would make them give up and just reply in the group?

**Fajar:** Maybe, if... honestly I haven't seen the buyer side yet, I only did the seller setup. I expect ibu-ibu to land on my store with the dimsum, tap a pack count, and order. They'd give up if it asks them to make an account, or if the first screen shows a sambal jar or Thai tea instead of my dimsum. Also if the page is slow or they must scroll a lot. Then they just reply 'kak, PO dimsum 2 pack ya' in the group, like they do now.

**Q (follow-up):** You said hero text should be the first thing you can change. Where would you expect to tap or look to edit the headline, and what did you see instead on the screen?

**Fajar:** I tapped the hero on the preview, because on my Samsung phone that's the natural thing, like editing my WhatsApp Business profile. It selected the block but I didn't see a text field to type in, so I wasn't sure if I should type on the preview or open something. I looked for a pencil or Edit button. Then I tapped 'Menu' by mistake and got Logo dan menu, which isn't the headline.

**Q (follow-up):** You said weekly PO with a Wednesday close and a stock limit per batch. Where in the setup or editor did you look for those, and what did you expect to find?

**Fajar:** I looked in the setup questions and then in the product I added, but I saw only name and price. I did not find any close date or stock number. I expected a 'PO tutup hari Rabu' setting and a 'stok 100 pack' field on each product, so it shows 'PO ditutup' or sold out by itself. Today my Google Form closes on Wednesday and I count packs by hand in Excel, so if it's not here, I keep the Form.

**Prototype bugs seen**
- Onboarding Q1 (store name) and Q4 (WhatsApp number): the input field is partly covered by the sticky footer (Lanjut bar); the card is short and the rest of the phone screen is empty.
- Template picker previews show a different shop name (Sekar Studio) and hijab/jar products instead of the owner's store name and category.
- Editor hero copy for the food template says 'Pesan sebelum jam 12, kami masak dan kirim hari itu juga' (same-day), which does not fit a weekly pre-order shop; hero image is a sambal jar tagged with the dimsum name.
- Sample products on the Indonesia food store include 'Bubuk teh Thailand 500 g' (Thai product on an Indonesian store).
- Editor header button labelled 'Menu' opens the Logo dan menu section inspector, not an app menu, so it misleads when looking for settings/language.
- Dashboard Atur opens on the Pembayaran tab instead of Toko; the checklist shows payment and delivery steps already ticked (3/7) right after setup although the owner did nothing.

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
| [Editor] Change the text on the big button at the top | done | Tapped the button, a sheet opened, had to scroll to the Tombol field. Typing appended to the old text on first try (garbled), second try replaced it. 2 tries. Preview hidden behind the sheet. |
| [Editor] Make the top part a different colour | done | Warna swatches in the same sheet; tapped the dark one and it applied instantly. Swatch names are English (Base, Soft tint, Brand, Dark) on an Indonesian screen. |
| [Editor] Add a questions section with one question buyers often ask | done-with-hint | No way to add a section on the phone; found that Tanya jawab already exists, then used Tambah pertanyaan (below the fold in the sheet). Added a PO-Saturday question. Accidentally moved a section with the X-button miss, fixed with undo. |
| [Editor] Put two buttons side by side at the top | done | The hero already shows two buttons side by side (main and Chat kami); text of both editable. No add-button option seen, not needed. |
| [Templates/themes] Try a different look for the whole store, then go back | done | Gaya tab, Coba on Clean Minimal, yellow banner says nothing is saved, Berhenti mencoba restores. Preview hidden by the sheet, so the change was hard to judge. |
| [Templates/themes] Pick the look you would keep | done | Kept the current look. None of the 3 templates is for food; Calm Home would be the closest. Asked for a food template with a dimsum photo. |

**Think-aloud**

**Setup.** Editor opens in Indonesian on the phone editor. The first thing I see is my own store, "Dapur Fajar Frozen", already filled in. A hero shows "Buatan rumah, selalu segar", Rp45.000, and two buttons. That is nice, I feel it is mine. Odd things: the hero picture is a jar of sambal, not dimsum, and the little tag says "Dimsum ayam isi 10". There is no "edit mode" hint. I only see a bottom bar (Halaman, Bagian, Gaya, Pratinjau) and a blue "Terbitkan" button.

**Task 1, change the big button text.** I tap "Belanja sekarang". A sheet slides up with a floating "Ubah teks" bubble, and the sheet title is "Banner utama". I expected to type right on the button. I see Tata letak and Warna first, no button field, and I think "mana tombolnya?". I scroll the sheet and find Judul, Teks and Tombol. I tap Tombol and type "Pesan PO sekarang" with the keyboard. The letters get garbled ("Pesan PO sekarBelanja sekarang") because the old text isn't selected, and I can't easily select it (the typing method I used doesn't select all). I retry by replacing the whole field and it works, so the button now says "Pesan PO sekarang". Two tries, about 3 minutes. The sheet covers most of the preview, so I can't see the button change while typing. I only see it after closing the sheet. Compared with Google Forms: fine, but I had to hunt for the field.

**Task 2, top part a different colour.** In the same sheet, Warna shows 4 little swatches. The names are in English ("Base", "Soft tint", "Brand", "Dark"), though my screen is Indonesian. I tap the dark one and the whole top turns dark brown. Instant. Easy. Dark brown is not very "frozen food friendly", but it works. A "?" next to Warna is there, but I don't read help text.

**Task 3, add a questions section.** I look for "Tambah bagian", a plus button, and there is none. I open Bagian and find the list, and "Tanya jawab" is already there, so I don't need to add a section. I expand it and see my three sample questions, greyed out, with only up/down arrows. I tap one and nothing obvious happens. Then I see that tapping a question on the page opens its editor. I tapped "Tambah pertanyaan" in the Tanya jawab sheet (hidden below the fold), then wrote the question "Bisa pesan PO untuk hari Sabtu?" and the answer "Bisa, PO tutup Rabu malam, kami antar Sabtu." That is exactly the PO info my buyers ask. Done.

**Mishap.** I closed the sheet with the X, but the sheet list had changed, and I accidentally hit a "move up" arrow. Banner utama and Pesan lewat chat swapped. I noticed the counter "Terbitkan (3)" going up, and used the undo arrow at the top, so it was restored. Not scary because of undo. The counter "Terbitkan (5)" counts every little change, which is confusing. I don't know what "(5)" means.

**Task 4, two buttons side by side at the top.** The hero already has two buttons side by side: "Pesan PO sekarang" and "Chat kami". So I would say it is already done. I looked for a way to add a third or change the second one, and I can edit its text in the same sheet (Tombol field), so that is enough. I didn't find a "add button" option, but I don't need it.

**Task 5, a different look.** Gaya tab shows 3 templates: Soft Glow, Clean Minimal, Calm Home. None is for food, so I think "ini buat kosmetik dan rumah, mana yang makanan?". I tap "Coba" on Clean Minimal. A yellow banner says "Kamu sedang mencoba 'Clean Minimal'. Belum ada yang disimpan." Good, I feel safe. But the sheet still covers the preview and when I close it, it returns to the earlier question sheet. It's confusing, and the look change was hard to see. Then I tap "Berhenti mencoba" and I'm back to the old look. That part is clear and I like it.

**Task 6, the look I'd keep.** I'd keep my current warm orange/cream look, with no template, because none says food. If forced I'd choose Calm Home (warm, natural) over Soft Glow (pink). I would want a template with a dimsum/food photo.

**Overall.** Is it easier than Google Forms? The editing is OK, but I'd want to see my store while I edit, and I want PO features (close date, stock). None of those were in this part.

**Screenshots**

![First impression of the phone editor: store already filled in, hero with two buttons, bottom bar Halaman/Bagian/Gaya/Pratinjau](img/fajar/editor-1.jpg)
*First impression of the phone editor: store already filled in, hero with two buttons, bottom bar Halaman/Bagian/Gaya/Pratinjau*

![Adding a new FAQ question (PO Saturday) in the Tanya jawab sheet; sheet covers most of the preview](img/fajar/editor-2.jpg)
*Adding a new FAQ question (PO Saturday) in the Tanya jawab sheet; sheet covers most of the preview*

![Gaya tab: three templates (Soft Glow, Clean Minimal, Calm Home), Clean Minimal being tried, with Berhenti mencoba button](img/fajar/editor-3.jpg)
*Gaya tab: three templates (Soft Glow, Clean Minimal, Calm Home), Clean Minimal being tried, with Berhenti mencoba button*

**Interview**

**Q:** [Editor] When you changed the button text, did you expect to type right on the button? What did you do when a sheet opened instead?

**Fajar:** Yes, I expected to type right on the button, like editing text in a Google Form. When the sheet opened I thought "mana tombolnya?" because I saw Tata letak and Warna first. I scrolled until I found the Tombol field and typed there.

**Q:** [Editor] You said you could not see the button change while typing. What did you do to check it?

**Fajar:** I closed the sheet with the X to look at the button, then opened it again if it was wrong. That took me two tries, a bit ribet. I would like to see the preview above the sheet while I type, like the preview in Google Forms.

**Q:** [Editor] What do you think the number in 'Terbitkan (5)' means? What would you expect it to show?

**Fajar:** Maybe, if I guess: the number of things I changed, but I'm not sure. It went up when I moved the section by accident, so it counts every tiny change. I would expect something clearer, like "5 perubahan belum diterbitkan", or just no number.

**Q:** [Editor] Right after the section order changed by accident, how did you know something had moved? What did you do next?

**Fajar:** I saw the counter go up to (3) and the sections were in a different order: Banner utama and Pesan lewat chat had swapped. I used the undo arrow at the top and it went back. Not scary because of undo, but I only noticed because I was watching the counter.

**Q:** [Editor] If you changed something now, would your buyers see it yet? How can you tell?

**Fajar:** No, I think not yet, because I haven't pressed Terbitkan. The counter on that button tells me something is waiting, but nothing says it outright. The yellow banner in the template try-out said "Belum ada yang disimpan", and I would like the same kind of clear sentence for normal edits.

**Q:** [Editor] You looked for an add-section button and did not find one. What did you expect to find, and what do you do today when you want a new block on a page or post?

**Fajar:** I expected a plus button or "Tambah bagian" in the Bagian list, like a plus in Canva. Today I just add a new question in Google Forms, or a new product in the WhatsApp Business catalog, one tap and done. Here I found Tanya jawab was already there, but I did not know I could not add other sections.

**Q:** [Templates/themes] You saw Base, Soft tint, Brand and Dark on the swatches. What do you think these options mean, and what would you call them?

**Fajar:** I guessed they are colours: Base the plain background, Soft tint a light version, Brand my main colour, Dark the dark one. They are English words on an Indonesian screen, so ibu-ibu would not get it. I would just show the colours with Indonesian names like Terang, Lembut, Utama, Gelap, or only the colour dots.

**Q:** [Templates/themes] You tried Clean Minimal and then closed the sheet. What did you expect to see, and what happened to the preview?

**Fajar:** I expected the whole shop to change right away so I could judge it. The banner said I was trying it, which felt safe, but when I closed the sheet it went back to the earlier question sheet, and the change was hard to see. I had to look carefully to see if anything was different.

**Q:** [Templates/themes] You said none of the looks suit food. How did you pick the look of your shop on marketplaces or social media in the past, and what is missing here for what you sell?

**Fajar:** On WhatsApp Business and Instagram I just use my own photos of dimsum and risoles, warm colours, nothing designed. Here Soft Glow is pink for cosmetics and Clean Minimal is cold, so none says makanan. I need a food template with a dimsum or frozen-pack photo, and the sample hero picture should not be a sambal jar.

**Q (follow-up):** You said you only noticed the swapped sections because you were watching the counter. If you had not been watching it, how do you think you would have found out, and what would you want the app to do in that moment?

**Fajar:** Honestly, probably not until I pressed Terbitkan and checked the store, or a buyer told me the page looks odd. I would want a small message right when it happens, like "Bagian dipindah. Batalkan?" with an undo button, the same way WhatsApp says "pesan dihapus" with a quick undo. And the arrows should not sit so close to the X button.

**Q (follow-up):** You did not find a way to add other sections. If you could add anything to your page, what would you add first, and why? What do you do today to show PO close dates or stock to your buyers?

**Fajar:** First a PO section: a close date (Rabu malam), a countdown, and "sisa 20 pack" per product, because that is what ibu-ibu ask me every week. Today I write it in the WhatsApp group every Monday, "PO dibuka sampai Rabu jam 8 malam", and in the Google Form description. When a batch is sold out I manually edit the form and post "habis kak" in the group, which is ribet and I sometimes forget.

**Q (follow-up):** You tried Clean Minimal but found the change hard to see. What did you do next to judge it, and what would you need to see to decide a look is right for your frozen food shop?

**Fajar:** I closed the sheet and looked again, then tapped Berhenti mencoba, so I never really judged it. To decide I need to see my own dimsum photos and my real product names in the new look, full screen, like a preview of the real shop on my phone. If the colours are warm and the packs look appetising, mantap; if it looks like cosmetics or a cold office, no.

**Q (follow-up):** You said you only wanted to see your own dimsum photos full screen. If you could preview the whole shop on your phone in the new look before deciding, what would you check first and how long would you spend on it?

**Fajar:** First I check the hero and the product photos: do my dimsum and risoles look appetising, are the prices readable, and is the 'Pesan PO' button easy to see. Then I scroll down to the delivery and Tanya jawab parts. I would spend maybe 2-3 minutes on my phone, same as when I check my WhatsApp Business catalog before sharing it in the group.

**Q (follow-up):** You said you never read the help text next to Warna. When you get stuck in an app like this, what do you do first: tap around, search, ask someone, or give up? Tell me about the last time that happened.

**Fajar:** I tap around first, maybe 3 tries. If that fails I ask my wife or search YouTube, 'cara bikin Google Form PO'. Last time was when I wanted the Google Form to close automatically on Wednesday night. I tapped every setting, then watched a short video, and found an add-on. I never read the help text, I just want to see it work.

**Q (follow-up):** You said Terbitkan (5) confused you. Tell me about the last time you published something (a post, a form, a catalog update). How did you know it was live, and what would make you sure here?

**Fajar:** Last Monday I sent the Google Form link to the housing complex WhatsApp group. I knew it was live because the first ibu-ibu filled it in within 5 minutes and I saw her answer in the sheet. Here I would be sure if after Terbitkan it shows 'Sudah tayang' with a link I can open on my phone and a share-to-WhatsApp button. A number in brackets does not tell me anything.

**Q (follow-up):** You said you would be sure it is live if it shows 'Sudah tayang' with a link and a share button. Right now, after you press Terbitkan, what do you do to check that your buyers can see the change, and how long does that take you?

**Fajar:** Honestly I haven't found where the live link is, so I would open my own store in a new browser tab on my phone and look for the change. If it's wrong I go back to the editor. That takes maybe 2-3 minutes. With Google Forms I just tap the preview eye icon and it's instant.

**Q (follow-up):** You said you would not notice a mistake unless you watched the counter. Tell me about a time in WhatsApp Business or Google Forms when you changed something by accident. What happened and how did you fix it?

**Fajar:** Yes, once. In my WhatsApp Business catalog I deleted the price of the risoles by accident while scrolling, and I only saw it when an ibu in the group asked "kak, harganya berapa?". I typed the price again by hand. In Google Forms I once moved a question by accident, but there is Ctrl+Z, so it was fine.

**Q (follow-up):** You said you decide a look by seeing your own dimsum photos full screen. When you chose the look of your WhatsApp Business catalog or Instagram, who did you ask or what did you compare it with before you shared it?

**Fajar:** I asked my wife, she decides if the photo looks enak. Then I compared with other frozen food sellers on Instagram and in WhatsApp status, to see if mine looks as appetising as theirs. I only changed the photo background to a warm colour, it took maybe 10 minutes, then I shared it in the group.

**Prototype bugs seen**
- The Terbitkan counter jumps (2, 3, 4, 5) with each small change, and went up when only opening the Gaya tab or trying a template; its meaning is unclear.
- Closing the Gaya sheet (Tutup) while trying a template re-opened the earlier item sheet (Pertanyaan) instead of showing the preview, so the new look could not be seen.
- Colour swatch labels (Base, Soft tint, Brand, Dark) are English on the Indonesian screen.
- Typing into the Tombol field appended to the existing text instead of replacing it (hard to select all on a phone); garbled the label until the whole field was replaced.
- Bottom sheet covers about 60% of the preview, so edits cannot be seen while typing.
- Hero picture is a sambal jar with a 'Dimsum ayam isi 10' tag, which does not match the product; the sample data is confusing for a frozen food shop.
- Tapping a greyed question under Tanya jawab in the Bagian list does nothing visible (only up/down arrows); the sheet's 'Tambah pertanyaan' button is below the fold.
- Navigating to #/editor?tab=style while already in the editor did not switch tabs (hash change ignored).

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
| [Products] Add one of your own products with its price and sizes (or flavours / colours) | done | Dimsum ayam with flavours Original/Mentai/Keju, Mentai Rp50,000, stock 40/30/30, weight 400 g. Needed about 3 tries: the only shortcut is Ukuran S/M/L, and I had to rename Ukuran to Rasa and delete S/M/L. Stock defaults to 0 once tracking is on. Photos are stock pictures only. |
| [Products] Find where you would add the rest of your products | done | Found fast on the Produk list: 'Tambah produk' and 'Impor dari spreadsheet'. The spreadsheet import is what Fajar wants for 20+ items (not opened). |
| [Products] Hide a product you sold out of | done-with-hint | No hide or sold-out button on the product. Only Hapus. Got there by remembering the stock switch text 'Menampilkan Habis saat 0' and setting all flavours to 0; the preview then shows 'Stok habis' with a greyed-out button. Worked, but by guessing, and manual each week. |
| [Phone editing] Check how your store looks on a phone | done | Phone preview is clear and good-looking. The floating bottom bar covers content and cuts off 'Bagikan pratinjau'. Hero copy is generic (order before 12 noon), not weekly PO. |
| [Phone editing] Change the price text in the first section (phone editor) | gave-up | Tapping Rp45.000 selects the whole banner section. The sheet has title, text, buttons, photo and height but no price field. The price comes from the product, which the screen never says. Tried 3 times, gave up in the editor. |
| [Phone editing] Add a new section from your phone | not-possible | The Bagian tab only lists sections with up/down arrows, drag and hide. No add button and no message saying adding is laptop-only. Looked in Bagian and Halaman, then stopped. |

**Think-aloud**

**Setup (interviewer, quiet).** Opened Tambah produk on the phone-size screen. Header says "Dapur Fajar Frozen", status "Draf".

**Task 1: add a product with price and flavours.**
- First look: a plain form with Nama produk, Harga, Deskripsi (optional), Foto (optional) and a grid of ready-made pictures named beauty-1 to modest-4. I thought "ok, like WhatsApp catalog but simpler". The picture names in English look odd, and I can't upload my own dimsum photo. I'd say that out loud: "mana foto dimsum aslinya?"
- I typed "Dimsum ayam isi 10", price 45000. Under the price it shows "Rp45.000", which I like. It confirms I typed the zeros right.
- Pilihan section: "Misalnya ukuran atau warna". My product has flavours, not sizes. I tapped "Coba: Ukuran S / M / L" because it was the only quick shortcut. It gave me S, M, L with the same price 45000 each. Wrong for me, so I wanted to delete them.
- I mis-tapped by index once and hit a food picture by accident (I scrolled and the layout shifted), so the photo changed. A little annoying.
- The option name "Ukuran" is a text box I can rename. I changed it to "Rasa", removed S and M with the x, and typed Original, Enter, Mentai, Enter, Keju, Enter. That is easy once I found it: "ketik lalu tekan Enter" is a bit hidden. A button "Tambah nilai" would be clearer.
- Below, a table: Varian / Harga per flavour. I set Mentai to 50000. Nice. This beats my Google Form, where I can't do different prices easily.
- I turned on "Lacak stok" (tap the switch itself; tapping the words did nothing). Stok columns appeared with 0 by default. 0 would mean "Habis" for everything, so I typed 40/30/30 (my Saturday batch). Weight 400 g (for ongkir).
- Simpan. Toast "Produk tersimpan". The list shows "Dimsum ayam isi 10, Rp45.000, Stok 100". Good: it adds up 40+30+30.
- BUT the list has TWO "Dimsum ayam isi 10". One is mine with stock 100, the other says "Stok tidak dilacak". I did not make two. It looks like a duplicate, maybe from the setup step earlier. Confusing: which one is real? I would delete the old one, but I'm scared to press Hapus.

**Task 2: where to add the rest of my products.** On the Produk list there are two buttons at the top: "Impor dari spreadsheet" and "Tambah produk". "Impor dari spreadsheet" is exactly what I want, since I have 20+ items in Excel on my phone. I did not open it (not asked), but I'd say "mantap, kalau bisa dari Excel/Google Sheet". Found within seconds. Done.

**Task 3: hide a sold-out product.**
- I opened my dimsum product and scrolled to the bottom. Buttons: Simpan, Batal, Hapus. There is no "Sembunyikan" or "Habis" for a product. I do NOT want Hapus, because I would lose it and re-add it next week.
- Then I remembered the stock switch says "Menampilkan 'Habis' saat 0". I set every flavour stock to 0 and saved. The list now says "Rp45.000 · Habis". On the store preview the card shows a "Stok habis" badge and the button is greyed out. That is actually what I want. So I got there in about 3 tries, by guessing, not because a button told me.
- Missing for my weekly PO: a "close on Wednesday, reopen Friday" setting. Setting stock to 0 by hand every week is ribet.

**Task 4: how the store looks on a phone.** Opened the preview in phone mode. Top bar "Pratinjau - belum tayang", free ongkir bar, hero with a jar picture and the green tag "Dimsum ayam isi 10", big "Rp45.000", buttons "Pesan PO sekarang" and "Chat kami". Below: "Lebih suka pesan lewat chat? Pesan via WhatsApp" (good, my buyers like WA), then the product cards. My sold-out dimsum shows "Stok habis" with a greyed-out button, the other cards show "Tambah ke keranjang" and a little chat icon. Looks nice and clean, like a real shop. Issues: the hero text "Pesan sebelum jam 12, kami masak dan kirim hari itu juga" is not my business (I do weekly PO). The floating bar at the bottom (device switch, Kembali mengubah, Bagikan pratinjau) covers part of the page and the share button is cut off at the edge. The product pictures are jars and cookies, not dimsum.

**Task 5: change the price text in the first section.**
- Opened the editor. A questions (FAQ) sheet was still open from before, so I closed it with the X and scrolled to the top.
- Tapped "Rp45.000" in the big top section. I expected to type on it. Instead the whole section got selected and a sheet came up: Tata letak (Satu produk / Terbagi dua / Foto besar), Warna, a heading text box, a description box, Tombol, Tombol kedua, Foto, Tinggi, then Gandakan / Sembunyikan / Hapus.
- I scrolled the whole sheet. There is no text box for the price. I tried once more by closing the sheet and tapping the price again: the same thing. Then I understood the price is probably copied from the product ("Dimsum ayam isi 10" tag), so the price lives in the product page, not here. But the screen never says that. I'd mark this as: I could not change it here; I had to guess that it is on Produk. In the end I gave up in the editor (I did not go back and edit the price from Produk).

**Task 6: add a new section from the phone.**
- Bottom tabs: Halaman, Bagian, Gaya, Pratinjau. I tapped "Bagian" because it sounds like sections. It shows the list: Bilah pengumuman, Logo dan menu, Banner utama, Pesan lewat chat, Produk, Keunggulan toko, Foto dengan teks, Galeri foto, Ulasan pembeli, Tanya jawab. Each row has up/down arrows, a drag handle and an eye to hide.
- I looked for "+ Tambah bagian" at the top and at the bottom, and scrolled. Not there. Nothing says "add on laptop". I also tried "Halaman": that is about pages, not sections.
- So I cannot add a section on the phone. It is OK for me (I mostly work on the phone but I'd add things rarely), but it should tell me: "Tambah bagian dari laptop". Now it just silently has no button. Task result: not possible on the phone, as expected for this prototype.

**Overall for me (Fajar).** Products screen is better than my Google Form for price per flavour and stock. Missing: PO close day, delivery by area (not seen here), real photos, hide button, add-section hint.

**Screenshots**

![New product form filled in: flavours Original/Mentai/Keju with price per flavour and stock 0 default, before saving](img/fajar/products-phone-1.jpg)
*New product form filled in: flavours Original/Mentai/Keju with price per flavour and stock 0 default, before saving*

![Product list after saving: two 'Dimsum ayam isi 10' rows, mine shows 'Habis' after setting stock to 0 (the only way to hide a sold-out item)](img/fajar/products-phone-2.jpg)
*Product list after saving: two 'Dimsum ayam isi 10' rows, mine shows 'Habis' after setting stock to 0 (the only way to hide a sold-out item)*

![Phone preview of the store: sold-out dimsum card shows 'Stok habis' with a greyed button; floating bottom bar covers the page](img/fajar/products-phone-3.jpg)
*Phone preview of the store: sold-out dimsum card shows 'Stok habis' with a greyed button; floating bottom bar covers the page*

**Interview**

**Q:** Last time you opened a new place to sell, how did you list your products, and how long did it take?

**Fajar:** Maybe 'listing' is a big word, haha. My last new place was the Google Form for PO, and I typed every item by hand, about one hour. I also did the WhatsApp Business catalog, one product at a time from my phone, around 20 items over two evenings. I kept going because it's free and ibu-ibu already know how to fill it.

**Q:** You added the dimsum with flavours. What did you expect to find when you looked for where to put flavours instead of sizes?

**Fajar:** I expected a button like 'Tambah rasa' or 'Tambah pilihan', not only 'Coba: Ukuran S / M / L'. That shortcut was the only hint, so I had to rename Ukuran to Rasa and delete S and M by hand. Then 'ketik lalu tekan Enter' was hidden, a 'Tambah nilai' button would be clearer. Still, price per flavour is nice, my Google Form can't do that easily.

**Q:** After you saved, the list showed two items called 'Dimsum ayam isi 10'. What did you think that was, and what did you do or want to do about it?

**Fajar:** I thought, 'wah, kok dobel?' I did not make two. Maybe it's an old sample from before, but the screen doesn't say. I wanted to delete the one without stock, but I was scared to press Hapus and lose the real one. I'd want a clear label on sample items, or a 'duplicate' tag, so I know which is mine.

**Q:** Where do you keep your product list today, and how many products is that?

**Fajar:** Excel on my phone, about 20 to 25 items, plus the same things in the WhatsApp Business catalog. Each week I copy the ones that are available into the PO form. That's why 'Impor dari spreadsheet' caught my eye straight away, mantap, if it takes Excel or Google Sheet.

**Q:** When you wanted to hide a sold-out product, what did you look for first, and what did you expect to happen? What do you do today instead?

**Fajar:** I looked for a 'Sembunyikan' or 'Habis' switch on the product, and only found Hapus, which I won't touch because I'd re-add it next week. I got there by setting every stock to 0, which worked after about 3 tries by guessing. Today I just close the Google Form on Wednesday and tell the WhatsApp groups 'PO tutup ya kak'. I'd love a 'close on Wednesday, open on Friday' setting.

**Q:** You tapped Rp45.000 in the top section. What did you expect to happen, and where did you think the price could be changed?

**Fajar:** I expected to type right on it, like editing text in a Google Form. Instead the whole section got selected and a sheet came up with no price box. I tried twice, then guessed the price comes from the product on Produk, but the screen never says so. A small line like 'Harga diambil dari produk, ubah di sini' with a link would fix it.

**Q:** On the phone you looked for a way to add a section. What did you expect to see, and how would you want the screen to tell you if it can't be done here?

**Fajar:** I expected a '+ Tambah bagian' button at the top or bottom of the Bagian list. There was nothing, and no message, so I wondered if I was just blind. If it's laptop-only, say it plainly: 'Tambah bagian dari laptop', maybe grey button with that text. For me it's okay, I'd add sections rarely.

**Q:** Of your shop tasks last week, which did you do on your phone and which on a computer, and would you do most store editing on the phone? Why?

**Fajar:** Everything on my phone: replying in WhatsApp, matching QRIS and transfer screenshots, checking GoSend fares, updating the Excel list. My laptop is old and I only used it once, to print labels. So yes, Yes, I'd do most store editing on the phone, because that's where I sit Friday night packing and my buyers also order from their phones.

**Q (follow-up):** You said you could not upload your own dimsum photo. What photos do you use today for your Google Form and WhatsApp catalog, and what would you do if the store only offered the ready-made pictures?

**Fajar:** Today I use real photos I shoot on my Samsung: the dimsum on a plate, plus a picture of the frozen pack with the label. They are in my WhatsApp Business catalog already, and I paste them in the PO chat. If the store only had jars and cookies, I would not use it. Ibu-ibu want to see the real dimsum, "mana fotonya, kak?". I would maybe use it only as an order form and still send photos in WhatsApp.

**Q (follow-up):** You gave up changing the price in the editor. If this were your real store on a Friday night, what would you have done next, and how would you feel about the price on the banner being out of date?

**Fajar:** I would go back to Produk and change the price there, then check the preview again. If it updates by itself, fine, but I'd want a line saying so. If the banner showed an old price, I'd be nervous: a buyer sees Rp45.000, I charge Rp50.000, and then there is an argument in the WhatsApp group. Then I would just message "harga naik ya kak" and feel annoyed. With thin margin, a wrong price is worse than a missing button.

**Q (follow-up):** The top section said you cook and ship the same day if ordered before 12. What did you think when you read that, and what would you want that text to say for your weekly PO?

**Fajar:** I thought "lho, that is not me, haha". We cook for the Saturday batch, so same day would make buyers expect delivery today and message me on Thursday asking where it is. I want it to say something like "PO tutup Rabu jam 20.00, kirim Sabtu" and ideally fill the date automatically. I would also edit it myself fast, but the default text should not promise things I can't do.

**Q (follow-up):** You said a wrong price on the banner is worse than a missing button. Tell me about the last time a buyer saw a price different from what you charged. What happened?

**Fajar:** Last month I raised the risoles price by Rp5,000 because the cheese went up, but the old price was still in my WhatsApp catalog and an old PO post in the group. Two ibu-ibu paid the old price by QRIS and I had to chase them. I ate the difference on those orders, because arguing in the group is worse. Since then I update the catalog first, then post 'harga baru ya kak' in all the groups.

**Q (follow-up):** You said you would use the store only as an order form and still send photos in WhatsApp. What would that change about how you'd use the store day to day, and would you still pay for it?

**Fajar:** Maybe, if it saves me real work. Day to day the store would only be the PO link: I post it in the groups with the photos, buyers fill in the order, and the totals add up by themselves. I would still send the dimsum photos in WhatsApp, so the store is not my shop window. I'd pay only if it also matches each QRIS payment to its order and handles ongkir by area, because that is what takes my Friday night. If it is just a nicer Google Form, no, I'd stay on free.

**Q (follow-up):** You said setting stock to 0 each week is ribet. Walk me through what you do on a Wednesday today when PO closes, step by step, and which part you'd most want the store to do for you.

**Fajar:** Wednesday 8pm I close the Google Form, then post 'PO tutup ya kak' in the three WhatsApp groups. Then I export the responses to Excel on my phone, add up how many packs of each item, and send that to my wife so she knows what to cook. After that I message the people who haven't paid yet. The part I'd want the store to do is closing by itself on Wednesday and showing the total packs per flavour. Then it should reopen on Friday without me touching stock.

**Q (follow-up):** You said 'Impor dari spreadsheet' caught your eye if it takes Excel or Google Sheet. Tell me how your Excel list is laid out today: what are the columns, and how do you write items that have several flavours with different prices?

**Fajar:** Simple, on my phone: Nama, Harga, Stok, Berat. Around 20 to 25 rows, I update it weekly. For flavours I just write separate rows, like 'Dimsum ayam - Original' 45000 and 'Dimsum ayam - Mentai' 50000, no fancy variant columns. So if the import wants one row per product with flavours inside, I'd get confused. Ideally it takes my rows as they are and groups them by the name, and shows a preview before it saves.

**Q (follow-up):** When you tried the flavours and set stock, the stock started at 0 once tracking was on. What did you expect it to start at, and what would you have done if you had not noticed and saved it like that?

**Fajar:** I expected it to be empty or blank so I know I must fill it, or maybe the old number if I had one. Starting at 0 is risky: I only noticed because I wanted to type my Saturday batch. If I had saved it, everything would say 'Habis' and ibu-ibu would see a greyed-out button, then message me 'kak kok habis?' on WhatsApp. I'd probably find it after one or two complaints, lumayan embarrassing. A small warning like 'Stok 0 = Habis, isi dulu' would help.

**Prototype bugs seen**
- Product list shows two products named 'Dimsum ayam isi 10' after one save (one with stock 100, one 'Stok tidak dilacak', separate ids). Possibly a leftover from an earlier step, but could be a double-save or duplicate on first save. Not confirmed.
- Turning on 'Lacak stok' sets every flavour stock to 0 by default, so a new product would show as sold out if the owner forgets to fill stock.
- 'Coba: Ukuran S / M / L' fills all variants with the base price and is the only quick start; no flavour/colour shortcut (e.g. Rasa).
- Product has no hide/unpublish control; only Hapus (destructive) or setting stock to 0 via tracking.
- Tapping the price in the phone editor hero selects the whole section; the sheet has no price field and nothing explains that the price comes from the product.
- Bagian tab on phone has no add-section button and no message that adding is laptop-only.
- Floating preview bar (device switch / Kembali mengubah / Bagikan pratinjau) covers page content and the 'Bagikan pratinjau' button is cut off at the right edge at 390px.
- Photo picker uses English placeholder names (beauty-1 ... modest-4) and has no dimsum or frozen-food picture; tapping a photo by mistake while scrolling silently changes the product picture.
- Tapping the words 'Lacak stok' does not toggle the switch; only the switch itself works (harness clickText on label).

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
| [Publishing] Put the store online. | done | Sheet clear, published in one tap with a success screen and share buttons. Had to scroll the sheet to reach the button; text-based search for 'Terbitkan' is ambiguous. Warning about 3 sample products has no link to fix them. |
| [Publishing] Oops, you published a mistake. Go back to how it was. | gave-up | Looked in Halaman, Gaya, Kembali, dashboard Atur, page dropdown; found no version history or restore. Urungkan (undo) reverts the editor but Terbitkan stays disabled, so the live store keeps the mistake (verified in the shop). |
| [Publishing] Find the link you would share with buyers. | done | Link, Salin, WhatsApp and QR on the publish success sheet; also the 'Tautan tokomu' card on the dashboard with Salin and Bagikan. 'Terbit dalam 9 menit' wording is confusing. |
| [Ordering modes + checkout] Buy this product as if you were your own customer. (Checkout + chat) | done | Cart to checkout to QRIS worked. Form is long (9 fields). Only delivery option was 'Satu pulau 2-3 hari Rp15.000', which does not fit same-day GoSend; summary says 1-2 hari, inconsistent. |
| [Ordering modes + checkout] Now buy it again. (Chat only) | done | Pesan via WhatsApp opens a simulated chat with a pre-filled order message and order link, always quantity 1. Cart icon still shown in the header. Status page says 'Menunggu toko'. |
| [Ordering modes + checkout] Find out whether your order is paid. (as buyer, order status page) | done | After the demo payment the page shows a green 'Sudah dibayar. Toko sudah menerima pesananmu'. Clear. The text 'Tidak perlu bukti transfer' directly hits the persona's screenshot-matching pain. |

**Think-aloud**

**Setup (interviewer, quiet):** opened the editor with the publish sheet already up, Indonesian UI, phone width.

**T1 Publish.** I see a sheet "Siap diterbitkan?" with a small phone preview, "Yang berubah", a yellow box "Masih ada 3 produk contoh di tokomu", and the store address dapur-fajar-frozen.proseller.shop. Clear enough. The yellow warning makes me think "oh, there is still sample stuff, I should delete it", but it has no button to go fix it. I tap Terbitkan at the bottom (had to scroll the sheet; the button is below the preview). First tap by text failed because many things say "Terbitkan"; I used the blue one in the sheet. Result: green check, "Tokomu sudah tayang!", the link, and Salin tautan / WhatsApp / QR / Buka tokoku. Mantap, that was fast, and the WhatsApp share button is what I would use for my housing-complex groups.

**T3 Find the link.** I already saw it on the success sheet. After closing, I went back to the dashboard (Beranda): "Tautan tokomu" card with Salin / Bagikan / Lihat toko. Easy. Small oddity: it says "Terbit dalam 9 menit", which I read as "will be published in 9 minutes", not "published 9 minutes ago". Confusing.

**T2 Go back to how it was.** I first made a "mistake" (moved the top banner down) and published it. Now I look for "go back". I tried: Halaman tab (just pages), Gaya tab (templates), Kembali (goes to dashboard, nothing about versions), dashboard Atur (payment, store, language, delivery, domain, staff), Beranda dropdown (pages). I did not find any "riwayat" or "versi sebelumnya" anywhere. What I did find: Urungkan (undo) in the editor. It brought the banner back in the editor, but the Terbitkan button stayed grey/disabled, so I cannot send the fix live. I opened the real shop afterwards and the banner was still in the wrong place. So undo looks like it fixed it, but the live store is still wrong. That is dangerous: I would think it is fixed. I gave up on finding a restore function after about 6 places.

**T4 Buy (Checkout + chat).** Shop at 390px. At the top is "Lebih suka pesan lewat chat? Pesan via WhatsApp" above the hero, the mistake from before. I scroll to Dimsum ayam isi 10, tap Tambah ke keranjang, toast "Lihat keranjang". Cart: set 2 packs. Cart says "Ongkir dihitung saat checkout", fine. Checkout form: name, phone, email, postcode, province, city, street, patokan, notes. Long, but ibu-ibu in my complex would find 9 fields ribet; I would want it shorter (no email, no postcode). Delivery appeared only after I picked province: "Satu pulau 2-3 hari Rp15.000". My real delivery is GoSend same-day within Bekasi, so this does not fit my business at all. Also the summary says "Dikirim 1-2 hari" while the option says 2-3 hari, inconsistent. QRIS was pre-selected, other options: Virtual account, Transfer bank, COD. Button "Bayar Rp105.000". I pay: order page #1001 "Menunggu pembayaran" with QR, a 15-minute countdown, "Simpan QR", "Bayar dengan aplikasi lain", and "Halaman ini otomatis berubah saat pembayaranmu masuk. Tidak perlu bukti transfer." That sentence is exactly my pain (no more screenshots). The interviewer pressed the demo button to simulate payment.

**T6 Is it paid?** The page changed to "Sudah dibayar. Toko sudah menerima pesananmu", green. Very clear as a buyer. As the seller I would ask where I see it (not part of this task).

**T5 Buy again (Chat only).** Switched to Chat only. Cart icon is still in the header (minor, but there is no cart to use). Every product button now says Pesan via WhatsApp, no quantity choice. Tap it: a WhatsApp simulation opens with "Halo! Aku mau pesan: 1 x Dimsum ayam isi 10, Total Rp45.000, Pesanan #1002" plus an order link. Nice: this keeps the friendly WhatsApp feel. But always 1 pack; my buyers order 2-5 packs, so I would have to fix it by chat. "Lihat pesananku" shows #1002 "Menunggu toko... Toko akan membalas di WhatsApp ... dan mengirim cara bayar". So in chat only, the buyer cannot know if it is paid; it is just waiting. That is okay, but then I still do the money matching by hand, same as today.

Overall: publishing is great, restore is missing, checkout is clear but delivery does not match my same-day model.

**Screenshots**

![Editor right after publishing (the success sheet 'Tokomu sudah tayang' was seen but this saved image was taken after closing it); Terbitkan is greyed out.](img/fajar/publish-checkout-1.jpg)
*Editor right after publishing (the success sheet 'Tokomu sudah tayang' was seen but this saved image was taken after closing it); Terbitkan is greyed out.*

![After publishing a mistake and pressing Urungkan: Urungkan/Ulangi active but Terbitkan disabled; no restore-version entry in the Halaman sheet.](img/fajar/publish-checkout-2.jpg)
*After publishing a mistake and pressing Urungkan: Urungkan/Ulangi active but Terbitkan disabled; no restore-version entry in the Halaman sheet.*

![Buyer order page after the demo payment: 'Sudah dibayar' confirmation with order summary (scrolled down view).](img/fajar/publish-checkout-3.jpg)
*Buyer order page after the demo payment: 'Sudah dibayar' confirmation with order summary (scrolled down view).*

**Interview**

**Q:** Before you pressed Terbitkan, what did you expect would happen, and was anything on that sheet unclear or skipped?

**Fajar:** I expected the store to go live on that address, and that is what happened, so mantap. The sheet was mostly clear, but I had to scroll to find the button under the phone preview. And the yellow box about sample products was a warning with nothing to tap, so I did not know where to go next.

**Q:** The yellow box said there were still 3 sample products. What did you think you should do about it, and what did you expect to find there?

**Fajar:** I thought, 'oh, I must delete these dummy products before buyers see them.' I expected the box to be a link or button that takes me straight to the product list with the sample ones marked. Without it I have to hunt myself, and my buyers might see dimsum that I do not even sell. Ribet.

**Q:** You published a mistake and wanted to go back. Where did you look first, and what did you expect to find there?

**Fajar:** First the Halaman tab, then Gaya, then Kembali, then Atur on the dashboard. I expected something like 'Riwayat' or 'Versi sebelumnya' with dates, like version history in Google Docs. After about 6 places I gave up. If this were Friday night before the PO closes, I would panic.

**Q:** Undo brought the banner back in the editor but Terbitkan stayed grey. What did you think that meant for the live store?

**Fajar:** Honestly, I first thought it meant 'all fixed, nothing more to publish'. Then I opened the real shop and the banner was still wrong. That is the dangerous part: the screen says one thing and the shop says another. It should at least say 'perubahan belum tayang' or let me publish the undo.

**Q:** On the home screen it said 'Terbit dalam 9 menit'. What did you take that to mean?

**Fajar:** I read it as 'will go live in 9 minutes', like it is still waiting. It probably means published 9 minutes ago. In Indonesian that should be 'Terbit 9 menit lalu'. Small thing, but when you are nervous about your store being live it makes you worry.

**Q:** Walk me through how your last buyer ordered your frozen food outside a marketplace. How did that compare to the checkout you just used?

**Fajar:** The buyer wrote in the WhatsApp group, 'kak, PO dimsum 2 pack ya', or filled my Google Form. Then I add it up by hand, send the total plus ongkir, and she transfers or pays with my QRIS sticker and sends a screenshot. The new checkout is cleaner and the automatic 'sudah dibayar' is great, but the 9-field form is longer than my Google Form, and ibu-ibu will complain. It is lumayan if I can cut email and postcode.

**Q:** At checkout the only delivery option was 'Satu pulau 2-3 hari Rp15.000'. What did you expect to see there, and what do you do today instead?

**Fajar:** I expected same-day by area: Bekasi, East Jakarta, or pickup for neighbours free. Today I open GoSend or Grab, check the fare, and paste it in chat for every buyer, which is exactly what I want to stop. Two to three days is no good for frozen dimsum, and the summary said 1-2 hari, which made it more confusing. Without area-based rates and a pickup option this does not fit my business.

**Q:** Of Checkout + chat and Chat only, which would your buyers use and which would you switch on? Why?

**Fajar:** Maybe, if the delivery is fixed: I would switch on Checkout + chat, because automatic payment matching is my biggest pain. Chat only keeps the friendly WhatsApp feel, but it always orders 1 pack and I still match payments by hand, same as today. Some ibu-ibu would still prefer WhatsApp, so having both is good.

**Q:** In Chat only, what happens next from your side as the seller after the buyer sends the order message?

**Fajar:** I get the WhatsApp message with the order number, then I fix the quantity if it is wrong, add ongkir, send the payment QRIS, and wait for the screenshot. So I still do all the money checking myself. It is not worse than today, but it is not better either, apart from the neat order summary. I would not know in the system that it is paid unless I mark it myself.

**Q (follow-up):** You said you would switch on Checkout + chat 'maybe, if the delivery is fixed'. What exactly would have to be true before you turn it on for real buyers, and what would make you keep using your WhatsApp group and Google Form instead?

**Fajar:** I need delivery by area: Bekasi same-day with a fixed rate, East Jakarta another rate, and free pickup for neighbours, plus a cut-off like 'PO closes Wednesday'. Then I would turn it on for one PO week and see if ibu-ibu manage. If the form stays long or only offers 2-3 hari shipping, I stay with my WhatsApp group and Google Form, because ibu-ibu already know them and they are free.

**Q (follow-up):** You said the 9-field form is longer than your Google Form and 'lumayan' if email and postcode go. Which fields would you keep as must-have for your buyers, and what do your ibu-ibu do today when a form feels too long?

**Fajar:** Must-have: name, WhatsApp number, address with patokan (landmark), and notes. Everything else can go, especially email and postcode, because it's all inside Bekasi. When a form feels too long, ibu-ibu just skip it and message me in the group, 'kak, PO dimsum 2 pack ya', and I type it into Excel myself, so about a third of orders come that way even with my Google Form.

**Q (follow-up):** When you gave up looking for a way back after publishing a mistake, what would you do next in real life? And what do you do today when you post something wrong in your WhatsApp group or Google Form?

**Fajar:** In real life I would fix it by hand: move the banner back, publish again, and hope it matches. If I could not, I would message the support chat, or ask my cousin who knows websites. Today it is easy: in WhatsApp I delete the message or edit the Google Form and it is fixed in a minute, so a missing 'go back' feels much scarier here.

**Q (follow-up):** You said you'd fix a published mistake by hand and hope it matches, or ask your cousin. Tell me about the last time you had to fix something like that and how long it took.

**Fajar:** Last month I put the wrong price on the Google Form for the PO (Rp45.000 instead of Rp54.000 for the risoles). Buyers had already filled it in, so I edited the form, then posted a correction in the WhatsApp group and manually checked about 10 answers in the sheet. It took around 30 minutes, mostly because of the messages to buyers. Fixing the form itself was one minute, which is why a missing 'go back' on a store feels so scary.

**Q (follow-up):** When you saw the grey Terbitkan button after Urungkan, what exactly did you think the grey meant, and what would you have wanted the screen to say?

**Fajar:** I thought grey meant 'nothing to publish, everything is the same as live'. Same as a greyed-out Save button in Excel on my phone, which means it is already saved. I would want a line like 'Perubahan belum tayang' with the button still active, or 'Tokomu masih versi lama, terbitkan lagi'. Then I would not have to open the real shop to check.

**Q (follow-up):** You said Chat only is no better than today apart from the order summary. What would the chat order message need to include for you to actually prefer it over your Google Form?

**Fajar:** Quantity that the buyer can choose, like 2 pack or 5 pack, and the total already added up, so I do not type it in Excel. It also needs the buyer's area or address and the ongkir by area, and ideally the PO week, like 'PO Sabtu 28 Des'. If the message also had a link where the status turns to 'sudah dibayar' once QRIS comes in, then yes, I would prefer it over Google Form, because ibu-ibu already chat in WhatsApp anyway.

**Q (follow-up):** You still tapped Terbitkan even though the yellow box said 3 sample products were left. What made you go ahead, and what would you have wanted the sheet to do instead?

**Fajar:** Because the box had nothing to tap, so I thought, 'okay, I will fix it after, the shop must go live first.' I did not want to leave the sheet and hunt for the sample dimsum while my PO link was waiting. I would want a button 'Lihat produk contoh' in the yellow box that jumps to those 3 products, or a 'Hapus semua contoh' right there, and maybe Terbitkan asks 'yakin?' if samples are still in. Otherwise my buyers in the complex may see dimsum I do not sell.

**Q (follow-up):** You said about a third of your orders still come by chat message even with your Google Form. If the new store had Checkout + chat switched on, what would you want to happen when a buyer messages you 'kak, PO dimsum 2 pack ya' instead of using the checkout?

**Fajar:** Maybe, if it is easy: I would want to send back one link, with her 2 pack already filled in and the total added up, so she only enters her address and pays by QRIS. Then it counts as a normal order and turns 'sudah dibayar' by itself, no screenshot and no Excel for me. Even better if I could paste her message into the store and it makes the order, because ibu-ibu will keep chatting in the group. I must not have to retype it, that is the same work I do today about 80 times a week.

**Prototype bugs seen**
- After publish, Urungkan (undo) changes the editor draft but 'Terbitkan' stays disabled, so the undone state cannot be published; the live shop keeps the published mistake (banner moved below chat section) with no warning.
- No visible way to restore an earlier published version in the editor or dashboard (Decisions log says restore any version and publish again).
- Checkout shows two different delivery times: option 'Satu pulau 2-3 hari' vs footer 'Dikirim 1-2 hari'.
- Dashboard text 'Terbit dalam 9 menit' reads like a future time; likely means 'published 9 minutes ago'.
- In Chat only mode the cart icon remains in the shop header.
- Publish sheet warning 'Masih ada 3 produk contoh' has no action to fix it; sample duplicate 'Dimsum ayam isi 10' (one sold out) still in the shop.
- Preview showed 'Pratinjau - belum tayang' (not live yet) right after publishing.
- In Chat only mode the pre-filled WhatsApp message always has quantity 1 with no way to choose quantity.
- My screenshot publish-checkout-1.jpg was captured after closing the success sheet, so it does not show the success screen itself.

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
| [Payments] Find the order you just placed. Is it paid? What do you do next? | done | Found #1002 via the list, saw payment 'Belum dipilih' and the three next-step choices. Understood it is not paid. 'Belum dihitung' vs 'Terhitung' wording unclear until reading the footer. |
| [Payments] Place an order paying by bank transfer, then confirm it as the seller. | done-with-hint | Store was still Chat only, so no checkout button; had to go to Atur > Cara pesan and switch to Checkout + chat. Then order #1003 by transfer, viewed the proof, marked paid. Bank account name shown was 'Sekar Studio' (demo data). Bekasi got the 'Jakarta Timur' Rp22.000 rate. |
| [Payments] Place a cash-on-delivery order, then confirm it with the buyer. | done | #1004 COD; the ready WhatsApp message and 'Pembeli konfirmasi' button were clear. |
| [Payments] Find out how buyers' QR payments would reach your own account. | done | Found 'Pembeli membayar langsung ke akunmu sendiri' and the Midtrans/DOKU cards and the 'Aku belum punya akun' steps. Unclear which bank account receives the money, and 'paste your trial key' is scary. No way to keep a static QRIS. |
| [Delivery rates] Set the delivery prices you charge today. | done-with-hint | Zones are national and priced per kg. Worked around by renaming zones to Bekasi / Jakarta Timur, a flat price, and per-kg 0. Took about 3 tries because of a jumping screen and a reset prompt. |
| [Delivery rates] Add free delivery above an amount, if you offer that. | done | Toggle plus threshold (set Rp150.000), saved. Also switched on pickup. |

**Think-aloud**

**Setup (interviewer):** opened Orders, Payments settings, Delivery settings at 390px, Indonesian UI.

**Task 1: find the order I just placed, is it paid?**
- Orders list: two rows. #1002 "Pesanan chat baru" Rp45.000, tag "Belum dihitung". #1001 "Budi Contoh" is already "Dibayar". I figure #1002 is mine (the dimsum chat order). Quick, I like the filter chips (Perlu tindakan 1).
- Tapped #1002. Payment line says "Belum dipilih" (not chosen). The "Langkah berikutnya" box says confirm the order and choose how to pay: QRIS link, Transfer bank, COD. So no, not paid. Honestly this is like my WhatsApp flow, but it adds the three choices. I like that "COD: langsung dihitung terkonfirmasi" is spelled out.
- Confusing bit: "Belum dihitung" on the list and "Hitungan checkout" at the bottom. "Dihitung" what? I guessed it means counted toward the plan, but I only worked that out from the sentence at the bottom. Mixed with "Terhitung / Dibayar" it is two words for similar things.
- Screenshot pay-deliver-1.

**Task 4: how buyers' QR payments reach my account (did before the orders)**
- Atur > Pembayaran. Top says "Pembeli membayar langsung ke akunmu sendiri. Kami tidak pernah memegang uangmu." Mantap, that is the reassurance I want.
- Midtrans card is "Aktif" (demo), DOKU "Belum diatur". Below, QRIS "Otomatis: kami konfirmasi pembayaran untukmu". That is exactly my pain: which QRIS payment belongs to which order.
- Opened "Aku belum punya akun": steps say register at the provider, prepare KTP and bank account, wait a few days, paste test key. Honest and clear, but "tempel kunci ujicobamu" (paste your trial key) is scary for me, I have never seen an API key. Also it says transfer and COD work from day one, which is good. I would keep my static QRIS sticker meanwhile and I don't see that option, only the provider route. Screenshot pay-deliver-2.
- Where does the money land? It says my own account, but I did not see which bank account Midtrans pays out to. I would ask that.

**Task 5: delivery prices**
- Atur > Pengiriman. Zones: Dalam kota, Satu pulau, Pulau lain, Terpencil (Papua, Maluku, NTT). Built for national shipping, not for me. Defaults looked like "Rp10.000 first kg + Rp5.000 per extra kg", per-kg pricing. My frozen packs are priced per trip by GoSend or Grab, by area, not by kilo. I just set "per kg tambahan" to 0.
- Renamed zone 1 to "Bekasi", Rp15.000, same day. Zone 2 "Jakarta Timur" Rp22.000, per kg 0, same day. Turned off Pulau lain (I can't ship frozen there). Terpencil was already off. Several fields have no "Rp" and look like raw numbers (15000).
- The fill took me 3 tries because the screen jumped after scrolling and a "Pakai zona bawaan lagi" confirm popped up when I pressed near it (I cancelled; reads like "use the default again", a bit scary).
- Where do I set by area like "RT sekian"? There is no neighbourhood-level pricing, only zone names. Fine for two areas.
- Saved, toast "Pengiriman tersimpan".

**Task 6: free delivery above an amount**
- "Gratis ongkir di atas jumlah tertentu" toggle, it suggested Rp200.000, I set 150000. It is easy. The subtitle still says "Nonaktif secara default" even when it is on, a bit odd. Also turned on "Ambil di toko" since neighbours pick up.
- Saved.

**Task 2: bank transfer order**
- My store was still on "Chat only" from block 4, so shop only had "Pesan via WhatsApp". I went to Atur > Cara pesan and picked "Checkout + chat". It saved right away, no Simpan. OK.
- As buyer: added dimsum, cart says "Tambah Rp105.000 lagi untuk gratis ongkir", so my 150k threshold works. Checkout form is long for ibu-ibu: name, phone, email, postal code, province dropdown, city, street, landmark, note. Province dropdown is all Indonesia but I only need Bekasi/Jakarta. That is "ribet" for my buyers who now just type "PO 2 pack ya".
- I chose Jawa Barat / Bekasi (my first zone), but the shipping box showed "Jakarta Timur Rp22.000". Wrong, Bekasi should be Rp15.000. Seems zones don't match by city, only a guess by province. Real problem for me: I'd be overcharging or hand-fixing it.
- Summary says "Dikirim 1–2 hari" while the zone said "Hari yang sama". Mismatch.
- Chose Transfer bank, tapped Buat pesanan. Order page: account name "Sekar Studio" BCA 1234567890. That is not my name or my wife's; it is probably demo data, but it looks like a wrong account.
- Pressed "Pakai bukti contoh (demo)". Status changed to "Bukti transfer diterima – toko akan memeriksa".
- As seller: #1003 "Cek bukti transfer", button Lihat bukti transfer shows a receipt card (amount, name, ref) and a reminder to check my bank app. Tandai sudah dibayar > "Dibayar", toast "Terhitung: 2 dari 15 checkout bulan ini". I like the reminder to check the bank app. Still manual, same as today but with the order attached, so I know which payment belongs to which order. That is the gain.
- Small bug: clickText on "Tandai sudah dibayar" hit the button behind the popup, not the one in it.
- Screenshot pay-deliver-3.

**Task 3: COD order**
- Same flow, picked COD, "Toko akan konfirmasi lewat WhatsApp". Buyer page: "Perlu konfirmasi – toko akan menghubungimu", "Bayar tunai Rp67.000 saat barang tiba".
- Seller #1004 "Konfirmasi COD" with a ready WhatsApp message with a link, "Konfirmasi ulang di WhatsApp", then "Pembeli konfirmasi", "Pembeli tidak membalas", "Pesanan palsu". Mantap, very close to how I do it, and the message is ready-made. I pressed "Pembeli konfirmasi" and it became "Terkonfirmasi", toast "3 dari 15 checkout".
- Worry: the free plan is 15 checkouts and I do 250 orders a month. I would burn through it in a day. That is the fee worry for the Plans block.

**Overall vs Google Form:** Order list with status and payment attached is a clear step up. But checkout is longer than a Google Form, and pricing by kg and province doesn't fit my GoSend routes.

**Screenshots**

![Order #1002 (chat order): payment 'Belum dipilih', seller picks QRIS link, transfer or COD](img/fajar/pay-deliver-1.jpg)
*Order #1002 (chat order): payment 'Belum dipilih', seller picks QRIS link, transfer or COD*

![Payments settings: Midtrans active, 'Aku belum punya akun' steps open](img/fajar/pay-deliver-2.jpg)
*Payments settings: Midtrans active, 'Aku belum punya akun' steps open*

![Bank transfer order #1003 as seller: 'Cek bukti transfer' with buyer details, before marking paid](img/fajar/pay-deliver-3.jpg)
*Bank transfer order #1003 as seller: 'Cek bukti transfer' with buyer details, before marking paid*

**Interview**

**Q:** Think back to the last time you got a QRIS or transfer payment and weren't sure which order it was for. What did you do, and how long did it take?

**Fajar:** Happens almost every PO week. A transfer comes in with no name I know, so I scroll the WhatsApp group and the Google Form sheet to match the amount. Usually 5 to 10 minutes each, and on a Friday with 40 orders it eats my evening. Sometimes I just message the buyer 'kak, ini transfer yang mana ya?'.

**Q:** How do your buyers pay you today (QRIS, transfer, e-wallet, COD), and roughly what share is each?

**Fajar:** Roughly 50% bank transfer, 30% QRIS from my static sticker, 20% cash when I deliver to neighbours. E-wallet only through QRIS, I don't have a separate one. These are guesses, I don't track it, which is the problem.

**Q:** On the Midtrans setup steps you said 'paste your trial key' felt scary. What did you expect to do there instead, and what would it take for you to open a payment account?

**Fajar:** Maybe, if it's simple. I expected something like 'connect your bank account' with my name and rekening, like setting up GoPay, not a key. I would open an account if the steps are on one screen, someone explains the key in plain Indonesian, and it says clearly there is no monthly fee and what Midtrans takes per QRIS payment. Also I need to know the KTP and waiting days won't block my Saturday PO.

**Q:** You said you'd keep your static QRIS sticker. What do you do with it today, and where would you expect to see that option here?

**Fajar:** I stick it on the delivery box and send a photo of it in chat, buyers scan and type the amount themselves. I expected a choice in Pembayaran like 'QRIS saya sendiri, upload gambar' next to Midtrans and DOKU, even if confirmation stays manual. Without it I have no way to start today, and I won't wait days for an account.

**Q:** How did you set the delivery price for your last GoSend or Grab order, and how close were the suggested zone prices to that?

**Fajar:** I open the Gojek or Grab app, type the buyer's address, take the fare, for example Rp18.000 for about 4 km, and paste it in chat. The suggested zones with per-kg pricing were not close at all, they are for national courier shipping. I ended up typing flat Rp15.000 and Rp22.000 myself, which is fine for two areas, but it's my own guess, not live fare.

**Q:** When you chose Bekasi at checkout and saw Rp22.000, what did you expect to see, and what would you do as the seller?

**Fajar:** I expected Rp15.000 because I named that zone Bekasi. It seems to match by province, not by city, so it picked my second zone. As the seller I would not trust it, I would see overcharged buyers complain and fix by hand in chat, which is exactly the work I wanted to stop. I'd want the zone matched by city name, or at least a note saying how it chooses.

**Q:** On the order list you said 'Belum dihitung' and 'Terhitung' were unclear. What did you think each one meant?

**Fajar:** At first I thought 'belum dihitung' meant the total was not calculated yet, like the price sum. Only after reading the bottom text I guessed it means counted toward my 15 checkouts of the plan. 'Dibayar' and 'Terhitung' sound like the same thing to me. I'd use plain words like 'Belum masuk kuota' or just show 'paid / not paid' and keep the counting separate.

**Q:** How often do your COD orders get refused or not answered, and would you reconfirm every COD order on WhatsApp?

**Fajar:** Yes, I would reconfirm. Maybe 1 in 20 neighbours doesn't answer or isn't home, mostly new buyers, regulars never. For frozen food that's a real loss because it can't be resold easily. I already message every order on WhatsApp anyway, so a ready-made message is a plus, as long as it's one tap and not another step per order.

**Q (follow-up):** You said the shipping box showed Rp22.000 when you picked Bekasi, and that you'd fix overcharged buyers by hand in chat. Tell me about the last time a buyer disputed a delivery fee with you. What happened, and what did you do?

**Fajar:** Yes, it happens, not often. Last month a neighbour in a different RW saw Rp18.000 on my chat but she is only 2 km away, and she said 'kak, kok mahal?'. I opened the Grab app, checked the fare again, saw Rp12.000 for her, and told her sorry and changed the total by hand. It took maybe 10 minutes with the other orders waiting, so a wrong fee on the checkout would make me do this again for every buyer.

**Q (follow-up):** You said you would open a payment account if the steps fit on one screen and it explained the key in plain Indonesian. If an account would take a few days and you had a PO this Saturday, what would you do about payments that Saturday?

**Fajar:** I would keep using my static QRIS sticker and bank transfer like today, and just put the order link in the WhatsApp group anyway for the totals. I would start the account application the same day and hope it is ready for the next PO. But if the tool forces me to wait for the account before buyers can pay, I would stay on Google Form that Saturday and not risk it with ibu-ibu.

**Q (follow-up):** You said you do about 250 orders a month and the free plan's 15 checkouts would be gone in a day. What monthly price would feel fair for that volume, and what would make you pay it?

**Fajar:** Maybe, if it saves me real time. With about Rp30 juta sales a month and thin margin, I think Rp100.000 to 150.000 a month is the most I would pay, and Rp50.000 feels easy. I would pay if it really matches each payment to its order, closes the PO on Wednesday by itself, and stops selling when the batch is sold out. If the price is per checkout at 250 orders, I would be worried it grows when I do well, so I want to see one clear monthly number first.

**Q (follow-up):** You said you'd stay on Google Form that Saturday if buyers can't pay until the account is ready. What exactly would make you feel safe enough to send ibu-ibu the new order link on a first PO, even with your static QRIS sticker still in use?

**Fajar:** Maybe, if the link works with what I already do: buyers pick items, see the total, and can still pay by transfer or my QRIS photo, with no waiting for an account. I'd also want to test it first with 3 or 4 neighbours I know, and keep the Google Form open as a backup in the same WhatsApp group. If the first few buyers finish the order without asking me 'kak, gimana caranya?', I'd send it to everyone for the next PO.

**Q (follow-up):** You said you'd see a wrong delivery fee as work you wanted to stop. Walk me through what you'd do the first time a buyer's checkout showed the wrong fee, and whether you'd keep using the checkout after that.

**Fajar:** Maybe, if I can fix it fast. First I'd message the buyer on WhatsApp, say sorry, and change the total by hand like I do now, probably 5 to 10 minutes on a busy Friday. Then I'd go to Pengiriman and try to fix the zone setup. If it happens again, or I can't see why the city picked the wrong zone, I'd go back to Google Form plus pasting the ongkir myself, because ibu-ibu complaining in the group is worse than a bit of typing.

**Q (follow-up):** You said Rp100.000 to 150.000 a month is your most, but you'd worry if it was per checkout. What would you expect to see on a pricing page to feel sure your bill won't grow with every order?

**Fajar:** I'd want one big number per month, like 'Rp99.000 a month, up to X orders', with the order limit right beside it in plain words. Also a line saying 'we never block your orders and never upgrade you by ourselves', and a small calculator where I type 250 orders and see my exact bill. If the free 15 checkouts vanish in one day and then it says 'Rp1.000 per order', I'd do the math, see Rp250.000, and say no.

**Q (follow-up):** You called the checkout form 'ribet' for your buyers. Which fields would they actually fill in today when they order through your Google Form or chat, and which ones here do you think they would skip or get stuck on?

**Fajar:** Today in chat or my Google Form they give name, WhatsApp number, what they want ("PO dimsum 2 pack"), and sometimes the blok or house number. That's all, because I already know most of them from the complex. Here I think ibu-ibu would get stuck on email (most don't check it), postal code, and the long province dropdown for all of Indonesia, when I only deliver in Bekasi and East Jakarta. Landmark and note are fine, I'd keep those, but the rest feels like a marketplace form, not a PO.

**Q (follow-up):** You said you did not see which bank account Midtrans pays out to and that you would ask. What would you expect to see on that screen to feel sure the money lands in your own rekening, and what do you do today to check a payment arrived?

**Fajar:** I expected a line like "Pencairan ke BCA ***7890 a.n. Fajar" with an edit button, so I can see my own name and rekening before any buyer pays. Today I open my bank app or the QRIS merchant app, look for the amount and time, then tick it off in my Google Form sheet, a few times a day during PO week. If this screen shows my own account name and says how many days until the money arrives, I'd trust it. Without that I'd keep asking myself whose account it is.

**Prototype bugs seen**
- Delivery zone matching by province: a buyer in Bekasi (Jawa Barat) was shown the 'Jakarta Timur' Rp22.000 rate instead of the Bekasi Rp15.000 zone. Zones are not matched by city.
- Bank transfer instructions show account name 'Sekar Studio' (seed data from another persona) on a store called Dapur Fajar Frozen.
- Free delivery toggle subtitle still says 'Nonaktif secara default' after it is switched on.
- Checkout summary says 'Dikirim 1–2 hari' while the chosen zone says 'Hari yang sama'.
- Delivery zone defaults assume national shipping priced per kg (Dalam kota / Satu pulau / Pulau lain / Terpencil); not usable as-is for same-day courier by area.
- Delivery price inputs show raw numbers like 15000 with no Rp or thousand separators.
- 'Pakai zona bawaan lagi' (reset zones) sits next to the zone list header and is easy to hit; the confirm wording is vague.
- Store set to Chat only in block 4 means checkout cannot be tested until the seller changes Atur > Cara pesan; nothing in the Orders screen hints at this.
- 'Belum dihitung' / 'Terhitung' (checkout count) badges are unexplained on the list and sit beside the payment status.
- Tooling: clickText 'Tandai sudah dibayar' clicked the button behind the proof modal instead of the one in the modal (needed an index click).
- Free plan of 15 checkouts is hit by the third order; sellers with about 250 orders a month will notice immediately (toast 'Terhitung: 3 dari 15').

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
| [Plans + pricing] Find out how many orders you can take for free this month. | done | Gratis card says 15 checkout per bulan; lower on the page 'Checkout bulan ini: 3 dari 15', resets 1 Jan 2027. Found in seconds. Unclear whether test orders count, and 'checkout' is not a word Fajar would use. |
| [Plans + pricing] Find out what happens when you go over that. | done | Found 'Tagihan bulan ini': store keeps taking orders but QR payments stop being matched automatically. Understood, but the overage sentence about Growth and Starter caps is dense, and it is unclear whether Gratis has any overage charge. |
| [Plans + pricing] Pick the plan you would choose for your shop. | done | Fajar does about 250 orders a month. Would start on Starter (Rp149.000) because of automatic payment matching, expects about Rp249.000 with overage, and sees Pro (Rp349.000) as the real fit. Reaction only, not counted as M3. Wanted a calculator and called the price lumayan but more than his Rp0 tools. |
| [Trust] Look at your store as a buyer who has never heard of you. Decide if you would pay. | done-with-hint | Reached the buyer view only via Atur, then Ubah toko, then Pratinjau; there is no 'Lihat toko' on the plan or dashboard page. Would pay if he knew the seller. As a stranger it is 50/50: sample jar photos, a duplicate dimsum product, fake reviews (Ploy, Budi), and no visible address or WhatsApp number hurt trust. COD and QRIS badges help. |
| [Trust] Find out who holds the buyers' money. | done | Atur, then Pembayaran: 'Pembeli membayar langsung ke akunmu sendiri. Kami tidak pernah memegang uangmu.' Clear. Paket page also says no cut of sales. Midtrans is a new word for him. |

**Think-aloud**

**Setup (interviewer, quiet):** opened Pesanan, then Paket. I land on "Paket & tagihan" at 390px, Indonesian.

**Task 1: how many free orders this month.**
- First screen: the Gratis card has a blue border and "Paket saat ini". It says "15 checkout per bulan". Mantap, answer in 2 seconds.
- I scroll down and see a bigger card: "3 dari 15 checkout bulan ini", a progress bar, "Direset pada 1 Jan 2027". So 12 left.
- Thought: "checkout" is a slightly odd word. I would say "pesanan". My PO week has about 60 orders, so 15 is nothing. Free is only for trying out.
- I also wonder whether 3 counts my earlier test orders. The screen doesn't say what counts. The top line "kamu membayar sesuai jumlah pesanan yang dikonfirmasi" helps a bit.

**Task 2: what happens over the limit.**
- I scroll to "Tagihan bulan ini". It says: after 15 checkouts the store still takes orders, but QR payments are no longer matched automatically.
- Reaction: ah, so they don't shut my store. Good, because PO closing day is when everything comes in. But the QR matching is the one thing I want. So free is useless for me exactly when I need it.
- Text above the cards: "Di atas Growth: Rp300 per checkout. Di bawah Growth, kelebihan Rp1.000 per checkout, tagihan tidak pernah melebihi paket berikutnya (untuk Starter, Rp349.000)." That is a hard sentence. It is about paid plans, not Gratis, and it is a wall of numbers. I had to read it twice. I did not get whether Gratis has overage. I think it doesn't, it just stops matching.
- I did not touch the "Set days late" box.

**Task 3: pick a plan.**
- 250 orders a month. Starter has 150 and costs Rp149.000, so I'm over by 100. Overage is Rp1.000 each, so about Rp100.000 extra. Total is about Rp249.000, but it is capped at Rp349.000 (Pro). Pro has 600. So Pro Rp349.000 is the only plan that really fits, or Starter plus overage at roughly Rp249.000.
- Reaction only: Rp249.000 to Rp349.000 a month is a lot. My profit per pack is thin. 250 orders x Rp120.000 is Rp30 million of sales, so Rp349.000 is about 1.2% of sales. Lumayan, it's not crazy. But it is more than WhatsApp Business plus Google Forms, which cost me Rp0.
- I'd start with Starter, see how the bill goes, and upgrade if the overage is too much. I would not pay Pro on day one. The "Pencocokan pembayaran otomatis" on Starter is the reason I'd pay anything. Gratis does not have it.
- Missing: no calculator. I want to type "250 pesanan" and see the total. I did the math in my head.
- Also: Pro says "templat premium, 3 staf, kode diskon". I don't need these. I'm paying for the Pro limit only.
- Annual: "bayar 10 bulan untuk 12", fine, but I'm not ready to prepay.
- Also, the Gratis card says the free address is "namatoko.proseller.shop". Fine for WhatsApp groups. Ibu-ibu don't look at the address anyway.

**Task 4: look at the store as a buyer, decide if I would pay.**
- I can't find a "Lihat toko" on the plan page, so I go via Atur, then "Ubah toko". I land in the editor. There I tap "Pratinjau", which gives a "Pratinjau – belum tayang" bar.
- Looking as an ibu-ibu:
  - Good: it looks neat and warm. The "Gratis ongkir di atas Rp200.000", "Bisa COD" and "Bayar dengan QRIS atau VA" lines are clear. The FAQ ("Bisa pesan PO untuk hari Sabtu? PO tutup Rabu malam") is exactly my situation.
  - Worry 1: the product photos are jars of cookies and sambal, not dimsum. An ibu-ibu who sees a jar for "Dimsum ayam isi 10" thinks it's the wrong shop. It looks fake.
  - Worry 2: there are two "Dimsum ayam isi 10" items, one "Stok habis" and one for sale. Confusing. I think this is the old sample I mentioned earlier.
  - Worry 3: "Kata pembeli" has reviews from "Ploy" and "Budi". I never had these. A real buyer in my complex knows I don't have a Ploy. This is fake trust.
  - Worry 4: "Dibalas orang sungguhan di WhatsApp" and "Kami balas dalam satu jam" are promises. I'd have to keep them, or delete them.
  - Where is my address and my WhatsApp number? I did not see them. Ibu-ibu want to see a real person and an area (Bekasi). Without it I'd hesitate.
- Would I pay as a buyer? Yes, if I already know the seller from the WhatsApp group, because I trust Pak Fajar. As a stranger, 50/50. QRIS and COD help a lot. COD is the real trust-builder for me. Seeing "Bayar di tempat" is what makes me less scared.

**Task 5: who holds the buyers' money.**
- I go to Atur, then Pembayaran. Top line: "Pembeli membayar langsung ke akunmu sendiri. Kami tidak pernah memegang uangmu." And the Paket page says "Kami tidak pernah memotong hasil penjualanmu." That answers it: me, through my own Midtrans account (set to Aktif).
- Good, that is the sentence I wanted. But it was on two different pages, and I had to go look. I'd want it on the buyer side too ("uangmu langsung ke penjual"). For buyers, the bank transfer shows "BCA · 1234567890 · Sekar Studio". That name is not mine, my shop is Dapur Fajar. A buyer would think it's a scam. It's probably sample data, but the screen doesn't say so.
- Also "Aku belum punya akun" for Midtrans/DOKU. I'd want Midtrans explained, since I have never used it.

**Wrap-up: "If you could change one thing about this, what would it be?"** Exact words: "Make the price simple. Let me say 250 pesanan and show me one number, and call it pesanan, not checkout. And please show my own name and photos, not 'Sekar Studio' and cookie jars, or ibu-ibu will think it's a scam."

**Screenshots**

![Plan page: 'Checkout bulan ini: 3 dari 15', progress bar, reset date, and 'Tagihan bulan ini' text on what happens after 15 checkouts.](img/fajar/plans-trust-1.jpg)
*Plan page: 'Checkout bulan ini: 3 dari 15', progress bar, reset date, and 'Tagihan bulan ini' text on what happens after 15 checkouts.*

![Buyer preview on phone: sample jar photos under 'Dimsum ayam isi 10', one 'Stok habis' duplicate.](img/fajar/plans-trust-2.jpg)
*Buyer preview on phone: sample jar photos under 'Dimsum ayam isi 10', one 'Stok habis' duplicate.*

![Buyer preview, family-kitchen section with cookie-jar and sambal image that does not match frozen dimsum.](img/fajar/plans-trust-3.jpg)
*Buyer preview, family-kitchen section with cookie-jar and sambal image that does not match frozen dimsum.*

**Interview**

**Q:** When you first saw "15 checkout per bulan", what did you think counts as one checkout? Do your earlier test orders count?

**Fajar:** Maybe, if it means one confirmed order from a buyer. I thought one checkout is one customer order, like "kak, PO dimsum 2 pack" as one. I don't know if my test orders count, the screen doesn't say, and the "3 dari 15" made me wonder. Honestly "checkout" is a weird word for me, I say pesanan.

**Q:** You said you would call it "pesanan". What would you expect to be counted, and when?

**Fajar:** One pesanan = one buyer's order that is confirmed, either paid by QRIS or transfer, or COD that I reconfirmed on WhatsApp. Count it when it is confirmed, not when someone just opens the link. Test orders and ones I cancel should not count, otherwise I'm paying for my own tapping.

**Q:** After 15 checkouts on Gratis, what did you understand happens to your store and to your buyers' payments? What did you expect instead?

**Fajar:** I understood the store keeps taking orders, but QR payments are no longer matched automatically. Mantap that it doesn't shut down, because PO closing Wednesday is when everything comes in. But I expected a warning before, and honestly the matching is the one thing I want, so Gratis is useless for me exactly in PO week.

**Q:** You said the overage sentence under the plans was hard to read. What did you take it to mean, and does Gratis have any extra charge?

**Fajar:** I took it as: on paid plans, each extra order is Rp1.000, but the bill never goes above the next plan's price. For Gratis I think no extra charge, it just stops matching, but the sentence doesn't say that clearly. It's a wall of numbers, ibu-ibu would never read this, I had to read it twice.

**Q:** Which tools do you pay for today, and how much a month? What would make paying Rp149.000 to Rp349.000 worth it compared with WhatsApp Business and Google Forms at Rp0?

**Fajar:** Nothing, Rp0: WhatsApp Business and Google Forms are free. It would be worth it if payment matching is automatic so I stop scrolling the WhatsApp group and the Form sheet matching transfers to names, and if the PO link adds up totals and closes on Wednesday. Rp349.000 is about 1.2% of my sales so lumayan, not crazy, but I'd start on Starter and see.

**Q:** At what monthly price would this feel too expensive for you to consider, and at what price so cheap you would doubt it?

**Fajar:** Over about Rp300.000 I would hesitate, because my margin per pack is thin. Under about Rp50.000 I'd doubt it, like "kok murah, apa ada yang salah?". Rp100.000 to Rp150.000 feels right for 250 orders, and a calculator where I type 250 pesanan would help me see the one number.

**Q:** How would you rather pay us: QRIS invoice, card, or yearly in advance? Why?

**Fajar:** QRIS invoice, no question, because I already use QRIS and it's one scan on my phone. I don't have a credit card I'd link for auto-charge. Yearly in advance, "bayar 10 bulan untuk 12", No for now, I'm not ready to prepay before I see it works for my PO.

**Q:** When you looked at the store as a stranger buyer, what would stop you from paying? What do you do today to show buyers you are real?

**Fajar:** Sample jar photos instead of dimsum, a duplicate dimsum item, fake reviews from "Ploy" and "Budi", the bank name "Sekar Studio" that isn't mine, and no visible address or WhatsApp number. Those would make an ibu-ibu think scam. Today I show I'm real by being in the housing complex WhatsApp group, sending photos of my wife cooking, and offering COD, and neighbours just know me.

**Q:** Who do you think holds the buyers' money, and where would a buyer see that? What was the most confusing moment today?

**Fajar:** I do, in my own Midtrans account, the Pembayaran page says "Kami tidak pernah memegang uangmu" and the Paket page says no cut of sales. Good, but it was on two pages and I'd want the buyer side to say it too, like "uangmu langsung ke penjual". Most confusing: the word "checkout" and the plan overage sentence, and seeing someone else's name and photos on my store.

**Q (follow-up):** You said it would feel wrong if the store showed someone else's name and photos. What exactly would you want to see on the store before you showed it to the housing complex group, and what would you do first?

**Fajar:** First I'd delete the cookie-jar photos and the duplicate dimsum, then upload my own photos of the dimsum and risoles, the ones my wife takes on her kitchen counter. I'd change the bank name to Dapur Fajar and remove the fake reviews from Ploy and Budi. I also want my WhatsApp number and 'Bekasi' visible, because ibu-ibu want to see a real person. Only then I'd paste the link in the complex group, maybe on a Friday when the PO is still open.

**Q (follow-up):** You said you expected a warning before QR matching stops on Gratis. Tell me about the last time something stopped working during a PO week. What did you do, and what would you have wanted to be told?

**Fajar:** Last month Google Forms stopped taking answers, because I accidentally hit the response limit on the sheet, on Tuesday night before the Wednesday close. Buyers started sending 'kak, PO dimsum 2 pack ya' straight to my WhatsApp, and I added it up by hand until 1 am. I would have wanted a message at, say, 12 of 15 orders: 'tinggal 3 lagi, matching otomatis akan berhenti'. Then I could upgrade before the PO rush, not in the middle of it.

**Q (follow-up):** You said it was a lot of numbers and ibu-ibu would never read this. When you look at the plan page, what is the one number or sentence you would look for first to decide, and what would you do today to work out your total?

**Fajar:** The first thing I look for is 'how many pesanan, how many rupiah per month', one number for my 250 orders. Today I work it out in my head, or open the Excel on my phone: 250 times the fee, compare with my Rp30 juta of sales, done. So I want a box where I type 250 pesanan and it says 'Rp249.000' or 'Rp349.000', no Growth-and-Starter-cap sentence. Mantap if it also says which plan to pick.

**Q (follow-up):** Earlier you said over about Rp300.000 you would hesitate, but you also called Rp349.000 for Pro 'lumayan, not crazy'. Which is it for you, and what would make you accept a number above Rp300.000?

**Fajar:** Maybe, if it earns it. Rp300.000 is where I start to hesitate, so Rp349.000 is lumayan but not something I'd pay on day one. I'd accept above Rp300.000 only after a few PO weeks where I can see the matching actually saved me my 1 am Excel nights, and if the bill is one clear number, not 'Starter plus overage, capped at Pro'.

**Q (follow-up):** You said Rp100.000 to Rp150.000 feels right for 250 orders. What are you comparing that to, and what do you do today when a tool costs more than you expected?

**Fajar:** I compare it to my Rp0 setup of WhatsApp Business and Google Forms, plus the cost of one helper on Friday, which is around Rp100.000 for a few hours. When a tool costs more than I expected I just don't buy it, I go back to the free version. For example I looked at GoFood last year, saw the cut, and stayed on WhatsApp groups.

**Q (follow-up):** You said you had never used Midtrans. Tell me about the last time you had to sign up for a new payment or business service. What made you finish it, or give up?

**Fajar:** Last time was the QRIS sticker from my bank, about a year ago. I finished it because the bank staff helped me at the branch, I brought my KTP and they did the form in 30 minutes. Online forms asking for NPWP or business documents I usually give up on, I tried once for a marketplace seller account and closed it. If Midtrans asks for lots of documents on my phone, I'd probably give up, so I'd want someone to explain step by step in WhatsApp.

**Q (follow-up):** Earlier you said the matching is the one thing you want, so Gratis is useless in PO week. Tell me about the last time you chose a free option even though it lacked something you needed. What made you stay or move?

**Fajar:** Google Forms for my PO. It has no totals per buyer and no closing time, so every Wednesday night I copy the answers into Excel on my phone and add them by hand. I stayed because it is Rp0 and my buyers already know the link. I almost moved last month when the form hit its limit, but I fell back to WhatsApp chat instead of paying for something. I'd only move if the paid tool clearly kills the 1 am Excel night.

**Q (follow-up):** You said you'd give up if Midtrans asks for many documents on your phone and would want someone to explain it in WhatsApp. What would that explanation need to cover for you to finish the sign-up, and who would you ask today?

**Fajar:** It needs a short list first: which documents (KTP, maybe a selfie, bank account), how long it takes, and whether I need NPWP or a business permit as an individual. Then step by step with screenshots, and a person I can message if it gets stuck. Today I'd ask the teller who did my QRIS sticker at the bank, or a friend who sells on Tokopedia. If it says up front 'about 15 minutes, KTP only', I'd probably finish it.

**Q (follow-up):** You said a buyer would think it's a scam when they see another name and photos. Tell me about a time a buyer doubted you or asked if you were real. What did they ask, and what did you do?

**Fajar:** A lady from the next complex, who joined my WhatsApp group through a friend, asked 'kak, ini beneran ada orangnya? Boleh lihat dapurnya?' before she transferred. I sent a photo of my wife cooking in the kitchen and a voice note, and offered COD for her first order. She paid cash on Saturday and has ordered every PO since. So for a stranger I need real photos, my name, and the COD option visible on the store.

**Prototype bugs seen**
- Plan page counter shows '3 dari 15 checkout' although the interviewer setup said it should read 1 of 15; it is unclear what counts toward it.
- Bank transfer account holder shows 'Sekar Studio' (sample data from another persona) on Dapur Fajar Frozen's Pembayaran settings; a buyer would read it as a scam.
- Buyer preview shows two 'Dimsum ayam isi 10' products (one 'Stok habis') and cookie/sambal jar images, so images and products do not match a frozen food shop.
- Sample 'Kata pembeli' reviews (Ploy, Budi) and promises such as 'Dibalas orang sungguhan' and 'balas dalam satu jam' are pre-filled without any warning that they are placeholders.
- No 'Lihat toko' or buyer-view link from the dashboard or plan page; the buyer view is reached only through Ubah toko, then Pratinjau.
- Overage explainer paragraph on the plan page is hard to read and does not say whether Gratis has any overage charge.
- clickText 'Atur' timed out on the plan page, although the nav link exists (the tool probably matched a hidden element); clicking by index worked.

<!-- block:plans-trust done -->
