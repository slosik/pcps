import { useStats } from "../../hooks/useStats"
import { LoadingSpinner } from "../LoadingSpinner"

export default function SupportStatsSection() {
  const { childrenCount, youngAdultsCount, fosterFamiliesCount, isLoading, error } =
    useStats()

  const statsData = [
    {
      number: childrenCount.toString(),
      label: "Dzieci",
      description: "pod naszą opieką"
    },
    {
      number: youngAdultsCount.toString(),
      label: "Młodzi dorośli",
      description: "w procesie usamodzielnienia"
    },
    {
      number: fosterFamiliesCount.toString(),
      label: "Rodzin zastępczych",
      description: "współpracujących z nami"
    },
    {
      number: (childrenCount + youngAdultsCount + fosterFamiliesCount).toString(),
      label: "Rodzin",
      description: "otrzymujących wsparcie"
    }
  ]

  if (isLoading) {
    return (
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Osoby potrzebujące wsparcia
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Każdego dnia pomagamy osobom w różnym wieku, które znalazły się w trudnych
              sytuacjach życiowych
            </p>
          </div>
          <LoadingSpinner />
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 text-center">
            <p className="text-orange-600">{error}</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Osoby potrzebujące wsparcia
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Każdego dnia pomagamy osobom w różnym wieku, które znalazły się w trudnych
            sytuacjach życiowych
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsData.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-white">{stat.number}</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{stat.label}</h3>
              <p className="text-gray-600">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
