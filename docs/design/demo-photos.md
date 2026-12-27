# Sample photos in the template gallery

Every template has its own products and photos, all ours and all named "Nalar". Sellers see them only in the gallery, never in their own shop.

- **Indonesian stores:** one set per template. Names, prices and categories: `packages/templates/src/demo-id.ts`. Pictures: `packages/templates/assets/demo/<template>.jpg` (group) and `-1` to `-4` (products). Three big-words templates also have `-wide` for laptops.
- **Thai stores:** still the older general pictures (`beauty`, `food`, …) until the Thai set is made.
- A template for another kind of shop shows its own sample heading and categories. Words the seller wrote never change.
- On a laptop, the "cover" hero shows a stand-in photo the way it shows a seller's tall photo: whole, on the right, with the words on a dark ground on the left.

## Make or change a picture
In Claude Code, type `/render-photos`: it knows the look we want, the steps and the usual mistakes. By hand:

The pictures are 3D scenes written in code: `spikes/demo-photos/`. The look of each template: `PHOTO-STYLES.md` there.
1. In `spikes/demo-photos`: `npm install`. You also need [Blender](https://www.blender.org) 4.3 or newer and a good graphics card.
2. `node cycles/export.mjs chilli-jar chilli-jar-1` builds the scene (a few seconds)
3. `blender -b --factory-startup -P cycles/render.py -- ../final 192 100 chilli-jar-1` renders it in Cycles (about 20 seconds). For a quick look, use another folder and `48 40` instead of `192 100`.
4. `blender -b --factory-startup -P cycles/collide.py -- sinks.json chilli-jar-1` lists things that sink into each other. Fix them in the set, or with one line in `cycles/settle.py` (it moves a thing just far enough to touch), then render again.
5. `node to-app.mjs` makes the small JPGs for the app
6. Take the gallery pictures again: `tests/template-pictures.ts`

**The rebuilt sites** (`reference/rebuilt-templates`) use the same tools with `STUDIO=<path to photo-studio>`. Their photos are crops of bigger scenes, so there are two more steps:

1. `python cycles/match.py <renders> crops.json <site folders>` finds which part of which scene every photo shows. Quick renders are good enough (`24 60`).
2. `python cycles/crops.py crops.json <final renders> <out folder>` cuts the new renders the same way, with the same brightness and tint as the old photo. With `SHEETS=<folder>` it also draws old and new side by side: look at every pair before copying them into the site.

`crops.py` leaves the old photo when the new one is not clearly the same thing in the same colours, and prints which. Products sold in many colours have one render per colour (`ref-navy-flask-items-red-wide`).

The crops already found are kept in `cycles/crops-rebuilt-sites.json`. The Python tools need `pip install -r cycles/requirements.txt`. Turning Row's clothes and turning outfits go through `cycles/cutouts.py`.

What each material needs (roughness, noise, light passing through, rim light): `spikes/demo-photos/cycles/MATERIALS.md`. Labels use Mac fonts; on other computers the exporter uses the closest free font. The old renderer, `render.mjs`, still works on a Mac.

Rules: no real brands, no people, no health, halal or price claims on packs. Mood from refero.design only, never a brand, product or picture.
