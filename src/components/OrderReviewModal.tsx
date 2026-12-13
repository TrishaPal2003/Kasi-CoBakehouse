'use client';
import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, X } from 'lucide-react';
import type { CartItem, ShopConfig } from '@/types/menu';
import { formatCurrency } from '@/utils/formatCurrency';
import { buildWhatsAppUrl, cartTotal } from '@/utils/whatsappBuilder';

const PICKUPS = ['In 10 mins', 'Tea Break (10:00)', 'Lunch (13:00)', 'Custom'];
interface Props { shop: ShopConfig; cart: CartItem[]; onQty: (id: string, n: number) => void; onClear: () => void; onClose: () => void }

export default function OrderReviewModal({ shop, cart, onQty, onClear, onClose }: Props) {
  const [pickup, setPickup] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  const total = cartTotal(cart);
  const pickupText = pickup === 'Custom' ? 'Custom (see note)' : pickup;
  const url = buildWhatsAppUrl(shop, cart, pickupText, note);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="modal-order-title">
      <div className="absolute inset-0 bg-on-surface/50" onClick={onClose} />
      <div className="relative flex max-h-[90vh] w-full max-w-lg flex-col rounded-xl border border-outline bg-surface-container shadow-2xl">
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-outline p-gutter-xl">
          <div>
            <h2 id="modal-order-title" className="font-headline text-headline-md">Review Your Order</h2>
            <p className="font-body text-body-sm text-on-surface-variant">Pre-fills your WhatsApp message — no payment needed online.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close order review" className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-surface-container-low hover:bg-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><X size={20} aria-hidden /></button>
        </header>

        <div className="flex flex-col gap-gutter-lg overflow-y-auto p-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            {cart.map(({ item, quantity }) => (
              <div key={item.id} className="flex items-center justify-between gap-3 border-b border-outline py-2 last:border-b-0">
                <div className="flex min-w-0 flex-col">
                  <span className="font-title text-title-md">{item.name}</span>
                  <span className="font-body text-body-sm tabular-nums text-on-surface-variant">{formatCurrency(item.priceZar)} each · {formatCurrency(item.priceZar * quantity)}</span>
                </div>
                <div className="inline-flex shrink-0 items-center rounded-md border border-outline-strong bg-surface">
                  <button type="button" onClick={() => onQty(item.id, quantity - 1)} aria-label={`Decrease ${item.name}`} className="inline-flex h-[44px] w-[44px] items-center justify-center text-primary hover:bg-surface-container-low"><Minus size={16} aria-hidden /></button>
                  <span className="min-w-[26px] text-center font-headline text-title-md tabular-nums">{quantity}</span>
                  <button type="button" onClick={() => onQty(item.id, quantity + 1)} aria-label={`Increase ${item.name}`} className="inline-flex h-[44px] w-[44px] items-center justify-center text-primary hover:bg-surface-container-low"><Plus size={16} aria-hidden /></button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-lg">Pickup Window (Optional)</span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Pickup window">
              {PICKUPS.map((p) => (
                <button key={p} type="button" aria-pressed={pickup === p} onClick={() => setPickup(pickup === p ? '' : p)}
                  className={`min-h-[44px] rounded-full border px-3.5 py-2 font-label text-label-sm ${pickup === p ? 'border-primary bg-primary text-on-primary' : 'border-outline-strong bg-surface-container text-on-surface hover:bg-surface-container-low'}`}>{p}</button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="order-note-input" className="font-label text-label-lg">Short Note (Optional)</label>
            <input id="order-note-input" type="text" value={note} maxLength={120} onChange={(e) => setNote(e.target.value)} placeholder="e.g., Extra serviettes or No ice"
              className="min-h-[44px] w-full rounded-md border border-outline-strong bg-surface-container px-3.5 py-2.5 font-body text-body-md placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
          </div>
        </div>

        <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-outline bg-surface p-gutter-xl">
          <button type="button" onClick={onClear} className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-outline-strong px-4 py-2 font-label text-label-lg hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Clear All</button>
          <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-2.5 font-label text-label-lg text-on-whatsapp hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp">
            <MessageCircle size={20} aria-hidden /><span>Send Order on WhatsApp · {formatCurrency(total)}</span>
          </a>
        </footer>
      </div>
    </div>
  );
}
