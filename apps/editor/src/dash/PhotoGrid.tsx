'use client'
import { useRef, useState } from 'react'
import { DndContext, closestCenter } from '@dnd-kit/core'
import { SortableContext, rectSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { ArrowLeft, ArrowRight, GripVertical, ImagePlus, X } from 'lucide-react'
import { MAX_PHOTOS } from '@store/schema'
import { useT } from '@/lib/words'
import { move } from './logic'
import type { Photo, usePhotos } from './photos'
import { useSorting } from './sort'

export function PhotoGrid({ x }: { x: ReturnType<typeof usePhotos> }) {
  const t = useT()
  const input = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)
  const [full, setFull] = useState(false)
  const { photos } = x, ids = photos.map((p) => p.id)
  const sorting = useSorting(ids, (id) => t('dash.prod.photoN', { n: ids.indexOf(id) + 1 }), (from, to) => x.reorder(move(photos, from, to)))
  const add = (list: FileList | null) => { const files = Array.from(list ?? []); if (files.length) setFull(!x.add(files)) }

  return (
    <div className="field">
      <span className="t-label">{t('dash.prod.photos')} <span className="d-muted">· {t('dash.prod.photoCount', { n: photos.length, max: MAX_PHOTOS })}</span></span>
      <div className="d-photogrid">
        <DndContext id="photos" sensors={sorting.sensors} collisionDetection={closestCenter} accessibility={sorting.accessibility} onDragEnd={sorting.onDragEnd}>
          <SortableContext items={ids} strategy={rectSortingStrategy}>
            {photos.map((p, i) => <Tile key={p.id} p={p} i={i} x={x} roleDescription={sorting.attributes.roleDescription} />)}
          </SortableContext>
        </DndContext>
        {photos.length < MAX_PHOTOS && (
          <button type="button" className={`d-ph d-ph-add ${over ? 'drag' : ''}`} onClick={() => input.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files) }}>
            <ImagePlus size={22} aria-hidden /><span>{t('dash.prod.addPhotos')}</span>
          </button>
        )}
      </div>
      {/* no `capture`: phones then offer both the camera and the gallery */}
      <input ref={input} type="file" accept="image/*" multiple hidden onChange={(e) => { add(e.target.files); e.target.value = '' }} />
      <span className="t-helper" role={full ? 'alert' : undefined}>{full ? t('dash.prod.photoFull', { n: MAX_PHOTOS }) : t('dash.prod.photoHelp')}</span>
    </div>
  )
}

function Tile({ p, i, x, roleDescription }: { p: Photo; i: number; x: ReturnType<typeof usePhotos>; roleDescription: string }) {
  const t = useT()
  const s = useSortable({ id: p.id, attributes: { roleDescription } })
  const n = i + 1, last = x.photos.length - 1
  const to = (at: number) => x.reorder(move(x.photos, i, at))
  return (
    <div ref={s.setNodeRef} className={`d-ph ${s.isDragging ? 'dragging' : ''}`} style={{ transform: CSS.Translate.toString(s.transform), transition: s.transition }}>
      {!p.error && <img src={x.src(p)} alt={t('dash.prod.photoN', { n })} draggable={false} loading="lazy" />}
      {!p.key && (
        <div className="d-ph-state" role={p.error ? 'alert' : 'status'}>
          {p.error ? <><span>{t(p.error)}</span><button type="button" className="btn btn-secondary btn-sm" onClick={() => x.retry(p)}>{t('core.retry')}</button></>
            : <><span className="d-spin" aria-hidden /><span>{t('dash.prod.uploading')}</span></>}
        </div>
      )}
      <button type="button" ref={s.setActivatorNodeRef} className="d-ph-btn d-ph-grip" {...s.attributes} {...s.listeners} aria-label={t('dash.sort.handle', { name: t('dash.prod.photoN', { n }) })}><GripVertical size={16} aria-hidden /></button>
      <button type="button" className="d-ph-btn d-ph-x" aria-label={t('dash.prod.removePhoto', { n })} onClick={() => x.remove(p.id)}><X size={16} aria-hidden /></button>
      {!p.error && <div className="d-ph-foot">
        <button type="button" className="d-ph-btn" aria-label={t('dash.prod.moveEarlier', { n })} disabled={i === 0} onClick={() => to(i - 1)}><ArrowLeft size={14} aria-hidden /></button>
        {i === 0 && <span className="d-cover">{t('dash.prod.cover')}</span>}
        <button type="button" className="d-ph-btn" aria-label={t('dash.prod.moveLater', { n })} disabled={i === last} onClick={() => to(i + 1)}><ArrowRight size={14} aria-hidden /></button>
      </div>}
    </div>
  )
}
