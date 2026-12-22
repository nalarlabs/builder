# Template framework

2026-12-22. Built from [the layout study](layout-study/patterns.md) (92 shops). All layouts and templates are our own designs.

**A template = a style (colours, fonts, corners, photo shape, spacing) + one layout per section + a section order.**
A seller can change the layout of one section and keep everything else.

- See them: `#/lab` in the prototype. Data: [themes/](themes/), one file per template.
- Layout list in code: `prototype/src/storefront/layouts.ts`.

## Rules for every layout
1. **Works with an ordinary phone photo.** Words never sit on a bare photo: they get a solid or strongly darkened ground.
2. **A missing photo never leaves a hole.** Products and categories show a soft tile in the shop's colour with the first letter of the name. A hero or story without a photo becomes its words-only version.
3. **A missing text shows nothing to buyers.** In the editor it shows a grey hint of what to write.
4. **Long names wrap.** Product names stop at 2 lines on cards and show in full on the product page.
5. **1 product looks planned:** one big card, not a grid with gaps.
6. **Phone first:** one column, buttons at least 44px high, nothing scrolls sideways except rows made for swiping.
7. **Readable colours:** 4.5 to 1 for text and buttons, 3 to 1 for borders. Checked by a test for every template.
8. **No promises and no fake reviews** in sample text.

"Text" below is the length that still looks good. Longer text works, it just gets taller.

## Hero (6)
```
┌─────┬──────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐
│words│photo │ │   photo    │ │ words ▛▀▀▜ │ │ words      │ │ BIG WORDS  │ │ words  ◯   │
│[Buy]│      │ │▓words [Buy]│ │ [Buy] ▙▄▄▟ │ │ ▯  ▯  ▯  ▯ │ │ [Buy] small│ │ [Buy] price│
└─────┴──────┘ └────────────┘ └────────────┘ └────────────┘ └────────────┘ └────────────┘
    half           cover          frame          shelf          words         spotlight
```
| Layout | Needs | No photo | Text | Phone |
|---|---|---|---|---|
| Half (`half`) | Heading, photo | Words only | Heading 45, line 90 | Photo first, words below on the colour block |
| Cover (`cover`) | Heading, photo | Words only | Heading 40, line 80 | Tall photo, words at the bottom on a dark ground |
| Frame (`frame`) | Heading, photo | Words only | Heading 45, line 90 | Photo in its frame, words below |
| Shelf (`shelf`) | Heading, 2 or more products | Letter tiles; with 1 product or none, words only | Heading 45, line 90 | Words, then a swipe row of products |
| Words (`words`) | Heading | Not needed (small photo is optional) | Heading 35 | Letters get smaller for long words |
| Spotlight (`product-spotlight`) | One product | Words only | Heading 40 | Product circle first, then words and price |

## Product grid (6)
```
▯▯▯▯    ▭▭▭    ▯▯▯→   ███▯▯   ▫ name  price ○
▯▯▯▯    ▭▭▭    swipe  ███▯▯   ▫ name  price ○
 even   large           lead       list
```
| Layout | Needs | No photo | Phone |
|---|---|---|---|
| Even (`grid`) | 1 product | Letter tile | 2 across |
| Large (`grid-large`) | 1 product | Letter tile | 1 across |
| Swipe (`carousel`) | 1 product (3 or more to swipe) | Letter tile | Swipe, next card peeks in |
| Lead (`lead`) | 3 products (with 1 or 2 they share the row) | Letter tile | First one full width, the rest 2 across |
| List (`list`) | 1 product | Letter tile | Rows. **Our own idea**: only 1 shop in the study did it |
| Colour block (`campaign`) | 1 product | Letter tile | Heading on top, products swipe below. Joins two learned patterns (one big item among small ones, swipe row). No template uses it yet: sellers pick it for a sale or a new collection |

## Product card (6): one choice for the whole shop
| Layout | What it looks like | Order button | Text |
|---|---|---|---|
| Plain (`plain`) | Photo, name, price, no border | On the product page | Name 40 |
| Boxed (`boxed`) | Card with a border | Full button | Name 40 |
| Tag (`tag`) | Price on a tag over the photo | Small round button | Name 45 |
| Caption (`caption`) | Name left, price right on one line. Our own version (4 shops) | On the product page | Name 25 |
| Strip (`strip`) | Name and price on a solid strip under the photo | Small round button | Name 35 |
| Centred (`center`) | Everything centred | Full button | Name 40 |

