'use client';

import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import type { ProductWithCategory } from '@/lib/products';
import { formatINR, discountPercent } from '@/lib/format';
import { useShop } from '@/lib/shop-context';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export function ProductCard({ product, className }: { product: ProductWithCategory; className?: string }) {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const { toast } = useToast();
  const discount = discountPercent(product.price, product.original_price);
  const inWishlist = isInWishlist(product.id);
  const image = product.images?.[0] || '';

  const handleAdd = () => {
    if (product.stock <= 0) return;
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: Number(product.price),
      image,
      stock: product.stock,
    });
    toast({ title: 'Added to bag', description: product.name });
  };

  return (
    <div className={cn('group relative flex flex-col', className)}>
      <Link href={`/product/${product.slug}`} className="relative block overflow-hidden rounded-lg bg-muted">
        <div className="aspect-square w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">
            {discount}% off
          </span>
        )}
        {product.stock <= 5 && product.stock > 0 && (
          <span className="absolute bottom-3 left-3 rounded-full bg-charcoal/80 px-2.5 py-0.5 text-xs text-ivory">
            Only {product.stock} left
          </span>
        )}
        {product.stock === 0 && (
          <span className="absolute inset-0 flex items-center justify-center bg-background/60 text-sm font-medium">
            Sold Out
          </span>
        )}
      </Link>

      <button
        onClick={() => toggleWishlist({ productId: product.id, slug: product.slug, name: product.name, price: Number(product.price), image })}
        aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        className="absolute right-3 top-3 rounded-full bg-background/90 p-2 shadow-sm backdrop-blur transition-transform hover:scale-110"
      >
        <Heart className={cn('h-4 w-4 transition-colors', inWishlist ? 'fill-primary text-primary' : 'text-foreground')} />
      </button>

      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{product.category?.name}</p>
        <Link href={`/product/${product.slug}`} className="mt-0.5 text-sm font-medium leading-snug hover:text-primary">
          {product.name}
        </Link>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-sm font-semibold">{formatINR(product.price)}</span>
          {discount > 0 && product.original_price && (
            <span className="text-xs text-muted-foreground line-through">{formatINR(product.original_price)}</span>
          )}
        </div>
        <button
          onClick={handleAdd}
          disabled={product.stock === 0}
          className="mt-3 inline-flex items-center justify-center gap-2 rounded-md border border-foreground/20 py-2 text-xs font-medium uppercase tracking-wider transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Add to Bag
        </button>
      </div>
    </div>
  );
}
