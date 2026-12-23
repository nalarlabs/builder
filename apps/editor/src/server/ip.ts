/** The visitor's address as our host saw it. Vercel sets x-real-ip itself, so a visitor can't fake it there. */
export const clientIp = (h?: Headers | null) => h?.get('x-real-ip')?.trim() || h?.get('x-forwarded-for')?.split(',')[0].trim() || 'local'