Sale and sold-out badges show only when they are true.

## Featured product (4)
| Layout | What it looks like | No photo | Phone |
|---|---|---|---|
| Side by side (`side-by-side`) | Photo beside details | Letter tile | Photo first |
| Stacked (`stacked`) | Centred, photo above | Letter tile | Same |
| Band (`band`) | Photo stands out of a colour band | Letter tile | Photo breaks the top edge |
| Poster (`poster`) | Very big name, price sticker on the photo | Letter tile | Name first, letters shrink for long names |

## Product page (4): one choice for the whole shop
| Layout | What it looks like | 1 photo | Phone |
|---|---|---|---|
| Beside (`side`) | Big photo, small photos below, details right | No small photos | Photo, small photos, details |
| Photo wall (`wall`) | All photos in a grid | One large photo | Swipe row |
| Sheet (`sheet`) | Details card laid over the photo | Same | Photo edge to edge, details slide over it |
| Centre (`center`) | Name left, photo middle, order right | Same | Name and price first, then the photo |

All four: swipe photos on a phone, folding details, other products below.

## Story (6)
| Layout | What it looks like | No photo | Text | Phone |
|---|---|---|---|---|
| Photo left / right | Photo beside text | Becomes Letter | 300 | Photo first |
| Overlay (`overlay`) | Text card on a wide photo | Becomes Letter | 220 | Card overlaps the photo's lower edge |
| Overlap (`overlap`) | Card hangs over the photo's corner | Becomes Letter | 220 | Same, smaller |
| Window (`window`) | Photo in an arch | Becomes Letter | 300 | Arch in the middle, text below |
| Letter (`letter`) | Words only, signed with the shop name | Made for it | 400 | Same |

## Other sections (2 or 3 each)
| Section | Layouts | If something is missing | Phone |
|---|---|---|---|
| Header | Logo left · logo in the middle · two rows | No logo: shop name as text, long names wrap | Menu button; two rows: links swipe |
| Promo bar | One line · changes by itself | Empty: hidden. Stops when the buyer prefers less motion | Same |
| Categories | Tiles · panels · circles | No photo: first letter | Swipe · rows, half photo half name · small circles |
| Good reasons | Icons in a row · slim bar | 1 point: centred | Rows · swipe |
| Reviews | Cards · one big quote · swipe | **Hidden until the seller adds real ones** | Swipe |
| Questions | Folding list · two columns | Unanswered questions stay hidden | Folding list |
| Chat | Bar · card · floating button | No chat account: hidden | Same |
| Photo gallery | Even · strip · mosaic | Hidden without photos | 2 across · swipe |
| Footer | Columns · simple · centred. Centred is early (4 shops, 3 of them Thai or Indonesian) | Empty links hidden | One column |

## Left out on purpose
- **Header on top of the photo:** 25 shops do it, but only studio photos stay readable.
- **Sliding banners:** normal in Thailand and Indonesia (12 of 21), but they need finished artwork. **Ask sellers in the interviews.**
- **Photos side by side in the hero, and points placed on a photo:** need matching studio photos.
- **Newsletter sign-up, stars, press names:** no real content behind them yet.

<!-- tables:start -->
## The 24 templates
Wave 1 = check and show these 12 first: the calm one of each type (the safest pick) plus 4 that try the boldest ideas.

