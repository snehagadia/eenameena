'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

export function ProductGallery({
  images,
  name,
  videoUrl,
}: {
  images: string[];
  name: string;
  videoUrl?: string | null;
}) {
  const gallery = images.length ? images : [''];
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');

  return (
    <div className="flex flex-col gap-4 lg:flex-row-reverse lg:gap-6">
      {/* Main image */}
      <div
        className="relative flex-1 cursor-zoom-in overflow-hidden rounded-lg bg-muted"
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setOrigin(`${((e.clientX - rect.left) / rect.width) * 100}% ${((e.clientY - rect.top) / rect.height) * 100}%`);
        }}
        onClick={() => setZoom((z) => !z)}
      >
        <div className="aspect-square w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={gallery[active]}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-200"
            style={{ transformOrigin: origin, transform: zoom ? 'scale(1.8)' : 'scale(1)' }}
          />
        </div>
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-charcoal/70 px-3 py-1 text-xs text-ivory">
          Hover to zoom
        </span>
      </div>

      {/* Thumbnails */}
      {(gallery.length > 1 || videoUrl) && (
        <div className="flex gap-3 overflow-x-auto lg:w-20 lg:flex-col lg:overflow-visible">
          {gallery.map((img, i) => (
            <button
              key={img + i}
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              className={cn(
                'h-20 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-colors',
                active === i ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
          {videoUrl && (
            <a
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-md border-2 border-border text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Video
            </a>
          )}
        </div>
      )}
    </div>
  );
}
