// The interviewer's start screen: pick country and language, then follow the steps in order
// or jump to any one. Not part of the product; it only exists to run interviews smoothly.
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { navigate } from '../lib/router'
import { useState } from 'react'
import { UiLanguageSelect, Segmented, Toggle } from '../ui/kit'
import { applyDemoKit, startInterview, resetEverything, setSampleChat } from './demoKit'
import type { Country, OrderingMode } from '../types'
import './start.css'

const S = {
  en: {
    title: 'Prototype V1 for seller interviews',
    card: 'Start an interview', cardLead: 'Resets everything, turns on demo "get paid directly" and delivery rates (no chat contact), and opens step 1. The store is not published.', startBtn: 'Start interview', jump: 'Jump to a step', jumpLead: 'Open any step directly, for example to continue after a break.',
    lead: 'Everything here is fake: no real payments, no real messages.',
    country: 'Country', ui: 'Screen language', thailand: 'Thailand', indonesia: 'Indonesia',
    demo: 'Demo settings',
    mode: 'Ordering mode for the buyer steps', reset: 'Reset everything', setupPay: 'Turn on demo payments and delivery',
    payOn: 'Demo payments and delivery are on', resetDone: 'Demo reset',
    chatSwitch: 'Sample chat contact on the store', chatHelp: 'Switch on to show the chat button and chat orders.', chatHelpOn: 'On: the store shows the chat button and chat orders.',
    s: ['Answer a few questions, get a store', 'Edit the store', 'Switch template', 'Add a product', 'Preview on a phone', 'Publish', 'Buy as a customer', 'See the order and orders counted', 'Get paid setup', 'Delivery prices (per parcel)', 'Plan page'],
    modes: { checkout_chat: 'Checkout + chat', checkout: 'Checkout only', chat: 'Chat only' },
  },
  th: {
    title: 'โปรโตไทป์ V1 สำหรับสัมภาษณ์ผู้ขาย',
    card: 'เริ่มสัมภาษณ์', cardLead: 'ล้างทุกอย่าง เปิดการรับเงินตรงและค่าส่งตัวอย่าง (ไม่มีช่องทางแชท) แล้วเปิดขั้นตอนที่ 1 ร้านจะยังไม่เผยแพร่', startBtn: 'เริ่มสัมภาษณ์', jump: 'ข้ามไปขั้นที่ต้องการ', jumpLead: 'เปิดขั้นตอนไหนก็ได้ เช่น เมื่อต้องการทำต่อหลังพัก',
    lead: 'ทุกอย่างในนี้เป็นข้อมูลสมมติ ไม่มีการจ่ายเงินหรือส่งข้อความจริง',
    country: 'ประเทศ', ui: 'ภาษาหน้าจอ', thailand: 'ไทย', indonesia: 'อินโดนีเซีย',
    demo: 'ตั้งค่าเดโม',
    mode: 'วิธีสั่งซื้อสำหรับขั้นตอนลูกค้า', reset: 'เริ่มใหม่ทั้งหมด', setupPay: 'เปิดการชำระเงินและค่าส่งตัวอย่าง',
    payOn: 'เปิดการชำระเงินและค่าส่งตัวอย่างแล้ว', resetDone: 'เริ่มเดโมใหม่แล้ว',
    chatSwitch: 'ช่องทางแชทตัวอย่างบนร้าน', chatHelp: 'เปิดเพื่อแสดงปุ่มแชทและออเดอร์ทางแชท', chatHelpOn: 'เปิดอยู่: ร้านแสดงปุ่มแชทและออเดอร์ทางแชท',
    s: ['ตอบคำถามไม่กี่ข้อ ได้ร้านพร้อมใช้', 'แก้ไขร้าน', 'เปลี่ยนเทมเพลต', 'เพิ่มสินค้า', 'ดูตัวอย่างบนมือถือ', 'เผยแพร่', 'ซื้อแบบลูกค้า', 'ดูออเดอร์และจำนวนออเดอร์ที่นับ', 'ตั้งค่ารับเงิน', 'ค่าส่ง (ต่อพัสดุ)', 'หน้าแพ็กเกจ'],
    modes: { checkout_chat: 'ชำระเงิน + แชท', checkout: 'ชำระเงินอย่างเดียว', chat: 'แชทอย่างเดียว' },
  },
  id: {
    title: 'Prototipe V1 untuk wawancara penjual',
    card: 'Mulai wawancara', cardLead: 'Hapus semua, aktifkan terima uang langsung dan tarif ongkir contoh (tanpa kontak chat), lalu buka langkah 1. Toko belum diterbitkan.', startBtn: 'Mulai wawancara', jump: 'Langsung ke satu langkah', jumpLead: 'Buka langkah mana saja, misalnya untuk melanjutkan setelah jeda.',
    lead: 'Semua di sini data contoh: tidak ada pembayaran atau pesan sungguhan.',
    country: 'Negara', ui: 'Bahasa layar', thailand: 'Thailand', indonesia: 'Indonesia',
    demo: 'Pengaturan demo',
    mode: 'Cara pesan untuk langkah pembeli', reset: 'Ulang semua', setupPay: 'Aktifkan pembayaran dan ongkir contoh',
    payOn: 'Pembayaran dan ongkir contoh sudah aktif', resetDone: 'Demo diulang',
    chatSwitch: 'Kontak chat contoh di toko', chatHelp: 'Aktifkan untuk menampilkan tombol chat dan pesanan lewat chat.', chatHelpOn: 'Aktif: toko menampilkan tombol chat dan pesanan lewat chat.',
    s: ['Jawab beberapa pertanyaan, dapat toko', 'Ubah toko', 'Ganti template', 'Tambah produk', 'Pratinjau di HP', 'Terbitkan', 'Belanja sebagai pembeli', 'Lihat pesanan dan jumlah pesanan yang dihitung', 'Atur terima uang', 'Ongkir (per paket)', 'Halaman paket'],
    modes: { checkout_chat: 'Bayar di toko + chat', checkout: 'Bayar di toko saja', chat: 'Chat saja' },
  },
}

