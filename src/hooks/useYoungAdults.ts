import { useEffect, useState } from "react"
import type { YoungAdult } from "../types/young_adults"
import { youngAdultsApi } from "../lib/database"

export function useYoungAdults() {
  const [youngAdults, setYoungAdults] = useState<YoungAdult[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchYoungAdults()
  }, [])

  async function fetchYoungAdults() {
    try {
      setIsLoading(true)
      setError(null)
      const data = await youngAdultsApi.getAll()
      setYoungAdults(data)
    } catch (err) {
      console.error("Supabase connection error (young_adults):", err)
      setError("Failed to fetch data from database. Please refresh the page.")
    } finally {
      setIsLoading(false)
    }
  }

  const refreshYoungAdults = () => {
    fetchYoungAdults()
  }

  return {
    youngAdults,
    isLoading,
    error,
    refreshYoungAdults
  }
}
