'use client';
import { useEffect, useMemo, useState } from 'react';
import { ChevronRight, MessageCircle, Plus, SearchX } from 'lucide-react';
import { categories, menuItems, shopConfig } from '@/data/menu';
import type { CartItem, CategoryId } from '@/types/menu';
import Header from '@/components/Header';
import FilterBar from '@/components/FilterBar';
import MenuSection from '@/components/MenuSection';
import QuickOrderBar from '@/components/QuickOrderBar';
import OrderReviewModal from '@/components/OrderReviewModal';
import LocationSection from '@/components/LocationSection';
import Footer from '@/components/Footer';

// Static look-alike of a real button (not clickable) used in "How to order"
const chipBase =
  'pointer-events-none inline-flex select-none items-center justify-center gap-1.5 rounded-md px-3 py-1.5 font-label text-label-lg';

function HowToOrder() {
  return (
    <section aria-label="How to order" className="rounded-lg border border-outline bg-primary-container/40 p-gutter-lg">
      <h2 className="mb-gutter-md font-title text-title-lg text-on-primary-container">How to order</h2>
      <ol className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-3">
        <li className="flex items-start gap-gutter-md">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-headline text-title-md text-on-primary" aria-hidden>1</span>
          <span className="flex flex-wrap items-center gap-1.5 font-body text-body-md text-on-surface">
            Tap
            <span className={`${chipBase} bg-primary text-on-primary`}><Plus size={16} aria-hidden />Add</span>
            on the food you want
          </span>
        </li>
        <li className="flex items-start gap-gutter-md">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-headline text-title-md text-on-primary" aria-hidden>2</span>
          <span className="flex flex-wrap items-center gap-1.5 font-body text-body-md text-on-surface">
            Then tap
            <span className={`${chipBase} bg-primary text-on-primary`}>View My Order<ChevronRight size={16} aria-hidden /></span>
          </span>
        </li>
        <li className="flex items-start gap-gutter-md">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-headline text-title-md text-on-primary" aria-hidden>3</span>
          <span className="flex flex-wrap items-center gap-1.5 font-body text-body-md text-on-surface">
            Press
            <span className={`${chipBase} bg-whatsapp text-on-whatsapp`}><MessageCircle size={16} aria-hidden />Send Order on WhatsApp</span>
          </span>
        </li>
      </ol>
    </section>
  );
}

export default function Home() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryId>('all');
  const [qty, setQty] = useState<Record<string, number>>({});
  const [reviewOpen, setReviewOpen] = useState(false);

  const setItemQty = (id: string, n: number) =>
    setQty((p) => { const next = { ...p }; if (n <= 0) delete next[id]; else next[id] = n; return next; });

  const cart: CartItem[] = useMemo(
    () => menuItems.filter((i) => qty[i.id] > 0).map((item) => ({ item, quantity: qty[item.id] })), [qty]);
  const count = cart.reduce((s, c) => s + c.quantity, 0);
  const total = cart.reduce((s, c) => s + c.quantity * c.item.priceZar, 0);
  useEffect(() => { if (count === 0) setReviewOpen(false); }, [count]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menuItems.filter((i) => {
      if (category === 'under-20' && i.priceZar > 20) return false;
      if (category !== 'all' && category !== 'under-20' && i.category !== category) return false;
      return !q || i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q);
    });
  }, [query, category]);

  const reset = () => { setQuery(''); setCategory('all'); };
  const heading = category === 'all' ? 'All Menu Items' : categories.find((c) => c.id === category)?.label ?? '';

  return (
    <div className={`flex min-h-screen flex-col ${count > 0 ? 'pb-28' : ''}`}>
      <Header shop={shopConfig} />
      <FilterBar categories={categories} active={category} onCategory={setCategory} query={query} onQuery={setQuery} />
      <main className="flex-1 px-gutter-xl py-section">
        <div className="mx-auto flex max-w-6xl flex-col gap-section">
          {count === 0 && <HowToOrder />}

          <div className="flex items-center justify-between gap-4">
            <h2 className="font-headline text-headline-lg">{heading}</h2>
            <span className="font-body text-body-md tabular-nums text-on-surface-variant" aria-live="polite">
              {visible.length} {visible.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          {visible.length > 0 ? (
            <MenuSection items={visible} qty={qty} onQty={setItemQty} />
          ) : (
            <div className="flex flex-col items-center gap-gutter-md rounded-lg border border-outline bg-surface-container p-section text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-container-low text-on-surface-variant"><SearchX size={24} aria-hidden /></div>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-lg">We could not find that item</h3>
                <p className="font-body text-body-md text-on-surface-variant">Try a different word, or show the full menu.</p>
              </div>
              <button onClick={reset} className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-primary px-6 py-2.5 font-label text-label-lg text-on-primary hover:bg-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Show All Items</button>
            </div>
          )}
          <LocationSection shop={shopConfig} />
        </div>
      </main>
      <Footer shop={shopConfig} />
      {count > 0 && <QuickOrderBar count={count} total={total} onOpen={() => setReviewOpen(true)} />}
      {reviewOpen && count > 0 && (
        <OrderReviewModal shop={shopConfig} cart={cart} onQty={setItemQty} onClear={() => { setQty({}); setReviewOpen(false); }} onClose={() => setReviewOpen(false)} />
      )}
    </div>
  );
}