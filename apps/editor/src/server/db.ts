import 'server-only'
import { connect, type Db } from '@store/db'
import { databaseUrl } from './env'

// one pool per server, also when the dev server reloads this file
const g = globalThis as unknown as { storeDb?: Db }
export const db = (): Db => (g.storeDb ??= connect(databaseUrl(), 5).db)
