import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import BookingModal from '../../components/BookingModal'
import TradeIconTile from '../../components/ui/TradeIconTile'
import { useCustomer } from '../../context/CustomerContext'
import { CATEGORIES, SERVICES } from '../../data/mockData'

export default function CustomerBrowse() {
  const [searchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || 'All'

  const { user, createBooking } = useCustomer()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  )
  const [bookingService, setBookingService] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SERVICES.filter((service) => {
      const matchesCategory = category === 'All' || service.category === category
      const matchesQuery =
        !q ||
        `${service.title} ${service.category} ${service.provider} ${service.description}`
          .toLowerCase()
          .includes(q)
      return matchesCategory && matchesQuery
    })
  }, [query, category])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          Browse services
        </h1>
        <p className="mt-1 text-sm text-slate-500">Pick a service to choose a time.</p>
      </div>

      {/* Search bar */}
      <div className="relative">
        <svg
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search services"
          className="w-full rounded-2xl border border-slate-200/80 bg-white py-3 pl-11 pr-4 text-sm text-navy-900 shadow-xs outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15"
        />
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((item) => {
          const active = category === item
          return (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'bg-navy-900 text-white'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200/80 hover:bg-slate-50 hover:text-navy-900'
              }`}
            >
              {item}
            </button>
          )
        })}
      </div>

      {/* Services list */}
      <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs">
        {filtered.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm font-semibold text-navy-900">No services match your filter</p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setCategory('All')
              }}
              className="mt-3 cursor-pointer rounded-full bg-navy-900 px-4 py-2 text-xs font-semibold text-white"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {filtered.map((service) => (
              <li
                key={service.id}
                className="flex flex-col gap-4 p-5 transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl rounded-t-full bg-slate-100">
                    {service.image ? (
                      <img
                        src={service.image}
                        alt={service.title}
                        className={`h-full w-full object-cover ${service.imagePosition || 'object-center'}`}
                      />
                    ) : (
                      <TradeIconTile type={service.iconType} />
                    )}
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-navy-900">{service.title}</h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {service.provider}, {service.duration}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-5 sm:justify-end">
                  <span className="text-base font-extrabold text-navy-900">
                    ${service.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => setBookingService(service)}
                    className="cursor-pointer rounded-full bg-navy-900 px-5 py-2 text-xs font-semibold text-white transition hover:bg-brand-500"
                  >
                    Book
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <BookingModal
        service={bookingService}
        defaultAddress={user.address}
        onConfirm={createBooking}
        onClose={() => setBookingService(null)}
      />
    </div>
  )
}
