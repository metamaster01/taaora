import { NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { supabaseAdmin } from '@/lib/blog/admin-supabase'
import { parsePayload } from '@/lib/blog/admin-payload'

// NOTE: relies on your existing admin auth (middleware) covering /api/admin/*.
export async function POST(req: Request) {
  const parsed = parsePayload(await req.json().catch(() => null))
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 })

  const { data, error } = await supabaseAdmin.from('blog_posts').insert(parsed.data).select('id, slug').single()
  if (error) {
    const msg = error.code === '23505' ? 'That slug is already used by another post.' : error.message
    return NextResponse.json({ error: msg }, { status: error.code === '23505' ? 409 : 500 })
  }

  revalidatePath('/blogs')
  revalidatePath(`/blogs/${data.slug}`)
  revalidatePath('/sitemap.xml')
  return NextResponse.json({ id: data.id, slug: data.slug })
}
