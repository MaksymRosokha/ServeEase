import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import StatusBadge from '../../components/dashboard/StatusBadge'
import { useCustomer } from '../../context/CustomerContext'

const LIFECYCLE_STEPS = [
  { key: 'REQUESTED', label: 'Requested' },
  { key: 'ACCEPTED', label: 'Accepted' },
  { key: 'IN_PROGRESS', label: 'In progress' },
  { key: 'COMPLETED', label: 'Completed' },
]

export default function CustomerBookingDetail() {
  const { id } = useParams()
  const { bookings, cancelBooking, fileComplaint } = useCustomer()

  const booking = bookings.find((item) => item.id === id)
  const [complaintOpen, setComplaintOpen] = useState(false)
  const [complaintText, setComplaintText] = useState('')
  const [complaintSent, setComplaintSent] = useState(false)

  if (!booking) {
    return (
      <div className="rounded-3xl border border-slate-200/80 bg-white p-10 text-center">
        <h1 className="text-xl font-bold text-navy-900">Booking not found</h1>
        <Link
          to="/customer/bookings"
          className="mt-4 inline-flex rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to bookings
        </Link>
      </div>
    )
  }

  const canCancel = booking.status === 'REQUESTED' || booking.status === 'ACCEPTED'
  const isTerminalAlt = booking.status === 'CANCELLED' || booking.status === 'REJECTED'
  const stepIndex = LIFECYCLE_STEPS.findIndex((s) => s.key === booking.status)

  const handleComplaintSubmit = (event) => {
    event.preventDefault()
    if (!complaintText.trim()) return
    fileComplaint({ bookingId: booking.id, description: complaintText.trim() })
    setComplaintText('')
    setComplaintSent(true)
    setComplaintOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            to="/customer/bookings"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-navy-900"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 4l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to My bookings
          </Link>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            {booking.serviceTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-500">Booking {booking.id}</p>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      {complaintSent && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 text-sm text-emerald-900">
          Your complaint for booking <span className="font-semibold">{booking.id}</span> has been logged for admin review.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Visit details */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-7">
          <h2 className="text-base font-bold text-navy-900">Visit</h2>

          <dl className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-slate-400">Date</dt>
              <dd className="mt-1 text-sm font-semibold text-navy-900">{booking.date}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-400">Time</dt>
              <dd className="mt-1 text-sm font-semibold text-navy-900">{booking.time}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-400">Professional</dt>
              <dd className="mt-1 text-sm font-semibold text-navy-900">{booking.provider}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-400">Amount</dt>
              <dd className="mt-1 text-sm font-semibold text-navy-900">${booking.amount}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-400">Address</dt>
              <dd className="mt-1 text-sm font-semibold text-navy-900">{booking.address}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-400">Notes</dt>
              <dd className="mt-1 text-sm font-semibold text-navy-900">
                {booking.notes || 'None added'}
              </dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
            {canCancel && (
              <button
                type="button"
                onClick={() => cancelBooking(booking.id)}
                className="cursor-pointer rounded-full border border-rose-200 px-4 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
              >
                Cancel booking
              </button>
            )}
            <button
              type="button"
              onClick={() => setComplaintOpen((prev) => !prev)}
              className="cursor-pointer rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-navy-900 transition hover:bg-slate-50"
            >
              Report a problem
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="cursor-pointer rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-navy-900 transition hover:bg-slate-50"
            >
              Print
            </button>
          </div>

          {complaintOpen && (
            <form
              onSubmit={handleComplaintSubmit}
              className="mt-5 space-y-3 rounded-2xl border border-slate-200/80 bg-surface p-4"
            >
              <label
                htmlFor="complaint-desc"
                className="block text-xs font-semibold text-navy-900"
              >
                Describe the issue (sent to platform admin)
              </label>
              <textarea
                id="complaint-desc"
                rows={3}
                required
                value={complaintText}
                onChange={(event) => setComplaintText(event.target.value)}
                placeholder="Share what went wrong with this booking..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setComplaintOpen(false)}
                  className="cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200/60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-navy-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-navy-800"
                >
                  Submit report
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Progress & status history */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-5">
          <h2 className="text-base font-bold text-navy-900">Progress</h2>

          {isTerminalAlt ? (
            <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
              This booking ended with status{' '}
              <span className="font-semibold text-navy-900">{booking.status}</span>.
            </div>
          ) : (
            <ol className="mt-6 space-y-5">
              {LIFECYCLE_STEPS.map((step, index) => {
                const done = stepIndex >= index
                const isLast = index === LIFECYCLE_STEPS.length - 1
                return (
                  <li key={step.key} className="relative flex items-center gap-3.5">
                    {!isLast && (
                      <span
                        className={`absolute left-3.5 top-7 h-6 w-0.5 ${
                          stepIndex > index ? 'bg-brand-500' : 'bg-slate-200'
                        }`}
                      />
                    )}
                    <span
                      className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        done
                          ? 'bg-brand-500 text-white'
                          : 'border-2 border-slate-200 bg-white text-slate-400'
                      }`}
                    >
                      {done ? (
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : (
                        index + 1
                      )}
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        done ? 'text-navy-900' : 'text-slate-400'
                      }`}
                    >
                      {step.label}
                    </span>
                  </li>
                )
              })}
            </ol>
          )}

          {/* Status history log */}
          <div className="mt-7 border-t border-slate-100 pt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Status history
            </h3>
            <ul className="mt-3 space-y-2.5">
              {booking.statusHistory.map((entry, idx) => (
                <li key={idx} className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-navy-900">{entry.to_status}</span>
                  <span className="text-slate-400">{entry.changed_at}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
