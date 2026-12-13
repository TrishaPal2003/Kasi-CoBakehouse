import type { MenuItem } from '@/types/menu';
import MenuItemCard from './MenuItemCard';

interface Props { items: MenuItem[]; qty: Record<string, number>; onQty: (id: string, n: number) => void }

export default function MenuSection({ items, qty, onQty }: Props) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-gutter-xl sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => <MenuItemCard key={i.id} item={i} quantity={qty[i.id] ?? 0} onQty={(n) => onQty(i.id, n)} />)}
    </div>
  );
}
