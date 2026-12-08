import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";

const serif = "font-[family-name:var(--font-fraunces)]";

const components: Components = {
  h2: ({ node: _n, ...p }) => (
    <h2 {...p} className={`${serif} mt-14 mb-4 scroll-mt-28 text-[1.75rem] leading-tight tracking-[-0.015em] text-black sm:text-[2rem]`} />
  ),
  h3: ({ node: _n, ...p }) => (
    <h3 {...p} className={`${serif} mt-10 mb-3 scroll-mt-28 text-[1.35rem] leading-snug text-black`} />
  ),
  p: ({ node: _n, ...p }) => <p {...p} className="my-5 text-[1.0625rem] leading-[1.85] text-black/80" />,
  ul: ({ node: _n, ...p }) => <ul {...p} className="my-5 list-disc space-y-2 pl-6 text-[1.0625rem] leading-[1.8] text-black/80 marker:text-[#C9A24B]" />,
  ol: ({ node: _n, ...p }) => <ol {...p} className="my-5 list-decimal space-y-2 pl-6 text-[1.0625rem] leading-[1.8] text-black/80 marker:text-black/50" />,
  strong: ({ node: _n, ...p }) => <strong {...p} className="font-semibold text-black" />,
  blockquote: ({ node: _n, ...p }) => (
    <blockquote {...p} className={`${serif} my-10 border-l-2 border-[#C9A24B] pl-6 text-[1.4rem] italic leading-snug text-black [&>p]:my-0 [&>p]:text-inherit [&>p]:leading-snug`} />
  ),
  hr: () => <hr className="my-12 border-black/10" />,
  img: ({ node: _n, src, alt }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={typeof src === "string" ? src : ""} alt={alt ?? ""} loading="lazy" className="my-8 w-full" />
  ),
  table: ({ node: _n, ...p }) => (
    <div className="my-8 overflow-x-auto">
      <table {...p} className="w-full border-collapse text-left text-[15px]" />
    </div>
  ),
  th: ({ node: _n, ...p }) => <th {...p} className="border-b border-black/20 px-3 py-2 font-semibold text-black" />,
  td: ({ node: _n, ...p }) => <td {...p} className="border-b border-black/10 px-3 py-2 text-black/75" />,
  a: ({ node: _n, href = "", children }) => {
    const cls =
      "text-black underline decoration-[#C9A24B] decoration-2 underline-offset-4 transition-colors hover:bg-[#F3E7C4]";
    if (href.startsWith("/") || href.startsWith("#")) {
      return <Link href={href} className={cls}>{children}</Link>;
    }
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  },
};

export default function BlogContent({ markdown }: { markdown: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} components={components}>
      {markdown}
    </ReactMarkdown>
  );
}
