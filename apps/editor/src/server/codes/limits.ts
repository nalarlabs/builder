import 'server-only'
import { createHmac } from 'node:crypto'
import { sql } from 'drizzle-orm'
import { db } from '../db'
import { authSecret } from '../env'
import type { Channel } from './types'

const hash = (v: string) => createHmac('sha256', authSecret()).update(v).digest('hex').slice(0, 40)
/**
 * together: one person asking from one place. person: the same person from anywhere, wider, so a stranger who types
 * someone's email can't use up all of that person's codes. address: many phones share one on mobile networks.
 */
export const LIMITS = { together: { ten: 3, day: 12 }, person: { ten: 9, day: 40 }, address: { ten: 30, day: 300 } }

/** Counts a code before it is sent. False = too many: send nothing. */
export async function takeCodeSend(channel: Channel, recipient: string, ip: string): Promise<boolean> {
  const who = hash(`${channel}:${recipient}`), from = hash(`ip:${ip}`)
  return db().transaction(async (tx) => {
    // one at a time per person and per address, so many at once can't all pass
    for (const x of [who, from].sort()) await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${x}, 0))`)
    const [r] = await tx.execute<{ t10: number; td: number; p10: number; pd: number; a10: number; ad: number }>(sql`
      select count(*) filter (where recipient_hash = ${who} and ip_hash = ${from} and sent_at > now() - interval '10 minutes')::int as t10, count(*) filter (where recipient_hash = ${who} and ip_hash = ${from})::int as td,
             count(*) filter (where recipient_hash = ${who} and sent_at > now() - interval '10 minutes')::int as p10, count(*) filter (where recipient_hash = ${who})::int as pd,
             count(*) filter (where ip_hash = ${from} and sent_at > now() - interval '10 minutes')::int as a10, count(*) filter (where ip_hash = ${from})::int as ad
      from app.code_sends where sent_at > now() - interval '1 day' and (recipient_hash = ${who} or ip_hash = ${from})`)
    if (r.t10 >= LIMITS.together.ten || r.td >= LIMITS.together.day || r.p10 >= LIMITS.person.ten || r.pd >= LIMITS.person.day || r.a10 >= LIMITS.address.ten || r.ad >= LIMITS.address.day) return false
    await tx.execute(sql`insert into app.code_sends (channel, recipient_hash, ip_hash) values (${channel}, ${who}, ${from})`)
    return true
  })
}
