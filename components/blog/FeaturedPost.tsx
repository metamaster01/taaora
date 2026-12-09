import Image from "next/image";
import Link from "next/link";
import type { BlogCardPost } from "@/lib/blog/types";
import { BLOG_PATH, formatDate } from "@/lib/blog/config";

export default function FeaturedPost({ post }: { post: BlogCardPost }) {
  const href = `${BLOG_PATH}/${post.slug}`;
  return (
    <article className="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
      <Link href={href} className="group relative block aspect-[16/11] overflow-hidden bg-[#F6F2E7]">
        {post.featured_image_url ? (
          <Image
            src={post.featured_image_url}
            alt={post.featured_image_alt || post.title}
            fill
            priority
            sizes="(min-width: 1024px) 700px, 100vw"
            className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
            unoptimized
          />
        ) : null}
      </Link>

      <div>
        <p className="text-[13px] text-black/55">
          {post.category ? <span className="text-black/80">{post.category.name}</span> : null}
          {post.category ? <span className="mx-2 text-[#C9A24B]">/</span> : null}
          <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
        </p>
        <h2 className="mt-4 font-[family-name:var(--font-fraunces)] text-3xl leading-[1.1] tracking-[-0.02em] text-black sm:text-4xl lg:text-[2.75rem]">
          <Link href={href} className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">
            {post.title}
          </Link>
        </h2>
        {post.excerpt ? (
          <p className="mt-5 max-w-md text-base leading-relaxed text-black/65">{post.excerpt}</p>
        ) : null}
        <Link
          href={href}
          className="mt-7 inline-block border-b-2 border-[#C9A24B] pb-1 text-sm font-medium text-black transition-colors hover:bg-[#F3E7C4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          Read the article
        </Link>
      </div>
    </article>
  );
}
