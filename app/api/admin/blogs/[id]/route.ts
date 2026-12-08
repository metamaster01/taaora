import { NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { supabaseAdmin } from '@/lib/blog/admin-supabase'
import { parsePayload } from '@/lib/blog/admin-payload'

type Ctx = { params: Promise<{ id: string }> }

function refresh(...slugs: (string | undefined)[]) {
  revalidatePath('/blogs')
  slugs.filter(Boolean).forEach((s) => revalidatePath(`/blogs/${s}`))
  revalidatePath('/sitemap.xml')
}

export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params
  const parsed = parsePayload(await req.json().catch(() => null))
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 })

  const { data: prev } = await supabaseAdmin.from('blog_posts').select('slug').eq('id', id).maybeSingle()
  if (!prev) return NextResponse.json({ error: 'Post not found.' }, { status: 404 })

  const { data, error } = await supabaseAdmin
    .from('blog_posts')
    .update(parsed.data)
    .eq('id', id)
    .select('id, slug')
    .single()
  if (error) {
    const msg = error.code === '23505' ? 'That slug is already used by another post.' : error.message
    return NextResponse.json({ error: msg }, { status: error.code === '23505' ? 409 : 500 })
  }

  refresh(prev.slug, data.slug)
  return NextResponse.json({ id: data.id, slug: data.slug })
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params
  const { data, error } = await supabaseAdmin.from('blog_posts').delete().eq('id', id).select('slug').maybeSingle()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  refresh(data?.slug)
  return NextResponse.json({ ok: true })
}
