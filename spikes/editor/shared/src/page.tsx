import { z } from "zod";
import { sectionRegistry, type SectionType } from "./sections";
import { themeToCss, type Theme } from "./theme";
import { storefrontCss } from "./css";
import type { Locale } from "./i18n";

const types = Object.keys(sectionRegistry) as [SectionType, ...SectionType[]];
export const SectionInstanceSchema = z.object({ id: z.string(), type: z.enum(types), props: z.record(z.string(), z.unknown()) });
export const PageSchema = z.object({ id: z.string(), title: z.string(), sections: z.array(SectionInstanceSchema) });
export type SectionInstance = z.infer<typeof SectionInstanceSchema>;
export type Page = z.infer<typeof PageSchema>;

/** Validate one instance's props against its section schema (throws on bad data). */
export function parseSection(s: SectionInstance) {
  return sectionRegistry[s.type].schema.parse(s.props);
}

/**
 * Pure, server-renderable page. No hooks, no client components, no hydration.
 * Returns <style> + the sections; the host (Next layout / Astro page) supplies <html>/<body>.
 */
export function renderPage(page: Page, theme: Theme, locale: Locale) {
  return (
    <div className="store" lang={locale}>
      <style dangerouslySetInnerHTML={{ __html: themeToCss(theme) + storefrontCss }} />
      {page.sections.map((s) => {
        const entry = sectionRegistry[s.type];
        const props = entry.schema.parse(s.props) as never;
        return <div key={s.id} data-section-id={s.id} data-section-type={s.type}>{(entry.render as (p: never, c: { locale: Locale }) => React.ReactNode)(props, { locale })}</div>;
      })}
    </div>
  );
}
