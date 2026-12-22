import { useState } from 'react'
import { useProvider } from '../../context/ProviderContext'
import { AVAILABILITY_DAYS, AVAILABILITY_TIMES } from '../../data/mockData'

export default function ProviderAvailability() {
  const { openSlots, awayMode, setAwayMode, toggleSlot } = useProvider()
  const [savedNotice, setSavedNotice] = useState(false)

  const handleSave = () => {
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 2600)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            Availability
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {openSlots.length} open slots each week. Tap a slot to change it.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          className="btn-brand-glow cursor-pointer rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Save availability
        </button>
      </div>

      {savedNotice && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-medium text-emerald-900">
          Weekly availability saved ({openSlots.length} open slots).
        </div>
      )}

      {/* Away mode toggle */}
      <div className="flex items-center justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div>
          <h2 className="text-sm font-bold text-navy-900">Away mode</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Pause new requests without losing your weekly hours.
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={awayMode}
          onClick={() => setAwayMode((prev) => !prev)}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
            awayMode ? 'bg-brand-500' : 'bg-slate-200'
          }`}
        >
          <span
            className={`inline-block h-4.5 w-4.5 rounded-full bg-white shadow-xs transition-transform ${
              awayMode ? 'translate-x-5.5' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {/* Weekly slot matrix */}
      <div className="overflow-x-auto rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
        <div className="grid min-w-[680px] grid-cols-7 gap-2.5">
          {AVAILABILITY_DAYS.map((day) => (
            <div key={day} className="space-y-2.5">
              <div className="rounded-xl bg-surface py-2 text-center text-xs font-bold text-navy-900">
                {day}
              </div>
              {AVAILABILITY_TIMES.map((time) => {
                const slotKey = `${day}-${time}`
                const active = openSlots.includes(slotKey)
                return (
                  <button
                    key={slotKey}
                    type="button"
                    onClick={() => toggleSlot(slotKey)}
                    className={`w-full cursor-pointer rounded-xl py-2.5 text-xs font-semibold transition ${
                      active
                        ? 'bg-brand-500 text-white shadow-xs hover:bg-brand-600'
                        : 'bg-surface text-slate-500 hover:bg-slate-200/70'
                    }`}
                  >
                    {time}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
