import fs from 'node:fs'
import { expect, it } from 'vitest'

const read = (l: string): Record<string, string> => JSON.parse(fs.readFileSync(new URL(`../../language/messages/store/${l}.json`, import.meta.url), 'utf8'))
const vars = (s: string) => [...s.matchAll(/\{\w+\}/g)].map((m) => m[0]).sort()

it('has the same words and variables in every language', () => {
  const en = read('en')
  const keys = Object.keys(en).filter((k) => !k.startsWith('$'))
  expect(keys).toEqual([...keys].sort())
  for (const l of ['th', 'id']) {
    const other = read(l)
    expect(Object.keys(other).filter((k) => !k.startsWith('$'))).toEqual(keys)
    for (const k of keys) expect(vars(other[k]), `${l} ${k}`).toEqual(vars(en[k]))
  }
})
