import { usePartners } from "../../hooks/usePartners"
import { LoadingSpinner } from "../LoadingSpinner"

export default function PartnersSection() {
  const { partners, isLoading, error } = usePartners()

  const defaultPartners = [
    { name: "Urząd Wojewódzki" },
    { name: "Fundacja Pomocy" },
    { name: "Caritas" },
    { name: "Szkoły lokalne" }
  ]

  const displayPartners = partners.length > 0 ? partners : defaultPartners

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Nasi partnerzy</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Współpracujemy z wieloma organizacjami, aby zapewnić najlepszą możliwą pomoc
          </p>
        </div>

        {isLoading && <LoadingSpinner text="Ładowanie partnerów..." />}
        {error && <div className="text-center text-orange-600">{error}</div>}

        {!isLoading && !error && (
          <div className="flex flex-wrap gap-8 justify-center">
            {displayPartners.slice(0, 4).map((partner, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 flex items-center justify-center hover:shadow-lg transition-shadow w-60"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-3 flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-600">
                      {partner.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-gray-700">{partner.name}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
