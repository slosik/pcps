import { Link } from "@tanstack/react-router"
import { useRequireAdmin } from "../../hooks/useRequireAdmin"

export function AdminPage() {
  useRequireAdmin()
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="w-full px-4 sm:px-6 py-8 sm:py-12 max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-block mb-4 sm:mb-6">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-2 sm:mb-4">
              Panel administracyjny
            </h1>
            <div className="h-1 bg-orange-500 rounded-full mx-auto w-16 sm:w-20 md:w-24"></div>
          </div>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed px-4">
            Zarządzaj treściami dla podstron: Dzieci, Młodzi dorośli, Rodziny zastępcze
          </p>
        </div>

        <div className="flex justify-end mb-4 sm:mb-6">
          <button
            onClick={() => {
              localStorage.removeItem("admins")
              window.location.href = "/admin"
            }}
            className="px-3 sm:px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-sm sm:text-base text-gray-700 transition-colors"
          >
            Wyloguj
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <Link
            to="/admin/dzieci"
            className="group block bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-orange-500 flex items-center justify-center mb-3 sm:mb-4">
              <span className="text-xl sm:text-2xl">👶</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold mb-2 text-gray-900 group-hover:text-orange-500 transition-colors">
              Dzieci
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              Dodawaj, edytuj i usuwaj wpisy
            </p>
          </Link>

          <Link
            to="/admin/mlodzi-dorosli"
            className="group block bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-orange-500 flex items-center justify-center mb-3 sm:mb-4">
              <span className="text-xl sm:text-2xl">🧑‍🎓</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold mb-2 text-gray-900 group-hover:text-orange-500 transition-colors">
              Młodzi dorośli
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              Dodawaj, edytuj i usuwaj wpisy
            </p>
          </Link>

          <Link
            to="/admin/rodziny-zastepcze"
            className="group block bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-orange-500 flex items-center justify-center mb-3 sm:mb-4">
              <span className="text-xl sm:text-2xl">👨‍👩‍👧‍👦</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold mb-2 text-gray-900 group-hover:text-orange-500 transition-colors">
              Rodziny zastępcze
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              Dodawaj, edytuj i usuwaj wpisy
            </p>
          </Link>

          <Link
            to="/admin/partnerzy"
            className="group block bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-orange-500 flex items-center justify-center mb-3 sm:mb-4">
              <span className="text-xl sm:text-2xl">🤝</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold mb-2 text-gray-900 group-hover:text-orange-500 transition-colors">
              Partnerzy
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              Dodawaj, edytuj i usuwaj partnerów
            </p>
          </Link>
        </div>
      </section>
    </div>
  )
}
