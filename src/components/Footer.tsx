import { Link } from "@tanstack/react-router"
import { MapPin, Phone, Mail } from "lucide-react"

export const Footer = () => {
  return (
    <footer>
      <div className="w-full bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600">
        <div className="container mx-auto px-4 max-w-7xl text-white pb-8 sm:pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 py-8 sm:py-12">
            {/* Contact Information */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Kontakt</h3>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-start space-x-2 sm:space-x-3">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-xs sm:text-sm">ul. Piastowska 40</p>
                    <p className="text-xs sm:text-sm">43-300 Bielsko-Biała</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span className="text-xs sm:text-sm">33 813 69 30</span>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span className="text-xs sm:text-sm">pcpr@starostwo.bielsko.pl</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Szybkie linki</h3>
              <ul className="space-y-1 sm:space-y-2">
                <li>
                  <Link
                    to="/"
                    className="text-xs sm:text-sm hover:text-gray-200 transition-colors duration-200 block"
                  >
                    Strona główna
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dzieci"
                    className="text-xs sm:text-sm hover:text-gray-200 transition-colors duration-200 block"
                  >
                    Dzieci
                  </Link>
                </li>
                <li>
                  <Link
                    to="/mlodzi-dorosli"
                    className="text-xs sm:text-sm hover:text-gray-200 transition-colors duration-200 block"
                  >
                    Młodzi dorośli
                  </Link>
                </li>
                <li>
                  <Link
                    to="/rodzina-zastepcza"
                    className="text-xs sm:text-sm hover:text-gray-200 transition-colors duration-200 block"
                  >
                    Rodzina zastępcza
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Poszukujemy</h3>
              <ul className="space-y-1 sm:space-y-2">
                <li className="text-xs sm:text-sm">Wsparcie rodzin zastępczych</li>
                <li className="text-xs sm:text-sm">Pomoc materialna</li>
                <li className="text-xs sm:text-sm">Szkolenia i edukacja</li>
                <li className="text-xs sm:text-sm">Wsparcie psychologiczne</li>
              </ul>
            </div>

            {/* Office Hours */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Godziny pracy</h3>
              <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span>Poniedziałek - Środa:</span>
                  <span>7:30 - 15:30</span>
                </div>
                <div className="flex justify-between">
                  <span>Czwartek:</span>
                  <span>7:30 - 17:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Piątek:</span>
                  <span>7:30 - 14:00</span>
                </div>
              </div>
              <div className="pt-2 sm:pt-4">
                <p className="text-xs sm:text-sm text-gray-200">
                  Zachęcamy do kontaktu telefonicznego lub mailowego
                </p>
              </div>
            </div>
          </div>

          {/* Bottom section with copyright */}
          <div className="border-t border-white/20 mt-6 sm:mt-8 pt-6 sm:pt-8">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
              <p className="text-xs sm:text-sm text-center sm:text-left">
                &copy; {new Date().getFullYear()} Piecza Zastępcza Powiatu Bielskiego.
                Wszelkie prawa zastrzeżone.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
