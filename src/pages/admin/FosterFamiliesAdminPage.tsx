import { useEffect, useMemo, useState } from "react"
import { Link } from "@tanstack/react-router"
import { ArrowLeft, Plus, Edit, Trash2, Home } from "lucide-react"
import FilterSortBar from "../../components/FilterSortBar"
import type {
  FosterFamily,
  FosterFamilyInsert,
  FosterFamilyUpdate
} from "../../types/foster_family"
import { fosterFamilyApi } from "../../lib/database"
import { useRequireAdmin } from "../../hooks/useRequireAdmin"

export function FosterFamiliesAdminPage() {
  useRequireAdmin()
  const [items, setItems] = useState<FosterFamily[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState<string>("")
  const [showForm, setShowForm] = useState<boolean>(false)

  // Filter and sort states
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [sortField, setSortField] = useState<string>("person_name")
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")

  const [editing, setEditing] = useState<FosterFamily | null>(null)
  const [hasMonetaryGoal, setHasMonetaryGoal] = useState<boolean>(false)
  const [form, setForm] = useState<FosterFamilyInsert>({
    person_name: "",
    person_age: undefined,
    help_type: "",
    description: "",
    money: undefined,
    current_money: undefined
  })

  useEffect(() => {
    refresh()
  }, [])

  async function refresh() {
    try {
      setIsLoading(true)
      setError(null)
      const data = await fosterFamilyApi.getAll()
      setItems(data)
    } catch (err) {
      console.error(err)
      setError("Nie udało się pobrać danych")
    } finally {
      setIsLoading(false)
    }
  }

  // Get available help types
  const availableTypes = useMemo(() => {
    const types = Array.from(new Set(items.map(item => item.help_type)))
    return types.sort()
  }, [items])

  // Filter and sort items
  const filtered = useMemo(() => {
    let result = items

    // Filter by type
    if (typeFilter !== "all") {
      result = result.filter(item => item.help_type === typeFilter)
    }

    // Filter by search
    const q = search.trim().toLowerCase()
    if (q) {
      result = result.filter(
        item =>
          item.person_name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      )
    }

    // Sort
    result = [...result].sort((a, b) => {
      let aValue: string
      let bValue: string

      if (sortField === "person_name") {
        aValue = a.person_name
        bValue = b.person_name
      } else if (sortField === "help_type") {
        aValue = a.help_type
        bValue = b.help_type
      } else {
        aValue = a.person_name
        bValue = b.person_name
      }

      return sortDir === "asc"
        ? aValue.localeCompare(bValue, "pl", { sensitivity: "base" })
        : bValue.localeCompare(aValue, "pl", { sensitivity: "base" })
    })

    return result
  }, [items, search, typeFilter, sortField, sortDir])

  function startCreate() {
    setEditing(null)
    setShowForm(true)
    setHasMonetaryGoal(false)
    setForm({
      person_name: "",
      person_age: undefined,
      help_type: "",
      description: "",
      money: undefined,
      current_money: undefined
    })
  }

  function startEdit(item: FosterFamily) {
    setEditing(item)
    setShowForm(true)
    setHasMonetaryGoal(!!(item.money || item.current_money))
    setForm({
      person_name: item.person_name,
      person_age: item.person_age,
      help_type: item.help_type,
      description: item.description,
      money: item.money,
      current_money: item.current_money
    })
  }

  function cancelForm() {
    setShowForm(false)
    setEditing(null)
    setHasMonetaryGoal(false)
    setForm({
      person_name: "",
      person_age: undefined,
      help_type: "",
      description: "",
      money: undefined,
      current_money: undefined
    })
  }

  async function submitForm(e: React.FormEvent) {
    e.preventDefault()
    try {
      setIsLoading(true)
      setError(null)
      if (editing) {
        const payload: FosterFamilyUpdate = form
        await fosterFamilyApi.update(editing.id, payload)
      } else {
        await fosterFamilyApi.create(form)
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
      await fosterFamilyApi.remove(id)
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
      <section className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-8 max-w-7xl mx-auto">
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
            <span className="text-gray-900 font-medium">Rodziny zastępcze</span>
          </div>
        </nav>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Rodziny zastępcze</h1>
            <p className="text-gray-600 mt-1">Zarządzaj wpisami rodzin zastępczych</p>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-lg text-orange-700">
            {error}
          </div>
        )}

        {/* Filter and Sort Bar */}
        <div className="mb-6">
          <FilterSortBar
            searchQuery={search}
            onSearchQueryChange={setSearch}
            typeFilter={typeFilter}
            onTypeFilterChange={setTypeFilter}
            availableTypes={availableTypes}
            sortField={sortField}
            onSortFieldChange={setSortField}
            sortDir={sortDir}
            onSortDirChange={setSortDir}
            resultsCount={filtered.length}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8">
          {/* Form Panel */}
          {showForm && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-100 sticky top-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">
                    {editing ? "Edytuj wpis" : "Dodaj nowy wpis"}
                  </h2>
                  <button
                    onClick={cancelForm}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <ArrowLeft size={20} />
                  </button>
                </div>

                <form onSubmit={submitForm} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Imię i nazwisko *
                    </label>
                    <input
                      type="text"
                      value={form.person_name}
                      onChange={e => setForm({ ...form, person_name: e.target.value })}
                      className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                      placeholder="Wprowadź swoje imię i nazwisko"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Wiek
                    </label>
                    <input
                      type="number"
                      value={form.person_age ?? ""}
                      onChange={e =>
                        setForm({
                          ...form,
                          person_age: e.target.value ? Number(e.target.value) : undefined
                        })
                      }
                      className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                      placeholder="25"
                      min="0"
                      max="120"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Rodzaj pomocy
                    </label>
                    <input
                      value={form.help_type}
                      onChange={e => setForm({ ...form, help_type: e.target.value })}
                      required
                      className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                      placeholder="Leczenie rehabilitacyjne"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="monetary-goal"
                      checked={hasMonetaryGoal}
                      onChange={e => {
                        setHasMonetaryGoal(e.target.checked)
                        if (!e.target.checked) {
                          setForm({ ...form, money: undefined, current_money: undefined })
                        }
                      }}
                      className="w-4 h-4 text-orange-500 bg-gray-100 border-gray-300 rounded"
                    />
                    <label
                      htmlFor="monetary-goal"
                      className="text-sm font-medium text-gray-700"
                    >
                      Cel pieniężny
                    </label>
                  </div>

                  {hasMonetaryGoal && (
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Kwota docelowa
                        </label>
                        <input
                          type="number"
                          value={form.money ?? ""}
                          onChange={e =>
                            setForm({
                              ...form,
                              money: e.target.value ? Number(e.target.value) : undefined
                            })
                          }
                          className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                          placeholder="0"
                          min="0"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Zebrana kwota
                        </label>
                        <input
                          type="number"
                          value={form.current_money ?? ""}
                          onChange={e =>
                            setForm({
                              ...form,
                              current_money: e.target.value
                                ? Number(e.target.value)
                                : undefined
                            })
                          }
                          className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                          placeholder="0"
                          min="0"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Opis
                    </label>
                    <textarea
                      value={form.description}
                      onChange={e => setForm({ ...form, description: e.target.value })}
                      required
                      rows={4}
                      className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all resize-none"
                      placeholder="Szczegółowy opis sytuacji..."
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      disabled={isLoading}
                      type="submit"
                      className="flex-1 px-4 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600 disabled:opacity-50 transition-colors"
                    >
                      {isLoading
                        ? "Zapisywanie..."
                        : editing
                        ? "Zapisz zmiany"
                        : "Dodaj wpis"}
                    </button>
                    <button
                      type="button"
                      onClick={cancelForm}
                      className="px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors text-gray-700"
                    >
                      Anuluj
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* List Panel */}
          <div
            className={`bg-white rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-100 ${
              showForm ? "lg:col-span-2" : "lg:col-span-3"
            }`}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Lista wpisów ({filtered.length})</h2>
              {!showForm && (
                <button
                  onClick={startCreate}
                  className="px-4 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600 flex items-center gap-2 transition-colors"
                >
                  <Plus size={16} />
                  Dodaj wpis
                </button>
              )}
            </div>

            {isLoading ? (
              <div className="text-center py-8 text-gray-500">Ładowanie...</div>
            ) : (
              <div className="space-y-4">
                {filtered.map(item => (
                  <div
                    key={item.id}
                    className="p-4 border border-gray-200 rounded-lg hover:border-orange-200 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-lg">{item.person_name}</h3>
                          {item.person_age && (
                            <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                              {item.person_age} lat
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-gray-600 mb-2">{item.help_type}</div>
                        <div className="text-sm text-gray-700 mb-3 line-clamp-2">
                          {item.description}
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-gray-500">
                          <span>Docelowa: {item.money ? `${item.money} zł` : "-"}</span>
                          <span>
                            Zebrano:{" "}
                            {item.current_money &&
                            item.money &&
                            item.current_money >= item.money
                              ? "Zbiórka zebrana"
                              : item.current_money
                              ? `${item.current_money} zł`
                              : "-"}
                          </span>
                          {item.money && item.current_money && (
                            <span className="text-orange-600 font-medium">
                              {item.current_money >= item.money
                                ? "100%"
                                : `${Math.round(
                                    (item.current_money / item.money) * 100
                                  )}%`}{" "}
                              celu
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0 self-start">
                        <button
                          onClick={() => startEdit(item)}
                          className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors text-gray-700"
                          title="Edytuj"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => remove(item.id)}
                          className="p-2 rounded-lg bg-orange-600 text-white hover:bg-orange-700 transition-colors"
                          title="Usuń"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {filtered.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    {search || typeFilter !== "all"
                      ? "Brak wyników wyszukiwania"
                      : "Brak wpisów"}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
