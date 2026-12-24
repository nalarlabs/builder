import { z } from 'zod'
import { localeSchema } from '@store/schema'
import { api, parse } from '@/server/api'
import { setLocale } from '@/server/stores'

export const PATCH = api(async ({ seller, body }) => { await setLocale(seller.id, parse(z.strictObject({ locale: localeSchema }), await body()).locale) })
