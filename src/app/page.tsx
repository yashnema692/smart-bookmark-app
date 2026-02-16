'use client'
import { useEffect, useState } from 'react'
import { createClient } from '../lib/supabase'
// import LoginButton from './components/BookmarkForm'
import LoginButton from './components/LoginButton'
import BookmarkForm from './components/BookmarkForm'
import BookmarkList from './components/BookmarkList'

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()
  }, [])

  if (!user) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-6">Smart Bookmark App</h1>
        <LoginButton />
      </main>
    )
  }
  return (
    <main className="max-w-2xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">My Bookmarks</h1>
        <button onClick={() => supabase.auth.signOut()} className="text-sm text-gray-500 underline">
          Logout
        </button>
      </div>
      
      <BookmarkForm />
      <BookmarkList />
    </main>
  )
}