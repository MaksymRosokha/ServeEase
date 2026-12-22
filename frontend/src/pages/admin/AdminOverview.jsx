import { Link } from 'react-router-dom'
import AreaChart from '../../components/dashboard/AreaChart'
import StatGrid from '../../components/dashboard/StatGrid'
import StatusBadge from '../../components/dashboard/StatusBadge'
import TradeIconTile from '../../components/ui/TradeIconTile'
import { useAdmin } from '../../context/AdminContext'
import { ADMIN_MONTHLY_STATS } from '../../data/mockData'

const ACTIVE_BOOKING_STATUSES = ['REQUESTED', 'ACCEPTED', 'IN_PROGRESS']

export default function AdminOverview() {
  const { approvals, categories, bookings, complaints } = useAdmin()

  const currentMonth = ADMIN_MONTHLY_STATS[ADMIN_MONTHLY_STATS.length - 1]
  const previousMonth = ADMIN_MONTHLY_STATS[ADMIN_MONTHLY_STATS.length - 2]
  const growthPct = previousMonth
    ? Math.round(((currentMonth.bookings - previousMonth.bookings) / previousMonth.bookings) * 100)
    : 0

  const openComplaints = complaints.filter((item) => item.status !== 'RESOLVED')
  const awaitingReview = complaints.filter(
    (item) => item.status === 'OPEN' || item.status === 'INVESTIGATING'
  )

  const stats = [
    {
      label: 'Bookings this month',
      value: currentMonth.bookings.toLocaleString('en-US'),
      note: `${growthPct >= 0 ? '+' : ''}${growthPct}% up on ${previousMonth?.month || 'last month'}`,
      dark: true,
    },
    {
      label: 'Gross booking value',
      value: `$${currentMonth.gbv.toLocaleString('en-US')}`,
      note: 'Sample USD figures',
    },
    {
      label: 'Awaiting approval',
      value: approvals.length,
      note: 'Providers pending review',
    },
    {
      label: 'Open complaints',
      value: awaitingReview.length,
      note: 'Open or investigating',
    },
  ]

  const chartData = ADMIN_MONTHLY_STATS.map((item) => ({
    label: item.month,
    value: item.bookings,
  }))

  const liveByTrade = categories.map((category) => ({
    name: category.name,
    count: bookings.filter(
      (booking) =>
        booking.category === category.name &&
        ACTIVE_BOOKING_STATUSES.includes(booking.status)
    ).length,
  }))
  const maxLive = Math.max(...liveByTrade.map((item) => item.count), 1)

  const pendingApprovals = approvals.slice(0, 3)
  const highlightedComplaints = openComplaints.slice(0, 3)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          Platform overview
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Bookings, approvals and complaints in one place.
        </p>
      </div>

      <StatGrid stats={stats} />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Bookings per month */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-900">Bookings per month</h2>
            <span className="text-xs text-slate-400">Sample data</span>
          </div>
          <div className="mt-5">
            <AreaChart
              data={chartData}
              maxValue={1000}
              formatTick={(value) => value.toLocaleString('en-US')}
              formatPoint={(value) => `${value.toLocaleString('en-US')} bookings`}
            />
          </div>
        </div>

        {/* Live bookings by trade */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-5">
          <h2 className="text-base font-bold text-navy-900">Live bookings by trade</h2>
          <ul className="mt-6 space-y-4">
            {liveByTrade.map((item) => (
              <li key={item.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">{item.name}</span>
                  <span className="font-bold text-navy-900">{item.count}</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    style={{
                      width: item.count > 0 ? `${Math.max((item.count / maxLive) * 100, 10)}%` : '0%',
                    }}
                    className="h-full rounded-full bg-brand-500 transition-all"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Needs approval */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-900">Needs approval</h2>
            <Link
              to="/admin/approvals"
              className="text-xs font-semibold text-brand-500 hover:underline"
            >
              Review all
            </Link>
          </div>

          {pendingApprovals.length === 0 ? (
            <p className="mt-6 text-sm text-slate-500">No providers waiting for approval.</p>
          ) : (
            <ul className="mt-5 divide-y divide-slate-100">
              {pendingApprovals.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className={`h-full w-full object-cover ${item.imagePosition || 'object-center'}`}
                        />
                      ) : (
                        <TradeIconTile type={item.trade === 'Home cleaning' ? 'plumbing' : 'painting'} />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-navy-900">{item.name}</p>
                      <p className="truncate text-xs text-slate-500">
                        {item.trade} · {item.area}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status="PENDING" />
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Open complaints */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-900">Open complaints</h2>
            <Link
              to="/admin/complaints"
              className="text-xs font-semibold text-brand-500 hover:underline"
            >
              Manage
            </Link>
          </div>

          {highlightedComplaints.length === 0 ? (
            <p className="mt-6 text-sm text-slate-500">No open complaints right now.</p>
          ) : (
            <ul className="mt-5 divide-y divide-slate-100">
              {highlightedComplaints.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-navy-900">{item.title}</p>
                    <p className="truncate text-xs text-slate-500">
                      {item.id} · {item.customer}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <StatusBadge status={item.priority} />
                    <StatusBadge status={item.status} />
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
