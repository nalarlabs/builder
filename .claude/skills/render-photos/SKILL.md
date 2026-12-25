---
name: render-photos
description: Use when the user types /render-photos, or wants a 3D product photo made, changed, re-rendered or made more realistic, for the store templates (spikes/demo-photos) or the rebuilt sites (reference/rebuilt-templates). Also for "the light looks fake", "this looks rendered", "things sink into each other", or a question about materials, Blender or Cycles here.
---

# /render-photos: product photos that look like photos

**Input:** a template, site or picture, and what should change. **Result:** new pictures ray-traced in Blender Cycles, in the same frame and colours as the old ones, looked at next to the old ones and put in place.

**The one rule: judge the picture, not the script.** A render that finished without errors can still be wrong. Open every pair, old next to new, at 300 pixels or more, and put close-ups beside a photo of the real thing. When the new one is not better, the old one stays.

## What the founder's team asked for
1. **Study first which material needs what.** The answer is in `cycles/MATERIALS.md`: read it before touching a surface, and add to it when you meet a new material.
2. **Every part has its own surface:** its own roughness map, normals, and noise that makes it slightly imperfect. No two parts wear the same way.
3. **Ambient occlusion** in folds and joints, **soft directional shadows**, a **Fresnel rim light**.
4. **Light passes through thin cloth** (voile, silk, shirt cotton) and sinks into wax, soap, cream and food. Denim, canvas, hoodies, knit, velvet and leather are solid.
5. **Light that looks ray-traced**, "like Cycles". Not the flat look of the old renderer.
6. **Fruit, bread, leaves and flowers made in code look fake.** "Improve or remove": use a scan of the real thing, or take it out. Beside a product, take it out.
7. **Things touch, they never sink in.** A can stands on the board. A hanger's wood stays under the cloth and its hook goes over the rail. Check every scene, not only the one somebody pointed at.
8. **No 3D scene for a photo? Leave the photo alone.** Do not rebuild it or swap in something similar.
9. **Follow the reference.** Same frame, products and colours. No added logos, icons or props unless asked.

## Files
Paths start in `spikes/demo-photos/`. `<studio>` is `reference/rebuilt-templates/photo-studio/`.

| File | What it is |
|---|---|
| `sets/`, `models/`, `kit.js` | The scenes of the store templates, in three.js. The rebuilt sites have their own in `<studio>` |
| `cycles/photo.mjs` | **One command:** build, overlap check, render, old and new side by side |
| `cycles/MATERIALS.md`, `materials.py` | The material study, and its numbers (`RECIPES`; `RULES` says which part gets which) |
| `cycles/organic.py`, `scans.mjs` | What is left out (`GONE`) or replaced by a real scan (`SCAN`) |
| `cycles/collide.py`, `settle.py` | Finds overlaps; moves things until they just touch (`OPS`, one line per scene) |
| `cycles/export.mjs`, `render.py` | The two halves of `photo.mjs`, for special cases. The first lines of each explain its options |
| `cycles/match.py`, `crops.py`, `crops-rebuilt-sites.json` | Rebuilt sites: which part of which scene each photo shows, and cutting it again |
| `cycles/cutouts.py`, `compose.py` | The see-through clothes of `turning-row` |
| `cycles/compare.py` | Old and new side by side, for any two folders |
| `PHOTO-STYLES.md`, `BRIEF.md` | The look of each template, and how to write a new set |

