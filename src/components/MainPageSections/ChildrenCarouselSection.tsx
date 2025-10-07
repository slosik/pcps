import { ChevronLeft, ChevronRight } from "lucide-react"
import { useNeeds } from "../../hooks/useNeeds"
import { useCarousel, useExpandableSections, ChildCard } from "../ChildrenCarousel"
import { LoadingSpinner } from "../LoadingSpinner"

export default function ChildrenCarouselSection() {
  const { needs, isLoading, error } = useNeeds(3)
  const { toggleSection, getExpandedState } = useExpandableSections()
  const { currentIndex, total, visibleItems, nextSlide, prevSlide, goToSlide, hasItems } =
    useCarousel(needs, 3)

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-block mb-4 sm:mb-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
              Osoby potrzebujące wsparcia
            </h2>
            <div className="h-1 w-16 bg-hotorange rounded-full mx-auto"></div>
          </div>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Poznaj historie dzieci, którym możesz pomóc zmienić życie na lepsze
          </p>
        </div>

        {isLoading && <LoadingSpinner text="Ładowanie osób..." className="py-8" />}
        {error && <div className="text-center text-orange-600 py-8">{error}</div>}
        {!isLoading && !error && !hasItems && (
          <div className="text-center text-gray-500 py-8">
            Brak dzieci do wyświetlenia
          </div>
        )}

        <div className="relative">
          <div className="flex justify-center items-center space-x-2 sm:space-x-4 md:space-x-6">
            <button
              onClick={prevSlide}
              className="bg-white/90 backdrop-blur-sm p-2 sm:p-3 rounded-full shadow-lg hover:shadow-xl transition-all text-hotorange hover:bg-hotorange hover:text-white transform hover:scale-110 border border-blue-100 flex-shrink-0"
            >
              <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full max-w-4xl">
              {visibleItems.map(item => {
                const itemExpandedSections = getExpandedState(String(item.id))

                return (
                  <ChildCard
                    key={item.id}
                    item={item}
                    expandedSections={itemExpandedSections}
                    onToggleSection={section => toggleSection(String(item.id), section)}
                  />
                )
              })}
            </div>

            <button
              onClick={nextSlide}
              className="bg-white/90 backdrop-blur-sm p-2 sm:p-3 rounded-full shadow-lg hover:shadow-xl transition-all text-hotorange hover:bg-hotorange hover:text-white transform hover:scale-110 border border-blue-100 flex-shrink-0"
            >
              <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" />
            </button>
          </div>

          <div className="flex justify-center mt-6 sm:mt-8 space-x-2">
            {Array.from({ length: total }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all ${
                  index === currentIndex ? "bg-hotorange" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
