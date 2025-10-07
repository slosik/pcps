import { useEffect, useState } from "react"
import type { FosterFamily } from "../types/foster_family"
import { fosterFamilyApi } from "../lib/database"

export function useFosterFamilies() {
  const [fosterFamilies, setFosterFamilies] = useState<FosterFamily[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchFosterFamilies()
  }, [])

  async function fetchFosterFamilies() {
    try {
      setIsLoading(true)
      setError(null)
      const data = await fosterFamilyApi.getAll()
      setFosterFamilies(data)
    } catch (err) {
      console.error("Supabase connection error (foster_family):", err)
      setError("Failed to fetch data from database. Please refresh the page.")
    } finally {
      setIsLoading(false)
    }
  }

  const refreshFosterFamilies = () => {
    fetchFosterFamilies()
  }

  return {
    fosterFamilies,
    isLoading,
    error,
    refreshFosterFamilies
  }
}
