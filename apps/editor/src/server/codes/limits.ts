import 'server-only'
import { createHmac } from 'node:crypto'
import { sql } from 'drizzle-orm'
import { db } from '../db'
import { authSecret } from '../env'
import type { Channel } from './types'

const hash = (v: string) => createHmac('sha256', authSecret()).update(v).digest('hex').slice(0, 40)
/** Many phones share one address on mobile networks, so the limit per address is wider than the one per person. */
export const LIMITS = { person: { ten: 3, day: 12 }, address: { ten: 30, day: 300 } }

/** Counts a code before it is sent. False = too many: send nothing. */
export async function takeCodeSend(channel: Channel, recipient: string, ip: string): Promise<boolean> {
  const who = hash(`${channel}:${recipient}`), from = hash(`ip:${ip}`)
  return db().transaction(async (tx) => {
    // one at a time per person, so two clicks at once can't both pass
    await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${who}, 0))`)
    const [r] = await tx.execute<{ p10: number; pd: number; a10: number; ad: number }>(sql`
      select count(*) filter (where recipient_hash = ${who} and sent_at > now() - interval '10 minutes')::int as p10, count(*) filter (where recipient_hash = ${who})::int as pd,
             count(*) filter (where ip_hash = ${from} and sent_at > now() - interval '10 minutes')::int as a10, count(*) filter (where ip_hash = ${from})::int as ad
      from app.code_sends where sent_at > now() - interval '1 day' and (recipient_hash = ${who} or ip_hash = ${from})`)
    if (r.p10 >= LIMITS.person.ten || r.pd >= LIMITS.person.day || r.a10 >= LIMITS.address.ten || r.ad >= LIMITS.address.day) return false
    await tx.execute(sql`insert into app.code_sends (channel, recipient_hash, ip_hash) values (${channel}, ${who}, ${from})`)
    return true
  })
}
