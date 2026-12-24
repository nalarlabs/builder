# Pages, product photos and colours at sign-up

Approved by the founder on 2026-12-24 ("Build all three, then deploy").

## Why
Test feedback on the online editor: sellers could not add a page, could not give photos at the start, and were never asked which colours they like.

## What a seller gets
1. **Sign-up, products:** "Add photos" takes up to 10 at once. Each photo is one product; the seller types name and price. Skip stays.
2. **Sign-up, colours (new last question):** 8 ready-made palettes or "Choose for me", with a small store that follows each tap, with their own name and photos. The looks after it wear the chosen colours.
3. **Pages (editor):** "Add page" shows suggestions for what they sell, then pages for every shop, then a blank one. Rename, duplicate, hide, delete, and "show in the menu".

## Rules
- A page is a name plus normal sections. The top and bottom of the store are shared with Home.
- Starter text makes no promises: the seller's rules are empty with a hint. A page with nothing written yet never goes live, and the editor says so.
- Changes are a draft until Publish. Hidden pages never leave the draft.
- Address: `/pages/<name>`, made once from the name, so a rename never breaks a shared link.
- At most 20 pages. Phones edit pages but do not add, copy or delete them (decision 2026-12-19).

## Ways considered
- **Pages from the same sections (chosen):** editing, layouts and translations work at once.
- A simple text page: quicker, but a second kind of editor to learn.
- One long home page with links: nothing to build, but no page to share for "size guide".
- Photos before the store exists: kept in the browser and sent once the store is made (chosen), so no photo of a person who never finishes reaches us.

## Not now
Search text per page, links from a button to a page, moving pages in the menu, pages from outside designers.
