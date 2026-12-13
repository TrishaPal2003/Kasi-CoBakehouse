'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import type { CategoryId } from '@/types/menu';

interface Props {
  categories: { id: CategoryId; label: string }[];
  active: CategoryId; onCategory: (c: CategoryId) => void;
  query: string; onQuery: (q: string) => void;
}

export default function FilterBar({ categories, active, onCategory, query, onQuery }: Props) {
  const navRef = useRef<HTMLElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false });

  const update = useCallback(() => {
    const el = navRef.current;
    if (!el) return;
    setEdges({
      left: el.scrollLeft > 4,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    update();
    el.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    document.fonts?.ready.then(update);
    return () => {
      el.removeEventListener('scroll', update);
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [update]);

  const scrollByDir = (dir: -1 | 1) => {
    const el = navRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: 'smooth' });
  };

  // Show arrows only when the pills actually overflow the screen
  const overflowing = edges.left || edges.right;
  const arrowClass =
    'inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border border-outline-strong bg-surface-container text-on-surface transition-colors duration-state-change hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-surface-container';

  return (
    <div className="sticky top-0 z-20 border-b border-outline bg-surface/95 px-gutter-xl py-gutter-md backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-gutter-md lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-gutter-sm lg:flex-1">
          {overflowing && (
            <button type="button" onClick={() => scrollByDir(-1)} disabled={!edges.left} aria-label="Scroll categories left" className={arrowClass}>
              <ChevronLeft size={20} aria-hidden />
            </button>
          )}
          <nav ref={navRef} aria-label="Menu categories" className="no-scrollbar flex min-w-0 flex-1 items-center gap-gutter-sm overflow-x-auto">
            {categories.map((c) => (
              <button
                key={c.id} type="button" aria-pressed={active === c.id} onClick={() => onCategory(c.id)}
                className={`inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-full border px-4 py-2 font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  active === c.id ? 'border-primary bg-primary text-on-primary' : 'border-outline-strong bg-surface-container text-on-surface hover:bg-surface-container-low'}`}
              >
                {c.label}
              </button>
            ))}
          </nav>
          {overflowing && (
            <button type="button" onClick={() => scrollByDir(1)} disabled={!edges.right} aria-label="Scroll categories right" className={arrowClass}>
              <ChevronRight size={20} aria-hidden />
            </button>
          )}
        </div>

        <form role="search" onSubmit={(e) => e.preventDefault()} className="relative flex w-full shrink-0 items-center lg:w-80">
          <Search size={20} className="pointer-events-none absolute left-3.5 text-on-surface-variant" aria-hidden />
          <input
            type="search" value={query} onChange={(e) => onQuery(e.target.value)} aria-label="Search menu items" placeholder="Search pies, vetkoek, sweets..."
            className="min-h-[44px] w-full rounded-md border border-outline-strong bg-surface-container py-2.5 pl-11 pr-11 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button type="button" onClick={() => onQuery('')} aria-label="Clear search" className="absolute right-0 inline-flex h-[44px] w-[44px] items-center justify-center rounded-md text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <X size={16} aria-hidden />
            </button>
          )}
        </form>
      </div>
    </div>
  );
}