import Link from 'next/link';
import type { Metadata } from 'next';
import { ChevronRight, ShieldCheck, RotateCcw } from 'lucide-react';
import { getProductBySlug, getRelatedProducts, getProductReviews } from '@/lib/products';
import { ProductGallery } from '@/components/site/product-gallery';
import { ProductPurchasePanel } from '@/components/site/product-purchase-panel';
import { ProductCard } from '@/components/site/product-card';
import { SectionHeading } from '@/components/site/category-grid';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: product.name,
    description: product.description || undefined,
    openGraph: {
      images: product.images?.[0] ? [product.images[0]] : undefined,
    },
  };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-serif text-3xl">Product not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          This piece may have sold out or been moved. Browse our latest arrivals instead.
        </p>
        <Link href="/shop" className="mt-6 inline-block rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">
          Shop All
        </Link>
      </div>
    );
  }

  const [related, reviews] = await Promise.all([
    getRelatedProducts(product, 4),
    getProductReviews(product.id),
  ]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    description: product.description,
    image: product.images,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.price,
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
    ...(product.review_count > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: product.rating,
            reviewCount: product.review_count,
          },
        }
      : {}),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="mb-6 flex items-center gap-1 text-xs text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-primary">Home</Link>
        <ChevronRight className="h-3 w-3" />
        {product.category && (
          <>
            <Link href={`/shop/${product.category.slug}`} className="hover:text-primary">
              {product.category.name}
            </Link>
            <ChevronRight className="h-3 w-3" />
          </>
        )}
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images || []} name={product.name} videoUrl={product.video_url} />

        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">
            {product.category?.name} · SKU {product.sku}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium leading-snug sm:text-4xl">{product.name}</h1>
          {product.review_count > 0 && (
            <p className="mt-2 text-sm text-muted-foreground">
              ★ {Number(product.rating).toFixed(1)} · {product.review_count} reviews
            </p>
          )}
          <p className="mt-4 text-sm leading-relaxed text-foreground/85 sm:text-base">{product.description}</p>

          {product.material && (
            <p className="mt-3 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Material:</span> {product.material}
            </p>
          )}

          <div className="mt-6">
            <ProductPurchasePanel product={product} />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
            <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Quality checked before dispatch</p>
            <p className="flex items-center gap-2"><RotateCcw className="h-4 w-4 text-primary" /> 7-day easy returns</p>
          </div>
        </div>
      </div>

      {/* Reviews */}
      {reviews.length > 0 && (
        <section className="mt-16">
          <SectionHeading title="Customer Reviews" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <div key={r.id} className="rounded-lg border border-border p-5">
                <p className="text-sm text-primary">{'★'.repeat(r.rating)}</p>
                {r.title && <p className="mt-2 text-sm font-medium">{r.title}</p>}
                {r.body && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.body}</p>}
                <p className="mt-3 text-xs text-muted-foreground">{r.customer_name}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <SectionHeading title="You May Also Love" subtitle="Matching pieces from the same family" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
