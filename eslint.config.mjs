import next from 'eslint-config-next/core-web-vitals'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['**/node_modules/**', '**/.next*/**', '**/dist/**', '**/.astro/**', '**/.cloudflare/**', '**/.wrangler/**', '**/public/_s/**', '**/next-env.d.ts', 'packages/language/src/paraglide/**', 'packages/templates/.assets/**', 'test-results/**', 'playwright-report/**', 'prototype/**', 'spikes/**', 'reference/**', 'docs/**', '.claude/**', '.playwright-mcp/**'] },
  ...tseslint.configs.recommended,
  ...next.map((c) => ({ ...c, files: ['apps/editor/**/*.{ts,tsx}', 'packages/sections/**/*.{ts,tsx}'], settings: { ...c.settings, next: { rootDir: 'apps/editor' }, react: { version: '19.2' } } })),
  { rules: {
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrors: 'none' }],
    // our own pictures are ready-made in the right sizes; the picture service of Next.js would only add cost
    '@next/next/no-img-element': 'off',
    // these prepare code for the React Compiler, which we don't use
    ...Object.fromEntries(['set-state-in-effect', 'refs', 'immutability', 'purity', 'preserve-manual-memoization', 'globals', 'use-memo'].map((r) => ['react-hooks/' + r, 'off'])),
  } },
)
