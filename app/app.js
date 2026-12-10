/* =========================================================
   Lipo-C Shop — UI prototype (no backend; data kept in localStorage)
   ========================================================= */
(() => {
'use strict';

const LOGO = 'img/logo.png';
const WA = 'https://wa.me/60125007860';
const RM = n => 'RM' + n.toFixed(2);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmtDate = (d, o) => d.toLocaleDateString('en-MY', o);

/* ---------- icons ---------- */
const I = {
  play:'<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
  menu:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  user:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
  back:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
  search:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  cart:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.4 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.5L21 7H6"/></svg>',
  bell:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>',
  heart:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6a5 5 0 1 1 7.5 6.6z"/></svg>',
  heartF:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6a5 5 0 1 1 7.5 6.6z"/></svg>',
  share:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
  star:'<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.9 6.26L21.8 9l-5.1 4.7 1.4 6.8L12 17.1 5.9 20.5l1.4-6.8L2.2 9l6.9-.74z"/></svg>',
  starO:'<svg width="13" height="13" viewBox="0 0 24 24" fill="#E3E5E8"><path d="m12 2 2.9 6.26L21.8 9l-5.1 4.7 1.4 6.8L12 17.1 5.9 20.5l1.4-6.8L2.2 9l6.9-.74z"/></svg>',
  plus:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  minus:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  check:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  chev:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
  chevD:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  trash:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>',
  truck:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 4h13v12H1zM14 8h4l3 4v4h-7"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="17.5" cy="18.5" r="2"/></svg>',
  shield:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  ret:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  gift:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z"/></svg>',
  crown:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4z"/></svg>',
  halal:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/></svg>',
  flag:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22V4M4 4h13l-2 4 2 4H4"/></svg>',
  lab:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/></svg>',
  sort:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 6h18M6 12h12M10 18h4"/></svg>',
  box:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/></svg>',
  pin:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  card:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
  help:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/></svg>',
  globe:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  out:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',
  ticket:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9a3 3 0 0 0 0 6v4h18v-4a3 3 0 0 1 0-6V5H3z"/><path d="M13 5v14" stroke-dasharray="2 2"/></svg>',
  coin:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5v11"/></svg>',
  wa:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>',
  ig:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  fb:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6.5c0-.8.2-1.3 1.4-1.3H17V2.2C16.7 2.1 15.7 2 14.6 2 12.2 2 10.7 3.4 10.7 6v2H8v3.3h2.7V22H14V11.3h2.7l.4-3.3z"/></svg>',
  tt:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2h-3.3v13.4a2.9 2.9 0 1 1-2-2.8V9.2a6.2 6.2 0 1 0 5.3 6.2V8.6a7.9 7.9 0 0 0 4.4 1.4V6.7a4.5 4.5 0 0 1-4.4-4.7z"/></svg>',
  bolt:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  lock:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/></svg>',
  close:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  thumb:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10v11H3V10zM7 10l4-8a3 3 0 0 1 3 3v4h5.5a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 18 21H7"/></svg>',
};

/* ---------- product art (SVG placeholder until real photos are supplied) ---------- */
let gid = 0;
function boxArt(p) {
  return p.photo ? `<img class="ph" src="${p.photo}" alt="${p.name}" style="object-position:${p.photoPos || 'center'}${p.crop ? `;transform-origin:0 0;transform:scale(${p.crop[2]}) translate(-${p.crop[0]}%,-${p.crop[1]}%)` : ''}" loading="lazy">` : svgArt(p);
}
function svgArt(p) {
  const id = 'g' + (++gid);
  if (p.cat === 'madu') {
    return `<svg viewBox="0 0 200 240" role="img" aria-label="${p.name}"><defs>
      <linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="#9A5B0C"/><stop offset=".45" stop-color="#E3A021"/><stop offset="1" stop-color="#8A4F08"/></linearGradient>
      <linearGradient id="${id}l" x1="0" x2="1"><stop offset="0" stop-color="#2A2A2A"/><stop offset=".5" stop-color="#555"/><stop offset="1" stop-color="#222"/></linearGradient></defs>
      <rect x="52" y="20" width="96" height="34" rx="6" fill="url(#${id}l)"/>
      <rect x="48" y="50" width="104" height="10" rx="3" fill="#1b1b1b"/>
      <path d="M44 66q0-8 10-8h92q10 0 10 8v148q0 16-16 16H60q-16 0-16-16z" fill="url(#${id})"/>
      <rect x="54" y="98" width="92" height="96" rx="8" fill="#FFF8EA"/>
      <text x="100" y="122" text-anchor="middle" font-family="Plus Jakarta Sans,Arial" font-size="10" font-weight="700" fill="#B7791F" letter-spacing="2">PREMIUM</text>
      <text x="100" y="146" text-anchor="middle" font-family="Plus Jakarta Sans,Arial" font-size="21" font-weight="800" fill="#5B3A06">SIDR</text>
      <text x="100" y="166" text-anchor="middle" font-family="Plus Jakarta Sans,Arial" font-size="17" font-weight="800" fill="#5B3A06">HONEY</text>
      <text x="100" y="184" text-anchor="middle" font-family="Plus Jakarta Sans,Arial" font-size="10" font-weight="700" fill="#8A6A3A">Iran · 350g · Sidr Premium</text>
      <path d="M58 70q-4 60 0 140" stroke="#fff" stroke-opacity=".35" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`;
  }
  return `<svg viewBox="0 0 200 240" role="img" aria-label="${p.name}"><defs>
    <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.c1}"/><stop offset="1" stop-color="${p.c2}"/></linearGradient></defs>
    <path d="M40 34 58 18h120l-18 16z" fill="${p.c2}" opacity=".75"/>
    <path d="M160 34 178 18v190l-18 16z" fill="${p.c2}" opacity=".9"/>
    <rect x="22" y="34" width="138" height="190" rx="6" fill="url(#${id})"/>
    <text x="91" y="66" text-anchor="middle" font-family="Plus Jakarta Sans,Arial" font-size="22" font-weight="800" fill="#fff" letter-spacing="1">LIPO-C</text>
    <rect x="22" y="80" width="138" height="78" fill="#fff"/>
    <text x="91" y="101" text-anchor="middle" font-family="Plus Jakarta Sans,Arial" font-size="9.5" font-weight="700" fill="${p.c2}" letter-spacing="2.5">LIPOSOMAL</text>
    <text x="91" y="${p.boxLine2 ? 124 : 132}" text-anchor="middle" font-family="Plus Jakarta Sans,Arial" font-size="${p.boxSize || 19}" font-weight="800" fill="#1F2328">${p.boxLine1}</text>
    ${p.boxLine2 ? `<text x="91" y="146" text-anchor="middle" font-family="Plus Jakarta Sans,Arial" font-size="15" font-weight="800" fill="#1F2328">${p.boxLine2}</text>` : ''}
    <circle cx="91" cy="186" r="16" fill="#fff" fill-opacity=".25"/><circle cx="91" cy="186" r="9" fill="#fff" fill-opacity=".85"/>
    <text x="91" y="215" text-anchor="middle" font-family="Plus Jakarta Sans,Arial" font-size="10" font-weight="700" fill="#fff">${p.boxFoot}</text></svg>`;
}

/* ---------- data (sample prices — edit as needed) ---------- */
const PRODUCTS = [
  { id:'vitc', name:'Liposomal Vitamin C 1000mg', short:'Liposomal Vitamin C', sub:'30 sachets × 10g · Peach & Orange flavour',
    cat:'imun', price:89, was:109, rating:4.9, reviews:1284, sold:'5.2k', stock:68, tag:'Best Seller',
    c1:'#FFB347', c2:'#E07F0A', boxLine1:'VITAMIN C', boxFoot:'1000mg · 30 Sachets',
    tagline:'Supports your immune system & daily energy',
    desc:'Vitamin C in liposomal form — wrapped in a phospholipid layer so your body absorbs it more easily (up to 90% absorption) and it stays gentle on the stomach. Ideal for anyone who often catches colds or flu, feels tired, or has low immunity.',
    benefits:['Supports the immune system','Antioxidant that fights free radicals','Helps recovery after illness','Stomach-friendly — non-acidic','Halal certified & made in Malaysia'],
    how:'Take one sachet daily for general wellness and maintenance, or as recommended by your healthcare provider. Tear open the sachet and drink it directly, or with a little cold or room-temperature water. Best 15 minutes before or 30 minutes after meals.',
    ingr:[['Vitamin C (Sodium Ascorbate, Ascorbic Acid)','1000mg'],['Water, Peach, Orange, Honey','—'],['Virgin Coconut Oil (VCO), MCT Oil','—'],['Sunflower Lecithin','—'],['Turmeric, Stevia','—'],['Xanthan Gum, Potassium Sorbate','—']],
    photo:'img/vitc.webp', photoPos:'45% center', photos:['img/sachet.png','img/different.png'] },
  { id:'gluta', name:'Liposomal Glutathione + Collagen', short:'Liposomal Glutathione', sub:'30 sachets × 10g · Berry flavour',
    cat:'kulit', price:129, was:159, rating:4.8, reviews:862, sold:'3.1k', stock:42, tag:'New',
    c1:'#F48FB1', c2:'#C2185B', boxLine1:'GLUTATHIONE', boxSize:17, boxFoot:'+ Collagen · 30 Sachets',
    tagline:'Brighter, firmer, glowing skin from within',
    desc:'Liposomal glutathione combined with collagen peptides to support skin health — helping to brighten, even out skin tone and maintain elasticity. Liposomal technology keeps the glutathione stable all the way to your cells.',
    benefits:['Helps brighten & even out skin tone','Supports collagen production','The "master" antioxidant for detox','More hydrated, supple skin','Halal & no added sugar'],
    how:'Take 1 sachet daily on an empty stomach (morning). For best results, use for at least 8 weeks.',
    ingr:[['L-Glutathione (Liposomal)','500mg'],['Marine Collagen Peptides','2000mg'],['Vitamin C','100mg'],['Mixed Berry Extract','—']] },
  { id:'junior', name:'Liposomal Junior Vitamin C for Kids', short:'Liposomal Junior', sub:'30 sachets × 5g · Strawberry flavour · Ages 2–12',
    cat:'kanak', price:69, was:79, rating:4.9, reviews:540, sold:'2.4k', stock:80, tag:'Favourite',
    c1:'#7ED6A5', c2:'#1F8A4C', boxLine1:'JUNIOR', boxLine2:'VITAMIN C', boxSize:22, boxFoot:'For kids aged 2–12',
    tagline:'Stronger immunity for little ones, in a taste they love',
    desc:'A kids’ formula with an age-appropriate dose of vitamin C and a strawberry flavour children love. Helps kids stay active and fall sick less often, especially during the school season.',
    benefits:['Dose tailored to children’s age','Supports immunity during school season','Strawberry taste — not sour','No artificial colours or preservatives','Halal & safe'],
    how:'Ages 2–5: ½ sachet daily. Ages 6–12: 1 sachet daily. Can be mixed with water or juice.',
    ingr:[['Vitamin C (Liposomal)','250mg'],['Zinc','5mg'],['Vitamin D3','400IU'],['Natural Strawberry Flavour','—']] },
  { id:'king', name:'Honey King Sidr Premium Raw Honey (For Men)', short:'Honey King', sub:'350g glass jar · For men · Sidr Premium', brand:'EMS Honey',
    photo:'img/honey-king.jpg', photos:['img/sidr.jpg'], cat:'madu', price:89, was:109, rating:4.9, reviews:312, sold:'1.2k', stock:40, tag:'For Men',
    tagline:'Daily energy & stamina for men',
    desc:'Sidr Premium raw honey: pure, nutrient-rich honey produced by bees feeding exclusively on Iran’s finest Sidr flowers, with EMS E-Food. Natural and organic, with a thick texture and rich, caramel-like taste. Formulated for men.',
    benefits:["Pure raw Sidr honey from Iran","Natural energy for active days","Rich in natural antioxidants & enzymes","No added sugar","Natural & organic"],
    how:'Take 1–2 teaspoons daily, on its own or stirred into warm (not hot) water. Store at room temperature.',
    ingr:[['Sidr Premium Raw Honey','100%'],['Origin','Iran'],['Added','EMS E-Food'],['Net weight','350g']] },
  { id:'queen', name:'Honey Queen Sidr Premium Raw Honey (For Women)', short:'Honey Queen', sub:'350g glass jar · For women · Sidr Premium', brand:'EMS Honey',
    photo:'img/honey-queen.jpg', photos:['img/sidr.jpg'], cat:'madu', price:89, was:109, rating:4.9, reviews:268, sold:'1.1k', stock:45, tag:'For Women',
    tagline:'Daily wellness & natural glow for women',
    desc:'Sidr Premium raw honey: pure, nutrient-rich honey produced by bees feeding exclusively on Iran’s finest Sidr flowers, with EMS E-Food. Natural and organic, with a thick texture and rich, caramel-like taste. Formulated for women.',
    benefits:["Pure raw Sidr honey from Iran","Natural energy for busy days","Rich in natural antioxidants & enzymes","No added sugar","Natural & organic"],
    how:'Take 1–2 teaspoons daily, on its own or stirred into warm (not hot) water. Store at room temperature.',
    ingr:[['Sidr Premium Raw Honey','100%'],['Origin','Iran'],['Added','EMS E-Food'],['Net weight','350g']] },
  { id:'hjunior', name:'Honey Junior Sidr Premium Honey (For Kids)', short:'Honey Junior', sub:'350g glass jar · For kids · Sidr Premium', brand:'EMS Honey',
    photo:'img/honey-junior.jpg', photos:['img/sidr.jpg'], cat:'madu', price:79, was:95, rating:4.9, reviews:195, sold:'860', stock:55, tag:'For Kids',
    tagline:'A naturally sweet daily treat kids love',
    desc:'Sidr Premium raw honey: pure, nutrient-rich honey produced by bees feeding exclusively on Iran’s finest Sidr flowers, with EMS E-Food. Natural and organic, with a thick texture and rich, caramel-like taste. Made for kids, with a fun label they’ll love.',
    benefits:["Pure Sidr honey from Iran","Natural energy for school & play","Kid-friendly natural sweetness","No added sugar","Natural & organic"],
    how:'Ages 1 and up: 1 teaspoon daily, on its own, on bread or in warm (not hot) milk or water. Do not give honey to babies under 12 months.',
    ingr:[['Sidr Premium Raw Honey','100%'],['Origin','Iran'],['Added','EMS E-Food'],['Net weight','350g']] },
  { id:'saffron', name:'Premium Saffron Threads', short:'Saffron', sub:'2g glass jar · Premium grade threads',
    photo:'img/saffron.webp', cat:'madu', price:59, was:69, rating:4.8, reviews:126, sold:'540', stock:30, tag:'New',
    tagline:'The golden spice for calm, glow & everyday wellness',
    desc:'Hand-picked premium saffron threads with a deep red colour, rich aroma and natural golden infusion. Traditionally enjoyed for relaxation, better mood and a natural glow. A few threads go a long way in warm drinks, milk, honey water or cooking.',
    benefits:['Hand-picked premium grade threads','Rich in natural antioxidants','Traditionally used for calm & better mood','Deep red colour, strong aroma','No additives or colouring'],
    how:'Soak 3–5 threads in warm (not boiling) water or milk for 10 minutes, then drink. Lovely with a spoon of Sidr honey. Can also be used in rice and desserts. Store in a cool, dry place away from light. Not recommended during pregnancy without a doctor’s advice.',
    ingr:[['Saffron threads (Crocus sativus)','100%'],['Grade','Premium'],['Net weight','2g']] },
];
const PACKS = { def:[{l:'1 Box',n:1,d:0},{l:'3 Boxes',n:3,d:.10},{l:'6 Boxes',n:6,d:.15}],
                jar:[{l:'1 Jar',n:1,d:0},{l:'3 Jars',n:3,d:.10},{l:'6 Jars',n:6,d:.15}] };
const packsOf = p => p.cat === 'madu' ? PACKS.jar : PACKS.def;
const defPack = p => 0;
const CATS = [
  {id:'imun',l:'Immunity',c:'#FFF3E3',ic:'#E07F0A',svg:I.shield},
  {id:'kulit',l:'Skin & Collagen',c:'#FCE4EC',ic:'#C2185B',svg:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s7 6.5 7 11a7 7 0 0 1-14 0c0-4.5 7-11 7-11z"/></svg>'},
  {id:'kanak',l:'Kids',c:'#E8F6EE',ic:'#1F8A4C',svg:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>'},
  {id:'madu',l:'Honey & Herbs',c:'#FDF6E3',ic:'#B7791F',svg:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2 20 6.5v9L12 20l-8-4.5v-9z"/><path d="M12 7l4 2.3v4.4L12 16l-4-2.3V9.3z"/></svg>'},
];
const REVIEWS = {
  vitc:[['Nurul A.',5,'2 weeks','I used to catch a cold every time the weather changed. Two months in and I rarely get sick. Love the peach taste!'],['Hafiz R.',5,'1 month','Easy to take to work, I drink it straight from the sachet. No stomach upset like normal vitamin C.'],['Mei Ling',4,'1 month','Good quality, fast delivery. Would be nice if there is a bigger box.']],
  gluta:[['Aisyah Z.',5,'3 weeks','My skin looks brighter and more glowing after a month. My friends noticed!'],['Syafiqah',5,'1 month','Love that it comes with collagen. The berry taste is nice, no fishy aftertaste.'],['Priya K.',4,'2 months','Visible difference after 6 weeks. Repeat order already.']],
  junior:[['Ummi Farah',5,'1 week','My kids fight over it! Fewer sick days from kindergarten since they started.'],['Zul H.',5,'3 weeks','Strawberry taste, the kids love it. Easy to give every morning before school.'],['Sarah L.',5,'1 month','Finally a vitamin my picky eater actually takes.']],
  king:[['Haji Rahman',5,'2 weeks','Thick and fragrant — real Sidr honey taste. I take a spoon every morning.'],['Amir F.',5,'1 month','Good energy for my morning runs. Quality is worth it.'],['Daniel T.',4,'1 month','Rich taste, nice heavy glass jar.']],
  queen:[['Kak Ros',5,'1 month','Lovely taste, I mix it in warm water every morning.'],['Nadia S.',5,'3 weeks','Beautiful jar, I bought one for my mum too.'],['Wei Ying',4,'1 month','Thick and not too sweet. Will buy again.']],
  saffron:[['Kak Mira',5,'2 weeks','Beautiful deep red threads and the aroma is strong. I add a few to warm milk with honey before bed.'],['Hidayah S.',5,'1 month','Colour comes out fast in warm water — real quality saffron.'],['Lim W.',4,'3 weeks','Small jar but lasts long since you only need a few threads.']],
  hjunior:[['Ummi Aisyah',5,'2 weeks','My kids love the fun label and ask for their honey toast every day!'],['Faiz M.',5,'1 month','Nice natural alternative to jam for the kids.'],['Jess L.',5,'1 month','Great taste, the jar is cute.']],
};
const BUNDLES = [{id:'imunfam',name:'Family Immunity Pack',items:['vitc','junior'],price:139,was:158}];

/* ---------- state ---------- */
const KEY = 'lipoc_app_v1';
const S = Object.assign({ cart:[], wish:[], recent:[], orders:[], member:null, user:null, coupon:null, subs:[], usePts:false, ptsUsed:0, addr:null, helpful:[] },
  (() => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const P = id => PRODUCTS.find(p => p.id === id);
S.cart = S.cart.filter(c => P(c.id)); S.wish = S.wish.filter(P); S.recent = S.recent.filter(P);
S.orders.forEach(o => o.items = o.items.filter(c => P(c.id)));
S.subs = (S.subs || []).filter(x => P(x.id));
const isMember = () => !!S.user; // Lipo-C Member is free: every signed-in customer is a member
const unitPrice = (p, pk) => { const k = packsOf(p)[pk]; return Math.round(p.price * k.n * (1 - k.d)); };
const cartCount = () => S.cart.reduce((a, c) => a + c.qty, 0);
/* Subscribe & Save: optional, chosen per product, no fee, no lock-in */
const SNS = { one: 0.08, multi: 0.10, cycles: [30, 45, 60], remind: 3 };
const SNS_DEF = { vitc: 30, gluta: 30, junior: 30, king: 45, queen: 45, hjunior: 45 };
const snsOK = p => !!SNS_DEF[p.id];
const snsPrice = n => Math.round(n * (1 - SNS.one) * 100) / 100;
const snsRate = ids => new Set(ids).size >= 2 ? SNS.multi : SNS.one;
/* Member points: 1 point per RM1 (2× for Lipo-C Plus), redeemed from the rewards catalogue */
const PTS = { block: 500, value: 5 };
const BONUS = { signup: 50, firstSub: 100, bday: 50, bdayPlus: 100 };
const REWARDS = [
  { id: 'consult', name: 'First wellness consultation', pts: 200, kind: 'consult', note: '15–20 min · once per member', ic: 'help' },
  { id: 'ship', name: 'Free shipping voucher', pts: 300, kind: 'ship', note: 'Use on any order', ic: 'truck' },
  { id: 'rm5', name: 'RM5 off voucher', pts: 500, kind: 'off', val: 5, note: 'Use on any order', ic: 'ticket' },
  { id: 'gift', name: 'Complimentary product', pts: 1500, kind: 'gift', note: 'Selected item, added to your next parcel', ic: 'gift' },
  { id: 'rm25', name: 'RM25 product voucher', pts: 2500, kind: 'off', val: 25, min: 100, note: 'Min. spend RM100', ic: 'ticket' },
];
const RW = id => REWARDS.find(r => r.id === id);
const activeSubs = () => (S.subs || []).filter(x => x.status === 'active');
const isPlus = () => !!S.user && activeSubs().length > 0;
const subOrders = () => S.orders.filter(o => o.subs).length;
const consultFree = () => isPlus() && subOrders() >= 2 && !S.consultUsed;
const ptsEarned = () => S.orders.reduce((a, o) => a + (o.pts != null ? o.pts : Math.floor(o.total)), 0) + (S.bonus || []).reduce((a, b) => a + b.pts, 0);
const ptsBal = () => Math.max(0, ptsEarned() - (S.ptsUsed || 0) - (S.ptsSpent || 0));
const myVouchers = () => (S.vouchers || []).filter(v => !v.used);
const ptsMult = (withSub) => (isPlus() || withSub) ? 2 : 1;
const memberId = () => { if (!S.user) return ''; if (!S.user.mid) { S.user.mid = 'EW' + String(Math.floor(100000 + Math.random() * 899999)); save(); } return S.user.mid; };

function totals() {
  const sub = S.cart.reduce((a, c) => a + unitPrice(P(c.id), c.pack) * c.qty, 0);
  const subItems = S.cart.filter(c => c.every);
  const rate = snsRate(subItems.map(c => c.id));
  const sns = Math.round(subItems.reduce((a, c) => a + unitPrice(P(c.id), c.pack) * c.qty, 0) * rate * 100) / 100;
  let coup = 0;
  if (S.coupon === 'LIPOC10') coup = Math.round((sub - sns) * 0.10 * 100) / 100;
  if (S.coupon === 'WELCOME5') coup = sub > 0 ? 5 : 0;
  const vch = S.user && S.useV ? myVouchers().find(x => x.vid === S.useV) : null, vr = vch && RW(vch.rid);
  const pts = vr && vr.kind === 'off' && sub - sns - coup >= (vr.min || 0) ? Math.min(vr.val, sub - sns - coup) : 0;
  const shipV = !!(vr && vr.kind === 'ship');
  const after = sub - sns - coup - pts;
  const ship = sub === 0 ? 0 : (after >= 150 || shipV ? 0 : 8);
  return { sub, sns, rate, coup, pts, vName: vr ? vr.name : '', shipV, ship, total: Math.max(0, after + ship) };
}

/* ---------- UI helpers ---------- */
const view = $('#view'), app = $('#app');
let timers = [];
const clearTimers = () => { timers.forEach(t => clearInterval(t)); timers = []; };

function toast(msg, link) {
  const t = $('#toast');
  t.innerHTML = `${I.check}<span>${msg}</span>${link ? `<a href="${link[1]}">${link[0]}</a>` : ''}`;
  t.classList.add('show');
  clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2600);
}
function openSheet(html) {
  $('#sheet').innerHTML = '<div class="grab"></div>' + html;
  $('#sheet').classList.add('show'); $('#scrim').classList.add('show');
}
function closeSheet() { $('#sheet').classList.remove('show'); $('#scrim').classList.remove('show'); }
$('#scrim').addEventListener('click', closeSheet);

function updateBadges() {
  const n = cartCount();
  $$('.cart-count').forEach(b => { b.textContent = n > 99 ? '99+' : n; b.dataset.n = n; });
}
function stars(r, n) {
  let s = ''; for (let i = 1; i <= 5; i++) s += i <= Math.round(r) ? I.star : I.starO;
  return `<span class="stars">${s}${n != null ? `<small>${r.toFixed(1)} (${n.toLocaleString()})</small>` : ''}</span>`;
}
function flyToCart(fromEl) {
  const target = $('#view .hdr-cart');
  if (!fromEl || !target) return;
  const a = fromEl.getBoundingClientRect(), b = target.getBoundingClientRect();
  const d = document.createElement('div'); d.className = 'fly';
  d.style.left = (a.left + a.width / 2 - 20) + 'px'; d.style.top = (a.top + a.height / 2 - 20) + 'px';
  document.body.appendChild(d);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    d.style.left = (b.left + b.width / 2 - 10) + 'px'; d.style.top = (b.top + 4) + 'px';
    d.style.width = d.style.height = '18px'; d.style.opacity = '.4';
  }));
  setTimeout(() => { d.remove(); target.classList.remove('bump'); void target.offsetWidth; target.classList.add('bump'); }, 620);
}
function addToCart(id, pack, qty, el, every = null) {
  const ex = S.cart.find(c => c.id === id && c.pack === pack && (c.every || null) === (every || null));
  if (ex) ex.qty += qty; else S.cart.push({ id, pack, qty, every: every || null });
  save(); updateBadges(); flyToCart(el);
  toast(`${P(id).short} added${every ? ` · delivered every ${every} days` : ' to cart'}`, ['View Cart', '#/cart']);
}

/* ---------- shared fragments ---------- */
function header() {
  return `<header class="hdr">
    ${topBar()}
    <button class="search-bar tap" data-act="openSearch">${I.search}<span>Search Lipo-C products…</span></button>
  </header>`;
}
function topBar() {
  return `${S.user ? `<a class="promo-strip" href="#/member">${I.ret} <b>Subscribe &amp; Save</b> 8% on your daily Vitamin C ${I.chev}</a>` : `<a class="promo-strip" href="#/member">${I.crown} <b>Lipo-C Member</b> free to join · earn points ${I.chev}</a>`}<div class="hdr-top">
      <button class="icon-btn tap menu-btn" data-act="openMenu" aria-label="Open menu">${I.menu}</button>
      <a href="#/" class="hdr-logo-wrap"><img class="hdr-logo" src="${LOGO}" alt="Lipo-C"></a>
      <button class="icon-btn tap" data-act="notif" aria-label="Notifications">${I.bell}<span class="badge" data-n="2">2</span></button>
      <a class="icon-btn tap" href="#/account" aria-label="Account">${I.user}</a>
      <a class="icon-btn tap hdr-cart" href="#/cart" aria-label="Cart">${I.cart}<span class="badge cart-count"></span></a>
    </div>`;
}
function subHeader(title, opts = {}) {
  return `<header class="sub-hdr has-top">${topBar()}<div class="sub-row">
    ${opts.home ? `<a class="icon-btn tap" href="#/" aria-label="Back to home">${I.back}</a>` : `<button class="icon-btn tap" data-act="back" aria-label="Back">${I.back}</button>`}
    <h1>${title}</h1>
    ${opts.search !== false ? `<button class="icon-btn tap" data-act="openSearch" aria-label="Search">${I.search}</button>` : ''}
    ${opts.share ? `<button class="icon-btn tap" data-act="share" aria-label="Share">${I.share}</button>` : ''}
  </div></header>`;
}
function pcard(p, opts = {}) {
  const pk = defPack(p), up = unitPrice(p, pk);
  const wasP = Math.round(p.was * packsOf(p)[pk].n);
  const on = S.wish.includes(p.id);
  return `<article class="pcard">
    <a href="#/p/${p.id}" class="pimg" style="background:${p.cat==='madu'?'#FDF6E3':''}">${p.tag ? `<span class="tag ${p.tag==='Best Seller'?'tag-red':p.tag==='New'?'tag-green':'tag-gold'}">${p.tag}</span>` : ''}${boxArt(p)}</a>
    <button class="wish tap ${on ? 'on' : ''}" data-act="wish" data-id="${p.id}" aria-label="Wishlist">${on ? I.heartF : I.heart}</button>
    <div class="pbody">
      <a href="#/p/${p.id}"><div class="pbrand">${p.brand || 'Lipo-C'}</div><div class="pname">${p.name}</div></a>
      ${stars(p.rating, p.reviews)}
      <div class="prow"><span class="price">${RM(up)}</span><span class="price-old">${RM(wasP)}</span></div>
      ${snsOK(p) ? `<span class="mprice">${I.ret} Subscribe ${RM(snsPrice(up))}</span>` : ''}
      ${opts.flash ? `<div class="stock"><i style="width:${p.stock}%"></i></div><small class="muted" style="font-size:11px">${p.stock}% sold</small>` : ''}
      <button class="add" data-act="quickAdd" data-id="${p.id}">${I.plus} Add</button>
    </div></article>`;
}
function footer() {
  const acc = (t, links) => `<div class="acc"><button data-act="acc">${t}${I.chevD}</button><div class="pnl">${links.map(l => `<a href="${l[1]}">${l[0]}</a>`).join('')}</div></div>`;
  return `<footer class="foot">
    <img src="${LOGO}" alt="Lipo-C">
    <p style="margin:0 0 8px">Halal liposomal supplements, made in Malaysia. Here for a healthier family.</p>
    ${acc('About Us', [['About Lipo-C','#/about'],['About Sidr Honey','#/about-sidr'],['Lipo-C FAQ','#/faq'],['Contact Us',WA]])}
    ${acc('Customer Care', [['Contact us (WhatsApp)',WA],['Shipping & Returns','#/help'],['Track Order','#/orders']])}
    ${acc('Lipo-C Member', [['Member Rewards','#/member'],['My Subscriptions','#/subs']])}
    <div class="soc"><a href="${WA}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.wa}</a><a href="#" aria-label="Instagram">${I.ig}</a><a href="#" aria-label="Facebook">${I.fb}</a><a href="#" aria-label="TikTok">${I.tt}</a></div>
    <div class="pay"><span>FPX</span><span>VISA</span><span>Mastercard</span><span>Touch 'n Go</span><span>GrabPay</span><span>Boost</span><span>COD</span></div>
    <p style="margin:12px 0 0;opacity:.6;font-size:11.5px">© 2026 Lipo-C · EFGEE Wellness. All rights reserved.</p>
  </footer>`;
}

/* =========================================================
   PAGES
   ========================================================= */
const pages = {};

pages.home = () => {
  const slides = [
    ['s1','Immunity','Boost the whole family’s immunity','Liposomal Vitamin C 1000mg · up to 90% absorption','#/p/vitc','Shop Now','vitc'],
    ['s2','New','Radiant skin from within','Glutathione + Collagen. Save RM30 this week','#/p/gluta','View Product','gluta'],
    ['s3','Lipo-C Member','Free to join. Rewarded on every order.','Earn points · birthday treat · Subscribe & Save 8%','#/member','Join Free',null],
    ['s4','New','Sidr Premium Honey for the family','Honey King, Honey Queen & Honey Junior · 350g','#/shop?cat=madu','Shop Honey','king'],
    ['s5','For Clinics & Pharmacies','Offer Lipo-C to your patients','Interested in stocking Lipo-C? Contact EFGEE Wellness','#/clinics','Partner With Us',null],
  ];
  const best = [...PRODUCTS].sort((a, b) => b.reviews - a.reviews);
  return `${header()}
  <div class="hero" id="hero">
    <div class="hero-track" id="heroTrack">${slides.map(s => `
      <div class="slide ${s[0]}"><span class="eyb">${s[1]}</span><h3>${s[2]}</h3><p>${s[3]}</p><a class="btn tap" href="${s[4]}">${s[5]}</a>
        <div class="art">${['s1','s3','s4','s5'].includes(s[0]) ? '' : s[6] ? svgArt(P(s[6])) : `<img class="logo-c" src="${LOGO}" alt="" style="height:auto;width:100%;filter:brightness(0) invert(1) drop-shadow(0 6px 12px rgba(0,0,0,.3));margin-bottom:40%">`}</div></div>`).join('')}
    </div>
    <div class="dots" id="dots">${slides.map((_, i) => `<button data-act="slide" data-i="${i}" class="${i ? '' : 'on'}" aria-label="Slide ${i + 1}"></button>`).join('')}</div>
  </div>

  <div class="cats">
    ${CATS.map(c => `<a class="cat" href="#/shop?cat=${c.id}"><span class="ci" style="background:${c.c};color:${c.ic}">${c.svg}</span>${c.l}</a>`).join('')}
    <a class="cat" href="#/shop?sort=promo"><span class="ci" style="background:#FDECEC;color:#E5383B">${I.bolt}</span>Deals</a>
    <a class="cat" href="#/member"><span class="ci" style="background:#1E2A3A;color:#FFC27A">${I.crown}</span>Rewards</a>
    <a class="cat" href="#/orders"><span class="ci" style="background:#EEF4FF;color:#2C4A7E">${I.truck}</span>Track Order</a>
    <a class="cat" href="${WA}" target="_blank" rel="noopener"><span class="ci" style="background:#E7F8EE;color:#25A35A">${I.wa}</span>WhatsApp</a>
  </div>

  <section class="lc-marquee" aria-label="Benefits of Lipo-C"><div class="lc-track">${[0, 1].map(k => ["Support Immune System","Children's Nutritional","Skin Sensitivity","Skin Recovery","Recovery Injuries","Eczema","Skin Burn Damage","Scar Reduction","Postnatal Care","Morning Sniffles","Smoker","Skin Enhance","Acne & Skin Health","Sensitive Stomach"].map(b => `<span${k ? ' aria-hidden="true"' : ''}>${b.replace('&', '&amp;')}</span>`).join('')).join('')}</div></section>
  <section class="lc-why-wrap">
    <div class="lc-why-nav">
      <button class="lc-arrow tap" data-act="whyStep" data-d="-1" aria-label="Previous">${I.back}</button>
      <button class="lc-arrow tap" data-act="whyStep" data-d="1" aria-label="Next">${I.chev}</button></div>
    <div class="lc-why-track" id="whyTrack">${WHY.map(w => `<article class="lc-why" style="--wc:${w.c}">
      <span class="lc-pill">${I.heart.replace(/18/g, '15')} ${w.pill}</span>
      <h2>${w.h}</h2><p>${w.p}</p>
      <ul>${w.li.map(l => `<li>${l}</li>`).join('')}</ul>
      <div class="lc-why-img">${w.img}</div>
      <a class="btn btn-o btn-block tap" href="${w.go}">${w.cta}</a>
      <a class="lc-more" href="${w.more}">${w.moreT} ${I.chev}</a></article>`).join('')}</div>
    <div class="lc-why-dots">${WHY.map((w, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>
  </section>
  <section class="sec vals">
    <div class="vals-h"><span class="lc-pill">${I.leaf || I.heart.replace(/18/g, '15')} Thoughtfully crafted</span>
      <h2>Inspired by Nature, Advanced by Science.</h2>
      <p>Lipo-C has combined trusted Malaysian botanicals with modern science to create natural wellness for everyday life.</p></div>
    <div class="hscroll vals-row"><div class="val"><img src="img/icons/icon-1.jpg" alt="" loading="lazy"><h3>Local Product</h3><p>Proudly homegrown and locally produced</p></div><div class="val"><img src="img/icons/icon-2.jpg" alt="" loading="lazy"><h3>Halal Certified</h3><p>Quality you can trust</p></div><div class="val"><img src="img/icons/icon-3.png" alt="" loading="lazy"><h3>Advanced Science</h3><p>Liposomal delivery technology</p></div><div class="val"><img src="img/icons/icon-4.jpg" alt="" loading="lazy"><h3>Botanical Goodness</h3><p>Carefully selected botanical ingredients</p></div></div>
  </section>

  <section class="sec">
    <div class="sec-h"><div class="flash-h"><h2><img class="flash-ic" src="img/sachet-icon.webp" alt="">Flash Sale</h2><div class="cd" id="cd"><span>00</span>:<span>00</span>:<span>00</span></div></div><a href="#/shop?sort=promo">All ${I.chev}</a></div>
    <div class="hscroll">${PRODUCTS.map(p => pcard(p, { flash: true })).join('')}</div>
  </section>

  <a class="mbanner tap" href="#/member">
    <span class="mb-k">${I.ret} Subscribe &amp; Save</span>
    <h3>Never run out of Vitamin C</h3>
    <p>Save 8% on every delivery (10% on 2+ products). Skip, pause or cancel anytime. No fee.</p>
    <div class="mb-row"><span class="mb-price">8–10%<small> off</small></span><span class="btn btn-o btn-sm">How it works</span></div>
  </a>

  <section class="sec">
    <div class="sec-h"><h2>Best Sellers</h2><a href="#/shop">See all ${I.chev}</a></div>
    <div class="pgrid pgrid3">${best.slice(0, 6).map(p => pcard(p)).join("")}</div>
  </section>

  <section class="sec">
    <div class="sec-h"><h2>Value Bundles</h2></div>
    ${BUNDLES.map(b => `<div class="pad"><div style="display:flex;gap:12px;align-items:center;background:var(--o-ll);border:1px solid #FBE3C3;border-radius:14px;padding:12px">
      <div style="display:flex;height:84px">${b.items.map(i => `<div style="height:84px;width:62px">${boxArt(P(i))}</div>`).join('')}</div>
      <div style="flex:1"><b style="font-size:14px">${b.name}</b><div class="muted" style="font-size:12px">Vitamin C + Junior for parents & kids</div>
      <div style="margin:4px 0 6px"><span class="price">${RM(b.price)}</span><span class="price-old">${RM(b.was)}</span></div>
      <button class="btn btn-o btn-sm tap" data-act="addBundle" data-id="${b.id}">${I.plus} Add Bundle</button></div></div></div>`).join('')}
  </section>


  <section class="sec">
    <div class="sec-h"><h2>What Customers Say</h2><span class="muted" style="font-size:12px">4.9 ★ · 3,100+ reviews</span></div>
    <div class="hscroll">${PRODUCTS.map(p => { const r = REVIEWS[p.id][0]; return `<a class="rev" href="#/p/${p.id}">${stars(r[1])}<p>"${r[3]}"</p><div class="who">${r[0]} · <span class="muted">${p.short}</span></div></a>`; }).join('')}</div>
  </section>

  ${clinicTeaser()}

  <section class="sec hfaq-wrap"><div class="hfaq">
    <span class="lc-pill">${I.help.replace(/width="d+"/, 'width="15"').replace(/height="d+"/, 'height="15"')} Good to know</span>
    <h2>Questions About Your Routine?</h2>
    <p>Quick answers about our products, routines and subscriptions. Still curious? Our support team is happy to help.</p>
    <a class="hfaq-all tap" href="#/faq">Explore All FAQs ${I.help}</a>
    <div class="hfaq-list">${[[0, 0], [1, 0], [1, 1], [3, 0]].map(([g, q]) => { const f = FAQ[g][3][q];
      return `<div class="hfaq-i"><button class="tap" data-act="hfaq"><span>${f[0]}</span><i>${I.plus}</i></button><div class="a">${f[1]}</div></div>`; }).join('')}</div>
  </div></section>
  ${joinCta()}
  ${footer()}`;
};
function joinCta() {
  if (S.user) return '';
  const perks = [[I.gift, 'RM5 off', 'First order · WELCOME5'], [I.coin, `${BONUS.signup} bonus points`, '+ 1 point per RM1'], [I.ret, 'Subscribe & Save', '8–10% off, no fee'], [I.crown, 'Birthday treat', 'A gift every year']];
  return `<section class="join-wrap"><div class="join">
    <span class="join-blob b1"></span><span class="join-blob b2"></span>
    <span class="join-eyb">Not a member yet?</span>
    <h2>Join Lipo-C Member.<br>It’s free.</h2>
    <p>Create your free account in under a minute and get rewarded on every order.</p>
    <div class="join-perks">${perks.map(p => `<div><i>${p[0]}</i><b>${p[1]}</b><small>${p[2]}</small></div>`).join('')}</div>
    <button class="join-btn tap" data-act="joinUp">Sign Up, It's Free ${I.chev}</button>
    <button class="join-link tap" data-act="joinIn">Already have an account? <b>Sign in</b></button>
  </div></section>`;
}
pages.home.mount = () => {
  const wt = $('#whyTrack'); if (wt) wt.addEventListener('scroll', () => { const i = Math.round(wt.scrollLeft / wt.clientWidth);
    $$('.lc-why-dots i').forEach((d, n) => d.classList.toggle('on', n === i));  }, { passive: true });
  const track = $('#heroTrack'); if (!track) return;
  let i = 0; const n = track.children.length;
  const go = k => { i = (k + n) % n; track.style.transform = `translateX(-${i * 100}%)`; $$('#dots button').forEach((d, j) => d.classList.toggle('on', j === i)); };
  pages.home.go = go;
  timers.push(setInterval(() => go(i + 1), 4500));
  let x0 = null;
  track.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  track.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); x0 = null; });
  const tick = () => { const el = $('#cd'); if (!el) return; const now = new Date(), end = new Date(now); end.setHours(24, 0, 0, 0);
    let s = Math.floor((end - now) / 1000); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); s %= 60;
    el.innerHTML = [h, m, s].map(v => `<span>${String(v).padStart(2, '0')}</span>`).join(':'); };
  tick(); timers.push(setInterval(tick, 1000));
};

