import { useEffect } from "react";
import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { Canvas, onUndoKeys } from "./Canvas";
import { Inspector } from "./Inspector";
import { SectionList } from "./SectionList";
import { useStore } from "./store";

// While dragging, the iframe must not swallow pointer events (a pointer over an iframe stops reaching the parent document).
const busy = (on: boolean) => document.body.classList.toggle("dragging", on);

export function App() {
  const { device, locale, past, future, undo, redo } = useStore();
  // No long-press: a 5 px move starts a pointer (mouse or touch) drag; the handle has touch-action:none. Keyboard: Space, arrows, Space.
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  useEffect(() => { window.addEventListener("keydown", onUndoKeys); return () => window.removeEventListener("keydown", onUndoKeys); }, []);
  const onEnd = ({ active, over }: DragEndEvent) => {
    if (active.data.current?.kind !== "list" || !over || active.id === over.id) return;
    const ids = useStore.getState().page.sections.map((s) => s.id);
    useStore.getState().reorder(ids.indexOf(String(active.id)), ids.indexOf(String(over.id)));
  };
  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={() => busy(true)} onDragEnd={(e) => { busy(false); onEnd(e); }} onDragCancel={() => busy(false)} modifiers={[({ transform }) => ({ ...transform, x: 0 })]}>
      <header className="top">
        <strong>Path C editor spike</strong>
        <div className="seg" role="group" aria-label="Device">
          {([390, 1440] as const).map((d) => <button key={d} aria-pressed={device === d} onClick={() => useStore.setState({ device: d })}>{d === 390 ? "Phone 390" : "Desktop 1440"}</button>)}
        </div>
        <div className="seg" role="group" aria-label="Language">
          {(["en", "th"] as const).map((l) => <button key={l} aria-pressed={locale === l} onClick={() => useStore.setState({ locale: l })}>{l.toUpperCase()}</button>)}
        </div>
        <div className="seg">
          <button onClick={undo} disabled={!past.length} aria-label="Undo">Undo</button>
          <button onClick={redo} disabled={!future.length} aria-label="Redo">Redo</button>
        </div>
      </header>
      <main className="work">
        <SectionList />
        <Canvas />
        <Inspector />
      </main>
    </DndContext>
  );
}
