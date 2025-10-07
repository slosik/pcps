import { useEffect, useState } from "react"
import { kidsApi, youngAdultsApi, fosterFamilyApi } from "../lib/database"

interface Stats {
  childrenCount: number
  youngAdultsCount: number
  fosterFamiliesCount: number
  isLoading: boolean
  error: string | null
}

export function useStats(): Stats {
  const [stats, setStats] = useState<Stats>({
    childrenCount: 0,
    youngAdultsCount: 0,
    fosterFamiliesCount: 0,
    isLoading: true,
    error: null
  })

  useEffect(() => {
    fetchStats()
  }, [])

  async function fetchStats() {
    try {
      setStats(prev => ({ ...prev, isLoading: true, error: null }))

      // Fetch all data from all three tables
      const [children, youngAdults, fosterFamilies] = await Promise.all([
        kidsApi.getAll(),
        youngAdultsApi.getAll(),
        fosterFamilyApi.getAll()
      ])

      setStats({
        childrenCount: children.length,
        youngAdultsCount: youngAdults.length,
        fosterFamiliesCount: fosterFamilies.length,
        isLoading: false,
        error: null
      })
    } catch (err) {
      console.error("Failed to fetch stats:", err)
      setStats(prev => ({
        ...prev,
        isLoading: false,
        error: "Nie udało się pobrać statystyk"
      }))
    }
  }

  return stats
}
