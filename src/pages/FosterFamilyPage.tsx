import { useFosterFamilies } from "../hooks/useFosterFamilies"
import { EntityListLayout } from "../components/EntityListLayout"
import { PageHeader } from "../components/PageHeader"

export function FosterFamilyPage() {
  const { fosterFamilies, isLoading, error, refreshFosterFamilies } = useFosterFamilies()

  return (
    <div className="min-h-screen">
      <PageHeader
        title="Rodziny zastępcze potrzebujące wsparcia"
        description="Poznaj historie rodzin zastępczych, którym możesz pomóc w opiece nad dziećmi"
      />
      <EntityListLayout
        entities={fosterFamilies}
        isLoading={isLoading}
        error={error}
        onRefresh={refreshFosterFamilies}
        entityType="rodzina-zastepcza"
        loadingText="Ładowanie rodzin zastępczych..."
        emptyStateTitle="Brak rodzin zastępczych do wyświetlenia"
        emptyStateNoDataMessage="Nie ma obecnie rodzin zastępczych w bazie danych"
        emptyStateFilterMessage="Spróbuj zmienić filtry wyszukiwania"
      />
    </div>
  )
}
