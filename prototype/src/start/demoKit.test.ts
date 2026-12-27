import { describe, expect, it } from 'vitest'
import { defaultZones } from '../data/sample'
import { applyDemoKit, DEMO_PROMPTPAY, startInterview } from './demoKit'
import { useAnswers } from '../onboarding/answers'
import { useD } from '../dashboard/dstore'
import { useApp } from '../state/store'

describe('default delivery zones (per parcel)', () => {
  it('TH: 40 / 60 / 80', () => expect(defaultZones('TH', 'en').map((z) => z.price)).toEqual([40, 60, 80]))
  it('ID: 10.000 / 15.000 / 30.000 / 50.000', () => expect(defaultZones('ID', 'en').map((z) => z.price)).toEqual([10000, 15000, 30000, 50000]))
  it('no invented delivery-time promise', () => defaultZones('TH', 'en').forEach((z) => expect(z.eta).not.toMatch(/\d/)))
})

describe('screen language', () => {
  const app = () => useApp.getState()
  it('opens in English and stays English when the country changes', () => {
    expect(app().uiLocale).toBe('en')
    startInterview('ID')
    expect(app().uiLocale).toBe('en')
  })
  it('a local language follows the country', () => {
    app().setUiLocale('th')
    startInterview('ID')
    expect(app().uiLocale).toBe('id')
  })
})

describe('signing in', () => {
  it('starts clean: no old store, answers or sign-in, and demo payments and delivery are on', () => {
    useApp.getState().updateDraft((d) => { d.name = 'Old shop' }, { undoable: false })
    useApp.setState({ onboarded: true })
    useAnswers.getState().set({ step: 'templates', name: 'Old shop', cats: ['food'] })
    useD.getState().set({ signedIn: true, phone: '+66812345678' })
    startInterview('ID')
    const s = useApp.getState()
    expect([s.country, s.onboarded, s.draft.name, s.live]).toEqual(['ID', false, 'Toko Saya', null])
    expect([s.payments.direct, s.delivery.set]).toEqual([true, true])
    expect([useAnswers.getState().step, useAnswers.getState().name, useAnswers.getState().cats]).toEqual(['welcome', '', []])
    expect([useD.getState().signedIn, useD.getState().phone, useD.getState().demoKit]).toEqual([false, '', true])
  })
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
