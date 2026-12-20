// Import products from a spreadsheet (PRD AC-PRD-6): template, preview with per-row errors, nothing saved until confirmed.
import { useRef, useState } from 'react'
import { Download, FileSpreadsheet } from 'lucide-react'
import { useApp } from '../state/store'
import { useT } from '../i18n'
import { Modal } from '../ui/kit'
import { uid } from '../lib/format'
import type { Product } from '../types'

interface Row { name: string; price: string; stock: string; desc: string }

const SAMPLE: Record<'TH' | 'ID', Row[]> = {
  TH: [
    { name: 'เซรั่มวิตามินซี 30 มล.', price: '490', stock: '24', desc: 'ผิวกระจ่างใส' },
    { name: 'ลิปบาล์มน้ำผึ้ง', price: '120', stock: '60', desc: 'ชุ่มชื้นยาวนาน' },
    { name: 'ครีมกันแดด SPF50', price: '', stock: '18', desc: 'เบาสบาย ไม่เหนอะหนะ' },
    { name: 'มาส์กหน้าใบบัวบก (กล่อง 5 ชิ้น)', price: '250', stock: '30', desc: '' },
    { name: 'สบู่ล้างหน้าอ่อนโยน', price: '95', stock: '40', desc: '' },
    { name: 'แปรงแต่งหน้า', price: 'ราคาพิเศษ', stock: '12', desc: '' },
    { name: 'โฟมล้างหน้า 100 มล.', price: '180', stock: '35', desc: '' },
    { name: 'ที่คาดผมผ้าฝ้าย', price: '60', stock: '50', desc: '' },
  ],
  ID: [
    { name: 'Serum vitamin C 30 ml', price: '149000', stock: '24', desc: 'Kulit tampak cerah' },
    { name: 'Lip balm madu', price: '45000', stock: '60', desc: 'Melembapkan lama' },
    { name: 'Tabir surya SPF50', price: '', stock: '18', desc: 'Ringan, tidak lengket' },
    { name: 'Masker pegagan (isi 5)', price: '89000', stock: '30', desc: '' },
    { name: 'Sabun wajah lembut', price: '35000', stock: '40', desc: '' },
    { name: 'Kuas rias', price: 'harga khusus', stock: '12', desc: '' },
    { name: 'Facial wash 100 ml', price: '65000', stock: '35', desc: '' },
    { name: 'Bandana katun', price: '25000', stock: '50', desc: '' },
  ],
}

