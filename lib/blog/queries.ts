import { supabasePublic } from "./supabase";
import type { BlogCardPost, BlogPost } from "./types";

const CARD_COLS =
  "id, slug, title, excerpt, featured_image_url, featured_image_alt, author_name, published_at, category:blog_categories(name, slug)";
const FULL_COLS = `${CARD_COLS}, content_md, tags, seo_title, meta_description, canonical_url, og_image_url, noindex, related_product_slugs, faq, updated_at`;

const nowIso = () => new Date().toISOString();

export async function getPublishedPosts(page = 1, perPage = 9) {
  const from = (page - 1) * perPage;
  const { data, count, error } = await supabasePublic
    .from("blog_posts")
    .select(CARD_COLS, { count: "exact" })
    .eq("status", "published")
    .lte("published_at", nowIso())
    .order("published_at", { ascending: false })
    .range(from, from + perPage - 1);

  if (error) console.error("getPublishedPosts", error.message);
  return {
    posts: (data ?? []) as unknown as BlogCardPost[],
    total: count ?? 0,
  };
}

export async function getPostBySlug(slug: string) {
  const { data, error } = await supabasePublic
    .from("blog_posts")
    .select(FULL_COLS)
    .eq("slug", slug)
    .eq("status", "published")
    .lte("published_at", nowIso())
    .maybeSingle();

  if (error) console.error("getPostBySlug", error.message);
  return (data as unknown as BlogPost) ?? null;
}

export async function getRelatedPosts(currentId: string, limit = 3) {
  const { data } = await supabasePublic
    .from("blog_posts")
    .select(CARD_COLS)
    .eq("status", "published")
    .lte("published_at", nowIso())
    .neq("id", currentId)
    .order("published_at", { ascending: false })
    .limit(limit);
  return (data ?? []) as unknown as BlogCardPost[];
}

export async function getAllPostSlugs() {
  const { data } = await supabasePublic
    .from("blog_posts")
    .select("slug, updated_at, noindex")
    .eq("status", "published")
    .lte("published_at", nowIso());
  return (data ?? []) as { slug: string; updated_at: string; noindex: boolean }[];
}