| Seller type | Template | Mood | Suits | Fonts | Wave |
|---|---|---|---|---|---|
| **Fashion** | Clean Minimal (`clean-minimal-fashion`) | calm | Basics and everyday clothes | Jost + Inter | 1 |
|  | Front Row (`front-row`) | bold | Party looks and statement pieces | Fahkwang + K2D | 1 |
|  | Sunday Market (`sunday-market`) | warm | Many styles, new pieces often | Pridi + Krub | 2 |
| **Streetwear and accessories** | Concrete (`concrete`) | calm | Streetwear and bags with a quiet look | Bai Jamjuree | 1 |
|  | Loud Tee (`loud-tee`) | bold | Printed tees, caps and drops | Kanit | 2 |
|  | Sticker Pack (`sticker-pack`) | playful | Accessories, pins and small gifts | Kodchasan + K2D | 1 |
| **Modest wear** | Modest Elegant (`modest-elegant`) | calm | Hijab, abaya and formal wear | Playfair Display + Mulish | 1 |
|  | Jewel Box (`jewel-box`) | bold | Festive sets and rich colours | Trirong + Krub | 2 |
|  | Pink Sand (`pasir`) | warm | Soft daily hijabs and long dresses | Taviraj + Niramit | 2 |
| **Beauty** | Soft Glow (`soft-glow-beauty`) | calm | Skincare with a few products | Cormorant Garamond + DM Sans | 1 |
|  | Lip Tint (`lip-tint`) | bold | Make-up with many shades | Prompt | 2 |
|  | Jelly (`jelly`) | playful | Soap, scent and self-care gifts | Mali + Krub | 2 |
| **Food and snacks** | Bake List (`bake-list`) | calm | Pre-order cakes and a short menu | Maitree | 1 |
|  | Chilli Jar (`chilli-jar`) | bold | Sauces, snacks and strong flavours | Chonburi + Prompt | 1 |
|  | Warm Kitchen (`warm-kitchen-food`) | warm | Ready meals and everyday snacks | Baloo 2 + Nunito | 2 |
| **Home and living** | Calm Home (`calm-home-living`) | calm | Furniture, linen and tableware | Plus Jakarta Sans | 1 |
|  | Primary Room (`primary-room`) | bold | Colourful pieces and posters | K2D | 2 |
|  | Garden Corner (`garden-corner`) | warm | Plants, pots and candles | Niramit | 2 |
| **Gadgets and electronics** | Clear Desk (`clear-desk`) | calm | Chargers, cables and desk gear | IBM Plex Sans Thai | 1 |
|  | Power Up (`power-up`) | bold | Gaming, audio and lights | Chakra Petch + Bai Jamjuree | 2 |
|  | Phone Charm (`phone-charm`) | playful | Phone cases and cute add-ons | Itim + Krub | 1 |
| **General shops and resellers** | Tidy Shelf (`tidy-shelf`) | calm | A bit of everything, easy to scan | Krub | 1 |
|  | Big Deal (`big-deal`) | bold | Shops that run price drops | Kanit + Sarabun | 2 |
|  | Corner Shop (`corner-shop`) | warm | Neighbourhood shops and refills | Sriracha + Sarabun | 2 |

All fonts are free Google Fonts. A font without Thai letters always has a Thai partner font behind it.

## Section order
| Template | Home page, top to bottom |
|---|---|
| Clean Minimal | promo → header → hero → products → categories → story → reasons → footer |
| Front Row | header → hero → products → categories → story → one product → footer |
| Sunday Market | promo → header → hero → categories → products → story → one product → footer |
| Concrete | header → hero → products → one product → categories → story → footer |
| Loud Tee | promo → header → hero → products → one product → categories → story → footer |
| Sticker Pack | promo → header → hero → products → categories → one product → story → footer |
| Modest Elegant | promo → header → hero → categories → products → story → one product → reasons → footer |
| Jewel Box | promo → header → hero → categories → products → one product → story → reasons → footer |
| Pink Sand | header → hero → story → products → categories → one product → footer |
| Soft Glow | promo → header → hero → reasons → products → one product → story → categories → footer |
| Lip Tint | promo → header → hero → products → one product → categories → story → footer |
| Jelly | header → hero → categories → products → one product → story → footer |
| Bake List | header → hero → story → products → one product → reasons → footer |
| Chilli Jar | promo → header → hero → products → one product → categories → story → reasons → footer |
| Warm Kitchen | promo → header → hero → categories → products → reasons → story → one product → footer |
| Calm Home | promo → header → hero → categories → products → story → one product → reasons → footer |
| Primary Room | header → hero → products → categories → one product → story → reasons → footer |
| Garden Corner | header → hero → products → story → categories → one product → reasons → footer |
| Clear Desk | promo → header → hero → reasons → products → one product → categories → story → footer |
| Power Up | promo → header → hero → products → one product → categories → story → footer |
| Phone Charm | promo → header → hero → products → categories → one product → story → footer |
| Tidy Shelf | header → hero → categories → products → reasons → one product → story → footer |
| Big Deal | promo → header → hero → products → categories → one product → reasons → story → footer |
| Corner Shop | promo → header → hero → products → categories → story → reasons → footer |

Every other section (reviews, questions, photos…) is there but hidden, ready to switch on.

## Comparison: every template differs from every other in at least 4 section layouts
Last column: the most similar other template and how many of these 9 layouts differ. The rule is at least 3. Photo left and photo right count as the same.

