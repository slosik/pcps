import { ChevronDown, ChevronUp } from "lucide-react"

interface ExpandableSectionProps {
  title: string
  isExpanded: boolean
  onToggle: () => void
  children: React.ReactNode
  iconColor: string
  borderHoverColor: string
  rightContent?: React.ReactNode
}

export function ExpandableSection({
  title,
  isExpanded,
  onToggle,
  children,
  iconColor,
  borderHoverColor,
  rightContent
}: ExpandableSectionProps) {
  return (
    <button
      onClick={onToggle}
      className={`w-full bg-white rounded-2xl p-3 border border-slate-200 hover:border-${borderHoverColor} transition-all duration-300 shadow-sm hover:shadow-md`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <span className={`w-2 h-2 ${iconColor} rounded-full mr-3`}></span>
          <span className="font-semibold text-slate-800">{title}</span>
        </div>
        <div className="flex items-center space-x-2">
          {rightContent}
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-slate-500 transition-transform duration-300" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-500 transition-transform duration-300" />
          )}
        </div>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isExpanded ? "max-h-96 opacity-100 mt-3" : "max-h-0 opacity-0"
        }`}
      >
        {children}
      </div>
    </button>
  )
}
