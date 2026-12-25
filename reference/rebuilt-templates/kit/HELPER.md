# Your job
You rebuild ONE site (id and address in your message) as customizable pages in `reference/rebuilt-templates/sites/<id>/` of this project. The founder wants to see how close and how good you can get: **keep the design as it is, do not turn it into a template or improve it, just make it customizable.** It is a private study, not a product. All paths below start at `reference/rebuilt-templates/`.

1. Read `kit/README.md` (the contract), `kit/kit.js`, `kit/kit.css`, `sites/loud-frame/DESIGN.md` + `sites/loud-frame/style.css` (the quality bar), and one finished site close to yours: `sites/low-light/` (calm shop), `sites/one-good-shelf/` (motion), `sites/jar-wall/` (loud), `sites/ochre-saddle/` (fashion), `sites/misty-studio/` (services).
2. Study the original. `.captures/<id>/`: `home-top.jpg`, `home-see-01.jpg...` (one per screen), `phone-*`, `list-*`, `item-*`, `about-*`, and `info.json` with measured letters, buttons, sections and links. Then open the live site with your own Playwright script (`require('playwright')`, chromium headless), 1440x900 and 390x844: scroll slowly, wait for motion, open the menu, hover, measure what `info.json` lacks (line lengths, gaps, radius, timing, easing). Read only: never submit a form, log in, answer an age question, or pass a bot check; cookies: decline. If the site stops you, use the captures and say so.
3. Write down the sections of the home page in order with their measures, then build them all, in the same order. Do not drop or merge sections.
4. Photos: plan them early, reuse first, start drafts early (the queue is shared), keep building while they render.
5. Compare side by side and fix, at least 3 rounds. Then the other pages, layouts, colours, action pages.
6. Run the checks in the README until "0 problems", and look at the pictures.

Rules: temporary files go in the scratch folder named in your message. One browser with at most 2 pages at a time, always closed. Commands under a minute, or in the background. Do not edit the kit: work around a gap in `site-ui.js` and report it. Do not touch other sites, `prototype/`, or git. Page words in English, honest sample text. This repository is public: the original's name, address and pictures appear only in `.captures/`, `shots/` and your scratch folder, never in the files, file names or comments you write. No people in pictures, and never describe the people in theirs.
You are done only when every page exists, all photos are final (not drafts), and the checker says 0 problems. Finish the whole job before you answer.

Report, under 200 words: what matches well, what differs, what you added, layouts per section, weak spots, kit problems. Be honest.
