import React, { useState } from "react"
import {
  Search,
  Filter,
  SortAsc,
  SortDesc,
  X,
  ChevronDown,
  Heart,
  Calendar
} from "lucide-react"

interface FilterSortBarProps {
  searchQuery: string
  onSearchQueryChange: (value: string) => void
  typeFilter: string
  onTypeFilterChange: (value: string) => void
  availableTypes: string[]
  financialGoalFilter: string
  onFinancialGoalFilterChange: (value: string) => void
  sortField: string
  onSortFieldChange: (value: string) => void
  sortDir: "asc" | "desc"
  onSortDirChange: (value: "asc" | "desc") => void
  resultsCount: number
}

const FilterSortBar: React.FC<FilterSortBarProps> = ({
  searchQuery,
  onSearchQueryChange,
  typeFilter,
  onTypeFilterChange,
  availableTypes,
  financialGoalFilter,
  onFinancialGoalFilterChange,
  sortField,
  onSortFieldChange,
  sortDir,
  onSortDirChange,
  resultsCount
}) => {
  const [showFilters, setShowFilters] = useState(false)

  const sortFields = [
    { value: "person_name", label: "Imię i nazwisko" },
    { value: "help_type", label: "Typ pomocy" }
  ]

  const handleSortChange = (field: string) => {
    if (field === sortField) {
      // If clicking the same field, toggle direction
      const newDirection = sortDir === "asc" ? "desc" : "asc"
      onSortDirChange(newDirection)
    } else {
      // If clicking a different field, set it as the new sort field and default to asc
      onSortFieldChange(field)
      onSortDirChange("asc")
    }
  }

  const clearFilters = () => {
    onSearchQueryChange("")
    onTypeFilterChange("all")
    onFinancialGoalFilterChange("all")
  }

  const activeFiltersCount =
    (searchQuery ? 1 : 0) +
    (typeFilter !== "all" ? 1 : 0) +
    (financialGoalFilter !== "all" ? 1 : 0)

  return (
    <>
      {/* Sticky section - main bar + sorting + filters */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden sticky top-0 z-10">
        {/* Main bar */}
        <div className="bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 p-3 sm:p-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-3 sm:space-y-4 lg:space-y-0">
            {/* Wyszukiwarka */}
            <div className="relative flex-1 max-w-md">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70"
                size={18}
              />
              <input
                type="text"
                placeholder="Szukaj..."
                value={searchQuery}
                onChange={e => onSearchQueryChange(e.target.value)}
                className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-neutral-100 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50 transition-all text-sm sm:text-base"
              />
            </div>

            {/* Przyciski akcji */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 sm:py-3 rounded-xl font-semibold transition-all text-sm sm:text-base ${
                  showFilters || activeFiltersCount > 0
                    ? "bg-white text-orange-600 shadow-md"
                    : "bg-white/20 text-white hover:bg-white/30"
                }`}
              >
                <Filter size={16} />
                <span>Filtry</span>
                {activeFiltersCount > 0 && (
                  <span className="bg-gradient-to-r from-orange-400 to-orange-600 text-white text-xs rounded-full px-1.5 sm:px-2 py-0.5 min-w-5 sm:min-w-6 text-center">
                    {activeFiltersCount}
                  </span>
                )}
                <ChevronDown
                  size={14}
                  className={`transform transition-transform ${
                    showFilters ? "rotate-180" : ""
                  }`}
                />
              </button>

              {activeFiltersCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 sm:py-3 bg-white/20 text-white rounded-xl hover:bg-white/30 transition-all text-sm sm:text-base"
                >
                  <X size={16} />
                  <span>Wyczyść</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Sorting bar */}
        <div className="bg-white border-t border-gray-200 p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Calendar className="text-gray-500" size={16} />
                <span className="text-xs sm:text-sm font-semibold text-gray-700">
                  Sortuj według:
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                {sortFields.map(field => (
                  <button
                    key={field.value}
                    onClick={() => handleSortChange(field.value)}
                    className={`flex items-center space-x-1 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                      field.value === sortField
                        ? "bg-gradient-to-r from-orange-100 to-orange-200 text-orange-700 border border-orange-300"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-300"
                    }`}
                  >
                    <span>{field.label}</span>
                    {field.value === sortField &&
                      (sortDir === "asc" ? (
                        <SortAsc size={12} />
                      ) : (
                        <SortDesc size={12} />
                      ))}
                  </button>
                ))}
              </div>
            </div>

            {/* Results count */}
            <div className="flex items-center">
              <span className="text-xs font-bold bg-gradient-to-r from-orange-100 to-orange-200 text-orange-700 px-2 sm:px-3 py-1 rounded-full">
                Wyniki: {resultsCount}
              </span>
            </div>
          </div>
        </div>

        {/* Expandable filters */}
        {showFilters && (
          <div className="bg-gray-50 border-t border-gray-200 p-4 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Typ pomocy */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                  <Heart className="text-orange-500" size={16} />
                  <span>Typ pomocy</span>
                </label>
                <select
                  value={typeFilter}
                  onChange={e => onTypeFilterChange(e.target.value)}
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all text-sm sm:text-base"
                >
                  <option value="all">Wszystkie</option>
                  {availableTypes.map(type => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Cel finansowy */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                  <Calendar className="text-green-500" size={16} />
                  <span>Cel finansowy</span>
                </label>
                <select
                  value={financialGoalFilter}
                  onChange={e => onFinancialGoalFilterChange(e.target.value)}
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all text-sm sm:text-base"
                >
                  <option value="all">Wszystkie</option>
                  <option value="with_goal">Z celem finansowym</option>
                  <option value="without_goal">Bez celu finansowego</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default FilterSortBar
