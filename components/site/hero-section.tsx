'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

const SLIDES = [
  {
    image: 'https://images.pexels.com/photos/17040982/pexels-photo-17040982.jpeg?auto=compress&cs=tinysrgb&w=1920',
    eyebrow: 'Festive 2026',
  },
  {
    image: 'https://images.pexels.com/photos/18285655/pexels-photo-18285655.jpeg?auto=compress&cs=tinysrgb&w=1920',
    eyebrow: 'Golden Hour',
  },
  {
    image: 'https://images.pexels.com/photos/31521643/pexels-photo-31521643.jpeg?auto=compress&cs=tinysrgb&w=1920',
    eyebrow: 'The Bridal Edit',
  },
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative h-[78vh] min-h-[520px] w-full overflow-hidden">
      {SLIDES.map((slide, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={slide.image}
          src={slide.image}
          alt="Eena Meena campaign"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i === current ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />

      <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-end px-4 pb-20 text-center lg:items-start lg:justify-center lg:pb-0 lg:text-left">
        <p className="animate-fade-in text-xs uppercase tracking-luxe text-champagne-light">
          {SLIDES[current].eyebrow}
        </p>
        <h1 className="mt-4 max-w-2xl animate-fade-in font-serif text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-6xl">
          Elegance in Every Detail.
        </h1>
        <p className="mt-4 max-w-xl animate-fade-in text-base leading-relaxed text-white/85">
          Discover jewellery and accessories that make every moment unforgettable.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/shop/jewellery"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
          >
            Explore Jewellery
          </Link>
          <Link
            href="/collections"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-white/40 px-8 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10"
          >
            Discover Collections
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2 lg:left-auto lg:right-8 lg:translate-x-0">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-1 rounded-full transition-all ${i === current ? 'w-8 bg-white' : 'w-4 bg-white/40'}`}
          />
        ))}
      </div>
    </section>
  );
}
