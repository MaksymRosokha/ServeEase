import { useState } from 'react'
import StatusBadge from '../../components/dashboard/StatusBadge'
import ImageUploadField from '../../components/ui/ImageUploadField'
import { useProvider } from '../../context/ProviderContext'

export default function ProviderProfile() {
  const { user, updateProfile } = useProvider()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    service_area: user.service_area,
    photo: user.photo || '',
    bio: user.bio,
  })

  const handleSave = (event) => {
    event.preventDefault()
    updateProfile(form)
    setEditing(false)
  }

  const handleCancel = () => {
    setForm({
      name: user.name,
      email: user.email,
      phone: user.phone,
      service_area: user.service_area,
      photo: user.photo || '',
      bio: user.bio,
    })
    setEditing(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
          Profile settings
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSave}
          className="surface-card p-6 lg:col-span-7"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-ink-900">Your details</h2>
            {editing ? (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="cursor-pointer rounded-md border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded-md bg-brand-500 px-4 py-1.5 text-xs font-semibold text-white"
                >
                  Save
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="cursor-pointer rounded-md border border-slate-200 px-4 py-1.5 text-xs font-semibold text-ink-900 hover:bg-slate-50"
              >
                Edit profile
              </button>
            )}
          </div>

          <div className="mt-5 space-y-4">
            <ImageUploadField
              id="provider-photo"
              label="Profile photo"
              value={form.photo}
              onChange={(photo) => setForm((prev) => ({ ...prev, photo }))}
              disabled={!editing}
              previewClassName="aspect-square w-28"
              hint={editing ? 'Shown on your public provider card. JPG, PNG or WebP, up to 2 MB.' : 'Click Edit profile to change your photo.'}
            />

            {[
              { key: 'name', label: 'Full name', type: 'text' },
              { key: 'email', label: 'Email', type: 'email', readOnly: true },
              { key: 'phone', label: 'Phone number', type: 'tel' },
              { key: 'service_area', label: 'Service area', type: 'text' },
            ].map((field) => (
              <div key={field.key}>
                <label className="mb-1 block text-xs font-medium text-slate-500">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  disabled={!editing}
                  readOnly={field.readOnly}
                  title={field.readOnly ? 'Email cannot be changed' : undefined}
                  value={form[field.key]}
                  onChange={(e) => setForm((p) => ({ ...p, [field.key]: e.target.value }))}
                  className={`w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition ${
                    editing && !field.readOnly
                      ? 'border-slate-300 bg-white focus:border-brand-500'
                      : 'border-slate-100 bg-surface text-slate-700'
                  } ${field.readOnly ? 'cursor-not-allowed' : ''}`}
                />
              </div>
            ))}
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">About</label>
              <textarea
                rows={3}
                disabled={!editing}
                value={form.bio}
                onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
                className={`w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition ${
                  editing
                    ? 'border-slate-300 bg-white focus:border-brand-500'
                    : 'border-slate-100 bg-surface text-slate-700'
                }`}
              />
            </div>
          </div>
        </form>

        <div className="space-y-6 lg:col-span-5">
          <div className="surface-card p-6">
            <h2 className="text-base font-bold text-ink-900">Verification</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {['Identity document', 'Trade certificate'].map((doc) => (
                <li key={doc} className="flex items-center justify-between">
                  <span className="text-slate-600">{doc}</span>
                  <StatusBadge status={user.approval_status} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
