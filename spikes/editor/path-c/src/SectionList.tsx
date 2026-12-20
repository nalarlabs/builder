import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useStore } from "./store";
import { typeLabel } from "./labels";

export function SectionList() {
  const { page, selected } = useStore();
  return (
    <nav className="list" aria-label="Sections">
      <h2>Sections</h2>
      <SortableContext items={page.sections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
        <ol>{page.sections.map((s, i) => <Row key={s.id} id={s.id} label={typeLabel[s.type]} index={i} active={s.id === selected} />)}</ol>
      </SortableContext>
    </nav>
  );
}

function Row({ id, label, index, active }: { id: string; label: string; index: number; active: boolean }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id, data: { kind: "list" } });
  return (
    <li ref={setNodeRef} className={`row${active ? " on" : ""}${isDragging ? " drag" : ""}`} data-id={id} style={{ transform: CSS.Translate.toString(transform), transition }}
      onClick={() => useStore.setState({ selected: id, editing: null })}>
      <button ref={setActivatorNodeRef} className="handle" aria-label={`Reorder ${label}`} {...attributes} {...listeners} onClick={(e) => e.stopPropagation()}>⠿</button>
      <span>{index + 1}. {label}</span>
    </li>
  );
}