let shopState = { cat: 'all', sort: 'pop' };
pages.shop = (q) => {
  if (q.cat) shopState.cat = q.cat;
  if (q.sort) shopState.sort = q.sort;
  let list = PRODUCTS.filter(p => shopState.cat === 'all' || p.cat === shopState.cat);
  const sorts = { pop:['Most Popular',(a,b)=>b.reviews-a.reviews], low:['Price: Low to High',(a,b)=>a.price-b.price], high:['Price: High to Low',(a,b)=>b.price-a.price], rate:['Top Rated',(a,b)=>b.rating-a.rating], promo:['Biggest Discount',(a,b)=>(b.was-b.price)-(a.was-a.price)] };
  list = list.sort(sorts[shopState.sort][1]);
  pages.shop.sorts = sorts;
  return `${subHeader('All Products')}
  <div class="filters"><div class="hscroll">
    <button class="chip tap ${shopState.cat==='all'?'on':''}" data-act="cat" data-cat="all">All</button>
    ${CATS.map(c => `<button class="chip tap ${shopState.cat===c.id?'on':''}" data-act="cat" data-cat="${c.id}">${c.l}</button>`).join('')}
  </div></div>
  <div class="list-bar"><span class="muted">${list.length} product${list.length === 1 ? '' : 's'}</span><button class="tap" data-act="sortSheet">${I.sort} ${sorts[shopState.sort][0]}</button></div>
  <div class="pgrid">${list.map(p => pcard(p)).join('')}</div>
  ${`<a class="mbanner tap" href="#/member" style="margin-top:16px"><span class="mb-k">${I.ret} Subscribe &amp; Save</span><h3>Save 8–10% on refills</h3><p>Pick a delivery cycle on any supplement. Skip, pause or cancel anytime.</p><div class="mb-row"><span class="mb-price">8–10%<small> off</small></span><span class="btn btn-o btn-sm">Learn More</span></div></a>`}
  <div style="height:16px"></div>`;
};

