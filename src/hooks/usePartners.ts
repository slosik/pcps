import { useEffect, useState } from "react"
import type { Partner } from "../types/partners"
import { partnersApi } from "../lib/database"

export function usePartners() {
  const [partners, setPartners] = useState<Partner[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchPartners()
  }, [])

  async function fetchPartners() {
    try {
      setIsLoading(true)
      setError(null)
      const data = await partnersApi.getAll()
      setPartners(data)
    } catch (err) {
      console.error("Supabase connection error (partners):", err)
      setError("Failed to fetch data from database. Please refresh the page.")
    } finally {
      setIsLoading(false)
    }
  }

  const refreshPartners = () => {
    fetchPartners()
  }

  return {
    partners,
    isLoading,
    error,
    refreshPartners
  }
}
