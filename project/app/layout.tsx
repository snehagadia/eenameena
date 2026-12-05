import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { ThemeProvider, ShopProvider } from '@/lib/shop-context';
import { Header } from '@/components/site/header';
import { Footer } from '@/components/site/footer';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.eenameena.com'),
  title: {
    default: 'Eena Meena — Premium Fashion Jewellery & Accessories',
    template: '%s | Eena Meena',
  },
  description:
    'Discover premium jewellery, handbags, accessories and perfumes. Every detail tells your style. Free shipping across India on orders above ₹999.',
  keywords: ['fashion jewellery', 'handbags', 'accessories', 'perfumes', 'Eena Meena'],
  openGraph: {
    siteName: 'Eena Meena',
    type: 'website',
    locale: 'en_IN',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <ThemeProvider>
          <ShopProvider>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <Toaster />
          </ShopProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
