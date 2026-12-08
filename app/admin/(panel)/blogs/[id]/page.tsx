import { notFound } from 'next/navigation'
import BlogForm, { type BlogFormInitial } from '@/components/admin/BlogForm'
import { supabaseAdmin } from '@/lib/blog/admin-supabase'

export const dynamic = 'force-dynamic'

export default async function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [{ data: p }, { data: cats }] = await Promise.all([
    supabaseAdmin.from('blog_posts').select('*').eq('id', id).maybeSingle(),
    supabaseAdmin.from('blog_categories').select('id, name').order('name'),
  ])
  if (!p) notFound()

  const initial: BlogFormInitial = {
    id: p.id,
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt ?? '',
    content_md: p.content_md ?? '',
    author_name: p.author_name,
    category_id: p.category_id ?? '',
    tags: (p.tags ?? []).join(', '),
    featured_image_url: p.featured_image_url ?? '',
    featured_image_alt: p.featured_image_alt ?? '',
    seo_title: p.seo_title ?? '',
    meta_description: p.meta_description ?? '',
    canonical_url: p.canonical_url ?? '',
    og_image_url: p.og_image_url ?? '',
    noindex: p.noindex,
    related_product_slugs: p.related_product_slugs ?? [],
    faq: p.faq ?? [],
    status: p.status,
    published_at: p.published_at ?? '',
  }

  return <BlogForm key={p.id} initial={initial} categories={cats ?? []} />
}
