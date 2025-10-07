import { useCallback, useEffect, useState } from "react"
import type { NeedItem } from "../types/needs"
import { kidsApi, fosterFamilyApi, youngAdultsApi } from "../lib/database"

function shuffleArray<T>(array: T[]): T[] {
  const cloned = [...array]
  for (let i = cloned.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[cloned[i], cloned[j]] = [cloned[j], cloned[i]]
  }
  return cloned
}

export function useNeeds(maxItems: number = 9) {
  const [needs, setNeeds] = useState<NeedItem[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const fetchNeeds = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      // Fetch a recent subset from each table to keep payload small
      const limitPerTable = 5
      const [kids, families, youngAdults] = await Promise.all([
        kidsApi.getRecent(limitPerTable),
        fosterFamilyApi.getRecent(limitPerTable),
        youngAdultsApi.getRecent(limitPerTable)
      ])

      const mappedKids: NeedItem[] = kids.map(k => ({
        id: 1_000_000 + k.id,
        title: k.person_name,
        type: k.help_type,
        person: `Dla ${k.person_name}`,
        desc: k.description,
        status: "active",
        created_at: k.created_at,
        money: k.money,
        current_money: k.current_money
      }))

      const mappedFamilies: NeedItem[] = families.map(f => ({
        id: 2_000_000 + f.id,
        title: f.person_name,
        type: f.help_type,
        person: `Dla ${f.person_name}`,
        desc: f.description,
        status: "active",
        created_at: f.created_at,
        money: f.money,
        current_money: f.current_money
      }))

      const mappedYoungAdults: NeedItem[] = youngAdults.map(y => ({
        id: 3_000_000 + y.id,
        title: y.person_name,
        type: y.help_type,
        person: `Dla ${y.person_name}`,
        desc: y.description,
        status: "active",
        created_at: y.created_at,
        money: y.money,
        current_money: y.current_money
      }))

      const combined = [...mappedKids, ...mappedFamilies, ...mappedYoungAdults]
      const randomEight = shuffleArray(combined).slice(0, maxItems)
      setNeeds(randomEight)
    } catch (err) {
      console.error("Failed to fetch needs:", err)
      setError("Nie udało się pobrać potrzeb. Odśwież stronę.")
    } finally {
      setIsLoading(false)
    }
  }, [maxItems])

  useEffect(() => {
    fetchNeeds()
  }, [fetchNeeds])

  const refreshNeeds = () => {
    fetchNeeds()
  }

  return { needs, isLoading, error, refreshNeeds }
}
