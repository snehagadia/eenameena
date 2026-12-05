'use client';

import Link from 'next/link';
import { Instagram, Facebook, Youtube, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast({ title: 'Please enter a valid email address.', variant: 'destructive' });
      return;
    }
    setSubscribed(true);
    toast({ title: 'Welcome to Eena Meena', description: 'You are on the list for new arrivals and exclusive offers.' });
  };

  const columns = [
    {
      title: 'Shop',
      links: [
        { label: 'Jewellery', href: '/shop/jewellery' },
        { label: 'Handbags', href: '/shop/handbags' },
        { label: 'Accessories', href: '/shop/accessories' },
        { label: 'Perfumes', href: '/shop/perfumes' },
        { label: 'Bestsellers', href: '/shop?tag=bestseller' },
        { label: 'Offers', href: '/shop?tag=offers' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'Collections', href: '/collections' },
        { label: 'About Us', href: '/about' },
        { label: 'Contact', href: '/about#contact' },
      ],
    },
    {
      title: 'Help',
      links: [
        { label: 'Shipping & Delivery', href: '/policies/shipping' },
        { label: 'Returns & Refunds', href: '/policies/returns' },
        { label: 'Privacy Policy', href: '/policies/privacy' },
        { label: 'Terms of Service', href: '/policies/terms' },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="font-serif text-2xl font-semibold">Eena Meena</p>
            <p className="mt-1 text-xs uppercase tracking-luxe text-primary">
              Every Detail Tells Your Style
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Premium fashion jewellery, handbags, accessories and fragrances, thoughtfully curated
              for the modern Indian woman.
            </p>
            <form onSubmit={handleSubscribe} className="mt-6">
              <label htmlFor="newsletter-email" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Newsletter
              </label>
              <div className="mt-2 flex max-w-sm gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  disabled={subscribed}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
                <button
                  type="submit"
                  disabled={subscribed}
                  className="shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {subscribed ? 'Subscribed' : 'Subscribe'}
                </button>
              </div>
            </form>
            <div className="mt-6 flex gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Eena Meena. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> care@eenameena.com</span>
            <span className="inline-flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> +91 90000 00000</span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
