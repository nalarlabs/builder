import { renderPage, productGridPage, softGlowBeauty, type Locale } from "@spike/shared";
// Server-only wrapper: used in .astro WITHOUT a client:* directive, so nothing is hydrated.
export default function StorePage({ locale }: { locale: Locale }) {
  return renderPage(productGridPage, softGlowBeauty, locale);
}
