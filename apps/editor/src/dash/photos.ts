'use client'
// The photos of one product while it is being edited: each uploads on its own and can fail on its own.
import { useEffect, useRef, useState } from 'react'
import { MAX_PHOTOS } from '@store/schema'
import { errorKey } from '@/lib/api'
import { uploadPhoto } from '@/lib/photo'
import { pictureUrl } from '@/lib/pictures'
import { useApp } from '@/state/app'

export interface Photo { id: string; key?: string; file?: File; url?: string; error?: string }

export function usePhotos(initial: string[]) {
  const storeId = useApp((s) => s.store.id), mediaBase = useApp((s) => s.site.mediaBase)
  const saved = (keys: string[]): Photo[] => keys.map((key) => ({ id: key, key }))
  const [photos, setPhotos] = useState<Photo[]>(() => saved(initial))
  const queue = useRef(Promise.resolve()), gone = useRef(new Set<string>()), urls = useRef(new Set<string>())
  useEffect(() => () => urls.current.forEach((u) => URL.revokeObjectURL(u)), [])

  const patch = (id: string, x: Partial<Photo>) => setPhotos((all) => all.map((p) => (p.id === id ? { ...p, ...x } : p)))
  // one at a time: phone networks do better, and the phone does not shrink nine photos at once
  const send = (id: string, file: File) => {
    queue.current = queue.current.then(async () => {
      if (gone.current.has(id)) return
      try { patch(id, { key: await uploadPhoto(storeId, file) }) } catch (e) { patch(id, { error: errorKey(e) }) }
    })
  }
  return {
    photos,
    src: (p: Photo) => p.url ?? pictureUrl(mediaBase, storeId, p.key, 320),
    /** False when some did not fit. */
    add: (files: File[]) => {
      const some = files.slice(0, Math.max(0, MAX_PHOTOS - photos.length))
      const added = some.map((file): Photo => ({ id: crypto.randomUUID(), file, url: URL.createObjectURL(file) }))
      added.forEach((p) => urls.current.add(p.url!))
      setPhotos((all) => [...all, ...added].slice(0, MAX_PHOTOS))
      added.forEach((p) => send(p.id, p.file!))
      return some.length === files.length
    },
    retry: (p: Photo) => { patch(p.id, { error: undefined }); send(p.id, p.file!) },
    remove: (id: string) => { gone.current.add(id); setPhotos((all) => all.filter((p) => p.id !== id)) },
    reorder: (next: Photo[]) => setPhotos(next),
    reset: (keys: string[]) => { photos.forEach((p) => gone.current.add(p.id)); setPhotos(saved(keys)) },
  }
}
