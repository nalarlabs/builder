#!/usr/bin/env node
// Puts the public test version online: the editor on Vercel, the stores on Cloudflare. Run live-setup.mjs once first.
//   node scripts/live-deploy.mjs [editor|stores]     without a name: both
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..'), live = JSON.parse(fs.readFileSync(path.join(root, 'scripts/live.json'), 'utf8')), only = process.argv[2]
const run = (cmd, args, cwd = root, env = {}) => { if (spawnSync(cmd, args, { cwd, stdio: 'inherit', env: { ...process.env, ...env } }).status) { console.error(`Failed: ${cmd} ${args[0]}`); process.exit(1) } }
if (!live.hyperdriveId) { console.error('Run scripts/live-setup.mjs first.'); process.exit(1) }
if (only !== 'editor') {
  const app = path.join(root, 'apps/storefront')
  run('npm', ['run', 'build'], app, { HYPERDRIVE_ID: live.hyperdriveId, MEDIA_BASE_URL: `${live.editorUrl}/media`, DATABASE_URL: '' })
  run('cf', ['deploy', '--prebuilt'], app)
}
if (only !== 'stores') run('vercel', ['deploy', '--prod', '--yes', '--project', live.vercelProject, '--scope', live.vercelTeam])
