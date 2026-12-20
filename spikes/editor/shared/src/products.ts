import type { LText } from "./i18n";
export type Product = { id: string; name: LText; price: number; compareAt?: number; image: string; alt: LText };
const p = (n: number, en: string, th: string, price: number, compareAt?: number): Product => ({
  id: `p${n}`, name: { en, th }, price, compareAt, image: `/img/product-${n}.webp`, alt: { en, th },
});
/** Prices in integer minor units of THB (no decimals => baht). */
export const products: Product[] = [
  p(1, "Rose Hydrating Serum 30 ml", "เซรั่มบำรุงผิวกุหลาบ 30 มล.", 890),
  p(2, "Calming Cica Cream 50 ml", "ครีมใบบัวบก ปลอบประโลมผิว 50 มล.", 690, 790),
  p(3, "Gentle Foam Cleanser 120 ml", "โฟมล้างหน้าอ่อนโยน 120 มล.", 420),
  p(4, "Soft Glow Sunscreen SPF50", "กันแดดซอฟต์โกลว์ SPF50", 550),
  p(5, "Overnight Lip Mask", "ลิปมาสก์ก่อนนอน", 320),
  p(6, "Vitamin C Brightening Toner", "โทนเนอร์วิตามินซี", 480, 560),
  p(7, "Silk Eye Cream 15 ml", "อายครีมซิลค์ 15 มล.", 760),
  p(8, "Daily Care Gift Set", "เซ็ตของขวัญดูแลผิวประจำวัน", 1590),
];
export const formatMoney = (n: number, locale: string) =>
  new Intl.NumberFormat(locale === "th" ? "th-TH" : "en-US", { style: "currency", currency: "THB", maximumFractionDigits: 0 }).format(n);
