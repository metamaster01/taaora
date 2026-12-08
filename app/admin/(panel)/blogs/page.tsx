import Link from 'next/link'
import { Plus } from 'lucide-react'
import { supabaseAdmin } from '@/lib/blog/admin-supabase'
import BlogRowActions from '@/components/admin/BlogRowActions'
import { formatDate } from '@/lib/blog/config'

export const dynamic = 'force-dynamic'

type Row = {
  id: string
  title: string
  slug: string
  status: 'draft' | 'published'
  published_at: string | null
  updated_at: string
  category: { name: string } | null
}

function statusOf(r: Row) {
  if (r.status === 'draft') return { text: 'Draft', cls: 'bg-hair/60 text-muted' }
  if (r.published_at && new Date(r.published_at) > new Date()) return { text: 'Scheduled', cls: 'bg-amber-50 text-bronze' }
  return { text: 'Live', cls: 'bg-emerald-50 text-emerald-700' }
}

export default async function AdminBlogsPage() {
  const { data, error } = await supabaseAdmin
    .from('blog_posts')
    .select('id, title, slug, status, published_at, updated_at, category:blog_categories(name)')
    .order('updated_at', { ascending: false })

  const rows = (data ?? []) as unknown as Row[]

  return (
    <div>
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-fraunces)] text-3xl text-ink">Blogs</h1>
          <p className="mt-1 text-sm text-muted">Write, edit and publish articles for taaora.in/blogs.</p>
        </div>
        <Link href="/admin/blogs/new" className="flex items-center gap-2 bg-ink px-5 py-3 text-[12px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-bronze">
          <Plus className="h-4 w-4" /> New post
        </Link>
      </div>

      {error && <p className="mb-4 text-sm text-red-600">Could not load posts: {error.message}</p>}

      {rows.length === 0 && !error ? (
        <div className="border border-hair bg-white px-6 py-16 text-center">
          <p className="font-[family-name:var(--font-fraunces)] text-xl text-ink">No posts yet</p>
          <p className="mt-1 text-sm text-muted">Your first article is a good place to explain what makes Imperial Wood different.</p>
          <Link href="/admin/blogs/new" className="mt-5 inline-block border-b-2 border-bronze pb-1 text-sm text-ink">Write the first post</Link>
        </div>
      ) : (
        <div className="overflow-x-auto border border-hair bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-hair text-[11px] uppercase tracking-[0.14em] text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="hidden px-4 py-3 font-medium md:table-cell">Category</th>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-hair">
              {rows.map((r) => {
                const s = statusOf(r)
                return (
                  <tr key={r.id} className="hover:bg-[#FAF9F6]">
                    <td className="px-4 py-4">
                      <Link href={`/admin/blogs/${r.id}`} className="font-medium text-ink hover:text-bronze">{r.title}</Link>
                      <p className="text-[12px] text-muted">/blogs/{r.slug}</p>
                    </td>
                    <td className="px-4 py-4"><span className={`px-2 py-0.5 text-[11px] uppercase tracking-[0.12em] ${s.cls}`}>{s.text}</span></td>
                    <td className="hidden px-4 py-4 text-muted md:table-cell">{r.category?.name ?? '—'}</td>
                    <td className="px-4 py-4 text-muted">{formatDate(r.published_at ?? r.updated_at)}</td>
                    <td className="px-4 py-2 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link href={`/admin/blogs/${r.id}`} className="px-2 py-1 text-[12px] uppercase tracking-[0.12em] text-muted hover:text-ink">Edit</Link>
                        <BlogRowActions id={r.id} />
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
