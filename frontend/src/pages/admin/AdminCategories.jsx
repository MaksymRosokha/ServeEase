import { useState } from 'react'
import StatusBadge from '../../components/dashboard/StatusBadge'
import ImageUploadField from '../../components/ui/ImageUploadField'
import TradeIconTile from '../../components/ui/TradeIconTile'
import { useAdmin } from '../../context/AdminContext'

const EMPTY_FORM = {
  name: '',
  description: '',
  image: '',
  imagePosition: 'object-center',
}

export default function AdminCategories() {
  const { categories, addCategory, updateCategory, toggleCategoryActive } = useAdmin()
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)

  const openCreate = () => {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setModalOpen(true)
  }

  const openEdit = (category) => {
    setEditingId(category.id)
    setForm({
      name: category.name,
      description: category.description,
      image: category.image || '',
      imagePosition: category.imagePosition || 'object-center',
    })
    setModalOpen(true)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.description.trim()) return
    if (editingId) {
      updateCategory(editingId, form)
    } else {
      addCategory(form)
    }
    setModalOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
            Service categories
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Hidden categories disappear from the public site.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="btn-brand-glow cursor-pointer rounded-md bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Add category
        </button>
      </div>

      <div className="space-y-3">
        {categories.length === 0 ? (
          <div className="surface-card p-12 text-center">
            <p className="text-sm font-semibold text-ink-900">No categories yet</p>
          </div>
        ) : (
          categories.map((category) => (
            <article
              key={category.id}
              className="flex flex-col gap-4 surface-card p-5 sm:flex-row sm:items-center"
            >
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                {category.image ? (
                  <img
                    src={category.image}
                    alt={category.name}
                    className={`h-full w-full object-cover ${category.imagePosition || 'object-center'}`}
                  />
                ) : (
                  <TradeIconTile type={category.iconType} />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-bold text-ink-900">{category.name}</h2>
                <p className="mt-0.5 text-xs text-slate-500">{category.description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:shrink-0">
                <span className="text-xs text-slate-500">
                  {category.serviceCount}{' '}
                  {category.serviceCount === 1 ? 'service' : 'services'}
                </span>
                <StatusBadge status={category.is_active ? 'ACTIVE' : 'HIDDEN'} />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(category)}
                    className="cursor-pointer rounded-md border border-slate-200 px-4 py-1.5 text-xs font-semibold text-ink-900 transition hover:bg-slate-50"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCategoryActive(category.id)}
                    className="cursor-pointer rounded-md border border-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    {category.is_active ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </div>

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
              {editingId ? 'Edit category' : 'Add category'}
            </h3>

            <ImageUploadField
              id="category-image"
              label="Category photo"
              value={form.image}
              onChange={(image) =>
                setForm((prev) => ({ ...prev, image, imagePosition: 'object-center' }))
              }
              hint="Optional. Without a photo, the trade icon is shown."
            />

            <div>
              <label htmlFor="category-name" className="mb-1 block text-xs font-semibold text-ink-900">
                Name
              </label>
              <input
                id="category-name"
                type="text"
                required
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                placeholder="e.g. Moving help"
                className="w-full rounded-md border border-ink-900/15 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label htmlFor="category-description" className="mb-1 block text-xs font-semibold text-ink-900">
                Description
              </label>
              <textarea
                id="category-description"
                rows={3}
                required
                value={form.description}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, description: event.target.value }))
                }
                placeholder="Short summary shown on the public site."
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
                {editingId ? 'Save changes' : 'Create category'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
