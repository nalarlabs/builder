/** Vercel writes these headers itself, so a visitor can't fake them there. Anywhere else they are only believed when we say so. */
export const trustsHost = () => !!process.env.VERCEL || process.env.TRUST_IP_HEADERS === 'on'
/** The visitor's address as our host saw it. Not trusted = everyone counts as one visitor: strict, never open. */
export const clientIp = (h?: Headers | null) => (trustsHost() && (h?.get('x-real-ip')?.trim() || h?.get('x-forwarded-for')?.split(',')[0].trim())) || 'local'
