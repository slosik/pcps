import { User, Heart, Calendar, AlertTriangle } from "lucide-react"
import { useNavigate } from "@tanstack/react-router"
import { useState, useMemo } from "react"
import FilterSortBar from "./FilterSortBar"
import type { Entity } from "./EntityCard"

interface EntityListLayoutProps {
  entities: Entity[]
  isLoading: boolean
  error: string | null
  onRefresh: () => void
  entityType: "dziecko" | "mlody-dorosly" | "rodzina-zastepcza"
  loadingText: string
  emptyStateTitle: string
  emptyStateNoDataMessage: string
  emptyStateFilterMessage: string
}

export function EntityListLayout({
  entities,
  isLoading,
  error,
  onRefresh,
  entityType,
  loadingText,
  emptyStateTitle,
  emptyStateNoDataMessage,
  emptyStateFilterMessage
}: EntityListLayoutProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [financialGoalFilter, setFinancialGoalFilter] = useState("all")
  const [sortField, setSortField] = useState("person_name")
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")

  // Get available help types
  const availableTypes = useMemo(() => {
    const types = Array.from(new Set(entities.map(entity => entity.help_type)))
    return types.sort()
  }, [entities])

  // Filter and sort entities
  const filteredAndSortedEntities = useMemo(() => {
    let filtered = entities

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        entity =>
          entity.person_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          entity.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Apply type filter
    if (typeFilter !== "all") {
      filtered = filtered.filter(entity => entity.help_type === typeFilter)
    }

    // Apply financial goal filter
    if (financialGoalFilter !== "all") {
      filtered = filtered.filter(entity => {
        const hasMoneyGoal =
          typeof entity.money === "number" &&
          typeof entity.current_money === "number" &&
          entity.money > 0

        if (financialGoalFilter === "with_goal") {
          return hasMoneyGoal
        } else if (financialGoalFilter === "without_goal") {
          return !hasMoneyGoal
        }
        return true
      })
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue: string | number
      let bValue: string | number

      if (sortField === "person_name") {
        aValue = a.person_name.toLowerCase()
        bValue = b.person_name.toLowerCase()
      } else if (sortField === "help_type") {
        aValue = a.help_type.toLowerCase()
        bValue = b.help_type.toLowerCase()
      } else {
        aValue = a.person_name.toLowerCase()
        bValue = b.person_name.toLowerCase()
      }

      if (sortDir === "asc") {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
      }
    })

    return filtered
  }, [entities, searchQuery, typeFilter, financialGoalFilter, sortField, sortDir])
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">{loadingText}</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-500 mb-4">
            <AlertTriangle className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Błąd ładowania</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={onRefresh}
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Spróbuj ponownie
          </button>
        </div>
      </div>
    )
  }

  if (entities.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-gray-400 mb-4">
            <User className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{emptyStateTitle}</h3>
          <p className="text-gray-600">{emptyStateNoDataMessage}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Filter and Sort Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <FilterSortBar
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          typeFilter={typeFilter}
          onTypeFilterChange={setTypeFilter}
          availableTypes={availableTypes}
          financialGoalFilter={financialGoalFilter}
          onFinancialGoalFilterChange={setFinancialGoalFilter}
          sortField={sortField}
          onSortFieldChange={setSortField}
          sortDir={sortDir}
          onSortDirChange={setSortDir}
          resultsCount={filteredAndSortedEntities.length}
        />
      </div>

      {/* Entities List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {filteredAndSortedEntities.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <User className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Brak wyników wyszukiwania
              </h3>
              <p className="text-gray-600">{emptyStateFilterMessage}</p>
            </div>
          ) : (
            filteredAndSortedEntities.map(entity => (
              <ChildListItem key={entity.id} entity={entity} entityType={entityType} />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

interface ChildListItemProps {
  entity: Entity
  entityType: "dziecko" | "mlody-dorosly" | "rodzina-zastepcza"
}

function ChildListItem({ entity, entityType }: ChildListItemProps) {
  const navigate = useNavigate()

  const hasMoneyGoal =
    typeof entity.money === "number" &&
    typeof entity.current_money === "number" &&
    entity.money > 0

  const progressPercentage = hasMoneyGoal
    ? Math.min((entity.current_money! / entity.money!) * 100, 100)
    : 0

  const isGoalReached = hasMoneyGoal && entity.current_money! >= entity.money!

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow h-96 lg:h-80">
      <div className="flex flex-col lg:flex-row h-full">
        {/* Left section - 1/5 width */}
        <div className="w-full lg:w-1/5 bg-gradient-to-br from-orange-500 to-orange-600 p-6 text-white flex-shrink-0">
          <div className="flex flex-col items-center text-center space-y-4 h-full justify-center">
            {/* Avatar */}
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm flex-shrink-0">
              <User className="w-10 h-10 text-white" />
            </div>

            {/* Name */}
            <div className="flex-shrink-0">
              <h3 className="text-xl font-bold mb-1">{entity.person_name}</h3>
              {entity.person_age && (
                <p className="text-orange-100 text-sm">{entity.person_age} lat</p>
              )}
            </div>

            {/* Help Type */}
            <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 flex-shrink-0">
              <Heart className="w-4 h-4" />
              <span className="text-sm font-medium">
                {entity.help_type.charAt(0).toUpperCase() + entity.help_type.slice(1)}
              </span>
            </div>

            {/* Date */}
            <div className="flex items-center space-x-2 text-orange-100 text-sm flex-shrink-0">
              <Calendar className="w-4 h-4" />
              <span>Od {new Date(entity.created_at).toLocaleDateString("pl-PL")}</span>
            </div>
          </div>
        </div>

        {/* Middle section - Description */}
        <div className="w-full lg:w-4/5 p-6 flex-1">
          <div className="flex flex-col h-full">
            {/* Description */}
            <div className="flex-1">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Opis sytuacji</h4>
              <div className="bg-gray-50 rounded-lg p-4 h-48 overflow-y-auto">
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {entity.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right section - Financial Goal */}
        <div className="w-full lg:w-1/6 p-4 bg-gray-50 flex-shrink-0">
          <div className="flex flex-col h-full justify-center">
            {hasMoneyGoal ? (
              <div className="text-center">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Cel zbiórki</h4>
                <div className="bg-white rounded-lg p-3 border border-gray-200 shadow-sm">
                  <div className="mb-3">
                    <div className="text-xl font-bold text-green-600 mb-1">
                      {isGoalReached ? "Zebrano" : `${entity.current_money} zł`}
                    </div>
                    <div className="text-xs text-gray-600">
                      {isGoalReached ? "Cel osiągnięty! 🎉" : `z ${entity.money} zł`}
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="text-center mb-1">
                      <span className="text-sm font-bold text-green-600">
                        {progressPercentage.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-green-200 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-700 ease-out"
                        style={{ width: `${progressPercentage}%` }}
                      ></div>
                    </div>
                  </div>

                  {!isGoalReached && (
                    <div className="text-xs text-gray-600">
                      <p>Pozostało:</p>
                      <p className="font-semibold text-green-600 text-sm">
                        {entity.money! - entity.current_money!} zł
                      </p>
                    </div>
                  )}
                </div>

                {/* Support Button */}
                <div className="mt-3">
                  <button
                    onClick={() =>
                      navigate({
                        to: "/wesprzyj/$entityType/$id",
                        params: { entityType, id: String(entity.id) },
                        search: { title: entity.person_name, helpType: entity.help_type }
                      })
                    }
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-sm"
                  >
                    Wesprzyj teraz
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-500">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Cel zbiórki</h4>
                <div className="bg-white rounded-lg p-3 border border-gray-200 shadow-sm">
                  <p className="text-xs">Brak celu finansowego</p>
                </div>

                {/* Support Button for children without financial goal */}
                <div className="mt-3">
                  <button
                    onClick={() =>
                      navigate({
                        to: "/wesprzyj/$entityType/$id",
                        params: { entityType, id: String(entity.id) },
                        search: {
                          title: entity.person_name,
                          helpType: entity.help_type
                        }
                      })
                    }
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-sm"
                  >
                    Wesprzyj teraz
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
