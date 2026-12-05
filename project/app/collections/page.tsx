import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getCollections } from '@/lib/products';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Collections — Curated Edits',
  description: 'Explore Eena Meena collections: festive, bridal and everyday elegance.',
};

export default async function CollectionsPage() {
  const collections = await getCollections();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
      <div className="text-center">
        <h1 className="font-serif text-4xl font-medium sm:text-5xl">Our Collections</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Each collection is a story — of celebrations, of brides, of everyday grace.
        </p>
        <div className="mx-auto mt-4 h-px w-16 bg-primary" />
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {collections.map((c) => (
          <Link key={c.id} href={`/shop?collection=${c.slug}`} className="group relative block overflow-hidden rounded-lg">
            <div className="aspect-[16/10] w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.image_url || ''}
                alt={c.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="font-serif text-2xl font-medium text-white">{c.name}</p>
              {c.description && <p className="mt-1 max-w-md text-sm text-white/80">{c.description}</p>}
              <span className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-champagne-light">
                Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
