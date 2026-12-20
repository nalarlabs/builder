import { softGlowBeauty, productGridPage, parseSection, PageSchema, themeToCss, sectionRegistry } from "./index";
PageSchema.parse(productGridPage);
productGridPage.sections.forEach(parseSection);
console.log("theme ok:", softGlowBeauty.id, "| css bytes:", themeToCss(softGlowBeauty).length);
for (const [k, v] of Object.entries(sectionRegistry)) console.log(k, Object.keys(v.schema.shape).join(","));
console.log("meta sample:", JSON.stringify(sectionRegistry.hero.schema.shape.heading.meta()));
