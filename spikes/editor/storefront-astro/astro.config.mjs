import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import { fileURLToPath } from "node:url";
// Astro itself depends on zod 3 (hoisted to the root); force the shared package's zod 4.
const zod4 = fileURLToPath(new URL("../shared/node_modules/zod", import.meta.url));
export default defineConfig({ integrations: [react()], vite: { ssr: { noExternal: ["@spike/shared"] }, resolve: { alias: { zod: zod4 } } } });
