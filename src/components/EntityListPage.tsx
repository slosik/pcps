import { useMemo, useState } from "react"
import { User, AlertTriangle } from "lucide-react"
import FilterSortBar from "./FilterSortBar"
import { EntityCard } from "./EntityCard"
import { LoadingSpinner } from "./LoadingSpinner"
import type { Entity } from "./EntityCard"

export interface EntityListPageProps {
  // Page content
  title: string
  description: string

  // Data and state
  entities: Entity[]
  isLoading: boolean
  error: string | null
  onRefresh: () => void

  // Entity type for cards
  entityType: "dziecko" | "mlody-dorosly" | "rodzina-zastepcza"

  // Loading text
  loadingText: string

  // Empty state messages
  emptyStateTitle: string
  emptyStateFilterMessage: string
  emptyStateNoDataMessage: string
}

export function EntityListPage({
  title,
  description,
  entities,
  isLoading,
  error,
  onRefresh,
  entityType,
  loadingText,
  emptyStateTitle,
  emptyStateFilterMessage,
  emptyStateNoDataMessage
}: EntityListPageProps) {
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [sortField, setSortField] = useState<string>("person_name")
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")
  const [searchQuery, setSearchQuery] = useState<string>("")

  // Get available help types from data
  const availableTypes = useMemo(() => {
    const types = Array.from(new Set(entities.map(entity => entity.help_type)))
    return types.sort() // Sort types alphabetically
  }, [entities])

  // Filtering and sorting data
  const visibleEntities = useMemo(() => {
    const filteredByType =
      typeFilter === "all"
        ? entities
        : entities.filter(entity => entity.help_type === typeFilter)

    const normalizedQuery = searchQuery.trim().toLocaleLowerCase("pl")
    const filtered = normalizedQuery
      ? filteredByType.filter(
          entity =>
            entity.person_name.toLocaleLowerCase("pl").includes(normalizedQuery) ||
            entity.description.toLocaleLowerCase("pl").includes(normalizedQuery)
        )
      : filteredByType

    // Sort by selected field
    const sorted = [...filtered].sort((a, b) => {
      let aValue: string
      let bValue: string

      if (sortField === "person_name") {
        aValue = a.person_name
        bValue = b.person_name
      } else if (sortField === "help_type") {
        aValue = a.help_type
        bValue = b.help_type
      } else {
        aValue = a.person_name
        bValue = b.person_name
      }

      return sortDir === "asc"
        ? aValue.localeCompare(bValue, "pl", { sensitivity: "base" })
        : bValue.localeCompare(aValue, "pl", { sensitivity: "base" })
    })

    return sorted
  }, [entities, typeFilter, sortField, sortDir, searchQuery])

  return (
    <div className="min-h-screen">
      {/* Header section */}
      <div className="bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 text-white py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block mb-4 sm:mb-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 sm:mb-4">
                {title}
              </h1>
              <div className="h-1 w-16 bg-white rounded-full mx-auto"></div>
            </div>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              {description}
            </p>
          </div>
        </div>
      </div>

      {/* Filter and sort section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <FilterSortBar
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          typeFilter={typeFilter}
          onTypeFilterChange={setTypeFilter}
          sortField={sortField}
          onSortFieldChange={setSortField}
          sortDir={sortDir}
          onSortDirChange={setSortDir}
          availableTypes={availableTypes}
          resultsCount={visibleEntities.length}
        />
      </div>

      {/* Loading state */}
      {isLoading && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <LoadingSpinner size="lg" text={loadingText} className="py-12 sm:py-16" />
        </div>
      )}

      {/* Error state */}
      {error && !isLoading && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="text-center py-12 sm:py-16">
            <div className="w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-br from-orange-100 to-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <AlertTriangle className="w-8 h-8 sm:w-12 sm:h-12 text-orange-500" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">
              Błąd połączenia
            </h3>
            <p className="text-sm sm:text-base text-gray-500 mb-3 sm:mb-4">{error}</p>
            <button
              onClick={onRefresh}
              className="bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:from-orange-500 hover:via-orange-600 hover:to-orange-700 transition-colors text-sm sm:text-base"
            >
              Spróbuj ponownie
            </button>
          </div>
        </div>
      )}

      {/* Entities cards grid with enhanced styling */}
      {!isLoading && !error && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="bg-gray-50 rounded-3xl p-8 sm:p-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-24">
              {visibleEntities.map((entity, index) => (
                <div key={entity.id} style={{ animationDelay: `${index * 100}ms` }}>
                  <EntityCard entity={entity} entityType={entityType} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Empty state */}
      {!isLoading && !error && visibleEntities.length === 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="text-center py-12 sm:py-16">
            <div className="w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-br from-gray-100 to-gray-500/20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <User className="w-8 h-8 sm:w-12 sm:h-12 text-gray-400" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">
              {emptyStateTitle}
            </h3>
            <p className="text-sm sm:text-base text-gray-500">
              {searchQuery || typeFilter !== "all"
                ? emptyStateFilterMessage
                : emptyStateNoDataMessage}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
