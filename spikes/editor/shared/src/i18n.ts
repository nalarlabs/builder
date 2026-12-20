import { z } from "zod";
export const LOCALES = ["en", "th"] as const;
export type Locale = (typeof LOCALES)[number];

/** Per-locale text map. en is required, other locales optional (fallback to en). */
export const LText = z.object({ en: z.string(), th: z.string().optional() });
export type LText = z.infer<typeof LText>;
export const tr = (t: LText | undefined, locale: Locale): string => (t ? (t[locale] ?? t.en) : "");
