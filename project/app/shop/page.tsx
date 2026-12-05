import { Suspense } from 'react';
import type { Metadata } from 'next';
import { ProductCard } from '@/components/site/product-card';
import { ShopFilters } from '@/components/site/shop-filters';
import { getProducts, searchProducts, type ProductWithCategory } from '@/lib/products';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Shop All — Jewellery, Handbags & More',
  description: 'Browse the full Eena Meena catalogue: jewellery, handbags, accessories and perfumes.',
};

type Search = Record<string, string | undefined>;

export default async function ShopAllPage({ searchParams }: { searchParams: Search }) {
  const q = searchParams.q;
  const collection = searchParams.collection;
  const tag = searchParams.tag;
  const sort = searchParams.sort;

  let products: ProductWithCategory[];
  if (q) {
    products = await searchProducts(q, 60);
    if (searchParams.occasion) products = products.filter((p) => p.occasions?.includes(searchParams.occasion!));
    if (searchParams.color) products = products.filter((p) => p.colors?.includes(searchParams.color!));
    if (searchParams.maxPrice) products = products.filter((p) => Number(p.price) <= Number(searchParams.maxPrice));
    if (searchParams.minPrice) products = products.filter((p) => Number(p.price) >= Number(searchParams.minPrice));
  } else {
    products = await getProducts({
      collection,
      occasion: searchParams.occasion,
      color: searchParams.color,
      minPrice: searchParams.minPrice ? Number(searchParams.minPrice) : undefined,
      maxPrice: searchParams.maxPrice ? Number(searchParams.maxPrice) : undefined,
      bestsellersOnly: tag === 'bestseller',
      newArrivalsOnly: tag === 'new',
      sort,
      limit: 60,
    });
  }

  const visible =
    tag === 'offers'
      ? products.filter((p) => p.original_price && p.original_price > p.price)
      : products;

  const heading = q
    ? `Results for “${q}”`
    : collection
    ? 'Collection'
    : tag === 'new'
    ? 'New Arrivals'
    : tag === 'bestseller'
    ? 'Bestsellers'
    : tag === 'offers'
    ? 'Offers'
    : 'Shop All';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
      <h1 className="font-serif text-3xl font-medium sm:text-4xl">{heading}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {q ? `${visible.length} products found` : 'Discover pieces that tell your style.'}
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside>
          <Suspense fallback={<div className="h-40" />}>
            <ShopFilters total={visible.length} />
          </Suspense>
        </aside>
        <div>
          {visible.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-24 text-center">
              <p className="font-serif text-xl">No products found.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                {q ? 'Try a different word — for example “jhumka”, “handbag” or “perfume”.' : 'Try removing a filter.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
              {visible.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
