import type { BlogFaq } from './types'

export type BlogPayload = {
  title: string
  slug: string
  excerpt: string | null
  content_md: string
  author_name: string
  category_id: string | null
  tags: string[]
  featured_image_url: string | null
  featured_image_alt: string | null
  seo_title: string | null
  meta_description: string | null
  canonical_url: string | null
  og_image_url: string | null
  noindex: boolean
  related_product_slugs: string[]
  faq: BlogFaq[]
  status: 'draft' | 'published'
  published_at: string | null
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)

const str = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : null)

export function parsePayload(
  body: any
): { ok: true; data: BlogPayload } | { ok: false; error: string } {
  const title = str(body?.title)
  if (!title) return { ok: false, error: 'Title is required.' }

  const slug = slugify(str(body?.slug) ?? title)
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return { ok: false, error: 'Slug is invalid.' }

  const status = body?.status === 'published' ? 'published' : 'draft'
  const content_md = typeof body?.content_md === 'string' ? body.content_md : ''
  if (status === 'published' && content_md.trim().length < 50)
    return { ok: false, error: 'Add some content before publishing.' }

  const featured_image_url = str(body?.featured_image_url)
  const featured_image_alt = str(body?.featured_image_alt)
  if (featured_image_url && !featured_image_alt)
    return { ok: false, error: 'Add ALT text for the featured image.' }

  const seo_title = str(body?.seo_title)
  if (seo_title && seo_title.length > 70) return { ok: false, error: 'SEO title must be 70 characters or fewer.' }
  const meta_description = str(body?.meta_description)
  if (meta_description && meta_description.length > 170)
    return { ok: false, error: 'Meta description must be 170 characters or fewer.' }

  const canonical_url = str(body?.canonical_url)
  if (canonical_url && !/^https?:\/\//.test(canonical_url))
    return { ok: false, error: 'Canonical URL must start with http:// or https://.' }

  let published_at: string | null = null
  if (body?.published_at) {
    const d = new Date(body.published_at)
    if (isNaN(+d)) return { ok: false, error: 'Publish date is invalid.' }
    published_at = d.toISOString()
  }
  if (status === 'published' && !published_at) published_at = new Date().toISOString()

  const faq: BlogFaq[] = Array.isArray(body?.faq)
    ? body.faq
        .map((f: any) => ({ question: String(f?.question ?? '').trim(), answer: String(f?.answer ?? '').trim() }))
        .filter((f: BlogFaq) => f.question && f.answer)
    : []

  const tags: string[] = Array.isArray(body?.tags)
    ? [...new Set<string>(body.tags.map((t: unknown) => slugify(String(t))).filter(Boolean))]
    : []

  return {
    ok: true,
    data: {
      title,
      slug,
      excerpt: str(body?.excerpt),
      content_md,
      author_name: str(body?.author_name) ?? 'Team Taaora',
      category_id: str(body?.category_id),
      tags,
      featured_image_url,
      featured_image_alt,
      seo_title,
      meta_description,
      canonical_url,
      og_image_url: str(body?.og_image_url),
      noindex: !!body?.noindex,
      related_product_slugs: Array.isArray(body?.related_product_slugs) ? body.related_product_slugs.map(String) : [],
      faq,
      status,
      published_at,
    },
  }
}
