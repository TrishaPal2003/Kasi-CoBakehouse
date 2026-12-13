import { QRCodeSVG } from 'qrcode.react';
import { shopConfig } from '@/data/menu';

export const metadata = { title: 'Counter QR Poster', robots: { index: false } };

export default function QrPoster() {
  const target = `${shopConfig.siteUrl.replace(/\/$/, '')}/?src=qr_counter`;
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white p-8 text-center">
      <h1 className="max-w-xl text-4xl font-extrabold leading-tight">Skip the Queue — Scan to View Our Menu &amp; Pre-Order on WhatsApp</h1>
      <div className="my-8 rounded-2xl border-4 border-on-surface p-4">
        <QRCodeSVG value={target} size={320} level="M" marginSize={2} />
      </div>
      <p className="text-2xl font-bold">{shopConfig.name}</p>
      <p className="mt-1 text-on-surface-variant">{target.replace('https://', '')}</p>
      <p className="no-print mt-8 text-sm text-on-surface-variant">Press Ctrl+P (Cmd+P on Mac) to print.</p>
    </main>
  );
}
