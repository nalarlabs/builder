// On a laptop only. The store app runs in Cloudflare's own runtime, which refuses the certificate Supabase signs itself.
// So this listens on this computer, and passes everything on to the database over an encrypted connection.
// On Cloudflare the same job is done by Hyperdrive.
import net from 'node:net'
import tls from 'node:tls'

const ASK_TLS = Buffer.from([0, 0, 0, 8, 4, 210, 22, 47]) // Postgres: "can we talk encrypted?"
/** Gives back the address to use instead of `url`. A database on this computer needs no bridge. */
export async function relay(url) {
  const at = new URL(url)
  if (['localhost', '127.0.0.1'].includes(at.hostname)) return url
  const server = net.createServer((client) => {
    const raw = net.connect(Number(at.port || 5432), at.hostname)
    const end = () => { client.destroy(); raw.destroy() }
    client.on('error', end); raw.on('error', end); client.on('close', end); raw.on('close', end)
    client.pause()
    raw.once('connect', () => raw.write(ASK_TLS))
    raw.once('data', (yes) => {
      if (yes.toString() !== 'S') return end()
      const safe = tls.connect({ socket: raw, servername: at.hostname, rejectUnauthorized: false }) // encrypted; same check as the editor's connection
      safe.on('error', end)
      safe.once('secureConnect', () => { client.pipe(safe); safe.pipe(client) })
    })
  })
  await new Promise((ok, no) => { server.once('error', no); server.listen(0, '127.0.0.1', ok) })
  server.unref()
  const here = new URL(url)
  here.hostname = '127.0.0.1'; here.port = String(server.address().port); here.search = ''
  return here.toString()
}