const ROUTES = ['/onboarding', '/editor', '/editor?tab=style', '/dashboard/products/new', '/preview?device=phone', '/editor?publish=1', '/shop', '/dashboard/orders', '/dashboard/settings/payments', '/dashboard/settings/delivery', '/dashboard/plan']

export function Start() {
  const t = useT()
  const ui = useApp((s) => s.uiLocale)
  const s = S[ui]
  const country = useApp((st) => st.country)
  const setCountry = useApp((st) => st.setCountry)
  const mode = useApp((st) => st.orderingMode)
  const payments = useApp((st) => st.payments)
  const st = useApp()

  const demoReady = !!payments.direct && st.delivery.set
  const [pick, setPick] = useState<Country>(country)

  function setupDemo() {
    applyDemoKit({ publish: true })
    st.toast(s.payOn)
  }

  function begin() {
    startInterview(pick)
    navigate('/onboarding')
  }

  return (
    <main className="start">
      <header className="start-head">
        <span className="start-mark" aria-hidden>P</span>
        <span className="t-title">{t('core.brand')}</span>
        <span className="spacer" />
        <UiLanguageSelect country={pick} />
      </header>
      <div className="start-body">
        <section className="start-intro">
          <h1>{s.title}</h1>
          <p className="t-warm">{s.lead}</p>
        </section>

        <section className="card start-interview" aria-labelledby="iv-h">
          <h2 id="iv-h" className="start-iv-title">{s.card}</h2>
          <p className="t-warm" style={{ margin: 0 }}>{s.cardLead}</p>
          <div className="start-iv-row">
            <div className="field">
              <span className="t-label">{s.country}</span>
              <Segmented<Country>
                label={s.country}
                value={pick}
                onChange={setPick}
                options={[{ value: 'TH', label: s.thailand }, { value: 'ID', label: s.indonesia }]}
              />
            </div>
            <button className="btn btn-primary btn-lg" onClick={begin}>{s.startBtn}</button>
          </div>
        </section>

        <section className="card start-steps" aria-labelledby="steps-h">
          <h2 id="steps-h" className="t-title">{s.jump}</h2>
          <p className="d-sub" style={{ margin: '4px 0 0' }}>{s.jumpLead}</p>
          <ol>
            {s.s.map((label, i) => (
              <li key={i}>
                <button className="start-step" onClick={() => navigate(ROUTES[i])}>
                  <span className="start-num">{i + 1}</span>
                  <span>{label}</span>
                </button>
              </li>
            ))}
          </ol>
        </section>

        <section className="start-demo" aria-labelledby="demo-h">
          <h2 id="demo-h" className="t-title">{s.demo}</h2>
          <button className="btn btn-secondary" onClick={setupDemo} disabled={demoReady}>{demoReady ? s.payOn : s.setupPay}</button>
          <div className="field">
            <span className="t-label">{s.mode}</span>
            <Segmented<OrderingMode>
              label={s.mode}
              value={mode}
              onChange={(m) => st.setOrderingMode(m)}
              options={(['checkout_chat', 'checkout', 'chat'] as OrderingMode[]).map((m) => ({ value: m, label: s.modes[m] }))}
            />
          </div>
          <div className="field">
            <span className="t-label">{s.chatSwitch}</span>
            <div className="row" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Toggle checked={!!st.chatHandle} onChange={setSampleChat} label={s.chatSwitch} />
              <span className="t-helper">{st.chatHandle ? s.chatHelpOn : s.chatHelp}</span>
            </div>
          </div>
          <button className="btn btn-secondary" onClick={() => { resetEverything(); useApp.getState().toast(s.resetDone) }}>{s.reset}</button>
        </section>
      </div>
    </main>
  )
}
