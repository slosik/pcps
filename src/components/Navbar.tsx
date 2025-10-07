import { Link, useRouterState } from "@tanstack/react-router"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export const Navbar = () => {
  const pathname = useRouterState({ select: s => s.location.pathname })
  const isAdmin = pathname.startsWith("/admin")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <Link to="/" onClick={closeMobileMenu}>
              <img
                src="/logo.webp"
                alt="Logo"
                className="w-12 h-12 rounded-lg hover:opacity-80 transition-opacity cursor-pointer"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                width="48"
                height="48"
              />
            </Link>
            <Link
              to="/"
              onClick={closeMobileMenu}
              className="hover:text-orange-500 transition-colors"
            >
              <div className="text-gray-900 font-medium text-lg hidden sm:block">
                Powiatowe Centrum Pomocy Rodzinie
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link
              to={isAdmin ? "/admin/dzieci" : "/dzieci"}
              className="text-gray-600 hover:text-orange-500 font-medium transition-colors relative after:block after:h-px after:bg-orange-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
            >
              Dzieci
            </Link>
            <Link
              to={isAdmin ? "/admin/mlodzi-dorosli" : "/mlodzi-dorosli"}
              className="text-gray-600 hover:text-orange-500 font-medium transition-colors relative after:block after:h-px after:bg-orange-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
            >
              Młodzi dorośli
            </Link>
            <Link
              to={isAdmin ? "/admin/rodziny-zastepcze" : "/rodzina-zastepcza"}
              className="text-gray-600 hover:text-orange-500 font-medium transition-colors relative after:block after:h-px after:bg-orange-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
            >
              Rodzina zastępcza
            </Link>
            {!isAdmin && (
              <Link
                to="/kontakt"
                className="text-gray-600 hover:text-orange-500 font-medium transition-colors relative after:block after:h-px after:bg-orange-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
              >
                Kontakt
              </Link>
            )}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 text-gray-900 hover:text-orange-500 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="flex flex-col space-y-0 text-lg font-medium">
              <Link
                to={isAdmin ? "/admin/dzieci" : "/dzieci"}
                onClick={closeMobileMenu}
                className="block px-6 py-4 hover:bg-gray-100 hover:text-orange-500 transition-colors text-gray-900"
              >
                Dzieci
              </Link>
              <Link
                to={isAdmin ? "/admin/mlodzi-dorosli" : "/mlodzi-dorosli"}
                onClick={closeMobileMenu}
                className="block px-6 py-4 hover:bg-gray-100 hover:text-orange-500 transition-colors text-gray-900"
              >
                Młodzi dorośli
              </Link>
              <Link
                to={isAdmin ? "/admin/rodziny-zastepcze" : "/rodzina-zastepcza"}
                onClick={closeMobileMenu}
                className="block px-6 py-4 hover:bg-gray-100 hover:text-orange-500 transition-colors text-gray-900"
              >
                Rodzina zastępcza
              </Link>
              {!isAdmin && (
                <Link
                  to="/kontakt"
                  onClick={closeMobileMenu}
                  className="block px-6 py-4 hover:bg-gray-100 hover:text-orange-500 transition-colors text-gray-900"
                >
                  Kontakt
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
