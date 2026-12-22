import { useMemo, useState } from 'react'
import AreaChart from '../../components/dashboard/AreaChart'
import { useAdmin } from '../../context/AdminContext'
import { ADMIN_MONTHLY_STATS } from '../../data/mockData'

const STATUS_MIX = [
  { value: 'REQUESTED', label: 'Requested' },
  { value: 'ACCEPTED', label: 'Accepted' },
  { value: 'IN_PROGRESS', label: 'In progress' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'CANCELLED', label: 'Cancelled' },
  { value: 'REJECTED', label: 'Rejected' },
]

function specialtyToCategory(specialty) {
  const value = specialty.toLowerCase()
  if (value.includes('electric')) return 'Electrical'
  if (value.includes('plumb')) return 'Plumbing'
  if (value.includes('clean')) return 'Home cleaning'
  if (value.includes('appliance')) return 'Appliance repair'
  if (value.includes('paint')) return 'Painting'
  if (value.includes('garden')) return 'Garden care'
  return null
}

export default function AdminStatistics() {
  const { bookings, categories, providers } = useAdmin()
  const [range, setRange] = useState(6)
  const [exported, setExported] = useState(false)

  const rangeStats = useMemo(
    () => ADMIN_MONTHLY_STATS.slice(-range),
    [range]
  )

  const bookingChartData = rangeStats.map((item) => ({
    label: item.month,
    value: item.bookings,
  }))

  const maxBookings = Math.ceil(
    Math.max(...rangeStats.map((item) => item.bookings), 1) / 250
  ) * 250
  const maxGbv = Math.max(...rangeStats.map((item) => item.gbv), 1)

  const statusCounts = STATUS_MIX.map((status) => ({
    ...status,
    count: bookings.filter((booking) => booking.status === status.value).length,
  }))
  const maxStatusCount = Math.max(...statusCounts.map((item) => item.count), 1)

  const providersByTrade = categories.map((category) => ({
    name: category.name,
    count: providers.filter(
      (provider) =>
        provider.approval_status === 'APPROVED' &&
        provider.is_active &&
        specialtyToCategory(provider.specialty) === category.name
    ).length,
  }))
  const maxTradeCount = Math.max(...providersByTrade.map((item) => item.count), 1)

  const handleExport = () => {
    const header = ['Month', 'Bookings', 'Gross booking value (USD)']
    const rows = rangeStats.map((item) => [item.month, item.bookings, item.gbv])
    const csv = [header, ...rows]
      .map((row) =>
        row
          .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
          .join(',')
      )
      .join('\n')

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `serveease-statistics-${range}m.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    setExported(true)
    setTimeout(() => setExported(false), 2200)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            Platform statistics
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monthly series are sample data.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white p-1 shadow-xs ring-1 ring-slate-200/80">
            {[3, 6].map((months) => (
              <button
                key={months}
                type="button"
                onClick={() => setRange(months)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  range === months
                    ? 'bg-navy-900 text-white'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                {months} months
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-navy-900 shadow-xs transition hover:bg-slate-50"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 20h16" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {exported ? 'Exported' : 'Export CSV'}
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Bookings */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <h2 className="text-base font-bold text-navy-900">Bookings</h2>
          <div className="mt-5">
            <AreaChart
              data={bookingChartData}
              maxValue={maxBookings}
              formatTick={(value) => value.toLocaleString('en-US')}
              formatPoint={(value) => `${value.toLocaleString('en-US')} bookings`}
            />
          </div>
        </div>

        {/* Gross booking value */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <h2 className="text-base font-bold text-navy-900">Gross booking value</h2>
          <div className="mt-8 flex h-52 items-end gap-4 border-b border-slate-100 pb-3">
            {rangeStats.map((item) => {
              const heightPct = Math.max((item.gbv / maxGbv) * 100, 8)
              return (
                <div key={item.month} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-[11px] font-semibold text-slate-500">
                    ${(item.gbv / 1000).toFixed(0)}k
                  </span>
                  <div className="flex h-36 w-full items-end justify-center">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full max-w-10 rounded-t-xl bg-brand-500 transition-all"
                    />
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-2.5 flex gap-4">
            {rangeStats.map((item) => (
              <span
                key={item.month}
                className="flex-1 text-center text-xs font-medium text-slate-400"
              >
                {item.month}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Booking status mix */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <h2 className="text-base font-bold text-navy-900">Booking status mix</h2>
          <ul className="mt-5 space-y-3.5">
            {statusCounts.map((item) => (
              <li key={item.value}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">{item.label}</span>
                  <span className="font-bold text-navy-900">{item.count}</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    style={{
                      width: item.count > 0 ? `${Math.max((item.count / maxStatusCount) * 100, 10)}%` : '0%',
                    }}
                    className="h-full rounded-full bg-brand-500 transition-all"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Approved providers by trade */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <h2 className="text-base font-bold text-navy-900">Approved providers by trade</h2>
          <ul className="mt-5 space-y-3.5">
            {providersByTrade.map((item) => (
              <li key={item.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">{item.name}</span>
                  <span className="font-bold text-navy-900">{item.count}</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    style={{
                      width: item.count > 0 ? `${Math.max((item.count / maxTradeCount) * 100, 10)}%` : '0%',
                    }}
                    className="h-full rounded-full bg-brand-500 transition-all"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
