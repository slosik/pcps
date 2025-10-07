import { useEffect, useMemo, useState } from "react"
import { Link } from "@tanstack/react-router"
import { Plus, Edit, Trash2, Home } from "lucide-react"
import FilterSortBar from "../../components/FilterSortBar"
import type { Partner, PartnerInsert, PartnerUpdate } from "../../types/partners"
import { partnersApi } from "../../lib/database"
import { useRequireAdmin } from "../../hooks/useRequireAdmin"

export function PartnersAdminPage() {
  useRequireAdmin()
  const [items, setItems] = useState<Partner[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState<string>("")
  const [showForm, setShowForm] = useState<boolean>(false)

  // Filter and sort states
  const [sortField, setSortField] = useState<string>("name")
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")

  const [editing, setEditing] = useState<Partner | null>(null)
  const [form, setForm] = useState<PartnerInsert>({
    name: ""
  })

  useEffect(() => {
    refresh()
  }, [])

  async function refresh() {
    try {
      setIsLoading(true)
      setError(null)
      const data = await partnersApi.getAll()
      setItems(data)
    } catch (err) {
      console.error(err)
      setError("Nie udało się pobrać danych")
    } finally {
      setIsLoading(false)
    }
  }

  // Filter and sort items
  const filtered = useMemo(() => {
    let result = items

    // Search filter
    if (search) {
      result = result.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Sort
    result = [...result].sort((a, b) => {
      const aValue = a[sortField as keyof Partner]
      const bValue = b[sortField as keyof Partner]

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortDir === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue)
      }

      if (aValue < bValue) return sortDir === "asc" ? -1 : 1
      if (aValue > bValue) return sortDir === "asc" ? 1 : -1
      return 0
    })

    return result
  }, [items, search, sortField, sortDir])

  function cancelForm() {
    setShowForm(false)
    setEditing(null)
    setForm({
      name: ""
    })
  }

  function editItem(item: Partner) {
    setEditing(item)
    setForm({
      name: item.name
    })
    setShowForm(true)
  }

  async function submitForm(e: React.FormEvent) {
    e.preventDefault()
    try {
      setIsLoading(true)
      setError(null)
      if (editing) {
        const payload: PartnerUpdate = form
        await partnersApi.update(editing.id, payload)
      } else {
        await partnersApi.create(form)
      }
      await refresh()
      cancelForm()
    } catch (err) {
      console.error(err)
      setError("Operacja nie powiodła się")
    } finally {
      setIsLoading(false)
    }
  }

  async function remove(id: number) {
    if (!confirm("Na pewno usunąć?")) return
    try {
      setIsLoading(true)
      setError(null)
      await partnersApi.remove(id)
      await refresh()
    } catch (err) {
      console.error(err)
      setError("Nie udało się usunąć")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="w-full px-4 sm:px-6 py-8 sm:py-12 max-w-6xl mx-auto">
        {/* Breadcrumb Navigation */}
        <nav className="mb-6">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Link
              to="/admin/panel"
              className="flex items-center hover:text-orange-600 transition-colors"
            >
              <Home size={16} className="mr-1" />
              Panel
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Partnerzy</span>
          </div>
        </nav>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Partnerzy</h1>
            <p className="text-gray-600 mt-1">Zarządzaj partnerami</p>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <p className="text-orange-800">{error}</p>
          </div>
        )}

        {/* Add button */}
        <div className="flex justify-end mb-6">
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Dodaj partnera</span>
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <div className="mb-8 p-6 bg-white rounded-lg shadow-lg border border-gray-200">
            <h2 className="text-xl font-bold mb-4">
              {editing ? "Edytuj partnera" : "Dodaj nowego partnera"}
            </h2>
            <form onSubmit={submitForm} className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Nazwa partnera
                </label>
                <input
                  type="text"
                  id="name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  required
                />
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50"
                >
                  {isLoading ? "Zapisywanie..." : editing ? "Zapisz zmiany" : "Dodaj"}
                </button>
                <button
                  type="button"
                  onClick={cancelForm}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Anuluj
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Filter and sort */}
        <FilterSortBar
          search={search}
          onSearchChange={setSearch}
          sortField={sortField}
          onSortFieldChange={setSortField}
          sortDir={sortDir}
          onSortDirChange={setSortDir}
          sortFields={[
            { value: "name", label: "Nazwa" },
            { value: "created_at", label: "Data utworzenia" }
          ]}
          searchPlaceholder="Szukaj po nazwie..."
        />

        {/* Spacing */}
        <div className="mb-6"></div>

        {/* Loading state */}
        {isLoading && !showForm && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
            <p className="mt-2 text-gray-600">Ładowanie partnerów...</p>
          </div>
        )}

        {/* Items list */}
        {!isLoading && !showForm && (
          <div className="grid gap-4 sm:gap-6">
            {filtered.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600">
                  {search
                    ? "Nie znaleziono partnerów pasujących do wyszukiwania"
                    : "Brak partnerów do wyświetlenia"}
                </p>
              </div>
            ) : (
              filtered.map(item => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Utworzono: {new Date(item.created_at).toLocaleDateString("pl-PL")}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => editItem(item)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edytuj"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => remove(item.id)}
                        className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                        title="Usuń"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </section>
    </div>
  )
}
