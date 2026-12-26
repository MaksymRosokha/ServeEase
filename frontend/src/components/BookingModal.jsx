import { useState } from 'react'
import { DEMO_SLOTS } from '../data/mockData'

export default function BookingModal({ service, defaultAddress = '', onConfirm, onClose }) {
  const [selectedSlot, setSelectedSlot] = useState(DEMO_SLOTS[1])
  const [address, setAddress] = useState(defaultAddress)
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (!service) return null

  const handleSubmit = (event) => {
    event.preventDefault()
    onConfirm?.({
      service,
      slotTime: selectedSlot,
      address: address.trim() || '42 Oak Street, Apt 5',
      notes: notes.trim(),
    })
    setSubmitted(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/65 p-4 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg border border-ink-900/15 bg-white p-6 shadow-2xl sm:p-7 animate-modal-in"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-500">
              {onConfirm ? 'Book a service' : 'Demo booking preview'}
            </p>
            <h3 id="booking-modal-title" className="mt-1.5 text-2xl font-semibold text-ink-950">
              {service.title}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              {service.provider} · {service.duration} · from ${service.price}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-ink-900/10 text-slate-400 transition hover:bg-surface hover:text-ink-950"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-lg border border-emerald-300/70 bg-emerald-50 p-5 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-md bg-emerald-600 text-white">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h4 className="mt-3 text-lg font-semibold text-ink-950">
              {onConfirm ? 'Booking request sent' : 'Request preview created'}
            </h4>
            <p className="mt-1 text-sm text-slate-600">
              Slot <span className="font-semibold">{selectedSlot}</span> with {service.provider} is{' '}
              <span className="rounded bg-amber-100 px-1.5 py-0.5 text-xs font-semibold text-amber-800">
                REQUESTED
              </span>
              .
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full cursor-pointer rounded-md bg-ink-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-800"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <p className="text-sm font-semibold text-ink-950">Choose an open time slot</p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {DEMO_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`cursor-pointer rounded-md px-3 py-2 text-sm font-medium transition ${
                      selectedSlot === slot
                        ? 'bg-brand-500 text-white shadow-sm'
                        : 'bg-surface text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-address"
                className="mb-1 block text-xs font-semibold text-ink-950"
              >
                Service address
              </label>
              <input
                id="booking-address"
                type="text"
                required={Boolean(onConfirm)}
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                placeholder="42 Oak Street, Apt 5"
                className="w-full rounded-md border border-ink-900/15 bg-slate-50 px-3.5 py-2.5 text-sm text-ink-950 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/15"
              />
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="mb-1 block text-xs font-semibold text-ink-950"
              >
                Notes <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <textarea
                id="booking-notes"
                rows={2}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Gate code, problem details, parking..."
                className="w-full resize-none rounded-md border border-ink-900/15 bg-slate-50 px-3.5 py-2 text-sm text-ink-950 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/15"
              />
            </div>

            <p className="text-xs leading-relaxed text-slate-500">
              Payment is made directly to the provider after the service is completed.
            </p>
            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 cursor-pointer rounded-md border border-ink-900/15 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-surface"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-brand-glow flex-1 cursor-pointer rounded-md bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
              >
                Request slot
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
