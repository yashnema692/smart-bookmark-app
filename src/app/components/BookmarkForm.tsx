'use client'
import { useState } from 'react'
import { createClient } from '../../lib/supabase'
export default function BookmarkForm() {
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Get the current user session
    const { data: { user } } = await supabase.auth.getUser()

    if (user) {
      const { error } = await supabase
        .from('bookmarks')
        .insert([{ title, url, user_id: user.id }])

      if (!error) {
        setTitle('')
        setUrl('')
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6 bg-gray-50 rounded-lg shadow-sm border border-gray-200">
      <input
        type="text"
        placeholder="Website Title (e.g. Google)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="p-2 border rounded text-black"
        required
      />
      <input
        type="url"
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="p-2 border rounded text-black"
        required
      />
      <button type="submit" className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
        Add Bookmark
      </button>
    </form>
  )
}