| Template | Header | Hero | Categories | Products | Card | One product | Story | Product page | Footer | Closest |
|---|---|---|---|---|---|---|---|---|---|---|
| Clean Minimal | logo-center | half | tiles | grid | plain | side-by-side | image-left | wall | columns | Calm Home: 4 |
| Front Row | logo-left | words | panels | lead | caption | poster | letter | sheet | simple | Loud Tee: 4 |
| Sunday Market | stacked | shelf | circles | grid | tag | stacked | overlap | side | centered | Soft Glow: 5 |
| Concrete | logo-left | frame | tiles | grid-large | caption | band | overlay | wall | columns | Calm Home: 4 |
| Loud Tee | stacked | cover | panels | carousel | strip | poster | letter | sheet | simple | Front Row: 4 |
| Sticker Pack | logo-center | product-spotlight | circles | grid-large | boxed | stacked | window | center | centered | Soft Glow: 4 |
| Modest Elegant | logo-center | cover | tiles | grid-large | center | side-by-side | overlap | wall | centered | Garden Corner: 4 |
| Jewel Box | stacked | half | panels | lead | plain | band | overlay | sheet | columns | Calm Home: 4 |
| Pink Sand | logo-left | frame | circles | carousel | caption | stacked | letter | center | simple | Front Row: 5 |
| Soft Glow | logo-center | product-spotlight | circles | grid | center | side-by-side | window | side | centered | Sticker Pack: 4 |
| Lip Tint | logo-left | half | panels | carousel | tag | poster | image-right | sheet | simple | Front Row: 4 |
| Jelly | stacked | words | circles | lead | boxed | band | overlap | center | columns | Jewel Box: 5 |
| Bake List | logo-center | frame | tiles | list | plain | stacked | letter | side | centered | Corner Shop: 4 |
| Chilli Jar | logo-left | cover | tiles | grid | strip | poster | overlay | sheet | simple | Loud Tee: 4 |
| Warm Kitchen | stacked | shelf | circles | grid-large | boxed | side-by-side | image-right | side | columns | Sunday Market: 5 |
| Calm Home | logo-left | half | tiles | lead | plain | stacked | overlay | wall | columns | Clean Minimal: 4 |
| Primary Room | stacked | frame | panels | grid | strip | band | window | center | simple | Loud Tee: 5 |
| Garden Corner | logo-center | cover | circles | carousel | plain | side-by-side | overlap | side | centered | Modest Elegant: 4 |
| Clear Desk | logo-left | product-spotlight | tiles | grid | boxed | band | image-left | side | columns | Tidy Shelf: 4 |
| Power Up | stacked | half | panels | lead | tag | poster | letter | center | simple | Front Row: 4 |
| Phone Charm | logo-center | shelf | circles | carousel | strip | stacked | window | sheet | centered | Sticker Pack: 4 |
| Tidy Shelf | logo-left | words | tiles | grid | plain | side-by-side | image-right | side | simple | Clean Minimal: 4 |
| Big Deal | stacked | product-spotlight | tiles | carousel | tag | band | image-left | sheet | columns | Clear Desk: 4 |
| Corner Shop | logo-center | frame | panels | list | boxed | stacked | overlap | center | centered | Sticker Pack: 4 |

## Phone sketches

**Fashion**
```
Clean Minimal      Front Row          Sunday Market      
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│▔ promo ▔▔▔▔▔▔│   │Shop      ≡ ⊡ │   │▔ promo ▔▔▔▔▔▔│
│≡   Shop    ⊡ │   │              │   │Shop         ⊡│
│              │   │BIG           │   │link link link│
│▒▒▒▒▒▒▒▒▒▒▒▒▒▒│   │WORDS         │   │              │
│▒▒▒ photo ▒▒▒ │   │[Buy]         │   │Heading       │
│Heading       │   │              │   │[Buy]         │
│[Buy]         │   │┌───────────┐ │   │┌───┐┌───┐┌── │
│              │   │└───────────┘ │   │└───┘└───┘└── │
│┌────┐ ┌────┐ │   │┌────┐ ┌────┐ │   │              │
│└────┘ └────┘ │   │└────┘ └────┘ │   │ ◯  ◯  ◯  ◯   │
│┌────┐ ┌────┐ │   │              │   │              │
│└────┘ └────┘ │   │▒▒▒▒▒▒▒ Name  │   │┌────┐ ┌────┐ │
│              │   │ Name  ▒▒▒▒▒▒▒│   │└────┘ └────┘ │
│┌───┐┌───┐┌── │   │              │   │┌────┐ ┌────┐ │
│└───┘└───┘└── │   │  “Our story  │   │└────┘ └────┘ │
│              │   │    — Shop”   │   │              │
│▒▒▒ photo ▒▒▒ │   │              │   │▒▒▒▒▒▒▒▒▒▒    │
│Our story     │   │BIG NAME      │   │  ┌Our story ┐│
│              │   │▒▒▒▒▒▒▒▒▒ (฿) │   │              │
│✓ · ✓ · ✓     │   │              │   │  ▒▒▒▒▒▒▒▒    │
│              │   │▁ simple ▁▁▁▁▁│   │    [Buy]     │
│▁ columns ▁▁▁▁│   └──────────────┘   │              │
└──────────────┘                      │▁ centered ▁▁▁│
                                      └──────────────┘
```

