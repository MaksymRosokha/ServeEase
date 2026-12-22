import { useMemo, useState } from 'react'
import FilterBar from '../../components/dashboard/FilterBar'
import StatusBadge from '../../components/dashboard/StatusBadge'
import { useAdmin } from '../../context/AdminContext'

const CUSTOMER_TABS = [
  { value: 'ALL', label: 'All' },
  { value: 'ACTIVE', label: 'Active' },
  { value: 'SUSPENDED', label: 'Suspended' },
]

export default function AdminCustomers() {
  const { customers, toggleCustomerActive } = useAdmin()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return customers
      .filter((customer) => {
        const status = customer.is_active ? 'ACTIVE' : 'SUSPENDED'
        return statusFilter === 'ALL' || status === statusFilter
      })
      .filter(
        (customer) =>
          !q ||
          `${customer.name} ${customer.email} ${customer.area}`.toLowerCase().includes(q)
      )
  }, [customers, search, statusFilter])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          Customers
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          {customers.length} sample accounts. Suspended customers cannot sign in or book.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs">
        <FilterBar
          searchValue={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search customers..."
          tabs={CUSTOMER_TABS}
          activeTab={statusFilter}
          onTabChange={setStatusFilter}
        />

        {filtered.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm font-semibold text-navy-900">No customers match this filter</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-surface/60 text-xs font-semibold text-slate-500">
                <tr>
                  <th className="px-6 py-3.5">Customer</th>
                  <th className="px-6 py-3.5">Area</th>
                  <th className="px-6 py-3.5">Bookings</th>
                  <th className="px-6 py-3.5">Joined</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((customer) => (
                  <tr key={customer.id} className="transition-colors hover:bg-slate-50/70">
                    <td className="px-6 py-4">
                      <p className="font-bold text-navy-900">{customer.name}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{customer.email}</p>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                      {customer.area}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                      {customer.bookings}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                      {customer.joined}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <StatusBadge status={customer.is_active ? 'ACTIVE' : 'SUSPENDED'} />
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => toggleCustomerActive(customer.id)}
                        className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                          customer.is_active
                            ? 'border-rose-200 text-rose-600 hover:bg-rose-50'
                            : 'border-slate-200 text-navy-900 hover:bg-slate-50'
                        }`}
                      >
                        {customer.is_active ? 'Suspend' : 'Reactivate'}
                      </button>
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
