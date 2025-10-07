import { useState } from "react"

type SectionType = "description" | "financial"

interface ExpandedSections {
  [key: string]: {
    description: boolean
    financial: boolean
  }
}

export function useExpandableSections() {
  const [expandedSections, setExpandedSections] = useState<ExpandedSections>({})

  const toggleSection = (itemId: string, section: SectionType) => {
    setExpandedSections(prev => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        [section]: !prev[itemId]?.[section]
      }
    }))
  }

  const getExpandedState = (itemId: string) => {
    return expandedSections[itemId] || { description: true, financial: false }
  }

  return {
    toggleSection,
    getExpandedState
  }
}
