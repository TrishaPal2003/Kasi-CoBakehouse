export type CategoryId = 'all' | 'under-20' | 'combos' | 'pastries' | 'sweets' | 'drinks' | 'share-packs';
export type ItemBadge = 'Popular' | 'Fresh Daily' | 'Web Special' | 'Best Value';

export interface OperatingHour {
  longLabel: string; // e.g. "Monday – Friday"
  days: string;
  open: string;  // "06:00"
  close: string; // "18:00"
  dayIndices: number[]; // 0 = Sunday ... 6 = Saturday
}

export interface ShopConfig {
  name: string;
  tagline: string;
  whatsappNumber: string; // "27820000000"
  phoneNumber: string;
  address: string;
  landmarkNote: string;
  googleMapsUrl: string;
  timezone: string;
  hours: OperatingHour[];
  siteUrl: string; // deployed root URL, used for QR + metadata
  attribution: { label: string; url: string };
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  priceZar: number;
  category: Exclude<CategoryId, 'all' | 'under-20'>;
  badge?: ItemBadge;
  isAvailable: boolean;
  imageUrl?: string;
}

export interface CartItem { item: MenuItem; quantity: number }
