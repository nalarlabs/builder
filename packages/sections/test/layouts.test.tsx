// How many cards and columns a layout uses. The rule: no hole beside a big photo, and no last card alone when another number of columns avoids it.
import { describe, expect, it } from 'vitest'
import { columnsFor, shownCount } from '../src/sections/products'
import { galleryColumns, mosaicSize } from '../src/sections/content'

const holes = (cells: number, columns: number) => (columns - (cells % columns)) % columns

describe('first one big', () => {
  it('fills every row when there are enough products', () => {
    for (const set of [4, 6, 8, 12, 24]) { const n = shownCount('lead', set, 100); expect(holes(n + 3, columnsFor('lead', 4, n)), `${set}`).toBe(0); expect(n - set).toBeLessThanOrEqual(2); expect(n).toBeGreaterThanOrEqual(set) }
  })
  it('never leaves a hole beside the big card, and never hides a product', () => {
    for (let have = 3; have <= 8; have++) { const n = shownCount('lead', 8, have); expect(n).toBe(have); expect(n - 1, `${have}`).toBeGreaterThanOrEqual((columnsFor('lead', 4, n) - 2) * 2) }
  })
})
it('other layouts show what the seller chose', () => { for (const have of [3, 8, 30]) expect(shownCount('grid', 8, have)).toBe(Math.min(8, have)) })
it('an even grid has no last card alone when 3 or 4 columns avoid it', () => {
  for (let n = 3; n <= 24; n++) for (const set of [3, 4]) if (n % 3 !== 1 || n % 4 !== 1) expect(n % columnsFor('grid', set, n), `${n} in ${set}`).not.toBe(1)
  for (let n = 2; n <= 12; n++) if (n !== 1) expect(n % galleryColumns(n), `${n} photos`).not.toBe(1)
})
it('a mosaic has no holes', () => {
  for (let n = 1; n <= 12; n++) {
    const cells = Array.from({ length: n }, (_, i) => mosaicSize(i, n)).reduce((sum, s) => sum + Number(/w(\d)/.exec(s)?.[1] ?? 1) * Number(/h(\d)/.exec(s)?.[1] ?? 1), 0)
    expect(cells % 4, `${n} photos`).toBe(0)
  }
})
