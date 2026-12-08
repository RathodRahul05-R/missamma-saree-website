export const site = {
  name: "Missamma",
  tagline: "Saree House · Hyderabad",
  city: "Hyderabad, Telangana",
  // TODO: replace with the store's real details
  phone: "+91 77990 80808",
  /** WhatsApp number for orders — digits only, with country code (used for wa.me links) */
  whatsapp: "917799080808",
  instagram: "",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Missamma+Saree+Hyderabad",
};

const img = (n: string) => `/images/${n}.jpg`;

export type Product = {
  id: string;
  name: string;
  weave: string;
  price: number;
  mrp?: number;
  /** the function this saree suits — wedding, festive & pooja, reception & party, haldi & mehendi, daily & office */
  occasion?: string;
  image: string;
  tag?: string;
  rating?: number;
};

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

/** Builds the wa.me link that sends a cart as a formatted WhatsApp order. */
export function whatsappOrderLink(
  lines: { name: string; price: number; qty: number }[],
  customer: { name?: string; phone?: string; address?: string } = {}
) {
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const rows = lines.map(
    (l, i) => `${i + 1}. *${l.name}*\n    Qty ${l.qty} × ${inr(l.price)} = *${inr(l.price * l.qty)}*`
  );
  const who = [
    customer.name?.trim() && `Name: ${customer.name.trim()}`,
    customer.phone?.trim() && `Phone: ${customer.phone.trim()}`,
    customer.address?.trim() && `Address: ${customer.address.trim()}`,
  ].filter(Boolean);
  const text = [
    `🛍 *New order — ${site.name} Saree House*`,
    "",
    ...rows,
    "",
    `Items: ${count}`,
    `*Total: ${inr(total)}*`,
    ...(who.length ? ["", ...who] : []),
    "",
    "Please confirm availability and payment details. Thank you!",
  ].join("\n");
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const tickerItems = [
  "Pure zari, woven and certified",
  "New festive edit",
  "Made-to-drape blouse stitching",
  "Easy 7-day returns",
  "Handwoven silk from Gadwal to Kanchi",
  "Free shipping all over India",
];

export const moods = [
  { name: "Wedding Edit", image: img("arch-1") },
  { name: "Gadwal Icons", image: img("arch-2") },
  { name: "Banarasi Heirlooms", image: img("arch-3") },
  { name: "Festive Radiance", image: img("arch-4") },
  { name: "Zari Signatures", image: img("arch-5") },
  { name: "Bridal Élan", image: img("arch-6") },
];

export const signatures: Product[] = [
  { id: "sg1", name: "Ruhani Temple Silk", weave: "Kanjivaram · temple border", price: 2499, occasion: "Wedding", image: img("sg-ruhani") },
  { id: "sg2", name: "Saanjh Maroon Banarasi", weave: "Banarasi · katan", price: 1799, occasion: "Reception & Party", image: img("sg-saanjh") },
  { id: "sg3", name: "Prerna Festive Silk", weave: "Soft silk · zari buta", price: 999, occasion: "Festive & Pooja", mrp: 1299, image: img("sg-prerna-v2") },
  { id: "sg4", name: "Leela Courtyard Silk", weave: "Gadwal · cotton body", price: 999, occasion: "Festive & Pooja", image: img("sg-leela") },
  { id: "sg5", name: "Tara Peacock Paithani", weave: "Paithani · peacock pallu", price: 1999, occasion: "Reception & Party", image: img("sg-tara") },
  { id: "sg6", name: "Aaruni Emerald Kanjivaram", weave: "Kanjivaram · korvai", price: 2999, occasion: "Wedding", image: img("sg-aaruni") },
  { id: "sg7", name: "Manjal Kalyanam Pattu", weave: "Pattu · red-gold pallu", price: 1999, occasion: "Wedding", image: img("sg-manjal") },
  { id: "sg8", name: "Gulabi Pochampally", weave: "Pochampally ikat", price: 499, occasion: "Daily & Office", image: img("sg-gulabi") },
];

export const newArrivals: Product[] = [
  { id: "na1", name: "Ivory Elephant Kanjivaram", weave: "Kanjivaram · pure zari", price: 2499, occasion: "Wedding", image: img("na-ivory"), tag: "NEW" },
  { id: "na2", name: "Pachai Gadwal Silk", weave: "Gadwal · peacock border", price: 1299, occasion: "Festive & Pooja", mrp: 1499, image: img("na-pachai"), tag: "NEW" },
  { id: "na3", name: "Kesari Swan Pattu", weave: "Dharmavaram pattu", price: 1799, occasion: "Festive & Pooja", image: img("na-kesari"), tag: "NEW" },
  { id: "na4", name: "Bengal Garden Tussar", weave: "Tussar · hand-painted", price: 1799, occasion: "Daily & Office", image: img("na-bengal") },
  { id: "na5", name: "Kanchi Rani Silk", weave: "Kanjivaram · rani pink", price: 2499, occasion: "Wedding", image: img("na-kanchi"), tag: "NEW" },
  { id: "na6", name: "Palace Check Narayanpet", weave: "Narayanpet · checks", price: 1299, occasion: "Daily & Office", image: img("na-palace") },
  { id: "na7", name: "Benares Gold Tissue", weave: "Banarasi tissue", price: 4499, occasion: "Reception & Party", image: img("na-benares") },
];

export const bestSellers: Product[] = [
  { id: "bs1", name: "Magenta Shot Silk", weave: "Uppada · shot silk", price: 1999, occasion: "Reception & Party", image: img("bs-magenta"), rating: 4.9 },
  { id: "bs2", name: "Haldi Mehendi Pair", weave: "Mangalagiri silk", price: 699, occasion: "Haldi & Mehendi", image: img("bs-haldi"), rating: 4.8 },
  { id: "bs3", name: "Saanjh Banarasi", weave: "Banarasi · meenakari", price: 1799, occasion: "Reception & Party", image: img("bs-saanjh"), rating: 4.9 },
  { id: "bs4", name: "Sunehri Organza", weave: "Organza · gota", price: 499, occasion: "Reception & Party", image: img("bs-sunehri"), rating: 4.7 },
  { id: "bs5", name: "Ambar Kota Silk", weave: "Kota · zari stripes", price: 349, occasion: "Daily & Office", image: img("bs-ambar"), rating: 4.8 },
  { id: "bs6", name: "Rohini Bridal Pair", weave: "Kanjivaram · bridal", price: 3999, occasion: "Wedding", image: img("bs-rohini"), rating: 5 },
  { id: "bs7", name: "Kalyani Temple Gold", weave: "Gadwal · temple gold", price: 2499, occasion: "Wedding", image: img("bs-kalyani"), rating: 4.9 },
];

export const bridal: Product[] = [
  { id: "br1", name: "Manjal Kalyanam Pattu", weave: "Pattu · red-gold pallu", price: 1999, occasion: "Wedding", image: img("br-manjal") },
  { id: "br2", name: "Rohini Bandhej Bridal", weave: "Gharchola · bandhani", price: 3499, occasion: "Wedding", mrp: 3999, image: img("br-rohini"), tag: "-13%" },
  { id: "br3", name: "Neelima Tissue Pair", weave: "Tissue silk · pastel", price: 1499, occasion: "Reception & Party", mrp: 1799, image: img("br-neelima"), tag: "-17%" },
  { id: "br4", name: "Varalakshmi Kanjivaram", weave: "Kanjivaram · korvai", price: 4999, occasion: "Wedding", image: img("mood-5") },
  { id: "br5", name: "Muhurtham Maroon", weave: "Banarasi · kadhua", price: 3999, occasion: "Wedding", image: img("br-muhurtham"), tag: "-11%", mrp: 4499 },
  { id: "br6", name: "Sumangali Sandal Silk", weave: "Mysore silk", price: 999, occasion: "Wedding", image: img("br-sumangali") },
  { id: "br7", name: "Kalyani Green Pattu", weave: "Gadwal pattu", price: 1999, occasion: "Festive & Pooja", image: img("br-kalyani") },
];

export const trendOfDay: Product[] = [
  { id: "td1", name: "Aaruni Emerald Kanjivaram", weave: "Kanjivaram", price: 2999, occasion: "Wedding", image: img("mood-5"), rating: 4.8 },
  { id: "td2", name: "Saanjh Maroon Banarasi", weave: "Banarasi", price: 1799, occasion: "Reception & Party", image: img("mood-3"), rating: 4.9 },
  { id: "td3", name: "Prerna Festive Silk", weave: "Soft silk", price: 999, occasion: "Festive & Pooja", image: img("col-l1"), rating: 4.7 },
  { id: "td4", name: "Gulabi Pochampally", weave: "Ikat", price: 499, occasion: "Daily & Office", image: img("col-r2"), rating: 4.8 },
  { id: "td5", name: "Kesari Swan Pattu", weave: "Dharmavaram", price: 1799, occasion: "Festive & Pooja", image: img("model-orange"), rating: 4.9 },
];
export const seasonal: Product[] = [
  { id: "ss1", name: "Ruhani Temple Silk", weave: "Kanjivaram", price: 2499, occasion: "Wedding", image: img("bridal-pair-red"), rating: 4.9 },
  { id: "ss2", name: "Leela Courtyard Silk", weave: "Gadwal", price: 999, occasion: "Festive & Pooja", image: img("mood-1"), rating: 4.7 },
  { id: "ss3", name: "Haldi Courtyard Organza", weave: "Organza", price: 499, occasion: "Haldi & Mehendi", image: img("col-l3"), rating: 4.6 },
  { id: "ss4", name: "Neelima Tissue", weave: "Tissue silk", price: 1499, occasion: "Reception & Party", image: img("bridal-pair-green"), rating: 4.8 },
  { id: "ss5", name: "Ambar Kota Silk", weave: "Kota", price: 349, occasion: "Daily & Office", image: img("col-l2"), rating: 4.8 },
];

export const looks = [
  {
    id: "lk1", name: "Ivory Elephant Kanjivaram", price: 2499, occasion: "Wedding", mrp: 2999, image: img("look-ivory"), rating: 4.8, reviews: 126,
    desc: "Ivory body with a rose-gold elephant border, woven in pure silver-core zari. Drapes light, holds its pleats all day.",
    colors: ["#efe2c8", "#d98b9a", "#9b1b30"],
  },
  {
    id: "lk2", name: "Pachai Gadwal Silk", price: 1299, occasion: "Festive & Pooja", mrp: 1499, image: img("look-green"), rating: 4.7, reviews: 88,
    desc: "Bottle-green Gadwal with a temple-tree pallu and a contrast mustard blouse. A Telangana classic, interlocked by hand.",
    colors: ["#1f4d2b", "#d6a536", "#6e0f1f"],
  },
  {
    id: "lk3", name: "Kesari Swan Pattu", price: 1799, occasion: "Festive & Pooja", image: img("look-orange"), rating: 4.9, reviews: 102,
    desc: "Saffron Dharmavaram pattu with a swan-motif pallu and teal blouse — made for haldi mornings and temple visits.",
    colors: ["#e06a1b", "#0f5c5c", "#c9a24a"],
  },
];

export const lookItems = [
  { kind: "Saree", name: "Ivory Kanjivaram with Elephant Border", price: 2499, image: img("item-1") },
  { kind: "Blouse", name: "Dusty Rose Silk Blouse", price: 449, image: img("item-2") },
  { kind: "Choker", name: "Pink Stone Temple Choker", price: 699, image: img("item-3") },
  { kind: "Jhumkas", name: "Jhumkas with Pearl Drops", price: 399, image: img("item-4") },
  { kind: "Vaddanam", name: "Elephant Motif Vaddanam", price: 999, image: img("item-5") },
  { kind: "Bangles", name: "Gold and Dusty Rose Bangle Stack", price: 349, image: img("item-6") },
];

export const silks = [
  { id: "pk1", name: "Magenta Shot Silk", price: 1999, occasion: "Reception & Party", image: img("pk-magenta"), bg: "#7b2fb0" },
  { id: "pk2", name: "Palace Check", price: 1299, occasion: "Daily & Office", image: img("pk-palace"), bg: "#a8182c" },
  { id: "pk3", name: "Bengal Garden", price: 1799, occasion: "Daily & Office", image: img("pk-bengal"), bg: "#eaa83a" },
  { id: "pk4", name: "Kanchi Rani", price: 2499, occasion: "Wedding", image: img("pk-kanchi"), bg: "#b3123a" },
  { id: "pk5", name: "Benares Gold", price: 4499, occasion: "Reception & Party", image: img("pk-benares"), bg: "#e6b412" },
];

// hook x positions (px) on the 1420px-wide rack photo, with the crop window for each hanger
export const rack = [
  { id: "rk1", name: "Gadwal Madras Check", cat: "Checked Sarees", price: 999, occasion: "Festive & Pooja", hook: 102 },
  { id: "rk2", name: "Royal Blue Kanjivaram", cat: "Silk Sarees", price: 2999, occasion: "Wedding", hook: 222 },
  { id: "rk3", name: "Ivory Zari Buta", cat: "Zari & Brocade", price: 1499, occasion: "Daily & Office", hook: 342 },
  { id: "rk4", name: "Narayanpet Kaleido Check", cat: "Checked Sarees", price: 699, occasion: "Daily & Office", hook: 462 },
  { id: "rk5", name: "Rani Pink Uppada", cat: "Silk Sarees", price: 1799, occasion: "Reception & Party", hook: 582 },
  { id: "rk6", name: "Missamma Temple Gold Brocade", cat: "Zari & Brocade", price: 2499, occasion: "Wedding", hook: 835, detail: "/images/detail-brocade.png" },
  { id: "rk7", name: "Haldi Stripe Narayanpet", cat: "Checked Sarees", price: 499, occasion: "Haldi & Mehendi", hook: 1075 },
  { id: "rk8", name: "Peacock Check Gadwal", cat: "Checked Sarees", price: 1299, occasion: "Festive & Pooja", hook: 1195 },
  { id: "rk9", name: "Gulabi Gingham Silk", cat: "Silk Sarees", price: 999, occasion: "Daily & Office", hook: 1315 },
] as const;
export const rackBlouse = { id: "rkb", name: "Saffron Raw Silk Blouse", cat: "Blouses", price: 399, image: "/images/detail-blouse.png" };

export const edits = [
  { name: "The Wedding Edit", note: "For the muhurtham and every vow after", image: img("ed-wedding") },
  { name: "Heritage Weaves", note: "Gadwal, Pochampally, Narayanpet", image: img("ed-heritage") },
  { name: "The New Drape", note: "Light silks for everyday grace", image: img("ed-newdrape") },
  { name: "Private Atelier", note: "Book a one-on-one draping session", image: img("ed-atelier") },
];

export const attention = [
  { title: "Festive Sale", sub: "Up to 40% off", image: img("at-festive") },
  { title: "Haldi Yellows", sub: "Organza & kota", image: img("at-haldi") },
  { title: "Bridal Pairs", sub: "Twin drapes", image: img("at-bridal") },
  { title: "Temple Borders", sub: "Kanjivaram", image: img("at-temple") },
  { title: "Courtyard Silks", sub: "Gadwal", image: img("at-courtyard") },
  { title: "Golden Hour", sub: "Tussar & pattu", image: img("at-golden") },
];

export const motionScenes = [
  { title: "First Light", sub: "The bride's chamber", image: img("film-main"), tint: "rgba(120,60,10,.45)" },
  { title: "Courtyard Air", sub: "Lamp rooms, old city", image: img("at-courtyard"), tint: "rgba(70,10,30,.6)" },
  { title: "Wedding Circle", sub: "Haldi morning", image: img("at-haldi"), tint: "rgba(20,20,20,.55)" },
  { title: "Temple Steps", sub: "Kanjivaram silk", image: img("mf-temple"), tint: "rgba(110,20,40,.5)" },
  { title: "Golden Hour", sub: "Garden lawns", image: img("at-golden"), tint: "rgba(90,60,10,.45)" },
];

/** "Silk, in motion" — reel cards on the curved auto-rotating carousel */
export const museReels = [
  { title: "Pachai Pattu", fabric: "Kanjivaram silk", place: "The bride's chamber", image: img("reel-mannequin"), time: "0:15" },
  { title: "Galli Sindoor", fabric: "Georgette silk", place: "Old-city lanes", image: img("bridal-pair-red"), time: "0:38" },
  { title: "Sister Brides", fabric: "Bridal pattu", place: "The showroom lounge", image: img("reel-brides"), time: "0:24" },
  { title: "Marina Morning", fabric: "Hand-block cotton", place: "Mylapore to the sea", image: img("col-r1"), time: "0:31" },
  { title: "Rail of Colour", fabric: "Soft silk", place: "The silk wall", image: img("reel-hangers"), time: "0:17" },
  { title: "Manjal Mangalam", fabric: "Haldi silk", place: "Haldi morning", image: img("bridal-manjal"), time: "0:22" },
  { title: "Rani Red", fabric: "Banarasi katan", place: "Mirror corner", image: img("reel-standing"), time: "0:27" },
  { title: "Temple Steps", fabric: "Mangalagiri silk", place: "Birla Mandir steps", image: img("col-r2"), time: "0:18" },
  { title: "The Long Aisle", fabric: "Gadwal silk", place: "Inside Missamma", image: img("reel-aisle"), time: "0:19" },
  { title: "Pastel Pairs", fabric: "Organza", place: "Sangeet night", image: img("bridal-pair-green"), time: "0:33" },
  { title: "Zari Pallu", fabric: "Pochampally ikat", place: "Window display", image: img("reel-pallu"), time: "0:21" },
  { title: "Golden Hour", fabric: "Dharmavaram pattu", place: "Rooftop, Banjara Hills", image: img("col-l2"), time: "0:26" },
];

export const filmColumns = {
  left: [img("br-manjal"), img("at-golden"), img("at-haldi"), img("arch-4")],
  right: [img("at-courtyard"), img("at-festive"), img("arch-2"), img("ed-atelier")],
};

export const trends = [
  { image: img("ed-atelier"), label: "Pastel Pairs" },
  { image: img("br-rohini"), label: "Bandhej Reds" },
  { image: img("br-kalyani"), label: "Haldi Greens" },
  { image: img("at-courtyard"), label: "Courtyard Silks" },
];
export const ranges = ["Kanjivaram", "Gadwal", "Pochampally Ikat", "Banarasi", "Bridal Pattu", "Organza"];
