import { Users, GraduationCap, ContactRound } from "lucide-react"
import { Link } from "@tanstack/react-router"

const helpCategories = [
  {
    icon: Users,
    title: "Dzieci potrzebujące pomocy",
    description:
      "Wspieramy dzieci w trudnych sytuacjach życiowych, zapewniając im bezpieczne środowisko i możliwość rozwoju.",
    route: "/dzieci"
  },
  {
    icon: GraduationCap,
    title: "Młodzi dorośli",
    description:
      "Pomagamy młodym dorosłym w usamodzielnieniu się i budowaniu stabilnej przyszłości.",
    route: "/mlodzi-dorosli"
  },
  {
    icon: ContactRound,
    title: "Rodziny zastępcze",
    description:
      "Wspieramy rodziny zastępcze w opiece nad dziećmi, zapewniając niezbędną pomoc i szkolenia.",
    route: "/rodzina-zastepcza"
  }
]

export default function HelpCategoriesSection() {
  return (
    <section className="bg-white py-16">
      {/* Section with 3 cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {helpCategories.map((category, index) => (
            <Link
              key={index}
              to={category.route}
              className="block bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow hover:bg-gray-100 cursor-pointer"
            >
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
                <category.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {category.title}
              </h3>
              <p className="text-gray-600">{category.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
