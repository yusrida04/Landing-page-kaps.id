export type ProductCategory = 'KeyCap' | 'MousePad';
export type KeyboardTheme = 'white' | 'black';
export type MousepadSizeKey = '30x25' | '40x30' | '80x30' | '90x40';
export type ContactChannel = 'whatsapp' | 'gmail';

export interface AnglePhotos {
  c: string; // Tengah (wajib)
  l?: string; // Dari kiri
  r?: string; // Dari kanan
  u?: string; // Dari atas
  d?: string; // Dari bawah
}

export interface HeroFloatingKeycap {
  id: string;
  name: string;
  positionClass: string;
  angles: AnglePhotos;
}

export interface CatalogItem {
  id: string;
  category: ProductCategory;
  name: string;
  price: string;
  image: string; // URL Cloudinary
}

export interface SpecSlide {
  category: ProductCategory;
  image: string; // URL Cloudinary
  points: {
    label: string;
    value: string;
  }[];
}

export interface MarketplaceCard {
  id: 'shopee' | 'tokopedia' | 'blibli' | 'lazada';
  name: string;
  url: string;
  previewImage: string; // URL Cloudinary
  frameColor: string;
  rotateClass: string;
}