import { Pencil, Heart, Book } from "lucide-react"

const services = [
  {
    icon: Heart,
    title: "Wsparcie psychologiczne",
    description:
      "Potrzebujemy profesjonalnej pomocy psychologicznej dla dzieci, młodzieży i rodzin w trudnych sytuacjach życiowych.",
    features: ["Terapia indywidualna", "Terapia rodzinna", "Grupy wsparcia"]
  },
  {
    icon: Pencil,
    title: "Wsparcie materialne",
    description:
      "Nasze rodziny znajdują się w trudnej sytuacji ekonomicznej i potrzebują pomocy finansowej oraz rzeczowej.",
    features: [
      "Zasiłki i świadczenia",
      "Pomoc żywnościowa",
      "Wsparcie w zakresie odzieży"
    ]
  },
  {
    icon: Book,
    title: "Wsparcie edukacyjne",
    description:
      "Dzieci i młodzież wymagają programów edukacyjnych i rozwojowych wspierających naukę i rozwój osobisty.",
    features: [
      "Korepetycje i zajęcia dodatkowe",
      "Warsztaty rozwojowe",
      "Programy integracyjne"
    ]
  }
]



export default function ServicesSection() {
  return (
    <section id="rodzaje-wsparcia" className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Rodzaje wsparcia</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Potrzebujemy wsparcia dostosowanego do indywidualnych potrzeb dzieci i rodzin
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 bg-orange-500 rounded-xl flex items-center justify-center mb-6">
                <service.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <ul className="space-y-2 text-gray-600">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>• {feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
