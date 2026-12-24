import { auth, OPEN_PATHS } from '@/server/auth'

const handle = async (req: Request) => {
  const path = new URL(req.url).pathname.replace(/^\/api\/auth/, '')
  return OPEN_PATHS.has(path) ? auth().handler(req) : new Response(null, { status: 404 })
}
export { handle as GET, handle as POST }
