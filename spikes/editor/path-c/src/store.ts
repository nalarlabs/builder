import { create } from "zustand";
import { enablePatches, produceWithPatches, applyPatches, type Draft, type Patch } from "immer";
import { productGridPage, sectionRegistry, type Locale, type Page } from "@spike/shared";
enablePatches();

type Entry = { label: string; key?: string; t: number; patches: Patch[]; inverse: Patch[] };
export type Editing = { id: string; field: string } | null;
type S = {
  page: Page; past: Entry[]; future: Entry[];
  selected: string | null; hovered: string | null; editing: Editing; locale: Locale; device: 390 | 1440;
  edit(label: string, recipe: (d: Draft<Page>) => void, key?: string): void;
  setProp(id: string, path: (string | number)[], value: unknown, label: string): void;
  reorder(from: number, to: number): void;
  undo(): void; redo(): void;
};

const valid = (p: Page) => p.sections.every((s) => sectionRegistry[s.type].schema.safeParse(s.props).success);
const move = <T,>(a: T[], from: number, to: number) => { const [x] = a.splice(from, 1); a.splice(to, 0, x); };

export const useStore = create<S>()((set, get) => ({
  page: productGridPage, past: [], future: [], selected: null, hovered: null, editing: null, locale: "en", device: 1440,
  /** Run an Immer recipe, keep patches + inverse patches. Same `key` within 1.2 s merges into one undo step (typing). */
  edit(label, recipe, key) {
    const s = get();
    const [page, patches, inverse] = produceWithPatches(s.page, recipe);
    if (!patches.length || !valid(page)) return;
    const last = s.past.at(-1), t = Date.now();
    const merge = key && last?.key === key && t - last.t < 1200;
    const entry: Entry = merge ? { ...last, t, patches: [...last.patches, ...patches], inverse: [...inverse, ...last.inverse] } : { label, key, t, patches, inverse };
    set({ page, past: [...s.past.slice(0, merge ? -1 : undefined), entry], future: [] });
  },
  setProp(id, path, value, label) {
    get().edit(label, (d) => {
      const sec = d.sections.find((x) => x.id === id); if (!sec) return;
      let o: any = sec.props;
      path.slice(0, -1).forEach((k) => (o = o[k]));
      const last = path[path.length - 1];
      if (value === undefined) delete o[last]; else o[last] = value;
    }, `${id}.${path.join(".")}`);
  },
  reorder(from, to) { if (from !== to) get().edit("Move section", (d) => move(d.sections, from, to)); },
  undo() {
    const { past, future, page } = get(); const e = past.at(-1); if (!e) return;
    set({ page: applyPatches(page, e.inverse), past: past.slice(0, -1), future: [e, ...future], editing: null });
  },
  redo() {
    const { past, future, page } = get(); const [e, ...rest] = future; if (!e) return;
    set({ page: applyPatches(page, e.patches), past: [...past, { ...e, key: undefined }], future: rest, editing: null });
  },
}));
(window as any).__store = useStore; // test hook
