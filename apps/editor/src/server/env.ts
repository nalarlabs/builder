import 'server-only'
// Every setting the server uses, read when needed, never logged.
const need = (name: string) => { const v = process.env[name]; if (!v) throw new Error(`Missing setting ${name}`); return v }

export const appUrl = () => (process.env.BETTER_AUTH_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')).replace(/\/$/, '')
export const databaseUrl = () => need('DATABASE_URL')
export const authSecret = () => need('BETTER_AUTH_SECRET')
/** Where buyers open stores: <slug>.<domain> once there is a domain, a path on the storefront until then. */
export const storefront = () => ({ domain: process.env.STORE_ROOT_DOMAIN || '', url: (process.env.STOREFRONT_URL || 'http://localhost:4321').replace(/\/$/, '') })
/** Public address of photos. Without one this app serves them itself. */
export const mediaBase = () => (process.env.R2_PUBLIC_URL || '/media').replace(/\/$/, '')