export function ImportDialog({ onClose }: { onClose: () => void }) {
  const t = useT()
  const app = useApp()
  const [rows, setRows] = useState<Row[] | null>(null)
  const [drag, setDrag] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const load = () => setRows(SAMPLE[app.country].map((r) => ({ ...r })))

  const check = (r: Row): string[] => {
    const e: string[] = []
    if (!r.name.trim()) e.push(t('dash.imp.errName'))
    if (!r.price.trim()) e.push(t('dash.imp.errPriceMissing'))
    else if (!/^\d+$/.test(r.price.trim()) || Number(r.price) <= 0) e.push(t('dash.imp.errPriceNum', { ex: app.country === 'TH' ? '250' : '25000' }))
    if (r.stock.trim() && !/^\d+$/.test(r.stock.trim())) e.push(t('dash.imp.errStock'))
    return e
  }
  const priceBad = (r: Row) => !/^\d+$/.test(r.price.trim()) || Number(r.price) <= 0
  const errs = rows?.map(check) ?? []
  const bad = errs.filter((e) => e.length).length
  const good = (rows?.length ?? 0) - bad

  function doImport() {
    if (!rows) return
    const cat = (app.products[0]?.art ?? 'beauty-1').split('-')[0]
    let n = 0
    rows.forEach((r, i) => {
      if (errs[i].length) return
      const p: Product = { id: uid('i'), name: r.name.trim(), price: Number(r.price), description: r.desc, art: `${cat}-${(n % 4) + 1}`, stock: r.stock.trim() ? Number(r.stock) : undefined, weightG: 500 }
      app.upsertProduct(p)
      n++
    })
    app.toast(t('dash.imp.done', { n }))
    onClose()
  }

  const update = (i: number, patch: Partial<Row>) => setRows((rs) => rs!.map((r, j) => (j === i ? { ...r, ...patch } : r)))

  return (
    <Modal
      wide
      title={t('dash.imp.title')}
      onClose={onClose}
      footer={
        rows ? (
          <>
            <button className="btn btn-text" onClick={() => setRows(null)}>{t('dash.imp.another')}</button>
            {bad === 0
              ? <button className="btn btn-primary" onClick={doImport}>{t('dash.imp.importN', { n: rows.length })}</button>
              : <button className="btn btn-primary" onClick={doImport} disabled={good === 0}>{t('dash.imp.importGood', { n: good })}</button>}
          </>
        ) : <button className="btn btn-secondary" onClick={onClose}>{t('core.cancel')}</button>
      }
    >
      {!rows ? (
        <div className="d-stack">
          <p className="t-warm" style={{ margin: 0 }}>{t('dash.imp.lead')}</p>
          <div className="row" style={{ flexWrap: 'wrap' }}>
            <button className="btn btn-secondary btn-sm" onClick={() => app.toast(t('dash.imp.tplToast'))}><Download size={14} />{t('dash.imp.template')}</button>
            <span className="t-helper">{t('dash.imp.tplHelp')}</span>
          </div>
          <div
            className="d-drop"
            style={drag ? { borderColor: 'var(--color-primary)', background: 'var(--color-primary-tint)' } : undefined}
            onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); load() }}
          >
            <FileSpreadsheet size={28} className="d-muted" />
            <b>{t('dash.imp.drop')}</b>
            <span className="t-helper">{t('dash.imp.formats')}</span>
            <input ref={fileRef} type="file" accept=".csv,.xlsx" hidden onChange={() => load()} />
            <div className="row" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => fileRef.current?.click()}>{t('dash.imp.choose')}</button>
              <button className="btn btn-ghost btn-sm" onClick={load}>{t('dash.imp.sample')}</button>
            </div>
          </div>
          <p className="t-helper" style={{ margin: 0 }}>{t('dash.imp.demoNote')}</p>
        </div>
      ) : (
        <div className="d-stack" style={{ gap: 12 }}>
          <p style={{ margin: 0 }}><b>{t('dash.imp.found', { n: rows.length })}</b>{' '}<span className="t-warm">{bad ? t('dash.imp.foundBad', { n: bad }) : t('dash.imp.foundGood')}</span></p>
          <div style={{ overflowX: 'auto', border: '1px solid var(--color-border)', borderRadius: 'var(--r)' }}>
            <table className="d-ptable">
              <thead><tr><th>#</th><th>{t('dash.prod.name')}</th><th>{t('dash.prod.price')}</th><th>{t('dash.prod.stock')}</th><th>{t('dash.imp.check')}</th></tr></thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className={errs[i].length ? 'bad' : ''}>
                    <td>{i + 1}</td>
                    <td style={{ minWidth: 160 }}>{r.name || <span className="d-muted">—</span>}</td>
                    <td>{priceBad(r) ? <input className="input error" style={{ minHeight: 30, width: 96 }} aria-label={t('dash.prod.price')} value={r.price} onChange={(e) => update(i, { price: e.target.value })} /> : r.price}</td>
                    <td>{r.stock}</td>
                    <td style={{ minWidth: 180 }}>{errs[i].length ? <span className="err">{errs[i].join(' ')}</span> : <span className="badge badge-success">{t('dash.imp.ok')}</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {bad > 0 && <p className="t-helper" style={{ margin: 0 }}>{t('dash.imp.fixHint')}</p>}
        </div>
      )}
    </Modal>
  )
}
