import Image from "next/image";
import Link from "next/link";
import type { BlogCardPost } from "@/lib/blog/types";
import { BLOG_PATH, formatDate } from "@/lib/blog/config";

export default function BlogCard({ post, priority = false }: { post: BlogCardPost; priority?: boolean }) {
  return (
    <article className="group flex flex-col">
      <Link href={`${BLOG_PATH}/${post.slug}`} className="block overflow-hidden bg-[#F6F2E7]">
        <div className="relative aspect-[4/3]">
          {post.featured_image_url ? (
            <Image
              src={post.featured_image_url}
              alt={post.featured_image_alt || post.title}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
              unoptimized
            />
          ) : null}
        </div>
      </Link>

      <div className="mt-5 flex flex-1 flex-col">
        <p className="text-[13px] text-black/55">
          {post.category ? <span className="text-black/80">{post.category.name}</span> : null}
          {post.category ? <span className="mx-2 text-[#C9A24B]">/</span> : null}
          <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
        </p>

        <h3 className="mt-2 font-[family-name:var(--font-fraunces)] text-[1.35rem] leading-snug tracking-[-0.01em] text-black">
          <Link
            href={`${BLOG_PATH}/${post.slug}`}
            className="bg-gradient-to-r from-[#EBD9A4] to-[#EBD9A4] bg-[length:0%_38%] bg-[position:0_92%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_38%] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            {post.title}
          </Link>
        </h3>

        {post.excerpt ? (
          <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-black/65">{post.excerpt}</p>
        ) : null}
      </div>
    </article>
  );
}
