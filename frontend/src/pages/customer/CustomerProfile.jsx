import { useState } from 'react'
import { useCustomer } from '../../context/CustomerContext'

export default function CustomerProfile() {
  const { user, updateProfile, updatePreferences } = useCustomer()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
  })

  const handleSave = (event) => {
    event.preventDefault()
    updateProfile(form)
    setEditing(false)
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
        Profile settings
      </h1>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* User details */}
        <form
          onSubmit={handleSave}
          className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-7"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy-900">Your details</h2>
            {editing ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setForm({
                      name: user.name,
                      email: user.email,
                      phone: user.phone,
                      address: user.address,
                    })
                    setEditing(false)
                  }}
                  className="cursor-pointer rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-brand-500 px-4 py-1.5 text-xs font-semibold text-white"
                >
                  Save
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="cursor-pointer rounded-full border border-slate-200 px-4 py-1.5 text-xs font-semibold text-navy-900 transition hover:bg-slate-50"
              >
                Edit profile
              </button>
            )}
          </div>

          <div className="mt-5 space-y-4">
            {[
              { key: 'name', label: 'Full name', type: 'text' },
              { key: 'email', label: 'Email', type: 'email' },
              { key: 'phone', label: 'Phone number', type: 'tel' },
              { key: 'address', label: 'Home address', type: 'text' },
            ].map((field) => (
              <div key={field.key}>
                <label
                  htmlFor={`profile-${field.key}`}
                  className="mb-1 block text-xs font-medium text-slate-500"
                >
                  {field.label}
                </label>
                <input
                  id={`profile-${field.key}`}
                  type={field.type}
                  disabled={!editing}
                  value={form[field.key]}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, [field.key]: event.target.value }))
                  }
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 outline-none transition ${
                    editing
                      ? 'border-slate-300 bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15'
                      : 'border-slate-100 bg-surface text-slate-700'
                  }`}
                />
              </div>
            ))}
          </div>
        </form>

        {/* Notification preferences */}
        <div className="h-fit rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-5">
          <h2 className="text-base font-bold text-navy-900">Notification preferences</h2>

          <ul className="mt-5 space-y-4">
            {[
              { key: 'bookingUpdates', label: 'Booking updates' },
              { key: 'visitReminders', label: 'Reminders before a visit' },
              { key: 'productNews', label: 'Product news' },
            ].map((pref) => {
              const enabled = user.preferences[pref.key]
              return (
                <li key={pref.key} className="flex items-center justify-between gap-4">
                  <span className="text-sm text-slate-700">{pref.label}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    onClick={() => updatePreferences(pref.key)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                      enabled ? 'bg-brand-500' : 'bg-slate-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow-xs transition-transform ${
                        enabled ? 'translate-x-5.5' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </div>
  )
}