**Streetwear and accessories**
```
Concrete           Loud Tee           Sticker Pack       
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│Shop      ≡ ⊡ │   │▔ promo ▔▔▔▔▔▔│   │▔ promo ▔▔▔▔▔▔│
│              │   │Shop         ⊡│   │≡   Shop    ⊡ │
│ ┌──────────┐ │   │link link link│   │              │
│ │▒▒photo▒▒▒│ │   │              │   │     ▄▄▄▄     │
│ └──────────┘ │   │▒▒▒ photo ▒▒▒ │   │    ██████    │
│ Heading [Buy]│   │▒▒▒▒▒▒▒▒▒▒▒▒▒▒│   │     ▀▀▀▀     │
│              │   │▓Heading▓▓▓▓▓▓│   │Heading  [Buy]│
│┌───────────┐ │   │▓[Buy]▓▓▓▓▓▓▓▓│   │              │
││           │ │   │              │   │┌───────────┐ │
│└───────────┘ │   │┌──────┐ ┌────│   ││           │ │
│              │   ││      │ │    │   │└───────────┘ │
│▒▒▒▒▒▒▒▒      │   │└──────┘ └────│   │              │
│█▒▒▒▒▒▒▒██████│   │              │   │ ◯  ◯  ◯  ◯   │
│█Name [Buy]███│   │BIG NAME      │   │              │
│              │   │▒▒▒▒▒▒▒▒▒ (฿) │   │  ▒▒▒▒▒▒▒▒    │
│┌───┐┌───┐┌── │   │              │   │    [Buy]     │
│└───┘└───┘└── │   │▒▒▒▒▒▒▒ Name  │   │              │
│              │   │ Name  ▒▒▒▒▒▒▒│   │    ▄▒▒▄      │
│▒▒▒▒▒▒▒▒▒▒▒▒▒▒│   │              │   │    ▒▒▒▒      │
│▒┌Our story ┐▒│   │  “Our story  │   │  Our story   │
│              │   │    — Shop”   │   │              │
│▁ columns ▁▁▁▁│   │              │   │▁ centered ▁▁▁│
└──────────────┘   │▁ simple ▁▁▁▁▁│   └──────────────┘
                   └──────────────┘
```

