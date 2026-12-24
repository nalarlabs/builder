/// <reference types="astro/client" />
/** Changes with every build, so a new release never answers 304 for an old page. */
declare const __BUILD__: string
declare module 'cloudflare:workers' { export const env: Record<string, unknown> }
