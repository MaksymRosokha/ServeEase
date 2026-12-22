import { Link } from 'react-router-dom'
import StatGrid from '../../components/dashboard/StatGrid'
import { useProvider } from '../../context/ProviderContext'
import { PROVIDER_EARNINGS_SERIES } from '../../data/mockData'

export default function ProviderOverview() {
  const { user, requests, reviews, acceptRequest, declineRequest } = useProvider()

  const pending = requests.filter((r) => r.status === 'REQUESTED')
  const upcoming = requests.filter((r) => ['ACCEPTED', 'IN_PROGRESS'].includes(r.status))
  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : user.rating_avg

  const stats = [
    { label: 'Earnings this month', value: '$3,920', note: 'Sample figure', dark: true },
    { label: 'New requests', value: pending.length },
    { label: 'Upcoming visits', value: upcoming.length },
    { label: 'Average rating', value: avgRating },
  ]

  const maxEarnings = Math.max(...PROVIDER_EARNINGS_SERIES.map((e) => e.amount))
  const firstName = user.name.split(' ')[0]

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            Your day, {firstName}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Requests, visits and earnings in one view.
          </p>
        </div>
        <Link
          to="/provider/services"
          className="btn-brand-glow inline-flex items-center justify-center rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Add service
        </Link>
      </div>

      <StatGrid stats={stats} />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Monthly earnings chart */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-900">Monthly earnings</h2>
            <span className="text-xs text-slate-400">USD · last 6 months</span>
          </div>

          <div className="mt-8 flex h-48 items-end gap-4 border-b border-slate-100 pb-3">
            {PROVIDER_EARNINGS_SERIES.map((item) => {
              const heightPct = Math.round((item.amount / maxEarnings) * 100)
              return (
                <div key={item.month} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-[11px] font-semibold text-slate-500">
                    ${(item.amount / 1000).toFixed(1)}k
                  </span>
                  <div className="flex h-36 w-full items-end justify-center">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full max-w-10 rounded-t-xl bg-gradient-to-t from-brand-500 to-cyan-accent/80 transition-all"
                    />
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-2.5 flex gap-4">
            {PROVIDER_EARNINGS_SERIES.map((item) => (
              <span
                key={item.month}
                className="flex-1 text-center text-xs font-medium text-slate-400"
              >
                {item.month}
              </span>
            ))}
          </div>
        </div>

        {/* Waiting for your answer */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-900">Waiting for your answer</h2>
            <Link
              to="/provider/requests"
              className="text-xs font-semibold text-brand-500 hover:underline"
            >
              All requests
            </Link>
          </div>

          {pending.length === 0 ? (
            <p className="mt-6 text-sm text-slate-500">No pending requests right now.</p>
          ) : (
            <ul className="mt-5 space-y-4">
              {pending.map((req) => (
                <li
                  key={req.id}
                  className="rounded-2xl border border-slate-100 bg-surface/60 p-4"
                >
                  <p className="text-sm font-bold text-navy-900">{req.serviceTitle}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {req.customer}, {req.date} at {req.time}
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => acceptRequest(req.id)}
                      className="btn-brand-glow cursor-pointer rounded-full bg-brand-500 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-600"
                    >
                      Accept
                    </button>
                    <button
                      type="button"
                      onClick={() => declineRequest(req.id)}
                      className="cursor-pointer rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      Decline
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
