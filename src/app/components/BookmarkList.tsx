'use client'
import { useEffect, useState } from 'react'
import { createClient } from '../../lib/supabase'

export default function BookmarkList() {
  const [bookmarks, setBookmarks] = useState<any[]>([])
  const supabase = createClient()

  const fetchBookmarks = async () => {
    const { data } = await supabase
      .from('bookmarks')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setBookmarks(data)
  }

  const deleteBookmark = async (id: string) => {
    await supabase.from('bookmarks').delete().eq('id', id)
  }

  useEffect(() => {
    fetchBookmarks()

    // Create a channel for the 'bookmarks' table
    const channel = supabase
      .channel('realtime_bookmarks')
      .on(
  'postgres_changes', 
  { event: '*', schema: 'public', table: 'bookmarks' }, 
  (payload) => {
    if (payload.eventType === 'INSERT') {
      // Add the new bookmark to the top of the list instantly
      setBookmarks((prev) => [payload.new, ...prev])
    } else if (payload.eventType === 'DELETE') {
      // Remove the bookmark from the list instantly
      setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id))
    } else {
      // For any other changes, do a full fetch to be safe
      fetchBookmarks()
    }
  }
)
      .subscribe((status) => {
        console.log('Realtime subscription status:', status)
      })

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  return (
    <div className="mt-8 space-y-4">
      {bookmarks.map((b) => (
        <div key={b.id} className="flex justify-between items-center p-4 border rounded shadow-sm">
          <div>
            <h3 className="font-bold text-lg">{b.title}</h3>
            <a href={b.url} target="_blank" className="text-blue-500 hover:underline">{b.url}</a>
          </div>
          <button 
            onClick={() => deleteBookmark(b.id)}
            className="text-red-500 hover:bg-red-50 p-2 rounded"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  )
}