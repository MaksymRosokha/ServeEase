import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StarRating from '../../components/ui/StarRating'
import { useCustomer } from '../../context/CustomerContext'
import { CATEGORIES, PROVIDERS } from '../../data/mockData'

export default function CustomerProviders() {
  const navigate = useNavigate()
  const { savedProviderIds, toggleSavedProvider } = useCustomer()
  const [query, setQuery] = useState('')
  const [trade, setTrade] = useState('All')
  const [sortBy, setSortBy] = useState('rating')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = PROVIDERS.filter((provider) => {
      const matchesTrade = trade === 'All' || provider.category === trade
      const matchesQuery =
        !q ||
        `${provider.name} ${provider.specialty} ${provider.service_area} ${provider.category}`
          .toLowerCase()
          .includes(q)
      return matchesTrade && matchesQuery
    })

    return [...list].sort((a, b) =>
      sortBy === 'reviews' ? b.reviews - a.reviews : b.rating - a.rating
    )
  }, [query, trade, sortBy])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          Search providers
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Find someone by name, skill or neighbourhood.
        </p>
      </div>

      {/* Filter bar */}
      <div className="grid gap-3 sm:grid-cols-12">
        <div className="relative sm:col-span-6">
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Name, skill or area"
            className="w-full rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 text-sm text-navy-900 shadow-xs outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15"
          />
        </div>
        <div className="sm:col-span-3">
          <select
            value={trade}
            onChange={(event) => setTrade(event.target.value)}
            aria-label="Filter by trade"
            className="w-full rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 text-sm text-navy-900 shadow-xs outline-none transition focus:border-brand-500"
          >
            <option value="All">All trades</option>
            {CATEGORIES.filter((c) => c !== 'All').map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-3">
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            aria-label="Sort providers"
            className="w-full rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 text-sm text-navy-900 shadow-xs outline-none transition focus:border-brand-500"
          >
            <option value="rating">Highest rated</option>
            <option value="reviews">Most reviews</option>
          </select>
        </div>
      </div>

      {/* Arch provider grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-12 text-center">
          <p className="text-sm font-semibold text-navy-900">No providers found</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((provider) => {
            const saved = savedProviderIds.includes(provider.id)
            return (
              <article key={provider.id} className="group">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-2xl bg-slate-100">
                  <img
                    src={provider.image}
                    alt={provider.name}
                    onClick={() =>
                      navigate(`/customer/browse?category=${encodeURIComponent(provider.category)}`)
                    }
                    className={`h-full w-full cursor-pointer object-cover transition-transform duration-500 group-hover:scale-105 ${provider.imagePosition}`}
                  />
                  <button
                    type="button"
                    onClick={() => toggleSavedProvider(provider.id)}
                    aria-label={saved ? 'Remove from saved' : 'Save professional'}
                    className={`absolute bottom-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full shadow-md transition ${
                      saved
                        ? 'bg-brand-500 text-white'
                        : 'bg-white/90 text-navy-900 hover:bg-white'
                    }`}
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill={saved ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        d="M12 21s-7-4.4-9-9a5.2 5.2 0 0 1 9-5 5.2 5.2 0 0 1 9 5c0 4.6-9 9-9 9Z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <div
                  onClick={() =>
                    navigate(`/customer/browse?category=${encodeURIComponent(provider.category)}`)
                  }
                  className="mt-3.5 cursor-pointer"
                >
                  <h2 className="text-sm font-bold text-navy-900 group-hover:text-brand-500">
                    {provider.name}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">{provider.specialty}</p>
                  <div className="mt-1.5 flex items-center gap-1.5">
                    <StarRating rating={provider.rating} />
                    <span className="text-xs font-semibold text-navy-900">{provider.rating}</span>
                    <span className="text-xs text-slate-400">({provider.reviews})</span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