**Modest wear**
```
Modest Elegant     Jewel Box          Pink Sand          
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│▔ promo ▔▔▔▔▔▔│   │▔ promo ▔▔▔▔▔▔│   │Shop      ≡ ⊡ │
│≡   Shop    ⊡ │   │Shop         ⊡│   │              │
│              │   │link link link│   │ ┌──────────┐ │
│▒▒▒ photo ▒▒▒ │   │              │   │ │▒▒photo▒▒▒│ │
│▒▒▒▒▒▒▒▒▒▒▒▒▒▒│   │▒▒▒▒▒▒▒▒▒▒▒▒▒▒│   │ └──────────┘ │
│▓Heading▓▓▓▓▓▓│   │▒▒▒ photo ▒▒▒ │   │ Heading [Buy]│
│▓[Buy]▓▓▓▓▓▓▓▓│   │Heading       │   │              │
│              │   │[Buy]         │   │  “Our story  │
│┌───┐┌───┐┌── │   │              │   │    — Shop”   │
│└───┘└───┘└── │   │▒▒▒▒▒▒▒ Name  │   │              │
│              │   │ Name  ▒▒▒▒▒▒▒│   │┌──────┐ ┌────│
│┌───────────┐ │   │              │   ││      │ │    │
││           │ │   │┌───────────┐ │   │└──────┘ └────│
│└───────────┘ │   │└───────────┘ │   │              │
│              │   │┌────┐ ┌────┐ │   │ ◯  ◯  ◯  ◯   │
│▒▒▒▒▒▒▒▒▒▒    │   │└────┘ └────┘ │   │              │
│  ┌Our story ┐│   │              │   │  ▒▒▒▒▒▒▒▒    │
│              │   │▒▒▒▒▒▒▒▒      │   │    [Buy]     │
│▒▒ product ▒▒ │   │█▒▒▒▒▒▒▒██████│   │              │
│Name    [Buy] │   │█Name [Buy]███│   │▁ simple ▁▁▁▁▁│
│              │   │              │   └──────────────┘
│✓ · ✓ · ✓     │   │▒▒▒▒▒▒▒▒▒▒▒▒▒▒│
│              │   │▒┌Our story ┐▒│
│▁ centered ▁▁▁│   │              │
└──────────────┘   │✓ · ✓ · ✓     │
                   │              │
                   │▁ columns ▁▁▁▁│
                   └──────────────┘
```

**Beauty**
```
Soft Glow          Lip Tint           Jelly              
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│▔ promo ▔▔▔▔▔▔│   │▔ promo ▔▔▔▔▔▔│   │Shop         ⊡│
│≡   Shop    ⊡ │   │Shop      ≡ ⊡ │   │link link link│
│              │   │              │   │              │
│     ▄▄▄▄     │   │▒▒▒▒▒▒▒▒▒▒▒▒▒▒│   │BIG           │
│    ██████    │   │▒▒▒ photo ▒▒▒ │   │WORDS         │
│     ▀▀▀▀     │   │Heading       │   │[Buy]         │
│Heading  [Buy]│   │[Buy]         │   │              │
│              │   │              │   │ ◯  ◯  ◯  ◯   │
│✓ · ✓ · ✓     │   │┌──────┐ ┌────│   │              │
│              │   ││      │ │    │   │┌───────────┐ │
│┌────┐ ┌────┐ │   │└──────┘ └────│   │└───────────┘ │
│└────┘ └────┘ │   │              │   │┌────┐ ┌────┐ │
│┌────┐ ┌────┐ │   │BIG NAME      │   │└────┘ └────┘ │
│└────┘ └────┘ │   │▒▒▒▒▒▒▒▒▒ (฿) │   │              │
│              │   │              │   │▒▒▒▒▒▒▒▒      │
│▒▒ product ▒▒ │   │▒▒▒▒▒▒▒ Name  │   │█▒▒▒▒▒▒▒██████│
│Name    [Buy] │   │ Name  ▒▒▒▒▒▒▒│   │█Name [Buy]███│
│              │   │              │   │              │
│    ▄▒▒▄      │   │▒▒▒ photo ▒▒▒ │   │▒▒▒▒▒▒▒▒▒▒    │
│    ▒▒▒▒      │   │Our story     │   │  ┌Our story ┐│
│  Our story   │   │              │   │              │
│              │   │▁ simple ▁▁▁▁▁│   │▁ columns ▁▁▁▁│
│ ◯  ◯  ◯  ◯   │   └──────────────┘   └──────────────┘
│              │
│▁ centered ▁▁▁│
└──────────────┘
```

