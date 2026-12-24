import { useState } from 'react'
import ImageUploadField from '../../components/ui/ImageUploadField'
import { useCustomer } from '../../context/CustomerContext'

export default function CustomerProfile() {
  const { user, updateProfile } = useCustomer()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    photo: user.photo || '',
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
      address: user.address,
      photo: user.photo || '',
    })
    setEditing(false)
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
        Profile settings
      </h1>

      {/* User details */}
      <form onSubmit={handleSave} className="surface-card p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-ink-900">Your details</h2>
            {editing ? (
              <div className="flex items-center gap-2">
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
                className="cursor-pointer rounded-md border border-slate-200 px-4 py-1.5 text-xs font-semibold text-ink-900 transition hover:bg-slate-50"
              >
                Edit profile
              </button>
            )}
          </div>

          <div className="mt-5 space-y-4">
            <ImageUploadField
              id="customer-photo"
              label="Profile photo"
              value={form.photo}
              onChange={(photo) => setForm((prev) => ({ ...prev, photo }))}
              disabled={!editing}
              previewClassName="aspect-square w-28"
              hint={editing ? 'Shown in your account header. JPG, PNG or WebP, up to 2 MB.' : 'Click Edit profile to change your photo.'}
            />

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
                  className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink-900 outline-none transition ${
                    editing
                      ? 'border-slate-300 bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15'
                      : 'border-slate-100 bg-surface text-slate-700'
                  }`}
                />
              </div>
            ))}
          </div>
      </form>
    </div>
  )
}
