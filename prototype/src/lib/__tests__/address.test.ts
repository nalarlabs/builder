import { describe, it, expect } from 'vitest'
import { TH_PROVINCES, ID_PROVINCES, lookupPostcode, guessPlace, quoteProvince } from '../../storefront/address'

describe('address data', () => {
  it('has all 77 Thai provinces, no duplicates', () => {
    expect(TH_PROVINCES.length).toBe(77)
    expect(new Set(TH_PROVINCES.map((p) => p.name)).size).toBe(77)
  })
  it('has 38 Indonesian provinces', () => { expect(ID_PROVINCES.length).toBe(38) })
  it('fills the right province for Thai and Indonesian postcodes', () => {
    expect(lookupPostcode('TH', '50200')).toEqual({ province: 'เชียงใหม่', city: 'เมืองเชียงใหม่' })
    expect(lookupPostcode('TH', '10330')?.city).toBe('เขตปทุมวัน')
    expect(lookupPostcode('TH', '10999')).toEqual({ province: 'กรุงเทพมหานคร', city: '' }) // never a wrong district
    expect(lookupPostcode('TH', '83110')?.province).toBe('ภูเก็ต')
    expect(lookupPostcode('ID', '40111')).toEqual({ province: 'Jawa Barat', city: 'Bandung' })
    expect(lookupPostcode('ID', '55281')?.province).toBe('DI Yogyakarta')
    expect(lookupPostcode('ID', '123')).toBeUndefined()
  })
  it('guesses a place from a free address', () => {
    expect(guessPlace('TH', '12/3 ซอยสุขุมวิท 10110')?.province).toBe('กรุงเทพมหานคร')
    expect(guessPlace('ID', 'Jl. Melati 5, Bandung 40115')?.province).toBe('Jawa Barat')
    expect(guessPlace('ID', 'Jl. Melati 5, Bali')?.province).toBe('Bali')
    expect(guessPlace('TH', 'บ้านเลขที่ 5')).toBeUndefined()
  })
  it('maps unlisted provinces to one delivery.ts knows', () => {
    expect(quoteProvince('TH', 'ตาก')).toBe('เชียงใหม่')
    expect(quoteProvince('TH', 'ภูเก็ต')).toBe('ภูเก็ต')
    expect(quoteProvince('ID', 'Aceh')).toBe('Bali')
  })
})
