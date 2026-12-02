// All content is taken from https://tamoilfield.org/ and https://shop.tamoilfield.org/ (read Dec 2026).
// Nothing here is invented: when the source gave no detail, the entry stays short.

const WP = 'https://tamoilfield.org/wp-content/uploads';

export const contact = {
  email: 'info@tamoilfield.org',
  careers: 'careers@tamoilfield.com',
  phone: '+20227364529',
  phoneLabel: '+20 2 2736 4529',
  whatsapp: '201222294948',
  whatsappLabel: '+20 122 229 4948',
};

export const offices = [
  {
    id: 'new-cairo',
    name: 'New Cairo branch',
    lines: ['Eastown, SODIC, Commercial Building 2', 'Floor 3, Office 8', 'New Cairo, Cairo'],
    phones: [{ label: 'Tel', value: '+20 2 2736 4529', href: 'tel:+20227364529' }],
    fax: '+20 2 2736 0659',
    map: 'https://www.google.com/maps?q=Eastown+SODIC,+2G79%2B898,+New+Cairo,+Cairo+Governorate&output=embed',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=Eastown+-+SODIC,+2G79%2B898,+New+Cairo+1,+Cairo+Governorate',
  },
  {
    id: 'head-office',
    name: 'Head office, Zamalek',
    lines: ['4D Gezira Street', 'Zamalek, Cairo'],
    phones: [{ label: 'Tel', value: '+20 2 2736 4529', href: 'tel:+20227364529' }],
    fax: '+20 2 2736 0659',
    map: 'https://www.google.com/maps?q=4D+Gezira+Street,+Zamalek,+Cairo,+Egypt&output=embed',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=4D+Gezira+Street,+Zamalek,+Cairo,+Egypt',
  },
  {
    id: 'freezone',
    name: 'Duty Free Zone facility',
    lines: ['Um Zoghyou, Amreya', 'Alexandria'],
    phones: [
      { label: 'Tel', value: '+20 3 302 0168', href: 'tel:+2033020168' },
      { label: 'Tel', value: '+20 3 302 0235', href: 'tel:+2033020235' },
    ],
    fax: '+20 3 302 0678',
    map: 'https://www.google.com/maps?q=Om+Zoghyou,+Amreya,+Alexandria,+Egypt&output=embed',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=Om+Zoghyou,+Amreya,+Alexandria,+Egypt',
  },
  {
    id: 'alexandria',
    name: 'Alexandria sales office',
    lines: ['Villa 69, Khalil El Masry Street', 'Kafr Abdo, Alexandria'],
    phones: [{ label: 'Tel / Fax', value: '+20 3 543 0629', href: 'tel:+2035430629' }],
    fax: null,
    map: 'https://www.google.com/maps?q=Khalil+El+Masry+Street,+Kafr+Abdo,+Alexandria,+Egypt&output=embed',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=Khalil+El+Masry,+Kafr+Abdo,+Alexandria,+Egypt',
  },
];

// Oilfield principals. `origin` (lat, lon of the partner home base) is set only where it is well
// known and is used only to draw arcs on the 3D globe; unknown stays null.
export const principals = [
  {
    id: 'baker-hughes',
    name: 'Baker Hughes',
    role: 'Channel partner',
    what: 'Artificial lift systems, including electrical submersible pumps serviced at our Amreya workshop.',
    logo: `${WP}/2023/04/BHlogo-1.png`,
    link: 'https://tamoilfield.org/baker-hughes-tam/',
    origin: [29.76, -95.37],
  },
  {
    id: 'mokveld',
    name: 'Mokveld',
    role: 'Valves',
    what: 'Engineered valve systems: control, shut-off and check valves, and HIPPS.',
    logo: `${WP}/2022/02/Mokveld.png`,
    link: 'http://www.mokveldm.com/attachments/article/20/Brochure%201.pdf',
    origin: [52.01, 4.71],
  },
  {
    id: 'nov',
    name: 'NOV',
    role: 'Artificial lift',
    what: 'Progressive cavity pump and rod pump systems.',
    logo: `${WP}/2024/01/Nov-Logo-Full-Color.png`,
    link: 'https://tamoilfield.org/tam-nov-egyps-2023/',
    origin: [29.76, -95.37],
  },
  {
    id: 'pft',
    name: 'Power Feed-Thru Systems & Connectors',
    role: 'ESP connectors',
    what: 'Connector systems for ESP artificial lift.',
    logo: `${WP}/2023/02/2013_Gator_bigTM_SpotColor.png`,
    link: 'https://tamoilfield.org/pft',
    origin: [29.95, -95.55],
  },
  {
    id: 'styrecast',
    name: 'Styrecast',
    role: 'Cable protection',
    what: 'Cable protectors, MLE protectors, cross-coupling cable protectors and centralizers.',
    logo: `${WP}/2023/02/styercast-logo.png`,
    darkLogo: true, // white artwork, needs a dark tile
    link: 'https://tamoilfield.org/styrecast/',
    origin: null,
  },
  {
    id: 'phoenix',
    name: 'Phoenix Oilfield Services',
    role: 'Supplies',
    what: 'Oilfield supplies, equipment and parts.',
    logo: `${WP}/2023/01/phoenix-e1704645956873.png`,
    link: null,
    origin: null,
  },
  {
    id: 'dresser',
    name: 'Dresser',
    role: 'Partner',
    what: 'Listed among Tam’s oilfield service partners.',
    logo: `${WP}/2023/01/dresser-e1704645899501.png`,
    link: null,
    origin: null,
  },
  {
    id: 'texsteam',
    name: 'TEXSTEAM',
    role: 'Partner',
    what: 'Listed among Tam’s oilfield service partners.',
    logo: null,
    link: null,
    origin: null,
  },
  {
    id: 'natural-gas',
    name: 'Natural Gas Solutions',
    role: 'Gas injection',
    what: 'Pipeline injection technology.',
    logo: null,
    link: null,
    origin: null,
  },
];

