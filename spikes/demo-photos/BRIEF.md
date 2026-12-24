# Nalar product photos: shared brief
Realistic, code-made 3D product photos for an online-store builder's sample stores (Indonesian version). Each agent makes one set.

## Files
- `kit.js`: shared tools. READ-ONLY, others use it at the same time. Read it first.
- `sets/example.js`: a working set to copy. `sets/_reference-v1.js.txt`: earlier code with a squeeze tube, embossed soap, rice.
- Yours, and the only file you write: `sets/<set>.js`. Put your own helpers in it.
- `node render.mjs <set> draft [scene ...]` -> `../drafts/<scene>.png` (half size, ~10 s plus queue). Open the picture with Read and judge it.
- Do NOT run `final`: the lead does that. Don't install or download anything. Don't touch any other folder.

## Scenes per set (exact names)
`<set>-1` to `<set>-4` (one product each, 3:4), `<set>` (all four products together, 3:4) and `<set>-wide` (the same group arranged for 3:2). The name decides the picture size.
A scene: `{ wall, cam, look, fov, sun, fill, exposure, leaves, seed, ..., build(S, o){ S.add(...) } }`. Defaults are in `stage()` in kit.js. Floor is y=0; a product is about 1-2 units tall.

## Brand and words
- The brand on every product is **Nalar**, spelled exactly so (or NALAR / nalar if it suits). No other brand, real or made up.
- Its lettering follows the product: elegant serif on cosmetics, friendly on food, small and technical on gadgets, a woven tag on clothes, a stamp or small mark on ceramics. Only fonts that come with macOS.
- Other words in Indonesian, few and correctly spelled. No English unless Indonesians say it (Serum, Earbuds).
- No claims, seals or official marks: no halal, BPOM, "organik", "No. 1", health or whitening claims.
- Where natural, make the name readable at phone size (picture 180 px wide). Never add floating text.

## Look
- Bright studio still life: soft sunlight, clean single-colour backdrop, few props that explain the product, gentle palm shadow. Same family as `example-1`.
- Vary wall colours within the set but keep them in harmony. The four pictures sit next to each other in a shop grid.
- Realism comes from: rounded edges everywhere, slightly uneven surfaces, right thickness, believable proportions, contact with the ground (nothing floating or cutting through), roughness variation.
- Square crops are common: keep the product inside the middle 960x960 of the 960x1280 picture, filling about 55-75% of the width or height.
- No people, hands, faces or body parts. No mannequins.

## Renderer facts
- Supported: MeshPhysicalMaterial colour, roughness, metalness, normalMap, transmission + attenuation (closed shapes with real wall thickness), clearcoat, sheen, map, alphaMap. NOT supported: bumpMap, displacementMap (move vertices yourself), subsurface.
- `map` multiplies `color`: use white with a map. Two surfaces at the same place flicker: keep 0.004 apart.
- Drafts have grain; finals don't. Pictures reporting "pure black" have a material or normals problem.
- Keep each scene under ~600k triangles.

## Way of working
Get all six scenes to a first draft quickly, look at each, then spend your effort on the weakest. Judge as a picky photo editor: would a shop owner believe this is a studio photo? Do at least two improvement rounds per scene. Stop when improvements are small, at most ~8 rounds.
Report in under 150 words: which scenes are strong, which still look artificial and why. Be honest.
