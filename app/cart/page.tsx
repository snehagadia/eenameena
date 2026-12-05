'use client';

import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useShop } from '@/lib/shop-context';
import { formatINR } from '@/lib/format';
import { useToast } from '@/hooks/use-toast';

const FREE_SHIP_THRESHOLD = 999;

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, cartTotal, isHydrated } = useShop();
  const { toast } = useToast();

  if (!isHydrated) {
    return <div className="mx-auto max-w-7xl px-4 py-24" aria-busy="true" />;
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-28 text-center">
        <ShoppingBag className="h-12 w-12 text-muted-foreground" />
        <h1 className="mt-6 font-serif text-3xl">Your bag is empty</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Discover jewellery, handbags and fragrances you will love.
        </p>
        <Link href="/shop" className="mt-8 rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">
          Start Shopping
        </Link>
      </div>
    );
  }

  const shipping = cartTotal >= FREE_SHIP_THRESHOLD ? 0 : 79;
  const progress = Math.min(100, Math.round((cartTotal / FREE_SHIP_THRESHOLD) * 100));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
      <h1 className="font-serif text-3xl font-medium sm:text-4xl">Your Bag</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          {/* Free shipping progress */}
          <div className="mb-6 rounded-lg border border-border p-4">
            <p className="text-sm">
              {shipping === 0 ? (
                <span className="font-medium text-emerald-600 dark:text-emerald-400">
                  You have unlocked free shipping!
                </span>
              ) : (
                <>Add {formatINR(FREE_SHIP_THRESHOLD - cartTotal)} more for free shipping</>
              )}
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <ul className="divide-y divide-border">
            {cart.map((item) => (
              <li key={item.productId} className="flex gap-4 py-5">
                <Link href={`/product/${item.slug}`} className="shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} className="h-24 w-24 rounded-md object-cover" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <Link href={`/product/${item.slug}`} className="text-sm font-medium hover:text-primary">
                      {item.name}
                    </Link>
                    <button
                      onClick={() => { removeFromCart(item.productId); toast({ title: 'Removed from bag' }); }}
                      aria-label={`Remove ${item.name}`}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1 text-sm text-primary">{formatINR(item.price)}</p>
                  <div className="mt-auto flex items-center gap-3 pt-3">
                    <div className="inline-flex items-center rounded-md border border-border">
                      <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="p-2 text-muted-foreground hover:text-foreground" aria-label="Decrease">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="p-2 text-muted-foreground hover:text-foreground" aria-label="Increase">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-medium">{formatINR(item.price * item.quantity)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-lg border border-border p-6 lg:sticky lg:top-28">
          <p className="font-serif text-xl font-medium">Order Summary</p>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd className="font-medium">{formatINR(cartTotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd className="font-medium">{shipping === 0 ? 'Free' : formatINR(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base">
              <dt className="font-semibold">Total</dt>
              <dd className="font-semibold">{formatINR(cartTotal + shipping)}</dd>
            </div>
          </dl>
          <button
            onClick={() => { toast({ title: 'Checkout coming soon', description: 'Online payments are being set up. You will be able to pay securely with UPI, cards and net banking.' }); }}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary py-3 text-sm font-medium uppercase tracking-wider text-primary-foreground hover:opacity-90"
          >
            Checkout <ArrowRight className="h-4 w-4" />
          </button>
          <Link href="/shop" className="mt-3 block text-center text-xs text-muted-foreground hover:text-primary">
            Continue shopping
          </Link>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Secure payments · UPI, cards, net banking
          </p>
        </aside>
      </div>
    </div>
  );
}
