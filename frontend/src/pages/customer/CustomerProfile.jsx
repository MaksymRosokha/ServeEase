import { useEffect, useRef, useState } from 'react'
import ImageUploadField from '../../components/ui/ImageUploadField'
import { useAuth } from '../../context/AuthContext'
import { useCustomer } from '../../context/CustomerContext'

function buildForm(user) {
  return {
    name: user.name || '',
    email: user.email || '',
    phone: user.phone || '',
    address: user.address || '',
    avatarUrl: user.photo || '',
    avatarFile: null,
    avatarPreview: '',
  }
}

function getApiErrorMessage(error) {
  if (!error?.response) {
    return 'Unable to reach the server. Make sure the backend is running.'
  }

  const data = error.response.data

  if (typeof data?.error === 'string') {
    return data.error
  }

  if (data && typeof data === 'object') {
    const messages = Object.values(data).filter((value) => typeof value === 'string')
    if (messages.length > 0) {
      return messages.join(' ')
    }
  }

  return 'Could not update your profile. Please try again.'
}

export default function CustomerProfile() {
  const { user, updateProfile } = useCustomer()
  const {
    user: authUser,
    updateProfile: updateAuthProfile,
    uploadAvatar,
  } = useAuth()
  const isBackendProfile = authUser?.role === 'CUSTOMER'

  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const [form, setForm] = useState(() => buildForm(user))
  const avatarPreviewRef = useRef('')

  useEffect(
    () => () => {
      if (avatarPreviewRef.current) {
        URL.revokeObjectURL(avatarPreviewRef.current)
      }
    },
    []
  )

  const clearAvatarPreview = () => {
    if (avatarPreviewRef.current) {
      URL.revokeObjectURL(avatarPreviewRef.current)
      avatarPreviewRef.current = ''
    }
  }

  const visible = editing
    ? {
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        photo: form.avatarPreview || form.avatarUrl,
      }
    : {
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        photo: user.photo || '',
      }

  const handleStartEdit = () => {
    clearAvatarPreview()
    setFeedback(null)
    setForm(buildForm(user))
    setEditing(true)
  }

  const handlePhotoChange = (value) => {
    if (!isBackendProfile) {
      setForm((prev) => ({ ...prev, avatarUrl: value }))
      return
    }

    clearAvatarPreview()

    if (value instanceof File) {
      const previewUrl = URL.createObjectURL(value)
      avatarPreviewRef.current = previewUrl
      setForm((prev) => ({
        ...prev,
        avatarFile: value,
        avatarPreview: previewUrl,
      }))
      return
    }

    setForm((prev) => ({
      ...prev,
      avatarFile: null,
      avatarPreview: '',
      avatarUrl: '',
    }))
  }

  const handleSave = async (event) => {
    event.preventDefault()
    setFeedback(null)

    if (!isBackendProfile) {
      updateProfile({
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        photo: form.avatarUrl,
      })
      setEditing(false)
      return
    }

    setSaving(true)

    try {
      const payload = {
        fullName: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      }

      if (form.avatarFile) {
        payload.avatarUrl = await uploadAvatar(form.avatarFile)
      } else if (form.avatarUrl !== (user.photo || '')) {
        payload.avatarUrl = form.avatarUrl
      }

      await updateAuthProfile(payload)
      clearAvatarPreview()
      setEditing(false)
      setFeedback({ type: 'success', message: 'Profile updated.' })
    } catch (error) {
      setFeedback({ type: 'error', message: getApiErrorMessage(error) })
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    clearAvatarPreview()
    setFeedback(null)
    setForm(buildForm(user))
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
                disabled={saving}
                className="cursor-pointer rounded-md border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="cursor-pointer rounded-md bg-brand-500 px-4 py-1.5 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleStartEdit}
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
            value={visible.photo}
            onChange={handlePhotoChange}
            disabled={!editing || saving}
            returnFile={isBackendProfile}
            previewClassName="aspect-square w-28"
            hint={
              editing
                ? 'Shown in your account header. JPG, PNG or WebP, up to 2 MB.'
                : 'Click Edit profile to change your photo.'
            }
          />

          {[
            { key: 'name', label: 'Full name', type: 'text' },
            { key: 'email', label: 'Email', type: 'email', readOnly: true },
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
                disabled={!editing || saving}
                readOnly={field.readOnly}
                required={field.key === 'name'}
                minLength={field.key === 'name' ? 3 : undefined}
                maxLength={field.key === 'name' || field.key === 'address' ? 160 : undefined}
                title={field.readOnly ? 'Email cannot be changed' : undefined}
                value={visible[field.key]}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, [field.key]: event.target.value }))
                }
                className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink-900 outline-none transition ${
                  editing && !field.readOnly
                    ? 'border-slate-300 bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15'
                    : 'border-slate-100 bg-surface text-slate-700'
                } ${field.readOnly ? 'cursor-not-allowed' : ''}`}
              />
            </div>
          ))}

          {feedback && (
            <p
              role="status"
              className={`rounded-md border px-3.5 py-2.5 text-xs font-medium ${
                feedback.type === 'error'
                  ? 'border-rose-200 bg-rose-50 text-rose-700'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-700'
              }`}
            >
              {feedback.message}
            </p>
          )}
        </div>
      </form>
    </div>
  )
}
