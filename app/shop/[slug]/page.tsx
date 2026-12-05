import { Suspense } from 'react';
import type { Metadata } from 'next';
import { ProductCard } from '@/components/site/product-card';
import { ShopFilters } from '@/components/site/shop-filters';
import { getProducts, getAllCategories, type ProductWithCategory } from '@/lib/products';

export const revalidate = 60;

type Search = Record<string, string | undefined>;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const categories = await getAllCategories();
  const cat = categories.find((c) => c.slug === params.slug);
  return {
    title: cat ? `${cat.name} — Shop Online` : 'Shop',
    description: cat
      ? `Explore premium ${cat.name.toLowerCase()} at Eena Meena. Every detail tells your style.`
      : undefined,
  };
}

export default async function ShopPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: Search;
}) {
  const { slug } = params;
  const categories = await getAllCategories();
  const current = categories.find((c) => c.slug === slug);
  const rootSlug = current
    ? categories.find((c) => c.id === current.parent_id)?.slug || current.slug
    : undefined;

  const tag = searchParams.tag;
  const products = await getProducts({
    categorySlug: slug,
    includeChildren: true,
    occasion: searchParams.occasion,
    color: searchParams.color,
    minPrice: searchParams.minPrice ? Number(searchParams.minPrice) : undefined,
    maxPrice: searchParams.maxPrice ? Number(searchParams.maxPrice) : undefined,
    bestsellersOnly: tag === 'bestseller',
    newArrivalsOnly: tag === 'new',
    sort: searchParams.sort,
  });

  // "offers" tag: filter to discounted items client-side of the query
  const visible: ProductWithCategory[] =
    tag === 'offers'
      ? products.filter((p) => p.original_price && p.original_price > p.price)
      : products;

  const heading = current
    ? current.name
    : tag === 'new'
    ? 'New Arrivals'
    : tag === 'bestseller'
    ? 'Bestsellers'
    : tag === 'offers'
    ? 'Offers'
    : 'Shop All';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
      <nav className="mb-6 text-xs text-muted-foreground" aria-label="Breadcrumb">
        Home / <span className="text-foreground">{heading}</span>
      </nav>
      <h1 className="font-serif text-3xl font-medium sm:text-4xl">{heading}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {current?.name
          ? `Explore our ${current.name.toLowerCase()} collection.`
          : 'Discover pieces that tell your style.'}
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
              <p className="font-serif text-xl">Nothing matches these filters yet.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try removing a filter or browsing another category.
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
