export const SITE_URL = "https://www.taaora.in";
export const BLOG_PATH = "/blogs";
export const POSTS_PER_PAGE = 9;

export type BlogProduct = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  href: string;
};

// Add new products here when the catalogue grows.
export const BLOG_PRODUCTS: Record<string, BlogProduct> = {
  "imperial-wood": {
    slug: "imperial-wood",
    name: "Imperial Wood",
    tagline:
      "A 30% concentration woody Eau de Parfum with citrus, spice and an amber-musk finish.",
    image: "/image-1.webp",
    imageAlt: "TAAORA Imperial Wood 50ml Eau de Parfum",
    href: "/products/imperial-wood",
  },
};

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const readingTime = (md: string) =>
  Math.max(1, Math.ceil(md.trim().split(/\s+/).length / 200));
