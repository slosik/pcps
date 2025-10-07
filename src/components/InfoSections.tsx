const infoSections = [
  {
    title: "Jak uzyskać pomoc?",
    content:
      "Dowiedz się, jakie kroki należy podjąć, aby otrzymać wsparcie od naszego centrum.",
    link: "Czytaj więcej →",
    href: "#"
  },
  {
    title: "Dokumenty do pobrania",
    content: "Pobierz niezbędne formularze i dokumenty potrzebne do złożenia wniosku.",
    link: "Pobierz →",
    href: "#"
  },
  {
    title: "Kontakt i godziny pracy",
    content: "Sprawdź nasze godziny pracy i sposoby kontaktu z naszymi specjalistami.",
    link: "Kontakt →",
    href: "#"
  }
]

export default function InfoSections() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Wesprzyj naszą misję</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Każde dziecko zasługuje na bezpieczny dom i kochającą rodzinę. Razem możemy
            zmienić życie dzieci potrzebujących opieki zastępczej.
          </p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Twoja pomoc - czy to jako rodzina zastępcza, wolontariusz czy darczyńca - ma
            realny wpływ na przyszłość tych dzieci.
          </p>
          <a
            href="/kontakt"
            className="inline-block bg-orange-500 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-orange-600 transition-colors duration-200"
          >
            Skontaktuj się z nami
          </a>
        </div>
      </div>
    </section>
  )
}
