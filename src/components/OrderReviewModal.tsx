'use client';
import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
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
      <div className="relative flex max-h-[92vh] w-full max-w-lg flex-col rounded-xl border border-outline bg-surface-container shadow-2xl">
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-outline p-gutter-xl">
          <div>
            <h2 id="modal-order-title" className="font-headline text-headline-md">Your Order</h2>
            <p className="font-body text-body-sm text-on-surface-variant">Check your items, then send them on WhatsApp. No online payment needed.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-surface-container-low hover:bg-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"><X size={22} aria-hidden /></button>
        </header>

        <div className="flex flex-col gap-gutter-xl overflow-y-auto p-gutter-xl">
          <div className="flex flex-col">
            {cart.map(({ item, quantity }) => (
              <div key={item.id} className="flex flex-col gap-gutter-sm border-b border-outline py-gutter-md last:border-b-0">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-title text-title-md">{item.name}</span>
                  <span className="shrink-0 font-title text-title-md tabular-nums">{formatCurrency(item.priceZar * quantity)}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center rounded-md border border-outline-strong bg-surface">
                    <button type="button" onClick={() => onQty(item.id, quantity - 1)} aria-label={`Less ${item.name}`} className="inline-flex h-[48px] w-[48px] items-center justify-center text-primary hover:bg-surface-container-low"><Minus size={18} aria-hidden /></button>
                    <span className="min-w-[34px] text-center font-headline text-title-lg tabular-nums">{quantity}</span>
                    <button type="button" onClick={() => onQty(item.id, quantity + 1)} aria-label={`More ${item.name}`} className="inline-flex h-[48px] w-[48px] items-center justify-center text-primary hover:bg-surface-container-low"><Plus size={18} aria-hidden /></button>
                  </div>
                  <button type="button" onClick={() => onQty(item.id, 0)} className="inline-flex min-h-[48px] items-center gap-1.5 px-3 font-label text-label-lg text-error hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <Trash2 size={18} aria-hidden /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-md bg-surface-container-low p-gutter-lg">
            <span className="font-headline text-headline-md">Total</span>
            <span className="font-headline text-headline-md tabular-nums">{formatCurrency(total)}</span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-lg">When will you collect? (optional)</span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Pickup window">
              {PICKUPS.map((p) => (
                <button key={p} type="button" aria-pressed={pickup === p} onClick={() => setPickup(pickup === p ? '' : p)}
                  className={`min-h-[48px] rounded-full border px-4 py-2 font-label text-label-lg ${pickup === p ? 'border-primary bg-primary text-on-primary' : 'border-outline-strong bg-surface-container text-on-surface hover:bg-surface-container-low'}`}>{p}</button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="order-note-input" className="font-label text-label-lg">Anything extra? (optional)</label>
            <input id="order-note-input" type="text" value={note} maxLength={120} onChange={(e) => setNote(e.target.value)} placeholder="e.g., Extra serviettes or No ice"
              className="min-h-[48px] w-full rounded-md border border-outline-strong bg-surface-container px-3.5 py-2.5 font-body text-body-md placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
          </div>
        </div>

        <footer className="flex shrink-0 flex-col gap-gutter-sm border-t border-outline bg-surface p-gutter-xl">
          <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-3 font-label text-label-lg text-on-whatsapp hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp">
            <MessageCircle size={22} aria-hidden /><span>Send Order on WhatsApp · {formatCurrency(total)}</span>
          </a>
          <p className="text-center font-body text-body-sm text-on-surface-variant">WhatsApp will open with your order already written. Just press Send.</p>
          <button type="button" onClick={onClear} className="inline-flex min-h-[48px] items-center justify-center rounded-md px-4 py-2 font-label text-label-lg text-on-surface-variant underline hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Remove All</button>
        </footer>
      </div>
    </div>
  );
}