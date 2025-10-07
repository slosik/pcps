import { Link } from "@tanstack/react-router"
import { Home } from "lucide-react"

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        {/* Error Code */}
        <div className="mb-8">
          <div className="text-9xl font-bold text-gray-300 mb-4">404</div>
          <div className="w-24 h-1 bg-orange-500 rounded-full mx-auto"></div>
        </div>

        {/* Error Content */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Strona nie została znaleziona
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            Przepraszamy, ale strona której szukasz nie istnieje lub została przeniesiona.
            Sprawdź czy adres URL jest poprawny.
          </p>
        </div>

        {/* Action Button */}
        <Link
          to="/"
          className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
        >
          <Home className="w-5 h-5 mr-2" />
          Wróć do strony głównej
        </Link>
      </div>
    </div>
  )
}
