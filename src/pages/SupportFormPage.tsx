import { useParams, useSearch } from "@tanstack/react-router"
import { useState } from "react"
import { Mail, Phone, User, MessageSquare, Send, CheckCircle } from "lucide-react"
import type { SupportFormData } from "@/lib/support-form-validation"
import { formatPhone, validateSupportForm } from "@/lib/support-form-validation"

type SupportPageSearch = {
  title?: string
  helpType?: string
}

export function SupportFormPage() {
  const params = useParams({ from: "/wesprzyj/$entityType/$id" }) as {
    entityType: string
    id: string
  }
  const search = useSearch({ from: "/wesprzyj/$entityType/$id" }) as SupportPageSearch

  const [formData, setFormData] = useState<SupportFormData>({
    fullName: "",
    email: "",
    phone: "",
    amount: "",
    message: ""
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target

    // Special formatting for phone
    if (name === "phone") {
      const formattedPhone = formatPhone(value)
      setFormData(prev => ({ ...prev, [name]: formattedPhone }))
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }

    // Remove error for this field if user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }))
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    const validation = validateSupportForm(formData)
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    try {
      const response = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          entityType: params.entityType,
          id: params.id,
          title: search.title,
          helpType: search.helpType
        })
      })
      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(data?.error || "Nie udało się wysłać wiadomości")
      }
      setIsSubmitted(true)

      // Reset after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          amount: "",
          message: ""
        })
        window.history.back()
      }, 3000)
    } catch (err: unknown) {
      console.error(err)
      const message =
        err instanceof Error ? err.message : "Wystąpił błąd podczas wysyłania."
      alert(message)
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-8 sm:py-10 bg-gray-50">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8 text-center max-w-md mx-4">
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto mb-3 sm:mb-4">
            <CheckCircle className="text-white" size={24} />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
            Formularz wysłany!
          </h3>
          <p className="text-sm sm:text-base text-gray-600">
            Dziękujemy za przesłanie formularza. Skontaktujemy się z Tobą wkrótce.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 sm:py-10 bg-gray-50">
      <div className="w-full max-w-2xl mx-4">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2">
              Wesprzyj: {search.title || `${params.entityType} #${params.id}`}
            </h2>
            {search.helpType && (
              <p className="text-sm sm:text-base text-white/80">
                Typ pomocy: {search.helpType}
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-6 sm:space-y-8">
            {/* Dane kontaktowe */}
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4 flex items-center">
                <User className="text-orange-500 mr-2" size={20} />
                Twoje dane kontaktowe
              </h3>

              <div className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Imię i nazwisko
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className={`w-full p-2 sm:p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-sm sm:text-base ${
                      errors.fullName ? "border-orange-500" : "border-gray-300"
                    }`}
                    placeholder="Wprowadź swoje imię i nazwisko"
                    required
                  />
                  {errors.fullName && (
                    <p className="text-orange-500 text-xs sm:text-sm mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                      <Mail className="text-orange-500 mr-1" size={16} />
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full p-2 sm:p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-sm sm:text-base ${
                        errors.email ? "border-orange-500" : "border-gray-300"
                      }`}
                      placeholder="twoj@email.com"
                      required
                    />
                    {errors.email && (
                      <p className="text-orange-500 text-xs sm:text-sm mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                      <Phone className="text-orange-500 mr-1" size={16} />
                      Numer telefonu
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full p-2 sm:p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-sm sm:text-base ${
                        errors.phone ? "border-orange-500" : "border-gray-300"
                      }`}
                      placeholder="123 456 789"
                      required
                    />
                    {errors.phone && (
                      <p className="text-orange-500 text-xs sm:text-sm mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Kwota wsparcia (opcjonalnie)
                  </label>
                  <input
                    type="number"
                    name="amount"
                    min="0"
                    value={formData.amount}
                    onChange={handleInputChange}
                    className="w-full p-2 sm:p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-sm sm:text-base"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                    <MessageSquare className="text-orange-500 mr-1" size={16} />
                    Wiadomość
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full p-2 sm:p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all resize-none text-sm sm:text-base"
                    placeholder="Dodatkowe informacje o Twojej ofercie pomocy..."
                  />
                </div>
              </div>
            </div>

            {/* Przyciski */}
            <div className="border-t border-gray-200 pt-4 sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0">
              <button
                type="button"
                onClick={() => window.history.back()}
                className="w-full sm:w-auto rounded-xl border border-gray-300 text-gray-700 font-semibold py-2 sm:py-3 px-4 sm:px-6 hover:bg-gray-50 transition-all text-sm sm:text-base text-center"
              >
                Anuluj
              </button>
              <button
                type="submit"
                className="w-full sm:w-auto bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded-xl hover:from-orange-500 hover:via-orange-600 hover:to-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-all transform hover:scale-105 flex items-center justify-center space-x-2 text-sm sm:text-base"
              >
                <Send size={18} />
                <span>Wyślij formularz</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
