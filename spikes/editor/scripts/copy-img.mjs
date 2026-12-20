// usage: node copy-img.mjs <dest dir relative to cwd>
import { cpSync, mkdirSync } from "node:fs";
const dest = process.argv[2];
mkdirSync(dest, { recursive: true });
cpSync(new URL("../shared/assets/img/", import.meta.url), dest, { recursive: true });
