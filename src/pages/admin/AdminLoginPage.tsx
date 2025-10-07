import { useState } from "react"
import { supabase } from "../../lib/supabase"
import { useNavigate } from "@tanstack/react-router"

export function AdminLoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })
      if (error) throw error
      if (data?.user) {
        localStorage.setItem("admins", "1")
        navigate({ to: "/admin/panel" })
      }
    } catch (err: any) {
      console.error(err)
      setError(err?.message || "Błąd logowania")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8 sm:py-10">
      <div className="w-full max-w-md bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 mx-4">
        <h1 className="text-xl sm:text-2xl font-extrabold text-center mb-4 sm:mb-6 text-gray-900">
          Logowanie do panelu
        </h1>
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          <div>
            <label className="block text-sm mb-1 text-gray-700">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm sm:text-base transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm mb-1 text-gray-700">
              Hasło administratora
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm sm:text-base transition-colors"
            />
          </div>
          {error && <div className="text-orange-600 text-sm">{error}</div>}
          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white disabled:opacity-50 text-sm sm:text-base transition-colors"
          >
            Zaloguj
          </button>
        </form>
      </div>
    </div>
  )
}
