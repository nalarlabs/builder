import path from 'node:path'
import { defineConfig } from 'vitest/config'

// Unit tests, plus database tests that need `npm run db:test:up` first (without it they skip on a laptop and fail in CI).
const at = (p: string) => path.resolve(import.meta.dirname, p)
export default defineConfig({
  resolve: { alias: { '@': at('apps/editor/src'), 'server-only': at('tests/empty.ts') } },
  test: { include: ['tests/**/*.test.ts', 'packages/*/test/**/*.test.{ts,tsx}', 'apps/*/test/**/*.test.{ts,tsx}'], environment: 'node', testTimeout: 20_000 },
})
