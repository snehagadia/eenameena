import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ProductWithCategory } from '@/lib/products';
import { ProductCard } from './product-card';
import { SectionHeading } from './category-grid';

export function ProductRail({
  title,
  subtitle,
  products,
  viewAllHref,
}: {
  title: string;
  subtitle?: string;
  products: ProductWithCategory[];
  viewAllHref: string;
}) {
  if (products.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 lg:px-6">
      <SectionHeading title={title} subtitle={subtitle} />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {products.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link
          href={viewAllHref}
          className="inline-flex items-center gap-2 rounded-md border border-foreground/20 px-6 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
        >
          View All <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
