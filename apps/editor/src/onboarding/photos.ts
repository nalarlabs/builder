'use client'
// Photos picked before the store exists. They stay in this browser and are sent once the store is made,
// so nothing of a person who never finishes ever reaches us. IndexedDB keeps them over a reload: a phone often
// reloads the page after its camera or photo list was open.
import { useCallback, useRef, useState } from 'react'
import { ownKey, parseOwnKey } from '@store/schema'
import { shrinkPhoto } from '@/lib/photo'

type Kept = { bytes: ArrayBuffer; type: string }
const box = <R,>(mode: IDBTransactionMode, work: (s: IDBObjectStore) => IDBRequest<R>) => new Promise<R>((ok, no) => {
  const open = indexedDB.open('onboarding', 1)
  open.onupgradeneeded = () => open.result.createObjectStore('photos')
  open.onerror = () => no(open.error)
  open.onsuccess = () => {
    const tx = open.result.transaction('photos', mode), ask = work(tx.objectStore('photos'))
    tx.oncomplete = () => { ok(ask.result); open.result.close() }
    tx.onabort = tx.onerror = () => { no(tx.error); open.result.close() }
  }
})
export const forgetPhotos = () => box('readwrite', (s) => s.clear()).catch(() => {})

/** key (like the ones in a store) → address of the picture in this browser */
export type Pictures = Record<string, string>
export function useNewPhotos() {
  const [pictures, setPictures] = useState<Pictures>({}), files = useRef(new Map<string, Blob>())
  const show = useCallback((key: string, blob: Blob) => { files.current.set(key, blob); setPictures((p) => ({ ...p, [key]: URL.createObjectURL(blob) })) }, [])
  /** Makes one photo ready. Throws for a file that is no photo. */
  const add = useCallback(async (file: File): Promise<string> => {
    const small = await shrinkPhoto(file), size = await createImageBitmap(small), key = ownKey(crypto.randomUUID(), size.width, size.height)
    size.close()
    show(key, small)
    const bytes = await small.arrayBuffer()
    await box('readwrite', (s) => s.put({ bytes, type: small.type } satisfies Kept, key)).catch(() => {}) // private window: they last until a reload
    return key
  }, [show])
  /** After a reload: brings back what is still here and says which keys are. */
  const restore = useCallback(async (keys: string[]) => {
    const found: string[] = []
    for (const key of keys) {
      if (!parseOwnKey(key)) continue
      const kept = files.current.has(key) ? undefined : await box<Kept | undefined>('readonly', (s) => s.get(key)).catch(() => undefined)
      if (kept) show(key, new Blob([kept.bytes], { type: kept.type }))
      if (files.current.has(key)) found.push(key)
    }
    return found
  }, [show])
  const fileOf = useCallback((key: string) => { const b = files.current.get(key); return b && new File([b], 'photo', { type: b.type }) }, [])
  return { pictures, add, restore, fileOf }
}
