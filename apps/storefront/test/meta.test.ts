import { describe, expect, it } from 'vitest'
import { imageFor } from '../src/lib/images'
import { cut, favicon, initial, jsonForHtml } from '../src/lib/meta'

describe('text for search results', () => {
  it('keeps short text and tidies spaces', () => expect(cut('  a\n b  ')).toBe('a b'))
  it('cuts long English between words', () => {
    const out = cut('word '.repeat(60))
    expect(out.length).toBeLessThanOrEqual(155)
    expect(out.endsWith('word…')).toBe(true)
  })
  it('never splits a Thai letter from its marks', () => {
    const text = 'น้ำพริกเผาที่อร่อยมากสำหรับทุกวัน'.repeat(12)
    for (const max of [20, 41, 77, 155]) {
      const out = cut(text, max, 'th')
      expect(out.length).toBeLessThanOrEqual(max)
      const next = text.slice(out.length - 1)
      expect(/^\p{M}/u.test(next), String(max)).toBe(false)
    }
  })
  it('picks a favicon letter, not a Thai leading vowel', () => {
    expect(initial('ร้านใบบัว')).toBe('ร')
    expect(initial('เสื้อสวย')).toBe('ส')
    expect(initial('  ✨ toko')).toBe('T')
    expect(favicon('<b>', '#000', '#fff')).toContain('data:image/svg+xml,')
  })
  it('cannot close its own script tag', () => expect(jsonForHtml({ a: '</script><!--' })).not.toContain('<'))
})

describe('pictures', () => {
  const img = imageFor('store-1', 'https://media.example/m/')
  const id = '00000000-0000-0000-0000-000000000001'
  it('picks the closest size that exists', () => {
    expect(img(`own:${id}:900x900`, 320)).toBe(`https://media.example/m/stores/store-1/${id}/320.webp`)
    expect(img(`own:${id}:900x900`, 700)).toBe(`https://media.example/m/stores/store-1/${id}/1080.webp`)
    expect(img(`own:${id}:900x900`, 1600)).toBe(`https://media.example/m/stores/store-1/${id}/1080.webp`)
    expect(img(`own:${id}:200x200`, 1080)).toBe(`https://media.example/m/stores/store-1/${id}/320.webp`)
  })
  it('serves drawn art from the app and nothing for empty keys', () => {
    expect(img('beauty-1', 640)).toBe('/_s/art/beauty-1-640.webp')
    expect(img('beauty-1', 960)).toBe('/_s/art/beauty-1.webp')
    expect(img('ph-1', 640)).toBeUndefined()
    expect(img('', 640)).toBeUndefined()
  })
})
