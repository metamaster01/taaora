'use client'

import { useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Bold, Eye, Heading2, Heading3, ImagePlus, Italic, Link2, List, ListOrdered,
  Loader2, Pencil, Plus, Quote, Trash2, ExternalLink, ShoppingBag,
} from 'lucide-react'
import BlogContent from '@/components/blog/BlogContent'
import { BLOG_PRODUCTS, SITE_URL } from '@/lib/blog/config'
import { slugify } from '@/lib/blog/admin-payload'
import type { BlogFaq } from '@/lib/blog/types'

export type BlogFormInitial = {
  id?: string
  title: string
  slug: string
  excerpt: string
  content_md: string
  author_name: string
  category_id: string
  tags: string
  featured_image_url: string
  featured_image_alt: string
  seo_title: string
  meta_description: string
  canonical_url: string
  og_image_url: string
  noindex: boolean
  related_product_slugs: string[]
  faq: BlogFaq[]
  status: 'draft' | 'published'
  published_at: string // ISO or ''
}

export const EMPTY_BLOG: BlogFormInitial = {
  title: '', slug: '', excerpt: '', content_md: '', author_name: 'Team Taaora', category_id: '', tags: '',
  featured_image_url: '', featured_image_alt: '', seo_title: '', meta_description: '', canonical_url: '',
  og_image_url: '', noindex: false, related_product_slugs: ['imperial-wood'], faq: [], status: 'draft', published_at: '',
}

type Category = { id: string; name: string }

