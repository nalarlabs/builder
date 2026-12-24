// The Worker's settings (the Astro adapter reads this file, not wrangler.jsonc). No secrets, account or routes here.

/** A plain setting, written into the Worker only when it is set in the environment of the start or build. */
const text = (name: string) => (process.env[name] ? { [name]: { type: 'text' as const, value: process.env[name]! } } : {})

export default {
  worker: {
    name: 'builder-storefront',
    compatibilityDate: '2026-12-01',
    compatibilityFlags: ['nodejs_compat'],
    observability: { logs: { enabled: true } }, // the store logs error codes only, never data
    env: {
      // on your machine the database address comes from the environment; on Cloudflare the store uses a database link (Hyperdrive)
      ...(process.env.HYPERDRIVE_ID ? { HYPERDRIVE: { type: 'hyperdrive' as const, id: process.env.HYPERDRIVE_ID } } : { DATABASE_URL: { type: 'secret' as const } }),
      ...text('MEDIA_BASE_URL'),
      ...text('STORE_ROOT_DOMAIN'),
    },
  },
}
