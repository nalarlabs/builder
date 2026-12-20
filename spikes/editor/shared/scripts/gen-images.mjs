import sharp from "sharp";
import { mkdirSync } from "node:fs";
const out = new URL("../assets/img/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });
const tints = ["#F3D5D8", "#E4E8D2", "#F7E4D6", "#E9D9E6", "#F5E9C9", "#DCE8E6", "#F0D8D0", "#E5DCEB"];
// film grain so file sizes resemble real photos (flat gradients compress to ~1 KB, which would flatter the budget)
const grain = (w, h, sigma) => sharp({ create: { width: w, height: h, channels: 3, background: "#808080", noise: { type: "gaussian", mean: 128, sigma } } }).png().toBuffer();
const photo = async (w, h, c1, c2, label, q, sigma, file) => sharp(svg(w, h, c1, c2, label)).composite([{ input: await grain(w, h, sigma), blend: "soft-light" }]).webp({ quality: q }).toFile(file);
const svg = (w, h, c1, c2, label) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><rect x="${w*0.38}" y="${h*0.25}" width="${w*0.24}" height="${h*0.55}" rx="${w*0.04}" fill="#fff" fill-opacity=".85"/><rect x="${w*0.44}" y="${h*0.16}" width="${w*0.12}" height="${h*0.1}" rx="${w*0.02}" fill="#B76E79"/><text x="50%" y="${h*0.57}" font-family="sans-serif" font-size="${w*0.04}" text-anchor="middle" fill="#2D2326">${label}</text></svg>`);
for (let i = 0; i < 8; i++) await photo(400, 400, tints[i], "#FFFFFF", `No.${i + 1}`, 78, 70, `${out}product-${i + 1}.webp`);
await photo(900, 1125, "#F0C9CE", "#FBF6F3", "Soft Glow", 70, 85, `${out}hero.webp`);
await photo(720, 540, "#E4E8D2", "#FBF6F3", "Texture", 75, 80, `${out}story.webp`);
console.log("images written to", out);
