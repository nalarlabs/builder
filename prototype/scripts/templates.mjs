// The 24 templates as we design them. build-templates.mjs turns this into docs/design/themes/*.json.
// l = layouts: header hero categories grid card featured story product-page footer chat
// home = section order. Section types with no entry start hidden and can be switched on.
const L = (s) => { const k = ['header', 'hero', 'collection-list', 'product-grid', 'card', 'featured-product', 'image-with-text', 'product-page', 'footer', 'chat-order-banner']; const v = s.split(/\s+/); if (v.length !== k.length) throw Error('need 10 layouts: ' + s); return Object.fromEntries(k.map((x, i) => [x, v[i]])) }
// home shorthand: P promo, H header, h hero, c categories, g products, f one product, s story, t good reasons, G photos, F footer. Digit = colour set.
const N = { P: 'announcement-bar', H: 'header', h: 'hero', c: 'collection-list', g: 'product-grid', f: 'featured-product', s: 'image-with-text', t: 'trust-strip', G: 'gallery', F: 'footer' }
const O = (s) => s.split(' ').map((x) => [N[x[0]], 'scheme-' + x[1]])

export const TEMPLATES = [
  // ---------- fashion ----------
  { id: 'clean-minimal-fashion', type: 'fashion', mood: 'calm', name: ['Clean Minimal', 'เรียบมินิมอล', 'Minimal Bersih'], suits: ['Basics and everyday clothes', 'เสื้อผ้าเรียบ ๆ ใส่ได้ทุกวัน', 'Baju basic untuk sehari-hari'],
    pal: { primary: '#2B3A55', accent: '#C9553D', background: '#F7F5F2', text: '#1A1A1A', sale: '#B3261E' }, head: ['Jost', 600], body: 'Inter', corners: 'soft', spacing: 'comfortable', photos: '4:5', titles: 'left', line: 'none',
    l: L('logo-center half tiles grid plain side-by-side image-left wall columns bar'), home: O('P4 H1 h1 g1 c1 s2 t1 F4') },
  { id: 'front-row', type: 'fashion', mood: 'bold', name: ['Front Row', 'แถวหน้า', 'Baris Depan'], suits: ['Party looks and statement pieces', 'ชุดออกงานและชุดเด่น', 'Baju pesta dan gaya mencolok'],
    pal: { primary: '#B80F2E', accent: '#F7B7C4', background: '#FBE3E7', text: '#2A0A12', sale: '#8E0B23', tint: 0.1 }, head: ['Fahkwang', 700], body: 'K2D', corners: 'sharp', spacing: 'comfortable', photos: '3:4', titles: 'left', line: 'none', scale: 1.3,
    l: L('logo-left words panels lead caption poster letter sheet simple bar'), home: O('H1 h3 g1 c1 s2 f3 F4') },
  { id: 'sunday-market', type: 'fashion', mood: 'warm', name: ['Sunday Market', 'ตลาดนัดวันอาทิตย์', 'Pasar Minggu'], suits: ['Many styles, new pieces often', 'หลายแบบ มีของเข้าใหม่บ่อย', 'Banyak model, sering ada yang baru'],
    pal: { primary: '#7A2E5D', accent: '#F2A900', background: '#FFF6DC', text: '#33142A', sale: '#C2361B' }, head: ['Pridi', 600], body: 'Krub', corners: 'round', spacing: 'compact', photos: '1:1', titles: 'center', line: 'none', pattern: 'awning',
    l: L('stacked shelf circles grid tag stacked overlap side centered card'), home: O('P3 H1 h1 c1 g2 s1 f2 F3') },
  // ---------- streetwear and accessories ----------
  { id: 'concrete', type: 'streetwear', mood: 'calm', name: ['Concrete', 'คอนกรีต', 'Beton'], suits: ['Streetwear and bags with a quiet look', 'สตรีทและกระเป๋าโทนเรียบ', 'Streetwear dan tas bergaya tenang'],
    pal: { primary: '#2F3331', accent: '#8FB3C2', background: '#E9EAE8', text: '#1D1F1E', sale: '#A3341F' }, head: ['Bai Jamjuree', 600], body: 'Bai Jamjuree', corners: 'sharp', spacing: 'airy', photos: '4:5', titles: 'left', line: 'thin',
    l: L('logo-left frame tiles grid-large caption band overlay wall columns floating-button'), home: O('H1 h1 g1 f4 c1 s1 F4') },
  { id: 'loud-tee', type: 'streetwear', mood: 'bold', name: ['Loud Tee', 'เสื้อเสียงดัง', 'Kaos Lantang'], suits: ['Printed tees, caps and drops', 'เสื้อยืดสกรีน หมวก และของออกใหม่', 'Kaos sablon, topi, dan rilisan baru'],
    pal: { primary: '#17130A', accent: '#FF6B3D', background: '#FFD63A', text: '#17130A', sale: '#B3200E' }, head: ['Kanit', 700], body: 'Kanit', corners: 'sharp', spacing: 'compact', photos: '1:1', titles: 'left', line: 'thick', scale: 1.35,
    l: L('stacked cover panels carousel strip poster letter sheet simple bar'), home: O('P4 H1 h1 g1 f4 c1 s1 F4') },
  { id: 'sticker-pack', type: 'streetwear', mood: 'playful', name: ['Sticker Pack', 'แผ่นสติกเกอร์', 'Paket Stiker'], suits: ['Accessories, pins and small gifts', 'เครื่องประดับ เข็มกลัด ของขวัญชิ้นเล็ก', 'Aksesori, pin, dan kado kecil'],
    pal: { primary: '#5B2BE0', accent: '#FFB23E', background: '#EFEAFF', text: '#1E1038', sale: '#C7254E' }, head: ['Kodchasan', 700], body: 'K2D', corners: 'round', spacing: 'comfortable', photos: '1:1', titles: 'center', line: 'thick', pattern: 'dots',
    l: L('logo-center product-spotlight circles grid-large boxed stacked window center centered card'), home: O('P3 H1 h3 g1 c2 f1 s1 F4') },
  // ---------- modest wear ----------
  { id: 'modest-elegant', type: 'modest', mood: 'calm', name: ['Modest Elegant', 'สง่าเรียบร้อย', 'Anggun Sopan'], suits: ['Hijab, abaya and formal wear', 'ฮิญาบ อาบายา และชุดทางการ', 'Hijab, abaya, dan busana resmi'],
    pal: { primary: '#1F5B52', accent: '#C9A15B', background: '#F8F4EE', text: '#1F1A1C', sale: '#A61E3A' }, head: ['Playfair Display', 600], body: 'Mulish', corners: 'soft', spacing: 'airy', photos: '3:4', titles: 'center', line: 'none',
    l: L('logo-center cover tiles grid-large center side-by-side overlap wall centered bar'), home: O('P3 H1 h1 c1 g1 s2 f1 t1 F4') },
  { id: 'jewel-box', type: 'modest', mood: 'bold', name: ['Jewel Box', 'กล่องอัญมณี', 'Kotak Permata'], suits: ['Festive sets and rich colours', 'ชุดเทศกาลและสีเข้ม', 'Setelan hari raya dan warna pekat'],
    pal: { primary: '#4B1D6B', accent: '#E0B04C', background: '#F7F1FB', text: '#25102F', sale: '#A3154A' }, head: ['Trirong', 700], body: 'Krub', corners: 'soft', spacing: 'comfortable', photos: '3:4', titles: 'left', line: 'thin', scale: 1.15,
    l: L('stacked half panels lead plain band overlay sheet columns card'), home: O('P4 H1 h3 c1 g1 f3 s1 t2 F4') },
  { id: 'pasir', type: 'modest', mood: 'warm', name: ['Pink Sand', 'ทรายชมพู', 'Pasir Merah Muda'], suits: ['Soft daily hijabs and long dresses', 'ฮิญาบและเดรสยาวใส่ทุกวัน', 'Hijab harian dan gamis lembut'],
    pal: { primary: '#8C3F4D', accent: '#7F9C86', background: '#F8E9E4', text: '#34181D', sale: '#A8231F' }, head: ['Taviraj', 600], body: 'Niramit', corners: 'round', spacing: 'airy', photos: '4:5', titles: 'center', line: 'none',
    l: L('logo-left frame circles carousel caption stacked letter center simple floating-button'), home: O('H1 h1 s1 g1 c2 f1 F3') },
  // ---------- beauty ----------
  { id: 'soft-glow-beauty', type: 'beauty', mood: 'calm', name: ['Soft Glow', 'เรืองนุ่ม', 'Cahaya Lembut'], suits: ['Skincare with a few products', 'สกินแคร์ที่มีสินค้าไม่กี่ตัว', 'Skincare dengan sedikit produk'],
    pal: { primary: '#B76E79', accent: '#8A9A5B', background: '#FBF6F3', text: '#2D2326', sale: '#B3261E' }, head: ['Cormorant Garamond', 600], body: 'DM Sans', corners: 'round', spacing: 'airy', photos: '1:1', titles: 'center', line: 'none',
    l: L('logo-center product-spotlight circles grid center side-by-side window side centered card'), home: O('P2 H1 h2 t1 g1 f1 s2 c1 F2') },
  { id: 'lip-tint', type: 'beauty', mood: 'bold', name: ['Lip Tint', 'ลิปทินท์', 'Warna Bibir'], suits: ['Make-up with many shades', 'เครื่องสำอางหลายเฉดสี', 'Makeup dengan banyak warna'],
    pal: { primary: '#D6104E', accent: '#FFB3C7', background: '#FFFFFF', text: '#2B0612', sale: '#9E0B38', tint: 0.12 }, head: ['Prompt', 700], body: 'Prompt', corners: 'round', spacing: 'compact', photos: '1:1', titles: 'left', line: 'none', scale: 1.2,
    l: L('logo-left half panels carousel tag poster image-right sheet simple bar'), home: O('P3 H1 h3 g1 f2 c1 s1 F3') },
  { id: 'jelly', type: 'beauty', mood: 'playful', name: ['Jelly', 'เยลลี่', 'Jeli'], suits: ['Soap, scent and self-care gifts', 'สบู่ น้ำหอม และของขวัญดูแลตัวเอง', 'Sabun, wewangian, dan kado perawatan diri'],
    pal: { primary: '#0B7A6B', accent: '#FF9DBB', background: '#E6FAF3', text: '#06312C', sale: '#C2255C' }, head: ['Mali', 700], body: 'Krub', corners: 'round', spacing: 'comfortable', photos: '1:1', titles: 'center', line: 'none', edge: 'scallop',
    l: L('stacked words circles lead boxed band overlap center columns floating-button'), home: O('H1 h2 c1 g1 f3 s1 F3') },
  // ---------- food and snacks ----------
  { id: 'bake-list', type: 'food', mood: 'calm', name: ['Bake List', 'เมนูขนมอบ', 'Daftar Kue'], suits: ['Pre-order cakes and a short menu', 'ขนมพรีออเดอร์ เมนูไม่เยอะ', 'Kue pre-order dengan menu singkat'],
    pal: { primary: '#2C4A7C', accent: '#F0BE5A', background: '#F1F5FA', text: '#17233A', sale: '#A9331D' }, head: ['Maitree', 600], body: 'Maitree', corners: 'soft', spacing: 'comfortable', photos: '1:1', titles: 'center', line: 'thin',
    l: L('logo-center frame tiles list plain stacked letter side centered card'), home: O('H1 h1 s1 g1 f2 t1 F3') },
  { id: 'chilli-jar', type: 'food', mood: 'bold', name: ['Chilli Jar', 'กระปุกพริก', 'Toples Sambal'], suits: ['Sauces, snacks and strong flavours', 'น้ำพริก ของกินเล่น รสจัด', 'Sambal, camilan, dan rasa kuat'],
    pal: { primary: '#C81E1E', accent: '#FFC531', background: '#FFFFFF', text: '#2A0B08', sale: '#A31212', tint: 0.09 }, head: ['Chonburi', 400], body: 'Prompt', corners: 'sharp', spacing: 'compact', photos: '1:1', titles: 'left', line: 'none', edge: 'zigzag', scale: 1.15,
    l: L('logo-left cover tiles grid strip poster overlay sheet simple bar'), home: O('P4 H1 h3 g1 f3 c1 s1 t2 F3') },
  { id: 'warm-kitchen-food', type: 'food', mood: 'warm', name: ['Warm Kitchen', 'ครัวอบอุ่น', 'Dapur Hangat'], suits: ['Ready meals and everyday snacks', 'อาหารพร้อมทานและขนมทั่วไป', 'Makanan siap saji dan camilan harian'],
    pal: { primary: '#D9480F', accent: '#2F7D4F', background: '#FFF8EC', text: '#2B1D14', sale: '#C62828' }, head: ['Baloo 2', 700], body: 'Nunito', corners: 'round', spacing: 'comfortable', photos: '1:1', titles: 'left', line: 'none',
    l: L('stacked shelf circles grid-large boxed side-by-side image-right side columns floating-button'), home: O('P3 H1 h1 c1 g1 t2 s1 f2 F4') },
  // ---------- home and living ----------
  { id: 'calm-home-living', type: 'home', mood: 'calm', name: ['Calm Home', 'บ้านสงบ', 'Rumah Tenang'], suits: ['Furniture, linen and tableware', 'เฟอร์นิเจอร์ ผ้า และของบนโต๊ะอาหาร', 'Furnitur, linen, dan alat makan'],
    pal: { primary: '#5C7F67', accent: '#C08A4B', background: '#F4F1EA', text: '#23261F', sale: '#B3261E' }, head: ['Plus Jakarta Sans', 700], body: 'Plus Jakarta Sans', corners: 'soft', spacing: 'comfortable', photos: '4:5', titles: 'left', line: 'thin',
    l: L('logo-left half tiles lead plain stacked overlay wall columns card'), home: O('P3 H1 h2 c1 g1 s1 f2 t1 F4') },
  { id: 'primary-room', type: 'home', mood: 'bold', name: ['Primary Room', 'ห้องสีสด', 'Ruang Warna'], suits: ['Colourful pieces and posters', 'ของแต่งบ้านสีสดและโปสเตอร์', 'Dekorasi warna-warni dan poster'],
    pal: { primary: '#1746D1', accent: '#FFD02E', background: '#FFFFFF', text: '#101828', sale: '#C81E3A', tint: 0.1 }, head: ['K2D', 700], body: 'K2D', corners: 'sharp', spacing: 'comfortable', photos: '1:1', titles: 'left', line: 'none', scale: 1.2,
    l: L('stacked frame panels grid strip band window center simple bar'), home: O('H1 h3 g1 c1 f4 s2 t1 F3') },
  { id: 'garden-corner', type: 'home', mood: 'warm', name: ['Garden Corner', 'มุมสวน', 'Pojok Taman'], suits: ['Plants, pots and candles', 'ต้นไม้ กระถาง และเทียน', 'Tanaman, pot, dan lilin'],
    pal: { primary: '#56611F', accent: '#E08A4F', background: '#EEF1E1', text: '#22260F', sale: '#A8391B' }, head: ['Niramit', 600], body: 'Niramit', corners: 'round', spacing: 'airy', photos: '4:5', titles: 'center', line: 'none',
    l: L('logo-center cover circles carousel plain side-by-side overlap side centered floating-button'), home: O('H1 h1 g1 s2 c1 f1 t2 F4') },
  // ---------- gadgets and electronics ----------
  { id: 'clear-desk', type: 'gadgets', mood: 'calm', name: ['Clear Desk', 'โต๊ะโล่ง', 'Meja Rapi'], suits: ['Chargers, cables and desk gear', 'ที่ชาร์จ สาย และของบนโต๊ะทำงาน', 'Charger, kabel, dan alat meja kerja'],
    pal: { primary: '#245B6B', accent: '#F08A3C', background: '#F3F6F7', text: '#14242B', sale: '#B3261E' }, head: ['IBM Plex Sans Thai', 600], body: 'IBM Plex Sans Thai', corners: 'soft', spacing: 'comfortable', photos: '1:1', titles: 'left', line: 'thin',
    l: L('logo-left product-spotlight tiles grid boxed band image-left side columns card'), home: O('P2 H1 h2 t1 g1 f3 c1 s2 F4') },
  { id: 'power-up', type: 'gadgets', mood: 'bold', name: ['Power Up', 'เพิ่มพลัง', 'Tambah Daya'], suits: ['Gaming, audio and lights', 'เกมมิ่ง เครื่องเสียง และไฟ', 'Gaming, audio, dan lampu'],
    pal: { primary: '#FFC83D', accent: '#8FA2FF', background: '#1B1546', text: '#F4F1FF', sale: '#FF9A8A' }, head: ['Chakra Petch', 700], body: 'Bai Jamjuree', corners: 'sharp', spacing: 'comfortable', photos: '1:1', titles: 'left', line: 'thin', scale: 1.2,
    l: L('stacked half panels lead tag poster letter center simple bar'), home: O('P3 H1 h1 g2 f3 c1 s1 F2') },
  { id: 'phone-charm', type: 'gadgets', mood: 'playful', name: ['Phone Charm', 'พวงกุญแจมือถือ', 'Gantungan HP'], suits: ['Phone cases and cute add-ons', 'เคสมือถือและของน่ารัก', 'Casing HP dan aksesori lucu'],
    pal: { primary: '#CF2F55', accent: '#FFD45C', background: '#E6F1FF', text: '#1B2550', sale: '#B01E3C' }, head: ['Itim', 400], body: 'Krub', corners: 'round', spacing: 'compact', photos: '1:1', titles: 'center', line: 'none', pattern: 'check',
    l: L('logo-center shelf circles carousel strip stacked window sheet centered floating-button'), home: O('P3 H1 h1 g2 c1 f1 s1 F3') },
  // ---------- general shops and resellers ----------
  { id: 'tidy-shelf', type: 'general', mood: 'calm', name: ['Tidy Shelf', 'ชั้นวางเรียบร้อย', 'Rak Rapi'], suits: ['A bit of everything, easy to scan', 'มีของหลายอย่าง ดูง่าย', 'Serba ada, mudah dilihat'],
    pal: { primary: '#1F7A5C', accent: '#F4B942', background: '#FFFFFF', text: '#1F2A24', sale: '#B3261E', tint: 0.07 }, head: ['Krub', 700], body: 'Krub', corners: 'soft', spacing: 'compact', photos: '1:1', titles: 'left', line: 'none',
    l: L('logo-left words tiles grid plain side-by-side image-right side simple card'), home: O('H1 h2 c1 g1 t2 f1 s1 F2') },
  { id: 'big-deal', type: 'general', mood: 'bold', name: ['Big Deal', 'ดีลใหญ่', 'Promo Besar'], suits: ['Shops that run price drops', 'ร้านที่ลดราคาบ่อย', 'Toko yang sering kasih diskon'],
    pal: { primary: '#A8005A', accent: '#FFD83D', background: '#FFFDF2', text: '#33061F', sale: '#C4161C' }, head: ['Kanit', 700], body: 'Sarabun', corners: 'soft', spacing: 'compact', photos: '1:1', titles: 'left', line: 'none', edge: 'zigzag', scale: 1.15,
    l: L('stacked product-spotlight tiles carousel tag band image-left sheet columns bar'), home: O('P4 H3 h1 g1 c2 f3 t1 s1 F4') },
  { id: 'corner-shop', type: 'general', mood: 'warm', name: ['Corner Shop', 'ร้านหัวมุม', 'Warung Pojok'], suits: ['Neighbourhood shops and refills', 'ร้านแถวบ้านและของใช้ประจำ', 'Warung dan kebutuhan harian'],
    pal: { primary: '#20603D', accent: '#F0A33A', background: '#EDF5EA', text: '#1D2A1F', sale: '#B8371B' }, head: ['Sriracha', 400], body: 'Sarabun', corners: 'round', spacing: 'comfortable', photos: '1:1', titles: 'center', line: 'none', pattern: 'check',
    l: L('logo-center frame panels list boxed stacked overlap center centered floating-button'), home: O('P3 H1 h2 g1 c1 s1 t1 F3') },
]