const toLocalInput = (iso: string) => {
  if (!iso) return ''
  const d = new Date(iso)
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`
}

async function uploadImage(file: File): Promise<string> {
  const fd = new FormData()
  fd.append('file', file)
  const res = await fetch('/api/admin/blogs/upload', { method: 'POST', body: fd })
  const json = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(json.error || 'Upload failed.')
  return json.url
}

const input =
  'w-full border border-hair bg-white px-3 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none'
const label = 'mb-1.5 block text-[12px] font-medium uppercase tracking-[0.14em] text-muted'
const card = 'border border-hair bg-white p-5'

function Counter({ value, min, max }: { value: number; min: number; max: number }) {
  const tone = value === 0 ? 'text-muted' : value > max ? 'text-red-600' : value >= min ? 'text-emerald-700' : 'text-bronze'
  return <span className={`text-[12px] tabular-nums ${tone}`}>{value}/{max}</span>
}

export default function BlogForm({ initial, categories }: { initial: BlogFormInitial; categories: Category[] }) {
  const router = useRouter()
  const [f, setF] = useState<BlogFormInitial>({ ...initial, published_at: toLocalInput(initial.published_at) })
  const [slugTouched, setSlugTouched] = useState(!!initial.id)
  const [preview, setPreview] = useState(false)
  const [busy, setBusy] = useState<null | 'draft' | 'published' | 'delete' | 'feat' | 'inline'>(null)
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null)
  const area = useRef<HTMLTextAreaElement>(null)
  const inlineFile = useRef<HTMLInputElement>(null)

  const set = <K extends keyof BlogFormInitial>(k: K, v: BlogFormInitial[K]) => setF((p) => ({ ...p, [k]: v }))

  const finalSlug = f.slug || slugify(f.title)
  const isLive = f.status === 'published' && (!f.published_at || new Date(f.published_at) <= new Date())

  /* ---------- editor helpers ---------- */
  function edit(fn: (sel: string, before: string, after: string) => { text: string; select?: [number, number] }) {
    const el = area.current
    if (!el) return
    const { selectionStart: s, selectionEnd: e, value } = el
    const out = fn(value.slice(s, e), value.slice(0, s), value.slice(e))
    set('content_md', out.text)
    requestAnimationFrame(() => {
      el.focus()
      if (out.select) el.setSelectionRange(...out.select)
    })
  }
  const wrap = (b: string, a: string, ph: string) =>
    edit((sel, before, after) => {
      const mid = sel || ph
      return { text: before + b + mid + a + after, select: [before.length + b.length, before.length + b.length + mid.length] }
    })
  const linePrefix = (prefix: string, ph: string) =>
    edit((sel, before, after) => {
      const lead = before && !before.endsWith('\n') ? '\n\n' : ''
      const mid = sel || ph
      const lines = mid.split('\n').map((l, i) => (prefix === '1. ' ? `${i + 1}. ` : prefix) + l).join('\n')
      return { text: before + lead + lines + '\n\n' + after.replace(/^\n+/, ''), select: [before.length + lead.length, before.length + lead.length + lines.length] }
    })
  const insertLink = (href?: string) => {
    const url = href ?? window.prompt('Link URL (use /products/imperial-wood for internal links)')
    if (!url) return
    wrap('[', `](${url})`, 'link text')
  }
  async function insertInline(file: File) {
    const alt = window.prompt('ALT text for this image (describe it briefly)')
    if (alt === null) return
    setBusy('inline')
    try {
      const url = await uploadImage(file)
      edit((_s, before, after) => ({ text: `${before}\n\n![${alt}](${url})\n\n${after}` }))
    } catch (e: any) {
      setMsg({ kind: 'err', text: e.message })
    } finally {
      setBusy(null)
    }
  }

  async function onFeatured(file?: File) {
    if (!file) return
    setBusy('feat')
    setMsg(null)
    try {
      set('featured_image_url', await uploadImage(file))
    } catch (e: any) {
      setMsg({ kind: 'err', text: e.message })
    } finally {
      setBusy(null)
    }
  }

  /* ---------- save / delete ---------- */
  async function save(status: 'draft' | 'published') {
    setBusy(status)
    setMsg(null)
    const body = {
      ...f,
      slug: finalSlug,
      status,
      tags: f.tags.split(',').map((t) => t.trim()).filter(Boolean),
      published_at: f.published_at ? new Date(f.published_at).toISOString() : status === 'published' ? new Date().toISOString() : null,
    }
    try {
      const res = await fetch(f.id ? `/api/admin/blogs/${f.id}` : '/api/admin/blogs', {
        method: f.id ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || 'Could not save.')
      setF((p) => ({ ...p, id: json.id, slug: json.slug, status, published_at: toLocalInput(body.published_at ?? '') }))
      setSlugTouched(true)
      setMsg({ kind: 'ok', text: status === 'published' ? 'Published.' : 'Draft saved.' })
      if (!f.id) router.replace(`/admin/blogs/${json.id}`)
      else router.refresh()
    } catch (e: any) {
      setMsg({ kind: 'err', text: e.message })
    } finally {
      setBusy(null)
    }
  }

  async function remove() {
    if (!f.id || !window.confirm('Delete this post permanently? This cannot be undone.')) return
    setBusy('delete')
    const res = await fetch(`/api/admin/blogs/${f.id}`, { method: 'DELETE' })
    if (res.ok) router.replace('/admin/blogs')
    else {
      setBusy(null)
      setMsg({ kind: 'err', text: 'Could not delete the post.' })
    }
  }

  /* ---------- faq ---------- */
  const setFaq = (i: number, patch: Partial<BlogFaq>) =>
    set('faq', f.faq.map((q, idx) => (idx === i ? { ...q, ...patch } : q)))

  const tools = useMemo(
    () => [
      { icon: Heading2, title: 'Heading (H2)', run: () => linePrefix('## ', 'Section heading') },
      { icon: Heading3, title: 'Subheading (H3)', run: () => linePrefix('### ', 'Subheading') },
      { icon: Bold, title: 'Bold', run: () => wrap('**', '**', 'bold text') },
      { icon: Italic, title: 'Italic', run: () => wrap('*', '*', 'italic text') },
      { icon: List, title: 'Bullet list', run: () => linePrefix('- ', 'List item') },
      { icon: ListOrdered, title: 'Numbered list', run: () => linePrefix('1. ', 'List item') },
      { icon: Quote, title: 'Quote', run: () => linePrefix('> ', 'Quote') },
      { icon: Link2, title: 'Link', run: () => insertLink() },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href="/admin/blogs" className="text-[12px] uppercase tracking-[0.14em] text-muted hover:text-ink">
            Back to blogs
          </Link>
          <h1 className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl text-ink">
            {f.id ? 'Edit blog post' : 'New blog post'}
          </h1>
        </div>
        {f.id && isLive && (
          <Link
            href={`/blogs/${f.slug}`}
            target="_blank"
            className="flex items-center gap-1.5 text-[12px] uppercase tracking-[0.14em] text-muted hover:text-ink"
          >
            View live post <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        {/* ================= MAIN ================= */}
        <div className="space-y-6">
          <div className={card}>
            <label className={label} htmlFor="title">Title</label>
            <input
              id="title"
              className={`${input} font-[family-name:var(--font-fraunces)] text-xl`}
              placeholder="e.g. How to choose a woody perfume"
              value={f.title}
              onChange={(e) => {
                set('title', e.target.value)
                if (!slugTouched) set('slug', slugify(e.target.value))
              }}
            />

            <label className={`${label} mt-5`} htmlFor="slug">URL slug</label>
            <div className="flex items-center border border-hair bg-white focus-within:border-ink">
              <span className="hidden select-none pl-3 text-sm text-muted sm:block">taaora.in/blogs/</span>
              <input
                id="slug"
                className="w-full bg-transparent px-3 py-2.5 text-sm text-ink focus:outline-none"
                value={f.slug}
                onChange={(e) => {
                  setSlugTouched(true)
                  set('slug', slugify(e.target.value))
                }}
              />
            </div>
            {f.id && isLive && <p className="mt-1.5 text-[12px] text-bronze">Changing the slug of a live post changes its URL and breaks existing links.</p>}

            <label className={`${label} mt-5`} htmlFor="excerpt">Excerpt</label>
            <textarea
              id="excerpt"
              rows={3}
              className={input}
              placeholder="One or two sentences shown on blog cards and under the title."
              value={f.excerpt}
              onChange={(e) => set('excerpt', e.target.value)}
            />
          </div>

          {/* ---- content editor ---- */}
          <div className={card}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <span className={`${label} mb-0`}>Content</span>
              <div className="flex border border-hair text-[12px]">
                <button type="button" onClick={() => setPreview(false)} className={`flex items-center gap-1.5 px-3 py-1.5 ${!preview ? 'bg-ink text-white' : 'text-muted hover:text-ink'}`}>
                  <Pencil className="h-3.5 w-3.5" /> Write
                </button>
                <button type="button" onClick={() => setPreview(true)} className={`flex items-center gap-1.5 px-3 py-1.5 ${preview ? 'bg-ink text-white' : 'text-muted hover:text-ink'}`}>
                  <Eye className="h-3.5 w-3.5" /> Preview
                </button>
              </div>
            </div>

            {!preview ? (
              <>
                <div className="flex flex-wrap items-center gap-1 border border-b-0 border-hair bg-[#FAF9F6] p-1.5">
                  {tools.map(({ icon: Icon, title, run }) => (
                    <button key={title} type="button" title={title} aria-label={title} onClick={run} className="p-2 text-muted hover:bg-white hover:text-ink">
                      <Icon className="h-4 w-4" />
                    </button>
                  ))}
                  <span className="mx-1 h-5 w-px bg-hair" />
                  <button type="button" title="Insert image" aria-label="Insert image" onClick={() => inlineFile.current?.click()} className="p-2 text-muted hover:bg-white hover:text-ink">
                    {busy === 'inline' ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
                  </button>
                  {Object.values(BLOG_PRODUCTS).map((p) => (
                    <button key={p.slug} type="button" onClick={() => insertLink(p.href)} className="ml-1 flex items-center gap-1.5 px-2.5 py-1.5 text-[12px] text-bronze hover:bg-white">
                      <ShoppingBag className="h-3.5 w-3.5" /> Link to {p.name}
                    </button>
                  ))}
                  <input
                    ref={inlineFile}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      e.target.value = ''
                      if (file) insertInline(file)
                    }}
                  />
                </div>
                <textarea
                  ref={area}
                  rows={24}
                  className="w-full border border-hair bg-white p-4 font-mono text-[13.5px] leading-relaxed text-ink focus:border-ink focus:outline-none"
                  placeholder={'Write in Markdown.\n\n## Use H2 for main sections\n\nParagraph text with a [link to the product](/products/imperial-wood).'}
                  value={f.content_md}
                  onChange={(e) => set('content_md', e.target.value)}
                />
                <p className="mt-2 text-[12px] text-muted">
                  The page title is already the H1, so use H2 and H3 inside the article. Use internal links like <code>/products/imperial-wood</code>.
                </p>
              </>
            ) : (
              <div className="min-h-[24rem] border border-hair bg-white p-6 font-[family-name:var(--font-inter)]">
                {f.content_md.trim() ? <BlogContent markdown={f.content_md} /> : <p className="text-sm text-muted">Nothing to preview yet.</p>}
              </div>
            )}
          </div>

          {/* ---- FAQ ---- */}
          <div className={card}>
            <div className="flex items-center justify-between">
              <div>
                <span className={`${label} mb-0`}>FAQ (optional)</span>
                <p className="text-[12px] text-muted">Shown at the end of the post and added to Google as FAQ data.</p>
              </div>
              <button type="button" onClick={() => set('faq', [...f.faq, { question: '', answer: '' }])} className="flex items-center gap-1.5 border border-hair px-3 py-1.5 text-[12px] text-ink hover:border-ink">
                <Plus className="h-3.5 w-3.5" /> Add question
              </button>
            </div>
            <div className="mt-4 space-y-4">
              {f.faq.map((q, i) => (
                <div key={i} className="space-y-2 border border-hair p-3">
                  <input className={input} placeholder="Question" value={q.question} onChange={(e) => setFaq(i, { question: e.target.value })} />
                  <textarea rows={2} className={input} placeholder="Answer" value={q.answer} onChange={(e) => setFaq(i, { answer: e.target.value })} />
                  <button type="button" onClick={() => set('faq', f.faq.filter((_, idx) => idx !== i))} className="flex items-center gap-1 text-[12px] text-muted hover:text-red-600">
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================= SIDEBAR ================= */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className={card}>
            <div className="mb-4 flex items-center justify-between">
              <span className={`${label} mb-0`}>Status</span>
              <span className={`px-2 py-0.5 text-[11px] uppercase tracking-[0.12em] ${
                f.status === 'draft' ? 'bg-hair/60 text-muted' : isLive ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-bronze'
              }`}>
                {f.status === 'draft' ? 'Draft' : isLive ? 'Live' : 'Scheduled'}
              </span>
            </div>

            <label className={label} htmlFor="pub">Publish date</label>
            <input id="pub" type="datetime-local" className={input} value={f.published_at} onChange={(e) => set('published_at', e.target.value)} />
            <p className="mt-1.5 text-[12px] text-muted">Leave empty to publish now. A future date schedules the post.</p>

            {msg && (
              <p role="status" className={`mt-4 text-sm ${msg.kind === 'ok' ? 'text-emerald-700' : 'text-red-600'}`}>{msg.text}</p>
            )}

            <div className="mt-5 grid gap-2">
              <button
                type="button"
                disabled={!!busy}
                onClick={() => save('published')}
                className="flex items-center justify-center gap-2 bg-ink px-4 py-3 text-[12px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-bronze disabled:opacity-50"
              >
                {busy === 'published' && <Loader2 className="h-4 w-4 animate-spin" />}
                {f.status === 'published' ? 'Update post' : 'Publish'}
              </button>
              <button
                type="button"
                disabled={!!busy}
                onClick={() => save('draft')}
                className="flex items-center justify-center gap-2 border border-hair px-4 py-3 text-[12px] font-medium uppercase tracking-[0.16em] text-ink hover:border-ink disabled:opacity-50"
              >
                {busy === 'draft' && <Loader2 className="h-4 w-4 animate-spin" />}
                {f.status === 'published' ? 'Unpublish to draft' : 'Save draft'}
              </button>
              {f.id && (
                <button type="button" disabled={!!busy} onClick={remove} className="mt-1 flex items-center justify-center gap-1.5 py-2 text-[12px] text-muted hover:text-red-600 disabled:opacity-50">
                  <Trash2 className="h-3.5 w-3.5" /> Delete post
                </button>
              )}
            </div>
          </div>

          {/* featured image */}
          <div className={card}>
            <span className={label}>Featured image</span>
            {f.featured_image_url ? (
              <div className="relative mb-3 aspect-[16/10] overflow-hidden bg-[#F6F2E7]">
                <Image src={f.featured_image_url} alt={f.featured_image_alt || 'Featured image preview'} fill sizes="340px" className="object-cover" />
              </div>
            ) : null}
            <label className="flex cursor-pointer items-center justify-center gap-2 border border-dashed border-hair px-3 py-3 text-sm text-muted hover:border-ink hover:text-ink">
              {busy === 'feat' ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
              {f.featured_image_url ? 'Replace image' : 'Upload image'}
              <input type="file" accept="image/*" hidden onChange={(e) => { onFeatured(e.target.files?.[0]); e.target.value = '' }} />
            </label>
            <p className="mt-1.5 text-[12px] text-muted">Best at 1600×900 (16:9), WebP or JPG, under 5 MB.</p>

            <label className={`${label} mt-4`} htmlFor="alt">ALT text</label>
            <input id="alt" className={input} placeholder="Describe the image for screen readers and Google" value={f.featured_image_alt} onChange={(e) => set('featured_image_alt', e.target.value)} />
            {f.featured_image_url && (
              <button type="button" onClick={() => setF((p) => ({ ...p, featured_image_url: '', featured_image_alt: '' }))} className="mt-2 text-[12px] text-muted hover:text-red-600">
                Remove image
              </button>
            )}
          </div>

          {/* SEO */}
          <div className={card}>
            <span className={label}>Search appearance</span>
            <div className="mb-4 border border-hair bg-[#FAF9F6] p-3">
              <p className="truncate text-[12px] text-muted">{SITE_URL.replace('https://', '')} › blogs › {finalSlug || 'your-slug'}</p>
              <p className="mt-0.5 line-clamp-2 text-[16px] leading-snug text-[#1a0dab]">{f.seo_title || f.title || 'Post title'}</p>
              <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-muted">{f.meta_description || f.excerpt || 'Meta description will appear here.'}</p>
            </div>

            <div className="flex items-center justify-between">
              <label className={label} htmlFor="seot">SEO title</label>
              <Counter value={f.seo_title.length} min={40} max={60} />
            </div>
            <input id="seot" maxLength={70} className={input} placeholder={f.title || 'Defaults to the post title'} value={f.seo_title} onChange={(e) => set('seo_title', e.target.value)} />

            <div className="mt-4 flex items-center justify-between">
              <label className={label} htmlFor="meta">Meta description</label>
              <Counter value={f.meta_description.length} min={120} max={160} />
            </div>
            <textarea id="meta" rows={3} maxLength={170} className={input} placeholder="Defaults to the excerpt" value={f.meta_description} onChange={(e) => set('meta_description', e.target.value)} />

            <details className="mt-4">
              <summary className="cursor-pointer text-[12px] uppercase tracking-[0.14em] text-muted hover:text-ink">Advanced</summary>
              <div className="mt-3 space-y-3">
                <div>
                  <label className={label} htmlFor="canon">Canonical URL</label>
                  <input id="canon" className={input} placeholder="Leave empty to use this post's own URL" value={f.canonical_url} onChange={(e) => set('canonical_url', e.target.value)} />
                </div>
                <div>
                  <label className={label} htmlFor="og">Social share image URL</label>
                  <input id="og" className={input} placeholder="Defaults to the featured image" value={f.og_image_url} onChange={(e) => set('og_image_url', e.target.value)} />
                </div>
                <label className="flex items-start gap-2 text-sm text-ink">
                  <input type="checkbox" className="mt-1" checked={f.noindex} onChange={(e) => set('noindex', e.target.checked)} />
                  <span>Hide from Google (noindex)<span className="block text-[12px] text-muted">Also removes it from the sitemap.</span></span>
                </label>
              </div>
            </details>
          </div>

          {/* organise */}
          <div className={card}>
            <span className={label}>Details</span>
            <label className={label} htmlFor="cat">Category</label>
            <select id="cat" className={input} value={f.category_id} onChange={(e) => set('category_id', e.target.value)}>
              <option value="">No category</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>

            <label className={`${label} mt-4`} htmlFor="tags">Tags</label>
            <input id="tags" className={input} placeholder="woody perfume, unisex, gifting" value={f.tags} onChange={(e) => set('tags', e.target.value)} />

            <label className={`${label} mt-4`} htmlFor="author">Author</label>
            <input id="author" className={input} value={f.author_name} onChange={(e) => set('author_name', e.target.value)} />
          </div>

          <div className={card}>
            <span className={label}>Product cards at the end</span>
            {Object.values(BLOG_PRODUCTS).map((p) => (
              <label key={p.slug} className="flex items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={f.related_product_slugs.includes(p.slug)}
                  onChange={(e) =>
                    set('related_product_slugs', e.target.checked ? [...f.related_product_slugs, p.slug] : f.related_product_slugs.filter((s) => s !== p.slug))
                  }
                />
                {p.name}
              </label>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
