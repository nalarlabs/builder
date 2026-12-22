# Hero study: stage 1 (small test)

2026-12-22. 11 shops from [Refero](https://styles.refero.design), home page only, at 390px and 1440px. Opened 2026-12-22.
A pattern **counts** at 5 or more sites. Below 5 it is marked **early**. Stage 2 re-counts everything on about 100 shops.

Shops: adanola.com, allbirds.com (fashion) · fillingpieces.com, baggu.com (streetwear, accessories) · glossier.com (beauty) · graza.co, drinkolipop.com (food) · bongusta.dk, relievefurniture.com (home) · analogue.co, peakdesign.com (gadgets).

## What we saw, shop by shop

| Shop | Layout | Order of elements | Heading length | Buttons | Phone photo (w:h) | What changes on phone |
|---|---|---|---|---|---|---|
| Adanola | Full photo, text in the middle | heading, button | 17 characters | 1 | 0.60 | Other crop, tall |
| Allbirds | Full photo in a rounded box, text low | small label, heading, buttons | 28 | 2 | 0.56 | Text moves from right to left |
| Analogue | Full photo, text low | small label, heading, button, link | 45 | 2 | 0.54 | Other crop, tall |
| Filling Pieces | Full photo, text in the middle | heading, line, buttons | 11 | 2 | about 0.8 | Buttons stack |
| Graza | Full video, text low left | heading, button | 47 | 1 | 0.46 | Button goes full width |
| Glossier | Full photo, text in a white card on top | small label, text, button | no heading | 1 | 0.55 | Card takes most of the width |
| Olipop | Colour block beside a picture | heading, text, button | 21 | 1 | 1.09 | Stacks, **text first** |
| Peak Design | Colour block beside a photo | small label, heading, text, buttons | 25 | 2 | 0.98 | Stacks, **photo first**, full-width buttons |
| Relieve | Colour block beside a photo, under a page title | heading, text, buttons | 46 | 2 | 1.03 | Stacks, text first |
| Bongusta | Two photos side by side, no text | photos only | none | 0 | 0.75 | Photos stack |
| Baggu | Moving row of photos between word strips | words, photos, words | none | strips are links | 0.69 | Shows 2 photos instead of 4 |

## Patterns

### 1. Full-width photo with text on top: 6 sites, counts
```
┌──────────────────┐
│      photo       │
│  Heading         │
│  [ Button ]      │
└──────────────────┘
```
- Sites: Adanola, Allbirds, Analogue, Filling Pieces, Graza, Glossier (text inside a card).
- Good for: one strong picture, clothes on a person, a new collection.
- Photo needed: **a good one**, with an empty calm area for the text. This is where phone photos fail.
- Phone: a separate tall crop.

### 2. Colour block beside a photo: 3 sites, early
```
┌────────┬─────────┐
│Heading │         │
│text    │  photo  │
│[Button]│         │
└────────┴─────────┘
```
- Sites: Olipop, Peak Design, Relieve.
- Good for: an offer or one product that needs a sentence.
- Photo needed: ordinary is fine, text never sits on it.
- Phone: stacks. Shops disagree on photo first (1) or text first (2).

### 3. Several photos in a row: 2 sites, early
- Sites: Bongusta, Baggu. Good for: shops with many looks. Photo needed: 2 to 4 that match.

## Details that count

| Detail | Sites |
|---|---|
| Phone photo is clearly taller than wide | 8 |
| A thin news bar above the header | 8 |
| Short heading, under 50 characters | 8 of the 8 that have one |
| Two buttons | 5 |
| One button | 4 (early) |
| Colour block behind text | 3 (early) |

## What this means for us

1. All 11 use studio photos. Our sellers mostly have phone photos, so we can't lean on pattern 1 alone.
2. An ordinary photo looks better when it is **smaller, framed, or cropped to a strip**, with the words on plain colour.
3. A seller with no banner photo still has **product photos**. A hero should be able to run on those.
4. Phone needs its own crop and order, not a shrunk desktop.
5. Thai headings need more height; plan for 2 to 3 lines.

## The 5 heroes we built (our own)

All five read the same fields (heading, text, two buttons, one photo, one product), so nothing is lost when the layout changes.

| Id | Name for sellers | Based on | Works without a photo? |
|---|---|---|---|
| `cover` | Big photo | Pattern 1 | Yes: plain colour |
| `half` | Half and half | Pattern 2 | Yes: colour block only |
| `frame` | Framed photo | Our idea, from lesson 2 | Yes: text only |
| `shelf` | Product shelf | Our idea, from lesson 3 | Yes: never needs one |
| `words` | Big words | Our idea, from lesson 2 | Yes: words only |

`frame`, `shelf` and `words` are our own answers to phone photos, not patterns we counted. Stage 2 looks for proof for or against them.

## Limits

- Visited in one week before Christmas: more sale banners than usual.
- Refero refused its search to our automated browser, so shops were picked by browsing its shop collection and related styles.
- No Thai or Indonesian shops yet, and no modest wear.
