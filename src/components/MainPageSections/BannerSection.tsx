import { Heart, ChevronDown, Loader2 } from "lucide-react"
import { useStats } from "../../hooks/useStats"
import { useImagePreload } from "../../hooks/useImagePreload"

export default function BannerSection() {
  const { childrenCount, youngAdultsCount, fosterFamiliesCount, isLoading } = useStats()
  const { isLoaded: isImageLoaded, error: imageError } = useImagePreload({
    src: "/MainBanner_Kids1.webp",
    priority: true
  })

  const totalPeople = childrenCount + youngAdultsCount + fosterFamiliesCount

  const scrollToServices = () => {
    const element = document.getElementById("rodzaje-wsparcia")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-gray-900">Pomóż dzieciom w</span>
                <br />
                <span className="text-orange-500">potrzebie</span>
              </h1>

              <p className="text-xl text-gray-600 mt-6 max-w-lg">
                Twoje wsparcie może zmienić ich świat na lepsze. Dołącz do nas i pomóż
                budować lepszą przyszłość.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToServices}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 sm:px-8 py-4 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 w-full sm:w-auto"
              >
                <span>Sprawdź, jak możesz pomóc</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Main Image */}
          <div className="relative">
            <div className="w-full h-80">
              {(!isImageLoaded || isLoading) && !imageError ? (
                <div className="w-full h-80 flex items-center justify-center bg-gray-100 rounded-lg">
                  <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                    <Loader2 className="w-6 h-6 text-gray-500 animate-spin" />
                  </div>
                </div>
              ) : imageError ? (
                <div className="w-full h-80 flex items-center justify-center bg-gray-100 rounded-lg">
                  <div className="text-center text-gray-500">
                    <p>Nie udało się załadować obrazu</p>
                  </div>
                </div>
              ) : (
                <img
                  src="/MainBanner_Kids1.webp"
                  alt="Dzieci z podniesionymi rękami"
                  className="w-full h-80 object-cover rounded-lg"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  style={{
                    opacity: isImageLoaded ? 1 : 0,
                    transition: "opacity 0.3s ease-in-out"
                  }}
                />
              )}
            </div>

            {/* Heart Icon */}
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
              <Heart className="w-6 h-6 text-white fill-current" />
            </div>

            {/* Stats Box */}
            <div className="absolute -bottom-6 -left-6 bg-orange-500 text-white px-6 py-4 rounded-xl shadow-xl">
              <div className="text-3xl font-bold">{isLoading ? "..." : totalPeople}</div>
              <div className="text-sm opacity-90">Osoby potrzebujące pomocy</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
