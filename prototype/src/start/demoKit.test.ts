import { describe, expect, it } from 'vitest'
import { defaultZones } from '../data/sample'
import { applyDemoKit, DEMO_PROMPTPAY } from './demoKit'
import { useApp } from '../state/store'

describe('default delivery zones (per parcel)', () => {
  it('TH: 40 / 60 / 80', () => expect(defaultZones('TH', 'en').map((z) => z.price)).toEqual([40, 60, 80]))
  it('ID: 10.000 / 15.000 / 30.000 / 50.000', () => expect(defaultZones('ID', 'en').map((z) => z.price)).toEqual([10000, 15000, 30000, 50000]))
  it('no invented delivery-time promise', () => defaultZones('TH', 'en').forEach((z) => expect(z.eta).not.toMatch(/\d/)))
})

describe('interview demo kit', () => {
  it('pays to the seller\'s own store name, with no sample chat contact', () => {
    useApp.getState().setCountry('TH')
    useApp.getState().updateDraft((d) => { d.name = 'Rin Skin' }, { undoable: false })
    applyDemoKit()
    const s = useApp.getState()
    expect(s.payments.direct).toBe(true)
    expect(s.payments.accountName).toBe('Rin Skin')
    expect(s.payments.promptpay).toBe(DEMO_PROMPTPAY)
    expect(s.payments.bank?.accountName).toBe('Rin Skin')
    expect(s.chatHandle).toBe('')
    expect(s.delivery.zones.every((z) => z.price != null)).toBe(true)
  })
})
