import { ChevronRight } from 'lucide-react';
import { formatCurrency } from '@/utils/formatCurrency';

export default function QuickOrderBar({ count, total, onOpen }: { count: number; total: number; onOpen: () => void }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-outline bg-surface-container px-gutter-xl py-gutter-md shadow-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <span className="inline-flex h-[44px] min-w-[44px] items-center justify-center rounded-full bg-primary-container px-3 font-headline text-title-lg tabular-nums text-on-primary-container" aria-label={`${count} items`}>{count}</span>
          <div className="flex flex-col">
            <span className="font-body text-body-sm text-on-surface-variant">Your total</span>
            <span className="font-headline text-headline-md tabular-nums">{formatCurrency(total)}</span>
          </div>
        </div>
        <button type="button" onClick={onOpen} className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-primary px-6 py-2.5 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
          <span>View My Order</span><ChevronRight size={18} aria-hidden />
        </button>
      </div>
    </div>
  );
}