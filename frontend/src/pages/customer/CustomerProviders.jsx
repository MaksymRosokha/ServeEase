import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StarRating from '../../components/ui/StarRating'
import { CATEGORIES, PROVIDERS } from '../../data/mockData'

export default function CustomerProviders() {
  const navigate = useNavigate()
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
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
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
            className="w-full rounded-md border border-ink-900/15 bg-white px-4 py-2.5 text-sm text-ink-900 shadow-xs outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15"
          />
        </div>
        <div className="sm:col-span-3">
          <select
            value={trade}
            onChange={(event) => setTrade(event.target.value)}
            aria-label="Filter by trade"
            className="w-full rounded-md border border-ink-900/15 bg-white px-4 py-2.5 text-sm text-ink-900 shadow-xs outline-none transition focus:border-brand-500"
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
            className="w-full rounded-md border border-ink-900/15 bg-white px-4 py-2.5 text-sm text-ink-900 shadow-xs outline-none transition focus:border-brand-500"
          >
            <option value="rating">Highest rated</option>
            <option value="reviews">Most reviews</option>
          </select>
        </div>
      </div>

      {/* Arch provider grid */}
      {filtered.length === 0 ? (
        <div className="surface-card p-12 text-center">
          <p className="text-sm font-semibold text-ink-900">No providers found</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((provider) => (
            <article key={provider.id} className="group">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-slate-100">
                <img
                  src={provider.image}
                  alt={provider.name}
                  onClick={() =>
                    navigate(`/customer/browse?category=${encodeURIComponent(provider.category)}`)
                  }
                  className={`h-full w-full cursor-pointer object-cover transition-transform duration-500 group-hover:scale-105 ${provider.imagePosition}`}
                />
              </div>
              <div
                onClick={() =>
                  navigate(`/customer/browse?category=${encodeURIComponent(provider.category)}`)
                }
                className="mt-3.5 cursor-pointer"
              >
                <h2 className="text-sm font-bold text-ink-900 group-hover:text-brand-500">
                  {provider.name}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">{provider.specialty}</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <StarRating rating={provider.rating} />
                  <span className="text-xs font-semibold text-ink-900">{provider.rating}</span>
                  <span className="text-xs text-slate-400">({provider.reviews})</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
