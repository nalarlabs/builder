import { readFileSync } from "node:fs";
import { PageSchema, parseSection } from "@spike/shared";
const page = JSON.parse(readFileSync(new URL("../../results/day3-puck-edited-page.json", import.meta.url), "utf8"));
console.log("edited page parses with PageSchema:", PageSchema.safeParse(page).success, "| every section passes its Zod schema:", page.sections.every((s: any) => { try { parseSection(s); return true; } catch (e) { return false; } }));
