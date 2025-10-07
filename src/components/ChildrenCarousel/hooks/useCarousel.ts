import { useState, useMemo } from "react"

export function useCarousel<T>(items: T[], itemsPerView: number = 3) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const total = items.length

  const nextSlide = () => {
    setCurrentIndex(prevIndex =>
      total === 0 ? 0 : prevIndex === total - 1 ? 0 : prevIndex + 1
    )
  }

  const prevSlide = () => {
    setCurrentIndex(prevIndex =>
      total === 0 ? 0 : prevIndex === 0 ? total - 1 : prevIndex - 1
    )
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const visibleItems = useMemo(() => {
    const result: T[] = []
    if (total === 0) return result
    for (let i = 0; i < Math.min(itemsPerView, total); i++) {
      const index = (currentIndex + i) % total
      result.push(items[index])
    }
    return result
  }, [currentIndex, items, total, itemsPerView])

  return {
    currentIndex,
    total,
    visibleItems,
    nextSlide,
    prevSlide,
    goToSlide,
    hasItems: total > 0
  }
}
