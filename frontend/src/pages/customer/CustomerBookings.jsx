import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import FilterBar from '../../components/dashboard/FilterBar'
import StatusBadge from '../../components/dashboard/StatusBadge'
import { useCustomer } from '../../context/CustomerContext'

const ACTIVE_TABS = [
  { value: 'ALL', label: 'All' },
  { value: 'REQUESTED', label: 'Requested' },
  { value: 'ACCEPTED', label: 'Accepted' },
  { value: 'IN_PROGRESS', label: 'In progress' },
]

export default function CustomerBookings() {
  const { bookings } = useCustomer()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return bookings
      .filter((b) => ['REQUESTED', 'ACCEPTED', 'IN_PROGRESS'].includes(b.status))
      .filter((b) => statusFilter === 'ALL' || b.status === statusFilter)
      .filter(
        (b) =>
          !q ||
          `${b.id} ${b.serviceTitle} ${b.provider}`.toLowerCase().includes(q)
      )
  }, [bookings, search, statusFilter])

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            My bookings
          </h1>
          <p className="mt-1 text-sm text-slate-500">Upcoming and active visits.</p>
        </div>
        <Link
          to="/customer/browse"
          className="btn-brand-glow inline-flex items-center justify-center rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Book a service
        </Link>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs">
        <FilterBar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search bookings..."
          tabs={ACTIVE_TABS}
          activeTab={statusFilter}
          onTabChange={setStatusFilter}
        />

        {filtered.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm font-semibold text-navy-900">No active bookings found</p>
            <p className="mt-1 text-xs text-slate-500">
              Try another filter or book a new service.
            </p>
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
                    <td className="px-6 py-4 font-medium text-navy-900">
                      {booking.serviceTitle}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                      {booking.provider}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                      {booking.date}, {booking.time}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-navy-900">
                      ${booking.amount}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <StatusBadge status={booking.status} />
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
