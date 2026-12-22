import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import FilterBar from '../../components/dashboard/FilterBar'
import StatusBadge from '../../components/dashboard/StatusBadge'
import { useAdmin } from '../../context/AdminContext'

const PROVIDER_TABS = [
  { value: 'ALL', label: 'All' },
  { value: 'APPROVED', label: 'Approved' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'SUSPENDED', label: 'Suspended' },
]

function providerStatus(provider) {
  if (provider.approval_status === 'PENDING') return 'PENDING'
  if (provider.approval_status === 'REJECTED') return 'REJECTED'
  if (!provider.is_active) return 'SUSPENDED'
  return 'APPROVED'
}

export default function AdminProviders() {
  const { providers, toggleProviderActive } = useAdmin()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return providers
      .filter((provider) => {
        const status = providerStatus(provider)
        return statusFilter === 'ALL' || status === statusFilter
      })
      .filter(
        (provider) =>
          !q ||
          `${provider.name} ${provider.specialty} ${provider.area}`.toLowerCase().includes(q)
      )
  }, [providers, search, statusFilter])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          Providers
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Suspended providers are hidden from customers.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs">
        <FilterBar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search providers..."
          tabs={PROVIDER_TABS}
          activeTab={statusFilter}
          onTabChange={setStatusFilter}
        />

        {filtered.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm font-semibold text-navy-900">No providers match this filter</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-surface/60 text-xs font-semibold text-slate-500">
                <tr>
                  <th className="px-6 py-3.5">Provider</th>
                  <th className="px-6 py-3.5">Area</th>
                  <th className="px-6 py-3.5">Rating</th>
                  <th className="px-6 py-3.5">Jobs</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((provider) => {
                  const status = providerStatus(provider)
                  return (
                    <tr key={provider.id} className="transition-colors hover:bg-slate-50/70">
                      <td className="px-6 py-4">
                        <p className="font-bold text-navy-900">{provider.name}</p>
                        <p className="mt-0.5 text-xs text-slate-500">{provider.specialty}</p>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                        {provider.area}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 font-semibold text-navy-900">
                        {provider.rating > 0 ? provider.rating.toFixed(1) : '—'}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                        {provider.jobs}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <StatusBadge status={status} />
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right">
                        {status === 'PENDING' && (
                          <Link
                            to="/admin/approvals"
                            className="inline-flex rounded-full border border-slate-200 px-4 py-1.5 text-xs font-semibold text-navy-900 transition hover:bg-slate-50"
                          >
                            Review
                          </Link>
                        )}
                        {(status === 'APPROVED' || status === 'SUSPENDED') && (
                          <button
                            type="button"
                            onClick={() => toggleProviderActive(provider.id)}
                            className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                              status === 'APPROVED'
                                ? 'border-rose-200 text-rose-600 hover:bg-rose-50'
                                : 'border-slate-200 text-navy-900 hover:bg-slate-50'
                            }`}
                          >
                            {status === 'APPROVED' ? 'Suspend' : 'Reactivate'}
                          </button>
                        )}
                        {status === 'REJECTED' && (
                          <span className="text-xs text-slate-400">Not eligible</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
