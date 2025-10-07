import { lazy, Suspense } from "react"
import Banner from "../components/MainPageSections/BannerSection"
import ChildrenStatsTiles from "../components/MainPageSections/SupportStatsSection"
import HelpCategoriesSection from "../components/MainPageSections/HelpCategoriesSection"
import MobileNavigation from "../components/MobileNavigation"
import { LoadingSpinner } from "../components/LoadingSpinner"

// Lazy load non-critical components
const Services = lazy(() => import("../components/MainPageSections/ServicesSection"))
const ChildrenCarousel = lazy(
  () => import("../components/MainPageSections/ChildrenCarouselSection")
)
const Partners = lazy(() => import("../components/MainPageSections/PartnersSection"))
const InfoSections = lazy(() => import("../components/InfoSections"))

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Banner />
      <ChildrenStatsTiles />
      <HelpCategoriesSection />

      <div className="relative">
        <Suspense
          fallback={<LoadingSpinner text="Ładowanie sekcji..." className="py-8" />}
        >
          <Services />
        </Suspense>

        <Suspense fallback={<LoadingSpinner text="Ładowanie osób..." className="py-8" />}>
          <ChildrenCarousel />
        </Suspense>

        <Suspense
          fallback={<LoadingSpinner text="Ładowanie partnerów..." className="py-8" />}
        >
          <Partners />
        </Suspense>

        <Suspense
          fallback={<LoadingSpinner text="Ładowanie informacji..." className="py-8" />}
        >
          <InfoSections />
        </Suspense>
      </div>

      <MobileNavigation />
    </div>
  )
}
