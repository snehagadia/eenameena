import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from './category-grid';

export type CollectionItem = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  image_url: string | null;
};

export function CollectionShowcase({ collections }: { collections: CollectionItem[] }) {
  if (!collections.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 lg:px-6">
      <SectionHeading title="Curated Collections" subtitle="Stories told in gold, pearls and silk" />
      <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
        {collections.slice(0, 4).map((c) => (
          <Link
            key={c.id}
            href={`/shop?collection=${c.slug}`}
            className="group relative block overflow-hidden rounded-lg"
          >
            <div className="aspect-[16/9] w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.image_url || ''}
                alt={c.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-center p-6 lg:p-10">
              <p className="font-serif text-xl font-medium text-white lg:text-2xl">{c.name}</p>
              {c.description && (
                <p className="mt-1 hidden max-w-sm text-sm text-white/80 sm:block">{c.description}</p>
              )}
              <span className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-champagne-light">
                Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
