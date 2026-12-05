import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  // During build time env may not resolve; runtime client created lazily via getSupabase()
  console.warn('Supabase env vars not set — data features will be unavailable.');
}

let cached: ReturnType<typeof createClient> | null = null;

export function getSupabase() {
  if (!cached) {
    cached = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: true, autoRefreshToken: true },
    });
  }
  return cached;
}

export type Category = {
  id: string;
  slug: string;
  name: string;
  parent_id: string | null;
  description: string | null;
  image_url: string | null;
  sort_order: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  sku: string;
  category_id: string;
  description: string | null;
  images: string[];
  video_url: string | null;
  price: number;
  original_price: number | null;
  material: string | null;
  colors: string[];
  occasions: string[];
  styles: string[];
  stock: number;
  is_bestseller: boolean;
  is_new_arrival: boolean;
  rating: number;
  review_count: number;
  collection: string | null;
  created_at: string;
};
