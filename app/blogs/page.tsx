import type { Metadata } from "next";
import Link from "next/link";
import BlogCard from "@/components/blog/BlogCard";
import FeaturedPost from "@/components/blog/FeaturedPost";
import JsonLd from "@/components/blog/JsonLd";
import { getPublishedPosts } from "@/lib/blog/queries";
import { BLOG_PATH, POSTS_PER_PAGE, SITE_URL } from "@/lib/blog/config";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const revalidate = 300;

type Props = { searchParams: Promise<{ page?: string }> };

const pageNum = (v?: string) => Math.max(1, parseInt(v ?? "1", 10) || 1);

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const page = pageNum((await searchParams).page);
  const url = `${SITE_URL}${BLOG_PATH}${page > 1 ? `?page=${page}` : ""}`;
  const title = page > 1 ? `The Taaora Journal – Page ${page}` : "The Taaora Journal | Perfume Guides & Fragrance Notes";
  const description =
    "Guides on choosing, wearing and layering perfume, plus notes on woody fragrances and the craft behind TAAORA Imperial Wood.";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: "TAAORA" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function BlogIndexPage({ searchParams }: Props) {
  const page = pageNum((await searchParams).page);
  const { posts, total } = await getPublishedPosts(page, POSTS_PER_PAGE);
  const totalPages = Math.max(1, Math.ceil(total / POSTS_PER_PAGE));

  const featured = page === 1 ? posts[0] : undefined;
  const rest = featured ? posts.slice(1) : posts;

  return (
    <main className="bg-white font-[family-name:var(--font-inter)] text-black">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "The Taaora Journal",
          url: `${SITE_URL}${BLOG_PATH}`,
          publisher: { "@type": "Organization", name: "TAAORA", url: SITE_URL },
        }}
      />

      <Navbar />

      <header className="mx-auto max-w-6xl px-5 pb-12 pt-16 sm:px-8 sm:pt-24">
        <h1 className="max-w-3xl font-[family-name:var(--font-fraunces)] text-[2.75rem] leading-[1.04] tracking-[-0.025em] sm:text-6xl lg:text-7xl">
          The Taaora Journal
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-black/65">
          Guides to choosing, wearing and layering fragrance, written for people who would rather smell
          like themselves.
        </p>
        <div className="mt-10 h-px w-full bg-gradient-to-r from-[#C9A24B] via-black/10 to-transparent" />
      </header>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        {posts.length === 0 ? (
          <div className="py-16">
            <p className="font-[family-name:var(--font-fraunces)] text-2xl">The first articles are on their way.</p>
            <p className="mt-3 text-black/65">In the meantime, meet the fragrance we make.</p>
            <Link
              href="/products/imperial-wood"
              className="mt-6 inline-block bg-black px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#B8913A]"
            >
              Shop Imperial Wood
            </Link>
          </div>
        ) : (
          <>
            {featured ? <FeaturedPost post={featured} /> : null}

            {rest.length > 0 ? (
              <div className={`grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 ${featured ? "mt-20" : ""}`}>
                {rest.map((p) => (
                  <BlogCard key={p.id} post={p} />
                ))}
              </div>
            ) : null}

            {totalPages > 1 ? (
              <nav aria-label="Pagination" className="mt-16 flex items-center justify-between border-t border-black/10 pt-6 text-sm">
                {page > 1 ? (
                  <Link
                    rel="prev"
                    href={page === 2 ? BLOG_PATH : `${BLOG_PATH}?page=${page - 1}`}
                    className="border-b-2 border-[#C9A24B] pb-1 hover:bg-[#F3E7C4]"
                  >
                    Newer articles
                  </Link>
                ) : <span />}
                <span className="text-black/50">Page {page} of {totalPages}</span>
                {page < totalPages ? (
                  <Link rel="next" href={`${BLOG_PATH}?page=${page + 1}`} className="border-b-2 border-[#C9A24B] pb-1 hover:bg-[#F3E7C4]">
                    Older articles
                  </Link>
                ) : <span />}
              </nav>
            ) : null}
          </>
        )}
      </section>

      <section className="bg-[#FBF7EC]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="font-[family-name:var(--font-fraunces)] text-3xl tracking-[-0.015em]">One fragrance, made well.</h2>
            <p className="mt-2 max-w-md text-black/65">Imperial Wood is a 30% concentration woody Eau de Parfum.</p>
          </div>
          <Link
            href="/products/imperial-wood"
            className="bg-black px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#B8913A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            Shop Imperial Wood
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
