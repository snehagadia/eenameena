'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Gem, ShoppingBag, Sparkles, SprayCan } from 'lucide-react';

const CATEGORIES = [
  {
    slug: 'jewellery',
    name: 'Jewellery',
    tagline: 'Jhumkas, necklaces, rings & more',
    image: 'https://images.pexels.com/photos/37601638/pexels-photo-37601638.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: Gem,
  },
  {
    slug: 'handbags',
    name: 'Handbags',
    tagline: 'Totes, slings, clutches & potlis',
    image: 'https://images.pexels.com/photos/26954376/pexels-photo-26954376.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: ShoppingBag,
  },
  {
    slug: 'accessories',
    name: 'Accessories',
    tagline: 'Hair clips, wallets & add-ons',
    image: 'https://images.pexels.com/photos/31567623/pexels-photo-31567623.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: Sparkles,
  },
  {
    slug: 'perfumes',
    name: 'Perfumes',
    tagline: 'Fragrances & gift sets',
    image: 'https://images.pexels.com/photos/11482458/pexels-photo-11482458.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: SprayCan,
  },
];

export function CategoryGrid() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => setLoaded(true), []);

  return (
    <section className="mx-auto max-w-7xl px-4 lg:px-6">
      <SectionHeading title="Shop by Category" subtitle="Find your next favourite" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {CATEGORIES.map((cat, i) => (
          <Link
            key={cat.slug}
            href={`/shop/${cat.slug}`}
            className={`group relative block overflow-hidden rounded-lg ${loaded ? 'animate-fade-in' : 'opacity-0'}`}
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="aspect-[4/5] w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cat.image}
                alt={cat.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="font-serif text-lg font-medium text-white">{cat.name}</p>
              <p className="mt-0.5 text-xs text-white/75">{cat.tagline}</p>
              <span className="mt-2 inline-flex items-center gap-1 text-xs uppercase tracking-wider text-champagne-light opacity-0 transition-opacity group-hover:opacity-100">
                Shop now <span aria-hidden>→</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-8 text-center">
      <h2 className="font-serif text-3xl font-medium sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}
      <div className="mx-auto mt-4 h-px w-16 bg-primary" />
    </div>
  );
}
