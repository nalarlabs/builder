import cloudflare from '@astrojs/cloudflare'
import react from '@astrojs/react'
import { defineConfig, envField } from 'astro/config'

export default defineConfig({
  output: 'server',
  adapter: cloudflare({ imageService: 'passthrough' }),
  integrations: [react()],
  session: false,
  build: { inlineStylesheets: 'never' },
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  env: {
    schema: {
      // all read when a request comes in, so one build runs anywhere ('secret' is Astro's word for that)
      DATABASE_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      MEDIA_BASE_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      STORE_ROOT_DOMAIN: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  vite: {
    define: { __BUILD__: JSON.stringify(Date.now().toString(36)) },
    // React ships as CommonJS: it has to be pre-bundled for the dev server's Workers runtime
    optimizeDeps: { include: ['react', 'react/jsx-runtime', 'react/jsx-dev-runtime', 'react-dom/server', 'astro > @astrojs/internal-helpers > picomatch'] },
    // a script written into the page would be blocked by our own security rules
    build: { assetsInlineLimit: 0 },
  },
})
