import { useEffect, useState } from "react"
import type { Kid } from "../types/kids"
import { kidsApi } from "../lib/database"

export function useKids() {
  const [kids, setKids] = useState<Kid[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch data from Supabase when component mounts
  useEffect(() => {
    fetchKids()
  }, [])

  async function fetchKids() {
    try {
      setIsLoading(true)
      setError(null)
      const kidsData = await kidsApi.getAll()
      setKids(kidsData)
    } catch (err) {
      console.error("Supabase connection error:", err)
      setError("Failed to fetch data from database. Please refresh the page.")
    } finally {
      setIsLoading(false)
    }
  }

  // Function to refresh data
  const refreshKids = () => {
    fetchKids()
  }

  return {
    kids,
    isLoading,
    error,
    refreshKids
  }
}