let pd = { pack: 0, qty: 1, tab: 'desc' };
pages.product = (q, id) => {
  const p = P(id); if (!p) return pages.notfound();
  if (pd.id !== id) pd = { id, pack: defPack(p), qty: 1, tab: 'desc', every: null };
  S.recent = [id, ...S.recent.filter(x => x !== id)].slice(0, 6); save();
  const up = unitPrice(p, pd.pack), k = packsOf(p)[pd.pack];
  const wasP = Math.round(p.was * k.n);
  const off = Math.round((1 - up / wasP) * 100);
  const imgs = [boxArt(p)]; // one image per product page
  const on = S.wish.includes(p.id);
  const revs = REVIEWS[p.id];
  const others = PRODUCTS.filter(x => x.id !== p.id);
  const tabs = { desc:'Description', how:'How to Use', ingr:'Ingredients', rev:`Reviews (${p.reviews})` };
  return `${subHeader(p.short, { share: true, search: false })}
  <div class="gal">
    <div class="gal-track" id="galTrack">${imgs.map(h => `<div>${h}</div>`).join('')}</div>
    ${imgs.length > 1 ? `<span class="gal-count" id="galCount">1 / ${imgs.length}</span>` : ""}
  </div>
  ${imgs.length > 1 ? `<div class="gal-thumbs">${imgs.map((h, i) => `<button class="tap ${i ? '' : 'on'}" data-act="gal" data-i="${i}">${h}</button>`).join('')}</div>` : ''}
  <div class="pd-info">
    <div style="display:flex;gap:6px;flex-wrap:wrap;padding-top:10px">${p.tag ? `<span class="tag tag-red">${p.tag}</span>` : ''}<span class="tag tag-green">Halal</span><span class="tag tag-o">In Stock</span></div>
    <h1>${p.name}</h1>
    <div style="display:flex;align-items:center;gap:10px;font-size:12.5px">${stars(p.rating, p.reviews)}<span class="muted">· ${p.sold} sold</span></div>
    <p class="muted" style="margin:6px 0 0;font-size:13px">${p.sub}</p>
    <div class="pd-price"><span class="price">${RM(up)}</span><span class="price-old">${RM(wasP)}</span>${off > 0 ? `<span class="off">-${off}%</span>` : ''}</div>
    <div class="opt-h">Pack <span class="muted" style="font-weight:500">${k.l}</span></div>
    <div class="opts">${packsOf(p).map((o, i) => `<button class="opt tap ${i === pd.pack ? 'on' : ''}" data-act="pack" data-i="${i}">${o.d ? `<span class="save">Save ${o.d * 100}%</span>` : ''}<b>${o.l}</b><small>${RM(unitPrice(p, i))}</small></button>`).join('')}</div>
    <div class="opt-h">Quantity</div>
    <div style="display:flex;align-items:center;gap:12px"><div class="qty"><button data-act="pdQty" data-d="-1" ${pd.qty <= 1 ? 'disabled' : ''} aria-label="Decrease">${I.minus}</button><span>${pd.qty}</span><button data-act="pdQty" data-d="1" aria-label="Increase">${I.plus}</button></div><span class="muted" style="font-size:12.5px">Total: <b style="color:var(--ink)">${RM((pd.every ? snsPrice(up) : up) * pd.qty)}</b></span></div>
    ${snsOK(p) ? `<div class="opt-h">Purchase option</div>
    <div class="buyopt">
      <button class="bo tap ${pd.every ? '' : 'on'}" data-act="pdEvery" data-e="0"><span class="dot"></span><span class="bt"><b>One-time purchase</b><small>Pay once, no commitment</small></span><span class="bp">${RM(up)}</span></button>
      <button class="bo tap ${pd.every ? 'on' : ''}" data-act="pdEvery" data-e="${pd.every || SNS_DEF[p.id]}"><span class="dot"></span><span class="bt"><b>Subscribe &amp; Save 8% <span class="tag tag-green">Save ${RM(up - snsPrice(up))}</span></b><small>Auto-delivered refills · no fee, no lock-in</small></span><span class="bp">${RM(snsPrice(up))}</span></button>
      ${pd.every ? `<div class="bo-every"><span>Deliver every</span>${SNS.cycles.map(d => `<button class="tap ${pd.every === d ? 'on' : ''}" data-act="pdEvery" data-e="${d}">${d} days</button>`).join('')}</div>
      <p class="bo-note">${I.check} Reminder ${SNS.remind} days before each delivery · skip, pause or cancel anytime in Account<br>${I.check} Subscribe to 2 or more products and save <b>10%</b></p>` : ''}
    </div>` : ''}
    <a class="pts-box tap" href="#/member">${I.coin}<span>${S.user ? 'Earn' : 'Free members earn'} <b>${Math.floor(pd.every ? snsPrice(up) : up) * pd.qty * ptsMult(!!pd.every)} points</b> with this order${ptsMult(!!pd.every) > 1 ? ' (2× Plus)' : ''}</span>${I.chev}</a>
  </div>
  <div class="pd-meta">
    <div class="row">${I.truck}<div><b>Free shipping over RM150</b><div class="muted">Estimated arrival 1–3 working days (Peninsular)</div></div></div>
    <div class="row">${I.ret}<div><b>30-day money-back guarantee</b><div class="muted">Not satisfied? We’ll refund you.</div></div></div>
    <div class="row">${I.shield}<div><b>100% authentic</b><div class="muted">Direct from the manufacturer. Halal & GMP.</div></div></div>
  </div>
  <div class="tabs" id="tabs">${Object.entries(tabs).map(([k2, l]) => `<button class="${pd.tab === k2 ? 'on' : ''}" data-act="tab" data-t="${k2}">${l}</button>`).join('')}</div>
  <div class="tab-pnl" id="tabPnl">${tabPanel(p, revs)}</div>
  <section class="sec"><div class="sec-h"><h2>Frequently Bought Together</h2></div><div class="hscroll">${others.map(x => pcard(x)).join('')}</div></section>
  <div style="height:8px"></div>
  <div class="buybar">
    <button class="icon-btn tap ${on ? 'on' : ''}" data-act="wish" data-id="${p.id}" style="color:${on ? 'var(--red)' : ''}" aria-label="Wishlist">${on ? I.heartF : I.heart}</button>
    <button class="btn btn-line tap" data-act="pdAdd">Add to Cart</button>
    <button class="btn btn-o tap" data-act="pdBuy">Buy Now</button>
  </div>`;
};
function tabPanel(p, revs) {
  if (pd.tab === 'desc') return `<p style="margin-top:0">${p.desc}</p><h4>Key benefits</h4><ul>${p.benefits.map(b => `<li>${b}</li>`).join('')}</ul><h4>Best for</h4><p style="margin:0">${p.tagline}.</p>`;
  if (pd.tab === 'how') return `<p style="margin-top:0">${p.how}</p><h4>Storage</h4><p>Store in a cool, dry place away from direct sunlight. Keep out of reach of children.</p><p class="muted" style="font-size:12px">This product is not a medicine. Consult your doctor if you are pregnant, breastfeeding or under medical treatment.</p>`;
  if (pd.tab === 'ingr') return `<table class="ingr">${p.ingr.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>`;
  const dist = [82, 12, 4, 1, 1];
  return `<div class="rv-sum"><div><div class="rv-big">${p.rating.toFixed(1)}</div>${stars(p.rating)}<div class="muted" style="font-size:12px">${p.reviews.toLocaleString()} reviews</div></div>
    <div class="bars">${dist.map((w, i) => `<div><span>${5 - i}</span><i style="--w:${w}%"></i></div>`).join('')}</div></div>
    ${revs.map((r, i) => { const key = p.id + i; const on = S.helpful.includes(key); return `<div class="rv-item"><div class="top"><b>${r[0]}</b><span class="muted">${r[2]} ago</span></div>${stars(r[1])} <span class="tag tag-green" style="margin-left:4px">Verified Purchase</span><p>${r[3]}</p><button class="helpful tap ${on ? 'on' : ''}" data-act="helpful" data-k="${key}">${I.thumb} Helpful (${(i + 1) * 7 + (on ? 1 : 0)})</button></div>`; }).join('')}
    <button class="btn btn-line btn-block tap" style="margin-top:14px" data-act="writeReview">Write a Review</button>`;
}
pages.product.mount = () => {
  const tr = $('#galTrack'); if (!tr) return;
  tr.addEventListener('scroll', () => {
    const i = Math.round(tr.scrollLeft / tr.clientWidth);
    const gc = $("#galCount"); if (gc) gc.textContent = `${i + 1} / ${tr.children.length}`;
    $$('.gal-thumbs button').forEach((b, j) => b.classList.toggle('on', j === i));
  }, { passive: true });
  app.classList.add('has-buybar');
};

pages.cart = () => {
  if (!S.cart.length) return `${subHeader('My Cart', { cart: false })}
    <div class="empty"><div class="ei">${I.cart.replace('width="24" height="24"', 'width="52" height="52"')}</div><h3>Your cart is empty</h3><p>Pick some supplements for you & your family.</p><a class="btn btn-o tap" href="#/shop">Start Shopping</a></div>
    <section class="sec"><div class="sec-h"><h2>You might like</h2></div><div class="hscroll">${PRODUCTS.map(p => pcard(p)).join('')}</div></section><div style="height:16px"></div>`;
  const t = totals();
  const need = Math.max(0, 150 - (t.sub - t.sns - t.coup - t.pts));
  const pct = Math.min(100, (t.sub - t.sns - t.coup - t.pts) / 150 * 100);
  return `${subHeader(`My Cart (${cartCount()})`, { cart: false })}
  <div class="ship-prog">${need > 0 ? `Add <b>${RM(need)}</b> more for <b>FREE</b> shipping` : `🎉 Congrats! You qualify for <b>FREE</b> shipping`}
    <div class="bar"><i style="width:${pct}%"></i></div></div>
  <div style="margin-top:8px">${S.cart.map((c, i) => { const p = P(c.id), up = unitPrice(p, c.pack); return `
    <div class="citem" data-i="${i}">
      <a class="cimg" href="#/p/${p.id}">${boxArt(p)}</a>
      <div class="cb"><a class="cn" href="#/p/${p.id}">${p.name}</a><span class="cv">${packsOf(p)[c.pack].l} · ${p.sub.split('·')[0]}</span>
        ${c.every ? `<button class="sns-tag on tap" data-act="cSub" data-i="${i}">${I.ret} Every ${c.every} days · Save ${Math.round(t.rate * 100)}% <u>Change</u></button>` : snsOK(p) ? `<button class="sns-tag tap" data-act="cSub" data-i="${i}">${I.ret} Subscribe &amp; save 8%</button>` : ''}
        <div class="crow"><div><span class="price" style="font-size:15px">${RM(up * c.qty)}</span></div>
          <div class="qty sm"><button data-act="cQty" data-i="${i}" data-d="-1" aria-label="Decrease">${c.qty <= 1 ? I.trash : I.minus}</button><span>${c.qty}</span><button data-act="cQty" data-i="${i}" data-d="1" aria-label="Increase">${I.plus}</button></div></div></div>
      <button class="del tap" data-act="cDel" data-i="${i}" aria-label="Remove">${I.close.replace(/22/g, '18')}</button>
    </div>`; }).join('')}</div>
  ${S.user ? (() => { const vs = myVouchers().filter(v => ['off', 'ship'].includes(RW(v.rid).kind)); const earn = Math.floor(t.total - t.ship) * ptsMult(S.cart.some(c => c.every));
    return `${vs.length ? `<div class="vwrap"><div class="vh">${I.ticket} Your reward vouchers</div><div class="vlist">${vs.map(v => { const r = RW(v.rid), ok = !r.min || t.sub - t.sns - t.coup >= r.min; return `<button class="vchip tap ${S.useV === v.vid ? 'on' : ''}" data-act="useV" data-v="${v.vid}" ${ok ? '' : 'disabled'}><b>${r.name}</b><small>${ok ? (S.useV === v.vid ? 'Applied · tap to remove' : 'Tap to use') : r.note}</small></button>`; }).join('')}</div></div>` : ''}
    <a class="upsell tap" href="#/member"><span class="mi pts-ic">${I.coin}</span><div><b>You’ll earn ${earn} points${ptsMult(S.cart.some(c => c.every)) > 1 ? ' (2× Plus)' : ''}</b>${ptsBal().toLocaleString()} points now · redeem rewards from 200 points</div>${I.chev}</a>`; })()
    : `<button class="upsell tap" data-act="joinUp" style="width:calc(100% - 24px);text-align:left"><span class="mi pts-ic">${I.coin}</span><div><b>Earn ${Math.floor(t.total - t.ship)} points on this order</b>Join Lipo-C Member free: ${BONUS.signup} bonus points + RM5 off with WELCOME5.</div>${I.chev}</button>`}
  <div class="coupon"><input class="input" id="coupIn" placeholder="Promo code (try LIPOC10)" value="${S.coupon || ''}" style="text-transform:uppercase">
    <button class="btn btn-dark btn-sm tap" style="height:46px;border-radius:12px" data-act="${S.coupon ? 'coupDel' : 'coupApply'}">${S.coupon ? 'Remove' : 'Apply'}</button></div>
  <div class="sum">
    <div class="r"><span>Subtotal</span><span>${RM(t.sub)}</span></div>
    ${t.sns ? `<div class="r"><span>Subscribe &amp; Save (${Math.round(t.rate * 100)}%)</span><span class="g">-${RM(t.sns)}</span></div>` : ''}
    ${t.coup ? `<div class="r"><span>Code ${S.coupon}</span><span class="g">-${RM(t.coup)}</span></div>` : ''}
    ${t.pts ? `<div class="r"><span>${t.vName}</span><span class="g">-${RM(t.pts)}</span></div>` : ''}${t.shipV ? `<div class="r"><span>Free shipping voucher</span><span class="g">Applied</span></div>` : ''}
    <div class="r"><span>Shipping</span><span>${t.ship ? RM(t.ship) : '<span class="g">FREE</span>'}</span></div>
    <div class="r t"><span>Total</span><span>${RM(t.total)}</span></div>
  </div>
  <div class="notice">${I.lock}<span>Secure SSL-encrypted payment. Methods: FPX, card, e-wallet & COD.</span></div>
  <div style="height:90px"></div>
  <div class="checkoutbar"><div class="tot"><small>Total (${cartCount()} item${cartCount() === 1 ? '' : 's'})</small><b>${RM(t.total)}</b></div><a class="btn btn-o tap" href="#/checkout">Checkout</a></div>`;
};

