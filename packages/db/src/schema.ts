// The tables as TypeScript. The SQL in supabase/migrations is the source of truth; test/schema.test.ts checks they agree.
import type { Locale, StoreDoc, PublicStore } from '@store/schema'
import { sql } from 'drizzle-orm'
import { bigint, boolean, integer, jsonb, pgSchema, primaryKey, smallint, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export const app = pgSchema('app')
const at = (name: string) => timestamp(name, { withTimezone: true })
const created = () => at('created_at').notNull().defaultNow()
const updated = () => at('updated_at').notNull().defaultNow()

// ---- sign-in (Better Auth) ----
export const users = app.table('users', {
  id: text('id').primaryKey(), name: text('name').notNull().default(''), email: text('email').notNull().unique(), emailVerified: boolean('email_verified').notNull().default(false),
  image: text('image'), locale: text('locale').$type<Locale>().notNull().default('en'), createdAt: created(), updatedAt: updated(),
})
export const sessions = app.table('sessions', {
  id: text('id').primaryKey(), userId: text('user_id').notNull(), token: text('token').notNull().unique(), expiresAt: at('expires_at').notNull(),
  ipAddress: text('ip_address'), userAgent: text('user_agent'), createdAt: created(), updatedAt: updated(),
})
export const accounts = app.table('accounts', {
  id: text('id').primaryKey(), userId: text('user_id').notNull(), accountId: text('account_id').notNull(), providerId: text('provider_id').notNull(),
  accessToken: text('access_token'), refreshToken: text('refresh_token'), idToken: text('id_token'), accessTokenExpiresAt: at('access_token_expires_at'),
  refreshTokenExpiresAt: at('refresh_token_expires_at'), scope: text('scope'), password: text('password'), createdAt: created(), updatedAt: updated(),
})
export const verifications = app.table('verifications', {
  id: text('id').primaryKey(), identifier: text('identifier').notNull(), value: text('value').notNull(), expiresAt: at('expires_at').notNull(), createdAt: created(), updatedAt: updated(),
})
export const rateLimits = app.table('rate_limits', { id: text('id').primaryKey(), key: text('key').notNull().unique(), count: integer('count').notNull(), lastRequest: bigint('last_request', { mode: 'number' }).notNull() })
export const codeSends = app.table('code_sends', {
  id: bigint('id', { mode: 'number' }).primaryKey().generatedAlwaysAsIdentity(), channel: text('channel').notNull(), recipientHash: text('recipient_hash').notNull(), ipHash: text('ip_hash').notNull(), sentAt: at('sent_at').notNull().defaultNow(),
})

// ---- stores ----
export const stores = app.table('stores', {
  id: uuid('id').primaryKey(), slug: text('slug').notNull().unique(), country: text('country').$type<'TH' | 'ID'>().notNull(), chatHandle: text('chat_handle'),
  createdBy: text('created_by').notNull(), createdAt: created(), contentRev: integer('content_rev').notNull().default(1), liveVersionId: uuid('live_version_id'), firstPublishedAt: at('first_published_at'),
})
export const storeMembers = app.table('store_members', {
  storeId: uuid('store_id').notNull(), userId: text('user_id').notNull(), role: text('role').notNull().default('owner'), createdAt: created(),
}, (t) => [primaryKey({ columns: [t.storeId, t.userId] })])
export const drafts = app.table('drafts', {
  storeId: uuid('store_id').primaryKey(), doc: jsonb('doc').$type<StoreDoc>().notNull(), revision: integer('revision').notNull().default(1), updatedAt: updated(), updatedBy: text('updated_by').notNull(),
})
/** One line of "what changed" in the version list, as a message key plus values, so it shows in the seller's language. */
export interface SummaryLine { key: string; values?: Record<string, string | number> }
export const publishedVersions = app.table('published_versions', {
  id: uuid('id').primaryKey(), storeId: uuid('store_id').notNull(), number: integer('number').notNull(), doc: jsonb('doc').$type<StoreDoc>().notNull(), snapshot: jsonb('snapshot').$type<PublicStore>().notNull(),
  draftRevision: integer('draft_revision').notNull(), contentRev: integer('content_rev').notNull(), summary: jsonb('summary').$type<SummaryLine[]>().notNull().default([]), name: text('name'),
  restoredFrom: integer('restored_from'), publishedAt: at('published_at').notNull().defaultNow(), publishedBy: text('published_by').notNull(),
})

// ---- products ----
export const products = app.table('products', {
  id: uuid('id').primaryKey(), storeId: uuid('store_id').notNull(), code: text('code').notNull().unique(), name: text('name').notNull(), description: text('description').notNull().default(''),
  price: bigint('price_minor', { mode: 'number' }).notNull(), compareAt: bigint('compare_at_minor', { mode: 'number' }), photos: text('photos').array().notNull().default(sql`'{}'`),
  hidden: boolean('hidden').notNull().default(false), hideWhenSoldOut: boolean('hide_when_sold_out').notNull().default(false), trackStock: boolean('track_stock').notNull().default(false), stock: integer('stock'),
  translations: jsonb('translations').$type<Partial<Record<Locale, { name?: string; description?: string }>>>(), position: integer('position').notNull().default(0), revision: integer('revision').notNull().default(1), createdAt: created(), updatedAt: updated(),
})
export const productOptions = app.table('product_options', {
  productId: uuid('product_id').notNull(), storeId: uuid('store_id').notNull(), position: smallint('position').notNull(), name: text('name').notNull(), choices: text('choices').array().notNull(),
}, (t) => [primaryKey({ columns: [t.productId, t.position] })])
export const productVariants = app.table('product_variants', {
  productId: uuid('product_id').notNull(), storeId: uuid('store_id').notNull(), key: text('key').notNull(), price: bigint('price_minor', { mode: 'number' }), stock: integer('stock'),
}, (t) => [primaryKey({ columns: [t.productId, t.key] })])
export const images = app.table('images', {
  id: uuid('id').primaryKey(), storeId: uuid('store_id').notNull(), width: integer('width').notNull(), height: integer('height').notNull(), bytes: integer('bytes').notNull(), createdAt: created(), createdBy: text('created_by').notNull(),
})
