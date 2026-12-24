import { useState } from 'react'
import StatusBadge from '../../components/dashboard/StatusBadge'
import ImageUploadField from '../../components/ui/ImageUploadField'
import TradeIconTile from '../../components/ui/TradeIconTile'
import { useProvider } from '../../context/ProviderContext'
import { CATEGORIES } from '../../data/mockData'

const EMPTY_FORM = {
  title: '',
  category: 'Electrical',
  price: '',
  duration_min: 60,
  description: '',
  image: '',
  imagePosition: 'object-center',
}

export default function ProviderServices() {
  const {
    services,
    addService,
    updateService,
    toggleServiceActive,
    deleteService,
  } = useProvider()

  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)

  const openCreate = () => {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setModalOpen(true)
  }

  const openEdit = (svc) => {
    setEditingId(svc.id)
    setForm({
      title: svc.title,
      category: svc.category,
      price: svc.price,
      duration_min: svc.duration_min,
      description: svc.description,
      image: svc.image || '',
      imagePosition: svc.imagePosition || 'object-center',
    })
    setModalOpen(true)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (editingId) {
      updateService(editingId, form)
    } else {
      addService(form)
    }
    setModalOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
            My services
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            What customers can book from you.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="btn-brand-glow cursor-pointer rounded-md bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Add service
        </button>
      </div>

      <div className="space-y-4">
        {services.length === 0 ? (
          <div className="surface-card p-12 text-center">
            <p className="text-sm font-semibold text-ink-900">No services listed yet</p>
          </div>
        ) : (
          services.map((service) => (
            <article
              key={service.id}
              className="flex flex-col gap-5 surface-card p-5 sm:flex-row sm:items-center"
            >
              <div className="h-32 w-full shrink-0 overflow-hidden rounded-lg bg-slate-100 sm:h-28 sm:w-40">
                {service.image ? (
                  <img
                    src={service.image}
                    alt={service.title}
                    className={`h-full w-full object-cover ${service.imagePosition || 'object-center'}`}
                  />
                ) : (
                  <TradeIconTile type={service.iconType} />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-base font-bold text-ink-900">{service.title}</h2>
                  <StatusBadge status={service.is_active ? 'ACTIVE' : 'PAUSED'} />
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-500">
                  {service.description}
                </p>
                <p className="mt-2 text-sm font-bold text-ink-900">
                  ${service.price},{' '}
                  <span className="font-normal text-slate-500">
                    {service.duration_min} min · {service.category}
                  </span>
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(service)}
                    className="cursor-pointer rounded-md bg-ink-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-ink-800"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleServiceActive(service.id)}
                    className="cursor-pointer rounded-md border border-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    {service.is_active ? 'Pause' : 'Activate'}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteService(service.id)}
                    className="cursor-pointer rounded-md border border-rose-200 px-4 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Add / Edit modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalOpen(false)}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md space-y-4 rounded-lg border border-ink-900/15 bg-white p-6 shadow-2xl"
          >
            <h3 className="text-lg font-bold text-ink-900">
              {editingId ? 'Edit service' : 'Add service'}
            </h3>

            <ImageUploadField
              id="service-image"
              label="Service photo"
              value={form.image}
              onChange={(image) =>
                setForm((prev) => ({ ...prev, image, imagePosition: 'object-center' }))
              }
              hint="Optional. Without a photo, the category icon is shown."
            />

            <div>
              <label className="mb-1 block text-xs font-semibold text-ink-900">Title</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="e.g. Circuit breaker replacement"
                className="w-full rounded-md border border-ink-900/15 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink-900">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                  className="w-full rounded-md border border-ink-900/15 px-3 py-2.5 text-sm outline-none focus:border-brand-500"
                >
                  {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink-900">Price ($)</label>
                <input
                  type="number"
                  min={1}
                  required
                  value={form.price}
                  onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
                  className="w-full rounded-md border border-ink-900/15 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-ink-900">
                Duration (minutes)
              </label>
              <input
                type="number"
                min={15}
                step={15}
                required
                value={form.duration_min}
                onChange={(e) => setForm((p) => ({ ...p, duration_min: e.target.value }))}
                className="w-full rounded-md border border-ink-900/15 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-ink-900">Description</label>
              <textarea
                rows={3}
                required
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                className="w-full rounded-md border border-ink-900/15 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
            </div>

            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex-1 cursor-pointer rounded-md border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-brand-glow flex-1 cursor-pointer rounded-md bg-brand-500 px-4 py-2.5 text-xs font-semibold text-white"
              >
                {editingId ? 'Save changes' : 'Create service'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
