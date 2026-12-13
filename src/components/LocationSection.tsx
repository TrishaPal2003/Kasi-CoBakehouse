import { MapPin, Navigation } from 'lucide-react';
import type { ShopConfig } from '@/types/menu';

export default function LocationSection({ shop }: { shop: ShopConfig }) {
  return (
    <section id="location" aria-labelledby="location-heading" className="border-t border-outline pt-gutter-xl">
      <article className="grid grid-cols-1 items-center gap-gutter-xl rounded-lg border border-outline bg-surface-container p-gutter-xl md:grid-cols-2">
        <div className="flex flex-col gap-gutter-md">
          <header className="flex flex-col gap-1">
            <h2 id="location-heading" className="font-headline text-headline-md">Find Us &amp; Opening Hours</h2>
            <p className="text-pretty font-body text-body-md text-on-surface-variant">{shop.address}</p>
          </header>
          <div className="flex items-start gap-gutter-sm rounded-md bg-surface-container-low p-gutter-md">
            <MapPin size={20} className="mt-0.5 shrink-0 text-primary" aria-hidden />
            <p className="text-pretty font-body text-body-sm">{shop.landmarkNote}</p>
          </div>
          <div>
            <a href={shop.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-outline-strong bg-surface-container px-5 py-2.5 font-label text-label-lg transition-colors duration-state-change hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <Navigation size={16} className="text-primary" aria-hidden /><span>Get Directions</span>
            </a>
          </div>
        </div>
        <dl className="flex flex-col gap-3 rounded-md border border-outline bg-surface p-gutter-lg font-body text-body-md">
          {shop.hours.map((h) => (
            <div key={h.longLabel} className="flex justify-between gap-4 border-b border-outline pb-2">
              <dt className="text-on-surface-variant">{h.longLabel}</dt>
              <dd className="font-medium tabular-nums">{h.open} – {h.close}</dd>
            </div>
          ))}
          <div className="flex justify-between gap-4">
            <dt className="text-on-surface-variant">Sunday &amp; Public Holidays</dt>
            <dd className="font-medium text-on-surface-variant">Closed</dd>
          </div>
        </dl>
      </article>
    </section>
  );
}
