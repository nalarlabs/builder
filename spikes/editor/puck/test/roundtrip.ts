import { isDeepStrictEqual } from "node:util";
import { productGridPage, parseSection, PageSchema, stores } from "@spike/shared";
import { pageToData, dataToPage, buildConfig } from "../src/adapter";
for (const [name, page] of [["home", productGridPage], ["store-b", stores["store-b"].page]] as const) {
  const data = JSON.parse(JSON.stringify(pageToData(page)));
  const back = dataToPage(data);
  console.log(name, "page->data->page lossless:", isDeepStrictEqual(back, page), "| PageSchema ok:", PageSchema.safeParse(back).success, "| sections valid:", back.sections.every((s) => { try { parseSection(s); return true; } catch { return false; } }));
}
const cfg = buildConfig("th");
console.log("components:", Object.keys(cfg.components), "| hero fields:", Object.keys((cfg.components.hero as any).fields));
