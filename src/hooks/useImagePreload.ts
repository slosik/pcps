import { useEffect, useState } from "react"

interface UseImagePreloadOptions {
  src: string
  priority?: boolean
}

export function useImagePreload({ src, priority = false }: UseImagePreloadOptions) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!src) return

    const img = new Image()

    img.onload = () => {
      setIsLoaded(true)
      setError(false)
    }

    img.onerror = () => {
      setError(true)
      setIsLoaded(false)
    }

    // Set priority loading
    if (priority) {
      img.fetchPriority = "high"
    }

    img.src = src

    return () => {
      img.onload = null
      img.onerror = null
    }
  }, [src, priority])

  return { isLoaded, error }
}
