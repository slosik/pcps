import { useYoungAdults } from "../hooks/useYoungAdults"
import { EntityListLayout } from "../components/EntityListLayout"
import { PageHeader } from "../components/PageHeader"

export function YoungAdultsPage() {
  const { youngAdults, isLoading, error, refreshYoungAdults } = useYoungAdults()

  return (
    <div className="min-h-screen">
      <PageHeader
        title="Młodzi dorośli potrzebujący wsparcia"
        description="Poznaj historie młodych dorosłych, którym możesz pomóc w rozwoju"
      />
      <EntityListLayout
        entities={youngAdults}
        isLoading={isLoading}
        error={error}
        onRefresh={refreshYoungAdults}
        entityType="mlody-dorosly"
        loadingText="Ładowanie młodych dorosłych..."
        emptyStateTitle="Brak młodych dorosłych do wyświetlenia"
        emptyStateNoDataMessage="Nie ma obecnie młodych dorosłych w bazie danych"
        emptyStateFilterMessage="Spróbuj zmienić filtry wyszukiwania"
      />
    </div>
  )
}
