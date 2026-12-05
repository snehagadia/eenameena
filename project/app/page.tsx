import { HeroSection } from '@/components/site/hero-section';
import { CategoryGrid } from '@/components/site/category-grid';
import { ProductRail } from '@/components/site/product-rail';
import { CollectionShowcase } from '@/components/site/collection-showcase';
import { BrandPromise } from '@/components/site/brand-promise';
import { EditorialSplit } from '@/components/site/editorial-split';
import { getProducts, getCollections, type ProductWithCategory } from '@/lib/products';

export const revalidate = 60;

export default async function HomePage() {
  const [newArrivals, bestsellers, trending, festive, bridal, handbags, collections] =
    await Promise.all([
      getProducts({ newArrivalsOnly: true, limit: 8 }),
      getProducts({ bestsellersOnly: true, limit: 8 }),
      getProducts({ sort: 'rating', limit: 8 }),
      getProducts({ collection: 'Utsav — Festive Collection', limit: 4 }),
      getProducts({ collection: 'Vivah — Bridal Collection', limit: 4 }),
      getProducts({ categorySlug: 'handbags', includeChildren: true, limit: 4 }),
      getCollections(),
    ]);

  const rail = (items: ProductWithCategory[]) => (items.length ? items : []);

  return (
    <div className="space-y-16 pb-16 lg:space-y-24">
      <HeroSection />
      <CategoryGrid />
      <ProductRail title="New Arrivals" subtitle="Fresh from the atelier" products={rail(newArrivals)} viewAllHref="/shop?tag=new" />
      <CollectionShowcase collections={collections} />
      <ProductRail title="Bestsellers" subtitle="Loved by women across India" products={rail(bestsellers)} viewAllHref="/shop?tag=bestseller" />
      <EditorialSplit
        image="https://images.pexels.com/photos/18700114/pexels-photo-18700114.jpeg?auto=compress&cs=tinysrgb&w=1200"
        eyebrow="The Wedding Edit"
        title="Vivah — Bridal Collection"
        text="Heirloom-worthy kundan, polki and pearl sets crafted for the most treasured day of your life."
        href="/shop/bridal-jewellery"
        cta="Explore Bridal"
      />
      <ProductRail title="Trending Now" subtitle="Highest rated this season" products={rail(trending)} viewAllHref="/shop?sort=rating" />
      <EditorialSplit
        reverse
        image="https://images.pexels.com/photos/26954376/pexels-photo-26954376.jpeg?auto=compress&cs=tinysrgb&w=1200"
        eyebrow="Carried with Grace"
        title="The Handbag Edit"
        text="Structured silhouettes, rich textures and gold hardware — bags that finish every outfit."
        href="/shop/handbags"
        cta="Shop Handbags"
      />
      <ProductRail title="Utsav — Festive Collection" subtitle="Made for celebration" products={rail(festive)} viewAllHref="/shop?collection=utsav-festive" />
      <BrandPromise />
    </div>
  );
}
