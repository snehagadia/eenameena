'use client';

import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { ThemeProvider as NextThemeProvider } from 'next-themes';

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      {children}
    </NextThemeProvider>
  );
}

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  stock: number;
};

export type WishlistItem = {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
};

type ShopState = {
  cart: CartItem[];
  wishlist: WishlistItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (item: WishlistItem) => void;
  isInWishlist: (productId: string) => boolean;
  cartCount: number;
  cartTotal: number;
  isHydrated: boolean;
};

const ShopContext = createContext<ShopState | null>(null);

const CART_KEY = 'eena-meena-cart';
const WISHLIST_KEY = 'eena-meena-wishlist';

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const c = localStorage.getItem(CART_KEY);
      const w = localStorage.getItem(WISHLIST_KEY);
      if (c) setCart(JSON.parse(c));
      if (w) setWishlist(JSON.parse(w));
    } catch {
      /* corrupted storage: start fresh */
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, isHydrated]);

  useEffect(() => {
    if (isHydrated) localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist, isHydrated]);

  const value = useMemo<ShopState>(() => ({
    cart,
    wishlist,
    addToCart: (item, qty = 1) => {
      setCart((prev) => {
        const existing = prev.find((i) => i.productId === item.productId);
        if (existing) {
          return prev.map((i) =>
            i.productId === item.productId
              ? { ...i, quantity: Math.min(i.quantity + qty, Math.max(i.stock, 1)) }
              : i
          );
        }
        return [...prev, { ...item, quantity: qty }];
      });
    },
    removeFromCart: (productId) =>
      setCart((prev) => prev.filter((i) => i.productId !== productId)),
    updateQuantity: (productId, qty) =>
      setCart((prev) =>
        qty <= 0
          ? prev.filter((i) => i.productId !== productId)
          : prev.map((i) =>
              i.productId === productId ? { ...i, quantity: Math.min(qty, i.stock) } : i
            )
      ),
    clearCart: () => setCart([]),
    toggleWishlist: (item) =>
      setWishlist((prev) =>
        prev.some((i) => i.productId === item.productId)
          ? prev.filter((i) => i.productId !== item.productId)
          : [...prev, item]
      ),
    isInWishlist: (productId) => wishlist.some((i) => i.productId === productId),
    cartCount: cart.reduce((s, i) => s + i.quantity, 0),
    cartTotal: cart.reduce((s, i) => s + i.price * i.quantity, 0),
    isHydrated,
  }), [cart, wishlist, isHydrated]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used within ShopProvider');
  return ctx;
}
