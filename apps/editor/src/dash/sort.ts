'use client'
import { KeyboardSensor, PointerSensor, useSensor, useSensors, type DragEndEvent, type UniqueIdentifier } from '@dnd-kit/core'
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { useT } from '@/lib/words'

/**
 * Drag to reorder by mouse, finger or keyboard. Only the handle listens (with touch-action: none), so a finger
 * drags at once without a long press and the page still scrolls everywhere else.
 */
export function useSorting(ids: string[], nameOf: (id: string) => string, onMove: (from: number, to: number) => void) {
  const t = useT()
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }))
  const at = (id: UniqueIdentifier) => ids.indexOf(String(id))
  const say = (key: string, id: UniqueIdentifier, over?: UniqueIdentifier) => t(key, { name: nameOf(String(id)), n: at(over ?? id) + 1, total: ids.length })
  return {
    sensors,
    // the library's own screen reader sentences are English only
    accessibility: {
      screenReaderInstructions: { draggable: t('dash.sort.help') },
      announcements: {
        onDragStart: ({ active }: { active: { id: UniqueIdentifier } }) => say('dash.sort.picked', active.id),
        onDragOver: ({ active, over }: DragEndEvent) => (over ? say('dash.sort.over', active.id, over.id) : undefined),
        onDragEnd: ({ active, over }: DragEndEvent) => say('dash.sort.dropped', active.id, over?.id),
        onDragCancel: ({ active }: DragEndEvent) => say('dash.sort.cancel', active.id),
      },
    },
    onDragEnd: ({ active, over }: DragEndEvent) => { if (over && active.id !== over.id) onMove(at(active.id), at(over.id)) },
    attributes: { roleDescription: t('dash.sort.role') },
  }
}