## Set up, once per computer
- `npm install` in the repo root, in `spikes/demo-photos/` and in `<studio>`, then `npx playwright install chromium`.
- [Blender](https://www.blender.org) 4.3 or newer and a graphics card (made and tested with 12 GB on Windows). `photo.mjs` finds Blender in its usual place; otherwise set `BLENDER=<path>`.
- `pip install -r cycles/requirements.txt` and `node cycles/scans.mjs` (downloads the free scans).

Installing Blender or anything else new: ask the user first.

## Steps
1. **Look at what is there.** Open the current picture and find its scene: `node cycles/export.mjs <set> --list` names the scenes of a set. For a rebuilt site, look the photo up in `crops-rebuilt-sites.json`. No scene: stop, and say so.
2. **Change it.** Shape, colour or position: in the set or model. Surface: in `materials.py`. Fruit and plants: in `organic.py`. A model file is shared, so search for who else uses it.
3. **Quick render** (seconds per scene):
   ```bash
   node cycles/photo.mjs chilli-jar chilli-jar-1 chilli-jar-3
   ```
   Several sets: `chilli-jar,big-menu`. No scene names: the whole set. The sets of the rebuilt sites work the same way; the command finds them.
4. **Fix every `sink` line** above 0.01: move the thing in the set, or add one line to `OPS` in `settle.py`. A `gap` line is something floating. Pillows, sand and heaps of sweets may press into each other.
5. **Look**, with the list below. Repeat 2 to 5 until nothing on it is wrong.
6. **Final render:** the same command with `--final`. Large jobs: at most two renders at the same time, and only on a 12 GB card.
7. **Put it in place**, as below.
8. **Report** which pictures changed, which stayed old and why. Work on a branch and open a pull request, only when the user asks. Add only your own files. New lesson? Add it to the table at the end.

### What to look for
- Does each material look like itself: cloth like cloth, steel like steel? Is anything plastic that should not be?
- The places where things touch: a shadow there, no overlap, no floating.
- Labels: right way round, nothing blank, spelled "Nalar".
- Edges of cut-outs: no light, grey or green line.
- Colours against the old photo, whites above all: a pink or grey white is wrong.
- Black patches, speckles, holes.

## Put it in place: store templates
1. Finals are in `.cycles/final/`. `FINAL=.cycles/final node to-app.mjs` makes the small JPGs in `packages/templates/assets/demo/`. It handles every template it finds a final for, so keep only checked pictures in that folder.
2. The 25 pictures named `beauty`, `clothes`, `food`, `gadgets` and `home` are not made by it. The Thai stores use older photos under those names, with other products than the sets: leave them.
3. The gallery's preview pictures come from `tests/template-pictures.ts`, which needs the app running.

## Put it in place: rebuilt sites
Their photos are crops of larger scenes. `crops-rebuilt-sites.json` holds the crops that were found and every decision made by eye. All sites were done in December 2026, so `sites/` now has the new photos. The tool needs the ones from before to match brightness and tint; get them from git first:

```bash
mkdir -p .cycles/before
git -C ../.. archive 9d999e6 reference/rebuilt-templates/sites | tar -x -C .cycles/before
```

1. Final render of every scene the site uses (`scene` in the JSON).
2. Cut them:
   ```bash
   S=../../reference/rebuilt-templates
   OLD=.cycles/before/reference/rebuilt-templates/sites LIBS=.cycles/final SHEETS=.cycles/sheets \
     python cycles/crops.py cycles/crops-rebuilt-sites.json $S/photo-studio/.cycles/final .cycles/out plum-sofa
   ```
   `lib:` names in the JSON are pictures shared with the store templates; `LIBS` says where their finals are. Scenes without a final are skipped.
3. Open every sheet in `.cycles/sheets/`. It prints which photos stayed old. Wrong one? Set a flag in the JSON (`not`, `keep`, `raw`, `plain`, `fresh`, `solid` and others, explained at the top of `crops.py`) and cut again.
4. Copy the good ones from `.cycles/out/` into `sites/<site>/`. Then, in `reference/rebuilt-templates`: `node kit/cards.mjs` and `bash kit/all.sh <site>`. It should say 0 problems and 0 fail.

**A new site:** make quick renders of its sets, then `python cycles/match.py <renders> crops.json <site folder>` finds the crops. Check them on the sheets: a match can be a sister product in another colour. Then add them to the JSON.

**`turning-row`** is made of see-through clothes: `cutouts.py`, then `compose.py` for the pictures put together from them. Run `cutouts.py` alone: next to other work it runs out of memory.

## Problems we already solved
| You see | Cause | Do |
|---|---|---|
| A part is black | A sheet with no thickness, its front and back in the same place | Give it thickness (`-.012`) |
| Black square or speckles | Two faces in the same place | Move one by 0.004 |
| Grey ground or a green edge around a floating product | Nothing behind it | `ALPHA=1` when rendering; `crops.py` then uses the exact outline |
| Neon fruit, pink whites | Colour matching went too far | `raw`, or `plain` with a small number |
| White bottle on white fades away | No edge to find | `solid`, with the photo of the black version |
| Steel looks old and dirty | Stains in the roughness map | New steel: even shine, fine lines only |
| Velvet folds are grey | White sheen | Sheen in the colour of the cloth |
| Blank label, mirrored tin, wrong colour | Wrong match | `not` in the JSON; the old photo stays |
| Much brighter or darker than before | No old picture to measure | `REF=<folder with the old pictures>`, or `EV=0.3` |
| Git Bash changes `/…` or `a:b` arguments | Path conversion | Use `C:/…` paths. On Windows, `;` goes between folders in `LIBS` |

## Never
- Real brands, people, or health, halal or price claims on packs.
- The name, address or a picture of a shop we studied: this repository is public.
- Overwriting a photo you have not looked at beside its replacement.