export const ppePartners = [
  { id: 'red-wing', name: 'Red Wing', what: 'Safety shoes, workwear and total-body protection; Tam is one of its oldest distributors.', logo: `${WP}/2023/01/redwing-e1704645985168.png`, origin: [44.56, -92.53] },
  { id: 'garsport', name: 'Garsport', what: 'Italian safety shoes and technical footwear since 1972.', logo: `${WP}/2023/02/garsport-logo-e1674723193770-removebg-preview-e1704645872535.png`, origin: [45.67, 12.24] },
  { id: 'grippaz', name: 'Grippaz', what: 'International glove maker, including touchscreen-friendly gloves.', logo: `${WP}/2023/01/grippaz-e1704645799251.png`, origin: null },
];

export const services = [
  {
    id: 'upstream',
    title: 'Upstream, production and downstream solutions',
    text: 'Technology from our principals for every stage, from the reservoir to the refinery.',
    part: 'reservoir',
  },
  {
    id: 'esp',
    title: 'Electrical submersible pumps and artificial lift',
    text: 'Assembly, repair and maintenance of submersible and deep-well pumps in our 2,200 m² Amreya workshop.',
    part: 'pump',
  },
  {
    id: 'chemicals',
    title: 'Oilfield and industrial chemicals',
    text: 'Chemicals for the oil and gas, petrochemical and mineral industries.',
    part: 'tubing',
  },
  {
    id: 'procurement',
    title: 'Procurement and supply management',
    text: 'Immediate services and supplies to oil operating companies in Egypt, with on-site stock points for jobs that need them.',
    part: 'casing',
  },
  {
    id: 'customs',
    title: 'Customs clearance and storage',
    text: 'Clearance, storage and immediate delivery through Egypt’s first privately owned Duty Free Zone.',
    part: 'wellhead',
  },
];

export const timeline = [
  { year: '1975', title: 'Founded', text: 'Tam is founded as the first private Egyptian company, and the first private oil-sector company, under the Open Door Policy.' },
  { year: '1978', title: 'First private Duty Free Zone', text: 'Tam starts operating Egypt’s first privately owned Duty Free Zone in Alexandria, handling customs clearance, supply, storage and delivery.' },
  { year: 'Today', title: 'Sister companies', text: 'The group has grown into water desalination, business consultancy and landscape engineering, sharing the same values of innovation, integrity and service.' },
  { year: 'Next', title: 'Joint ventures', text: 'Building on that history through joint ventures and customer satisfaction: a trusted partner in the places you want to be.' },
];

// Client names come from the logo files on the About page; shown as text, never as redrawn logos.
export const clients = [
  'Shell', 'BP', 'Eni', 'Khalda', 'Petrobel', 'GUPCO', 'Qarun', 'Dana Gas', 'Sidpec', 'Norpetco',
  'West Bakr Petroleum', 'ECDC', 'Gemsa Petroleum', 'Petrosilah', 'Zeitco', 'UGDC', 'Wepco', 'ADES',
  'El Hamra Oil', 'Eshpetco', 'Suco', 'Sino Tharwa Drilling', 'Petrogulf', 'Agiba', 'Rashid Petroleum',
  'Abu Qir Fertilizers', 'Dapetco', 'Mansoura Petroleum', 'EDC', 'Bapetco', 'Sumed', 'Pharaonic Petroleum',
  'Petro Dara', 'Wastani Petroleum', 'Petroleum Air Service', 'GPC',
];

// ---------- PPE shop ----------
export const ppeCategories = [
  { id: 'eye-face', name: 'Eye and face protection', icon: 'glasses', items: ['Safety glasses', 'Prescription glasses', 'Goggles', 'Faceshields', 'Welding helmets', 'Full face masks', 'Chemical goggles', 'Over-the-glasses'] },
  { id: 'footwear', name: 'Footwear', icon: 'footprints', items: ['Boots', 'Half boots', 'Office', 'EH shoes', 'ESD shoes', 'Rubber boots', 'Overshoes'] },
  { id: 'hand-arm', name: 'Hand and arm protection', icon: 'hand', items: ['General purpose', 'Chemical resistant', 'Cut resistant', 'Disposable', 'Impact protection', 'Metal mesh', 'Heat protection', 'Vibration protection', 'Dielectric', 'Oily environments'] },
  { id: 'head', name: 'Head protection', icon: 'hard-hat', items: ['Hard hats', 'Bump caps', 'Full brim', 'Mining', 'FR hoods', 'Winter liners', 'Headlamps'] },
  { id: 'workwear', name: 'Workwear', icon: 'shirt', items: ['Coveralls', 'FR clothing', 'Arc clothing', 'Pants', 'Shirts', 'Jackets', 'Vests', 'Disposable coveralls'] },
  { id: 'hearing', name: 'Hearing protection', icon: 'ear', items: ['Ear muffs', 'Ear plugs', 'Corded ear plugs'] },
  { id: 'respiratory', name: 'Respiratory safety', icon: 'wind', items: ['Full face masks', 'Half face masks', 'PAPR', 'Cartridges and filters', 'Respirators', 'Blower units'] },
  { id: 'warning', name: 'Warning and alarms', icon: 'siren', items: ['Beacons', 'Batons', 'Buzzers', 'Electronic sirens', 'Panel lights'] },
  { id: 'welding', name: 'Welding protection', icon: 'flame', items: ['Welding gloves', 'Welding helmets', 'Welding eyewear', 'FR clothing'] },
  { id: 'electrical', name: 'Electrical safety', icon: 'zap', items: ['Dielectric gloves', 'Arc-rated face shields', 'Arc-rated sleeves', 'Protectors and kits', 'Class E hard hats'] },
  { id: 'fall', name: 'Fall protection', icon: 'anchor', items: ['Fall arresters', 'Lanyards', 'Harnesses and belts', 'Anchorages', 'Rope access', 'Rescue and evacuation', 'Tripods'] },
];

