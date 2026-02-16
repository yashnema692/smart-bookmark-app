'use client'
import { createClient } from '@/lib/supabase'

export default function LoginButton() {
  const supabase = createClient()

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        // This is where Google sends the user after they log in
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
  }

  return (
    <button 
      onClick={handleLogin}
      className="bg-white text-black border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-100 font-medium"
    >
      Sign in with Google
    </button>
  )
}