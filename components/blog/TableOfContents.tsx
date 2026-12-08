import type { Heading } from "@/lib/blog/headings";

export default function TableOfContents({ headings }: { headings: Heading[] }) {
  if (headings.length < 3) return null;
  return (
    <nav aria-label="Table of contents" className="lg:sticky lg:top-28">
      <p className="font-[family-name:var(--font-fraunces)] text-lg text-black">In this article</p>
      <ul className="mt-4 space-y-3 border-l border-black/10 text-[14px] leading-snug">
        {headings.map((h) => (
          <li key={h.id} className={h.level === 3 ? "pl-7" : "pl-4"}>
            <a href={`#${h.id}`} className="text-black/60 transition-colors hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-black">
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
