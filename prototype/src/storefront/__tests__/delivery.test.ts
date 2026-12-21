import { describe, expect, it } from 'vitest'
import { groupDigits, quote, sameCity, suggestFreeAbove } from '../delivery'
import type { DeliverySettings } from '../../types'

const zone = (o: object) => ({ id: 'z', name: 'Z', covers: 'BKK', firstKg: 40, extraKg: 10, eta: '', on: true, ...o })
const base = (o: Partial<DeliverySettings>): DeliverySettings => ({ set: true, originCity: 'กรุงเทพมหานคร', zones: [zone({ price: 50 })], pickup: false, ...o })

describe('quote', () => {
  it('parcel mode charges the same price whatever the weight', () => {
    const d = base({ mode: 'parcel' })
    expect(quote('TH', d, 'กรุงเทพมหานคร', '', 300, 100)!.fee).toBe(50)
    expect(quote('TH', d, 'กรุงเทพมหานคร', '', 5200, 100)!.fee).toBe(50)
  })
  it('parcel mode falls back to firstKg when no price', () => {
    expect(quote('TH', base({ zones: [zone({})] }), 'กรุงเทพมหานคร', '', 3000, 1)!.fee).toBe(40)
  })
  it('weight mode adds extra kg', () => {
    const d = base({ mode: 'weight' })
    expect(quote('TH', d, 'กรุงเทพมหานคร', '', 2500, 1)!.fee).toBe(40 + 2 * 10)
  })
  it('free above threshold in both modes', () => {
    for (const mode of ['parcel', 'weight'] as const) {
      const d = base({ mode, freeAbove: 500 })
      expect(quote('TH', d, 'กรุงเทพมหานคร', '', 1000, 499)!.fee).toBeGreaterThan(0)
      expect(quote('TH', d, 'กรุงเทพมหานคร', '', 1000, 500)!.fee).toBe(0)
    }
  })
  it('Bekasi is not the same city as Jakarta, Jakarta Timur is', () => {
    expect(sameCity('Jakarta Timur', 'Jakarta')).toBe(true)
    expect(sameCity('Bekasi', 'Jakarta')).toBe(false)
    const d: DeliverySettings = { set: true, mode: 'parcel', originCity: 'Jakarta', pickup: false, zones: [zone({ covers: 'CITY', price: 10000 }), zone({ id: 'y', covers: 'ISLAND', price: 15000 })] }
    expect(quote('ID', d, 'DKI Jakarta', 'Jakarta Timur', 500, 1)!.fee).toBe(10000)
    expect(quote('ID', d, 'Jawa Barat', 'Bekasi', 500, 1)!.fee).toBe(15000)
  })
})

describe('suggestFreeAbove', () => {
  it('is 3 x median rounded up to 50 / 10.000', () => {
    expect(suggestFreeAbove('TH', [{ price: 100 }, { price: 120 }, { price: 900 }])).toBe(400)
    expect(suggestFreeAbove('TH', [{ price: 111 }])).toBe(350)
    expect(suggestFreeAbove('ID', [{ price: 45000 }, { price: 89000 }])).toBe(210000)
  })
  it('ignores hidden products and falls back with none', () => {
    expect(suggestFreeAbove('TH', [{ price: 5000, hidden: true }])).toBe(500)
    expect(suggestFreeAbove('ID', [])).toBe(150000)
  })
  it('groups digits per country', () => {
    expect(groupDigits(1000, 'TH')).toBe('1,000')
    expect(groupDigits(15000, 'ID')).toBe('15.000')
  })
})
