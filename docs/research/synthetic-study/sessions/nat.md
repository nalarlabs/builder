# Session: Nat (nat, TH)

> Synthetic feedback — confirm with real sellers. Persona card: ../personas/nat.md. Device: laptop (1440px). Screen language: Thai. Prototype: local build of prototype/ (http://localhost:4173/).

## 1. Block 1 — setup: Onboarding + Language

**Tasks**
1. [Onboarding] "Set up a store for your shop." (sign-in with a demo phone number and any 6-digit code; answer the setup questions; stop the timer segment when the editor shows)
2. [Onboarding] "Tell us where you sell today and how buyers can reach you by chat."
3. [Language] "Check which language your buyers will read your store in."
4. [Language] "Change the language of the screens you work in, then change it back."

**Results**

| Task | Outcome | Note |
|---|---|---|
| [Onboarding] Set up a store for your shop | done | Phone and any 6-digit code, then 6 questions plus optional product; editor opened in about 12 steps with no blockers. |
| [Onboarding] Tell us where you sell today and how buyers can reach you by chat | done | Picked Shopee/LINE/Instagram and entered LINE ID; but no Instagram handle or DM option, only LINE, which is not how Nat's buyers mostly chat. |
| [Language] Check which language your buyers will read your store in | done | Found it at Settings > Store > Languages (main Thai, second English); not visible from the editor, took a bit of exploring. |
| [Language] Change the language of the screens you work in, then change it back | done | Top-bar language select switched the dashboard to English and back to Thai instantly without changing the store language. |

**Think-aloud**

**Setup (interviewer, quiet).** 1440px. Start-an-interview card: Thailand already on, pressed เริ่มสัมภาษณ์. Landed on the sign-in screen, Thai UI.

**Task 1: Set up a store.**
- First impression: calm, Thai type is IBM-Plex-like and renders properly, which matters to me after my Shopify trial. But the headline "ร้านออนไลน์ของคุณเอง พร้อมเปิดวันนี้" wraps so "วันนี้" sits alone on line 2, an orphan. Picky, but I'd fix it. Hero text says I can keep selling on marketplaces, which is good for me.
- Entered a made-up phone 081 234 5678 and pressed "ส่งรหัสให้ฉัน". Weird: "we sent the code via WhatsApp". I'm in Thailand and live on LINE, not WhatsApp. SMS is offered as an alternative. Typed any 6 digits (the demo note says any works). The six boxes took the pasted digits fine.
- Q1 name: "Noon Home". There is a progress bar with 7 segments but the text says "1 of 6". Small mismatch.
- Q2 what you sell: nice illustrated cards (beauty, fashion, home, food, modest). I picked home, as expected. The Thai word อาบายา wraps mid-word as "อาบา/ยา" on the modest-wear card, a Thai line-break flaw. I'd also want to type something like "candles and ceramics", but the closest card is fine.
- Q3 where you sell: chips Shopee, Lazada, TikTok Shop, LINE, Instagram/Facebook. Picked Shopee, LINE, Instagram. No "pop-up market / offline". It says it's only to understand me, nothing is connected. Fine, honest.
- Q4 LINE ID: typed @noonhome. Nothing asks for my Instagram handle even though I picked IG, which is where most of my buyers come from. Expected an IG field or a link.
- Q5 language: Thai or English as main, plus a checkbox for an English version too. I ticked it since I get foreign buyers. Copy is clear: "this is the language your buyers will read".
- Q6 style: previews of five templates with my store name... the preview says "Rin Skin" instead of "Noon Home", a leftover from a default beauty store. It undermines "this is my store". The recommended one is Calm Home Living, matches what I picked. As a designer I notice the five previews all share the same hero/layout with different colours, so my fear "everything looks the same" is partly confirmed. Template names are English in a Thai UI.
- Optional products: name + price, up to 3. Added a cedar candle, 390. Pressed "สร้างร้านของฉัน". Editor opens in about 2 seconds with "Noon Home" correctly, a clean preview with good Thai headline type. A tooltip says click any part to edit. Checklist shows 2/6 done (LINE and payments set), fine. Whole thing took about 12 steps, and I never hit a wall.
- Note the editor default announcement says free shipping above ฿1,000. I'd want 1,500, will check later.

**Task 2: where I sell and how buyers reach me by chat.** I did it in Q3 and Q4 during setup. Afterwards I found Settings > Store, where store name and LINE ID are editable. Only LINE is offered. No Instagram DM option, which is my main chat channel. Dashboard checklist shows "Add LINE channel" ticked. Partly done: LINE yes, Instagram no.

**Task 3: which language will buyers read.** I looked in the editor first, then the dashboard, then Settings > Store ("ร้านค้า: ชื่อร้าน ช่องทางแชท และภาษา"). There is a Languages card: main language Thai, second language English, with copy "buyers can switch, we translate your text". Easy to find on the second try. Wasn't obvious from the editor itself, I'd expect a language switcher in the editor header or style tab. Wording "we translate your text for you" makes me want to check the machine translation quality for my brand voice.

**Task 4: change screen language and back.** The select in the top bar (ไทย / Indonesia / English). Chose English: the whole dashboard switched instantly, and the Languages card kept the store language as Thai + English, so the two are separate, good. Then switched back to ไทย, and it reverted instantly. Note the option "Indonesia" appears in a Thai-market UI, that is fine for the team but I as a Thai seller would never need it. Also the bank-transfer line in Payments still showed "Rin Skin" as account name, a leftover default (seen while exploring).

**Overall feel:** the clean look and Thai typography are good, the onboarding is short, but the leftover "Rin Skin" in previews and payments breaks trust.

**Screenshots**

![Sign-in screen with demo phone number; headline wraps with orphan word, code goes via WhatsApp](img/nat/setup-1.jpg)
*Sign-in screen with demo phone number; headline wraps with orphan word, code goes via WhatsApp*

![Template choice step: previews show the leftover store name 'Rin Skin' instead of 'Noon Home'](img/nat/setup-2.jpg)
*Template choice step: previews show the leftover store name 'Rin Skin' instead of 'Noon Home'*

![Editor right after setup: Noon Home preview with Thai headline, checklist 2/6](img/nat/setup-3.jpg)
*Editor right after setup: Noon Home preview with Thai headline, checklist 2/6*

**Interview**

**Q:** Think back to the last time you set up a new tool or shop page, for example your Shopify trial. How did it go, and what made you keep going or stop?

**Nat:** I stopped. The Thai fonts looked wrong in the theme, and the payment setup didn't show PromptPay in a way I trusted, so I got confused and quit after a weekend. What kept me going at first was the pretty themes. What stopped me was that I couldn't fix the Thai type and the payments myself, so I went back to Instagram DMs and LINE.

**Q:** Which question or step in this setup made you hesitate, and why?

**Nat:** Q6, the style step. I hesitated because all five previews had the same layout in different colours, and the preview showed the wrong store name. As a designer I wanted to see real differences, like photo crops and spacing, before I commit. The phone code step made me pause a bit too, because it said WhatsApp.

**Q:** You said the preview showed 'Rin Skin' instead of 'Noon Home'. What did you think when you saw that, and how did it change how much you trusted the page?

**Nat:** My first thought was that this is a leftover demo, which is sloppy. It dropped my trust a notch, because if my name is wrong in the preview I worry it will leak into a real page too. I also saw it again in the bank-transfer account name under Payments, which is worse because that is where money goes. Fix it, because a wrong name next to a bank account looks like a scam.

**Q:** You picked Instagram as a place you sell, but no Instagram handle was asked for. What did you expect to happen there, and how do your buyers reach you today?

**Nat:** I expected a field for my IG handle, or at least a link button to my profile. Most of my buyers, about 60%, find me on Instagram and DM me, then I move them to LINE to pay. So I'd want an IG link in the store and an Instagram DM button as a chat option. Right now it's LINE only, and that leaves out my biggest channel.

**Q:** The code was sent by WhatsApp, and you said you live on LINE. How do you usually sign in to seller tools today, and what would you expect to receive the code on?

**Nat:** Maybe, if... it's clearly labelled. Today I sign in with email or Google for Canva and Lightroom, and with LINE login for LINE OA. I would expect the code by SMS or LINE, not WhatsApp, because I don't use WhatsApp for business at all. SMS was offered as an alternative, but WhatsApp being the default felt like it was built for another country.

**Q:** You looked in the editor, then the dashboard, before finding the Languages card in Settings. Where did you expect to find it, and what were you looking for?

**Nat:** I expected it in the editor, either in the header as a small language switcher or in the style or store tab. I was looking for a place to preview my store in English, because I want to check how it looks for my foreign buyers. Settings felt like admin stuff, so I didn't think of it first. I'd like a preview toggle in the editor and the settings link as a second route.

**Q:** In what language do you write your product posts and chat with buyers today, and how often do foreign buyers need English? What did you do the last time that happened?

**Nat:** I write posts in Thai with a few English words, and I chat with Thai buyers in Thai. Foreign buyers are maybe 5 to 10 orders a month, mostly from Instagram, and they need English. The last time, I typed the reply in English myself and pasted the product details from Canva. They also asked to pay by card, which I couldn't do, so I lost that sale.

**Q:** Did any screen text read like a machine translation or use a word you would not use? Which one, and what word would you use instead?

**Nat:** Mostly the Thai read naturally, which I liked, but two things felt off. The template names are in English inside a Thai UI, like Calm Home Living, and I'd either keep them English everywhere or give a proper Thai name. The line about 'we translate your text for you' made me nervous, because machine translation can wreck my brand voice. I'd want to see and edit the English version, not just trust it. I'd also say ร้านค้า or ร้านของคุณ instead of anything stiff, but honestly the Thai was fine.

**Q (follow-up):** You said you'd want to see and edit the English version rather than trust the machine translation. What would you check first in it, and what would make you trust it enough to publish?

**Nat:** I'd check the product names and descriptions first, then the tone of my brand story, because candle scent notes and 'minimal, calm' wording translate badly. I'd trust it if I can open a side-by-side Thai/English view, edit any line, and mark a few terms as 'don't translate', like my brand name. I'd also want to preview the English store in the editor before publishing. I do this today by writing English captions myself in Canva, so I'd expect to fix a few lines every time.

**Q (follow-up):** You said a wrong store name next to a bank account looks like a scam. What would you do if you saw that on a real store page before publishing, and what would you expect to see there instead?

**Nat:** I'd stop and not publish. I'd go hunting through Settings for where that name is stored, and if I couldn't fix it in a couple of minutes I'd leave, same as with my Shopify trial. I'd expect my real account name, 'Noon Home', pulled from what I typed, with the bank and last digits shown, and a warning if the account name doesn't match the store name. A leftover demo name beside money is a hard stop for me.

**Q (follow-up):** You said all five templates look the same in different colours. What would you need to see in a template preview to feel they are different enough to choose from?

**Nat:** I'd need real layout differences: a full-bleed photo hero versus a split image-and-text hero, different product grid styles like 2 columns with big crops versus a tight 4 column, and different type pairings and spacing. I'd want to preview each with my own store name and my own candle photo, scrollable on desktop and phone. Right now it feels like one layout wearing five colour palettes, and I spend hours on Canva picking crops, so I notice that fast.

**Q (follow-up):** You said you'd stop and not publish if you saw a wrong name next to a bank account. Tell me about a time something like that made you quit a tool, and what exactly you checked before you gave up.

**Nat:** Yes, it has happened. In my Shopify trial, the payment page showed a default currency and a sample payout name that wasn't mine, and I couldn't tell if PromptPay was even supported. I checked the payment settings page, then the checkout preview, then searched the help docs for Thai payments. After about 20 minutes with no clear answer I closed the tab and went back to Instagram DMs and LINE.

**Q (follow-up):** You said you'd trust the English version if you could see it side by side and edit it. What do you do today to check your Canva captions before posting, and how long does that take you per product?

**Nat:** I write the English caption myself in Canva next to the Thai one, then paste both into a Notes file and read the English twice on my iPad to catch awkward scent-note wording. It takes about 5 to 10 minutes per product, and I do it every time I launch a new candle or vase, maybe 3 to 4 products a month. For foreign buyers I rarely trust auto-translate, so a side-by-side view where I can edit each line would fit how I already work.

**Q (follow-up):** You said you'd want my English store previewed in the editor. Tell me about the last time you checked how something looked for foreign buyers before posting. What did you open, and what did you look at?

**Nat:** Last month I launched a new linen table runner. I made the English caption in Canva next to the Thai one, then exported the IG post to my iPad and checked it on the phone preview. I looked at line breaks, whether the scent or fabric words read naturally, and whether the photo crop still worked with the longer English text. I do this for every launch, so about 3 to 4 times a month.

**Q (follow-up):** You mentioned foreign buyers asked to pay by card and you lost that sale. What did you do at that moment, and what would you have wanted your store to offer instead?

**Nat:** I told them in English that I only take PromptPay or bank transfer, and they just dropped off in the DM. That was a 3-item candle order, around 1,800 baht. I'd want a card option at checkout, and ideally the English store should show the total in baht with clear shipping abroad, so they don't need to ask me in DMs. Even one or two card sales a month would matter to me.

**Q (follow-up):** You said Thai in this tool read naturally and was mostly fine. Which screen or sentence made you feel that most, and was there any place where the Thai felt less natural?

**Nat:** The onboarding questions felt most natural, especially the Q5 language step, 'this is the language your buyers will read'. It sounded like a person talking, not a manual, and the Thai type rendered properly, which my Shopify trial didn't. Less natural: the template names staying in English, and the 'we translate your text for you' line, which felt a bit like a promise from a system. The word-break on อาบายา also looked wrong to me.

**Prototype bugs seen**
- Template preview thumbnails in onboarding step 6 show the store name 'Rin Skin' instead of the name the user entered (Noon Home).
- Settings > Payments bank-transfer line shows account name 'Rin Skin' (leftover default) instead of the user's store.
- Onboarding progress bar shows 7 segments while the label says 'question N of 6'.
- OTP message says the code was sent via WhatsApp for a Thailand user (LINE is the expected app); demo only but mismatched.
- Thai word 'อาบายา' wraps mid-word ('อาบา / ยา') on the Modest wear card; hero headline on sign-in leaves orphan 'วันนี้' on its own line.
- No Instagram field/option in setup or Settings > Store even though Instagram can be chosen as a sales channel; only LINE can be set as chat contact.
- Default announcement bar says free shipping above ฿1,000 without the seller having set it.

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
| [Editor] Change the text on the big button at the top | done | Clicking the button selects the hero and shows a 'ปุ่ม' field in the inspector. The edit appears instantly in the canvas. It is not editable directly on the button. |
| [Editor] Make the top part a different colour | done | One of 4 preset swatches turned the hero green. The custom colour option is disabled. Swatch names are in English. |
| [Editor] Add a questions section with one question your buyers often ask | done | เพิ่มส่วน, then the FAQ card, then เพิ่มคำถาม. A FAQ already existed, so this made a duplicate at the bottom of the page with no warning. |
| [Editor] Put two buttons side by side at the top | done | The hero already had two buttons (ปุ่ม and ปุ่มที่สอง). I could not see a way to add a third or change alignment. |
| [Templates/themes] Try a different look for the whole store, then go back if you don't like it | done | ลองดู on 3 templates showed a not-saved banner, and เลิกลอง reverted. The preview changed fonts and corners only; my hero colour stayed green, and the templates looked alike. |
| [Templates/themes] Pick the look you would keep | done | Kept the current Calm Home look because the other templates did not look different enough. I liked the Softly serif heading but not its pink. |

**Think-aloud**

**Setup.** Opened the editor at 1440x900 in Thai. First click: the checklist card "เตรียมร้านให้พร้อม 2/6" and a dark tooltip "คลิกที่ส่วนใดก็ได้เพื่อแก้ไข" float over the hero. Preview is the store "Noon Home" (candles, vases, cups), which is close to my own range. Layout is a layers list on the left, a canvas in the middle at 62%, and an inspector on the right. It looks familiar from Figma/Shopify.

**Task 1, change the big button text.** I click the green button in the canvas. The hero section is selected with a blue "แบนเนอร์ใหญ่ > ปุ่ม" chip, and the right panel shows fields (หัวข้อ, ข้อความ, ปุ่ม, ปุ่มที่สอง). I type in "ปุ่ม" and the canvas updates instantly. Works and is easy. Small flaws: the button label is tiny and cramped at 62% zoom, and the pencil icon floats right over the subtitle text and hides it. I clicked the button but had to edit in the side panel instead of typing on the button itself. I expected in-place editing, so this is half WYSIWYG.

**Task 2, make the top part a different colour.** The inspector has 4 swatches: light, soft tint, green, dark. Their accessible names are in English ("Base", "Soft tint", "Brand", "Dark") on a Thai screen. I pick the green one. The hero turns green, the button turns white, and the ghost button gets a thin outline. It looks fine, but there are only 4 presets. The "สร้างชุดสีเอง" button is greyed out, so I can't pick my brand colour. As a designer I find that limiting. The guardrails are good, though, because nothing can look ugly.

**Task 3, add a questions section.** I tap "เพิ่มส่วน", and a modal opens with categories and a search box that has "คำถาม" as its example. The FAQ already exists on the page, with no warning. I add it anyway. It lands at the very bottom, under the footer-adjacent chat block, as a duplicate with the same 3 sample questions. I tap "เพิ่มคำถาม", type "Can you gift wrap and write a card?" in Thai and a short answer, and it appears in the canvas immediately. This was easy. Two flaws: there's no warning that I already have a FAQ section, and the new section is placed at the bottom with no choice of position. The "+" insert points between sections in the canvas would help, but I didn't try them.

**Task 4, two buttons side by side at the top.** The hero already has two buttons side by side: "ปุ่ม" and "ปุ่มที่สอง". So the task is trivially done, since the demo content already has two. I can't tell how to add a third button or change the alignment. I scrolled the right panel but didn't find more, and I'd want to centre them.

**Task 5, try a different look.** In the สไตล์ tab I see 5 template cards with "ลองดู" and "ใช้เทมเพลตนี้". I tap ลองดู on Softly (pink). A yellow banner says "you're trying the template, not saved" with "เลิกลอง". The fonts change: the heading becomes a serif Thai face and corners are rounder. But my green hero stays green, so the template's colours don't show. The card previews promise pink/navy/orange but the canvas doesn't deliver. I try Warm Kitchen and Clean Minimal and they look nearly identical to each other, with a slightly different heading font and spacing. I tap เลิกลอง and it goes back cleanly. Trying is safe, which is good. But I feel the templates are the same layout with different fonts, so my fear of "every template looks the same" is confirmed. Possibly my own colour override on the hero blocks the template colour, which would be the logical reason, but nothing tells me that.

**Task 6, pick the look I would keep.** I'd honestly keep none. If forced, I'd keep the current "Calm Home" because the green and cream suit my candle brand. I'd use Softly's serif Thai heading but not its pink. There is no way to mix a template's fonts with my own colours except through the separate font/colour/shape controls lower in the panel, which I only glimpsed (colour palette dots, a font section, corner and spacing toggles). I stay on the current look.

**Overall.** Fast and calm, safe to experiment with, and the Thai type is decent. But low on personality: 5 templates, 4 hero colours, no custom colour, and gift-note and brand-colour needs are not obviously served.

**Screenshots**

![Hero selected after clicking the button: the inspector shows the button and second-button text fields, the chip reads แบนเนอร์ใหญ่ > ปุ่ม, and 4 colour swatches are visible.](img/nat/editor-1.jpg)
*Hero selected after clicking the button: the inspector shows the button and second-button text fields, the chip reads แบนเนอร์ใหญ่ > ปุ่ม, and 4 colour swatches are visible.*

![Hero turned green with the Brand swatch; the undo and publish (2) counters changed; both hero buttons are side by side.](img/nat/editor-2.jpg)
*Hero turned green with the Brand swatch; the undo and publish (2) counters changed; both hero buttons are side by side.*

![Trying the Softly template shows a 'not saved' banner and a serif heading, but the hero stays green, so the template colours are not applied.](img/nat/editor-3.jpg)
*Trying the Softly template shows a 'not saved' banner and a serif heading, but the hero stays green, so the template colours are not applied.*

**Interview**

**Q:** Before you changed anything, where did you first look to change the button text, and why there? What did you expect to happen when you clicked the button itself?

**Nat:** I clicked the button in the canvas first, because that's how Canva and Figma work: click the thing, type on the thing. I expected a text cursor right on the button. Instead the whole hero got selected and I had to go to the right panel. It works, but it's half WYSIWYG, and the pencil icon sitting on top of the subtitle was annoying.

**Q:** When you typed in the side panel and the canvas changed, did you feel your buyers would see it yet? How could you tell, and did you look for a Save or Publish button?

**Nat:** No, not yet. The canvas updating just tells me the preview works, and I assumed it's a draft. I looked for a Save or Publish button to be sure, and I'd want a clear "unsaved / published" state near it. A small status like "draft, not live" would calm me down, since I'm picky about what goes live under my brand.

**Q:** You picked the green swatch for the top part. What made you pick that one, and what did you expect to find that was not there?

**Nat:** Green because it suits my candle brand, cream and sage, and it's the only one with a bit of personality. The others were white, a light tint and near-black. I expected a colour picker or a hex field for my exact brand colour. The "สร้างชุดสีเอง" button was greyed out, which is very limiting for a designer.

**Q:** What do you think the four colour swatches mean? What would you call them? (point at the swatches)

**Nat:** Maybe, if I read the names: they are named Base, Soft tint, Brand and Dark, and I guess they're light, tinted, brand-colour and dark backgrounds. But those names are in English on a Thai screen, which is sloppy. In Thai I'd call them พื้นหลังปกติ, สีอ่อน, สีแบรนด์ and สีเข้ม. A tiny label under each swatch would help.

**Q:** You added a questions section and it appeared at the bottom. Where did you expect it to go, and what did you think when you saw the same questions twice?

**Nat:** I expected it right where I was looking, or at least a choice of position, like a "+" between sections. FAQ normally goes above the footer, and it landed below the chat block. When I saw the same 3 questions twice I thought it was sloppy: there was no warning that I already had a FAQ. A simple "you already have this, add another?" would do.

**Q:** You tried Softly, then Warm Kitchen and Clean Minimal. What did you expect the 'Try' button to change, and did the result match what the card showed?

**Nat:** No, it didn't match. I expected the whole look to change: colours, fonts, layout, maybe section order. The card promised pink, navy and orange, but the canvas only changed fonts and corner radius. Warm Kitchen and Clean Minimal looked nearly identical to each other, so it's the same layout with different type.

**Q:** Your hero stayed green when you tried a new look. What did you think was happening, and did changing the look change anything you did not want changed?

**Nat:** I guessed my own green override was beating the template colours, which is logical, but nothing told me that. That was my confusion. The good part is it didn't wreck my content, and เลิกลอง reverted cleanly, so trying felt safe. I'd want a message like "your custom colour is kept; reset to use the template's".

**Q:** You said you would keep none of the templates. Which look did you want, and is any look missing for what you sell?

**Nat:** Maybe, if forced: I'd keep my current Calm Home with Softly's serif Thai heading but not its pink. What I want is a calm, big-photo, editorial look with lots of white space, like a ceramic or candle brand. What's missing is a real photo-led layout and a way to mix a template's fonts with my own colours without digging through separate controls. Five templates feels generic to me.

**Q:** The last time you made a post, banner or page for your candle shop, what did you use and how long did it take? How did you choose its look?

**Nat:** Last week I made an Instagram carousel for a new scent in Canva Pro, with photos edited in Lightroom first. It took about 2 hours: 30 minutes on the photos, the rest on layout and Thai type. I started from my own brand kit, cream, sage and one serif font, and trimmed it by eye. I don't pick from templates; I start blank and keep spacing consistent.

**Q (follow-up):** You said you started from your own brand kit in Canva and don't pick from templates. What would the editor need to offer so you could bring your own cream, sage and serif font in, instead of choosing a ready-made look?

**Nat:** Maybe, if it's simple: a brand kit step where I paste my hex codes (cream, sage, one dark text colour) and pick one serif font, like I do in my Canva Pro brand kit. Then every section and every template should inherit those, so I never touch a swatch again. The greyed-out สร้างชุดสีเอง button is exactly where this should live, and I'd want it on day one, not as a paid extra.

**Q (follow-up):** You said the half-WYSIWYG editing and the hidden template colour override both bothered you. Which of the two would make you stop using the editor, and which could you live with? Why?

**Nat:** The hidden colour override would make me stop, because it breaks trust: I tap ลองดู, the card says pink, the canvas shows green, and nothing explains it. I can live with side-panel editing, since I already use inspectors in Figma and Lightroom; it just feels less polished than typing on the button. A one-line message like 'your custom colour is kept' fixes most of it.

**Q (follow-up):** You said you would want a 'draft, not live' status. Tell me about the last time something went live under your brand before you were ready. What happened, and what did you do?

**Nat:** Yes, it happened on my Shopee shop about two months ago: I edited a candle listing's title and photos, and it went live straight away with a half-finished description and a wrong price. I noticed after about 20 minutes when a buyer messaged me, then fixed it and apologised. Since then I do edits at night and double-check before tapping save, so I want a clear draft state and a publish button here.

**Q (follow-up):** You said that hexes plus one serif font should flow into every section and template. If that existed but you had to enter it again for each template try, what would you do?

**Nat:** I'd stop trying templates after the first or second one. In Canva Pro I set my brand kit once and it applies everywhere, so typing the same cream, sage and serif again for every look feels like the tool is not listening. I'd just stay on my current look and tweak it, and maybe tell a friend the template tryout is pointless.

**Q (follow-up):** You said the pencil icon over the subtitle was annoying. Tell me what you did the moment it covered the text: did you move it, close it, or work around it?

**Nat:** I worked around it. I tried to click it away and couldn't find a way to move it, so I ignored it and typed everything in the right panel instead, reading the subtitle from the field there. In Figma or Canva a handle like that stays outside the text, so I noticed it right away as a spacing flaw.

**Q (follow-up):** You said you would keep none of the five looks and start blank in Canva. What would you want to see in the first minute here to believe it is worth starting from?

**Nat:** First, a step where I paste my hex codes and pick my serif font, so my store opens in cream and sage with Thai type that looks right, using my own candle photos. Second, one big-photo, white-space layout that looks like a ceramic brand, not a generic shop. If I see my brand in the first minute, I'll keep going; if I see someone else's demo store with the wrong name, I close the tab.

**Q (follow-up):** You said it happened on Shopee and you now edit at night and double-check before saving. Walk me through what you would do here, step by step, before you let a change go live under your brand.

**Nat:** First I'd check that the editor clearly says draft, not live, then open the preview on my iPhone and on the laptop. I'd read every line slowly, the Thai text, the prices and the photo crops, and compare with my Shopee listing. Only then would I hit Publish, ideally at night with no buyers online, and I'd want to be able to go back to the last version if I spot a mistake.

**Q (follow-up):** You said you would close the tab if you see someone else's demo store with the wrong name. Tell me about the last time a tool or template showed you something that was not yours. What did you do?

**Nat:** When I tried the Shopify trial, the theme demo had fake products and a random shop name baked in, and I spent about 20 minutes deleting placeholder sections and fonts that rendered Thai badly. I didn't close it right away, but I stopped after a day and went back to Canva and LINE OA. Here the Noon Home name was the same kind of thing, so I'd give it one more minute, not more.

**Q (follow-up):** You said a one-line message would fix most of the colour confusion. Tell me what you would expect to see on screen when you tap the try button with your green already set, and what you would do next.

**Nat:** I'd expect the yellow banner to say something like 'Your custom colours are kept, template fonts and shapes applied', with a small link 'Use template colours instead'. Then I'd tap that link once to see the template's own palette, compare, and tap เลิกลอง if I don't like it. That's about 10 seconds of work, and I'd keep trying templates.

**Prototype bugs seen**
- Colour swatches in the hero inspector have English accessible names (Base, Soft tint, Brand, Dark) on the Thai UI.
- Template preview does not apply the template's colours when a section has its own colour override: the Softly, Warm Kitchen and Clean Minimal previews all kept the green hero, so the cards promise pink, orange or navy that the canvas never shows.
- Adding a FAQ section when one already exists gives no warning and creates a duplicate with the same 3 sample questions. The new section lands at the very bottom of the page.
- The hero pencil/edit icon floats over the subtitle text and covers it. The hero button label is tiny in the 62% preview, and its text looks cramped.
- Clicking a button in the canvas only selects the section; there is no in-place text editing, which conflicts with the WYSIWYG principle.
- 'สร้างชุดสีเอง' (custom palette) is disabled with no explanation of why or when it will be available.
- The first-run tooltip 'คลิกที่ส่วนใดก็ได้เพื่อแก้ไข' overlays the hero and stays on screen while I edit.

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
| Products: add one of your own products with its price and sizes | done | Added a candle with size options 100 g / 200 g and separate prices. The stock-image-only photo picker gave a vase instead of a candle. The list shows the highest price (฿590) instead of 'from ฿390'. |
| Products: find where you would add the rest of your products | done | Found 'Import from spreadsheet' (CSV/Excel, up to 1,000 rows, with a sample file). Seen as a demo, not run. |
| Products: hide a product you sold out of | gave-up | There is no hide or draft toggle. The product screen has only a stock toggle ('show sold out at 0') and a red Delete button. Delete would lose the product's content; the sold-out label is a workaround. |
| Phone editing: check how your store looks on a phone | done | The phone preview looks good, with a nice hero. The floating bottom bar covers the hero text on first load, and the 'add to cart' button label wraps to two lines. |
| Phone editing: change the price text in the first section | done-with-hint | The hero has no price. I took the announcement bar's 'free shipping over ฿1,000' as the price text and changed it to ฿1,500 by tapping the text on the canvas. The Sections list rows for the bar's lines are not tappable, so I took four attempts to find the right place. |
| Phone editing: add a new section from your phone | not-possible | No add control in the Pages tab, Sections tab or selected-section sheet. Only duplicate, hide and delete. There is no message explaining that adding is laptop-only. |

**Think-aloud**

**Setup.** Laptop, 1440px, Thai screens. Product form is open.

**Task 1, add a product.**
- First impression: clean form with name, price, description, a photo picker, options, a stock toggle and weight. Weight per product matters for my fragile, heavy parcels, so I like that it is there.
- There is no upload, only a grid of 20 stock illustrations. I tried to pick the candle but the saved product shows a vase on the store. I am not sure whether I mis-clicked. The thumbnail names like "home-3" mean nothing to me.
- I typed the name "Cedar Noir candle" and a price of 590, and a short description.
- I tapped "Add option" (เพิ่มตัวเลือก). I typed the option name "ขนาด" (size), then the values "100 g" and "200 g", pressing Enter each time. That works, and the chips are nice.
- A per-variant price table appeared with both rows pre-filled at 590. I set 100 g to 390 and 200 g to 590, then pressed Save.
- The toast says saved. In the product list my product shows **฿590**, not "from ฿390". That is misleading for a variant product, and it is the highest price, not the lowest.
- The list shows "ไม่นับสต็อก" (stock not tracked) twice per row. It is noisy and it looks like a duplicate label.

**Task 2, where to add the rest.** I saw "นำเข้าจากสเปรดชีต" (import from spreadsheet) next to "Add product". I opened it. It offers a sample file, drag-and-drop, and CSV or Excel up to 1,000 rows. A footnote says it is a demo that always shows the same sample rows. For my roughly 40 SKUs this is exactly what I want, and the "we check every row first and won't save until you confirm" line builds trust. I did not run it, since it is a fake.

**Task 3, hide a sold-out product.**
- I opened an existing product. The only things I found were the stock toggle ("show 'sold out' when 0") and a red Delete button.
- There is no "hide" or "draft" switch. I do not want to delete the product and lose its photos and description, and I do not want a "sold out" label on a limited run. I wanted to hide it for now.
- I gave up. The closest option is turning on stock counting and setting it to 0, which is a workaround.

**Task 4, phone check.** I switched to 390px and opened the preview with the phone device.
- The hero looks good: big photo and a green block. The Thai type is decent. This is the first screen of this tool where I thought "nice".
- The floating bottom bar (desktop / phone toggle, "back to edit", "share preview") sits on top of the hero text and the buttons at first load, so the content under it is partly hidden.
- Scrolling down: the "Best sellers" cards show "ใส่ตะกร้า" (add to cart) wrapping onto two lines inside the button. The button looks cramped next to the little chat icon button. I would fix the padding or the label.
- My new candle shows a vase photo. That is the image mismatch from task 1.

**Task 5, change the price text in the first section.**
- I tapped "back to edit". The editor opened on the hero and a bottom sheet came up with the banner settings (layout, colour). I looked for price text there and there is none. The hero has no price.
- The first section in the page is really the announcement bar at the top, "free shipping over ฿1,000". It was not visible because the sheet covered it and the canvas was scrolled down. I assumed "price text" meant that line.
- I opened the Sections tab and found "แถบประกาศ" (announcement bar). It expands to two lines, but tapping a line there does nothing. These rows only have arrows to move them.
- I closed the sheet, scrolled to the top, tapped the bar on the canvas, and then tapped the text itself. An input appeared. I changed it to ฿1,500, and the canvas updated right away. That matches my free-shipping goal. The publish counter went from 6 to 7.
- It took four attempts. What blocks me is that the Sections list looks tappable but is not, and the sheet covers the thing I want to edit. Also, the little label "แก้ข้อความ" and the breadcrumb overlap the bar text slightly.

**Task 6, add a section from the phone.**
- I checked three places: the Pages tab (no add), the Sections tab (reorder and hide only), and the selected-section sheet. That sheet has duplicate (ทำซ้ำ), hide (ซ่อน) and delete (ลบ), and nothing for add.
- Duplicate is a rough workaround: I could copy an existing section. But there is no way to add a new type, for example a "gift note" block, from the phone.
- I found no message saying "add sections on laptop". The tool just does not offer it, and I was left unsure whether I was missing a button. A hint would help.

**Side observation.** The Sections list has two "FAQ" sections. That is probably a leftover from my earlier editor task. The list is long and I cannot tell the two apart by name.

**Screenshots**

![Add-product form (Thai), the stock-illustration photo picker with no upload](img/nat/products-phone-1.jpg)
*Add-product form (Thai), the stock-illustration photo picker with no upload*

![Product list after saving: my variant product shows only ฿590, and 'not tracking stock' is repeated on each row](img/nat/products-phone-2.jpg)
*Product list after saving: my variant product shows only ฿590, and 'not tracking stock' is repeated on each row*

![Phone preview at 390px: the floating bar covers the hero text on load](img/nat/products-phone-3.jpg)
*Phone preview at 390px: the floating bar covers the hero text on load*

**Interview**

**Q:** Think back to the last time you opened a new sales channel. How did you list your products, and how long did it take?

**Nat:** When I opened my Shopee shop I uploaded about 40 SKUs one by one, with photos from Lightroom, and it took me roughly two weekends. For the LINE OA I just posted photos and prices in a rich menu, which was faster but messy. I hate doing it twice, so I want a bulk way in.

**Q:** You have about 40 SKUs. What did you expect to happen with 'Import from a spreadsheet', and what would you want to check before you trusted it?

**Nat:** Maybe, if it is clean. I expected to drop my Shopee export or a CSV and get 40 products with names, prices, sizes and weights filled in. Before I trust it I want a preview of every row, a clear error for bad rows, and my size variants and photos mapped correctly. The 'we check every row first and won't save until you confirm' line is exactly right, but photos are my worry, since a CSV cannot carry them.

**Q:** When you picked a photo for the candle, the store showed a vase. What did you expect to see, and how would you normally add your own photos?

**Nat:** I expected the candle I clicked, and honestly I am not sure whether I mis-clicked, because names like 'home-3' tell me nothing. Normally I upload my own Lightroom exports straight from my MacBook, with the crop I chose, because my brand is the photos. A stock-only picker is a no for me, and a wrong picture on a product page is a trust killer.

**Q:** In the product list, the candle shows ฿590 although one size is ฿390. What did you expect that list to show, and why?

**Nat:** I expected 'from ฿390', like Shopee and Shopify show. It is the lowest price that buyers see first, and showing the highest looks like a bug. It also makes me doubt that the price table I just set was saved correctly.

**Q:** You wanted to hide a sold-out product and could not find a way. What did you expect to find, and what do you do today when a limited run sells out?

**Nat:** I expected a Draft or Hidden switch on the product, next to Delete. Today on Shopee I set the item to inactive, and on Instagram I post 'sold out' and archive the post, so the product and its photos stay for the next batch. The sold-out label is not what I want for a limited run, and deleting loses my work, so I gave up.

**Q:** In the last week, which shop tasks did you do on your phone and which on a computer?

**Nat:** On my iPhone I answered Instagram and LINE DMs, checked Shopee orders and posted Stories. On the MacBook I edited photos in Lightroom, made Canva graphics, updated prices and did the real product work. So the phone is for reacting and quick fixes, and the laptop is for building.

**Q:** On the phone, it took four tries to change the free-shipping text. What did you expect to happen when you tapped back to edit, and where did you first look?

**Nat:** I expected to land on the thing I was looking at, ready to edit. Instead a bottom sheet for the hero came up and covered the bar. I first looked in the Sections tab, because that list looks tappable, but the rows only have move arrows. The sheet should not cover what I want to edit, and tappable-looking rows should be tappable.

**Q:** You looked for a way to add a new section on the phone and found none. What did you expect, and would you want to add things from your phone or save that for a computer?

**Nat:** Maybe, if it is simple. I expected a plus button in the Sections tab. For a new block like a gift note I would honestly do it on my laptop, so adding on the phone is not a must for me. But the tool should say 'add sections on a computer' instead of leaving me hunting for a button that is not there.

**Q (follow-up):** You said a stock-only photo picker is a no and a wrong picture is a trust killer. If you could not upload your own Lightroom photos on day one, what would you do: wait, use stock for now, or not try the tool?

**Nat:** Maybe, if I had a date. I would not publish with stock illustrations, because my brand is the photos, so I would wait and keep selling on Instagram and Shopee. If upload were promised within a few weeks, I would still build the layout and fonts on the MacBook with placeholders. Without upload on day one I would not move my real store.

**Q (follow-up):** You said photos are your worry with the spreadsheet import. How would you expect your 40 products' photos to get attached after the import, and what do you do today on Shopee when you bulk-add?

**Nat:** I would expect a second step: drag a folder of my Lightroom exports in, and the tool matches files to rows by SKU or filename, like 'candle-cedar-01.jpg'. On Shopee I used the bulk template, but I still had to upload every photo by hand, which was most of those two weekends. If the import matched photos by filename, I would pay for that alone. I would also want the crop preview before it saves.

**Q (follow-up):** You gave up on hiding a sold-out product. When a limited run sells out, how long do you want it hidden or kept visible, and what do you want a buyer who finds the old link to see?

**Nat:** A limited run I want hidden from the shop grid right away, but kept for the next batch, usually 4 to 8 weeks. I do the same on Shopee, where I set it inactive. A buyer with the old link, say from an Instagram post, should see the product page with 'sold out, tell me when it is back' and a LINE or email sign-up, not a 404. For a regular item I am happy with a plain 'sold out' label for a few days.

**Q (follow-up):** You said you would not publish with stock illustrations and would wait if upload had a date. What date or timeframe would make you start building now, and what would make you walk away?

**Nat:** If upload is promised within about 4 to 6 weeks, I would start building the layout, Thai fonts and sections on my MacBook now with placeholders, since that is the same time I'd need for my pop-up season prep. If there is no date, or it slips past two or three months, I walk away and stay on Instagram, LINE OA and Shopee, because I will not move my real store with stock illustrations.

**Q (follow-up):** You said the sold-out label is fine for regular items but you want limited runs hidden with a 'tell me when it is back' sign-up. How would you want to choose between those two behaviours on a product, and where would you look for that choice?

**Nat:** I would want a Status dropdown right at the top of the product page, next to the name: Active, Sold out (visible), Hidden. When I pick Hidden, an optional 'show tell-me-when-back sign-up on the old link' checkbox should appear. I looked next to the Delete button and in the stock section, so it belongs in one of those two places, not buried in settings.

**Q (follow-up):** You said you would pay for the import if it matched photos by filename. What would you expect to pay for that alone, and what do you do today to avoid uploading photos one by one?

**Nat:** Maybe, if it works for my 40 SKUs: I would pay around ฿390 a month for it, which is where I see LnwShop and similar Thai tools start, and I would not pay more than my Canva Pro for just that. Today I avoid one-by-one uploads by naming Lightroom exports by SKU, like 'candle-cedar-01.jpg', and keeping them in one folder per batch. But on Shopee I still drag them in by hand, which is why those two weekends happened.

**Q (follow-up):** You said the phone is for reacting and quick fixes. Tell me about the last time you needed to change something in your shop while away from your MacBook. What was it, and what did you do?

**Nat:** Last week I was at a Sunday pop-up and a buyer asked about a price on Instagram, and I realised my LINE OA rich menu still showed the old candle price. I fixed it from my iPhone in the LINE OA app in about five minutes, which was fine for one text. I would do the same for the store: change one price or a shipping line on the phone, but not build anything.

**Q (follow-up):** When the bottom bar covered the hero text and the add-to-cart label wrapped on the phone preview, you didn't say how that felt. Would either of those stop you from sharing that store link with customers? Why or why not?

**Nat:** Maybe, if it is only in the preview. The wrapped 'ใส่ตะกร้า' label would bother me, because my Instagram buyers open links on iPhone and a cramped button looks cheap next to my brand photos. The bar covering the hero is less serious if it is only an editor tool and customers never see it, but I would check the live link on my own phone before posting it in my bio. A wrapped button on the live store, I would fix first or I would not share it.

**Prototype bugs seen**
- Product list and the phone store show only one price (the highest, ฿590) for a product with variants priced ฿390 and ฿590. It should say 'from ฿390'.
- The photo I picked in the product form (a candle, home-4) did not show on the saved product. A vase appears on the list and the storefront instead. The picker only gives names like home-1 and has no labels.
- There is no way to hide or unpublish a product. The product page has only a stock toggle and Delete.
- In the phone editor, the Sections list rows for the announcement bar's lines show reorder arrows but tapping them does not select them for editing. The sheet also covers the announcement bar on canvas, so it is hard to find the editable text.
- In the phone preview, the floating bottom bar (device toggle, back to edit, share preview) overlaps the hero text and the buttons on first load.
- The 'ใส่ตะกร้า' (add to cart) button label wraps onto two lines in the 2-column product cards at 390px.
- The 'แก้ข้อความ' floating label and the breadcrumb overlap the announcement bar text while it is selected on the phone.
- The phone editor has no add-section control and shows no message that adding is not available on the phone.
- The home page has two identical-looking 'คำถามที่พบบ่อย' (FAQ) sections, likely left over from my earlier editor task, and the Sections list gives no way to tell them apart.
- The product list shows 'ไม่นับสต็อก' (stock not tracked) twice per row.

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
| [Publishing] Put the store online. | done | Pre-publish dialog opened (warning about 3 sample products, no link to fix them), clicked Publish, success dialog appeared in about 1s with the live link. Minor: change list just says 'your whole new store'; preview in dialog is mobile only. |
| [Publishing] Oops, you published a mistake. Go back to how it was. | done | Found the clock icon (Version history). With only one version, Restore gave no visible feedback and seemed to do nothing. After making and publishing a real mistake, Restore on the older version worked with a toast 'Restored. Press Publish to show customers'. Restore does not go live by itself (two steps), and versions have only a timestamp, no description or thumbnail. |
| [Publishing] Find the link you would share with buyers. | done | Link shown in the publish success dialog with Copy link / LINE / QR. No Instagram share option; address is a proseller.shop subdomain, custom domain is gated behind a Starter badge. |
| [Ordering modes + checkout] Buy this product as if you were your own customer. (Checkout + chat) | done | Buy now to checkout form to PromptPay QR order. Flow clear. Gaps: no gift note, only 'note to shop'; 3 buttons on a product (Add to cart, Buy now, Order via LINE) is a lot; 'Add to cart' wraps to two lines in grid cards; product photo (mug) does not match the candle name. |
| [Ordering modes + checkout] Now buy it again. (Chat only) | done | Only 'Order via LINE' remains. Opens a fake LINE chat with a pre-filled order message (no shipping fee, no address) and an auto-reply. Product page still advertises 'Pay with PromptPay' in Chat only mode, which contradicts the mode. |
| [Ordering modes + checkout] Find out whether your order is paid. (buyer, order status page) | done | Order status page shows a yellow 'Awaiting payment' badge, then green 'Paid, the shop has received your order' after the Demo simulate payment button. Clear. Minor: thank-you message appears before payment; after payment two thank-you boxes stack. |

**Think-aloud**

**Publishing (Thai UI, 1440px, laptop).**

- The editor opened with a "Ready to publish?" dialog already on screen. I see a change list that just says "your whole new store", a yellow warning "you still have 3 sample products in your store", my address noon-home.proseller.shop, and a line "connect your own domain later" with a Starter badge. Phone preview on the right.
- My first reaction is that this is a decent check. But the warning has no button to go fix the products, so I'd have to cancel and hunt for them. The preview is mobile only, and I want to see desktop before going live. "Your whole new store" as a change list tells me nothing. I'd want to see which sections and which products changed.
- I hit Publish. A green tick and "Your store is open" appeared in about a second. There are Copy link / LINE / QR buttons and an "Open my store" button. It's very quick and I like it. I'd have liked a second line telling me it can take a minute to be visible to everyone, as I'm slightly paranoid about caching.
- Task 3, the link: it's right there in the success dialog, https://noon-home.proseller.shop. It's a subdomain, not my own brand domain, and there's "connect your own domain" with a Starter badge. For a brand like mine, a proseller.shop address in my Instagram bio is a bit meh. I would want to know the price before I commit. Copy link, LINE and QR are nice, but I want Instagram specifically. I put my link in my IG bio and a story sticker, not LINE first.
- I closed the dialog with the X. The text "Close" via a text click did not work (my first attempt timed out), I had to use the X button. Minor.

**Go back to how it was.**

- I opened the clock icon, "Version history". At first it showed only one entry, "First publish, live now", with a Restore button. I haven't made a mistake yet, so there's nothing to go back to. I pressed Restore anyway. Nothing visibly happened: no toast, no change. That was confusing. I did not know whether it worked or not.
- So I made a real mistake. I typed a headline "Cheapest!!! Huge discount" in the inspector and tabbed out. The canvas updated, but the status stayed "Saved · Published" with Publish disabled, until I tabbed out. After I tabbed, it became "Draft" and "Publish (1)". The delay in the draft status is slightly odd, but OK.
- I published the mistake (dialog again, one click). Now version history shows two entries, the newer one marked "Live now", and the older "First publish". I pressed Restore on the older one. A toast appeared at the bottom: "Restored. Press Publish to show customers." The headline went back to normal in the editor and the button says Publish (1).
- I like this: it's like Lightroom, where a restore is non-destructive. But the toast disappeared quickly. And the version list only has times, "21 Dec 2569 13:22", with no description of what changed, so after 10 publishes I could not tell which one is the good one. I would want names or thumbnails. I then published again to put the good version live.
- It is also a bit odd that "restore" doesn't make it live. If I publish a mistake on a Saturday market morning, I want a one-click "go back live now". It's two steps (restore, then publish), and I could easily forget the second step.

**Buying as a customer (Checkout + chat).**

- The store opened in a phone frame even on my laptop, with a Phone / Full-screen switch at the top. I like that, but my laptop customers see the full screen.
- Hero: big candle photo, green background, Thai headline. Looks nice. The Thai font (looks like a rounded Thai sans) is OK, not terrible. Much better than the Shopify trial I tried.
- Product cards in the grid: the "Add to cart" button wraps onto two lines ("ใส่ ตะกร้า") in the narrow two-column cards. Ugly, I'd notice that immediately. The chat icon button next to it is tiny.
- Further down, the featured product is called "Cedar candle" but the photo is a green mug. A customer would think the picture is wrong. (sample data, I know, but it looks sloppy).
- There are three buttons: Add to cart, Buy now, Order via LINE. Three choices on one product is a lot. I tapped Buy now.
- Checkout page: Contact (name, phone, optional email), Delivery (postcode, province, district, address, then delivery options), then Payment, then Order summary. The delivery rate showed "Bangkok and vicinity, 1-2 days, 40 baht". Fine. Free shipping above 1,500 baht is in the top bar, but I did not see the checkout reminding me how much more to spend. For my fragile items a flat 40 is too low, but this is just the sample.
- There's "Note to the shop (optional)", but no gift option or gift message. I wanted a gift note: I'd write it in this field, but buyers won't know that.
- Payment options: PromptPay QR (auto confirm), Credit/debit card, Bank transfer (shop confirms), Cash on delivery (shop will confirm by LINE). Card is exactly what my foreign buyers ask for. Good. But COD for fragile candles is a risk, and I'd want to switch it off per product.
- Total 430 baht, big green "Pay 430" button with a lock. Nice, clear. The reassurance lines below (secure payment, ships in 1-2 days, chat with us) are good.
- After pressing Pay: order status page, "Order #1001 Awaiting payment" in a yellow box, a thank-you message, then QR code with 430 baht and a countdown "QR expires in 14:59", Save QR, Pay with another app. Under it: "This page updates by itself once we receive payment, no need to send a slip". That line is the thing my IG buyers want. 

**Task 6, is my order paid?** Top of the page tells me: yellow "Awaiting payment". I pressed the interviewer's Demo "simulate payment received" button. The box turned green: "Paid. The shop has received your order". Clear and instant. Little flaws: before payment, there is already a "thank you for supporting our shop" message, which feels premature; after payment there are two thank-you boxes stacked (one custom, one default), which is redundant. There's no order number tracking or courier tracking info yet, which I would expect a bit later.

**Chat only.**

- Same store, but the buttons are now a single "Order via LINE" and "View details". Cleaner. I tapped it and landed in a fake LINE chat with a pre-filled message: "1 x Cedar candle, total 390 baht, Order #1002", plus a link. No shipping fee in the total, no address, no payment info. A bot-like seller replied after a few seconds: "Got your order, we'll check stock and send payment details soon".
- In this mode the product page still shows "Pay with PromptPay" in the reassurance row, which is not true here. That's a contradiction. A buyer would expect to pay on the site.
- For me, Chat only is not what I want; that's the 10 DMs problem. But for the seller who sends QR by hand it's fine. I'd want the chat message to contain the address and shipping.

**Overall:** Publishing is the best part so far: fast and clear. Restore needs clearer feedback, and version labels.

**Screenshots**

![Pre-publish dialog: vague change list, warning about 3 sample products with no fix link, subdomain and locked custom domain](img/nat/publish-checkout-1.jpg)
*Pre-publish dialog: vague change list, warning about 3 sample products with no fix link, subdomain and locked custom domain*

![Publish success dialog with live link, copy / LINE / QR, Open my store](img/nat/publish-checkout-2.jpg)
*Publish success dialog with live link, copy / LINE / QR, Open my store*

![After Restore: headline back to normal, toast says to press Publish to make it live; Publish (1) still pending](img/nat/publish-checkout-3.jpg)
*After Restore: headline back to normal, toast says to press Publish to make it live; Publish (1) still pending*

**Interview**

**Q:** You hit Publish and the store went live. Before you pressed it, what did you expect would happen, and was anything on that screen unclear or something you skipped (for example the 'your whole new store' line or the sample products warning)?

**Nat:** Maybe, if... I expected a quick check and then the site goes live, like flipping a switch in Squarespace. The sample products warning was useful, but there was no button to jump and fix them, so I'd have to cancel and hunt. 'Your whole new store' as a change list told me nothing, I skimmed past it. I'd want to see which sections and products changed.

**Q:** You mentioned wanting to see more before going live. What would you have wanted to check first, and what do you do today before you post something new?

**Nat:** I wanted a desktop preview, because the dialog only showed mobile. Today, before I post anything, I check the layout in Canva on my laptop and then on my iPhone, and I look at the photo crops in Lightroom exports. I'm picky about spacing and crops, so one phone-only preview isn't enough for me.

**Q:** Where would you share this link first, and what did you think of the address you got (noon-home.proseller.shop)? What did you expect to see here?

**Nat:** Instagram first: bio link and story sticker. LINE comes second. The success dialog had Copy link, LINE and QR but no Instagram, which is my main channel. The proseller.shop address looks meh in a brand bio, so I'd want my own domain. The Starter badge on 'connect your own domain' is fine, but I'd want the price before I commit.

**Q:** When you pressed Restore the first time and nothing seemed to happen, what did you think had happened? What did you expect to see?

**Nat:** I thought it was broken, or that it silently did nothing. It was the only version, so there was nothing to go back to, but there was no toast or message to tell me. I expected at least a note like 'this is already your current version', or the Restore button disabled.

**Q:** After the second Restore you saw 'Press Publish to show customers.' Walk me through what you expected to happen to your live store at that moment. What do you do today when you post something wrong?

**Nat:** Honestly I half expected the live store to go back right away, so a mistake disappears fast. It's two steps and I could forget the second one. Today if I post something wrong on Instagram I delete it or edit the caption in seconds. On a Saturday market morning I want a one-click 'go back live now', and the version list needs names or thumbnails, not just timestamps.

**Q:** Walk me through how your last buyer ordered from you outside a marketplace, from first message to payment. How did buying in this store compare?

**Nat:** A buyer DMs me on Instagram, asks about the candle and stock, I move them to LINE, send the PromptPay QR or bank details, they pay and send a slip, I check it by hand. That's easily 8 to 10 messages. In this store, buying was much faster: form, QR, and the page updates by itself with 'no need to send a slip'. That line is exactly what my IG buyers need.

**Q:** On the product you saw Add to cart, Buy now and Order via LINE. Which would your buyers use, and which would you switch on? Why?

**Nat:** Buy now and Add to cart for sure, and I'd keep Order via LINE off for most things. Three buttons on one product is too many, and my buyers are used to Shopee-style choices of two at most. I'd keep Buy now, with cart for people who buy several candles, and LINE only for custom or gift orders.

**Q:** After you pressed Pay, what did you expect to happen next, and what made you hesitate as a buyer, if anything?

**Nat:** I expected the QR with the amount, and I got it, with a countdown, which is good. What made me hesitate was the 'thank you for supporting our shop' message appearing before I'd paid, it felt premature. I'd also expect an order number I can track, plus courier tracking later, and I couldn't see either.

**Q:** In Chat only, you landed in LINE with a pre-filled order message. What did you expect that message to contain, and what happens next from your side as the seller? How many messages does an order take you today?

**Nat:** No, that's not enough. I expected item, quantity, shipping fee, delivery address, and a total, and the message only had the item, a total without shipping, and an order number. Then I'd still have to ask for the address, work out shipping and send the QR, which is the 10 DMs problem again. Today an order takes me about 8 to 10 messages, so Chat only would help only a little.

**Q (follow-up):** You said you'd keep Order via LINE off for most things but use it for custom or gift orders. Tell me about the last time a buyer wanted a gift or custom candle: what did they ask for, and how did you handle the note or message?

**Nat:** Last month a buyer DMed me on Instagram wanting three candles as a wedding favour, each with a small card saying "ขอบคุณค่ะ" plus their names. I handled it in LINE: I asked for the names, the wrapping colour and the delivery date, sent a mock-up from Canva, and then sent the PromptPay QR. That was easily 12 messages, and I wrote the gift card by hand myself. It happens maybe 5 to 6 times a month, mostly around holidays, so that's where a chat button still makes sense and a normal checkout would be too rigid.

**Q (follow-up):** On Restore you said you want a one-click 'go back live now'. Tell me about the last time you posted something wrong in front of customers: how long was it up, and what did that cost you?

**Nat:** A few months ago I posted a Shopee price for the linen runner as ฿39 instead of ฿390 on a Friday night. I only noticed Saturday morning at the pop-up, so about 10 hours, and 4 orders came in. I had to cancel and apologise to each of them, and Shopee dinged my cancellation rate. That's why I want a single button that puts the last good version live right away, not restore, then remember to publish.

**Q (follow-up):** You wanted names or thumbnails on versions. After, say, 10 publishes, how would you decide which one is the good one? What would you look at to tell them apart?

**Nat:** I'd look at a thumbnail of the page first, the same way I scan Lightroom snapshots and Canva version history. I identify a version by how it looks, so the hero photo and headline are what I'd recognise. Then I'd want an auto label like "Changed: hero text, 2 products" and the option to name one myself, like "Songkran sale" or "before the mistake". A bare time like 21 Dec 13:22 means nothing to me after a week.

**Q (follow-up):** You said a wrong price cost you 4 orders and about 10 hours. If a 'go back live now' button existed, at what point would you have noticed and pressed it, and how would you know which version to go back to?

**Nat:** I'd have noticed Saturday morning when the first order notification came in at a weird price, so maybe 30 minutes after the first order instead of 10 hours. I'd want the button right on the dashboard next to the live status, going back to "the version before this one", and I'd confirm it with a thumbnail and a label like "Changed: price, 1 product". Today I only find out because Shopee pings me per order, so I'd also want an alert after each publish.

**Q (follow-up):** Tell me about the last time you set up a gift or custom order for a buyer. Which details did you need from them before you could send a QR, and where did you collect them?

**Nat:** The wedding-favour order last month: three candles, each with a card. I needed the names for the card, the wrapping colour, the delivery date, the full address and phone number. I collected all of it in LINE, one question at a time, then sent a Canva mock-up for approval and only then the PromptPay QR. If a form could collect those in one go, with a gift message field, I'd save about 10 messages per order.

**Q (follow-up):** You said a proseller.shop address looks meh in an Instagram bio. Tell me about the last link you put in your bio: what was it, and what did you expect a buyer to think when they saw it?

**Nat:** My bio link is a Linktree-style page with my LINE OA and the Shopee shop, on a short branded address I set up with my own domain. I want buyers to think "this is a real brand" before they tap, and a shared subdomain like proseller.shop reads like a template store. It's not a blocker if the page itself looks great, but I'd pay for the custom domain if the price is around the cost of my other tools.

**Q (follow-up):** You said a wrong price cost you 4 orders, and that you'd want an alert after each publish. Tell me about the last time a tool sent you an alert like that: what did it say, and did you act on it?

**Nat:** Shopee's push notification, "New order: Linen runner ฿39", is how I caught the price mistake: it pinged me on my iPhone at the pop-up and I opened Seller Centre straight away to fix it. I also get a LINE OA notification for every new chat and I act on those within minutes. A publish alert that says what changed and has a "go back" link in it would get the same reaction from me.

**Q (follow-up):** You said you'd pay for a custom domain if the price is about the cost of your other tools. Which tools do you pay for today, and what is the most you would pay per month for your own domain?

**Nat:** I pay for Canva Pro, Lightroom and LINE OA, about ฿1,200 a month in total. For a custom domain on top of a plan I'd pay maybe ฿100 to 150 a month extra, and I'd want the price shown up front, not behind a badge. If the whole plan with a domain is around ฿390 to 500 I'd be fine, but ฿890 for a domain would feel แพง.

**Q (follow-up):** In the checkout you saw 'Pay with PromptPay' on a Chat only product page. What did you assume that meant for how you'd pay, and what would you do next as a buyer?

**Nat:** I assumed I could pay on the site by PromptPay, like in the first mode, so I looked for a Buy button and only found Order via LINE. As a buyer I'd get confused and probably tap the LINE button anyway, then be surprised when no QR came. In Chat only that line should be hidden, because it promises something the store doesn't do.

**Prototype bugs seen**
- Version history Restore with only one version gives no feedback (no toast, nothing changes), so it looks broken.
- After typing in an inspector field via fill, the status stayed 'Saved, Published' and Publish stayed disabled until the field lost focus (change registered only on blur).
- In the product grid cards (2-column, phone frame), the 'Add to cart' button label wraps onto two lines.
- Featured product named 'Cedar candle' shows a green mug photo (mismatch).
- In Chat only mode the product page trust row still says 'Pay with PromptPay'.
- Chat-only pre-filled LINE message total is 390 baht with no shipping fee and no address.
- Order status page shows a thank-you message while still awaiting payment, and two stacked thank-you boxes once paid.
- Pre-publish warning about 3 sample products has no link or button to fix them.
- Pre-publish 'what changed' list only says 'your whole new store'.
- Version history entries have only a timestamp and no description or thumbnail; Restore does not make the version live.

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
| [Payments] Find the order you just placed. Is it paid? What do you do next? | done | Found #1001 in Orders: green 'ชำระแล้ว', PromptPay QR; detail page says pack and mark as shipped. The 'นับแล้ว/ยังไม่นับ' billing counter in the list was unexplained until the detail card. |
| [Payments] Place an order paying by bank transfer, then confirm it as the seller. | done | Order #1003 placed as buyer with bank transfer and the demo slip; as seller opened the slip, pressed 'ระบุว่าชำระแล้ว'. Works, but account name shown to buyer and on slip is 'Rin Skin' (not my shop) and slip is checked by eye. |
| [Payments] Place a cash-on-delivery order, then confirm it with the buyer. | done | Order #1004 placed with COD; seller screen gives a ready LINE message with confirm link, 'ผู้ซื้อยืนยันแล้ว' pressed, status became confirmed. Message text not editable that I could see. |
| [Payments] Find out how buyers' QR payments would reach your own account. | done-with-hint | Settings > Payments says buyers pay directly into your account and shows Omise as connected, with a 3-step guide for no account. Did not find which bank account the money settles to, nor fees; nothing on what documents an individual or unregistered brand needs. |
| [Delivery rates] Set the delivery prices you charge today. | done | Edited per-kg zone rates (BKK 45/15, upcountry 55/20) and saved. Missing: per-courier rates, packaging fee for fragile items, clarity on what buyers see if islands are off. |
| [Delivery rates] Add free delivery above an amount, if you offer that. | done | Turned on free shipping and set 1500, saved. Storefront banner already said free over 1,500 while the setting was off; no per-zone exclusion. |

**Think-aloud**

**Setup note (interviewer):** the store was in Chat only mode from block 4, so I switched to "Checkout + chat" in the interview menu to be able to buy as a buyer.

**Task 1: Is the order paid?**
- I opened Orders. Two rows: #1002 "ลูกค้าจากแชท" (฿390, status "ยังไม่ได้เลือก" for payment, "ยังไม่นับ") and #1001 "นัท ทดสอบ" (฿430, PromptPay QR, green "ชำระแล้ว", "นับแล้ว").
- Mine is #1001. The green tick is clear enough. The detail page says "ชำระแล้ว แพ็กของแล้วกดว่าจัดส่งแล้ว" with one button, "ระบุว่าจัดส่งแล้ว". Good: it tells me what to do next.
- Unclear to me: "นับแล้ว / ยังไม่นับ" in the list. It's a billing counter, but it appears in the order table before I know what it means. The detail card explains "ใช้เช็กเอาต์ของแพ็กเกจเดือนนี้ 1 รายการ". It's fine, but it's the platform's concern placed on my order screen.
- The chat-order #1002 shows "ยังไม่ได้เลือก" under payment. That makes me ask whether this one gets paid at all.

**Task 2: Bank transfer.**
- Shop is a phone frame in the middle of a 1440 screen. The candle product photo is a mug (wrong picture), which I'd fix instantly.
- "ซื้อเลย" goes to checkout. The form is clean. Postcode auto-fills province and district, which I like. But 10400 filled the district as "เขตวัฒนา" while it's Phaya Thai. Postcode to district mapping looks wrong.
- I typed the address into the wrong field at first because the fields shifted, and got a clear red error "กรุณากรอกช่องที่ทำเครื่องหมายไว้". The error is OK but the page didn't scroll me to the problem.
- Payment options: PromptPay QR (auto), card, bank transfer ("ร้านเป็นผู้ยืนยัน"), COD ("ร้านจะทักยืนยันทาง LINE"). Card is there, which answers my foreign-buyer problem.
- After ordering by transfer, the buyer sees the bank details with copy buttons and an upload-slip button. BUT the account name shows "Rin Skin", which is not my shop (Noon Home). A leftover demo value. My trust dips: a buyer would think they are paying the wrong business.
- Seller side: #1003 status "ตรวจสลิป", with "ดูสลิป", "ระบุว่าชำระแล้ว", "ยังไม่ได้รับเงิน". The text says check the bank app to see whether the money arrived. The slip viewer also says "ถึง Rin Skin" and a note that it's a sample slip. I pressed "ระบุว่าชำระแล้ว" and it moved to "ชำระแล้ว". Straightforward. As a seller handling about 180 orders a month, I'd still want the slip to be matched to the amount automatically; checking by eye is the same work I do in LINE today. At least it's all in one place.

**Task 3: COD.**
- Bought with COD, buyer sees "รอยืนยัน – ร้านจะทักหาคุณ", "ชำระเงินสด ฿430 เมื่อได้รับสินค้า".
- Seller side #1004 "ยืนยัน COD": a ready LINE message with a confirm link and a button "ถามย้ำทาง LINE", then "ผู้ซื้อยืนยันแล้ว", "ผู้ซื้อไม่ตอบ", "ออเดอร์ปลอม". Nice: it thinks about fake orders. I pressed "ผู้ซื้อยืนยันแล้ว" and it became "ยืนยันแล้ว". Fine. A candle brand like mine seldom has COD, but the flow is sensible. The message is a bit stiff Thai, and I can't edit it before sending (didn't see an edit option).
- Mild confusion: the counter. COD counts at confirmation, which the card explains.

**Task 4: How QR reaches my account.**
- Settings > การชำระเงิน. At the top "ผู้ซื้อจ่ายเข้าบัญชีของคุณโดยตรง เราไม่ถือเงินของคุณ" (buyers pay straight into your account, we don't hold your money). That's what I need to hear. Then Omise (เปิดอยู่), Stripe Thailand, Pay Solutions each with "เปลี่ยนมาใช้อันนี้". I did not see how Omise got connected or how to see which bank account it settles to. There's no account detail, no bank, no fees shown. I'd ask: which bank account receives the money, and what does Omise charge me? Not answered on this screen.
- "ฉันยังไม่มีบัญชี" opens a 3-step explainer, saying that signup takes a few days, and transfer and COD work meanwhile. Helpful and honest. It mentions ID card and bank book. I know Omise needs business documents; as a brand owner without a registered company this would worry me. It doesn't say what is needed for an individual vs a company.
- The toggles for PromptPay QR / card / transfer / COD are easy to understand, with the "อัตโนมัติ" label vs "คุณตรวจสลิป". Good.
- The bank details for transfer (Kasikorn, 123-4-56789-0, Rin Skin) are shown with an "แก้ไข" link, so I can fix them. But the leftover "Rin Skin" is sloppy.

**Task 5: Delivery prices.**
- Settings > การจัดส่ง. Zones: Bangkok and surrounding (฿40 first kg, ฿10 per extra kg, 1-2 days), upcountry (฿60/฿15, 2-3 days), islands/remote (off). The fields are clear. "เมืองของร้าน" lets me set where I ship from.
- I changed BKK to 45/15 and upcountry to 55/20, which matches Flash/KEX plus bubble wrap. The weight is per kg, which is right for my heavy ceramics. But I can't set a different rate per courier or by box size. For a fragile vase I'd want a packaging fee. No such field. Islands are off by default; I left it off, and it's confusing to find out that islands would then be refused, because nothing tells me what the buyer sees.
- The example text "พัสดุ 1.5 กก. ไป กรุงเทพฯ และปริมณฑล ค่าส่ง ฿60" did not update when I changed the rates (it still said ฿60, from 40+10 = 50? That isn't right either: 40 + 10 for the extra 0.5kg rounded up = 50, not 60). I'd flag the example as wrong. After my change it should be 45+15 = 60, which is coincidentally right now, so I can't tell whether it is live. Minor.
- Save worked: toast "บันทึกการจัดส่งแล้ว".

**Task 6: Free shipping.**
- Toggle "ส่งฟรีเมื่อซื้อครบ" with a threshold field, default 1000 ("แนะนำ: ฿1,000"). I typed 1500 and saved. 
- Strange: the shop top banner already said "ส่งฟรีเมื่อซื้อครบ ฿1,500" before I touched anything, while the toggle was off ("ปิดไว้ตามค่าเริ่มต้น"). So the storefront promised free shipping that the settings didn't offer. That's a mismatch that could lose me margin or confuse buyers.
- Not offered: a free shipping threshold only for certain zones (I'd not give free shipping to islands) and an option to exclude heavy items.

**Overall feeling:** the payment-handling and delivery screens are clear and calm, better than Shopify's Thai payments that put me off. Trust issues: the leftover "Rin Skin" account name, the mug photo for a candle, and the free-shipping banner that wasn't in my settings.

**Screenshots**

![Order #1001 detail: paid via PromptPay QR, next step 'mark as shipped', checkout counter note](img/nat/pay-deliver-1.jpg)
*Order #1001 detail: paid via PromptPay QR, next step 'mark as shipped', checkout counter note*

![Bank transfer order #1003 at 'check slip' with view slip / mark paid buttons; account name shown is Rin Skin](img/nat/pay-deliver-2.jpg)
*Bank transfer order #1003 at 'check slip' with view slip / mark paid buttons; account name shown is Rin Skin*

![COD order #1004: ready LINE confirmation message, buyer confirmed / no reply / fake order buttons](img/nat/pay-deliver-3.jpg)
*COD order #1004: ready LINE confirmation message, buyer confirmed / no reply / fake order buttons*

**Interview**

**Q:** Think back to the order you marked as paid by bank transfer. How would you normally check that the money really arrived, and how long does that take you today?

**Nat:** Maybe, if the slip matches. Today I open the K PLUS app on my phone, look for the amount and the time, then compare with the slip the buyer sent in LINE or IG. It's about 1-2 minutes per order, but it adds up with around 180 orders a month, and I do it in batches at night. Here I just pressed 'ระบุว่าชำระแล้ว' on trust, which is the same eyeballing I do now. I'd like the amount matched automatically.

**Q:** How do your buyers pay you now (PromptPay, transfer, card, COD), and roughly what share is each?

**Nat:** PromptPay QR and bank transfer are the bulk, maybe 55% PromptPay and 25% transfer from IG and LINE buyers, with the slip. The rest, about 20%, is Shopee checkout. Card is basically zero because I can't take it, though a few foreign buyers ask. COD is almost never, maybe one or two orders a month, since candles and ceramics are not COD-type items.

**Q:** On the bank transfer screen the account name said "Rin Skin". What did you think when you saw it, and what would you expect your buyer to do?

**Nat:** Honestly, I thought it was sloppy, leftover demo data. A real buyer sees a different business name than my shop 'Noon Home' and thinks it's a scam, or stops and DMs me 'is this the right account?'. They'd probably abandon or ask for confirmation, which is exactly the DM back-and-forth I'm trying to avoid. It should pull my own account name or be blank until I enter it.

**Q:** In Settings, where did you expect to see which bank account the QR money goes to? What did you look for there, and what did you want to know about fees?

**Nat:** Right on the Omise card in Settings > การชำระเงิน: connected account, the bank and last digits it settles to, and how many days until payout. I looked for fees too, like per-transaction percent for PromptPay and for cards, because card fees eat my margin on ฿690 orders. None of it was there, only 'เปิดอยู่'. I'd want a link to Omise's fee page at least.

**Q:** The guide for people without a payment account mentioned an ID card and bank book. What would you need to open an account as a brand that is not a registered company?

**Nat:** No, I'm not a registered company, I'm a sole owner selling under a brand name. I'd assume ID card and bank book is enough, but I know Omise tends to ask for business registration, so I'd worry I'd be rejected after waiting days. The guide should say clearly what an individual can do and what needs a company, and what to do if refused, like PromptPay QR by itself. Otherwise I'd just keep using transfer and slips.

**Q:** You set 45/15 and 55/20 for your zones. How did you decide those numbers, and which couriers do you use to get the real cost?

**Nat:** I used what Flash and KEX charge me for 1 kg parcels, about ฿40 to Bangkok and ฿50-55 upcountry, and added a few baht for bubble wrap and tape. I check Flash's rate page and my KEX app invoices, and I round up. It's only a rough match, since heavier ceramic boxes cost more than the per-kg formula, and I'd love a packaging fee line or a box-size option.

**Q:** What did you expect to happen when a buyer is in an area you have turned off, such as the islands? What do you do today for far areas?

**Nat:** I expected a clear message to the buyer like 'we can't ship here, DM us', not silently blocking checkout. Today for islands and far areas I quote by hand in LINE after checking the courier's price, usually ฿100-150, because fragile items on ferry routes are risky. So I'd want 'ask me for a quote' as an option instead of just off.

**Q:** The shop banner already said free shipping over 1,500 before you changed the setting. What did you expect to see, and how do you handle free shipping today (by zone, by item weight)?

**Nat:** I expected the banner to follow the toggle: off means no banner. Seeing it promised something my settings didn't offer felt like a bug that could cost me margin. Today I do free shipping over ฿1,500 manually, only for Bangkok and the main cities, and I skip it for islands and for heavy sets like big vases. So I'd want a threshold per zone and a weight limit.

**Q (follow-up):** You said "Maybe, if the slip matches" and that you pressed 'ระบุว่าชำระแล้ว' on trust. What would you need to see on this screen to confirm the money arrived without opening K PLUS, and what would make you not trust it?

**Nat:** I'd want the order amount next to the amount read off the slip, plus the transfer time and the last digits of the sender's account, with a green "matches" tick when they agree. A bank-connected check would be better still, but I know that's hard for a small tool. I would not trust it if the slip is only an image I eyeball, or if the account name on screen is wrong like "Rin Skin". Then I'd open K PLUS anyway and the screen saves me nothing.

**Q (follow-up):** You mentioned you know Omise tends to ask for business registration. Tell me about the last time you tried to open a payment account (Omise, Stripe or anything else). What happened, and what made you stop or keep going?

**Nat:** When I tried the Shopify trial, I got to the payments step and it asked for a Thai company registration number and a business bank account. I only have my ID card and a personal Kasikorn account, so I stopped there. I never got as far as Omise. I read that they want documents and a review period of a few days, and I didn't want to wait for a rejection. This was last year, I think (guess). That's why I stayed with PromptPay QR and slips.

**Q (follow-up):** A few foreign buyers ask to pay by card. Tell me about the last time that happened: what did you do, what did the buyer do, and would you switch card on here knowing the fees come out of your margin?

**Nat:** Last month a buyer from Singapore DMed on Instagram wanting to buy two candle sets as a gift. I said sorry, no card, and sent my PromptPay QR, but she couldn't use it from abroad. She went quiet and I lost about ฿1,400. Maybe, if the fee is shown clearly. I'd switch card on, but only for foreign buyers or orders above a set amount, since card fees on a ฿690 order hurt. I'd want the fee percent visible before I turn it on, and a way to add it to the price.

**Q (follow-up):** You said you'd switch card on only for foreign buyers or orders above a set amount. Walk me through how you'd expect that to work for a buyer at checkout, and what you'd want to see before turning it on.

**Nat:** Maybe, if the rules are simple. At checkout a Thai buyer would see PromptPay QR and transfer first, and card would only appear if the delivery country is not Thailand or the cart is over something like ฿1,500. Like my Singapore buyer last month: she picks her country, card shows up, done, no DM. Before turning it on I'd want the fee percent in plain numbers, an option to add a card surcharge to the price, and a preview of what the buyer sees.

**Q (follow-up):** When you said you stopped at the Shopify payments step because it asked for a company registration number, what would have kept you going? What would you have needed to see on that screen?

**Nat:** I'd have kept going if the screen said 'individual / sole owner' was an option, with a short list: ID card, personal bank book, nothing more. I stopped because it looked like only companies were allowed and I didn't want to waste a weekend to get rejected. A skip button like 'start now with PromptPay and transfer, connect card later' would have kept me in the setup. That was in the Shopify trial, last year I think (guess).

**Q (follow-up):** For islands and far areas you quote ฿100-150 by hand in LINE today. If checkout showed 'ask me for a quote' to the buyer, what would you expect to happen next, on your side and the buyer's?

**Nat:** Yes, that works for me. The buyer taps 'ask for a quote', and I get a notification in LINE with the cart and address already filled in, so I don't ask 'what do you want to buy?' again. I reply with the shipping price, say ฿120, and the buyer gets a payment link for the total. Today that's about 3-4 messages per island order and a few per month, so if it all lands in one order record I'm happy.

**Q (follow-up):** In Orders there was a chat order (#1002) with payment shown as "ยังไม่ได้เลือก". What did you expect that to mean, and what would you do next with that order today?

**Nat:** I expected it to mean the buyer came from chat and hasn't picked how to pay yet, so nobody has paid. Today I'd send my PromptPay QR in LINE or IG and wait for the slip, then check K PLUS. I'd want a button on that row like 'send payment link' so I'm not typing it by hand, otherwise it just sits there and I forget it.

**Q (follow-up):** You noticed "นับแล้ว / ยังไม่นับ" next to each order. What did you think it meant for you, and did it change how you felt about the order?

**Nat:** Maybe, if it's a billing thing. I guessed it was counting toward my monthly plan, and the detail card confirmed it. It did change my feeling a bit: seeing 'ยังไม่นับ' on a real order made me wonder if I'm being charged or not, and it's the platform's worry, not mine, so I'd hide it from the main list. Show it in billing, not next to my customer's name.

**Q (follow-up):** Tell me about the last time a heavy ceramic box cost you more to ship than you charged the buyer. What happened, and what did you do about it?

**Nat:** About two months ago a buyer in Chiang Mai ordered a set of 4 ceramic cups and a big vase, around 4 kg boxed, and Flash charged me about ฿130 while the buyer paid ฿55 on my flat rate (guess on exact numbers). I ate the difference, about ฿75, because it was already shipped. Since then I quote heavy sets by hand in LINE, which is exactly why I want a weight limit or a packaging fee in the rates, a few orders a month.

**Prototype bugs seen**
- Bank transfer account name shows 'Rin Skin' (leftover demo data from another store) on the buyer payment page, in the slip preview and in Settings > Payments, while the store is Noon Home.
- Storefront top banner said 'free shipping over 1,500' while the delivery setting for free shipping was off and the default threshold suggested 1,000; the banner and setting are out of sync.
- Product 'เทียนหอมกลิ่นไม้ซีดาร์' (candle) shows a mug photo on the product page and order summaries.
- Postcode 10400 auto-filled the district as 'เขตวัฒนา' instead of Phaya Thai (postcode to district mapping looks wrong); the order address then shows the auto-filled district rather than what I typed.
- Checkout validation error appears but does not scroll to or name the missing address field (required address textarea sits far from the message).
- Delivery page example text ('พัสดุ 1.5 กก. ... ฿60') is not obviously tied to the rates entered and does not match 40 + 10 for the default zone.
- Product page says 'ยังไม่มีรายละเอียดสินค้า' (no product details) for a product in a published store; placeholder text visible to buyers.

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
| [Plans + pricing] Find out how many orders you can take for free this month. | done | Found 'ลูกค้า 3 of 15 checkouts' card immediately, with reset date. Matches the orders list. Word 'checkout' is unfamiliar; 15 is too few for 180 orders a month. |
| [Plans + pricing] Find out what happens when you go over that. | done | Found the free-card note (store keeps taking orders, QR matching stops) and a tiny grey overage line (฿3 each, capped at next plan). Needed two reads; wants a worked example. Liked 'no cut of sales'. |
| [Plans + pricing] Pick the plan you would choose for your shop. | done | Chose Starter first (badge off, own domain, auto-matching), likely Pro if premium templates are good. Had to do overage maths herself since 180 orders is just over Starter's 150 and Starter plus overage (about 480) is cheaper than Pro; no calculator or recommendation. Price reaction only, not counted as M3. |
| [Trust] Look at your store as a buyer who has never heard of you. Decide if you would pay. | done-with-hint | The dashboard 'View store' link showed nothing in this browser (likely opens a new tab); used the editor's Preview instead. Verdict: maybe for a low-price item if arriving from Instagram, not from a cold link. Illustrated hero looks fake, FAQ repeated twice, two near-identical candle products, no reviews, return policy or company details. |
| [Trust] Find out who holds the buyers' money. | done-with-hint | Not visible to buyers. Found on Settings > Payments: 'Buyers pay directly into your account. We do not hold your money.' Clear but buried; 'I don't have an account' is ambiguous. Wrong bank account holder name (Rin Skin) is still there. |

**Think-aloud**

Setup was done by the interviewer: orders page, then the plan page, in Thai at 1440px.

**Task 1: how many free orders this month**
- I see a big card, "3 of 15 checkouts this month". Fast. A progress bar and "resets 1 Jan 2570" sit under it.
- "Checkout" is not a word I use. I say "order". But the orders list shows 3 counted and 1 "not counted" (the chat order #1002), so the numbers match what I did earlier. That is reassuring.
- Fine: 15 free. 15 a month is tiny for me, because I do about 180 a month. The free tier is a demo, not a plan.

**Task 2: what happens when you go over**
- The line under the free card says: over 15, the store still takes orders, but QR payments are no longer matched automatically.
- Under the tiers there is a small grey line about overage: ฿3 per extra checkout, capped at the next plan's price. It is in tiny grey text and reads like legal footnotes. I had to re-read it twice.
- It is not clear to me whether "ไม่เกินราคาแพ็กเกจถัดไป" means I would never pay more than the next plan. I think so. A small example ("Starter, 170 orders = ฿390 + 20×฿3 = ฿450") would help.
- Good: nothing is blocked, and no cut of sales ("เราไม่หักเปอร์เซ็นต์"). I like that line. It is my answer to the Shopee fee problem.
- Slightly worrying: "QR won't be matched automatically" at the free limit. That is exactly the feature I want, so the free plan quietly pushes me to pay. Honest, though.

**Task 3: pick a plan**
- At about 180 orders a month I am over Starter's 150, so Pro at ฿890 for 600. But Starter with overage is ฿390 + 30×฿3 = ฿480, so Starter is cheaper for me today. Nothing on screen tells me this, so I did the maths myself. A calculator or "recommended for you" would help.
- Pro adds premium templates, 3 team seats and discount codes. I care about premium templates (brand look) and discount codes, so I would lean Pro if the templates are really different. I am not sure what "premium templates" means here. Show me them before I pay.
- Starter has "your own domain, no badge". I want no "Built with" badge for my brand. That is the real reason to leave Free.
- For my tools: I pay about ฿1,200 a month already (Canva, Lightroom, LINE OA). ฿390 to ฿890 is in the range I know. I would pay ฿390 without much thought, ฿890 only if the store converts. I would take the monthly toggle at first and try the annual one later ("free 2 months" is good, but I want to see it work first).
- Not shown: how I pay (it says a PromptPay invoice by LINE each month, fine), and what happens if I forget. The Demo box is for the interviewer, so I leave it alone.
- Pick: Starter at first (cheapest that removes the badge and gives a domain and auto-matching), then Pro if the templates are good. Upgrade buttons exist, I did not click them.
- Plan name oddity: the Free card says "current plan" and the Starter card also seems to show "current plan" text in the page text. The button is only disabled on Free. Minor, probably an accessibility label.

**Task 4: look at the store as a stranger**
- The "ดูร้าน" (View store) button did nothing visible for me. It probably opens a new tab I cannot see. I went to the editor and used "ดูตัวอย่าง" (Preview) instead. This is a flow flaw: a seller who clicks View store from the dashboard and sees nothing will think it is broken.
- First impression of the preview, with my designer eyes:
  - Sage-green hero, big Thai headline "ของใช้สงบใจสำหรับบ้านคุณ" (calm things for your home), nice. The Thai type is clean and the line height is good. This was my big fear, so a point for them.
  - The hero image is an illustration of candles and vases, not a real photo. A stranger will read that as stock or fake. Today my Instagram is real photos, so I would swap them at once.
  - The announcement bar "free shipping over ฿1,500" is exactly what I want.
- Trust cues I see: the "Our story" block, "we visit every workshop ourselves" copy, FAQ about fragile shipping (bubble wrap, double box), COD answer, LINE contact "@noonhome" and "reply within an hour", "gift wrapping and card, free" (nice, I wanted a gift note), payment methods in the footer.
- Problems I see:
  - The FAQ appears twice on the page. It looks sloppy.
  - There are two nearly identical candle products ("Cedar Noir ฿590" and "cedar candle ฿390"). Looks like leftover demo data.
  - I see no real photos of products at first screen, no reviews, no address, no company name or tax ID, no return policy. A cold buyer wants some of these. On Shopee they have ratings and the platform guarantee; here they have nothing but my word.
  - Footer says "Built with ProSeller" (the free plan badge), fine, but it makes me look small.
  - The footer lists "Credit/debit card" as a payment method, but I never connected card in my head. On the settings page card is "automatic". OK, that is consistent.
- Would I pay as a stranger? Maybe, for a low-price candle ฿390 if I came from Instagram and already trusted the account. From a cold link, no. I would want real photos, reviews or an Instagram link, and a clear delivery and return line. Trust here comes from my IG, not from the store.

**Task 5: who holds the buyers' money**
- I did not find this on the store page. A buyer cannot see it.
- As the seller, I looked in the dashboard: Settings > Payments. At the top: "Buyers pay directly into your account. We do not hold your money." That is a clear sentence and what I wanted. Below, I connect my own gateway (Omise is on, Stripe, Pay Solutions not set up). Bank transfer goes to my bank account and I check the slip.
- So the answer is: me, via my own Omise account or my bank. But it took me several clicks, and the sentence is only on the Payments page. Also the "I don't have an account" link is unclear: does that mean I cannot sell by QR until I sign up with Omise? That is a hurdle I know from Shopify (confusing Thai payments).
- Also noticed: the bank account shown is "Kasikorn 123-4-56789-0 Rin Skin", a different business name than mine ("Noon Home"). A buyer would see it and wonder. Already noted in an earlier block.
- Something I would want: a short line on the plan page near "QR auto-matched" saying money goes straight to me, so it ties the fee to value.

**Wrap-up question: "If you could change one thing about this, what would it be?"**
- My one thing: make the store feel like mine, not a demo. Real photo slots and a way to bring my Instagram photos in, cleaned duplicate blocks, and a real trust section (reviews, return policy, my brand name). Second place: a plan calculator that shows me what I would pay for 180 orders.
- Exact words: "Give me a plan picker that says 'for 180 orders you pay this', and let my store look like my brand with my own photos, not a template with leftover sample stuff. If it looks generic, I will not put it in my bio."

**Screenshots**

![Plan page: four tiers in baht, 3 of 15 free checkouts counter, tiny grey overage line under the tiers](img/nat/plans-trust-1.jpg)
*Plan page: four tiers in baht, 3 of 15 free checkouts counter, tiny grey overage line under the tiers*

![After clicking 'View store' from the plan page: nothing visible changed (link opens a new tab the tester cannot see)](img/nat/plans-trust-2.jpg)
*After clicking 'View store' from the plan page: nothing visible changed (link opens a new tab the tester cannot see)*

![Editor at 1440px with the phone canvas: green hero with an illustrated candle image, free-shipping bar, onboarding checklist](img/nat/plans-trust-3.jpg)
*Editor at 1440px with the phone canvas: green hero with an illustrated candle image, free-shipping bar, onboarding checklist*

**Interview**

**Q:** In your own words, what is a "checkout" here? Which of your orders would count as one, and which would not?

**Nat:** Maybe, if I read it right: I'd say a checkout is just an order that got confirmed through the store. I say "order", so the word is a bit foreign to me. From the orders list, my 3 web orders counted and the chat order #1002 showed "not counted", so I guess chat-only orders that I record by hand are free. I'd want that stated in one plain line, not inferred from a list.

**Q:** You said 15 a month is tiny for you. What did you expect to happen when you reach 15, and what did you take from the note under the Free card?

**Nat:** I expected the store to just stop taking orders or ask me to upgrade, like Shopify trials do. The note says the store keeps taking orders but QR payments stop being matched automatically. That's honest, but it's also the exact feature I want, so Free quietly pushes me to pay. With about 180 orders a month, Free is a demo for me, not a plan.

**Q:** You read the small grey line about extra checkouts twice. What do you think it says you would pay, and why did you have to re-read it?

**Nat:** I think it says every order over my plan costs ฿3, and I'd never pay more than the next plan's price. I re-read it because it's tiny grey text, like a legal footnote, and the Thai phrase about the "next plan's price" is ambiguous. A worked example would fix it, like "Starter, 170 orders = ฿390 + 20×฿3 = ฿450".

**Q:** You worked out the cost for about 180 orders yourself. What would you have expected the page to show you, and how do you work out costs like this today?

**Nat:** I expected a small calculator: type 180 orders, get "you pay ฿480 on Starter, ฿890 on Pro" and a recommended plan. Instead I did ฿390 + 30×฿3 myself and found Starter is cheaper than Pro for me right now. Today I do this in my head or in a Google Sheet when I compare Shopee fees against my own LINE and PromptPay orders. As a designer I'd say the page should do the maths for me.

**Q:** Which seller apps or tools do you pay for today, and how much a month in total? What do you compare this price to?

**Nat:** I pay for Canva Pro, Lightroom and LINE OA, about ฿1,200 a month in total. I also know Thai store tools like LnwShop cost ฿390–890 a month, and I once tried a Shopify trial and quit. So ฿390 is in the range I know and I'd pay it without much thought. ฿890 only if the store actually converts Instagram buyers.

**Q:** At what monthly price would this feel too expensive to consider? And so cheap that you would doubt it?

**Nat:** Too expensive: above about ฿1,000 a month for a store that is still new and gets no traffic beyond my Instagram, I'd say แพง and stay on LINE. Too cheap: under about ฿150 I'd doubt it, because I'd wonder about payments, support and whether it will still exist next year. ฿390 feels like a fair, serious price. This is a guess from my own tool budget, not a hard rule.

**Q:** Looking at the store as a buyer who has never heard of you, what would stop you from paying? What would make you trust it more?

**Nat:** Maybe, if I came from Instagram and already trusted the account, for a ฿390 candle. From a cold link, No. The hero is an illustration, not real photos, so it reads as stock or fake. I see no reviews, no company name or address, no return policy, a duplicated FAQ and two near-identical candle products, plus a "Built with ProSeller" badge that makes me look small. I'd trust it more with real photos, my Instagram link, reviews, a clear return and delivery line, and my brand name and details.

**Q:** Who do you think holds the money when a buyer pays here? What made you think so, and where would you have expected to see it said?

**Nat:** I think I hold it: it goes straight into my own Omise account or my bank. I know that because Settings > Payments says "Buyers pay directly into your account. We do not hold your money." But it took several clicks and it's only on that page. I'd expect that line on the plan page next to "QR auto-matched", because it ties the fee to value. I also don't know if "I don't have an account" means I can't sell by QR until I sign up with Omise, and that's the Shopify-style confusion I hate.

**Q:** What was the most confusing moment today, including when "View store" seemed to do nothing, and what did you expect to happen?

**Nat:** The "ดูร้าน" (View store) button doing nothing visible was the worst. I expected my store to open, probably in a new tab, and instead I saw nothing and thought it was broken, so I went to the editor's Preview. A close second was the bank account holder "Rin Skin" showing for my shop "Noon Home", which looked like leftover demo data a real buyer would question. My one fix would be to make the store feel like mine with my own photos and no sample leftovers.

**Q (follow-up):** You said the dashboard View store button did nothing and you went to Preview instead. Walk me through what you clicked and what you expected to see next. How do you check your own store today (for example on Shopee or Instagram)?

**Nat:** I clicked "ดูร้าน" in the dashboard once, then again, and the screen stayed the same. I expected my store to open in a new tab, like "View shop" in Shopify, and nothing told me it had. So I went to the editor and hit "ดูตัวอย่าง" (Preview) instead. Today I check my Shopee shop on my iPhone in the app as a buyer would, and my Instagram profile on the phone too, about once a day. I also open my shop link in a private window on the MacBook before I post, to see what a stranger sees.

**Q (follow-up):** You said you would trust the store more with reviews, a return policy and your brand details. Which one of those would you add first, and what do you do today to make a new Instagram customer feel safe paying you?

**Nat:** Reviews first, but real ones. On Shopee they come with the platform, here I'd have to bring my own. Honestly I'd start with my Instagram link and real photos, then the return line. Today I make a new IG customer feel safe by sending a LINE OA link, showing past parcel photos and customer screenshots in my story highlights, and sending the tracking number as soon as I ship. About 18k followers helps; most buyers already trust the account before they DM.

**Q (follow-up):** You said the free plan quietly pushes you to pay because QR matching stops after 15 checkouts. How did you feel about that: fair or pushy? What would you have expected the page to say instead?

**Nat:** Maybe, if... fair, but a little pushy. It's honest, they tell me, and the store still takes orders, which I like. But it's the exact feature I came for, so it feels like a trial that ends right when it becomes useful. I'd expect the page to say it plainly: "Free is for trying. After 15 orders, QR matching pauses. Starter ฿390 keeps it on." And put a worked example next to it, so I don't feel I'm reading a footnote trap.

**Q (follow-up):** You said Free feels like a trial that ends when it becomes useful. Tell me about a time another tool did that to you. What did you do?

**Nat:** Yes. Canva Pro was like that: I used the free version for months, then the Brand Kit and background remover I needed for client work were locked, right when I relied on them. I grumbled, paid the monthly plan (about ฿400) and have kept it ever since, because switching cost more than paying. With the Shopify trial I did the opposite: I stopped when Thai payments got confusing and never went back.

**Q (follow-up):** You mentioned making your store feel like yours with real photos. Walk me through how you would bring your Instagram photos in today, and where you would expect to do it here.

**Nat:** Today I keep my edited originals from Lightroom in folders on the MacBook, export JPGs, and post from the phone to Instagram. Instagram's own download is low-res, so I would never pull photos from there. Here I would expect to drag a folder from the laptop onto the hero and product image slots in the editor, with a crop preview. A Lightroom-style bulk upload for products would be ideal. A 'connect Instagram' import would be a nice extra, but only if it kept full quality.

**Q (follow-up):** You said you would add reviews first, but real ones. What would count as real to a cold buyer, and where would you expect them to appear on the store page?

**Nat:** Real means a name or handle, a date, and ideally a photo of the product at the buyer's home, not a row of five-star one-liners. I already have screenshots of customer LINE messages and parcel photos saved in my Instagram story highlights, so I would paste those in. I would expect a reviews strip right under the product grid, plus a small star line and a few quotes on each product page near the price and the Buy button. Not buried at the bottom next to the duplicated FAQ.

**Q (follow-up):** You said Starter plus overage at about ฿480 is cheaper than Pro for you. Knowing that, would you still lean toward Pro for the premium templates and discount codes, and what would you need to see to decide?

**Nat:** Maybe, if the premium templates are really different. I'd start on Starter at about ฿480 and only move to Pro (฿890) after I can open the premium templates and see they look like my brand, not recolored versions of the same layout. Discount codes I'd use for my Instagram story promos, maybe once or twice a month, so on their own they don't justify the extra ฿410. I'd want a preview of the premium templates before paying.

**Q (follow-up):** You said the dashboard and Settings page did not make it clear who holds the buyers' money, and that 'I don't have an account' worried you. What did you think would happen if you had no Omise account yet, and what would you do next?

**Nat:** I assumed I couldn't sell by QR until I signed up with Omise, which is the Shopify-style detour I quit over last time. In the meantime I'd fall back on bank transfer with slips, exactly what I do now on LINE with PromptPay and K PLUS, and put the Omise sign-up off until the store proves itself. I'd want that link to say plainly: no account yet? You can still sell by bank transfer today.

**Q (follow-up):** You said you would not put the store in your bio if it looks generic. Which one or two things, if changed, would make you willing to put the link in your bio today?

**Nat:** First, my own real product photos in the hero and the grid, dragged in from my Lightroom folders, instead of the illustration. Second, clean out the sample leftovers: the duplicate FAQ, the two near-identical candles, and the wrong bank account name (Rin Skin instead of Noon Home). With those done, plus my Instagram link and a short return line, I'd put it in my bio the same day, since my 18k followers already trust the account.

**Prototype bugs seen**
- Dashboard 'View store' (ดูร้าน) link: clicking it from the plan page and the home page left the tester on the same page with nothing visible; it seems to open a new tab with no sign of it.
- Store preview shows the FAQ block twice (two FAQ sections, with slightly different questions).
- Sample products still on the store: two near-identical cedar candles (Cedar Noir ฿590 and cedar candle ฿390), looks like leftover demo data.
- Bank transfer account holder in Settings > Payments reads 'Rin Skin', not the shop name Noon Home (leftover sample data).
- Plan page text lists a 'current plan' label on the Starter card as well as on Free (only the Free button is disabled), which may be an accessibility-label mix-up.
- Overage rule is in tiny grey text under the tiers and is hard to parse; 'Starter max ฿890' wording is unclear.

<!-- block:plans-trust done -->
