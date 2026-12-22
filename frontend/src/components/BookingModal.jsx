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
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-500">
              {onConfirm ? 'Book a service' : 'Demo booking preview'}
            </p>
            <h3 id="booking-modal-title" className="mt-1 text-xl font-bold text-navy-900">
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
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-navy-900"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-white">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h4 className="mt-3 text-base font-bold text-navy-900">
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
              className="mt-5 w-full cursor-pointer rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <p className="text-sm font-semibold text-navy-900">Choose an open time slot</p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {DEMO_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`cursor-pointer rounded-full px-3 py-2 text-sm font-medium transition ${
                      selectedSlot === slot
                        ? 'bg-brand-500 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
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
                className="mb-1 block text-xs font-semibold text-navy-900"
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
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/15"
              />
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="mb-1 block text-xs font-semibold text-navy-900"
              >
                Notes <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <textarea
                id="booking-notes"
                rows={2}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Gate code, problem details, parking..."
                className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-sm text-navy-900 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/15"
              />
            </div>

            <p className="text-xs leading-relaxed text-slate-500">
              Payment is made directly to the provider after the service is completed.
            </p>
            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 cursor-pointer rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-brand-glow flex-1 cursor-pointer rounded-full bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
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
