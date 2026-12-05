'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Search, ShoppingBag, Heart, User, Menu, X, ChevronDown } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import { SearchDialog } from './search-dialog';
import { useShop } from '@/lib/shop-context';
import { cn } from '@/lib/utils';

export type NavCategory = {
  slug: string;
  name: string;
  children: { slug: string; name: string; subchildren: { slug: string; name: string }[] }[];
};

// Static fallback so the header renders even if the database is unreachable
export const FALLBACK_NAV: NavCategory[] = [
  {
    slug: 'jewellery', name: 'Jewellery', children: [
      { slug: 'earrings', name: 'Earrings', subchildren: [
        { slug: 'jhumkas', name: 'Jhumkas' }, { slug: 'studs', name: 'Studs' },
        { slug: 'hoops', name: 'Hoops' }, { slug: 'chandbalis', name: 'Chandbalis' },
      ]},
      { slug: 'necklaces', name: 'Necklaces', subchildren: [
        { slug: 'necklace-sets', name: 'Necklace Sets' }, { slug: 'chokers', name: 'Chokers' },
        { slug: 'pendants', name: 'Pendants' },
      ]},
      { slug: 'rings', name: 'Rings', subchildren: [] },
      { slug: 'bracelets', name: 'Bracelets', subchildren: [] },
      { slug: 'bangles', name: 'Bangles', subchildren: [] },
      { slug: 'anklets', name: 'Anklets', subchildren: [] },
      { slug: 'kundan-jewellery', name: 'Kundan', subchildren: [] },
      { slug: 'oxidised-jewellery', name: 'Oxidised', subchildren: [] },
      { slug: 'pearl-jewellery', name: 'Pearl', subchildren: [] },
      { slug: 'bridal-jewellery', name: 'Bridal', subchildren: [] },
    ],
  },
  {
    slug: 'handbags', name: 'Handbags', children: [
      { slug: 'shoulder-bags', name: 'Shoulder Bags', subchildren: [] },
      { slug: 'tote-bags', name: 'Tote Bags', subchildren: [] },
      { slug: 'sling-bags', name: 'Sling Bags', subchildren: [] },
      { slug: 'crossbody-bags', name: 'Crossbody Bags', subchildren: [] },
      { slug: 'clutches', name: 'Clutches', subchildren: [] },
      { slug: 'potli-bags', name: 'Potli Bags', subchildren: [] },
      { slug: 'mini-bags', name: 'Mini Bags', subchildren: [] },
    ],
  },
  {
    slug: 'accessories', name: 'Accessories', children: [
      { slug: 'hair-accessories', name: 'Hair Accessories', subchildren: [] },
      { slug: 'wallets', name: 'Wallets', subchildren: [] },
      { slug: 'sunglasses', name: 'Sunglasses', subchildren: [] },
    ],
  },
  {
    slug: 'perfumes', name: 'Perfumes', children: [
      { slug: 'womens-fragrances', name: 'Women\u2019s Fragrances', subchildren: [] },
      { slug: 'floral-fragrances', name: 'Floral', subchildren: [] },
      { slug: 'fresh-fragrances', name: 'Fresh', subchildren: [] },
      { slug: 'gift-sets', name: 'Gift Sets', subchildren: [] },
    ],
  },
];

const ANNOUNCEMENTS = [
  'Free shipping across India on orders above ₹999',
  'Every Detail Tells Your Style',
  'New festive arrivals — shop the Utsav Collection',
];

