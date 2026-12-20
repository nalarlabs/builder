import type { Page } from "./page";
const lnk = (en: string, th: string, href = "#") => ({ label: { en, th }, href });

/** Product-grid home page used for all measurements. */
export const productGridPage: Page = {
  id: "home",
  title: "Home",
  sections: [
    { id: "s-header", type: "header", props: { scheme: "scheme-1", variant: "logo-center", logoText: { en: "Soft Glow", th: "ซอฟต์โกลว์" }, nav: [lnk("Shop", "สินค้า"), lnk("About", "เกี่ยวกับเรา"), lnk("Contact", "ติดต่อ")] } },
    { id: "s-hero", type: "hero", props: { scheme: "scheme-2", variant: "split", eyebrow: { en: "New season skincare", th: "สกินแคร์ใหม่" }, heading: { en: "Gentle care for glowing skin", th: "ดูแลผิวอย่างอ่อนโยน ให้ผิวโกลว์" }, body: { en: "Small-batch formulas, plain ingredients, and a routine you can keep. Ask us which one suits your skin.", th: "สูตรผลิตน้อยชิ้น ส่วนผสมเรียบง่าย ทำตามได้ทุกวัน ถามเราได้เลยว่าตัวไหนเหมาะกับผิวคุณ" }, ctaLabel: { en: "Shop the range", th: "เลือกซื้อสินค้า" }, ctaHref: "#shop", image: "/img/hero.webp", imageAlt: { en: "Serum bottle on a soft pink surface", th: "ขวดเซรั่มบนพื้นผิวสีชมพูอ่อน" } } },
    { id: "s-grid", type: "product-grid", props: { scheme: "scheme-1", variant: "grid", heading: { en: "Our bestsellers", th: "สินค้าขายดี" }, limit: 8 } },
    { id: "s-iwt", type: "image-with-text", props: { scheme: "scheme-2", variant: "image-right", heading: { en: "Made for humid weather", th: "ออกแบบมาสำหรับอากาศร้อนชื้น" }, body: { en: "Light textures that sink in fast. Tested on real skin in Bangkok and Jakarta summers.", th: "เนื้อบางเบา ซึมเร็ว ทดลองใช้จริงในหน้าร้อนของกรุงเทพฯ" }, image: "/img/story.webp", imageAlt: { en: "Cream texture close-up", th: "ภาพใกล้เนื้อครีม" } } },
    { id: "s-footer", type: "footer", props: { scheme: "scheme-4", variant: "centered", note: { en: "Order through LINE or checkout. Ships in 1 to 2 days.", th: "สั่งซื้อผ่าน LINE หรือชำระเงินในร้าน จัดส่งภายใน 1-2 วัน" }, links: [lnk("Shipping", "การจัดส่ง"), lnk("Returns", "การคืนสินค้า"), lnk("LINE", "LINE")] } },
  ],
};
/** Two stores for the revalidation test. */
export const stores: Record<string, { name: string; page: Page }> = {
  "store-a": { name: "Store A", page: productGridPage },
  "store-b": { name: "Store B", page: { ...productGridPage, sections: productGridPage.sections.map((s) => s.type === "hero" ? { ...s, props: { ...s.props, heading: { en: "Store B heading", th: "หัวข้อร้าน B" } } } : s) } },
};
