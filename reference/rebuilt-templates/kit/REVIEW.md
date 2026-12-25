# Your job
You check ONE rebuilt site against its original with fresh eyes. You did not build it. All paths start at `reference/rebuilt-templates/`. Change nothing.

Goal of the rebuild (read `kit/README.md`): next to the original it feels like the same design; only brand, words and photos are ours; colours, letters and layouts can be switched; missing action pages exist in the same style.

1. `node kit/compare.cjs <id>` and `node kit/check.cjs <id>`. Look at every picture: `shots/<id>-home-*.jpg` (left original, right ours), `shots/<id>-phone-*.jpg` (top original, bottom ours), `shots/<id>-pages.jpg`, and in `sites/<id>/.shots/`: `colour-*`, `layout-*`, `form-*`, `cart-*`, `item-*`, `list-*` at 1440 and 390. Open `.captures/<id>/` pictures at full size where you need detail.
2. Look for, in this order:
   a. Broken: overlap, cut words, unreadable text, empty space where a picture should be, sideways scroll, menu over content, dead buttons, black or grainy photos.
   b. Not the same design (the page as it first opens, before anyone switches anything): missing, merged or reordered sections; wrong proportions, letter character, size, spacing, corners, colours, picture shape and mood.
   c. Taken from the original: brand names, logos, their sentences, photos, icons, people; invented reviews, ratings, awards, press names, health or delivery promises.
   d. Customizing: layouts that look careless, colours that break, forms that do not look like the site.
   e. Behaviour: hover, menu on phone, motion of the original that is missing.
3. Check your findings: a popup in the original's picture, half-done motion, or our different photo subject is not a problem.

Answer with a score for likeness (0 to 10; 10 = the same design screen by screen, only brand, words and photo subjects differ; 8 = same sections and look, but several sizes, spacings or motions are off; 6 = same idea, different page) and one for finish (0 to 10), then the problems worth fixing, most important first, each with the page, the width, what is wrong and what it should be (with numbers from the original where you can measure them). Do not pad the list.