export function Header() {
  const [navCategories, setNavCategories] = useState<NavCategory[]>(FALLBACK_NAV);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [annIndex, setAnnIndex] = useState(0);
  const pathname = usePathname();
  const { cartCount, wishlist, isHydrated } = useShop();

  useEffect(() => {
    let cancelled = false;
    import('@/lib/products').then(({ getNavigation }) => {
      getNavigation().then((nav) => {
        if (!cancelled && nav.length) setNavCategories(nav);
      });
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    const t = setInterval(() => setAnnIndex((i) => (i + 1) % ANNOUNCEMENTS.length), 4000);
    return () => clearInterval(t);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/shop?tag=new', label: 'New Arrivals' },
    { href: '/shop/jewellery', label: 'Jewellery' },
    { href: '/shop/handbags', label: 'Handbags' },
    { href: '/shop/accessories', label: 'Accessories' },
    { href: '/shop/perfumes', label: 'Perfumes' },
    { href: '/collections', label: 'Collections' },
    { href: '/shop?tag=bestseller', label: 'Bestsellers' },
    { href: '/shop?tag=offers', label: 'Offers' },
  ];

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="h-9 overflow-hidden bg-charcoal text-ivory dark:bg-espresso dark:text-ivory-dark">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-center px-4">
          <p key={annIndex} className="animate-fade-in truncate text-xs tracking-wide">
            {ANNOUNCEMENTS[annIndex]}
          </p>
        </div>
      </div>

      <div
        className={cn(
          'border-b border-border/60 bg-background/95 backdrop-blur-md transition-shadow',
          isScrolled && 'shadow-sm'
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 lg:px-6">
          {/* Left: mobile menu + logo */}
          <div className="flex items-center gap-2">
            <button
              className="lg:hidden p-2 -ml-2 text-foreground"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link href="/" className="flex flex-col items-center leading-none lg:flex-row lg:gap-2">
              <span className="font-serif text-2xl font-semibold tracking-wide text-foreground">
                Eena Meena
              </span>
              <span className="hidden text-[10px] uppercase tracking-luxe text-primary lg:block">
                Every Detail Tells Your Style
              </span>
            </Link>
          </div>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 lg:flex">
            {[
              { href: '/shop?tag=new', label: 'New Arrivals' },
              ...navCategories.map((c) => ({ href: `/shop/${c.slug}`, label: c.name, slug: c.slug })),
              { href: '/collections', label: 'Collections' },
              { href: '/shop?tag=bestseller', label: 'Bestsellers' },
              { href: '/shop?tag=offers', label: 'Offers' },
            ].map((link) => (
              <div key={link.href} className="group relative">
                <Link
                  href={link.href}
                  className="flex items-center gap-1 whitespace-nowrap text-sm text-foreground/80 transition-colors hover:text-primary"
                >
                  {link.label}
                  {'slug' in link && (
                    <ChevronDown className="h-3 w-3 opacity-60" />
                  )}
                </Link>
                {'slug' in link && (
                  <div className="invisible absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                    <MegaMenu category={navCategories.find((c) => c.slug === (link as { slug: string }).slug)} />
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-0.5 sm:gap-1">
            <button
              onClick={() => setSearchOpen(true)}
              className="rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>
            <Link
              href="/account"
              className="hidden rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground sm:block"
              aria-label="Account"
            >
              <User className="h-5 w-5" />
            </Link>
            <Link
              href="/wishlist"
              className="relative rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />
              {isHydrated && wishlist.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              href="/cart"
              className="relative rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {isHydrated && cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                  {cartCount}
                </span>
              )}
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Mobile slide-out menu */}
      <div
        className={cn(
          'fixed inset-0 z-50 lg:hidden',
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        )}
      >
        <div
          className={cn(
            'absolute inset-0 bg-black/50 transition-opacity',
            mobileOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={cn(
            'absolute left-0 top-0 h-full w-80 max-w-[85vw] bg-background shadow-xl transition-transform duration-300',
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <div className="flex items-center justify-between border-b border-border p-4">
            <span className="font-serif text-xl font-semibold">Eena Meena</span>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-2">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col overflow-y-auto p-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-3 text-sm text-foreground transition-colors hover:bg-muted"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 border-t border-border pt-4">
              {navCategories.map((cat) => (
                <div key={cat.slug} className="mb-2">
                  <Link
                    href={`/shop/${cat.slug}`}
                    className="block px-3 py-2 text-sm font-medium text-foreground"
                  >
                    {cat.name}
                  </Link>
                  <div className="ml-4 flex flex-wrap gap-2 py-1">
                    {cat.children.flatMap((child) => [child, ...child.subchildren]).map((item) => (
                      <Link
                        key={item.slug}
                        href={`/shop/${item.slug}`}
                        className="text-xs text-muted-foreground hover:text-primary"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </nav>
        </div>
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}

function MegaMenu({ category }: { category: NavCategory | undefined }) {
  if (!category) return null;
  return (
    <div className="rounded-lg border border-border bg-popover p-6 shadow-lg">
      <div className="grid grid-cols-2 gap-6">
        {category.children.map((child) => (
          <div key={child.slug}>
            <Link
              href={`/shop/${child.slug}`}
              className="text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              {child.name}
            </Link>
            {child.subchildren.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {child.subchildren.map((sub) => (
                  <Link
                    key={sub.slug}
                    href={`/shop/${sub.slug}`}
                    className="text-xs text-muted-foreground transition-colors hover:text-primary"
                  >
                    {sub.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <Link
        href={`/shop/${category.slug}`}
        className="mt-4 inline-block border-t border-border pt-3 text-xs uppercase tracking-wider text-primary"
      >
        Shop all {category.name}
      </Link>
    </div>
  );
}
