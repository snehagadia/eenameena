'use client';

import { useState } from 'react';
import { Minus, Plus, Heart, ShoppingBag, MapPin, CheckCircle2, Truck } from 'lucide-react';
import type { ProductWithCategory } from '@/lib/products';
import { formatINR, discountPercent } from '@/lib/format';
import { useShop } from '@/lib/shop-context';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export function ProductPurchasePanel({ product }: { product: ProductWithCategory }) {
  const [qty, setQty] = useState(1);
  const [pin, setPin] = useState('');
  const [pinResult, setPinResult] = useState<'ok' | 'no' | null>(null);
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const { toast } = useToast();

  const price = Number(product.price);
  const discount = discountPercent(price, product.original_price);
  const inWishlist = isInWishlist(product.id);
  const outOfStock = product.stock <= 0;

  const checkPin = () => {
    const valid = /^[1-9]\d{5}$/.test(pin);
    if (!valid) {
      setPinResult(null);
      toast({ title: 'Please enter a valid 6-digit PIN code.', variant: 'destructive' });
      return;
    }
    // Serviceability heuristic: metro PIN ranges 110xxx–800xxx ship in 2–4 days, others 4–7
    const code = parseInt(pin, 10);
    setPinResult(code >= 110000 && code <= 855000 ? 'ok' : 'no');
  };

  const cartItem = {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    price,
    image: product.images?.[0] || '',
    stock: product.stock,
  };

  return (
    <div>
      <div className="flex items-baseline gap-3">
        <span className="font-serif text-3xl font-medium">{formatINR(price)}</span>
        {discount > 0 && product.original_price && (
          <>
            <span className="text-base text-muted-foreground line-through">{formatINR(product.original_price)}</span>
            <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-medium text-primary">
              {discount}% off
            </span>
          </>
        )}
      </div>
      <p className="mt-1 text-xs text-muted-foreground">Inclusive of all taxes</p>

      <div className="mt-2 flex items-center gap-2 text-sm">
        {outOfStock ? (
          <span className="font-medium text-destructive">Out of stock</span>
        ) : product.stock <= 5 ? (
          <span className="font-medium text-primary">Only {product.stock} left in stock</span>
        ) : (
          <span className="font-medium text-emerald-600 dark:text-emerald-400">In stock</span>
        )}
      </div>

      {/* Quantity */}
      <div className="mt-6">
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Quantity</p>
        <div className="inline-flex items-center rounded-md border border-border">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={qty <= 1 || outOfStock}
            className="p-2.5 text-muted-foreground hover:text-foreground disabled:opacity-40"
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-10 text-center text-sm font-medium">{qty}</span>
          <button
            onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
            disabled={qty >= product.stock || outOfStock}
            className="p-2.5 text-muted-foreground hover:text-foreground disabled:opacity-40"
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          onClick={() => { addToCart(cartItem, qty); toast({ title: 'Added to bag', description: product.name }); }}
          disabled={outOfStock}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-foreground/25 py-3 text-sm font-medium uppercase tracking-wider transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ShoppingBag className="h-4 w-4" /> Add to Cart
        </button>
        <button
          onClick={() => { addToCart(cartItem, qty); window.location.href = '/cart'; }}
          disabled={outOfStock}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-primary py-3 text-sm font-medium uppercase tracking-wider text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Buy Now
        </button>
        <button
          onClick={() => toggleWishlist({ ...cartItem })}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          className={cn(
            'inline-flex items-center justify-center rounded-md border border-foreground/25 px-4 py-3 transition-colors hover:border-primary',
            inWishlist && 'border-primary'
          )}
        >
          <Heart className={cn('h-4 w-4', inWishlist && 'fill-primary text-primary')} />
        </button>
      </div>

      {/* PIN checker */}
      <div className="mt-8 rounded-lg border border-border p-4">
        <p className="flex items-center gap-2 text-sm font-medium">
          <MapPin className="h-4 w-4 text-primary" /> Check delivery
        </p>
        <div className="mt-3 flex gap-2">
          <input
            value={pin}
            onChange={(e) => { setPin(e.target.value.replace(/\D/g, '').slice(0, 6)); setPinResult(null); }}
            placeholder="Enter 6-digit PIN code"
            inputMode="numeric"
            className="w-40 rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
          <button onClick={checkPin} className="rounded-md border border-border px-4 text-sm font-medium hover:border-primary hover:text-primary">
            Check
          </button>
        </div>
        {pinResult === 'ok' && (
          <p className="mt-3 flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" /> Deliverable to {pin} — expected within 4–7 business days.
          </p>
        )}
        {pinResult === 'no' && (
          <p className="mt-3 flex items-center gap-2 text-sm text-amber-600 dark:text-amber-400">
            <Truck className="h-4 w-4" /> We may not deliver to {pin} yet. Contact us to check.
          </p>
        )}
      </div>
    </div>
  );
}