let co = { ship: 'std', pay: 'fpx', bank: 'Maybank2u', wallet: 'Touch \'n Go' };
pages.checkout = () => {
  if (!S.cart.length) { location.hash = '#/cart'; return ''; }
  const t = totals();
  const a = S.addr || {};
  const shipFee = co.ship === 'exp' ? 15 : t.ship;
  const total = t.total - t.ship + shipFee;
  const bank = b => `<button class="bank tap ${co.bank === b ? 'on' : ''}" data-act="bank" data-b="${b}">${b}</button>`;
  const wal = w => `<button class="bank tap ${co.wallet === w ? 'on' : ''}" data-act="wallet" data-w="${w}">${w}</button>`;
  const radio = (k, v, title, sub, right = '') => `<button class="radio tap ${co[k] === v ? 'on' : ''}" data-act="co" data-k="${k}" data-v="${v}"><span class="dot"></span><span class="rb"><b>${title}</b><span class="muted">${sub}</span></span>${right}</button>`;
  return `${subHeader('Checkout', { cart: false, search: false })}
  <div class="steps"><div class="on"><i>${I.check.replace(/18/g, '14')}</i>Cart</div><div class="on"><i>2</i>Details</div><div><i>3</i>Done</div></div>
  <form class="card" id="addrForm" novalidate>
    <h3>${I.pin} Shipping Address</h3>
    <div class="field"><label>Full name</label><input class="input" name="name" value="${a.name || (S.user ? S.user.name : '')}" placeholder="e.g. Siti Aminah"><div class="hint">Please enter your name</div></div>
    <div class="field"><label>Phone number</label><input class="input" name="phone" inputmode="tel" value="${a.phone || ''}" placeholder="01X-XXX XXXX"><div class="hint">Invalid phone number</div></div>
    <div class="field"><label>Address</label><input class="input" name="line" value="${a.line || ''}" placeholder="House no., street, area"><div class="hint">Please enter your address</div></div>
    <div class="two"><div class="field"><label>Postcode</label><input class="input" name="post" inputmode="numeric" maxlength="5" value="${a.post || ''}" placeholder="50000"><div class="hint">5 digits</div></div>
    <div class="field"><label>City</label><input class="input" name="city" value="${a.city || ''}" placeholder="Kuala Lumpur"><div class="hint">Required</div></div></div>
    <div class="field"><label>State</label><select class="input" name="state">${['Select state','Johor','Kedah','Kelantan','Melaka','Negeri Sembilan','Pahang','Perak','Perlis','Pulau Pinang','Sabah','Sarawak','Selangor','Terengganu','W.P. Kuala Lumpur','W.P. Putrajaya','W.P. Labuan'].map((s, i) => `<option ${i ? '' : 'value=""'} ${a.state === s ? 'selected' : ''}>${s}</option>`).join('')}</select><div class="hint">Please select a state</div></div>
  </form>
  <div class="card"><h3>${I.truck} Delivery</h3>
    ${radio('ship', 'std', 'Standard (1–3 days)', 'J&T / Pos Laju', `<span class="rr">${t.ship ? RM(t.ship) : '<span style="color:var(--green)">FREE</span>'}</span>`)}
    ${radio('ship', 'exp', 'Express (next day)', 'Klang Valley only', '<span class="rr">RM15.00</span>')}
  </div>
  <div class="card"><h3>${I.card} Payment Method <span class="tag tag-o">UI only</span></h3>
    ${radio('pay', 'fpx', 'FPX Online Banking', 'All major Malaysian banks', '<span class="pay-logos"><span>FPX</span></span>')}
    <div class="sub-opts">${['Maybank2u', 'CIMB Clicks', 'Bank Islam', 'RHB', 'Public Bank', 'Bank Rakyat'].map(bank).join('')}</div>
    ${radio('pay', 'card', 'Credit / Debit Card', 'Visa, Mastercard', '<span class="pay-logos"><span>VISA</span><span>MC</span></span>')}
    <div class="sub-opts" style="flex-direction:column;align-items:stretch"><div class="notice" style="margin:0">${I.lock}<span>Card details will be entered on the secure payment gateway page (to be connected later).</span></div></div>
    ${radio('pay', 'ewallet', 'E-Wallet', "Touch 'n Go, GrabPay, Boost, ShopeePay", '<span class="pay-logos"><span>TNG</span><span>Grab</span></span>')}
    <div class="sub-opts">${["Touch 'n Go", 'GrabPay', 'Boost', 'ShopeePay'].map(wal).join('')}</div>
    ${radio('pay', 'cod', 'Cash on Delivery (COD)', 'Pay the courier in cash')}
  </div>
  ${(() => { const subs = S.cart.filter(c => c.every); if (!subs.length) return ''; return `<div class="card sns-card"><h3>${I.ret} Subscribe &amp; Save</h3>
    ${subs.map(c => { const p = P(c.id), amt = Math.round(unitPrice(p, c.pack) * c.qty * (1 - t.rate) * 100) / 100; return `<div class="sns-line"><span>${c.qty} × ${p.short} (${packsOf(p)[c.pack].l})<small>Every ${c.every} days · next on ${fmtDate(new Date(Date.now() + c.every * 864e5), { day: 'numeric', month: 'short' })}</small></span><b>${RM(amt)}</b></div>`; }).join('')}
    <label class="sns-ok"><input type="checkbox" id="snsOk"><span>I agree to be charged the amount above for each product at the delivery cycle shown, plus shipping when a delivery is under RM150, <b>until I cancel</b>. I can skip, pause or cancel anytime in Account → My Subscriptions.</span></label>
    <p class="sns-fine">${I.check} Reminder ${SNS.remind} days before every charge · receipt after every charge · no cancellation fee. Cash on delivery isn’t available for subscriptions.</p>
    ${S.user ? '' : `<p class="sns-warn">${I.lock} Please <a href="#/account" data-act="joinIn">sign in or sign up free</a> to start a subscription. You’ll manage it from your account.</p>`}
  </div>`; })()}
  <div class="sum">
    <h3 style="margin:0 0 8px;font-size:15px">Order Summary</h3>
    ${S.cart.map(c => { const p = P(c.id); return `<div class="r"><span>${c.qty} × ${p.short} (${packsOf(p)[c.pack].l})</span><span>${RM(unitPrice(p, c.pack) * c.qty)}</span></div>`; }).join('')}
    ${t.sns ? `<div class="r"><span>Subscribe &amp; Save (${Math.round(t.rate * 100)}%)</span><span class="g">-${RM(t.sns)}</span></div>` : ''}
    ${t.coup ? `<div class="r"><span>Code ${S.coupon}</span><span class="g">-${RM(t.coup)}</span></div>` : ''}
    ${t.pts ? `<div class="r"><span>${t.vName}</span><span class="g">-${RM(t.pts)}</span></div>` : ''}${t.shipV ? `<div class="r"><span>Free shipping voucher</span><span class="g">Applied</span></div>` : ''}
    <div class="r"><span>Shipping</span><span>${shipFee ? RM(shipFee) : '<span class="g">FREE</span>'}</span></div>
    <div class="r t"><span>Amount Due</span><span>${RM(total)}</span></div>
  </div>
  <p class="muted pad" style="font-size:11.5px;margin:12px 0 0">By placing your order, you agree to Lipo-C’s Terms & Conditions and Privacy Policy.</p>
  <div style="height:90px"></div>
  <div class="checkoutbar"><div class="tot"><small>Amount Due</small><b>${RM(total)}</b></div><button class="btn btn-o tap" data-act="placeOrder" data-total="${total}">${I.lock} Place Order</button></div>`;
};

pages.success = () => {
  const o = S.orders[0];
  if (!o) { location.hash = '#/'; return ''; }
  return `${subHeader('Order Placed', { search: false })}
  <div class="success"><div class="ok">${I.check.replace(/18/g, '48')}</div>
    <h2>Thank you! 🎉</h2><p class="muted" style="margin:0 0 4px">Your order has been received.</p>
    <p style="margin:0 0 16px">Order no.: <b>${o.no}</b></p>
    ${o.subs ? `<div class="mem-box" style="text-align:left;margin:0 0 16px"><span class="mi">${I.ret}</span><div><b>Subscription started</b><br>${o.subs} product${o.subs > 1 ? 's' : ''} on Subscribe &amp; Save. Manage in <a class="link" href="#/subs">My Subscriptions</a>.</div></div>` : ''}
    ${o.pts ? `<p style="margin:0 0 14px;font-size:13px">${I.coin} You earned <b>${o.pts} points</b>${o.x2 ? ' (2× Lipo-C Plus)' : ''}${o.bonus ? ` + <b>${o.bonus} bonus points</b> for your first subscription` : ''}.</p>` : ''}
    ${o.gift ? `<p style="margin:0 0 14px;font-size:13px">${I.gift} Your complimentary product is included in this parcel.</p>` : ''}
    <div class="sum" style="text-align:left;border:1px solid var(--line);border-radius:14px;margin:0 0 16px">
      <div class="r"><span>Payment</span><span>${o.pay}</span></div><div class="r"><span>Estimated arrival</span><span>${o.eta}</span></div><div class="r t"><span>Total</span><span>${RM(o.total)}</span></div></div>
    <a class="btn btn-o btn-block tap" href="#/orders">Track Order</a>
    <a class="btn btn-ghost btn-block tap" href="#/" style="margin-top:8px">Continue Shopping</a>
  </div>`;
};

pages.member = () => {
  const faqs = [
    ['Is Lipo-C Member really free?', `Yes. There is no sign-up fee, monthly fee or yearly fee. You also get ${BONUS.signup} bonus points when you join.`],
    ['What is Lipo-C Plus?', 'Lipo-C Plus is the higher tier for members with an active Subscribe & Save. There is no extra fee. You stay on Plus while at least one subscription is active.'],
    ['How do points work?', `Members earn 1 point for every RM1 spent; Plus members earn 2 points. You also get bonus points when you join (${BONUS.signup}), on your birthday (${BONUS.bday}, or ${BONUS.bdayPlus} for Plus) and on your first subscription (${BONUS.firstSub}). Redeem them for rewards from 200 points.`],
    ['How does the free first consultation work?', 'Plus members get their first wellness consultation (15–20 min) free after 2 successful subscription orders, once per member. Other members can redeem it for 200 points. Consultations are given by qualified, registered practitioners through our wellness partners, subject to availability. We never ask for health details inside the app.'],
    ['How does Subscribe & Save work?', 'Choose Subscribe & Save on a product page and pick a delivery cycle (30, 45 or 60 days). You save 8% on that product, or 10% when you subscribe to 2 or more products.'],
    ['Can I skip, pause or cancel a subscription?', `Yes, anytime and with no fee, in Account → My Subscriptions. We remind you ${SNS.remind} days before every delivery.`],
    ['Is this an agent or business programme?', 'No. Lipo-C Member and Plus are for customers buying for themselves and their family. There is no selling, recruiting or commission. Clinics and pharmacies can apply through our For Clinics page.'],
  ];
  const bal = ptsBal(), plus = isPlus();
  const next = REWARDS.filter(r => r.kind !== 'consult').find(r => r.pts > bal) || REWARDS[REWARDS.length - 1];
  const sub0 = activeSubs()[0];
  const consultSt = S.consultUsed ? 'Used' : consultFree() ? 'Available' : plus ? `${Math.min(subOrders(), 2)} / 2 subscription orders` : 'Plus members';
  const dash = S.user ? `
    <div class="member-card ${plus ? 'plus' : ''}"><div class="mc-top"><img src="${LOGO}" alt="Lipo-C"><span class="tag" style="background:rgba(255,255,255,.25);color:#fff">${I.crown} ${plus ? 'PLUS' : 'MEMBER'}</span></div>
      <div class="mc-n"><small>${plus ? 'Lipo-C Plus' : 'Lipo-C Member'} · ${memberId()}</small><b>${S.user.name}</b><small>${plus ? '2× points · subscriber privileges' : 'Free membership · no fees'}</small></div>
      <div class="mc-r"><small style="font-size:11px;opacity:.85">Points</small><b style="display:block;font-size:20px">${bal.toLocaleString()}</b></div></div>
    <div class="dash">
      <div class="dr"><span>Available points</span><b>${bal.toLocaleString()} pts</b></div>
      <div class="dr"><span>${sub0 ? `${P(sub0.id).short} · every ${sub0.every} days` : 'Subscribe & Save'}</span><b class="${sub0 ? 'ok' : ''}">${sub0 ? 'Active' : 'Not active'}</b></div>
      <div class="dr"><span>Free first consultation · 15–20 min</span><b class="${consultFree() ? 'ok' : ''}">${consultSt}</b></div>
      <div class="dr col"><div class="drh"><span>Next reward · ${next.name}</span><b>${Math.min(bal, next.pts).toLocaleString()} / ${next.pts.toLocaleString()}</b></div><div class="pts-bar"><i style="width:${Math.min(100, bal / next.pts * 100)}%"></i></div></div>
      ${plus ? '' : `<a class="dash-up tap" href="#/p/vitc">${I.ret} Start a Subscribe &amp; Save to unlock <b>Lipo-C Plus</b> ${I.chev}</a>`}
    </div>
    ${myVouchers().length ? `<section class="sec"><div class="sec-h"><h2>My Reward Vouchers</h2></div><div class="rw-list">${myVouchers().map(v => { const r = RW(v.rid); return `<div class="rw"><i>${I[r.ic]}</i><div><b>${r.name}</b><small>${r.kind === 'consult' ? 'Tap Book to arrange your session' : r.kind === 'gift' ? 'Added to your next order automatically' : 'Choose it in your cart'}</small></div>${r.kind === 'consult' ? `<button class="btn btn-o btn-sm tap" data-act="bookConsult">Book</button>` : `<span class="rw-ok">Ready</span>`}</div>`; }).join('')}</div></section>` : ''}`
  : `
    <div class="mhero"><span class="k">${I.crown} Lipo-C Member</span><h1>Free to join.<br><em>Rewarded</em> on every order.</h1><p>Points, rewards and member-only deals, with no fees and no commitment.</p></div>
    <div class="pad m-cta"><button class="btn btn-o btn-block tap" data-act="joinUp">Join Free · Get ${BONUS.signup} Bonus Points</button><button class="btn btn-line btn-block tap" data-act="joinIn" style="margin-top:10px">I already have an account</button></div>`;
  return `${subHeader('Lipo-C Member', { search: false })}${dash}
  <section class="sec"><div class="sec-h"><h2>Rewards Catalogue</h2>${S.user ? `<span class="muted" style="font-size:12px">${bal.toLocaleString()} pts available</span>` : ''}</div>
    <div class="rw-list">${REWARDS.map(r => { const free = r.kind === 'consult' && consultFree(); const can = S.user && (free || bal >= r.pts) && !(r.kind === 'consult' && (S.consultUsed || myVouchers().some(v => v.rid === 'consult')));
      return `<div class="rw"><i>${I[r.ic]}</i><div><b>${r.name}</b><small>${r.note}${r.kind === 'consult' ? ' · free for Plus after 2 subscription orders' : ''}</small></div>
      <button class="rw-btn tap ${can ? '' : 'off'}" data-act="redeem" data-r="${r.id}">${free ? 'Free' : r.pts.toLocaleString() + ' pts'}</button></div>`; }).join('')}</div>
  </section>
  <section class="sec"><div class="sec-h"><h2>Member vs Plus</h2></div>
    <div class="tiers"><div class="tier"><span class="tk">${I.crown} Member</span><b>Free</b><small>Just sign up</small></div><div class="tier plus"><span class="tk">${I.crown} Plus</span><b>Free</b><small>With an active subscription</small></div></div>
    <table class="cmp"><tr><th></th><th>Member</th><th class="m">Plus</th></tr>
      <tr><td>Points per RM1</td><td>1</td><td class="m">2</td></tr>
      <tr><td>Join bonus</td><td>${BONUS.signup} pts</td><td class="m">${BONUS.signup} pts</td></tr>
      <tr><td>Birthday bonus</td><td>${BONUS.bday} pts</td><td class="m">${BONUS.bdayPlus} pts</td></tr>
      <tr><td>First subscription bonus</td><td>—</td><td class="m">${BONUS.firstSub} pts</td></tr>
      <tr><td>Subscribe &amp; Save</td><td>—</td><td class="m">8–10% off</td></tr>
      <tr><td>First wellness consultation</td><td>200 pts</td><td class="m">Free*</td></tr>
      <tr><td>Priority appointment</td><td>—</td><td class="m">${I.check}</td></tr>
      <tr><td>Free shipping (RM150+)</td><td>${I.check}</td><td class="m">${I.check}</td></tr></table>
    <p class="muted" style="font-size:11.5px;padding:8px 14px 0;margin:0">*After 2 successful subscription orders, once per member. Consultations are subject to partner availability.</p>
  </section>
  <section class="sec" id="sns"><div class="sns-hero">
    <span class="k">${I.ret} Subscribe &amp; Save</span>
    <h2>Subscribe once, unlock Lipo-C Plus</h2>
    <p>Optional, per product, and no fee. Choose it on any supplement page.</p>
    <div class="sns-grid"><div><b>8%</b><small>off one product</small></div><div><b>10%</b><small>off 2+ products</small></div><div><b>2×</b><small>points as Plus</small></div></div>
    <ul><li>${I.check} Delivery every 30, 45 or 60 days</li><li>${I.check} Reminder ${SNS.remind} days before every delivery</li><li>${I.check} Skip, pause, change or cancel anytime</li></ul>
    <a class="btn btn-o btn-block tap" href="#/p/vitc">Subscribe to Vitamin C</a>
  </div></section>
  <section class="sec"><div class="sec-h"><h2>FAQ</h2></div>${faqs.map(f => `<div class="faq-i"><button data-act="faq">${f[0]}${I.chevD}</button><div class="a">${f[1]}</div></div>`).join('')}</section>
  <div style="height:16px"></div>`;
};
function perksHtml() {
  const k = [[I.coin, '#FDF6E3', '#B7791F', 'Reward Points', '1 per RM1 · 2× Plus'], [I.ret, '#E8F6EE', '#1F8A4C', 'Subscribe & Save', '8–10% off refills'], [I.gift, '#FCE4EC', '#C2185B', 'Rewards', 'Vouchers & gifts'], [I.help, '#E6F3EF', '#166B5E', 'Consultation', 'Free first for Plus']];
  return `<div class="perks">${k.map(x => `<div class="perk"><span class="pi" style="background:${x[1]};color:${x[2]}">${x[0]}</span><b>${x[3]}</b><span>${x[4]}</span></div>`).join('')}</div>`;
}

