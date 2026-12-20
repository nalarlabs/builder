const PRESETS = ["hero", "story", "product-1", "product-2", "product-3"];
/** Custom Puck field for the "image" control: preset picker + URL. (Real build: media library.) */
export function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div style={{ display: "grid", gap: 6 }}>
      <img src={value} alt="" style={{ width: 72, height: 72, objectFit: "cover", borderRadius: 6 }} />
      <select value={PRESETS.map((p) => `/img/${p}.webp`).includes(value) ? value : ""} onChange={(e) => onChange(e.target.value)}>
        <option value="">Custom URL</option>
        {PRESETS.map((p) => <option key={p} value={`/img/${p}.webp`}>{p}</option>)}
      </select>
      <input value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
