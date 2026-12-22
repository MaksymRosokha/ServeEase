import { useMemo, useState } from 'react'
import FilterBar from '../../components/dashboard/FilterBar'
import StatusBadge from '../../components/dashboard/StatusBadge'
import { useAdmin } from '../../context/AdminContext'

const BOOKING_TABS = [
  { value: 'ALL', label: 'All' },
  { value: 'REQUESTED', label: 'Requested' },
  { value: 'ACCEPTED', label: 'Accepted' },
  { value: 'IN_PROGRESS', label: 'In progress' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'CANCELLED', label: 'Cancelled' },
]

export default function AdminBookings() {
  const { bookings } = useAdmin()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return bookings
      .filter((booking) => statusFilter === 'ALL' || booking.status === statusFilter)
      .filter(
        (booking) =>
          !q ||
          `${booking.id} ${booking.customer} ${booking.provider} ${booking.service}`
            .toLowerCase()
            .includes(q)
      )
  }, [bookings, search, statusFilter])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          Bookings
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Every booking on the platform. Admins monitor bookings without changing them.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs">
        <FilterBar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search bookings..."
          tabs={BOOKING_TABS}
          activeTab={statusFilter}
          onTabChange={setStatusFilter}
        />

        {filtered.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm font-semibold text-navy-900">No bookings match this filter</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-surface/60 text-xs font-semibold text-slate-500">
                <tr>
                  <th className="px-6 py-3.5">Booking</th>
                  <th className="px-6 py-3.5">Customer</th>
                  <th className="px-6 py-3.5">Provider</th>
                  <th className="px-6 py-3.5">Service</th>
                  <th className="px-6 py-3.5">Date</th>
                  <th className="px-6 py-3.5">Amount</th>
                  <th className="px-6 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((booking) => (
                  <tr key={booking.id} className="transition-colors hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-brand-500">
                      {booking.id}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-medium text-navy-900">
                      {booking.customer}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                      {booking.provider}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{booking.service}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                      {booking.date}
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
