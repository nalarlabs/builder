# Rebuilt templates

46 website designs with our own brand, words and photos. Each can change colours, letters, layouts and sections, and each has order, booking or request pages. **See them online: https://nalar-templates.vercel.app**

This is separate from the web builder and its own store templates. The designs are studies and still look close to the shops they were learned from, so do not offer them to sellers.

## See them on your computer
In the project folder, once:

```bash
npm install
```

Then:

```bash
node reference/rebuilt-templates/kit/serve.mjs
```

Open http://localhost:5200.

## Change one
- Words, products and prices: `sites/<name>/site.js` and the `.html` pages. If the folder has a `build.mjs`, change that and run it, because it writes the pages.
- Look: `sites/<name>/style.css`. Photos: `sites/<name>/photos/`.
- Then check it, with the server above running (first time: `npx playwright install chromium`):

```bash
cd reference/rebuilt-templates && bash kit/all.sh plum-sofa
```

It should say "0 problems" and "0 fail".

## Add new websites
In Claude Code, type `/rebuild-sites` and paste the addresses.

## This repository is public
Never commit the name, address or pictures of a shop we studied. Folders carry the name of the look (`plum-sofa`), and `.gitignore` keeps the study pictures on your own computer.

## Put changes online
Open a pull request. The founder updates the online page after merging, because it lives in their Vercel account.
