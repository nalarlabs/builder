# Loud Frame

**In one line:** a bold shop for one hero product, with a thick bright frame, giant black letters and the product standing in the middle.

This page is for people. `design.json` has the same information for the search box.

**Status:** a layout study. It is still too close to the site we learned from to be sold as a template.

## What it sells
- Shown here: one bottled drink, plus a few goods (T-shirt, mug, plates, cloth).
- Also fits: bottled coffee, syrup, hot sauce, olive oil, perfume, candles, one hero skincare product, a small streetwear drop.
- Does not fit: shops with more than about 20 products, discount shops, shops with weak photos.

## Character
- A confident friend who throws good dinner parties.
- Bold, playful, graphic, a little strange.
- Not cute, not soft, not corporate.

## Feeling
- Awake, curious, a bit cheeky.
- Like a poster or a record sleeve.

## Tone of voice
- Short, dry and warm. Say one true thing and stop.
- Do: short sentences, plain facts, a small joke now and then.
- Do not: big claims, exclamation marks, words like "premium".
- Example: "It is dry where you expect sweet, and light where you expect heavy."

## Shape
- Square corners everywhere.
- A thick frame around the whole screen.
- Three equal columns with thin lines between them.
- A cube is the brand's object. It is the bottle cap, and it turns while you scroll.

## Colours
| Name | Colour | Where |
|---|---|---|
| primary | `#0daf1e` | frame, menu, footer, cube, bottle cap |
| accent | `#e3ddc2` | small tags |
| background | `#faf6e6` | page |
| text | `#101010` | text, black buttons |
| sale | `#b3261e` | errors |

- These are the same 5 names our 24 store templates use, so any of those palettes works here.
- To change: `palettes` in `site.js`, or pick one in the viewer. 5 palettes made for this look, plus the shared ones.
- If a chosen colour is hard to read, the page picks a clearer one by itself.
- The caps and cubes in the photos change colour too.

## Letters
- Headlines: Archivo, narrow, heavy, all capitals.
- Reading text: Libre Baskerville.
- Small labels: Sometype Mono, like a receipt.
- For a Thai shop: Archivo and Sometype Mono have no Thai letters. Choose Thai fonts first.

## Movement
- Headlines stick to the bottom of the screen, then settle.
- The bottle stays in the middle while the story moves past it.
- It all stops for people who turned motion off on their device.

## Selling: how the pages change with the product
| Selling | What the page must ask or show |
|---|---|
| Drink or food (built) | Taste, how to serve, packs. Age check for alcohol. |
| Fashion (built) | Size first, size guide, how to swap a size. |
| Homeware (built) | Real measurements, care, what if it breaks. |
| Beauty (not built) | Shade or skin type, ingredients, how to use. |
| Digital product (not built) | What is inside, file type, preview. No address, no delivery fee. Download link after paying. |
| Service (not built) | What happens, how long, who does it. A date and time in place of delivery. |

Change the products in `site.js`. The age question appears only when the cart has a product with `minAge`.

## People might type
- "I sell one drink in a beautiful bottle and I want the website to feel like a poster"
- "Something loud with a thick green border and really big black letters"
- "Website untuk minuman botol, hurufnya besar, warnanya berani"
- "อยากได้เว็บขายเครื่องดื่ม ตัวหนังสือใหญ่ ๆ สีสด ดูเท่"

## Make it your own
- Colours, 3 letter sets, section layouts, order, hiding, words and photos all change through the shared kit.
- `site.js`: everything the owner can change. `site-ui.js`: motion, cart, checkout. `build.py`: writes the pages.
- `act.html?do=visit` (also `reserve`, `preorder`, `event`, `trade`, `notify`): request pages in three columns, like the bottle page.
- If an owner swaps a photo, the painted cube on it is switched off.