/* ---------- My Subscriptions ---------- */
pages.subs = () => {
  if (!S.user) return `${subHeader('My Subscriptions', { search: false })}<div class="empty"><div class="ei">${I.ret.replace(/width="\d+" height="\d+"/, 'width="52" height="52"')}</div><h3>Sign in to see your subscriptions</h3><p>Subscribe &amp; Save is part of your free Lipo-C Member account.</p><button class="btn btn-o tap" data-act="joinIn">Sign In</button></div>`;
  const list = (S.subs || []).filter(s => s.status !== 'cancelled');
  const rate = snsRate(list.filter(s => s.status === 'active').map(s => s.id));
  if (!list.length) return `${subHeader('My Subscriptions', { search: false })}<div class="empty"><div class="ei">${I.ret.replace(/width="\d+" height="\d+"/, 'width="52" height="52"')}</div><h3>No subscriptions yet</h3><p>Choose Subscribe &amp; Save on a product page to save 8–10% on refills.</p><a class="btn btn-o tap" href="#/p/vitc">Subscribe to Vitamin C</a></div>`;
  return `${subHeader('My Subscriptions', { search: false })}
  <p class="subs-note">${I.check} You save <b>${Math.round(rate * 100)}%</b> on active subscriptions${rate === SNS.one ? ' (10% with 2 or more products)' : ''}. We remind you ${SNS.remind} days before each delivery.</p>
  ${list.map(s => { const p = P(s.id), amt = Math.round(unitPrice(p, s.pack) * s.qty * (1 - rate) * 100) / 100, paused = s.status === 'paused'; return `
  <div class="subc ${paused ? 'paused' : ''}">
    <div class="subc-top"><a class="cimg" href="#/p/${p.id}">${boxArt(p)}</a>
      <div><b>${p.name}</b><small>${s.qty} × ${packsOf(p)[s.pack].l} · every ${s.every} days</small>
        <span class="subc-st">${paused ? 'Paused' : `Next delivery <b>${fmtDate(new Date(s.next), { day: 'numeric', month: 'short' })}</b>`}</span></div>
      <b class="subc-amt">${RM(amt)}</b></div>
    <div class="subc-act">
      ${paused ? `<button class="tap" data-act="subResume" data-s="${s.sid}">Resume</button>` : `<button class="tap" data-act="subSkip" data-s="${s.sid}">Skip next</button><button class="tap" data-act="subPause" data-s="${s.sid}">Pause</button>`}
      <button class="tap" data-act="subCycle" data-s="${s.sid}">Change cycle</button>
      <button class="tap red" data-act="subCancel" data-s="${s.sid}">Cancel</button>
    </div>
  </div>`; }).join('')}
  <p class="muted pad" style="font-size:11.5px;padding:4px 14px 20px">Charges are made to your saved payment method on each delivery date. Shipping applies when a delivery is under RM150. Prototype: payments are not connected yet.</p>`;
};

let authMode = 'login';
pages.account = () => {
  if (!S.user) return `${subHeader('Account', { search: false, home: true })}
    <div style="background:#fff;padding:24px 18px">
      <img class="logo-c" src="${LOGO}" alt="Lipo-C" style="height:40px;margin:0 auto 14px">
      <h2 style="text-align:center;margin:0 0 4px">${authMode === 'login' ? 'Welcome back' : 'Create an account'}</h2>
      <p class="muted" style="text-align:center;margin:0 0 18px">${authMode === 'login' ? 'Sign in to track orders, points & subscriptions' : 'Join Lipo-C Member free & get RM5 off your first order'}</p>
      <div class="hscroll" style="padding:0;margin-bottom:16px;justify-content:center"><button class="chip tap ${authMode === 'login' ? 'on' : ''}" data-act="auth" data-m="login">Sign In</button><button class="chip tap ${authMode === 'reg' ? 'on' : ''}" data-act="auth" data-m="reg">Sign Up</button></div>
      <form id="authForm" novalidate>
        ${authMode === 'reg' ? '<div class="field"><label>Name</label><input class="input" name="name" placeholder="Full name"><div class="hint">Required</div></div>' : ''}
        <div class="field"><label>Email or phone number</label><input class="input" name="email" placeholder="name@email.com"><div class="hint">Required</div></div>
        <div class="field"><label>Password</label><input class="input" name="pw" type="password" placeholder="••••••••"><div class="hint">At least 6 characters</div></div>
        <button class="btn btn-o btn-block tap" data-act="doAuth" type="button">${authMode === 'login' ? 'Sign In' : 'Create Account'}</button>
      </form>
      <div style="display:flex;align-items:center;gap:10px;margin:18px 0;color:var(--ink-3);font-size:12px"><span style="flex:1;height:1px;background:var(--line)"></span>or<span style="flex:1;height:1px;background:var(--line)"></span></div>
      <button class="btn btn-ghost btn-block tap" data-act="social">Continue with Google</button>
      <button class="btn btn-ghost btn-block tap" data-act="social" style="margin-top:8px">Continue with Apple</button>
    </div>
    <div class="menu"><a href="#/orders"><span class="mi-ic">${I.box}</span>Track order<span class="r">${I.chev}</span></a><a href="${WA}" target="_blank" rel="noopener"><span class="mi-ic">${I.help}</span>Help centre<span class="r">${I.chev}</span></a></div>`;
  const u = S.user;
  return `${subHeader('My Account', { search: false, home: true })}<div class="acc-top"><div class="avatar">${u.name[0].toUpperCase()}</div><div style="flex:1"><h2>${u.name}</h2><p>${I.crown} ${isPlus() ? 'Lipo-C Plus' : 'Lipo-C Member'} · ${memberId()}</p></div><button class="icon-btn tap" style="color:#fff" data-act="notif">${I.bell}</button></div>
  <div class="stat-row">
    <button class="tap" data-go="#/orders"><i>${I.box}</i>Orders</button>
    <button class="tap" data-go="#/wishlist"><i>${I.heart}</i>Wishlist (${S.wish.length})</button>
    <button class="tap" data-act="points"><i>${I.coin}</i>${ptsBal().toLocaleString()} pts</button>
    <button class="tap" data-act="vouchers"><i>${I.ticket}</i>Vouchers</button>
  </div>
  ${S.user ? `<a class="mem-box tap" href="#/member" style="margin:8px 14px 0;background:#fff"><span class="mi">${I.coin}</span><div><b>${ptsBal().toLocaleString()} points</b><br>Redeem vouchers, gifts &amp; a wellness consultation</div>${I.chev}</a>` : ''}
  <div class="menu">
    <a href="#/orders"><span class="mi-ic">${I.box}</span>My orders<span class="r">${S.orders.length} ${I.chev}</span></a>
    <a href="#/wishlist"><span class="mi-ic">${I.heart}</span>Wishlist<span class="r">${I.chev}</span></a>
    <button data-act="addrSheet"><span class="mi-ic">${I.pin}</span>My addresses<span class="r">${S.addr ? S.addr.city : 'None'} ${I.chev}</span></button>
    <a href="#/subs"><span class="mi-ic">${I.ret}</span>My Subscriptions<span class="r">${(S.subs || []).filter(x => x.status !== 'cancelled').length || 'None'} ${I.chev}</span></a>
    <a href="#/member"><span class="mi-ic">${I.crown}</span>Member rewards<span class="r">${ptsBal()} pts ${I.chev}</span></a>
  </div>
  <div class="menu">
    <a href="${WA}" target="_blank" rel="noopener"><span class="mi-ic">${I.wa}</span>WhatsApp us<span class="r">${I.chev}</span></a>
    <a href="#/faq"><span class="mi-ic">${I.help}</span>Lipo-C FAQ<span class="r">${I.chev}</span></a>
    <button data-act="lang"><span class="mi-ic">${I.globe}</span>Language<span class="r">English ${I.chev}</span></button>
    <button data-act="logout" style="color:var(--red)"><span class="mi-ic">${I.out}</span>Sign out</button>
  </div>
  <p class="muted" style="text-align:center;font-size:11.5px;margin:16px 0">Lipo-C App v1.0 · Prototype</p>`;
};

