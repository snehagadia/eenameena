'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, TrendingUp, Package } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { searchProducts, type ProductWithCategory } from '@/lib/products';
import { formatINR } from '@/lib/format';

const POPULAR = ['jhumkas', 'kundan necklace', 'handbag', 'pearl', 'perfume', 'wedding jewellery'];

// Common misspellings mapped to catalogue terms
const TYPO_MAP: Record<string, string> = {
  earing: 'earrings', earings: 'earrings', erings: 'earrings',
  handbeg: 'handbag', hangbag: 'handbag', hadbag: 'handbag',
  neklace: 'necklace', neckles: 'necklace', neckalce: 'necklace',
  jumka: 'jhumka', jhumaka: 'jhumka', jhumkas: 'jhumka',
  braclet: 'bracelet', bracelct: 'bracelet',
  purfume: 'perfume', parfume: 'perfume', perfum: 'perfume',
  sunGlass: 'sunglasses',
};

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [term, setTerm] = useState('');
  const [results, setResults] = useState<ProductWithCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      try {
        setRecent(JSON.parse(localStorage.getItem('em-recent-searches') || '[]'));
      } catch { /* ignore */ }
    }
  }, [open]);

  useEffect(() => {
    clearTimeout(debounceRef.current);
    if (!term.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    debounceRef.current = setTimeout(async () => {
      const corrected = TYPO_MAP[term.trim().toLowerCase()] || term.trim();
      const found = await searchProducts(corrected, 6);
      setResults(found);
      setLoading(false);
    }, 250);
    return () => clearTimeout(debounceRef.current);
  }, [term]);

  const saveRecent = (q: string) => {
    const next = [q, ...recent.filter((r) => r !== q)].slice(0, 5);
    setRecent(next);
    localStorage.setItem('em-recent-searches', JSON.stringify(next));
  };

  const goToResults = (q: string) => {
    if (!q.trim()) return;
    saveRecent(q.trim());
    onOpenChange(false);
    router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[8%] max-h-[80vh] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-xl">
        <DialogTitle className="sr-only">Search products</DialogTitle>
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && goToResults(term)}
            placeholder="Search jewellery, handbags, perfumes..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          {term && (
            <button onClick={() => setTerm('')} aria-label="Clear search">
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          )}
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4">
          {!term.trim() && (
            <div className="space-y-5">
              {recent.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Recent</p>
                  <div className="flex flex-wrap gap-2">
                    {recent.map((r) => (
                      <button key={r} onClick={() => goToResults(r)} className="rounded-full border border-border px-3 py-1.5 text-xs transition-colors hover:border-primary hover:text-primary">
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  <TrendingUp className="h-3.5 w-3.5" /> Popular
                </p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR.map((p) => (
                    <button key={p} onClick={() => goToResults(p)} className="rounded-full border border-border px-3 py-1.5 text-xs transition-colors hover:border-primary hover:text-primary">
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {term.trim() && loading && (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => <div key={i} className="h-16 animate-pulse rounded-md bg-muted" />)}
            </div>
          )}

          {term.trim() && !loading && results.length > 0 && (
            <div className="space-y-1">
              {results.map((p) => (
                <button
                  key={p.id}
                  onClick={() => { onOpenChange(false); router.push(`/product/${p.slug}`); }}
                  className="flex w-full items-center gap-3 rounded-md p-2 text-left transition-colors hover:bg-muted"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.images?.[0] || ''}
                    alt={p.name}
                    className="h-14 w-14 rounded-md object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.category?.name}</p>
                  </div>
                  <span className="text-sm font-medium text-primary">{formatINR(p.price)}</span>
                </button>
              ))}
              <button
                onClick={() => goToResults(term)}
                className="mt-2 w-full rounded-md border border-border py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              >
                View all results for &ldquo;{term}&rdquo;
              </button>
            </div>
          )}

          {term.trim() && !loading && results.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-10 text-center">
              <Package className="h-8 w-8 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                No products matched &ldquo;{term}&rdquo;. Try &ldquo;jhumka&rdquo;, &ldquo;handbag&rdquo; or &ldquo;perfume&rdquo;.
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
