import { getSupabase, type Product, type Category } from './supabase';

export type ProductWithCategory = Product & {
  category: Pick<Category, 'slug' | 'name'> | null;
};

const SELECT_WITH_CATEGORY = `
  id, slug, name, sku, description, images, video_url, price, original_price,
  material, colors, occasions, styles, keywords, stock, is_bestseller,
  is_new_arrival, rating, review_count, collection, created_at,
  category:categories(slug, name)
`;

function mapRow(row: Record<string, unknown>): ProductWithCategory {
  const cat = row.category as { slug: string; name: string } | null;
  return {
    ...(row as unknown as Product),
    category: cat ? { slug: cat.slug, name: cat.name } : null,
  };
}

export async function getProducts(options: {
  categorySlug?: string;
  includeChildren?: boolean;
  bestsellersOnly?: boolean;
  newArrivalsOnly?: boolean;
  collection?: string;
  maxPrice?: number;
  minPrice?: number;
  search?: string;
  occasion?: string;
  color?: string;
  material?: string;
  sort?: string;
  limit?: number;
  offset?: number;
} = {}): Promise<ProductWithCategory[]> {
  const supabase = getSupabase();
  let query = supabase
    .from('products')
    .select(SELECT_WITH_CATEGORY)
    .eq('is_active', true);

  const o = options;
  if (o.categorySlug) {
    if (o.includeChildren) {
      // include the category and all its descendants
      const { data: cats } = await supabase
        .from('categories')
        .select('id, slug, parent_id');
      const all = (cats as { id: string; slug: string; parent_id: string | null }[]) || [];
      const bySlug = new Map(all.map((c) => [c.slug, c]));
      const target = bySlug.get(o.categorySlug);
      if (target) {
        const ids: string[] = [target.id];
        let frontier = [target.id];
        while (frontier.length) {
          const next = all.filter((c) => frontier.includes(c.parent_id as string)).map((c) => c.id);
          frontier = next.filter((id) => !ids.includes(id));
          ids.push(...frontier);
        }
        query = query.in('category_id', ids);
      }
    } else {
      const { data: cat } = await supabase
        .from('categories')
        .select('id')
        .eq('slug', o.categorySlug)
        .maybeSingle();
      if (cat) query = query.eq('category_id', (cat as { id: string }).id);
    }
  }
  if (o.bestsellersOnly) query = query.eq('is_bestseller', true);
  if (o.newArrivalsOnly) query = query.eq('is_new_arrival', true);
  if (o.collection) query = query.eq('collection', o.collection);
  if (o.maxPrice != null) query = query.lte('price', o.maxPrice);
  if (o.minPrice != null) query = query.gte('price', o.minPrice);
  if (o.occasion) query = query.contains('occasions', [o.occasion]);
  if (o.color) query = query.contains('colors', [o.color]);
  if (o.material) query = query.ilike('material', `%${o.material}%`);
  if (o.search) {
    const term = `%${o.search}%`;
    query = query.or(
      `name.ilike.${term},sku.ilike.${term},description.ilike.${term},material.ilike.${term},collection.ilike.${term}`
    );
  }

  switch (o.sort) {
    case 'price_asc': query = query.order('price', { ascending: true }); break;
    case 'price_desc': query = query.order('price', { ascending: false }); break;
    case 'rating': query = query.order('rating', { ascending: false }); break;
    case 'newest': query = query.order('created_at', { ascending: false }); break;
    default: query = query.order('review_count', { ascending: false });
  }

  if (o.limit) query = query.range(o.offset || 0, (o.offset || 0) + o.limit - 1);

  const { data, error } = await query;
  if (error) {
    console.error('getProducts failed', error.message);
    return [];
  }
  return (data || []).map(mapRow);
}

export async function getProductBySlug(slug: string): Promise<ProductWithCategory | null> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('products')
    .select(SELECT_WITH_CATEGORY)
    .eq('slug', slug)
    .eq('is_active', true)
    .maybeSingle();
  if (error || !data) return null;
  return mapRow(data);
}

export async function getRelatedProducts(
  product: ProductWithCategory,
  limit = 4
): Promise<ProductWithCategory[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('products')
    .select(SELECT_WITH_CATEGORY)
    .eq('is_active', true)
    .neq('id', product.id)
    .or(`category_id.eq.${product.category_id}${product.collection ? `,collection.eq.${product.collection}` : ''}`)
    .limit(limit);
  if (error) return [];
  return (data || []).map(mapRow);
}

export type NavCategoryData = {
  slug: string;
  name: string;
  children: { slug: string; name: string; subchildren: { slug: string; name: string }[] }[];
};

export async function getNavigation(): Promise<NavCategoryData[]> {
  const all = await getAllCategories();
  const roots = all.filter((c) => !c.parent_id);
  return roots.map((root) => ({
    slug: root.slug,
    name: root.name,
    children: all
      .filter((c) => c.parent_id === root.id)
      .map((child) => ({
        slug: child.slug,
        name: child.name,
        subchildren: all
          .filter((c) => c.parent_id === child.id)
          .map((c) => ({ slug: c.slug, name: c.name })),
      })),
  }));
}

export async function getCategoryTree() {
  const supabase = getSupabase();
  const { data } = await supabase
    .from('categories')
    .select('id, slug, name, parent_id, sort_order')
    .eq('is_active', true)
    .order('sort_order');
  const all = (data as (Category & { children?: unknown })[] | null) || [];
  const roots = all.filter((c) => !c.parent_id);
  return roots.map((root) => ({
    ...root,
    children: all.filter((c) => c.parent_id === root.id),
    subchildren: (parentId: string) => all.filter((c) => c.parent_id === parentId),
  }));
}

export async function getAllCategories(): Promise<Category[]> {
  const supabase = getSupabase();
  const { data } = await supabase
    .from('categories')
    .select('id, slug, name, parent_id, sort_order')
    .eq('is_active', true)
    .order('sort_order');
  return (data as Category[] | null) || [];
}

export type CollectionRow = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
};

export async function getCollections(): Promise<CollectionRow[]> {
  const supabase = getSupabase();
  const { data } = await supabase
    .from('collections')
    .select('*')
    .eq('is_active', true)
    .order('sort_order');
  return data || [];
}

export type ReviewRow = {
  id: string;
  product_id: string;
  customer_name: string;
  rating: number;
  title: string | null;
  body: string | null;
  created_at: string;
};

export async function getProductReviews(productId: string): Promise<ReviewRow[]> {
  const supabase = getSupabase();
  const { data } = await supabase
    .from('product_reviews')
    .select('*')
    .eq('product_id', productId)
    .order('created_at', { ascending: false })
    .limit(20);
  return data || [];
}

export async function searchProducts(term: string, limit = 8): Promise<ProductWithCategory[]> {
  const supabase = getSupabase();
  const cleaned = term.trim();
  if (!cleaned) return [];
  const like = `%${cleaned}%`;
  const { data, error } = await supabase
    .from('products')
    .select(SELECT_WITH_CATEGORY)
    .eq('is_active', true)
    .or(
      `name.ilike.${like},sku.ilike.${like},description.ilike.${like},material.ilike.${like},collection.ilike.${like}`
    )
    .limit(limit);
  if (error || !data || data.length === 0) {
    // typo-tolerant fallback: keyword containment match
    const words = cleaned.toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length) {
      const { data: kwData } = await supabase
        .from('products')
        .select(SELECT_WITH_CATEGORY)
        .eq('is_active', true)
        .overlaps('keywords', words)
        .limit(limit);
      return (kwData || []).map(mapRow);
    }
    return [];
  }
  return data.map(mapRow);
}