pages.orders = () => `${subHeader('My Orders', { search: false })}
  ${S.orders.length ? S.orders.map(o => `<div class="order"><div class="oh"><b>${o.no}</b><span class="ostat">${o.status}</span></div>
    ${o.items.map(c => { const p = P(c.id); return `<div style="display:flex;gap:10px;align-items:center;margin-bottom:8px"><div style="width:48px;height:64px;background:var(--o-ll);border-radius:10px;padding:4px;overflow:hidden;display:grid;place-items:center">${boxArt(p)}</div><div style="flex:1;font-size:13px">${p.short}<div class="muted" style="font-size:12px">${packsOf(p)[c.pack].l} × ${c.qty}</div></div></div>`; }).join('')}
    <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding-top:10px;margin-top:4px"><span class="muted" style="font-size:12px">${o.date} · ${RM(o.total)}</span><button class="btn btn-line btn-sm tap" data-act="track" data-no="${o.no}">Track</button></div></div>`).join('')
  : `<div class="empty"><div class="ei">${I.box.replace(/20/g, '52')}</div><h3>No orders yet</h3><p>Your orders will appear here.</p><a class="btn btn-o tap" href="#/shop">Start Shopping</a></div>`}`;

pages.wishlist = () => { const l = S.wish.map(P).filter(Boolean); return `${subHeader('Wishlist', { search: false })}
  ${l.length ? `<div class="pgrid" style="padding-top:12px">${l.map(p => pcard(p)).join('')}</div>` : `<div class="empty"><div class="ei">${I.heart.replace(/18/g, '52')}</div><h3>Your wishlist is empty</h3><p>Tap ♡ on any product to save it here.</p><a class="btn btn-o tap" href="#/shop">Explore Products</a></div>`}`; };

pages.help = () => `${subHeader('Shipping & Returns', { search: false })}
  <div class="tab-pnl"><h4 style="margin-top:0">Shipping</h4><ul><li>Peninsular Malaysia: 1–3 working days</li><li>Sabah & Sarawak: 3–7 working days</li><li>Free for orders of RM150 and above (after discounts)</li></ul>
  <h4>Returns</h4><ul><li>30-day money-back guarantee</li><li>Contact us on WhatsApp with your order number</li></ul>
  <a class="btn btn-o btn-block tap" href="${WA}" target="_blank" rel="noopener" style="margin-top:12px">${I.wa} WhatsApp Us</a></div>`;

/* ---------- hamburger drawer ---------- */
function drawerHtml() {
  const row = (href, label, extra = '') => `<a class="dr-row ${extra}" href="${href}">${label}${extra.includes('noch') ? '' : I.chev}</a>`;
  const ext = (href, label) => `<a class="dr-row" href="${href}" target="_blank" rel="noopener">${label}${I.chev}</a>`;
  return `<div class="dr-head"><span class="dr-hi">${I.user}${S.user ? 'Hi, ' + S.user.name.replace(/</g, '&lt;') + '!' : 'Welcome!'}</span>
      <button class="icon-btn tap" data-act="closeMenu" aria-label="Close menu">${I.close}</button></div>
    <div class="dr-body">
      <nav class="dr-sec">
        ${row('#/shop?cat=all', 'All Products')}
        ${CATS.map(c => row('#/shop?cat=' + c.id, c.id === 'madu' ? 'Sidr Honey' : c.l)).join('')}
      </nav>
      <div class="dr-sec"><div class="dr-label">Shop by</div>
        ${row('#/shop?sort=pop', 'Best Sellers')}
        ${row('#/shop?sort=promo', 'Deals', 'dr-red')}
        ${row('#/member', 'Lipo-C Member Rewards', 'dr-gold')}
        ${row('#/subs', 'My Subscriptions')}
      </div>
      <div class="dr-sec"><div class="dr-label">Learn</div>
        ${row('#/about', 'About Lipo-C')}
        ${row('#/ingredients', 'Ingredients')}
        ${row('#/about-sidr', 'About Sidr Honey')}
        ${row('#/faq', 'Lipo-C FAQ')}
        ${row('#/reviews', 'Reviews & Testimonials')}
        ${ext('https://narinar.com/', 'Main Distributor')}
      </div>
      <div class="dr-sec"><div class="dr-label">For Business</div>
        ${row('#/clinics', 'For Clinics & Pharmacies')}
      </div>
      <div class="dr-sec"><div class="dr-label">Help</div>
        ${row('#/orders', 'Track Order')}
        ${row('#/help', 'Shipping & Returns')}
        ${ext(WA, 'WhatsApp Us')}
      </div>
      <p class="dr-contact">Kuala Lumpur, Malaysia<br>+6012 500 7860 · efgeewellness@gmail.com</p>
    </div>
    <div class="dr-foot"><a class="btn btn-o btn-block tap" href="#/account">${S.user ? 'My Account' : 'Sign in / Create an account'}</a></div>`;
}

/* ---------- About Lipo-C (content from the Lipo-C website) ---------- */
pages.about = () => {
  const why = ['It has the benefits of vitamin C from 10 oranges in one sachet.', 'It has a much higher bioavailability than regular vitamin C.', 'It absorbs directly into your cells, which makes the vitamin C more usable by the body.', 'Easy on the stomach; it gets past the stomach acid safely and reaches the intestines, where it is absorbed into the bloodstream.', 'Maximizing your vitamin C absorption up to 90%.', 'Halal certified and proudly made in Malaysia.'];
  const ingr = ['Water', 'Peach', 'Orange', 'Honey', 'Virgin Coconut Oil (VCO)', 'Medium-Chain Triglycerides (MCT) Oil', 'Sodium Ascorbate', 'Ascorbic Acid', 'Turmeric', 'Stevia', 'Xanthan Gum', 'Sunflower Lecithin', 'Potassium Sorbate'];
  const pics = [['about-1.jpg', 'LIPO-C sachet poured into a shot glass'], ['about-2.png', 'LIPO-C product'], ['blog-3.png', 'LIPO-C sachets lined up'], ['about-3.jpg', 'LIPO-C lifestyle']];
  return `${subHeader('About Lipo-C', { search: false })}
  <section class="ab-hero">
    <span class="ab-eyb">About Liposomal Vitamin C</span>
    <h1>Every Ingredient Has a Purpose.</h1>
    <p>Vitamin C is an essential nutrient that plays an important role in maintaining overall health. But getting the benefits of Vitamin C is not just about how much you take; how it is delivered matters too.</p>
  </section>
  <div class="hscroll ab-pics">${pics.map(p => `<figure><img src="img/about/${p[0]}" alt="${p[1]}" loading="lazy"></figure>`).join('')}</div>

  <section class="ab-sec">
    <span class="ab-eyb">How it works</span>
    <h2>How Liposomal Vitamin C works in the body</h2>
    <img class="ab-round" src="img/about/feat-2.png" alt="Illustration of liposomes travelling through the digestive system" loading="lazy">
    <p>Lipo-C is a Liposomal Vitamin C botanical beverage formulated with 1,000 mg of Vitamin C per sachet. Unlike conventional vitamin C supplements, Lipo-C uses liposomal delivery technology, where Vitamin C is incorporated into a lipid-based delivery system. This is designed to protect and deliver Vitamin C more effectively for better absorption and bioavailability.</p>
    <p>Once absorbed, the liposome can fuse with cell membranes or enter the cell, releasing vitamin C directly inside.</p>
  </section>

  <section class="ab-sec">
    <h2>Regular Vitamin C vs Liposomal Vitamin C</h2>
    <img src="img/about/about-4.png" alt="Comparison: regular vitamin C tablet absorption versus liposomal vitamin C absorption" loading="lazy" style="margin:6px auto 0">
    <div class="ab-labels"><span>Regular Vitamin C</span><span>Liposomal Vitamin C</span></div>
  </section>

  <section class="ab-sec">
    <span class="ab-eyb">Why Lipo-C</span>
    <h2>More Vitamin C Your Body Can Use</h2>
    <ol class="ab-why">${why.map((w, i) => `<li><b>${String(i + 1).padStart(2, '0')}</b><span>${w}</span></li>`).join('')}</ol>
  </section>

  <section class="ig-card-wrap"><div class="ig-card">
    <span class="ig-pill"><i></i>See the ingredients</span>
    <h2>Good Ingredients.<br>Clear Information.</h2>
    <b class="ig-full">Full Ingredients</b>
    <p class="ig-list">${ingr.slice(0, -1).join(', ')} and ${ingr[ingr.length - 1]}.</p>
    <a class="btn btn-o btn-block tap ig-btn" href="#/ingredients">Explore All Ingredients ${I.lab}</a>
  </div></section>

  <section class="ab-cta">
    <h2>Ready to Feel the Difference?</h2>
    <p>Tear, sip and enjoy 1000 mg of liposomal vitamin C, anytime and anywhere.</p>
    <a class="btn btn-o btn-block tap" href="#/p/vitc">Shop Lipo-C Now</a>
    <a class="btn btn-ghost btn-block tap" href="${WA}" target="_blank" rel="noopener" style="margin-top:8px">${I.wa} WhatsApp Order</a>
  </section>
  <section class="ab-sec ab-small">
    <p>Proudly made in Malaysia, LIPO-C combines advanced liposomal technology with carefully selected botanical ingredients to deliver high-quality vitamin C in every sachet. Halal certified and crafted for everyday wellness.</p>
    <p><b>Contact</b><br>Kuala Lumpur, Malaysia<br>+6012 500 7860<br>efgeewellness@gmail.com</p>
    <p><b>Main Distributor</b><br><a class="link" href="https://narinar.com/" target="_blank" rel="noopener">narinar.com ${I.chev}</a></p>
  </section>`;
};

/* ---------- About Sidr Honey (from the EMS Honey jar labels) ---------- */
pages['about-sidr'] = () => {
  const jars = PRODUCTS.filter(p => p.brand === 'EMS Honey');
  return `${subHeader('About Sidr Honey', { search: false })}
  <section class="ab-photo" style="background-image:linear-gradient(180deg,rgba(0,0,0,0) 40%,rgba(60,35,5,.85)),url(img/banner-honey.webp)">
    <span class="ab-eyb" style="color:#FFD58A">EMS Honey · Sidr Premium Honey</span>
    <h1>Raw honey from Iran’s finest Sidr flowers</h1>
  </section>
  <section class="ab-sec">
    <p>Pure, nutrient-rich honey produced by bees feeding exclusively on Iran’s finest Sidr flowers. Every jar is <b>raw</b>, <b>natural</b> and <b>organic</b>, made with EMS E-Food, in a 350g glass jar.</p>
    <div class="ab-tags"><span>Raw honey</span><span>Natural</span><span>Organic</span><span>350g</span><span>With EMS E-Food</span></div>
  </section>
  <section class="ab-sec">
    <h2>One honey, made for the whole family</h2>
    <div class="ab-jars">${jars.map(p => `<a class="ab-jar tap" href="#/p/${p.id}"><span class="ab-jimg">${boxArt(p)}</span><span><b>${p.short}</b><small>${p.tag} · ${p.tagline}</small><span class="price" style="font-size:14px">${RM(unitPrice(p, 0))}</span></span>${I.chev}</a>`).join('')}</div>
  </section>
  <section class="ab-sec">
    <h2>How to enjoy</h2>
    <p>Take 1–2 teaspoons daily, on its own or stirred into warm (not hot) water. Store at room temperature. Do not give honey to babies under 12 months.</p>
    <a class="btn btn-o btn-block tap" href="#/shop?cat=madu" style="margin-top:6px">Shop Sidr Honey</a>
  </section>`;
};

/* ---------- Lipo-C FAQ (content from the Lipo-C website FAQ) ---------- */
const FAQ = [
  ['about', 'About LIPO-C', 'Who we are and where to learn more.', [
    ['What is LIPO-C?', 'LIPO-C is a Malaysian-made liposomal vitamin C botanical beverage formulated with 1000 mg of vitamin C per sachet. It combines liposomal technology with carefully selected botanical ingredients to support everyday wellness.'],
    ['What makes LIPO-C different from conventional vitamin C?', 'Unlike conventional vitamin C tablets and powders, LIPO-C uses liposomal encapsulation technology to enclose vitamin C within a protective lipid structure, designed to support efficient absorption and utilisation.'],
    ['Is LIPO-C made in Malaysia?', 'Yes. LIPO-C is proudly made in Malaysia, combining botanical ingredients with modern liposomal technology.'],
    ['Is LIPO-C Halal certified?', 'Yes. LIPO-C is Halal certified.']]],
  ['usage', 'Recommended Usage', 'Your daily wellness routine, simplified.', [
    ['How should I take LIPO-C?', 'Take one sachet daily for general wellness and maintenance, or as recommended by your healthcare provider.'],
    ['Should I consume LIPO-C before or after meals?', 'Our recommended routine is to consume LIPO-C 15 minutes before or 30 minutes after meals. If you experience stomach discomfort, you may take it with food.'],
    ['When is the best time to consume LIPO-C?', 'LIPO-C can be consumed at any time of the day. We recommend taking it in the morning or afternoon as part of your daily wellness routine.'],
    ['Can I mix LIPO-C with other beverages, such as juice or smoothies?', 'Yes. LIPO-C can be added to cold or room-temperature beverages. We recommend avoiding hot beverages, vigorous stirring and blending to help maintain the integrity of the liposomal formulation.'],
    ['Do I need to mix LIPO-C with water?', 'No. LIPO-C comes in a convenient, ready-to-drink sachet. Simply tear open the sachet and consume it directly. Alternatively, you may take it with a small amount of cold or room-temperature water.']]],
  ['ingredients', 'Ingredients & Formulation', 'Understand what goes into every sachet.', [
    ['What are the main ingredients in LIPO-C?', 'LIPO-C contains vitamin C, peach, orange, honey, virgin coconut oil (VCO), medium-chain triglycerides (MCT) oil, sunflower lecithin, turmeric and stevia.'],
    ['Does LIPO-C contain sugar?', 'LIPO-C contains naturally occurring sugars from its botanical ingredients, including peach, orange and honey. Stevia is also used as a sweetener, with no added refined sugar.'],
    ['How much vitamin C is contained in each sachet?', 'Each sachet contains 1000 mg of vitamin C in a convenient botanical beverage formulation.'],
    ['Why does LIPO-C not dissolve completely in water or other beverages?', 'LIPO-C contains a lipid-based liposomal formulation, which behaves differently from conventional water-soluble vitamin C powders. This structure is designed to support nutrient delivery and absorption.']]],
  ['safety', 'Suitable & Safety', 'Find out whether LIPO-C is suitable for your lifestyle and health needs.', [
    ['Who is LIPO-C suitable for?', 'LIPO-C is formulated for adults seeking convenient daily vitamin C support, including working professionals, university students, older adults and individuals with active lifestyles.'],
    ['Can pregnant women and breastfeeding mothers consume LIPO-C?', 'Please consult your doctor or healthcare provider before consuming LIPO-C during pregnancy or while breastfeeding.'],
    ['Is LIPO-C suitable for children?', 'LIPO-C is formulated for adults. For children, please consult a paediatrician or healthcare provider before use.'],
    ['Can I take LIPO-C with other health supplements or medications?', 'If you are taking medication or other health supplements, please consult your healthcare provider before taking LIPO-C.']]],
  ['storage', 'Storage & Product Quality', 'Learn how to maintain the quality of your LIPO-C sachets.', [
    ['How should I store LIPO-C?', 'Store LIPO-C in a cool, dry place away from direct sunlight and heat.'],
    ['If the sachets are puffy, is LIPO-C still safe to consume?', 'If a sachet looks swollen, damaged or unusual, please do not consume it and contact our team on WhatsApp at +6012 500 7860 for assistance.'],
    ['Where can I find the expiry date?', 'The expiry date is printed on the product packaging.']]],
];
pages.faq = () => `${subHeader('Lipo-C FAQ', { search: false })}
  <section class="ab-hero">
    <span class="ab-eyb">Good to know</span>
    <h1>Your Questions, Answered.</h1>
    <p>Your guide to LIPO-C. Discover our formulation, daily usage, product benefits and delivery information. We're here to support you on your wellness journey.</p>
    <label class="fq-search">${I.search}<input id="faqQ" type="search" placeholder="Search questions…" autocomplete="off"></label>
  </section>
  <div class="filters fq-chips"><div class="hscroll">${FAQ.map(g => `<button class="chip tap" data-act="faqGo" data-g="${g[0]}">${g[1]}</button>`).join('')}</div></div>
  ${FAQ.map(g => `<section class="sec fq-group" id="faq-${g[0]}"><div class="pad"><h2 class="fq-h">${g[1]}</h2><p class="muted fq-sub">${g[2]}</p></div>
    ${g[3].map(q => `<div class="faq-i"><button data-act="faq">${q[0]}${I.chevD}</button><div class="a">${q[1]}</div></div>`).join('')}</section>`).join('')}
  <p class="empty fq-none" id="faqNone" hidden>No questions match your search.</p>
  <section class="ab-cta"><h2>Still have questions?</h2><p>Our team is happy to help with orders, usage and distributor enquiries.</p>
    <a class="btn btn-o btn-block tap" href="${WA}" target="_blank" rel="noopener">${I.wa} WhatsApp Us</a>
    <p style="margin:12px 0 0;font-size:13px">+6012 500 7860 · efgeewellness@gmail.com</p></section>`;
pages.faq.mount = () => {
  const q = $('#faqQ'); if (!q) return;
  q.addEventListener('input', () => {
    const t = q.value.trim().toLowerCase(); let any = false;
    $$('.fq-group').forEach(g => { let n = 0;
      $$('.faq-i', g).forEach(i => { const hit = !t || i.textContent.toLowerCase().includes(t); i.hidden = !hit; i.classList.toggle('open', !!t && hit); if (hit) n++; });
      g.hidden = !n; if (n) any = true; });
    $('#faqNone').hidden = any;
  });
};

/* ---------- "Why" slider on home ---------- */
const WHY = [
  { pill:'Why Lipo-C', c:'#FAEFE3', h:'What makes Lipo-C different?',
    p:'Unlike regular Vitamin C, which is water-soluble and easily destroyed by stomach acid, liposomal vitamin C is protected as it passes through the digestive system.',
    li:['1000 mg of vitamin C in every sachet','Liposomal encapsulation for up to 90% absorption','Gentle on the stomach, no refined sugar added'],
    get img(){ return '<img src="img/different.png" alt="LIPO-C box with 30 sachets and a single sachet" loading="lazy">'; },
    go:'#/p/vitc', cta:'Shop Lipo-C', more:'#/about', moreT:'Learn how it works' },
  { pill:'Why Lipo-Junior', c:'#E6F6EC', h:'Made for little ones.',
    get p(){ return P('junior').desc; }, get li(){ return P('junior').benefits.slice(0, 3); },
    get img(){ return svgArt(P('junior')); }, go:'#/p/junior', cta:'Shop Lipo-Junior', more:'#/shop?cat=kanak', moreT:'See kids range' },
  { pill:'Why Lipo-G (Glutathione)', c:'#FCE8F0', h:'Glow that starts from within.',
    get p(){ return P('gluta').desc; }, get li(){ return P('gluta').benefits.slice(0, 3); },
    get img(){ return svgArt(P('gluta')); }, go:'#/p/gluta', cta:'Shop Lipo-G', more:'#/shop?cat=kulit', moreT:'See skin range' },
  { pill:'Why Sidr Honey', c:'#FFF3D6', h:'Raw honey from Iran’s finest Sidr flowers.',
    p:'Pure, nutrient-rich honey produced by bees feeding exclusively on Iran’s finest Sidr flowers. Raw, natural and organic, made with EMS E-Food, in a 350g glass jar.',
    li:['Honey King for men, Honey Queen for women','Honey Junior for kids','No added sugar'],
    get img(){ return '<img src="img/sidr-trio.webp" alt="Honey Queen, Honey King and Honey Junior jars" loading="lazy">'; },
    go:'#/shop?cat=madu', cta:'Shop Sidr Honey', more:'#/about-sidr', moreT:'About Sidr Honey' },
];

/* ---------- Reviews & testimonial videos ---------- */
const RTAGS = [['all','All'],['immune','Low Immunity'],['kids','Kids'],['skin','Skin'],['stomach','Sensitive Stomach'],['energy','Energy']];
const TT_REVIEWS = [
  { n:'S**a', d:'19 Oct', tags:['immune','stomach'], pics:['r1a','r1b'],
    en:'Bought to keep in stock for when I’m unwell, like fever & flu. If you have gastric problems, you can take it after meals. My flu got better quickly after taking Lipo-C.',
    ms:'Beli buat stock untuk masa tak sihat macam demam & selsema. Untuk yang gastrik boleh consume lepas makan. Selsema cepat sembuh selepas pengambilan lipo C ni.' },
  { n:'L**a R**k', d:'8 Aug', tags:['kids','immune'], pics:['r2a','r2b'],
    en:'Really helps my kids’ immunity. When they had flu and a cough, they got better quickly after taking Lipo-C. Bought it again this time for my confinement period. Hope it suits me since I’m breastfeeding.',
    ms:'Sgt membantu imun badan anak2. Anak Selsema batuk cepat ok lpas makan lipo-c ni..beli kali ni utk berpantang. Harap serasi sebab susu badan..' },
  { n:'f**n', d:'1 Nov', tags:['skin'], pics:['r3a'],
    en:'Performance: I’ve bought 4 boxes before this. Very effective. My acne is fading and my face feels smoother.',
    ms:'Performance: Sudah beli 4 kotak sebelum ini. Sangat berkesan jerawat makin pudar & muka makin licin' },
  { n:'r**7', d:'7 Oct', tags:['immune','energy'], pics:['r4a'],
    en:'This product is really good. I’ve lost count of how many times I’ve repeated. Been taking it since last year. I feel more energetic and rarely catch the flu.',
    ms:'Product ni sgt bagus. Tak tahu dh brp kali repeat....consume sejak tahun lepas. Badan rasa bertenaga & jarang kena selsema' },
];
const VIDEOS = [1, 2, 3, 4, 5, 6].map(i => ({ src:`video/t${i}.mp4`, poster:`video/t${i}.jpg`, t:`Customer Story ${i}` }));
const tagName = k => (RTAGS.find(t => t[0] === k) || [, k])[1];
const revCard = (r, i) => `<article class="rv" data-tags="${r.tags.join(' ')}">
  <div class="rv-top"><span class="rv-av">${r.n[0].toUpperCase()}</span><div class="rv-who"><b>${r.n}</b>
    <span class="rv-stars">${I.star.repeat(5)}</span></div><span class="rv-date">${r.d}</span></div>
  <div class="rv-src">${I.check} Verified purchase · TikTok Shop</div>
  <p class="rv-txt">${r.en}</p>
  <button class="rv-orig tap" data-act="rvOrig">See original (Malay)</button><p class="rv-ms" hidden>“${r.ms}”</p>
  <div class="rv-pics">${r.pics.map(p => `<button class="tap" data-act="rvPic" data-src="img/reviews/${p}.webp" aria-label="View photo"><img src="img/reviews/${p}.webp" alt="Photo from ${r.n}'s review" loading="lazy"></button>`).join('')}</div>
  <div class="rv-tags">${r.tags.map(t => `<span>${tagName(t)}</span>`).join('')}</div></article>`;
pages.reviews = () => `${subHeader('Reviews & Testimonials', { search: false })}
  <section class="ab-hero rv-hero">
    <span class="ab-eyb">Real customers</span>
    <h1>Real people. Real results.</h1>
    <p>Hear it from Lipo-C customers themselves: video stories and verified buyer reviews from TikTok Shop.</p>
    <div class="rv-sum"><b>5.0</b><span><span class="rv-stars">${I.star.repeat(5)}</span><small>From the ${TT_REVIEWS.length} reviews below</small></span></div>
  </section>
  <section class="sec"><div class="sec-h"><h2>Testimonial Videos</h2><span class="muted" style="font-size:12px">Tap to watch</span></div>
    <div class="hscroll rv-vids">${VIDEOS.map((v, i) => `<button class="rv-vid tap" data-act="vidOpen" data-i="${i}" aria-label="Play ${v.t}">
      <img src="${v.poster}" alt="" loading="lazy"><span class="rv-play">${I.play}</span><span class="rv-vt">${v.t}</span></button>`).join('')}</div></section>
  <section class="sec"><div class="sec-h"><h2>Customer Reviews</h2></div>
    <div class="hscroll rv-chips">${RTAGS.map(([k, l], i) => { const n = k === 'all' ? TT_REVIEWS.length : TT_REVIEWS.filter(r => r.tags.includes(k)).length;
      return `<button class="chip tap${i ? '' : ' on'}" data-act="rvTag" data-t="${k}">${l} <small>${n}</small></button>`; }).join('')}</div>
    <div class="rv-list">${TT_REVIEWS.map(revCard).join('')}</div></section>
  <section class="ab-cta"><h2>Tried Lipo-C?</h2><p>We’d love to hear your story. Send us your review or video on WhatsApp.</p>
    <a class="btn btn-o btn-block tap" href="${WA}" target="_blank" rel="noopener">${I.wa} Share Your Story</a></section>`;

/* ---------- Ingredients (content from the Lipo-C website) ---------- */
const FIMG = id => `https://framerusercontent.com/images/${id}?scale-down-to=512`;
const INGREDIENTS = [
  ['Medium-Chain Triglyceride (MCT) Oil', 'May reduce hunger and may reduce harmful abdominal fat.', FIMG('cEoAfiGOtV9ovUcqmFN3iQIWb2E.jpg')],
  ['Stevia', 'Sugar substitute that comes from a plant, has no calories.', FIMG('skrhZAQpTFef9A5lhra26BDM0A.png')],
  ['Turmeric', 'Has anti-inflammatory effects. Helps in management of exercise-induced inflammation and muscle soreness.', FIMG('sPvBBzPiOOHlwNNhzX78ANvKA4.jpg')],
  ['Sunflower Lecithin', 'Aids in breastfeeding. Reduces cholesterol levels. Improves digestive health.', FIMG('MhgmFGfb8jEmN0RldSo3nW62D0Y.png')],
  ['Virgin Coconut Oil (VCO)', 'May boost heart health. May encourage fat burning. May raise HDL (good) cholesterol.', FIMG('yiqR0cXNFYXR5FqDoGTUks3BfE.png')],
  ['Peach & Orange', 'A powerful antioxidant. Moisturising properties. Aids in digestion.', FIMG('f7qemFkpenC4WQGEYs0HvKBUxnU.png')],
];
pages.ingredients = () => `${subHeader('Ingredients', { search: false })}
  <section class="ig-hero">
    <span class="lc-pill">${I.lab.replace(/width="\d+"/, 'width="15"').replace(/height="\d+"/, 'height="15"')} Know what goes in</span>
    <h1>Every Ingredient Has a Purpose.</h1>
    <p>Transparency in every ingredient. Discover the goodness of nature and the science behind LIPO-C’s thoughtfully crafted formulation.</p>
  </section>
  <div class="ig-grid">${INGREDIENTS.map(([n, d, img]) => `<article class="ig-item">
    <div class="ig-img"><img src="${img}" alt="${n}" loading="lazy"></div>
    <h3>${n}</h3><p>${d}</p></article>`).join('')}</div>
  <section class="ig-end">
    <p>Proudly made in Malaysia, LIPO-C combines advanced liposomal technology with carefully selected botanical ingredients to deliver high-quality vitamin C in every sachet. Halal certified and crafted for everyday wellness.</p>
    <a class="btn btn-o btn-block tap" href="#/p/vitc">Shop Now For Your Health</a>
    <a class="ig-more" href="#/about">About Lipo-C ${I.chev}</a>
  </section>`;

