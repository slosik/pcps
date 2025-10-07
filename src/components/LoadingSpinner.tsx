import { Loader2 } from "lucide-react"

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg"
  text?: string
  className?: string
}

export function LoadingSpinner({
  size = "md",
  text,
  className = ""
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16 sm:w-24 sm:h-24"
  }

  const containerSizeClasses = {
    sm: "w-12 h-12",
    md: "w-16 h-16",
    lg: "w-20 h-20 sm:w-28 sm:h-28"
  }

  return (
    <div className={`text-center ${className}`}>
      <div
        className={`${containerSizeClasses[size]} bg-gradient-to-br from-orange-100 to-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6`}
      >
        <Loader2 className={`${sizeClasses[size]} text-orange-500 animate-spin`} />
      </div>
      {text && (
        <div className="text-gray-700">
          <h3 className="text-lg sm:text-xl font-semibold mb-2">{text}</h3>
          <p className="text-sm sm:text-base text-gray-500">
            Pobieramy dane z bazy danych
          </p>
        </div>
      )}
    </div>
  )
}
