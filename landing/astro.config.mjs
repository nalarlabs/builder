import { defineConfig } from 'astro/config'

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  server: { port: 4400 },
  // Keep every script in its own file so the page can forbid inline scripts (see Page.astro).
  vite: { build: { assetsInlineLimit: 0 } },
})
