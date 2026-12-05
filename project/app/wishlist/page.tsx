'use client';

import Link from 'next/link';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useShop } from '@/lib/shop-context';
import { formatINR } from '@/lib/format';
import { useToast } from '@/hooks/use-toast';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart, isHydrated } = useShop();
  const { toast } = useToast();

  if (!isHydrated) {
    return <div className="mx-auto max-w-7xl px-4 py-24" aria-busy="true" />;
  }

  if (wishlist.length === 0) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-28 text-center">
        <Heart className="h-12 w-12 text-muted-foreground" />
        <h1 className="mt-6 font-serif text-3xl">Your wishlist is empty</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Tap the heart on any product to save it here for later.
        </p>
        <Link href="/shop" className="mt-8 rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
      <h1 className="font-serif text-3xl font-medium sm:text-4xl">Your Wishlist</h1>
      <p className="mt-2 text-sm text-muted-foreground">{wishlist.length} saved pieces</p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {wishlist.map((item) => (
          <div key={item.productId} className="group relative">
            <Link href={`/product/${item.slug}`} className="block overflow-hidden rounded-lg bg-muted">
              <div className="aspect-square w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </Link>
            <button
              onClick={() => { toggleWishlist(item); toast({ title: 'Removed from wishlist' }); }}
              aria-label={`Remove ${item.name} from wishlist`}
              className="absolute right-3 top-3 rounded-full bg-background/90 p-2 shadow-sm backdrop-blur hover:scale-110"
            >
              <Trash2 className="h-4 w-4 text-muted-foreground" />
            </button>
            <div className="mt-3">
              <Link href={`/product/${item.slug}`} className="text-sm font-medium hover:text-primary">
                {item.name}
              </Link>
              <p className="mt-1 text-sm text-primary">{formatINR(item.price)}</p>
              <button
                onClick={() => {
                  addToCart({ ...item, stock: 10 });
                  toast({ title: 'Added to bag', description: item.name });
                }}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md border border-foreground/20 py-2 text-xs font-medium uppercase tracking-wider hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <ShoppingBag className="h-3.5 w-3.5" /> Add to Bag
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
