import { useMemo, useState } from 'react'
import StatusBadge from '../../components/dashboard/StatusBadge'
import { useAdmin } from '../../context/AdminContext'

const COMPLAINT_TABS = [
  { value: 'ALL', label: 'All' },
  { value: 'OPEN', label: 'Open' },
  { value: 'INVESTIGATING', label: 'Investigating' },
  { value: 'RESOLVED', label: 'Resolved' },
]

export default function AdminComplaints() {
  const { complaints, updateComplaint } = useAdmin()
  const [filter, setFilter] = useState('ALL')
  const [selectedId, setSelectedId] = useState(null)
  const [note, setNote] = useState('')

  const filtered = useMemo(
    () =>
      complaints.filter(
        (complaint) => filter === 'ALL' || complaint.status === filter
      ),
    [complaints, filter]
  )

  const selected = complaints.find((complaint) => complaint.id === selectedId) || null

  const openComplaint = (complaint) => {
    setSelectedId(complaint.id)
    setNote(complaint.admin_note || '')
  }

  const changeStatus = (status) => {
    if (!selected) return
    updateComplaint(selected.id, {
      status,
      admin_note: note.trim(),
    })
    setSelectedId(null)
    setNote('')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            Complaints
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Review complaints, add an internal note and track resolution.
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full bg-white p-1 shadow-xs ring-1 ring-slate-200/80">
          {COMPLAINT_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setFilter(tab.value)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                filter === tab.value
                  ? 'bg-navy-900 text-white'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-12 text-center shadow-xs">
          <p className="text-sm font-semibold text-navy-900">No complaints match this filter</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((complaint) => (
            <button
              key={complaint.id}
              type="button"
              onClick={() => openComplaint(complaint)}
              className="flex w-full cursor-pointer flex-col justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 text-left shadow-xs transition hover:border-brand-400 hover:bg-slate-50/60 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <p className="text-sm font-bold text-navy-900">{complaint.title}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {complaint.id}, {complaint.customer}, booking {complaint.bookingId}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <StatusBadge status={complaint.priority} />
                <StatusBadge status={complaint.status} />
              </div>
            </button>
          ))}
        </div>
      )}

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedId(null)}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-navy-900">{selected.title}</h3>
                <p className="mt-1 text-xs text-slate-500">
                  {selected.id}, {selected.customer}, booking {selected.bookingId}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={selected.priority} />
                <StatusBadge status={selected.status} />
              </div>
            </div>

            <p className="mt-4 rounded-2xl bg-surface px-4 py-3 text-sm text-slate-600">
              {selected.description}
            </p>

            <div className="mt-4">
              <label
                htmlFor="complaint-note"
                className="mb-1.5 block text-xs font-semibold text-navy-900"
              >
                Admin note
              </label>
              <textarea
                id="complaint-note"
                rows={3}
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Internal handling note..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 focus:bg-white"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {selected.status !== 'RESOLVED' && (
                <button
                  type="button"
                  onClick={() => changeStatus('RESOLVED')}
                  className="btn-brand-glow cursor-pointer rounded-full bg-brand-500 px-5 py-2 text-xs font-semibold text-white transition hover:bg-brand-600"
                >
                  Mark resolved
                </button>
              )}
              {selected.status === 'OPEN' && (
                <button
                  type="button"
                  onClick={() => changeStatus('INVESTIGATING')}
                  className="cursor-pointer rounded-full border border-amber-200 px-5 py-2 text-xs font-semibold text-amber-700 transition hover:bg-amber-50"
                >
                  Start investigating
                </button>
              )}
              {selected.status === 'RESOLVED' && (
                <button
                  type="button"
                  onClick={() => changeStatus('OPEN')}
                  className="cursor-pointer rounded-full border border-rose-200 px-5 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
                >
                  Reopen complaint
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="ml-auto cursor-pointer rounded-full border border-slate-200 px-5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
