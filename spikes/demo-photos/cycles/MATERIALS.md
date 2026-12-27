# Which material needs what

The exact numbers are in `materials.py` (`RECIPES`). `RULES` below them decides which model part gets which recipe.

**Every surface gets** its own roughness map, a normal from noise on top of the drawn normal map, a slight colour drift, darker folds and joints (ambient occlusion), and a lighter edge at glancing angles (Fresnel). Each part has its own random seed, so no two parts look the same. Glass, liquid, screens and lamps are the exceptions: they stay clean, because dirt there looks like a mistake.

## Cloth: does light pass through?

| Cloth | Light through | Surface | Edge light |
|---|---|---|---|
| Voile hijab | Yes, about half | Very fine thread | Medium |
| Silk, crepe, shirt cotton | Yes, about a quarter | Fine thread or grain | Medium to strong |
| Pashmina, satin | Some | Fuzz; satin is smooth | Strong |
| Tunic cloth, towel, T-shirt jersey | A little | Thread or fuzz | Soft |
| Knit, hoodie, canvas, denim, velvet, brocade, linen sofa | None: solid | Fuzz, weave or pile | Velvet strongest |
| Leather, suede | None: solid | Pores; suede has nap | Leather weak |
| Sport cloth | None: solid | Very smooth, fine grain | Medium |

Velvet's glow takes the colour of the cloth. A white glow turns its folds grey.

## Does light sink in? (subsurface scattering)

| Strong | Medium | Slight | None |
|---|---|---|---|
| Wax, soap, cream, gummy bears (you half see through them), sugared sweets, rice | Bread, cake, fruit, chilli, onion, candy, lipstick, petals | Porcelain, marble, silicone, soft plastic, nuts, brownies | Metal, stone, wood, paper, leather, hard plastic |

Jelly and coloured glass are see-through instead: the deeper the light travels, the stronger the colour.

## Hard surfaces

| Material | What makes it real |
|---|---|
| New steel (bottles) | Even shine, only fine lines: stains make it look used |
| Polished and brushed metal | Uneven roughness and hair-thin scratches, almost no bumps |
| Glazed ceramic, enamel | Slight waves in the glaze, soft uneven shine |
| Marble, terrazzo | Mirror-like shine with slow waves, light sinks in a little |
| Terracotta, stone, concrete | Pores, colour drift, dark joints |
| Wood | Grain-direction roughness, dark gaps |
| Snack and coffee bags | Broad soft creases, changing shine |
| Card, labels, paper | Paper fibre, never perfectly flat |
| Walls, floors | Broad, calm unevenness only |

## Things touch, they do not sink in

Ray-traced light shows every overlap. `collide.py` finds them, `settle.py` puts them right in the picture. A hook goes over its rail, the wood of a hanger stays under the cloth, cans stand on the board. Pillows, sand and piles of sweets may press into each other.

## Light

One sun with a wide disc (sharp where things touch, soft further away), a studio of soft boxes around it, and a tall strip behind the product for the rim. The strip is left out where it would stand inside a wall or shelf. The tone curve is the one the sets were designed with, so template colours stay the same, and each photo is exposed as brightly as the one it replaces.

## Fruit, bread, plants and flowers

Made in code they look fake, so we do not use them. `organic.py` leaves them out of a picture, or puts a scan of the real thing in their place (Poly Haven, CC0; `node cycles/scans.mjs` downloads them once). Check a new scan close up, next to a photo of the real thing.
