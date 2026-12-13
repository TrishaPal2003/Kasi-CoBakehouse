import type { ShopConfig } from '@/types/menu';

export default function Footer({ shop }: { shop: ShopConfig }) {
  return (
    <footer className="border-t border-outline bg-surface-container-low p-gutter-xl">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 sm:flex-row">
        <p className="font-body text-body-sm text-on-surface-variant">{shop.name} · Pre-order on WhatsApp, skip the break-time queue.</p>
        <p className="font-body text-body-sm text-on-surface-variant">
          Digital Menu by{' '}
          <a href={shop.attribution.url} target="_blank" rel="noopener noreferrer" className="font-medium underline hover:text-primary">{shop.attribution.label}</a>
        </p>
      </div>
    </footer>
  );
}
