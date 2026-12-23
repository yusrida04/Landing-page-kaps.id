import type {
  HeroFloatingKeycap,
  CatalogItem,
  SpecSlide,
  MarketplaceCard,
} from '../types/kaps';

// Helper otomatis optimasi format & kualitas dari Cloudinary
export const cld = (url: string) =>
  url.includes('/upload/')
    ? url.replace('/upload/', '/upload/f_auto,q_auto/')
    : url;

export const HERO_KEYCAPS: HeroFloatingKeycap[] = [
  {
    id: 'hk-1',
    name: 'Pika Chibi R1',
    positionClass: 'top-4 left-[14%] -rotate-12',
    angles: {
      c: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg'),
      l: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg'),
      r: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg'),
      u: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg'),
      d: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg'),
    },
  },
  {
    id: 'hk-2',
    name: 'Cyber Cat R1',
    positionClass: 'top-4 right-[14%] rotate-12',
    angles: { c: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  },
  {
    id: 'hk-3',
    name: 'Matcha Bear R1',
    positionClass: 'top-28 left-[6%] -rotate-6',
    angles: { c: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  },
  {
    id: 'hk-4',
    name: 'Sakura Mochi R1',
    positionClass: 'top-28 right-[6%] rotate-6',
    angles: { c: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  },
  {
    id: 'hk-5',
    name: 'Pixel Toast R1',
    positionClass: 'bottom-20 left-[6%] -rotate-12',
    angles: { c: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  },
  {
    id: 'hk-6',
    name: 'Cloud Bunny R1',
    positionClass: 'bottom-20 right-[6%] rotate-12',
    angles: { c: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  },
  {
    id: 'hk-7',
    name: 'Retro Gameboy R1',
    positionClass: 'bottom-2 left-[16%] -rotate-6',
    angles: { c: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  },
  {
    id: 'hk-8',
    name: 'Starlight Purin R1',
    positionClass: 'bottom-2 right-[16%] rotate-6',
    angles: { c: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  // 7 Produk KeyCap (1 tengah + 6 samping kiri/kanan)
  { id: 'kc-1', category: 'KeyCap', name: 'Cozy Pika Artisan R1', price: 'Rp 185.000', image: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  { id: 'kc-2', category: 'KeyCap', name: 'Matcha Froggy Esc', price: 'Rp 175.000', image: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  { id: 'kc-3', category: 'KeyCap', name: 'Pastel Bento Enter', price: 'Rp 240.000', image: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  { id: 'kc-4', category: 'KeyCap', name: 'Sakura Kitty Spacebar', price: 'Rp 295.000', image: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  { id: 'kc-5', category: 'KeyCap', name: 'Pixel Heart WASD Set', price: 'Rp 320.000', image: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  { id: 'kc-6', category: 'KeyCap', name: 'Mochi Duck R1', price: 'Rp 165.000', image: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  { id: 'kc-7', category: 'KeyCap', name: 'Starry Boba R1', price: 'Rp 180.000', image: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },

  // 7 Produk MousePad
  { id: 'mp-1', category: 'MousePad', name: 'Cozy Pixel Cafe Deskmat', price: 'Rp 210.000', image: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  { id: 'mp-2', category: 'MousePad', name: 'Midnight Synthwave Mat', price: 'Rp 225.000', image: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  { id: 'mp-3', category: 'MousePad', name: 'Pastel Cloud Minimal Mat', price: 'Rp 195.000', image: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  { id: 'mp-4', category: 'MousePad', name: 'Cherry Blossom Switch Mat', price: 'Rp 215.000', image: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  { id: 'mp-5', category: 'MousePad', name: 'Retro Arcade Grid Mat', price: 'Rp 220.000', image: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  { id: 'mp-6', category: 'MousePad', name: 'Botanical Desk Pairing', price: 'Rp 205.000', image: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
  { id: 'mp-7', category: 'MousePad', name: 'Monochrome Blueprint Mat', price: 'Rp 210.000', image: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg') },
];

export const SPEC_SLIDES: SpecSlide[] = [
  {
    category: 'KeyCap',
    image: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg'),
    points: [
      { label: 'Profile', value: 'Cherry / R1 (Esc)' },
      { label: 'Material', value: 'Crystal Clear Epoxy Resin' },
      { label: 'Stem Compatibility', value: 'MX-Style (Cherry, Gateron, Outemu, Kailh)' },
      { label: 'Dimensions', value: '18mm × 18mm × 10mm' },
      { label: 'Finishing', value: 'Hand-sanded 5000 grit & High-gloss polish' },
      { label: 'Casting Method', value: 'Pressure-pot cured (low-bubble QC)' },
      { label: 'Production', value: '7-14 Hari Kerja (Numbered Batch)' },
    ],
  },
  {
    category: 'MousePad',
    image: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg'),
    points: [
      { label: 'Surface', value: 'Micro-weave Smooth Control Cloth' },
      { label: 'Base', value: '4mm Anti-slip Natural Rubber' },
      { label: 'Edges', value: 'Low-profile Precision Stitched Edge' },
      { label: 'Sizes', value: '30×25cm, 40×30cm, 80×30cm, 90×40cm' },
      { label: 'Print Tech', value: 'High-definition Sublimation Ink' },
      { label: 'Durability', value: 'Water-resistant & Washable Surface' },
      { label: 'Production', value: '5-7 Hari Kerja (Custom / Ready Batch)' },
    ],
  },
];

export const MARKETPLACE_CARDS: MarketplaceCard[] = [
  {
    id: 'shopee',
    name: 'Shopee',
    url: 'https://shopee.co.id/',
    previewImage: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg'),
    frameColor: '#FF6B2B', // Orange Shopee
    rotateClass: '-rotate-6',
  },
  {
    id: 'tokopedia',
    name: 'Tokopedia',
    url: 'https://www.tokopedia.com/',
    previewImage: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg'),
    frameColor: '#22C55E', // Hijau Tokopedia
    rotateClass: '-rotate-2',
  },
  {
    id: 'blibli',
    name: 'Blibli',
    url: 'https://www.blibli.com/',
    previewImage: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg'),
    frameColor: '#3B82F6', // Biru Blibli
    rotateClass: 'rotate-3',
  },
  {
    id: 'lazada',
    name: 'Lazada',
    url: 'https://www.lazada.co.id/',
    previewImage: cld('https://res.cloudinary.com/demo/image/upload/sample.jpg'),
    frameColor: '#8B5CF6', // Ungu Lazada
    rotateClass: 'rotate-6',
  },
];