**Food and snacks**
```
Bake List          Chilli Jar         Warm Kitchen       
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│≡   Shop    ⊡ │   │▔ promo ▔▔▔▔▔▔│   │▔ promo ▔▔▔▔▔▔│
│              │   │Shop      ≡ ⊡ │   │Shop         ⊡│
│ ┌──────────┐ │   │              │   │link link link│
│ │▒▒photo▒▒▒│ │   │▒▒▒ photo ▒▒▒ │   │              │
│ └──────────┘ │   │▒▒▒▒▒▒▒▒▒▒▒▒▒▒│   │Heading       │
│ Heading [Buy]│   │▓Heading▓▓▓▓▓▓│   │[Buy]         │
│              │   │▓[Buy]▓▓▓▓▓▓▓▓│   │┌───┐┌───┐┌── │
│  “Our story  │   │              │   │└───┘└───┘└── │
│    — Shop”   │   │┌────┐ ┌────┐ │   │              │
│              │   │└────┘ └────┘ │   │ ◯  ◯  ◯  ◯   │
│▫ name      ○ │   │┌────┐ ┌────┐ │   │              │
│▫ name      ○ │   │└────┘ └────┘ │   │┌───────────┐ │
│▫ name      ○ │   │              │   ││           │ │
│              │   │BIG NAME      │   │└───────────┘ │
│  ▒▒▒▒▒▒▒▒    │   │▒▒▒▒▒▒▒▒▒ (฿) │   │              │
│    [Buy]     │   │              │   │✓ · ✓ · ✓     │
│              │   │┌───┐┌───┐┌── │   │              │
│✓ · ✓ · ✓     │   │└───┘└───┘└── │   │▒▒▒ photo ▒▒▒ │
│              │   │              │   │Our story     │
│▁ centered ▁▁▁│   │▒▒▒▒▒▒▒▒▒▒▒▒▒▒│   │              │
└──────────────┘   │▒┌Our story ┐▒│   │▒▒ product ▒▒ │
                   │              │   │Name    [Buy] │
                   │✓ · ✓ · ✓     │   │              │
                   │              │   │▁ columns ▁▁▁▁│
                   │▁ simple ▁▁▁▁▁│   └──────────────┘
                   └──────────────┘
```

**Home and living**
```
Calm Home          Primary Room       Garden Corner      
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│▔ promo ▔▔▔▔▔▔│   │Shop         ⊡│   │≡   Shop    ⊡ │
│Shop      ≡ ⊡ │   │link link link│   │              │
│              │   │              │   │▒▒▒ photo ▒▒▒ │
│▒▒▒▒▒▒▒▒▒▒▒▒▒▒│   │ ┌──────────┐ │   │▒▒▒▒▒▒▒▒▒▒▒▒▒▒│
│▒▒▒ photo ▒▒▒ │   │ │▒▒photo▒▒▒│ │   │▓Heading▓▓▓▓▓▓│
│Heading       │   │ └──────────┘ │   │▓[Buy]▓▓▓▓▓▓▓▓│
│[Buy]         │   │ Heading [Buy]│   │              │
│              │   │              │   │┌──────┐ ┌────│
│┌───┐┌───┐┌── │   │┌────┐ ┌────┐ │   ││      │ │    │
│└───┘└───┘└── │   │└────┘ └────┘ │   │└──────┘ └────│
│              │   │┌────┐ ┌────┐ │   │              │
│┌───────────┐ │   │└────┘ └────┘ │   │▒▒▒▒▒▒▒▒▒▒    │
│└───────────┘ │   │              │   │  ┌Our story ┐│
│┌────┐ ┌────┐ │   │▒▒▒▒▒▒▒ Name  │   │              │
│└────┘ └────┘ │   │ Name  ▒▒▒▒▒▒▒│   │ ◯  ◯  ◯  ◯   │
│              │   │              │   │              │
│▒▒▒▒▒▒▒▒▒▒▒▒▒▒│   │▒▒▒▒▒▒▒▒      │   │▒▒ product ▒▒ │
│▒┌Our story ┐▒│   │█▒▒▒▒▒▒▒██████│   │Name    [Buy] │
│              │   │█Name [Buy]███│   │              │
│  ▒▒▒▒▒▒▒▒    │   │              │   │✓ · ✓ · ✓     │
│    [Buy]     │   │    ▄▒▒▄      │   │              │
│              │   │    ▒▒▒▒      │   │▁ centered ▁▁▁│
│✓ · ✓ · ✓     │   │  Our story   │   └──────────────┘
│              │   │              │
│▁ columns ▁▁▁▁│   │✓ · ✓ · ✓     │
└──────────────┘   │              │
                   │▁ simple ▁▁▁▁▁│
                   └──────────────┘
```

