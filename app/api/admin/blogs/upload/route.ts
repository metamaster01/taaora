import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/blog/admin-supabase'

const ALLOWED = new Map([
  ['image/jpeg', 'jpg'],
  ['image/png', 'png'],
  ['image/webp', 'webp'],
  ['image/avif', 'avif'],
  ['image/gif', 'gif'],
])
const MAX = 5 * 1024 * 1024

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null)
  const file = form?.get('file')
  if (!(file instanceof File)) return NextResponse.json({ error: 'No file received.' }, { status: 400 })

  const ext = ALLOWED.get(file.type)
  if (!ext) return NextResponse.json({ error: 'Use a JPG, PNG, WebP, AVIF or GIF image.' }, { status: 400 })
  if (file.size > MAX) return NextResponse.json({ error: 'Image must be under 5 MB.' }, { status: 400 })

  const base = file.name
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 50) || 'image'
  const d = new Date()
  const path = `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${Date.now()}-${base}.${ext}`

  const { error } = await supabaseAdmin.storage
    .from('blog-images')
    .upload(path, Buffer.from(await file.arrayBuffer()), { contentType: file.type, cacheControl: '31536000' })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const { data } = supabaseAdmin.storage.from('blog-images').getPublicUrl(path)
  return NextResponse.json({ url: data.publicUrl })
}
