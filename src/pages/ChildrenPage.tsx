import { useKids } from "../hooks/useKids"
import { EntityListLayout } from "../components/EntityListLayout"
import { PageHeader } from "../components/PageHeader"

export function ChildrenPage() {
  const { kids, isLoading, error, refreshKids } = useKids()

  return (
    <div className="min-h-screen">
      <PageHeader
        title="Dzieci potrzebujące wsparcia"
        description="Poznaj historie dzieci, którym możesz pomóc zmienić życie na lepsze"
      />
      <EntityListLayout
        entities={kids}
        isLoading={isLoading}
        error={error}
        onRefresh={refreshKids}
        entityType="dziecko"
        loadingText="Ładowanie dzieci..."
        emptyStateTitle="Brak dzieci do wyświetlenia"
        emptyStateNoDataMessage="Nie ma obecnie dzieci w bazie danych"
        emptyStateFilterMessage="Spróbuj zmienić filtry wyszukiwania"
      />
    </div>
  )
}
