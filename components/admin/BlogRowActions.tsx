'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Trash2 } from 'lucide-react'

export default function BlogRowActions({ id }: { id: string }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)

  async function remove() {
    if (!window.confirm('Delete this post permanently? This cannot be undone.')) return
    setBusy(true)
    const res = await fetch(`/api/admin/blogs/${id}`, { method: 'DELETE' })
    setBusy(false)
    if (res.ok) router.refresh()
    else window.alert('Could not delete the post.')
  }

  return (
    <button onClick={remove} disabled={busy} aria-label="Delete post" className="p-2 text-muted hover:text-red-600 disabled:opacity-50">
      <Trash2 className="h-4 w-4" />
    </button>
  )
}
