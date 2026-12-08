import Image from "next/image";
import Link from "next/link";
import { BLOG_PRODUCTS } from "@/lib/blog/config";

export default function ProductCallout({ slugs }: { slugs: string[] }) {
  const products = (slugs.length ? slugs : ["imperial-wood"])
    .map((s) => BLOG_PRODUCTS[s])
    .filter(Boolean);
  if (!products.length) return null;

  return (
    <div className="my-14 space-y-6">
      {products.map((p) => (
        <aside key={p.slug} className="grid items-center gap-6 border border-[#E6D6A3] bg-[#FBF7EC] p-5 sm:grid-cols-[180px_1fr] sm:p-6">
          <Link href={p.href} className="relative block aspect-square overflow-hidden bg-white">
            <Image src={p.image} alt={p.imageAlt} fill sizes="180px" className="object-cover" />
          </Link>
          <div>
            <h3 className="font-[family-name:var(--font-fraunces)] text-2xl text-black">{p.name}</h3>
            <p className="mt-2 max-w-md text-[15px] leading-relaxed text-black/70">{p.tagline}</p>
            <Link
              href={p.href}
              className="mt-5 inline-block bg-black px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#B8913A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              Shop {p.name}
            </Link>
          </div>
        </aside>
      ))}
    </div>
  );
}
