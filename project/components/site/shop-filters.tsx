'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export type FilterState = {
  occasion?: string;
  color?: string;
  minPrice?: string;
  maxPrice?: string;
  tag?: string;
  sort?: string;
};

const OCCASIONS = ['Wedding', 'Festive', 'Party', 'Daily Wear', 'Office', 'Gift', 'Date Night', 'Travel'];
const COLORS = ['Gold', 'Silver', 'Black', 'White', 'Ivory', 'Red', 'Green', 'Pink', 'Brown', 'Beige'];
const PRICE_BANDS = [
  { label: 'Under ₹1,000', min: '', max: '999' },
  { label: '₹1,000 – ₹2,000', min: '1000', max: '2000' },
  { label: '₹2,000 – ₹3,000', min: '2000', max: '3000' },
  { label: 'Above ₹3,000', min: '3000', max: '' },
];

const SORTS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rated' },
];

export function ShopFilters({ total }: { total: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileOpen, setMobileOpen] = useState(false);

  const current = {
    occasion: searchParams.get('occasion') || '',
    color: searchParams.get('color') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    tag: searchParams.get('tag') || '',
    sort: searchParams.get('sort') || 'popular',
  };

  const update = (patch: Partial<FilterState>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(patch).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });
    params.delete('page');
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const clearAll = () => {
    const params = new URLSearchParams();
    if (searchParams.get('q')) params.set('q', searchParams.get('q')!);
    if (searchParams.get('collection')) params.set('collection', searchParams.get('collection')!);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const activeCount =
    (current.occasion ? 1 : 0) + (current.color ? 1 : 0) + (current.minPrice || current.maxPrice ? 1 : 0) + (current.tag ? 1 : 0);

  const panel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">Filters {activeCount > 0 && `(${activeCount})`}</p>
        {activeCount > 0 && (
          <button onClick={clearAll} className="text-xs text-primary hover:underline">
            Clear all
          </button>
        )}
      </div>

      <FilterGroup label="Availability">
        {[
          { value: 'new', label: 'New Arrivals' },
          { value: 'bestseller', label: 'Bestsellers' },
          { value: 'offers', label: 'On Offer' },
        ].map((t) => (
          <Chip key={t.value} active={current.tag === t.value} onClick={() => update({ tag: current.tag === t.value ? '' : t.value })}>
            {t.label}
          </Chip>
        ))}
      </FilterGroup>

      <FilterGroup label="Price">
        <div className="flex flex-wrap gap-2">
          {PRICE_BANDS.map((b) => {
            const active = current.minPrice === b.min && current.maxPrice === b.max;
            return (
              <Chip
                key={b.label}
                active={active}
                onClick={() => update(active ? { minPrice: '', maxPrice: '' } : { minPrice: b.min, maxPrice: b.max })}
              >
                {b.label}
              </Chip>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup label="Occasion">
        <div className="flex flex-wrap gap-2">
          {OCCASIONS.map((o) => (
            <Chip key={o} active={current.occasion === o} onClick={() => update({ occasion: current.occasion === o ? '' : o })}>
              {o}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="Colour">
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <Chip key={c} active={current.color === c} onClick={() => update({ color: current.color === c ? '' : c })}>
              {c}
            </Chip>
          ))}
        </div>
      </FilterGroup>
    </div>
  );

  return (
    <>
      {/* Toolbar */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters {activeCount > 0 && `(${activeCount})`}
        </button>
        <p className="hidden text-sm text-muted-foreground lg:block">{total} products</p>
        <select
          value={current.sort}
          onChange={(e) => update({ sort: e.target.value })}
          className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          aria-label="Sort products"
        >
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:block">{panel}</div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 max-h-[75vh] overflow-y-auto rounded-t-xl bg-background p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-serif text-lg">Refine</p>
              <button onClick={() => setMobileOpen(false)} aria-label="Close filters">
                <X className="h-5 w-5" />
              </button>
            </div>
            {panel}
            <button
              onClick={() => setMobileOpen(false)}
              className="mt-6 w-full rounded-md bg-primary py-3 text-sm font-medium text-primary-foreground"
            >
              Show {total} products
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
      {children}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-full border px-3 py-1.5 text-xs transition-colors',
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border text-foreground/80 hover:border-primary hover:text-primary'
      )}
    >
      {children}
    </button>
  );
}
