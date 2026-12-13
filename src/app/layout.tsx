import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Be_Vietnam_Pro } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { shopConfig } from '@/data/menu';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-jakarta', display: 'swap' });
const vietnam = Be_Vietnam_Pro({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-vietnam', display: 'swap' });
const title = `${shopConfig.name} — Digital Menu & Quick Order`;
const description = 'Browse the menu and pre-order on WhatsApp. Skip the break-time queue.';

export const metadata: Metadata = {
  metadataBase: new URL(shopConfig.siteUrl),
  title, description,
  openGraph: { title, description, url: '/', siteName: shopConfig.name, locale: 'en_ZA', type: 'website' },
  twitter: { card: 'summary', title, description },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#FAF7F2' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${jakarta.variable} ${vietnam.variable}`}>
      <body className="bg-surface font-body text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
