import { describe, expect, it } from 'vitest'
import { count, money, percent, readAmount, readPercent } from '../src/lib/numbers'

describe('reading what sellers type', () => {
  it.each([
    ['1500', 1500], ['1.500', 1500], ['1,500', 1500], ['1.500.000', 1500000], ['Rp 1.500.000', 1500000], ['Rp150.000', 150000],
    ['฿350', 350], ['1,250.50', 1250.5], ['99,50', 99.5], ['99.5', 99.5], [' 120 ', 120],
    ['120rb', 120000], ['1,5jt', 1500000], ['Rp 85 ribu', 85000], ['2.5 juta', 2500000], ['15k', 15000],
  ])('%s is %d', (text, n) => expect(readAmount(text)).toBe(n))
  it.each(['', 'abc', '-5', '12a', '1.2.3', '.', 'rb', '1,2,3jt'])('"%s" is not a number', (text) => expect(readAmount(text)).toBeNull())
  it.each([['8,25', 8.25], ['8.25', 8.25], ['8.250', 8.25], ['12%', 12], ['0', 0]])('%s percent is %d', (text, n) => expect(readPercent(text)).toBe(n))
  it.each(['', '-1', 'x', '1,2,3'])('"%s" is not a percent', (text) => expect(readPercent(text)).toBeNull())
})

describe('writing numbers per language', () => {
  it('uses commas in Thai and English, dots in Indonesian', () => {
    expect(money(8666, 'TH', 'th')).toBe('฿8,666')
    expect(money(1338000, 'ID', 'id')).toBe('Rp1.338.000')
    expect(money(1338000, 'ID', 'en')).toBe('Rp1,338,000')
    expect(count(2000, 'id')).toBe('2.000')
    expect(percent(0.0825, 'id')).toBe('8,25%')
    expect(percent(0.1712, 'th')).toBe('17.12%')
  })
})
