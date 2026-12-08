import GithubSlugger from "github-slugger";

export type Heading = { id: string; text: string; level: 2 | 3 };

// Same slug algorithm as rehype-slug, so TOC anchors match rendered ids.
export function extractHeadings(md: string): Heading[] {
  const slugger = new GithubSlugger();
  const out: Heading[] = [];
  let inFence = false;
  for (const line of md.split("\n")) {
    if (line.trim().startsWith("```")) inFence = !inFence;
    if (inFence) continue;
    const m = /^(#{2,3})\s+(.+?)\s*#*$/.exec(line);
    if (!m) continue;
    const text = m[2].replace(/[*_`[\]]/g, "").replace(/\(.*?\)/g, "").trim();
    out.push({ id: slugger.slug(text), text, level: m[1].length as 2 | 3 });
  }
  return out;
}