**Gadgets and electronics**
```
Clear Desk         Power Up           Phone Charm        
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│▔ promo ▔▔▔▔▔▔│   │▔ promo ▔▔▔▔▔▔│   │▔ promo ▔▔▔▔▔▔│
│Shop      ≡ ⊡ │   │Shop         ⊡│   │≡   Shop    ⊡ │
│              │   │link link link│   │              │
│     ▄▄▄▄     │   │              │   │Heading       │
│    ██████    │   │▒▒▒▒▒▒▒▒▒▒▒▒▒▒│   │[Buy]         │
│     ▀▀▀▀     │   │▒▒▒ photo ▒▒▒ │   │┌───┐┌───┐┌── │
│Heading  [Buy]│   │Heading       │   │└───┘└───┘└── │
│              │   │[Buy]         │   │              │
│✓ · ✓ · ✓     │   │              │   │┌──────┐ ┌────│
│              │   │┌───────────┐ │   ││      │ │    │
│┌────┐ ┌────┐ │   │└───────────┘ │   │└──────┘ └────│
│└────┘ └────┘ │   │┌────┐ ┌────┐ │   │              │
│┌────┐ ┌────┐ │   │└────┘ └────┘ │   │ ◯  ◯  ◯  ◯   │
│└────┘ └────┘ │   │              │   │              │
│              │   │BIG NAME      │   │  ▒▒▒▒▒▒▒▒    │
│▒▒▒▒▒▒▒▒      │   │▒▒▒▒▒▒▒▒▒ (฿) │   │    [Buy]     │
│█▒▒▒▒▒▒▒██████│   │              │   │              │
│█Name [Buy]███│   │▒▒▒▒▒▒▒ Name  │   │    ▄▒▒▄      │
│              │   │ Name  ▒▒▒▒▒▒▒│   │    ▒▒▒▒      │
│┌───┐┌───┐┌── │   │              │   │  Our story   │
│└───┘└───┘└── │   │  “Our story  │   │              │
│              │   │    — Shop”   │   │▁ centered ▁▁▁│
│▒▒▒ photo ▒▒▒ │   │              │   └──────────────┘
│Our story     │   │▁ simple ▁▁▁▁▁│
│              │   └──────────────┘
│▁ columns ▁▁▁▁│
└──────────────┘
```

**General shops and resellers**
```
Tidy Shelf         Big Deal           Corner Shop        
┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│Shop      ≡ ⊡ │   │▔ promo ▔▔▔▔▔▔│   │▔ promo ▔▔▔▔▔▔│
│              │   │Shop         ⊡│   │≡   Shop    ⊡ │
│BIG           │   │link link link│   │              │
│WORDS         │   │              │   │ ┌──────────┐ │
│[Buy]         │   │     ▄▄▄▄     │   │ │▒▒photo▒▒▒│ │
│              │   │    ██████    │   │ └──────────┘ │
│┌───┐┌───┐┌── │   │     ▀▀▀▀     │   │ Heading [Buy]│
│└───┘└───┘└── │   │Heading  [Buy]│   │              │
│              │   │              │   │▫ name      ○ │
│┌────┐ ┌────┐ │   │┌──────┐ ┌────│   │▫ name      ○ │
│└────┘ └────┘ │   ││      │ │    │   │▫ name      ○ │
│┌────┐ ┌────┐ │   │└──────┘ └────│   │              │
│└────┘ └────┘ │   │              │   │▒▒▒▒▒▒▒ Name  │
│              │   │┌───┐┌───┐┌── │   │ Name  ▒▒▒▒▒▒▒│
│✓ · ✓ · ✓     │   │└───┘└───┘└── │   │              │
│              │   │              │   │▒▒▒▒▒▒▒▒▒▒    │
│▒▒ product ▒▒ │   │▒▒▒▒▒▒▒▒      │   │  ┌Our story ┐│
│Name    [Buy] │   │█▒▒▒▒▒▒▒██████│   │              │
│              │   │█Name [Buy]███│   │✓ · ✓ · ✓     │
│▒▒▒ photo ▒▒▒ │   │              │   │              │
│Our story     │   │✓ · ✓ · ✓     │   │▁ centered ▁▁▁│
│              │   │              │   └──────────────┘
│▁ simple ▁▁▁▁▁│   │▒▒▒ photo ▒▒▒ │
└──────────────┘   │Our story     │
                   │              │
                   │▁ columns ▁▁▁▁│
                   └──────────────┘
```
<!-- tables:end -->

## Adding a template or a layout
1. Layout: add it to `layouts.ts`, draw it, give it a rule row above, a small picture and a name in 3 languages.
2. Template: add one entry in `prototype/scripts/templates.mjs`, then run `build-templates.mjs`, `template-tables.mjs` and `template-pictures.mjs`.
3. Tests refuse a template that has unreadable colours, a font without Thai, or fewer than 3 different section layouts from any other.
4. Compare its picture with the study screenshots before it ships.
