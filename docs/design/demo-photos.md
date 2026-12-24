# Sample photos in the template gallery

Every template has its own products and photos, all ours and all named "Nalar". Sellers see them only in the gallery, never in their own shop.

- **Indonesian stores:** one set per template. Names, prices and categories: `packages/templates/src/demo-id.ts`. Pictures: `packages/templates/assets/demo/<template>.jpg` (group) and `-1` to `-4` (products). Three big-words templates also have `-wide` for laptops.
- **Thai stores:** still the older general pictures (`beauty`, `food`, …) until the Thai set is made.
- A template for another kind of shop shows its own sample heading and categories. Words the seller wrote never change.
- On a laptop, the "cover" hero shows a stand-in photo the way it shows a seller's tall photo: whole, on the right, with the words on a dark ground on the left.

## Make or change a picture
The pictures are 3D scenes written in code: `spikes/demo-photos/`. The look of each template: `PHOTO-STYLES.md` there.
1. In `spikes/demo-photos`: `npm install`
2. `node render.mjs chilli-jar draft chilli-jar-1` (about 10 seconds), look at `spikes/drafts/`
3. `node render.mjs chilli-jar final chilli-jar-1` (1 to 2 minutes), result in `spikes/final/`
4. `node to-app.mjs` makes the small JPGs for the app
5. Take the gallery pictures again: `tests/template-pictures.ts`

Rules: no real brands, no people, no health, halal or price claims on packs. Mood from refero.design only, never a brand, product or picture.
