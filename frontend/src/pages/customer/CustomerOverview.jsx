import { Link } from 'react-router-dom'
import StatGrid from '../../components/dashboard/StatGrid'
import StatusBadge from '../../components/dashboard/StatusBadge'
import { useCustomer } from '../../context/CustomerContext'
import { heroElectrician, SPEND_LAST_SIX_MONTHS } from '../../data/mockData'

const LIFECYCLE_STEPS = [
  { key: 'REQUESTED', label: 'Requested' },
  { key: 'ACCEPTED', label: 'Accepted' },
  { key: 'IN_PROGRESS', label: 'In progress' },
  { key: 'COMPLETED', label: 'Completed' },
]

export default function CustomerOverview() {
  const { user, bookings, savedProviderIds } = useCustomer()

  const activeBookings = bookings.filter((b) =>
    ['REQUESTED', 'ACCEPTED', 'IN_PROGRESS'].includes(b.status)
  )
  const completedBookings = bookings.filter((b) => b.status === 'COMPLETED')
  const totalSpent = completedBookings.reduce((sum, b) => sum + b.amount, 0)
  const featured = activeBookings[0]
  const firstName = user.name.split(' ')[0]

  const stats = [
    { label: 'Upcoming visits', value: activeBookings.length, dark: true },
    { label: 'Completed', value: completedBookings.length },
    { label: 'Spent on completed visits', value: `$${totalSpent}` },
    { label: 'Saved professionals', value: savedProviderIds.length },
  ]

  const maxSpend = Math.max(...SPEND_LAST_SIX_MONTHS.map((m) => m.amount), 180)
  const currentStepIndex = featured
    ? LIFECYCLE_STEPS.findIndex((s) => s.key === featured.status)
    : -1

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            Good to see you, {firstName}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here&apos;s what&apos;s happening at home.
          </p>
        </div>
        <Link
          to="/customer/browse"
          className="btn-brand-glow inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Book a service
          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 10h12m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>

      {/* Featured active booking banner */}
      {featured ? (
        <div className="grid overflow-hidden rounded-3xl bg-navy-950 text-white shadow-md md:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
            <div>
              <StatusBadge status={featured.status} dark />
              <h2 className="mt-5 text-2xl font-extrabold tracking-tight sm:text-3xl">
                {featured.serviceTitle}
              </h2>
              <p className="mt-1.5 text-sm text-slate-300">
                {featured.provider}, {featured.date} at {featured.time}
              </p>
            </div>
            <div className="mt-6">
              <Link
                to={`/customer/bookings/${featured.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-slate-100"
              >
                Track booking
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 10h12m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
          <div className="relative h-52 md:col-span-5 md:h-auto">
            <img
              src={featured.image || heroElectrician}
              alt={featured.serviceTitle}
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 text-center">
          <h2 className="text-lg font-bold text-navy-900">No upcoming visits</h2>
          <p className="mt-1 text-sm text-slate-500">
            Browse verified local services to book your next visit.
          </p>
          <Link
            to="/customer/browse"
            className="mt-4 inline-flex rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Browse services
          </Link>
        </div>
      )}

      {/* KPI Strip */}
      <StatGrid stats={stats} />

      {/* Bottom 2-column row */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Spend bar chart */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-navy-900">
              Home care spend, last six months
            </h3>
            <span className="text-xs text-slate-400">Sample USD figures</span>
          </div>

          <div className="mt-8 flex h-44 items-end gap-4 border-b border-slate-100 pb-3">
            {SPEND_LAST_SIX_MONTHS.map((item) => {
              const heightPct = item.amount > 0 ? Math.max((item.amount / maxSpend) * 100, 12) : 4
              return (
                <div key={item.month} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-[11px] font-semibold text-slate-500">
                    {item.amount > 0 ? `$${item.amount}` : ''}
                  </span>
                  <div className="flex h-32 w-full items-end justify-center">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full max-w-10 rounded-t-xl transition-all ${
                        item.amount > 0 ? 'bg-brand-500' : 'bg-slate-100'
                      }`}
                    />
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-2.5 flex gap-4">
            {SPEND_LAST_SIX_MONTHS.map((item) => (
              <span
                key={item.month}
                className="flex-1 text-center text-xs font-medium text-slate-400"
              >
                {item.month}
              </span>
            ))}
          </div>
        </div>

        {/* Next visit progress */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-navy-900">Next visit progress</h3>
            {featured && (
              <Link
                to={`/customer/bookings/${featured.id}`}
                className="text-xs font-semibold text-brand-500 hover:underline"
              >
                {featured.id}
              </Link>
            )}
          </div>

          <ol className="mt-6 space-y-5">
            {LIFECYCLE_STEPS.map((step, index) => {
              const done = currentStepIndex >= index
              const isLast = index === LIFECYCLE_STEPS.length - 1
              return (
                <li key={step.key} className="relative flex items-center gap-3.5">
                  {!isLast && (
                    <span
                      className={`absolute left-3.5 top-7 h-6 w-0.5 ${
                        currentStepIndex > index ? 'bg-brand-500' : 'bg-slate-200'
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
        </div>
      </div>
    </div>
  )
}
