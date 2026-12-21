import { describe, it, expect } from 'vitest'
import { crc16, promptpayPayload } from '../promptpay'
import { uniqueAmount, addUnique, fromPrice, variantPrice, isVisibleProduct } from '../payments'

describe('promptpay', () => {
  it('CRC16-CCITT matches the standard check value', () => {
    expect(crc16('123456789')).toBe('29B1')
  })
  it('builds a dynamic payload for a phone number with a valid CRC', () => {
    const p = promptpayPayload('0899999999', 4.22)
    expect(p.startsWith('000201010212')).toBe(true)
    expect(p).toContain('0016A000000677010111')
    expect(p).toContain('01130066899999999')
    expect(p).toContain('54044.22')
    expect(p).toContain('5802TH')
    const body = p.slice(0, -4)
    expect(body.endsWith('6304')).toBe(true)
    expect(p.slice(-4)).toBe(crc16(body))
  })
  it('static payload without amount, and national id', () => {
    const p = promptpayPayload('1-2345-67890-12-3')
    expect(p.startsWith('000201010211')).toBe(true)
    expect(p).toContain('02131234567890123')
    expect(p).not.toContain('5404')
  })
  it('rejects a bad id', () => {
    expect(() => promptpayPayload('123')).toThrow()
  })
})

describe('unique amount', () => {
  it('TH is 0.01–0.99 and ID is 1–999', () => {
    for (let i = 0; i < 50; i++) {
      const th = uniqueAmount('TH', [])
      const id = uniqueAmount('ID', [])
      expect(th).toBeGreaterThanOrEqual(0.01); expect(th).toBeLessThanOrEqual(0.99)
      expect(id).toBeGreaterThanOrEqual(1); expect(id).toBeLessThanOrEqual(999); expect(Number.isInteger(id)).toBe(true)
    }
  })
  it('is unique among open transfer orders', () => {
    const open = [{ status: 'waiting_payment' as const, uniqueAdd: 0.37 }, { status: 'slip_received' as const, uniqueAdd: 0.38 }, { status: 'paid' as const, uniqueAdd: 0.39 }]
    expect(uniqueAmount('TH', open, () => 36 / 99)).toBe(0.39) // 0.37 and 0.38 are open, 0.39 is free (paid)
    const all = Array.from({ length: 998 }, (_, i) => ({ status: 'waiting_payment' as const, uniqueAdd: i + 1 }))
    expect(uniqueAmount('ID', all, () => 0)).toBe(999)
  })
  it('adds without float crumbs', () => {
    expect(addUnique(1290, 0.37)).toBe(1290.37)
    expect(addUnique(149000, 237)).toBe(149237)
  })
})

describe('variant prices', () => {
  const p = { price: 150, variantPrices: { S: 120, M: 150, L: 180 } }
  it('From price only when prices differ', () => {
    expect(fromPrice(p)).toBe(120)
    expect(fromPrice({ price: 150 })).toBeNull()
    expect(fromPrice({ price: 150, variantPrices: { S: 150 } })).toBeNull()
  })
  it('chosen variant price', () => {
    expect(variantPrice(p, 'L')).toBe(180)
    expect(variantPrice(p, 'Red / S')).toBe(120)
    expect(variantPrice(p, 'XL')).toBe(150)
    expect(variantPrice(p)).toBe(150)
  })
  it('hidden and sample products are not visible', () => {
    const b = { id: 'a', name: 'a', price: 1, description: '', art: 'x', weightG: 1 }
    expect(isVisibleProduct(b)).toBe(true)
    expect(isVisibleProduct({ ...b, hidden: true })).toBe(false)
    expect(isVisibleProduct({ ...b, sample: true })).toBe(false)
    expect(isVisibleProduct({ ...b, hideWhenSoldOut: true, stock: 0 })).toBe(false)
    expect(isVisibleProduct({ ...b, hideWhenSoldOut: true, stock: 2 })).toBe(true)
  })
})
