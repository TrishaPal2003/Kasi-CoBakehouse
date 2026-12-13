import Image from 'next/image';
import {
  Cake, CakeSlice, Candy, Citrus, Cookie, Croissant, CupSoda, Donut, Gift, GlassWater,
  Milk, Minus, Package, Pizza, Plus, Sandwich, UtensilsCrossed, type LucideIcon,
} from 'lucide-react';
import type { MenuItem } from '@/types/menu';
import { formatCurrency } from '@/utils/formatCurrency';

// Per-item icons (keyed by item id in src/data/menu.ts)
const itemIcons: Record<string, LucideIcon> = {
  'combo-pie': Pizza,
  'combo-vetkoek': Sandwich,
  'combo-sausage': Croissant,
  'pastry-doughnut': Donut,
  'pastry-koeksisters': Cookie,
  'pastry-peppermint': CakeSlice,
  'pastry-muffin': Cake,
  'sweet-coconut': Candy,
  'sweet-fudge': Cookie,
  'sweet-milktart': Milk,
  'drink-fizzy': CupSoda,
  'drink-water': GlassWater,
  'drink-juice': Citrus,
  'share-sweets': Gift,
  'share-pastry': Package,
};

// Fallback by category, so a new item added later still gets an icon
const categoryIcons: Record<MenuItem['category'], LucideIcon> = {
  combos: Sandwich,
  pastries: Cake,
  sweets: Candy,
  drinks: CupSoda,
  'share-packs': Gift,
};

export default function MenuItemCard({ item, quantity, onQty }: { item: MenuItem; quantity: number; onQty: (n: number) => void }) {
  const active = quantity > 0;
  const Icon = itemIcons[item.id] ?? categoryIcons[item.category] ?? UtensilsCrossed;

  return (
    <article className={`flex h-full flex-col justify-between gap-gutter-md rounded-lg p-gutter-lg transition-colors duration-state-change ${item.isAvailable ? 'bg-surface-container' : 'bg-surface-container-low'} ${active ? 'border-2 border-primary' : 'border border-outline'}`}>
      <header className="flex gap-gutter-md">
        {item.imageUrl ? (
          <Image src={item.imageUrl} alt="" width={56} height={56} loading="lazy" className="h-14 w-14 shrink-0 rounded-md object-cover" />
        ) : (
          <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-md ${item.isAvailable ? 'bg-primary-container text-on-primary-container' : 'bg-outline text-on-surface-variant'}`} aria-hidden>
            <Icon size={28} strokeWidth={1.75} />
          </div>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-balance font-title text-title-lg">{item.name}</h3>
            {!item.isAvailable ? (
              <span className="inline-flex shrink-0 items-center rounded-full border border-outline-strong bg-surface-container px-2.5 py-0.5 font-label text-label-sm">Sold Out</span>
            ) : item.badge ? (
              <span className="inline-flex shrink-0 items-center rounded-full bg-primary-container px-2.5 py-0.5 font-label text-label-sm text-on-primary-container">{item.badge}</span>
            ) : null}
          </div>
          <p className="line-clamp-2 text-pretty font-body text-body-sm text-on-surface-variant">{item.description}</p>
        </div>
      </header>
      <footer className="flex items-center justify-between gap-2 border-t border-outline pt-2">
        <span className="font-headline text-headline-md tabular-nums">{formatCurrency(item.priceZar)}</span>
        {!item.isAvailable ? (
          <button type="button" disabled className="inline-flex min-h-[44px] cursor-not-allowed items-center justify-center rounded-md border border-outline bg-surface-container px-4 py-2 font-label text-label-lg text-on-surface-variant">Sold Out</button>
        ) : !active ? (
          <button type="button" onClick={() => onQty(1)} className="inline-flex min-h-[44px] min-w-[88px] items-center justify-center gap-1.5 rounded-md bg-primary px-4 py-2 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <Plus size={16} aria-hidden /><span>Add</span>
          </button>
        ) : (
          <div className="inline-flex items-center overflow-hidden rounded-md border border-primary bg-surface-container">
            <button type="button" onClick={() => onQty(quantity - 1)} aria-label={`Decrease ${item.name}`} className="inline-flex h-[44px] w-[44px] items-center justify-center text-primary hover:bg-primary-container/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><Minus size={16} aria-hidden /></button>
            <span className="min-w-[28px] text-center font-headline text-title-md tabular-nums">{quantity}</span>
            <button type="button" onClick={() => onQty(quantity + 1)} aria-label={`Increase ${item.name}`} className="inline-flex h-[44px] w-[44px] items-center justify-center text-primary hover:bg-primary-container/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><Plus size={16} aria-hidden /></button>
          </div>
        )}
      </footer>
    </article>
  );
}