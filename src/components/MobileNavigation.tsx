import { Users, Heart } from "lucide-react"
import { Link } from "@tanstack/react-router"

export default function MobileNavigation() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
      <div className="grid grid-cols-3">
        <Link
          to="/dzieci"
          className="p-4 text-center text-sm font-medium text-gray-600 hover:text-orange-500 transition-colors"
        >
          <Users className="w-5 h-5 mx-auto mb-1" />
          Dzieci
        </Link>
        <Link
          to="/mlodzi-dorosli"
          className="p-4 text-center text-sm font-medium text-gray-600 hover:text-orange-500 transition-colors"
        >
          <Users className="w-5 h-5 mx-auto mb-1" />
          Młodzi
        </Link>
        <Link
          to="/rodzina-zastepcza"
          className="p-4 text-center text-sm font-medium text-gray-600 hover:text-orange-500 transition-colors"
        >
          <Heart className="w-5 h-5 mx-auto mb-1" />
          Rodzina
        </Link>
      </div>
    </div>
  )
}