export const ppeBrands = [
  'Red Wing', 'Garsport', 'Grippaz', 'PIP', 'Diadora', 'G-Tek', 'JSP', 'Sirena', 'Assurance', 'ATG Hand Care',
  'Bisley', 'Bolle Safety', 'Boss', 'Issaline', 'Kratos', 'Meclube', 'Moldex', 'Optrel',
];

export const brandLabel = (b) => (b === 'Bolle Safety' ? 'Bollé Safety' : b);

// Products and photos from shop.tamoilfield.org (Dec 2026). Photos are loaded from the shop.
// Where the shop has several shots of one product (front, side, back, sole...), `images` holds
// them in order and the viewer lets visitors drag through them. The shop shows no prices.
const SHOP = 'https://shop.tamoilfield.org/wp-content/uploads/2024/09';
const rw = (code, n, stamp) => Array.from({ length: n }, (_, i) => `${SHOP}/${code}_MUL_N${i + 1}_${stamp}.png`);

export const products = [
  { sku: 'ECOLITE 2281', brand: 'Red Wing', category: 'footwear', type: 'Textile safety shoe', desc: 'Electrical hazard, aluminium toe. Recycled polyester upper, Vibram EcoStep outsole.', images: rw('RW02281C', 5, '0321'), url: 'https://shop.tamoilfield.org/product/ecolite-2281/' },
  { sku: 'PETROKING 3209', brand: 'Red Wing', category: 'footwear', type: '8-inch leather safety boot', desc: 'Non-metallic toe, puncture resistant, EH, heat resistant (HRO), slip resistant. Made in Italy.', images: rw('RW03209C', 4, '0719').concat(`${SHOP}/RW03209C_MUL_N5_0920.png`), url: 'https://shop.tamoilfield.org/product/petroking-3209/' },
  { sku: 'SUPERSOLE 2231', brand: 'Red Wing', category: 'footwear', type: '11-inch pull-on safety boot', desc: 'Metal toe, electrical hazard. Oiled full-grain leather, SuperSole outsole, PORON insole. Made in USA.', images: rw('RW02231C', 5, '0115'), url: 'https://shop.tamoilfield.org/product/supersole-2231/' },
  { sku: 'SUPERSOLE 8264', brand: 'Red Wing', category: 'footwear', type: 'Safety boot', desc: 'Steel toe, electrical hazard, puncture resistant. SuperSole outsole, Swen-Flex shank.', images: rw('RW08264C', 5, '0717'), url: 'https://shop.tamoilfield.org/product/supersole-8264/' },
  { sku: 'SHIELDLITE 3295', brand: 'Red Wing', category: 'footwear', type: 'Athletic safety oxford', desc: 'EH, non-metallic toe, puncture resistant, BOA fit system, slip resistant. Made in Italy.', images: rw('RW03295C', 5, '0421'), url: 'https://shop.tamoilfield.org/product/shieldlite-3295/' },
  { sku: 'COMFORTMAX 3256', brand: 'Red Wing', category: 'footwear', type: 'Office safety shoe', desc: 'Non-metallic toe, puncture resistant, static dissipative, waterproof full-grain leather. Made in Italy.', images: rw('RW03256C', 5, '0919'), sale: true, url: 'https://shop.tamoilfield.org/product/comfortmax-3256/' },
  { sku: '3485 LOW S3S', brand: 'Garsport', category: 'footwear', type: 'Low-cut S3S safety shoe', desc: 'Steel toecap, composite midsole, dual-density PU outsole, full-grain leather.', images: [`${SHOP}/calzatura-di-sicurezza-3486-MID-1007x890-min-1.webp`], sale: true, url: 'https://shop.tamoilfield.org/product/3485-low-s3s/' },
  { sku: 'POLACCO MID 2445', brand: 'Garsport', category: 'footwear', type: 'S3 safety boot', desc: 'Steel toecap and anti-perforation midsole, high-visibility reflective insert, double-injected PU sole.', images: [`${SHOP}/scarpa-antinfortunistica-basic-s3-2445.webp`], url: 'https://shop.tamoilfield.org/product/polacco-mid-2445/' },
  { sku: 'RHINO MID S3', brand: 'Garsport', category: 'footwear', type: 'Heavy-duty mid-cut boot', desc: 'S3S, composite midsole, water-repellent leather, PU/HRO rubber outsole.', images: [`${SHOP}/garsport-Rhino_Mid_S3.webp`], url: 'https://shop.tamoilfield.org/product/rhino-mid-s3/' },
  { sku: 'AIRBOX MASTER MID S3', brand: 'Diadora', category: 'footwear', type: 'Mid-cut safety shoe', desc: 'Run Net Airbox Master Mid S3 in black.', images: ['10-27-30', '10-27-14', '10-27-53', '10-28-07', '10-28-20', '10-28-31'].map((t) => `${SHOP}/Screenshot-2024-08-01-at-${t}-RUN-NET-AIRBOX-MASTER-MID-S3-SRC-ESD-High-safety-shoe-Diadora-Utility-Online-Store-EG.png`), url: 'https://shop.tamoilfield.org/product/701-1778838-airbox-master-mid/' },
  { sku: '36315 COLAC', brand: 'Issaline', category: 'footwear', type: 'Safety shoe', desc: 'Water-repellent leather with Cordura-type inserts, fibreglass toecap, metal free, anti-puncture.', images: [`${SHOP}/36315.jpg`], url: 'https://shop.tamoilfield.org/product/36315-colac/' },
  { sku: 'SWIOTN10E', brand: 'Bolle Safety', category: 'eye-face', type: 'Safety glasses', desc: 'Swift, clear anti-scratch and anti-fog lens, 31% recycled polycarbonate, EN ISO 16321, 27 g.', images: [`${SHOP}/SWIFTN10E-01.webp`], url: 'https://shop.tamoilfield.org/product/swiotn10e/' },
  { sku: 'GLOBEN10W', brand: 'Bolle Safety', category: 'eye-face', type: 'Safety goggles', desc: 'Globe: translucent frame with panoramic vision, recyclable materials, 113 g.', images: [`${SHOP}/GLOBEN10W-01.webp`], url: 'https://shop.tamoilfield.org/product/globen10w/' },
  { sku: 'PSSBL30-014', brand: 'Bolle Safety', category: 'eye-face', type: 'Safety glasses', desc: 'Lightweight, anti-scratch and anti-fog, no metal parts, EN166 FT, 24 g.', images: [`${SHOP}/PSSBL30-014-01.webp`], url: 'https://shop.tamoilfield.org/product/pssbl30-014/' },
  { sku: 'NESSPSF', brand: 'Bolle Safety', category: 'eye-face', type: 'Wrap-around safety glasses', desc: 'Smoke lens, non-slip bridge, polycarbonate, EN166 FT, 22 g.', images: [`${SHOP}/PSSNESS-408-01.webp`], url: 'https://shop.tamoilfield.org/product/nesspsf/' },
  { sku: 'PAPR 4441.8', brand: 'Optrel', category: 'respiratory', type: 'PAPR welding helmet', desc: 'vegaview2.5 black with e3000X powered air-purifying respirator. Made in Switzerland.', images: [`${SHOP}/4442_801-Vegaview25-PAPR-KIT.png`], url: 'https://shop.tamoilfield.org/product/4441-800/' },
  { sku: 'EV6151V', brand: 'JSP', category: 'head', type: 'Vented hard hat', desc: 'Evolution Deluxe, HDPE shell, 6-point suspension, wheel ratchet. Made in the UK.', images: [`${SHOP}/280-EV6151-10-FR.jpg`], url: 'https://shop.tamoilfield.org/product/ev6151v/' },
  { sku: 'Daletec 62915', brand: 'Red Wing', category: 'workwear', type: 'FR safety jacket', desc: 'Flame resistant, 98% cotton / 2% antistatic, 220 g/m². Sizes XXS to 6X.', images: ['RW6290051C_MUL_N1_0218', 'RW6290053C_MUL_N1_0218', 'RW6290053C_MUL_N3_0318', 'RW6290054C_MUL_N1_0218', 'RW6290055C_MUL_N1_0218', 'RW6290055C_MUL_N2_0218', 'RW6290057C_MUL_N1_0218'].map((f) => `${SHOP}/${f}.png`), sale: true, url: 'https://shop.tamoilfield.org/product/daletec-62915/' },
  { sku: 'Vented shirt V6315', brand: 'Red Wing', category: 'workwear', type: 'FR vented shirt', desc: 'Flame-resistant shirt in royal blue. Sizes XXS to 6X.', images: ['RWV630051C_MUL_N1_0218', 'RWV630051C_MUL_N3_0218', 'RWV630051C_MUL_N4_0218'].map((f) => `${SHOP}/${f}.png`), url: 'https://shop.tamoilfield.org/product/vented-shirt-v6315/' },
  { sku: 'Soft Shell Insulated 69005', brand: 'Red Wing', category: 'workwear', type: 'Winter soft shell jacket', desc: 'Black/red, 93% polyester / 7% spandex. Sizes S to 4XL.', images: Array.from({ length: 9 }, (_, i) => `${SHOP}/RW6900562C_MUL_N${i + 1}_0219.png`), url: 'https://shop.tamoilfield.org/product/soft-shell-insulated-69005/' },
  { sku: 'Soft Shell 69007', brand: 'Red Wing', category: 'workwear', type: 'Soft shell jacket', desc: 'Oil resistant, windproof, water resistant. Sizes S to 2XL.', images: [`${SHOP}/RW6900762C_MUL_N1_0520.png`], sale: true, url: 'https://shop.tamoilfield.org/product/soft-shell-69007/' },
  { sku: 'Offshore bag 69101', brand: 'Red Wing', category: 'workwear', type: 'Small offshore bag', desc: 'Black/red offshore kit bag.', images: [`${SHOP}/RW6910162.jpg`, `${SHOP}/RW6910162C.jpg`], url: 'https://shop.tamoilfield.org/product/offshore-bag-69101/' },
  { sku: 'Protector 148-1000', brand: 'PIP', category: 'electrical', type: 'Leather protector glove', desc: 'Premium-grade goatskin protector worn over dielectric gloves.', images: [`${SHOP}/148-1000.jpg`], url: 'https://shop.tamoilfield.org/product/protector-148-1000/' },
  { sku: 'FA1020500', brand: 'Kratos', category: 'fall', type: 'Full body harness', desc: 'Body harness with 2 attachment points and belt.', images: ['', '-1'].map((x) => `${SHOP}/mune-5-body-harness-2-attachment-points-with-belt${x}.jpg`), url: 'https://shop.tamoilfield.org/product/fa1020500/' },
];

