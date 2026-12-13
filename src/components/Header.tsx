'use client';
import { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import type { ShopConfig } from '@/types/menu';
import { getShopStatus, type ShopStatus } from '@/utils/shopStatus';

export default function Header({ shop }: { shop: ShopConfig }) {
  const [status, setStatus] = useState<ShopStatus | null>(null);
  useEffect(() => {
    const tick = () => setStatus(getShopStatus(shop.hours, shop.timezone));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [shop.hours, shop.timezone]);

  const pill = !status ? 'bg-surface-container-low text-on-surface-variant'
    : status.isOpen ? 'bg-whatsapp-container text-on-whatsapp-container' : 'bg-primary-container text-on-primary-container';
  const dot = !status ? 'bg-outline-strong' : status.isOpen ? 'bg-whatsapp' : 'bg-warning';

  return (
    <header className="border-b border-outline bg-surface-container p-gutter-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-gutter-lg md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <h1 className="text-balance font-display text-display-lg-mobile tracking-tight md:text-display-lg">{shop.name}</h1>
            <span className={`inline-flex min-h-[36px] items-center gap-2 rounded-full px-3.5 py-1.5 ${pill}`} aria-live="polite">
              <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dot}`} aria-hidden />
              <span className="font-label text-label-sm tabular-nums">{status ? status.label : 'Checking hours…'}</span>
            </span>
          </div>
          <p className="max-w-prose text-pretty font-body text-body-md text-on-surface-variant">{shop.tagline}</p>
          {/* <span className="font-body text-body-sm tabular-nums text-on-surface-variant">
            {shop.hours.map((h) => `${h.days} ${h.open}–${h.close}`).join(' · ')} · Sun Closed
          </span> */}
        </div>
        <div className="flex shrink-0 items-center gap-gutter-sm">
          <a href={`tel:${shop.phoneNumber.replace(/\s/g, '')}`} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-outline-strong bg-surface-container px-5 py-2.5 text-on-surface transition-colors duration-state-change hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <Phone size={16} className="text-primary" aria-hidden /><span className="font-label text-label-lg">Call Shop</span>
          </a>
          <a href={`https://wa.me/${shop.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-whatsapp px-5 py-2.5 text-on-whatsapp hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp">
            <MessageCircle size={16} aria-hidden /><span className="font-label text-label-lg">Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
