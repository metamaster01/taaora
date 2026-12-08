export type BlogFaq = { question: string; answer: string };

export type BlogCategory = { name: string; slug: string };

export type BlogCardPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  featured_image_url: string | null;
  featured_image_alt: string | null;
  author_name: string;
  published_at: string;
  category: BlogCategory | null;
};

export type BlogPost = BlogCardPost & {
  content_md: string;
  tags: string[];
  seo_title: string | null;
  meta_description: string | null;
  canonical_url: string | null;
  og_image_url: string | null;
  noindex: boolean;
  related_product_slugs: string[];
  faq: BlogFaq[];
  updated_at: string;
};
