import { useMemo, useState } from 'react'
import FilterBar from '../../components/dashboard/FilterBar'
import StatusBadge from '../../components/dashboard/StatusBadge'
import { useProvider } from '../../context/ProviderContext'

const REQUEST_TABS = [
  { value: 'ALL', label: 'All' },
  { value: 'REQUESTED', label: 'Requested' },
  { value: 'ACCEPTED', label: 'Accepted' },
  { value: 'IN_PROGRESS', label: 'In progress' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'CANCELLED', label: 'Cancelled' },
]

export default function ProviderRequests() {
  const {
    requests,
    acceptRequest,
    declineRequest,
    startWork,
    completeWork,
    cancelAccepted,
  } = useProvider()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [cancelTarget, setCancelTarget] = useState(null)
  const [cancelReason, setCancelReason] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return requests
      .filter((r) => statusFilter === 'ALL' || r.status === statusFilter)
      .filter(
        (r) =>
          !q ||
          `${r.id} ${r.customer} ${r.serviceTitle}`.toLowerCase().includes(q)
      )
  }, [requests, search, statusFilter])

  const handleConfirmCancel = (event) => {
    event.preventDefault()
    if (!cancelTarget || !cancelReason.trim()) return
    cancelAccepted(cancelTarget.id, cancelReason.trim())
    setCancelTarget(null)
    setCancelReason('')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          Booking requests
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Accept, decline and track every job. Accepting one request auto-rejects competing requests for the same slot.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs">
        <FilterBar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search requests..."
          tabs={REQUEST_TABS}
          activeTab={statusFilter}
          onTabChange={setStatusFilter}
        />

        {filtered.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm font-semibold text-navy-900">No requests match this filter</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-surface/60 text-xs font-semibold text-slate-500">
                <tr>
                  <th className="px-6 py-3.5">Booking</th>
                  <th className="px-6 py-3.5">Customer</th>
                  <th className="px-6 py-3.5">Service</th>
                  <th className="px-6 py-3.5">When</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((req) => (
                  <tr key={req.id} className="transition-colors hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-brand-500">
                      {req.id}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-medium text-navy-900">
                      {req.customer}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{req.serviceTitle}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                      {req.date}, {req.time}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <StatusBadge status={req.status} />
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right">
                      {req.status === 'REQUESTED' && (
                        <div className="inline-flex gap-2">
                          <button
                            type="button"
                            onClick={() => acceptRequest(req.id)}
                            className="cursor-pointer rounded-full bg-brand-500 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-brand-600"
                          >
                            Accept
                          </button>
                          <button
                            type="button"
                            onClick={() => declineRequest(req.id)}
                            className="cursor-pointer rounded-full border border-rose-200 px-3.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                          >
                            Decline
                          </button>
                        </div>
                      )}
                      {req.status === 'ACCEPTED' && (
                        <div className="inline-flex gap-2">
                          <button
                            type="button"
                            onClick={() => startWork(req.id)}
                            className="cursor-pointer rounded-full bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-brand-500"
                          >
                            Start work
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setCancelTarget(req)
                              setCancelReason('')
                            }}
                            className="cursor-pointer rounded-full border border-rose-200 px-3.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                      {req.status === 'IN_PROGRESS' && (
                        <button
                          type="button"
                          onClick={() => completeWork(req.id)}
                          className="cursor-pointer rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                        >
                          Complete
                        </button>
                      )}
                      {['COMPLETED', 'CANCELLED', 'REJECTED'].includes(req.status) && (
                        <span className="text-xs text-slate-400">
                          {req.cancelReason ? `Reason: ${req.cancelReason}` : 'Closed'}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Cancel with required reason modal */}
      {cancelTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setCancelTarget(null)}
        >
          <form
            onSubmit={handleConfirmCancel}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
          >
            <h3 className="text-lg font-bold text-navy-900">
              Cancel booking {cancelTarget.id}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              A reason is required when a provider cancels an accepted booking. It will be visible to the customer and admin.
            </p>
            <textarea
              rows={3}
              required
              value={cancelReason}
              onChange={(event) => setCancelReason(event.target.value)}
              placeholder="Explain why this visit must be cancelled..."
              className="mt-4 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
            />
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setCancelTarget(null)}
                className="flex-1 cursor-pointer rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700"
              >
                Keep booking
              </button>
              <button
                type="submit"
                className="flex-1 cursor-pointer rounded-full bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Confirm cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
