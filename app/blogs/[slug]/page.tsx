import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogCard from "@/components/blog/BlogCard";
import BlogContent from "@/components/blog/BlogContent";
import JsonLd from "@/components/blog/JsonLd";
import ProductCallout from "@/components/blog/ProductCallout";
import TableOfContents from "@/components/blog/TableOfContents";
import { extractHeadings } from "@/lib/blog/headings";
import { getAllPostSlugs, getPostBySlug, getRelatedPosts } from "@/lib/blog/queries";
import { BLOG_PATH, SITE_URL, formatDate, readingTime } from "@/lib/blog/config";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getAllPostSlugs()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Article not found", robots: { index: false, follow: false } };

  const title = post.seo_title || post.title;
  const description = post.meta_description || post.excerpt || undefined;
  const url = post.canonical_url || `${SITE_URL}${BLOG_PATH}/${post.slug}`;
  const image = post.og_image_url || post.featured_image_url || undefined;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: post.noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: "TAAORA",
      publishedTime: post.published_at,
      modifiedTime: post.updated_at,
      authors: [post.author_name],
      tags: post.tags,
      images: image ? [{ url: image, alt: post.featured_image_alt || post.title }] : undefined,
    },
    twitter: { card: "summary_large_image", title, description, images: image ? [image] : undefined },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const [related, headings] = [await getRelatedPosts(post.id, 3), extractHeadings(post.content_md)];
  const url = `${SITE_URL}${BLOG_PATH}/${post.slug}`;
  const image = post.og_image_url || post.featured_image_url;

  const schema: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.seo_title || post.title,
      description: post.meta_description || post.excerpt,
      image: image ? [image] : undefined,
      datePublished: post.published_at,
      dateModified: post.updated_at,
      keywords: post.tags.join(", ") || undefined,
      author: { "@type": "Person", name: post.author_name },
      publisher: {
        "@type": "Organization",
        name: "TAAORA",
        logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-new.png` },
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE_URL}${BLOG_PATH}` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  if (post.faq?.length) {
    schema.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faq.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  return (
    <main className="bg-white font-[family-name:var(--font-inter)] text-black">
      <JsonLd data={schema} />

      <Navbar />

      <article>
        <header className="mx-auto max-w-3xl px-5 pb-10 pt-12 text-center sm:px-8 sm:pt-20">
          <nav aria-label="Breadcrumb" className="text-[13px] text-black/50">
            <ol className="flex flex-wrap items-center justify-center gap-x-2">
              <li><Link href="/" className="hover:text-black">Home</Link></li>
              <li aria-hidden className="text-[#C9A24B]">/</li>
              <li><Link href={BLOG_PATH} className="hover:text-black">Journal</Link></li>
            </ol>
          </nav>

          <h1 className="mt-8 font-[family-name:var(--font-fraunces)] text-[2.4rem] leading-[1.08] tracking-[-0.025em] sm:text-5xl lg:text-[3.5rem]">
            {post.title}
          </h1>
          {post.excerpt ? (
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-black/65">{post.excerpt}</p>
          ) : null}
          <p className="mt-7 text-[13px] text-black/55">
            {post.author_name}
            <span className="mx-2 text-[#C9A24B]">/</span>
            <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
            <span className="mx-2 text-[#C9A24B]">/</span>
            {readingTime(post.content_md)} min read
          </p>
        </header>

        {post.featured_image_url ? (
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="relative aspect-[16/9] overflow-hidden bg-[#F6F2E7]">
              <Image
                src={post.featured_image_url}
                alt={post.featured_image_alt || post.title}
                fill
                priority
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
        ) : null}

        <div className="mx-auto mt-14 grid max-w-5xl gap-12 px-5 sm:px-8 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <TableOfContents headings={headings} />
          </aside>

          <div className="min-w-0 max-w-[40rem]">
            <BlogContent markdown={post.content_md} />

            {post.faq?.length ? (
              <section className="mt-14" aria-labelledby="faq-heading">
                <h2 id="faq-heading" className="font-[family-name:var(--font-fraunces)] text-[1.75rem] tracking-[-0.015em]">
                  Frequently asked questions
                </h2>
                <div className="mt-5 divide-y divide-black/10 border-y border-black/10">
                  {post.faq.map((f) => (
                    <details key={f.question} className="group py-4">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-black">
                        {f.question}
                        <span aria-hidden className="text-[#B8913A] transition-transform group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-3 leading-relaxed text-black/70">{f.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            <ProductCallout slugs={post.related_product_slugs} />

            {post.tags.length ? (
              <p className="text-[13px] text-black/50">
                {post.tags.map((t) => `#${t}`).join("  ")}
              </p>
            ) : null}
          </div>
        </div>
      </article>

      {related.length ? (
        <section className="mt-24 border-t border-black/10">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <h2 className="font-[family-name:var(--font-fraunces)] text-3xl tracking-[-0.015em]">Keep reading</h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <BlogCard key={p.id} post={p} />)}
            </div>
          </div>
        </section>
      ) : null}


      <Footer />
    </main>
  );
}