/* ---------- For Clinics (B2B partner page) ---------- */
const MAIL = 'efgeewellness@gmail.com';
const I_MAIL = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
const I_STETH = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="11" r="2"/></svg>';
const CLINIC_WHY = [
  [I.coin, 'Clinic pricing', 'Special trade prices so the product earns your clinic a healthy margin.'],
  [I.shield, 'Easy to recommend', 'Liposomal, non-acidic and stomach-friendly. Suits most adults and kids.'],
  [I.halal, 'Halal & made in Malaysia', 'GMP-made locally, so patients trust it and supply stays steady.'],
  [I.gift, 'Display & marketing kit', 'Counter display, brochures and social media content for your clinic.'],
  [I.box, 'Reliable restock', 'Fast delivery across Malaysia, with a dedicated contact for reorders.'],
  [I.ticket, 'Panel-friendly', 'Proper invoices for your records, for both panel and walk-in patients.'],
];
const CLINIC_TYPES = ['GP & family clinics', 'Paediatric clinics', 'Aesthetic & skin clinics', 'Pharmacies', 'Wellness centres', 'Physio & sports clinics'];
const CLINIC_STEPS = [
  ['Send an enquiry', 'Fill in the short form below, or WhatsApp / email EFGEE Wellness.'],
  ['Talk to our team', 'We call you to understand your clinic and patients, and can arrange samples.'],
  ['Choose your package', 'Pick the products and quantities that suit your clinic.'],
  ['Start selling', 'We deliver your stock and display kit, and support you with every restock.'],
];
const CLINIC_FAQ = [
  ['Is there a minimum order?', 'Minimum order and trade pricing depend on the package you choose. Our team will share the full details when we speak with you.'],
  ['Can we try samples first?', 'Yes, just ask for samples in your enquiry and our team will arrange them for your doctors and staff to try.'],
  ['Which products can clinics stock?', 'We recommend starting with Lipo-C Liposomal Vitamin C. Lipo-C Junior (for kids) and Liposomal Glutathione are also available for clinics.'],
  ['Do you support clinics outside the Klang Valley?', 'Yes, we deliver to clinics all over Malaysia, including Sabah and Sarawak.'],
];
pages.clinics = () => {
  const lead = P('vitc'), more = ['junior', 'gluta'].map(P);
  return `${subHeader('For Clinics', { search: false })}
  <section class="cl-hero">
    <span class="cl-eyb">${I_STETH} For clinics &amp; pharmacies</span>
    <h1>Offer Lipo-C to your patients.</h1>
    <p>Partner with EFGEE Wellness to bring Malaysia’s liposomal vitamin C to your clinic, for your panel and walk-in patients.</p>
    <div class="cl-cta">
      <a class="cl-btn wa tap" href="${WA}?text=${encodeURIComponent('Hi EFGEE Wellness, our clinic is interested in stocking Lipo-C. Can you share more details?')}" target="_blank" rel="noopener">${I.wa} WhatsApp Us</a>
      <a class="cl-btn ml tap" href="mailto:${MAIL}?subject=${encodeURIComponent('Clinic partnership enquiry: Lipo-C')}" target="_blank" rel="noopener">${I_MAIL} Email Us</a>
    </div>
    <div class="cl-stats"><div><b>Up to 90%</b><small>absorption</small></div><div><b>Halal</b><small>certified</small></div><div><b>Made in</b><small>Malaysia</small></div></div>
  </section>

  <section class="cl-sec">
    <span class="cl-tag">Why partner with us</span>
    <h2>Good for your patients.<br>Good for your clinic.</h2>
    <div class="cl-why">${CLINIC_WHY.map(w => `<div><i>${w[0]}</i><b>${w[1]}</b><p>${w[2]}</p></div>`).join('')}</div>
  </section>

  <section class="cl-sec">
    <span class="cl-tag">Start with Lipo-C</span>
    <h2>Our hero product for clinics</h2>
    <a class="cl-lead tap" href="#/p/${lead.id}">
      <div class="cl-lead-img">${boxArt(lead)}</div>
      <div class="cl-lead-tx"><b>${lead.name}</b><small>${lead.sub}</small>
        <ul><li>${I.check} Up to 90% absorption</li><li>${I.check} Gentle on the stomach</li><li>${I.check} 1 sachet a day, easy to take</li></ul>
        <span class="link">View product ${I.chev}</span></div>
    </a>
    <p class="cl-also">Also available for clinics</p>
    <div class="cl-more">${more.map(p => `<a class="tap" href="#/p/${p.id}"><div class="im">${boxArt(p)}</div><b>${p.short}</b></a>`).join('')}</div>
  </section>

  <section class="cl-sec">
    <span class="cl-tag">Who it’s for</span>
    <div class="cl-types">${CLINIC_TYPES.map(t => `<span>${I.check}${t}</span>`).join('')}</div>
  </section>

  <section class="cl-sec">
    <span class="cl-tag">How it works</span>
    <h2>Four easy steps</h2>
    <ol class="cl-steps">${CLINIC_STEPS.map((st, i) => `<li><span>${i + 1}</span><div><b>${st[0]}</b><p>${st[1]}</p></div></li>`).join('')}</ol>
  </section>

  <section class="cl-sec" id="clForm">
    <div class="cl-form">
      <span class="cl-tag">Clinic enquiry</span>
      <h2>Interested? Tell us about your clinic.</h2>
      <p class="cl-note">Your details go straight to EFGEE Wellness through WhatsApp or email, and we’ll reply within 1–2 working days.</p>
      <label>Clinic name *<input id="clName" placeholder="e.g. Klinik Sejahtera"></label>
      <label>Contact person *<input id="clPerson" placeholder="Dr. / Mr. / Ms."></label>
      <div class="cl-2"><label>Phone *<input id="clPhone" type="tel" placeholder="012-345 6789"></label>
      <label>State<select id="clState">${['Kuala Lumpur','Selangor','Johor','Penang','Perak','Kedah','Kelantan','Terengganu','Pahang','Negeri Sembilan','Melaka','Perlis','Sabah','Sarawak','Putrajaya','Labuan'].map(x => `<option>${x}</option>`).join('')}</select></label></div>
      <label>Clinic type<select id="clType">${CLINIC_TYPES.map(x => `<option>${x}</option>`).join('')}<option>Other</option></select></label>
      <label>Patients per month (approx.)<select id="clVol"><option>Below 300</option><option>300 – 1,000</option><option>1,000 – 3,000</option><option>Above 3,000</option></select></label>
      <label class="cl-chk"><input type="checkbox" id="clSample" checked> Please send us samples to try</label>
      <label>Message<textarea id="clMsg" rows="3" placeholder="Anything you’d like us to know"></textarea></label>
      <button class="cl-send wa tap" data-act="clinicSend" data-via="wa">${I.wa} Send via WhatsApp</button>
      <button class="cl-send ml tap" data-act="clinicSend" data-via="mail">${I_MAIL} Send via Email</button>
    </div>
  </section>

  <section class="cl-sec">
    <span class="cl-tag">Clinic FAQ</span>
    <div class="cl-faq">${CLINIC_FAQ.map(f => `<div class="faq-i"><button data-act="faq">${f[0]}${I.chevD}</button><div class="a">${f[1]}</div></div>`).join('')}</div>
  </section>

  <section class="cl-contact">
    <b>EFGEE Wellness</b>
    <p>Kuala Lumpur, Malaysia</p>
    <a href="${WA}" target="_blank" rel="noopener">${I.wa} +6012 500 7860</a>
    <a href="mailto:${MAIL}" target="_blank" rel="noopener">${I_MAIL} ${MAIL}</a>
  </section>`;
};

function clinicTeaser() {
  return `<section class="clh-wrap"><div class="clh">
    <span class="clh-eyb">${I_STETH} For clinics &amp; pharmacies</span>
    <h2>Bring Lipo-C to your clinic.</h2>
    <p>Offer your patients liposomal vitamin C they can trust. Get clinic pricing, samples and full support from EFGEE Wellness.</p>
    <div class="clh-pts"><span>${I.check}Clinic pricing</span><span>${I.check}Free samples</span><span>${I.check}Display kit</span></div>
    <a class="clh-btn tap" href="#/clinics">Clinics &amp; Pharmacies ${I.chev}</a>
    <a class="clh-wa" href="${WA}?text=${encodeURIComponent('Hi EFGEE Wellness, our clinic is interested in stocking Lipo-C.')}" target="_blank" rel="noopener">${I.wa} or WhatsApp us directly</a>
  </div></section>`;
}

pages.notfound = () => `${subHeader('Not found')}<div class="empty"><h3>Page not found</h3><a class="btn btn-o tap" href="#/">Go to Home</a></div>`;

/* =========================================================
   ROUTER
   ========================================================= */
function route() {
  clearTimers(); closeSheet(); A && A.closeMenu && A.closeMenu();
  app.classList.remove('has-buybar', 'no-nav');
  const [path, qs] = (location.hash.slice(1) || '/').split('?');
  const q = Object.fromEntries(new URLSearchParams(qs || ''));
  const parts = path.split('/').filter(Boolean);
  let name = parts[0] || 'home', arg = parts[1];
  if (name === 'p') name = 'product';
  const fn = pages[name] || pages.notfound;
  if (['checkout', 'product'].includes(name)) app.classList.add('no-nav');
  view.className = 'view'; void view.offsetWidth;
  view.innerHTML = fn(q, arg) + (name === 'home' ? '' : footer());
  view.classList.add('view');
  if (fn.mount) fn.mount();
  const hd = view.querySelector('.hdr, .sub-hdr'); document.documentElement.style.setProperty('--hh', (hd ? hd.offsetHeight : 0) + 'px');
  const navKey = { home:'home', shop:'shop', product:'shop', member:'member', subs:'account', cart:'cart', checkout:'cart', account:'account', orders:'account', wishlist:'account', about:'home', 'about-sidr':'home', faq:'home', reviews:'home', ingredients:'home', clinics:'home' }[name];
  $$('#bnav a').forEach(a => a.classList.toggle('on', a.dataset.nav === navKey));
  updateBadges();
  if (!route.keepScroll) window.scrollTo(0, 0);
  route.keepScroll = false;
}
const rerender = () => { const y = window.scrollY; route.keepScroll = true; route(); window.scrollTo(0, y); };
window.addEventListener('hashchange', route);

/* =========================================================
   ACTIONS (event delegation — every button is responsive)
   ========================================================= */
