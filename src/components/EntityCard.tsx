import { User, Heart, Calendar, ChevronDown, ChevronUp } from "lucide-react"
import { useNavigate } from "@tanstack/react-router"
import { useState } from "react"

// Common interface for all entities
export interface Entity {
  id: number
  created_at: string
  person_name: string
  person_age?: number
  help_type: string
  description: string
  money?: number
  current_money?: number
}

type EntityCardProps = {
  entity: Entity
  entityType: "dziecko" | "mlody-dorosly" | "rodzina-zastepcza"
  supportLabel?: string
  onSupportClick?: (entity: Entity) => void
  // Optional props for external state (used in carousel)
  expandedSections?: {
    description: boolean
    financial: boolean
  }
  onToggleSection?: (section: "description" | "financial") => void
}

export function EntityCard({
  entity,
  entityType,
  expandedSections: externalExpandedSections,
  onToggleSection: externalOnToggleSection
}: EntityCardProps) {
  const navigate = useNavigate()

  // Use external state if provided, otherwise use internal state
  const [internalExpandedSections, setInternalExpandedSections] = useState<{
    description: boolean
    financial: boolean
  }>({
    description: true,
    financial: false
  })

  const expandedSections = externalExpandedSections || internalExpandedSections

  const hasMoneyGoal =
    typeof entity.money === "number" &&
    typeof entity.current_money === "number" &&
    entity.money > 0
  const progressPercentage = hasMoneyGoal
    ? Math.min((entity.current_money! / entity.money!) * 100, 100)
    : 0
  const isGoalReached = hasMoneyGoal && entity.current_money! >= entity.money!

  const toggleSection = (section: "description" | "financial") => {
    if (externalOnToggleSection) {
      externalOnToggleSection(section)
    } else {
      setInternalExpandedSections(prev => ({
        ...prev,
        [section]: !prev[section]
      }))
    }
  }

  return (
    <article className="group relative bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 h-128 w-full max-w-80 flex flex-col">
      {/* Hero section with gradient background */}
      <div className="relative h-32 bg-orange-500 overflow-hidden flex-shrink-0">
        <div className="absolute inset-0 bg-black/10"></div>

        {/* Floating elements */}
        <div className="absolute top-3 left-3 bg-white/20 backdrop-blur-sm rounded-xl p-2">
          <User className="w-5 h-5 text-white" />
        </div>

        <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm rounded-xl px-3 py-1.5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-1.5">
            <Heart className="w-3.5 h-3.5 text-white mb-1 sm:mb-0" />
            <span className="text-white font-medium text-xs">
              {entity.help_type.charAt(0).toUpperCase() + entity.help_type.slice(1)}
            </span>
          </div>
        </div>

        {/* Main content overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h2 className="text-xl font-bold mb-1 drop-shadow-lg">{entity.person_name}</h2>
          <div className="flex items-center space-x-1.5 text-white/80">
            <Calendar className="w-3.5 h-3.5" />
            <span className="text-xs">
              Od {new Date(entity.created_at).toLocaleDateString("pl-PL")}
            </span>
          </div>
        </div>
      </div>

      {/* Content section */}
      <div className="p-3 flex-1 flex flex-col overflow-y-auto">
        {/* Description section - expandable */}
        <div className="mb-3 flex-shrink-0">
          <button
            onClick={() => toggleSection("description")}
            className="w-full bg-white rounded-2xl p-3 border border-slate-200 hover:border-orange-300 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="w-2 h-2 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full mr-3"></span>
                <span className="font-semibold text-slate-800">Opis sytuacji</span>
              </div>
              {expandedSections.description ? (
                <ChevronUp className="w-5 h-5 text-slate-500 transition-transform duration-300" />
              ) : (
                <ChevronDown className="w-5 h-5 text-slate-500 transition-transform duration-300" />
              )}
            </div>

            {/* Expandable content */}
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                expandedSections.description
                  ? "max-h-96 opacity-100 mt-3"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="prose prose-sm max-w-none">
                <p className="text-slate-700 leading-relaxed text-sm whitespace-pre-wrap">
                  {entity.description}
                </p>
              </div>
            </div>
          </button>
        </div>

        {/* Financial goal section - expandable */}
        {hasMoneyGoal && (
          <div className="mb-3 flex-shrink-0">
            <button
              onClick={() => toggleSection("financial")}
              className="w-full bg-white rounded-2xl p-3 border border-slate-200 hover:border-green-300 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  <span className="font-semibold text-slate-800">Cel zbiórki</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <div className="text-sm font-bold text-green-600">
                      {isGoalReached ? "Zbiórka zebrana" : `${entity.current_money} zł`}
                    </div>
                    <div className="text-xs text-slate-500">
                      {isGoalReached ? "" : `z ${entity.money} zł`}
                    </div>
                  </div>
                  {expandedSections.financial ? (
                    <ChevronUp className="w-5 h-5 text-slate-500 transition-transform duration-300" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-500 transition-transform duration-300" />
                  )}
                </div>
              </div>

              {/* Compact progress bar always visible */}
              <div className="mt-2">
                <div className="w-full bg-green-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-700 ease-out"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
                <div className="text-center mt-2">
                  <span className="inline-flex items-center px-2 py-1 bg-green-50 border border-green-200 rounded-lg text-xs font-medium text-green-700">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5"></span>
                    {isGoalReached ? "100%" : `${progressPercentage.toFixed(1)}%`}
                  </span>
                </div>
              </div>

              {/* Expandable detailed content */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  expandedSections.financial
                    ? "max-h-96 opacity-100 mt-3"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                  <div className="space-y-3">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">
                        {isGoalReached ? "Zbiórka zebrana" : `${entity.current_money} zł`}
                      </div>
                      <div className="text-sm text-slate-600">
                        {isGoalReached ? "" : `zebrano z ${entity.money} zł`}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Postęp:</span>
                        <span className="font-semibold text-green-600">
                          {progressPercentage.toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-green-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all duration-700 ease-out"
                          style={{ width: `${progressPercentage}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="text-center pt-2">
                      <div className="text-xs text-slate-500">
                        {isGoalReached ? (
                          <span className="font-semibold text-green-600">
                            Cel osiągnięty! 🎉
                          </span>
                        ) : (
                          <>
                            Pozostało:{" "}
                            <span className="font-semibold text-green-600">
                              {entity.money! - entity.current_money!} zł
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </button>
          </div>
        )}

        {/* Action section */}
        <div className="space-y-2 flex-shrink-0 mt-auto">
          <button
            onClick={() =>
              navigate({
                to: "/wesprzyj/$entityType/$id",
                params: { entityType, id: String(entity.id) },
                search: { title: entity.person_name, helpType: entity.help_type }
              })
            }
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-3 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-lg"
          >
            Wesprzyj teraz
          </button>

          <div className="text-center">
            <span className="text-xs text-slate-500">Każda pomoc ma znaczenie ❤️</span>
          </div>
        </div>
      </div>

      {/* Decorative corner element */}
      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-orange-500 to-transparent rounded-bl-3xl opacity-20"></div>
    </article>
  )
}