export const shopPromises = [
  { icon: 'warehouse', title: 'We keep stock', text: 'The fastest delivery comes from our own stock.' },
  { icon: 'stamp', title: 'Customs clearance', text: 'Cleared through our Duty Free Zone for Egypt and the Middle East.' },
  { icon: 'package-search', title: 'Backorder', text: 'Items we do not hold are ordered in for you.' },
  { icon: 'clipboard-check', title: 'On-site assessment', text: 'We visit your site to match protection to the job.' },
];

export const quoteLinks = (subject) => ({
  whatsapp: `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Hello Tam PPE Shop, I would like a quote for: ${subject}`)}`,
  email: `mailto:${contact.email}?subject=${encodeURIComponent(`Quote request: ${subject}`)}`,
});

// ---------- Partner detail pages (partner.html?id=...) ----------
// Text condensed from each partner's page on tamoilfield.org (read Dec 2026). Images load from there.
// Block types: p (paragraph), list (title + items), facts (number + label), image, video (YouTube id), steps.
export const partnerDetails = {
  'baker-hughes': {
    headline: 'Baker Hughes in Egypt: 35+ years of representation',
    intro: 'With Baker Hughes, Tam has designed, repaired, assembled and operated electrical submersible pump (ESP) systems for oil companies across Egypt, in many extreme well conditions.',
    hero: `${WP}/2019/11/bh_channelpartner_lg_tm_hrz_rgb_pos6967-768x324.jpg`,
    facts: [
      { n: 35, suffix: '+', label: 'years of representation' },
      { n: 30, suffix: '+', label: 'clients served' },
      { n: 400, suffix: '+', label: 'running wells' },
      { n: 5000, suffix: '+', label: 'installations' },
    ],
    blocks: [
      { type: 'h', text: 'Localizing Baker Hughes oilfield services' },
      { type: 'p', text: 'As one of the leaders in artificial lift and ESP in the Egyptian market, Tam provides Baker Hughes products and services with high quality, fast delivery and competitive pricing.' },
      { type: 'list', title: 'What the privately owned Duty Free Zone adds', items: ['Easy, fast customs administration', 'Resident customs staff dedicated to Tam, for flexible receiving and shipping', 'Indoor and outdoor warehousing, with room to expand', 'Service center for assembly, repair, testing and manufacturing'] },
      { type: 'image', src: `${WP}/elementor/thumbs/1B2A9980-e1524343098705-qr3ing4btu7m9dh8aqunori2g8hjveofrzzpbxpa6q.jpg`, alt: 'ESP equipment in the Tam service center' },
      { type: 'h', text: 'Artificial lift systems' },
      { type: 'list', title: 'The product line helps operators', items: ['Maintain production flow and maximize recovery for the life of a well', 'Limit production interruptions', 'Extend a well’s economic life by monitoring conditions and optimizing operating parameters'] },
      { type: 'list', title: 'Product categories', items: ['Electrical submersible pumping systems', 'Surface pumping systems'] },
      { type: 'h', text: 'The Tam service center in Alexandria' },
      { type: 'list', title: 'Capabilities', items: ['Motor assembly and testing', 'Pump assembly and testing', 'Gas separator and intake assembly', 'Seal assembly and testing', 'Power cable testing and repair', 'Dismantle, inspection and failure analysis (DIFA)', 'Quality control, inspection and reclaim machining', 'Surface equipment repair and testing (VSD, SWD, transformers)'] },
      { type: 'p', text: 'The hub assembles, stores and tests ESP equipment (pump, motor, seal, gas separator) from supplied subcomponents: new assembly, factory acceptance testing, reclaim, inspection and stocking, plus cable test, rework and splicing. Departments: assembly, disassembly, quality control lab, cables and electrical workshops, warehouse and manufacturing.' },
      { type: 'image', src: `${WP}/2018/06/CABLES-ELEC-SHOP2479-e1527980734619.jpg`, alt: 'Cables and electrical workshop' },
      { type: 'h', text: 'How an ESP works' },
      { type: 'p', text: 'ESP systems produce fluid from oil and water wells when the well no longer has the energy to flow on its own, or to increase production. They sit above the perforations so the incoming fluid flows past the motor and cools it, and they convert electrical power into hydraulic power to lift the fluid.' },
      { type: 'steps', items: ['A variable speed drive changes the supply frequency to tune production and pump speed.', 'Long runs of copper power cable connect the surface power to the motor.', 'The motor turns electrical energy into mechanical energy.', 'The shaft carries that energy through the system to the pump impellers.', 'The rotating impellers turn it into velocity energy.', 'The diffusers turn velocity into head: hydraulic power equals flow rate times pressure differential.'] },
      { type: 'h', text: 'Inside an ESP string' },
      { type: 'list', title: 'Downhole components', items: ['Multistage centrifugal pump: stacked impellers and diffusers sized to the well’s flow rate and lift', 'Intake or gas separator: lets well fluid into the pump and separates free gas before it reaches the stages', 'Seal section (protector): equalizes pressure and keeps well fluid out of the motor oil', 'Submersible motor: a three-phase induction motor cooled by the produced fluid flowing past it', 'Downhole sensor: reads intake and discharge pressure, temperature and vibration in real time', 'Power cable with motor lead extension, run along the tubing and protected at every coupling'] },
      { type: 'list', title: 'Surface equipment', items: ['Variable speed drive (VSD) to start the motor gently and tune pump speed to the well', 'Step-up transformer matching surface power to the motor voltage', 'Junction box that vents gas from the cable before it reaches the control panel', 'Wellhead penetrator carrying power through the wellhead pressure barrier'] },
      { type: 'h', text: 'Surface pumping systems' },
      { type: 'p', text: 'Horizontal surface pumps use the same multistage centrifugal technology above ground, driven by a standard motor. They are used for water injection and disposal, crude transfer, pipeline boosting and pressure maintenance, and are quicker to service than downhole equipment.' },
      { type: 'h', text: 'Run life and monitoring' },
      { type: 'p', text: 'Each ESP pulled from a well is dismantled and inspected in the DIFA process to find the cause of failure. The findings feed into equipment selection, design and operating settings for the next run, which is how run life improves across a field.' },
      { type: 'video', id: 'TJFlpm4mpnY', title: 'Tam Oilfield Services video' },
    ],
  },
  nov: {
    headline: 'NOV and Tam: artificial lift for Egypt',
    intro: 'Tam and NOV work together to provide equipment and solutions for progressive cavity pump (PCP) and rod pump artificial lift systems in Egypt.',
    hero: `${WP}/2024/01/Nov-Logo-Full-Color.png`,
    blocks: [
      { type: 'p', text: 'Tam has set standards in Egypt’s oilfield sector since 1975 through quality, innovation and strategic alliances. NOV has pioneered innovations for the global energy industry for more than 150 years, helping customers produce energy safely while reducing environmental impact.' },
      { type: 'list', title: 'Systems', items: ['Progressive cavity pump (PCP) systems', 'Rod pump systems'] },
      { type: 'h', text: 'Progressive cavity pumps' },
      { type: 'p', text: 'A PCP has a single helical steel rotor turning inside a double-helix elastomer stator. As the rotor turns, sealed cavities form between the two and move steadily up the pump, carrying fluid with them in a smooth, non-pulsing flow.' },
      { type: 'list', title: 'Where PCPs work best', items: ['Heavy and viscous crude that other pumps struggle to lift', 'Wells producing sand and solids', 'Wells with free gas at the intake', 'Shallow to medium-depth wells where low energy use matters'] },
      { type: 'list', title: 'Parts of a PCP system', items: ['Surface drive head with motor, gearbox or belt drive, and backspin control', 'Sucker rod string that turns the rotor from the surface', 'Downhole rotor and stator, sized to flow rate and lift', 'Elastomer selected for the well’s fluid, temperature and aromatics'] },
      { type: 'h', text: 'Rod pump systems' },
      { type: 'p', text: 'Rod lift is the familiar beam pumping unit seen across oilfields. The surface unit turns a motor’s rotation into an up-and-down stroke, which moves a sucker rod string and a reciprocating pump at the bottom of the well. Valves in the pump open and close on each stroke to lift fluid to the surface.' },
      { type: 'list', title: 'Parts of a rod lift system', items: ['Beam pumping unit with prime mover, gearbox and counterweights', 'Polished rod and stuffing box at the wellhead', 'Sucker rods connecting surface to downhole', 'Downhole rod pump with barrel, plunger, travelling and standing valves'] },
      { type: 'p', text: 'Rod lift is simple, easy to service in the field and suits low to moderate rates from onshore wells, including wells late in their life.' },
      { type: 'p', text: 'The NOV artificial lift team joined Tam at EGYPES 2023 (Hall 2, booth 2F20).' },
    ],
  },
  pft: {
    headline: 'PFT: ESP connector systems',
    intro: 'Tam’s partnership with PFT (Power Feed-Thru Systems & Connectors) completes a full artificial lift solution for our customers.',
    hero: `${WP}/2023/02/2013_Gator_bigTM_SpotColor-768x532.png`,
    blocks: [
      { type: 'p', text: 'PFT designs, engineers and manufactures ESP connector systems for artificial lift. Its products are built for high performance, durability and fast field assembly.' },
      { type: 'h', text: 'Why ESP connectors matter' },
      { type: 'p', text: 'An ESP needs electrical power to pass from the surface into a sealed, pressurized well and on to a motor thousands of feet down. Every point where the cable crosses a pressure barrier, such as the wellhead or a packer, needs a connector that keeps the electrical path insulated and the well fluids and gas contained.' },
      { type: 'list', title: 'Connector types in an ESP system', items: ['Wellhead penetrators (feed-thrus) that carry power through the tubing hanger and wellhead', 'Packer penetrators for completions with a production packer above the pump', 'Pothead connections where the cable meets the motor', 'Surface connectors linking the wellhead to the junction box and drive'] },
      { type: 'list', title: 'What a good connector system gives you', items: ['A reliable pressure seal over the life of the well', 'Insulation that holds up to well temperature, pressure and gas', 'Quick field make-up, which shortens rig time on installation and workover', 'Fewer electrical failures, one of the common causes of ESP downtime'] },
      { type: 'p', text: 'Together with Baker Hughes ESP systems and Styrecast cable protection, PFT connectors let Tam supply a complete ESP installation from the surface drive down to the motor.' },
    ],
  },
  styrecast: {
    headline: 'Styrecast cable protection',
    intro: 'Styrecast manufactures precision-cast MLE cable protectors, cross-coupling cable protectors, mid-joint protectors, ESP centralizers and bullnose guides.',
    hero: `${WP}/2023/01/styrecast-e1674759353451-768x234.png`,
    darkHero: true,
    blocks: [
      { type: 'p', text: 'Five generations of foundrymen, with patternmaking and foundry experience back to 1848. Styrecast opened its first UK foundry in 1955 and made its first cross-coupling protector for the oil industry in 1987.' },
      { type: 'image', src: `${WP}/2023/04/MLE-PROTECTORS-768x172.jpg`, alt: 'MLE protectors' },
      { type: 'list', title: 'MLE protectors', items: ['Lightweight, all-cast, streamlined designs with encapsulated locking bolts', 'Over 65 standard designs for pumps, motors, seals, discharges, gas separators, intakes and sensors', 'For 300, 400, 500 and 600 series ESPs; bespoke designs available'] },
      { type: 'image', src: `${WP}/2023/04/CROSS-COUPLING-CABLE-PROTECTORS-768x172.jpg`, alt: 'Cross-coupling cable protectors' },
      { type: 'list', title: 'Cross-coupling cable protectors', items: ['All-cast, streamlined, swing-bolt locking', 'Cable channels configured to your requirements', 'Sizes 2 7/8" to 8 5/8"'] },
      { type: 'image', src: `${WP}/2023/04/ESP-CENTRALIZERS-768x172.jpg`, alt: 'ESP centralizers' },
      { type: 'list', title: 'ESP centralizers and bullnose guides', items: ['Centralizers for all drift sizes, including standard fits for Baker Hughes and Halliburton Summit ESPs', 'Bullnose guides from 3.75" to 8.5" with a 2 3/8" thread; other sizes on request', 'Optional check valve holders'] },
      { type: 'p', text: 'Protectors are cast in ASTM A216 WCB carbon steel, or nickel chrome / ASTM 316 stainless steel for harsher environments, and most standard items ship quickly from UK stock.' },
      { type: 'h', text: 'Why cable protection matters' },
      { type: 'p', text: 'The ESP power cable runs the full length of the tubing, pressed between the tubing and the casing. While the string is run in or pulled, the cable can be crushed, cut or dragged at the couplings and along the pump body. A damaged cable means a failed installation and another costly workover.' },
      { type: 'list', title: 'What the protectors do', items: ['Clamp the cable firmly to the tubing so it cannot slip or bunch', 'Shield the cable at each coupling, where it is most exposed', 'Guard the flat motor lead extension along the pump, seal and motor', 'Centralize the ESP in the casing so fluid flows evenly past the motor for cooling', 'Guide the string past restrictions with the bullnose at the bottom'] },
      { type: 'p', text: 'Cast protectors stay in place in deviated and horizontal wells and can be recovered and reused after inspection.' },
    ],
  },
  mokveld: {
    headline: 'Mokveld valves',
    intro: 'Mokveld provides the oil and gas industry with expert knowledge and engineered valve systems for critical control and safety applications.',
    hero: `${WP}/2023/01/mokfeild-e1704646021807-768x252.png`,
    blocks: [
      { type: 'list', title: 'Product range', items: ['Control valves', 'Shut-off valves', 'Check valves', 'HIPPS (high integrity pressure protection systems)'] },
      { type: 'h', text: 'The axial valve design' },
      { type: 'p', text: 'Mokveld valves use an axial flow path: the gas or liquid flows straight through the valve body around a central piston, without the sharp turns of a globe or ball valve. The flow stays smooth and balanced, which brings lower noise, less vibration and less wear.' },
      { type: 'list', title: 'What each valve does', items: ['Control valves regulate pressure and flow, for example on pipelines, gas compressor anti-surge duty and well chokes', 'Shut-off valves close fast and tight to isolate a line or a unit in an emergency', 'Check valves stop reverse flow and close smoothly, protecting compressors and pumps from surge', 'HIPPS shuts a line in seconds when pressure rises too high, so downstream equipment is never over-pressured'] },
      { type: 'h', text: 'What HIPPS protects' },
      { type: 'p', text: 'A HIPPS is an instrumented safety system: pressure transmitters, a logic solver and fast-acting shut-off valves. When pressure upstream climbs past the safe limit, it closes the line before the pressure reaches pipework and equipment rated lower than the source. It is used where relief valves and flaring are not practical, such as subsea tiebacks, pipelines and gas plants.' },
      { type: 'pdf', href: 'http://www.mokveldm.com/attachments/article/20/Brochure%201.pdf', label: 'Mokveld brochure (PDF)' },
    ],
  },
  phoenix: {
    headline: 'Phoenix Oilfield Services',
    intro: 'Phoenix Oilfield Services is one of the leading providers of oilfield equipment and parts, supplied in Egypt through Tam.',
    hero: `${WP}/2023/01/phoenix-e1704645956873.png`,
    blocks: [
      { type: 'list', title: 'Supply', items: ['Oilfield supplies', 'Equipment', 'Parts'] },
      { type: 'h', text: 'How supply works through Tam' },
      { type: 'p', text: 'Equipment and parts are shipped into Tam’s privately owned Duty Free Zone in Amreya, 20 km from Alexandria Harbor. There they clear customs with Tam’s resident customs staff, are stored in indoor or outdoor warehousing and are released to the operator when the job needs them.' },
      { type: 'list', title: 'What this means for operators', items: ['Parts held close to Egypt’s fields, ready for workovers and repairs', 'Fast customs handling, on site at the free zone', 'One local contact for ordering, stock and delivery', 'Duty-free storage until the equipment is needed'] },
    ],
  },
  dresser: {
    headline: 'Dresser natural gas solutions',
    intro: 'Dresser supplies equipment for producing, moving and measuring natural gas: chemical injection pumps, gas meters, pipe couplings and pressure regulators.',
    hero: `${WP}/2023/01/dresser-e1704645899501.png`,
    blocks: [
      { type: 'h', text: 'Products' },
      { type: 'list', title: 'Product families', items: ['Chemical injection pumps (TEXSTEAM) for wells and pipelines', 'Rotary gas meters for accurate custody and process measurement', 'Pipe couplings and repair fittings for joining and repairing steel and plastic pipe', 'Gas pressure regulators for transmission and distribution'] },
      { type: 'h', text: 'Chemical injection' },
      { type: 'p', text: 'Small, precise doses of chemicals keep wells and pipelines productive. TEXSTEAM pumps inject them at a steady rate against line pressure, powered by the well’s own gas or by electricity where gas is not available.' },
      { type: 'h', text: 'Measurement and pipeline' },
      { type: 'p', text: 'Rotary positive-displacement meters measure gas volume accurately over a wide range of flows, which suits plants, stations and custody transfer. Mechanical couplings join and repair pipe without welding, cutting time and hot-work risk on site.' },
    ],
  },
  texsteam: {
    headline: 'TEXSTEAM chemical injection pumps',
    intro: 'TEXSTEAM makes chemical injection pumps that dose treatment chemicals into wells, flowlines and gas pipelines at a controlled rate.',
    blocks: [
      { type: 'h', text: 'What chemical injection does' },
      { type: 'p', text: 'Oil and gas production brings water, salts, wax and corrosive gases with it. Injecting the right chemical in small, constant amounts prevents the problems they cause, before they block a line or damage equipment.' },
      { type: 'list', title: 'Common treatments', items: ['Corrosion inhibitors that protect tubing, flowlines and pipelines', 'Methanol or glycol to prevent gas hydrates from forming and blocking lines', 'Scale and paraffin (wax) inhibitors to keep tubing and flowlines clear', 'H2S scavengers to neutralize sour gas', 'Demulsifiers that help separate oil from water', 'Odorant for natural gas distribution'] },
      { type: 'h', text: 'How the pumps work' },
      { type: 'p', text: 'A plunger pump draws chemical from a tank and pushes it into the line on each stroke. The stroke length and speed set the dose, so the rate stays steady even as line pressure changes.' },
      { type: 'list', title: 'Drive options', items: ['Pneumatic pumps driven by the well’s own gas pressure, for remote sites without power', 'Electric pumps, including solar-powered units for off-grid locations', 'Single and multiple pump heads to dose more than one chemical from one unit'] },
    ],
  },
  'natural-gas': {
    headline: 'Natural gas solutions',
    intro: 'When you need to improve well production, keep a pipeline flowing or neutralize substances in natural gas, you need reliable pipeline injection technology.',
    blocks: [
      { type: 'list', title: 'Uses', items: ['Improving well production', 'Keeping pipelines flowing', 'Neutralizing substances in natural gas'] },
      { type: 'h', text: 'Improving well production' },
      { type: 'p', text: 'Wax, scale and corrosion slowly choke a well’s tubing and reduce output. Continuous injection of inhibitors at the wellhead or down a capillary line keeps the flow path clear and extends the time between costly cleanouts.' },
      { type: 'h', text: 'Keeping pipelines flowing' },
      { type: 'p', text: 'In gas pipelines, water and gas can form solid hydrates that block the line, especially where pressure is high and temperature drops. Injecting methanol or glycol upstream prevents them from forming. Corrosion inhibitor protects the pipe wall over the line’s full length.' },
      { type: 'h', text: 'Neutralizing substances in natural gas' },
      { type: 'p', text: 'Hydrogen sulfide (H2S) is toxic and corrosive. Scavenger chemicals injected into the gas stream react with it and remove it, protecting people, equipment and downstream customers. Odorant injection gives odorless natural gas its warning smell before it reaches homes and businesses.' },
      { type: 'list', title: 'What a complete injection skid includes', items: ['Chemical storage tank with level gauge', 'Injection pump, pneumatic, electric or solar', 'Injection quill or atomizer at the injection point', 'Check valve and pressure relief to protect the system', 'Flow measurement to confirm the dose'] },
    ],
  },
  'red-wing': {
    headline: 'Red Wing safety shoes in Egypt',
    intro: 'Tam is one of Red Wing’s oldest distributors and supplies its total-body protection to Egypt’s shipping, mining and oil and gas workforce.',
    hero: `${WP}/2023/01/Red-Wing-Shoes-Primary-Logo-black-letters.png`,
    shopBrand: 'Red Wing',
    blocks: [
      { type: 'list', title: 'Range', items: ['Safety shoes and boots', 'Flame-resistant workwear', 'High-performance gloves and safety glasses', 'Bags and accessories'] },
      { type: 'image', src: `${WP}/2018/03/RW-ppe-PHOTO-5.jpg`, alt: 'Red Wing head-to-toe protection' },
      { type: 'h', text: 'Footwear built for the oilfield' },
      { type: 'list', title: 'Features', items: ['Triple-stitched seams', 'Slip-resistant soles', 'Premium leather', 'Steel-toe, heat-resistant and lightweight ergonomic designs'] },
      { type: 'p', text: 'Limited warranty: if Red Wing branded footwear develops a defect under normal use within 12 months of purchase, Red Wing repairs or exchanges it.' },
      { type: 'h', text: 'The PetroKing collection' },
      { type: 'p', text: 'Light to medium duty footwear for transport, warehousing, maintenance, manufacturing and supervisors, and specific roles in oil and gas, renewables and utilities: support and flexibility, high-abrasion outsoles with slip and oil resistance, safety toe and puncture resistance, low weight.' },
      { type: 'pdf', href: `${WP}/2023/01/New-Petroking.pdf`, label: 'PetroKing manual (PDF)' },
      { type: 'image', src: `${WP}/2022/10/Redwing-Coverall.jpg`, alt: 'Red Wing desert/tropical FR vented coverall' },
      { type: 'pdf', href: `${WP}/2022/10/Red-Wing-Safety-Boots-Mens-Desert_Tropical-FR-Vented-Coverall.pdf`, label: 'Desert/tropical FR vented coverall specs (PDF)' },
    ],
  },
  garsport: {
    headline: 'Garsport safety footwear',
    intro: 'Lightweight, comfortable Italian-designed safety shoes, with Michelin soles and the BOA Fit System on selected models.',
    hero: `${WP}/2023/01/garsport-saftey-768x458.png`,
    shopBrand: 'Garsport',
    blocks: [
      { type: 'p', text: 'Garsport was founded in 1972 by craftsmen Diego Garbuio and Gabriella Favotto as a small mountain-shoe workshop. Light trekking shoes followed in the 1980s, and their sons Mauro and Cristian joined in the 1990s. The company became a production partner for leading outdoor and safety brands before launching its own Garsport line.' },
      { type: 'image', src: `${WP}/2023/01/calzaturificio-garsport-trekking-antinfortunistiche-768x509.jpg`, alt: 'Garsport footwear production' },
      { type: 'list', title: 'Quality and research', items: ['Continuous research into new materials', 'Careful control of production processes', 'Made in Europe, design made in Italy'] },
    ],
  },
  grippaz: {
    headline: 'Grippaz industrial gloves',
    intro: 'Grippaz makes industrial nitrile gloves with a patented fish-scale grip.',
    hero: `${WP}/2023/01/Groppaz_logo_slogan_fin-768x172.png`,
    shopBrand: 'Grippaz',
    blocks: [
      { type: 'p', text: 'The fish-scale pattern gives superior grip and works as a reinforcing lattice that raises tensile strength and stops rips. The nitrile is cross-linked for strength, and an internal traction pattern reduces hand fatigue.' },
      { type: 'image', src: `${WP}/2023/02/strong1-1-768x570.webp`, alt: 'Grippaz glove strength' },
      { type: 'list', title: 'Why Grippaz', items: ['Better grip against grease and oil than other gloves in its class', 'Lasts up to 5 times longer than regular disposable gloves', 'Touchscreen friendly and ambidextrous', 'Resists mineral oils, cleaning solutions, brake and clutch fluids and lubricants', 'Up to 90% less glove waste', 'Grip tested by SATRA against motor oil and detergent'] },
      { type: 'video', id: 'Abpaqx6ZfIU', title: 'Grippaz gloves' },
    ],
  },
};
