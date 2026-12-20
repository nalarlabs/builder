import { StrictMode, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Puck, Render, type Data } from "@puckeditor/core";
import "@puckeditor/core/puck.css";
import { productGridPage, renderPage, softGlowBeauty, type Locale } from "@spike/shared";
import { buildConfig, dataToPage, pageToData } from "./adapter";

const params = new URLSearchParams(location.search);
const initial = pageToData(productGridPage);
const VIEWPORTS = [{ width: 390, height: "auto" as const, label: "Phone 390", icon: "Smartphone" as const }, { width: 1440, height: "auto" as const, label: "Desktop 1440", icon: "Monitor" as const }];

function Editor() {
  const [locale, setLocale] = useState<Locale>((params.get("locale") as Locale) || "en");
  const [advanced, setAdvanced] = useState(params.get("advanced") !== "0");
  const config = useMemo(() => buildConfig(locale, advanced), [locale, advanced]);
  const latest = useRef<Data>(initial);
  const onChange = (d: Data) => { latest.current = d; (window as any).__data = d; (window as any).__page = dataToPage(d); };
  return (
    <Puck
      config={config}
      data={initial}
      onChange={onChange}
      viewports={VIEWPORTS}
      ui={params.get("preview") ? { previewMode: "interactive" } : undefined}
      onPublish={(d) => { (window as any).__published = dataToPage(d); }}
      overrides={{
        headerActions: ({ children }) => (
          <>
            <div role="group" aria-label="Editing language" style={{ display: "flex", gap: 4 }}>
              {(["en", "th"] as const).map((l) => (
                <button key={l} data-locale={l} aria-pressed={locale === l} onClick={() => setLocale(l)}
                  style={{ padding: "4px 10px", borderRadius: 6, border: "1px solid #ccc", background: locale === l ? "#222" : "#fff", color: locale === l ? "#fff" : "#222", cursor: "pointer" }}>{l.toUpperCase()}</button>
              ))}
            </div>
            <label style={{ fontSize: 13, display: "flex", gap: 4, alignItems: "center" }}><input type="checkbox" data-testid="more-options" checked={advanced} onChange={(e) => setAdvanced(e.target.checked)} />More options</label>
            {children}
          </>
        ),
      }}
    />
  );
}
// ?render=1 renders the saved data with Puck's <Render> (no editor chrome) for the same-output check.
function Preview() {
  const locale = (params.get("locale") as Locale) || "en";
  return <Render config={buildConfig(locale)} data={initial} />;
}
// ?ref=1 is the reference: the exact renderPage() output the storefront uses, client-rendered.
const Ref = () => renderPage(productGridPage, softGlowBeauty, ((params.get("locale") as Locale) || "en"));
createRoot(document.getElementById("root")!).render(<StrictMode>{params.get("ref") ? <Ref /> : params.get("render") ? <Preview /> : <Editor />}</StrictMode>);
