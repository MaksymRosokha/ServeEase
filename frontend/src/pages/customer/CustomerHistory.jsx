import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import FilterBar from '../../components/dashboard/FilterBar'
import StatusBadge from '../../components/dashboard/StatusBadge'
import { useCustomer } from '../../context/CustomerContext'

const HISTORY_TABS = [
  { value: 'ALL', label: 'All' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'CANCELLED', label: 'Cancelled' },
  { value: 'REJECTED', label: 'Rejected' },
]

export default function CustomerHistory() {
  const { bookings, reviews } = useCustomer()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const reviewedBookingIds = new Set(reviews.map((review) => review.bookingId))

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return bookings
      .filter((b) => ['COMPLETED', 'CANCELLED', 'REJECTED'].includes(b.status))
      .filter((b) => statusFilter === 'ALL' || b.status === statusFilter)
      .filter(
        (b) =>
          !q ||
          `${b.id} ${b.serviceTitle} ${b.provider}`.toLowerCase().includes(q)
      )
  }, [bookings, search, statusFilter])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
          Booking history
        </h1>
        <p className="mt-1 text-sm text-slate-500">Completed and cancelled visits.</p>
      </div>

      <div className="overflow-hidden surface-card">
        <FilterBar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search past bookings..."
          tabs={HISTORY_TABS}
          activeTab={statusFilter}
          onTabChange={setStatusFilter}
        />

        {filtered.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm font-semibold text-ink-900">No past bookings found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-surface/60 text-xs font-semibold text-slate-500">
                <tr>
                  <th className="px-6 py-3.5">Booking</th>
                  <th className="px-6 py-3.5">Service</th>
                  <th className="px-6 py-3.5">Professional</th>
                  <th className="px-6 py-3.5">Date</th>
                  <th className="px-6 py-3.5">Amount</th>
                  <th className="px-6 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((booking) => (
                  <tr key={booking.id} className="transition-colors hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-brand-500">
                      <Link to={`/customer/bookings/${booking.id}`} className="hover:underline">
                        {booking.id}
                      </Link>
                    </td>
                    <td className="px-6 py-4 font-medium text-ink-900">
                      {booking.serviceTitle}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                      {booking.provider}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                      {booking.date}, {booking.time}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-ink-900">
                      ${booking.amount}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="flex flex-col items-start gap-1.5">
                        <StatusBadge status={booking.status} />
                        {booking.status === 'COMPLETED' &&
                          (reviewedBookingIds.has(booking.id) ? (
                            <span className="text-[11px] font-medium text-slate-400">
                              Reviewed
                            </span>
                          ) : (
                            <Link
                              to={`/customer/bookings/${booking.id}?review=1`}
                              className="text-[11px] font-semibold text-brand-500 hover:underline"
                            >
                              Leave review
                            </Link>
                          ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