const A = {
  clinicSend: el => {
    const v = id => ($('#' + id).value || '').trim();
    const need = [['clName', 'clinic name'], ['clPerson', 'contact person'], ['clPhone', 'phone number']].find(([id]) => !v(id));
    if (need) { toast('Please fill in the ' + need[1]); $('#' + need[0]).focus(); return; }
    const txt = ['Hi EFGEE Wellness, our clinic is interested in stocking Lipo-C.', '',
      'Clinic: ' + v('clName'), 'Contact person: ' + v('clPerson'), 'Phone: ' + v('clPhone'), 'State: ' + v('clState'),
      'Clinic type: ' + v('clType'), 'Patients per month: ' + v('clVol'), 'Samples: ' + ($('#clSample').checked ? 'Yes, please' : 'No'),
      v('clMsg') ? 'Message: ' + v('clMsg') : ''].filter((x, i) => x || i === 1).join('\n');
    const url = el.dataset.via === 'wa' ? WA + '?text=' + encodeURIComponent(txt)
      : 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Clinic partnership enquiry: ' + v('clName')) + '&body=' + encodeURIComponent(txt);
    window.open(url, '_blank');
    toast(el.dataset.via === 'wa' ? 'Opening WhatsApp…' : 'Opening your email app…');
  },
  joinUp: () => { authMode = 'reg'; location.hash = '#/account'; },
  joinIn: () => { authMode = 'login'; location.hash = '#/account'; },
  hfaq: el => { const it = el.parentElement, open = !it.classList.contains('open');
    $$('.hfaq-i').forEach(x => x.classList.toggle('open', false)); it.classList.toggle('open', open); },
  rvTag: el => { const t = el.dataset.t; $$('[data-act=rvTag]').forEach(b => b.classList.toggle('on', b === el));
    $$('.rv').forEach(c => c.hidden = t !== 'all' && !c.dataset.tags.split(' ').includes(t)); },
  rvOrig: el => { const m = el.nextElementSibling; m.hidden = !m.hidden; el.textContent = m.hidden ? 'See original (Malay)' : 'Hide original'; },
  rvPic: el => { const o = document.createElement('div'); o.className = 'lb'; o.innerHTML = `<img src="${el.dataset.src}" alt=""><button class="lb-x" aria-label="Close">${I.close}</button>`;
    o.onclick = () => o.remove(); document.body.appendChild(o); },
  vidOpen: el => {
    let i = +el.dataset.i; const o = document.createElement('div'); o.className = 'vp';
    o.innerHTML = `<video playsinline controls autoplay preload="auto"></video>
      <div class="vp-bar"><span class="vp-c"></span><button class="vp-x tap" aria-label="Close">${I.close}</button></div>
      <button class="vp-nav vp-prev tap" aria-label="Previous video">${I.back}</button><button class="vp-nav vp-next tap" aria-label="Next video">${I.chev}</button>`;
    const v = o.querySelector('video'), c = o.querySelector('.vp-c');
    const load = () => { v.poster = VIDEOS[i].poster; v.src = VIDEOS[i].src; c.textContent = `${VIDEOS[i].t} · ${i + 1} / ${VIDEOS.length}`; v.play().catch(() => {}); };
    const go = d => { i = (i + d + VIDEOS.length) % VIDEOS.length; load(); };
    const close = () => { v.pause(); o.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', key); };
    const key = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    o.querySelector('.vp-x').onclick = close; o.querySelector('.vp-prev').onclick = () => go(-1); o.querySelector('.vp-next').onclick = () => go(1);
    v.onended = () => go(1);
    let y0 = null; o.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, { passive: true });
    o.addEventListener('touchend', e => { if (y0 == null) return; const dy = e.changedTouches[0].clientY - y0; if (Math.abs(dy) > 70) go(dy < 0 ? 1 : -1); y0 = null; });
    document.addEventListener('keydown', key); document.body.style.overflow = 'hidden'; document.body.appendChild(o); load();
  },
  whyStep: el => { const t = $('#whyTrack'); if (!t) return; const w = t.clientWidth, n = WHY.length;
    let i = Math.round(t.scrollLeft / w) + +el.dataset.d; i = (i + n) % n; t.scrollTo({ left: i * w, behavior: 'smooth' }); },
  faqGo: el => { const t = $('#faq-' + el.dataset.g); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hh')) || 100) - 56, behavior: 'smooth' }); $$('[data-act=faqGo]').forEach(b => b.classList.toggle('on', b === el)); },
  openMenu: () => { $('#drawer').innerHTML = drawerHtml(); $('#drawer').classList.add('show'); $('#drScrim').classList.add('show'); document.body.style.overflow = 'hidden'; },
  closeMenu: () => { $('#drawer').classList.remove('show'); $('#drScrim').classList.remove('show'); document.body.style.overflow = ''; },
  back: () => (history.length > 1 ? history.back() : (location.hash = '#/')),
  openSearch: () => { $('#searchOv').classList.add('show'); renderSearch(''); setTimeout(() => $('#searchIn').focus(), 50); },
  closeSearch: () => { $('#searchOv').classList.remove('show'); $('#searchIn').value = ''; },
  slide: el => pages.home.go && pages.home.go(+el.dataset.i),
  notif: () => openSheet(`<h3>Notifications <button class="icon-btn tap" data-act="closeSheet">${I.close}</button></h3>
    <div class="sopt">${I.bolt}<div style="flex:1;margin-left:10px"><b>Flash Sale is live!</b><div class="muted" style="font-size:12px;font-weight:500">Up to 20% off — ends at midnight</div></div></div>
    <div class="sopt">${I.crown}<div style="flex:1;margin-left:10px"><b>Subscribe &amp; Save</b><div class="muted" style="font-size:12px;font-weight:500">Save 8% on your daily Vitamin C. No fee, cancel anytime</div></div></div>`),
  closeSheet,
  wish: el => {
    const id = el.dataset.id, i = S.wish.indexOf(id);
    if (i > -1) S.wish.splice(i, 1); else S.wish.push(id);
    save(); const on = i === -1;
    $$(`[data-act="wish"][data-id="${id}"]`).forEach(b => { b.classList.toggle('on', on); b.innerHTML = on ? I.heartF : I.heart; b.style.color = b.classList.contains('icon-btn') ? (on ? 'var(--red)' : '') : ''; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); });
    toast(on ? 'Saved to wishlist' : 'Removed from wishlist', on ? ['View', '#/wishlist'] : null);
  },
  quickAdd: el => {
    const p = P(el.dataset.id); addToCart(p.id, defPack(p), 1, el);
    el.classList.add('added'); el.innerHTML = `${I.check} Added`;
    setTimeout(() => { el.classList.remove('added'); el.innerHTML = `${I.plus} Add`; }, 1400);
  },
  addBundle: el => { addToCart('vitc', 0, 1, el); const ex = S.cart.find(c => c.id === 'junior' && c.pack === 0); if (ex) ex.qty++; else S.cart.push({ id: 'junior', pack: 0, qty: 1 }); save(); updateBadges(); toast('Family Immunity Pack added', ['View Cart', '#/cart']); },
  acc: el => el.parentElement.classList.toggle('open'),
  faq: el => el.parentElement.classList.toggle('open'),
  cat: el => { shopState.cat = el.dataset.cat; history.replaceState(null, '', '#/shop'); rerender(); },
  sortSheet: () => openSheet(`<h3>Sort by <button class="icon-btn tap" data-act="closeSheet">${I.close}</button></h3>${Object.entries(pages.shop.sorts).map(([k, v]) => `<button class="sopt tap ${shopState.sort === k ? 'on' : ''}" data-act="sort" data-s="${k}">${v[0]}${shopState.sort === k ? I.check : ''}</button>`).join('')}`),
  sort: el => { shopState.sort = el.dataset.s; closeSheet(); history.replaceState(null, '', '#/shop'); rerender(); },
  share: async () => { const d = { title: 'Lipo-C', text: 'Check out Lipo-C!', url: location.href };
    if (navigator.share) { try { await navigator.share(d); } catch (e) {} } else { try { await navigator.clipboard.writeText(location.href); } catch (e) {} toast('Link copied'); } },
  gal: el => { const tr = $('#galTrack'); tr.scrollTo({ left: tr.clientWidth * +el.dataset.i, behavior: 'smooth' }); },
  pack: el => { pd.pack = +el.dataset.i; rerender(); },
  pdQty: el => { pd.qty = Math.max(1, pd.qty + +el.dataset.d); rerender(); },
  tab: el => { pd.tab = el.dataset.t; $$('#tabs button').forEach(b => b.classList.toggle('on', b === el)); $('#tabPnl').innerHTML = tabPanel(P(pd.id), REVIEWS[pd.id]); },
  helpful: el => { const k = el.dataset.k, i = S.helpful.indexOf(k); if (i > -1) S.helpful.splice(i, 1); else S.helpful.push(k); save(); $('#tabPnl').innerHTML = tabPanel(P(pd.id), REVIEWS[pd.id]); },
  writeReview: () => openSheet(`<h3>Write a Review <button class="icon-btn tap" data-act="closeSheet">${I.close}</button></h3>
    <div style="display:flex;gap:6px;justify-content:center;margin:8px 0 14px" id="rateStars">${[1, 2, 3, 4, 5].map(n => `<button class="tap" data-act="rate" data-n="${n}" style="color:#E3E5E8">${I.star.replace(/13/g, '34')}</button>`).join('')}</div>
    <textarea class="input" style="height:110px;padding:12px" placeholder="Share your experience…"></textarea>
    <button class="btn btn-o btn-block tap" style="margin-top:12px" data-act="submitReview">Submit Review</button>`),
  rate: el => $$('#rateStars button').forEach((b, i) => b.style.color = i < +el.dataset.n ? '#F5A524' : '#E3E5E8'),
  submitReview: () => { closeSheet(); toast('Thanks for your review!'); },
  pdAdd: el => addToCart(pd.id, pd.pack, pd.qty, el, pd.every),
  pdBuy: () => { const e = pd.every || null, ex = S.cart.find(c => c.id === pd.id && c.pack === pd.pack && (c.every || null) === e); if (ex) ex.qty += pd.qty; else S.cart.push({ id: pd.id, pack: pd.pack, qty: pd.qty, every: e }); save(); location.hash = '#/checkout'; },
  cQty: el => { const c = S.cart[+el.dataset.i]; c.qty += +el.dataset.d; if (c.qty < 1) return A.cDel(el); save(); rerender(); },
  cDel: el => { const i = +el.dataset.i, row = $(`.citem[data-i="${i}"]`); const removed = S.cart[i];
    row && row.classList.add('removing');
    setTimeout(() => { S.cart.splice(i, 1); save(); rerender(); A._undo = removed;
      const t = $('#toast'); t.innerHTML = `${I.trash}<span>Item removed</span><a href="javascript:void 0" data-act="undo">Undo</a>`; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 3000); }, 280); },
  undo: () => { if (A._undo) { S.cart.push(A._undo); A._undo = null; save(); rerender(); $('#toast').classList.remove('show'); } },
  coupApply: () => { const v = $('#coupIn').value.trim().toUpperCase();
    if (['LIPOC10', 'WELCOME5'].includes(v)) { S.coupon = v; save(); rerender(); toast(`Code ${v} applied`); }
    else { $('#coupIn').classList.add('err'); toast('Invalid code. Try LIPOC10 or WELCOME5'); setTimeout(() => $('#coupIn') && $('#coupIn').classList.remove('err'), 1500); } },
  coupDel: () => { S.coupon = null; save(); rerender(); },
  co: el => { co[el.dataset.k] = el.dataset.v; saveAddrDraft(); rerender(); },
  bank: el => { co.bank = el.dataset.b; $$('[data-act="bank"]').forEach(b => b.classList.toggle('on', b === el)); },
  wallet: el => { co.wallet = el.dataset.w; $$('[data-act="wallet"]').forEach(b => b.classList.toggle('on', b === el)); },
  placeOrder: el => {
    const f = $('#addrForm'), d = Object.fromEntries(new FormData(f)); let ok = true, first = null;
    const bad = (n, cond) => { const fld = f.elements[n].closest('.field'); fld.classList.toggle('bad', cond); if (cond) { ok = false; first = first || f.elements[n]; } };
    bad('name', !d.name.trim()); bad('phone', !/^0\d{8,10}$/.test(d.phone.replace(/[\s-]/g, ''))); bad('line', !d.line.trim());
    bad('post', !/^\d{5}$/.test(d.post)); bad('city', !d.city.trim()); bad('state', !d.state);
    if (!ok) { first.focus(); first.scrollIntoView({ behavior: 'smooth', block: 'center' }); toast('Please complete your shipping address'); return; }
    S.addr = d;
    const subItems = S.cart.filter(c => c.every);
    if (subItems.length) {
      if (!S.user) { $('.sns-card').scrollIntoView({ behavior: 'smooth', block: 'center' }); toast('Please sign in to start a subscription'); return; }
      if (co.pay === 'cod') { toast('Cash on delivery isn’t available for subscriptions'); return; }
      if (!$('#snsOk').checked) { $('.sns-card').classList.add('bad'); $('.sns-card').scrollIntoView({ behavior: 'smooth', block: 'center' }); toast('Please tick the box to agree to the subscription charges'); return; }
    }
    el.disabled = true; el.innerHTML = '<span class="spinner"></span> Processing…';
    setTimeout(() => {
      const t = totals(), payL = { fpx: `FPX · ${co.bank}`, card: 'Credit/Debit Card', ewallet: co.wallet, cod: 'COD' }[co.pay];
      const eta = fmtDate(new Date(Date.now() + 3 * 864e5), { day: 'numeric', month: 'short' });
      const mult = ptsMult(subItems.length > 0), firstSub = !!(S.user && subItems.length && !(S.bonus || []).some(b => b.k === 'firstSub'));
      const total = +el.dataset.total, pts = S.user ? Math.floor(total - (co.ship === 'exp' ? 15 : t.ship)) * mult : 0;
      S.subs = S.subs || [];
      subItems.forEach(c => S.subs.push({ sid: 'S' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), id: c.id, pack: c.pack, qty: c.qty, every: c.every, status: 'active', next: new Date(Date.now() + c.every * 864e5).toISOString() }));
      S.orders.unshift({ no: 'LC' + Date.now().toString().slice(-8), items: S.cart.map(c => ({ ...c })), total, pay: payL, eta, date: fmtDate(new Date()), status: co.pay === 'cod' ? 'Processing' : 'Paid', subs: subItems.length, pts });
      if (firstSub) (S.bonus = S.bonus || []).push({ k: 'firstSub', pts: BONUS.firstSub, at: Date.now() });
      const gift = myVouchers().find(v => v.rid === 'gift');
      if (gift) gift.used = Date.now();
      Object.assign(S.orders[0], { x2: mult > 1, bonus: firstSub ? BONUS.firstSub : 0, gift: !!gift });
      if (t.pts || t.shipV) { const v = (S.vouchers || []).find(x => x.vid === S.useV); if (v) v.used = Date.now(); }
      S.cart = []; S.coupon = null; S.useV = null; save();
      location.hash = '#/success';
    }, 1400);
  },
  pdEvery: el => { pd.every = +el.dataset.e || null; rerender(); },
  cSub: el => { const c = S.cart[+el.dataset.i], p = P(c.id);
    openSheet(`<h3>Subscribe &amp; Save <button class="icon-btn tap" data-act="closeSheet">${I.close}</button></h3>
      <p class="muted" style="margin-top:0">${p.short}: save 8% (10% with 2+ products). No fee, cancel anytime.</p>
      <button class="sopt tap ${c.every ? '' : 'on'}" data-act="cSubSet" data-i="${el.dataset.i}" data-e="0">One-time purchase${c.every ? '' : I.check}</button>
      ${SNS.cycles.map(d => `<button class="sopt tap ${c.every === d ? 'on' : ''}" data-act="cSubSet" data-i="${el.dataset.i}" data-e="${d}">Deliver every ${d} days${c.every === d ? I.check : ''}</button>`).join('')}`); },
  cSubSet: el => { const i = +el.dataset.i, c = S.cart[i], every = +el.dataset.e || null;
    const twin = S.cart.findIndex((x, j) => j !== i && x.id === c.id && x.pack === c.pack && (x.every || null) === every);
    if (twin > -1) { S.cart[twin].qty += c.qty; S.cart.splice(i, 1); } else c.every = every;
    save(); closeSheet(); rerender(); toast(every ? `Subscribe & Save: every ${every} days` : 'Changed to one-time purchase'); },
  useV: el => { S.useV = S.useV === el.dataset.v ? null : el.dataset.v; save(); rerender(); },
  redeem: el => { if (!S.user) return A.joinUp(); const r = RW(el.dataset.r), bal = ptsBal();
    if (r.kind === 'consult') { if (S.consultUsed || myVouchers().some(v => v.rid === 'consult')) return toast('You already have your first consultation');
      if (consultFree()) return A.bookConsult(); }
    if (bal < r.pts) return toast(`You need ${(r.pts - bal).toLocaleString()} more points`);
    openSheet(`<h3>Redeem reward <button class="icon-btn tap" data-act="closeSheet">${I.close}</button></h3>
      <div class="rw" style="margin:0 0 12px"><i>${I[r.ic]}</i><div><b>${r.name}</b><small>${r.note}</small></div></div>
      <div class="sum" style="padding:0;margin:0 0 14px"><div class="r"><span>Points used</span><span>${r.pts.toLocaleString()}</span></div><div class="r t"><span>Balance after</span><span>${(bal - r.pts).toLocaleString()} pts</span></div></div>
      <button class="btn btn-o btn-block tap" data-act="redeemOk" data-r="${r.id}">Redeem ${r.pts.toLocaleString()} points</button>`); },
  redeemOk: el => { const r = RW(el.dataset.r); if (ptsBal() < r.pts) return toast('Not enough points');
    S.ptsSpent = (S.ptsSpent || 0) + r.pts; (S.vouchers = S.vouchers || []).push({ vid: 'V' + Date.now().toString(36), rid: r.id, at: Date.now() });
    save(); closeSheet(); rerender(); toast(r.kind === 'off' || r.kind === 'ship' ? `${r.name} added. Use it in your cart` : r.kind === 'gift' ? 'Reward added to your next order' : 'Consultation voucher added. Tap Book to arrange it'); },
  bookConsult: () => { const msg = `Hi EFGEE Wellness, I'd like to book my first wellness consultation. Member ID: ${memberId()}`;
    openSheet(`<h3>Book your consultation <button class="icon-btn tap" data-act="closeSheet">${I.close}</button></h3>
      <p class="muted" style="margin-top:0">A 15–20 minute wellness consultation with a qualified, registered practitioner from our wellness partners, subject to availability. Our team will contact you to arrange a time.</p>
      <p class="muted" style="font-size:12px">Please don’t share health details in the chat. The practitioner will ask what they need during your session.</p>
      <a class="cl-send wa tap" href="${WA}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener" data-act="consultBooked">${I.wa} Request via WhatsApp</a>`); },
  consultBooked: () => { const v = myVouchers().find(x => x.rid === 'consult'); if (v) v.used = Date.now(); S.consultUsed = true; save(); setTimeout(() => { closeSheet(); rerender(); }, 300); },
  points: () => { location.hash = '#/member'; },
  subSkip: el => { const s = S.subs.find(x => x.sid === el.dataset.s); const d = new Date(s.next); d.setDate(d.getDate() + s.every); s.next = d.toISOString(); save(); rerender(); toast(`Skipped. Next delivery ${fmtDate(d, { day: 'numeric', month: 'short' })}`); },
  subPause: el => { S.subs.find(x => x.sid === el.dataset.s).status = 'paused'; save(); rerender(); toast('Subscription paused'); },
  subResume: el => { const s = S.subs.find(x => x.sid === el.dataset.s); s.status = 'active'; if (new Date(s.next) < new Date()) s.next = new Date(Date.now() + s.every * 864e5).toISOString(); save(); rerender(); toast('Subscription resumed'); },
  subCycle: el => { const s = S.subs.find(x => x.sid === el.dataset.s);
    openSheet(`<h3>Delivery cycle <button class="icon-btn tap" data-act="closeSheet">${I.close}</button></h3>${SNS.cycles.map(d => `<button class="sopt tap ${s.every === d ? 'on' : ''}" data-act="subCycleSet" data-s="${s.sid}" data-e="${d}">Every ${d} days${s.every === d ? I.check : ''}</button>`).join('')}`); },
  subCycleSet: el => { const s = S.subs.find(x => x.sid === el.dataset.s); s.every = +el.dataset.e; save(); closeSheet(); rerender(); toast(`Now delivered every ${s.every} days`); },
  subCancel: el => openSheet(`<h3>Cancel this subscription?</h3><p class="muted" style="margin-top:0">There’s no cancellation fee. You can subscribe again anytime. Would you rather skip or pause instead?</p>
    <button class="btn btn-o btn-block tap" data-act="subPause" data-s="${el.dataset.s}">Pause Instead</button>
    <button class="btn btn-ghost btn-block tap" style="margin-top:8px;color:var(--red)" data-act="subCancelOk" data-s="${el.dataset.s}">Yes, cancel</button>`),
  subCancelOk: el => { S.subs.find(x => x.sid === el.dataset.s).status = 'cancelled'; save(); closeSheet(); rerender(); toast('Subscription cancelled'); },
  auth: el => { authMode = el.dataset.m; rerender(); },
  doAuth: () => { const f = $('#authForm'), d = Object.fromEntries(new FormData(f)); let ok = true;
    const bad = (n, c) => { if (!f.elements[n]) return; f.elements[n].closest('.field').classList.toggle('bad', c); if (c) ok = false; };
    bad('name', authMode === 'reg' && !(d.name || '').trim()); bad('email', !d.email.trim()); bad('pw', (d.pw || '').length < 6);
    if (!ok) return;
    S.user = { name: (d.name || d.email.split('@')[0]).replace(/^\w/, c => c.toUpperCase()), email: d.email }; if (authMode === 'reg') (S.bonus = S.bonus || []).push({ k: 'signup', pts: BONUS.signup, at: Date.now() }); save(); rerender(); toast(authMode === 'reg' ? `Welcome! ${BONUS.signup} bonus points added. Use WELCOME5 for RM5 off` : 'Signed in successfully'); },
  social: () => { S.user = { name: 'Lipo-C User', email: 'demo' }; save(); rerender(); toast('Signed in successfully (demo)'); },
  logout: () => { S.user = null; save(); rerender(); toast('You have signed out'); },
  vouchers: () => openSheet(`<h3>My Vouchers <button class="icon-btn tap" data-act="closeSheet">${I.close}</button></h3>
    ${[['LIPOC10', '10% off', 'All products'], ['WELCOME5', 'RM5 off', 'No minimum spend']].map(v => `<div class="radio" style="cursor:default"><span class="mi-ic" style="color:var(--o-d)">${I.ticket}</span><span class="rb"><b>${v[1]}</b><span class="muted">${v[2]} · Code: ${v[0]}</span></span><button class="btn btn-line btn-sm tap" data-act="copyV" data-v="${v[0]}">Copy</button></div>`).join('')}`),
  copyV: async el => { try { await navigator.clipboard.writeText(el.dataset.v); } catch (e) {} toast(`Code ${el.dataset.v} copied`); },
  addrSheet: () => openSheet(`<h3>My Addresses <button class="icon-btn tap" data-act="closeSheet">${I.close}</button></h3>${S.addr ? `<div class="radio on"><span class="dot"></span><span class="rb"><b>${S.addr.name} · ${S.addr.phone}</b><span class="muted">${S.addr.line}, ${S.addr.post} ${S.addr.city}, ${S.addr.state}</span></span></div>` : '<p class="muted">No saved address yet. Your address will be saved at checkout.</p>'}`),
  lang: () => openSheet(`<h3>Language</h3><button class="sopt on" data-act="closeSheet">English ${I.check}</button><button class="sopt" data-act="langMs">Bahasa Melayu</button>`),
  langMs: () => { closeSheet(); toast('Bahasa Melayu version — coming soon'); },
  track: el => openSheet(`<h3>Track ${el.dataset.no} <button class="icon-btn tap" data-act="closeSheet">${I.close}</button></h3>
    ${[['Order received', true], ['Packed', true], ['Handed to courier', false], ['In transit', false], ['Delivered', false]].map(s => `<div style="display:flex;gap:12px;align-items:center;padding:10px 0"><span style="width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:${s[1] ? 'var(--green)' : 'var(--line)'};color:#fff">${s[1] ? I.check.replace(/18/g, '14') : ''}</span><b style="font-weight:${s[1] ? 700 : 500};color:${s[1] ? 'var(--ink)' : 'var(--ink-3)'}">${s[0]}</b></div>`).join('')}`),
};
function saveAddrDraft() { const f = $('#addrForm'); if (f) S.addr = Object.assign({}, S.addr, Object.fromEntries(new FormData(f))); save(); }

document.addEventListener('click', e => {
  const go = e.target.closest('[data-go]'); if (go) { location.hash = go.dataset.go; return; }
  const t = e.target.closest('[data-act]'); if (!t || !A[t.dataset.act]) return;
  e.preventDefault(); A[t.dataset.act](t, e);
});

/* ---------- search ---------- */
function renderSearch(q) {
  q = q.trim().toLowerCase();
  const res = $('#searchRes');
  if (!q) { res.innerHTML = `<div class="pad" style="padding-top:16px"><b style="font-size:13px">Popular searches</b><div style="display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 18px">${['vitamin c', 'glutathione', 'collagen', 'kids', 'honey', 'immunity'].map(s => `<button class="chip tap" data-act="sq" data-q="${s}">${s}</button>`).join('')}</div><b style="font-size:13px">Products</b></div>${PRODUCTS.map(sugRow).join('')}`; return; }
  const catName = p => (CATS.find(c => c.id === p.cat) || {}).l || '';
  const l = PRODUCTS.filter(p => (p.name + ' ' + p.short + ' ' + p.tagline + ' ' + catName(p) + ' ' + p.desc).toLowerCase().includes(q));
  res.innerHTML = l.length ? l.map(sugRow).join('') : `<div class="empty"><h3>No results for "${q.replace(/</g, '&lt;')}"</h3><p>Try "vitamin c" or "honey".</p></div>`;
}
const sugRow = p => `<a class="sug" href="#/p/${p.id}"><span class="si">${boxArt(p)}</span><span style="flex:1"><b>${p.name}</b><span class="price" style="font-size:13px">${RM(unitPrice(p, defPack(p)))}</span></span>${I.chev}</a>`;
A.sq = el => { $('#searchIn').value = el.dataset.q; renderSearch(el.dataset.q); };
$('#searchIn').addEventListener('input', e => renderSearch(e.target.value));
$('#searchRes').addEventListener('click', e => { if (e.target.closest('.sug')) A.closeSearch(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { A.closeSearch(); closeSheet(); } });

route();
})();
