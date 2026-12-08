import BlogForm, { EMPTY_BLOG } from '@/components/admin/BlogForm'
import { supabaseAdmin } from '@/lib/blog/admin-supabase'

export const dynamic = 'force-dynamic'

export default async function NewBlogPage() {
  const { data } = await supabaseAdmin.from('blog_categories').select('id, name').order('name')
  return <BlogForm initial={EMPTY_BLOG} categories={data ?? []} />
}
