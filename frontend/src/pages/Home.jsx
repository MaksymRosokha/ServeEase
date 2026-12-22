import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CATEGORIES,
  DEMO_SLOTS,
  FAQS,
  heroElectrician,
  PLATFORM_STATS,
  PROVIDERS,
  SERVICES,
  WORKFLOW_STEPS,
} from '../data/mockData'

function TradeIconTile({ type }) {
  if (type === 'plumbing') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-brand-600 text-cyan-accent">
        <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path
            d="M12 3.5c0 0-6 6.2-6 10.5a6 6 0 0 0 12 0c0-4.3-6-10.5-6-10.5Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" strokeLinecap="round" />
        </svg>
      </div>
    )
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 via-navy-800 to-brand-500 text-white">
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="4" width="13" height="6" rx="1.5" />
        <path d="M17 7h2a1 1 0 0 1 1 1v2.5a1.5 1.5 0 0 1-1.5 1.5H12v3" strokeLinecap="round" />
        <rect x="10.25" y="15" width="3.5" height="5.5" rx="1" />
      </svg>
    </div>
  )
}

function StarRow({ rating }) {
  return (
    <div className="flex items-center gap-0.5 text-amber-400" aria-label={`Rated ${rating} out of 5`}>
      {[0, 1, 2, 3, 4].map((index) => (
        <svg
          key={index}
          className={`h-3.5 w-3.5 ${index < Math.round(rating) ? 'fill-current' : 'fill-slate-200'}`}
          viewBox="0 0 20 20"
        >
          <path d="M10 1.6l2.52 5.1 5.63.82-4.08 3.97.96 5.61L10 14.45 4.97 17.1l.96-5.61L1.85 7.52l5.63-.82L10 1.6z" />
        </svg>
      ))}
    </div>
  )
}

function BookingPreviewModal({ service, onClose }) {
  const [selectedSlot, setSelectedSlot] = useState(DEMO_SLOTS[1])
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (!service) return null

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
              Demo booking preview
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
            aria-label="Close booking preview"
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
            <h4 className="mt-3 text-base font-bold text-navy-900">Request preview created</h4>
            <p className="mt-1 text-sm text-slate-600">
              Slot <span className="font-semibold">{selectedSlot}</span> with {service.provider} would be created with status{' '}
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
          <form
            onSubmit={(event) => {
              event.preventDefault()
              setSubmitted(true)
            }}
            className="mt-6 space-y-4"
          >
            <div>
              <p className="text-sm font-semibold text-navy-900">Choose a preferred time slot</p>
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
              Preview only. Payment is made directly to the provider after completion once live booking is connected to the backend API.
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

export default function Home({ selectedCategory, onSelectCategory }) {
  const [query, setQuery] = useState('')
  const [openFaq, setOpenFaq] = useState(0)
  const [topic, setTopic] = useState('A booking')
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })
  const [contactSent, setContactSent] = useState(false)
  const [activeBookingService, setActiveBookingService] = useState(null)

  const filteredServices = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return SERVICES.filter((service) => {
      const matchesCategory =
        selectedCategory === 'All' || service.category === selectedCategory
      const matchesQuery =
        !normalizedQuery ||
        `${service.title} ${service.category} ${service.provider} ${service.description}`
          .toLowerCase()
          .includes(normalizedQuery)
      return matchesCategory && matchesQuery
    })
  }, [query, selectedCategory])

  const handleContactSubmit = (event) => {
    event.preventDefault()
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      return
    }
    setContactSent(true)
    setContactForm({ name: '', email: '', message: '' })
  }

  return (
    <div id="top">
      {/* HERO SECTION */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-navy-950 text-white">
        {/* Background photography + moody navy overlays */}
        <img
          src={heroElectrician}
          alt="Electrician inspecting a modern electrical distribution panel"
          className="absolute inset-0 h-full w-full object-cover object-[72%_center] opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(6,13,24,0.96) 0%, rgba(10,20,36,0.88) 42%, rgba(10,20,36,0.52) 72%, rgba(6,13,24,0.68) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,13,24,0.55) 0%, rgba(6,13,24,0) 28%, rgba(6,13,24,0) 75%, rgba(6,13,24,0.92) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 pb-20 pt-28 lg:grid-cols-12 lg:px-10">
          {/* Left hero copy */}
          <div className="lg:col-span-7">
            <h1 className="text-[clamp(3.1rem,7.2vw,6.2rem)] leading-[0.98] tracking-[-0.035em] text-white">
              <span className="block font-light text-white/95">Your Everyday</span>
              <span className="block font-extrabold">Services.</span>
              <span className="block font-extrabold sm:pl-14 lg:pl-24">Simplified.</span>
            </h1>

            <p className="mt-7 max-w-md text-base leading-relaxed text-slate-300 sm:text-[17px]">
              Discover trusted local professionals, book services effortlessly
              and experience a smarter way to manage your everyday needs.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#services"
                className="btn-brand-glow inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-brand-600"
              >
                Explore Services
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 10h12m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="#become-provider"
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/[0.14]"
              >
                Become a Provider
              </a>
            </div>
          </div>

          {/* Right signature arch & live booking status card */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative flex h-[390px] w-[300px] items-end justify-center overflow-hidden rounded-t-full border border-cyan-accent/25 bg-gradient-to-b from-cyan-accent/[0.08] via-white/[0.03] to-navy-950/60 p-6 backdrop-blur-[3px] sm:h-[430px] sm:w-[340px]">
              {/* Soft inner arch glow */}
              <div className="pointer-events-none absolute -top-10 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-cyan-accent/15 blur-3xl" />

              {/* Floating booking confirmation card */}
              <div className="animate-float-slow relative w-full rounded-[2rem] rounded-t-[7.5rem] border border-white/10 bg-navy-900/90 px-6 pb-6 pt-8 text-center shadow-2xl backdrop-blur-md">
                {/* Route visualization SVG */}
                <div className="relative mx-auto mb-5 h-16 w-44">
                  <svg viewBox="0 0 180 64" fill="none" className="h-full w-full">
                    <path
                      d="M22 44 C 58 6, 118 52, 152 24"
                      stroke="#4DD0E8"
                      strokeOpacity="0.65"
                      strokeWidth="1.75"
                      strokeDasharray="3.5 4.5"
                      strokeLinecap="round"
                    />
                    <circle cx="22" cy="44" r="9" fill="#4DD0E8" fillOpacity="0.2" />
                    <circle
                      cx="22"
                      cy="44"
                      r="4.2"
                      fill="#E0FAFF"
                      className="animate-pulse-dot"
                    />
                    <path
                      d="M145 20.5a7 7 0 1 1 14 0V29h-14v-8.5Z"
                      fill="#4DD0E8"
                    />
                    <rect x="149.5" y="23.5" width="5" height="5.5" rx="1" fill="#0A1424" />
                  </svg>
                </div>

                <h2 className="text-xl font-bold tracking-tight text-white">
                  Booking confirmed
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  James, electrician · Sample visit at 17:30
                </p>

                {/* 4-step segmented progress bar */}
                <div className="mt-5 grid grid-cols-4 gap-1.5">
                  <span className="h-1 rounded-full bg-cyan-accent" />
                  <span className="h-1 rounded-full bg-cyan-accent/45" />
                  <span className="h-1 rounded-full bg-white/15" />
                  <span className="h-1 rounded-full bg-white/15" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <a
          href="#services"
          className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-medium tracking-wider text-slate-400 transition-colors hover:text-white sm:flex"
        >
          <span>Scroll</span>
          <span className="h-8 w-px bg-gradient-to-b from-slate-400/80 to-transparent" />
        </a>
      </section>

      {/* BROWSE SERVICES SECTION */}
      <section id="services" className="scroll-mt-20 bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-500">
                Services catalog
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                Browse services
              </h2>
              <p className="mt-2 text-slate-500">
                Pick a service to compare upfront starting prices and request a time slot.
              </p>
            </div>
            <p className="text-sm text-slate-500">
              Showing <span className="font-semibold text-navy-900">{filteredServices.length}</span>{' '}
              {filteredServices.length === 1 ? 'service' : 'services'}
            </p>
          </div>

          {/* Search bar */}
          <div className="relative mt-8">
            <svg
              className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search electrician, plumber, cleaning, washing machine..."
              className="w-full rounded-2xl border border-slate-200/90 bg-white py-3.5 pl-11 pr-20 text-sm text-navy-900 shadow-xs outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full px-3 py-1 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-navy-900"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category filter pills */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    active
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'bg-white text-slate-600 ring-1 ring-slate-200/80 hover:bg-slate-50 hover:text-navy-900'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          {/* Services list card */}
          <div className="mt-7 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs">
            {filteredServices.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <p className="text-base font-semibold text-navy-900">No services found</p>
                <p className="mt-1 text-sm text-slate-500">
                  Try another search term or switch back to all categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    onSelectCategory('All')
                  }}
                  className="mt-4 cursor-pointer rounded-full bg-navy-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-navy-800"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {filteredServices.map((service) => (
                  <li
                    key={service.id}
                    className="flex flex-col gap-4 p-5 transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between sm:p-6"
                  >
                    <div className="flex items-center gap-4 sm:gap-5">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl rounded-t-full bg-slate-100 sm:h-18 sm:w-18">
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

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold text-navy-900">
                            {service.title}
                          </h3>
                          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                            {service.category}
                          </span>
                        </div>
                        <p className="mt-1 max-w-xl text-sm text-slate-500">
                          {service.description}
                        </p>
                        <p className="mt-1.5 flex items-center gap-2 text-xs font-medium text-slate-500">
                          <span>{service.provider}</span>
                          <span aria-hidden="true">·</span>
                          <span>{service.duration}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-navy-900">
                            <span className="text-amber-400">★</span>
                            {service.rating}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-5 sm:justify-end">
                      <div className="sm:text-right">
                        <span className="block text-[11px] font-medium uppercase tracking-wide text-slate-400">
                          From
                        </span>
                        <span className="text-lg font-extrabold tracking-tight text-navy-900">
                          ${service.price}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveBookingService(service)}
                        className="cursor-pointer rounded-full bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-500"
                      >
                        Book
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* FEATURED PROFESSIONALS SECTION (signature arch cards) */}
      <section id="providers" className="scroll-mt-20 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-500">
                Verified pros
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                Trusted local professionals
              </h2>
              <p className="mt-2 text-slate-500">
                Reviewed for quality, punctuality, and clear communication before listing.
              </p>
            </div>
            <a
              href="#services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-500 transition hover:text-brand-600"
            >
              View all services
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 10h12m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROVIDERS.map((provider) => (
              <article
                key={provider.id}
                onClick={() => {
                  onSelectCategory(provider.category)
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-2xl bg-slate-100">
                  <img
                    src={provider.image}
                    alt={`${provider.name}, ${provider.specialty}`}
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${provider.imagePosition}`}
                  />
                </div>
                <div className="mt-4">
                  <h3 className="text-base font-bold text-navy-900 transition-colors group-hover:text-brand-500">
                    {provider.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-500">{provider.specialty}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <StarRow rating={provider.rating} />
                    <span className="text-xs font-semibold text-navy-900">
                      {provider.rating}
                    </span>
                    <span className="text-xs text-slate-400">({provider.reviews})</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STATS & HOW IT WORKS SECTION */}
      <section id="about" className="scroll-mt-20 bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* KPI strip with dark navy first tile */}
          <div className="grid overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-slate-100">
            {PLATFORM_STATS.map((stat) => (
              <div
                key={stat.label}
                className={`p-7 ${
                  stat.dark ? 'bg-navy-900 text-white' : 'bg-white text-navy-900'
                }`}
              >
                <p
                  className={`text-xs font-medium ${
                    stat.dark ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {stat.label}
                </p>
                <p className="mt-2 text-3xl font-extrabold tracking-tight">{stat.value}</p>
                <p
                  className={`mt-1 text-xs ${
                    stat.dark ? 'text-cyan-accent' : 'text-slate-400'
                  }`}
                >
                  {stat.note}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-500">
              How it works
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Clear status tracking at every step
            </h2>
            <p className="mt-3 text-slate-500">
              Every ServeEase booking follows a transparent lifecycle designed to
              keep customers and professionals aligned — and prevent overlapping time slots.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item, index) => (
              <div
                key={item.status}
                className="relative rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">
                    {item.step}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold tracking-wider text-slate-600">
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {item.description}
                </p>
                {index < WORKFLOW_STEPS.length - 1 && (
                  <div className="mt-5 hidden h-0.5 w-full rounded-full bg-gradient-to-r from-brand-500/35 to-transparent lg:block" />
                )}
              </div>
            ))}
          </div>

          {/* Become a Provider Banner */}
          <div
            id="become-provider"
            className="scroll-mt-24 relative mt-16 overflow-hidden rounded-3xl bg-navy-900 px-7 py-12 text-white shadow-xl sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-cyan-accent/15 blur-3xl" />

            <div className="relative max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-accent">
                For service providers
              </span>
              <h3 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Grow your local business with steady, organized bookings.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Set your own services, starting prices, and weekly availability.
                Accept or decline requests in one place with built-in protection against double bookings.
              </p>
            </div>

            <div className="relative mt-7 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
              <Link
                to="/login?mode=register&role=PROVIDER"
                className="btn-brand-glow inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-600"
              >
                Join as a provider
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 10h12m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Ask a question
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SPLIT CONTACT & FAQ SECTION */}
      <section id="contact" className="scroll-mt-20 grid lg:grid-cols-2">
        {/* Dark left panel */}
        <div className="bg-navy-950 px-6 py-16 text-white sm:px-12 lg:px-16 lg:py-20">
          <div className="mx-auto max-w-lg lg:ml-auto lg:mr-6">
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Talk to a person.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400 sm:text-base">
              Questions about a visit, your account, or joining ServeEase as a professional.
            </p>

            <ul className="mt-8 space-y-4 text-sm text-slate-200">
              <li className="flex items-center gap-3.5">
                <svg className="h-5 w-5 text-cyan-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>hello@serveease.example</span>
              </li>
              <li className="flex items-center gap-3.5">
                <svg className="h-5 w-5 text-cyan-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path
                    d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>+1 (555) 010-2400</span>
              </li>
              <li className="flex items-center gap-3.5">
                <svg className="h-5 w-5 text-cyan-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path
                    d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <span>Central District, Austin</span>
              </li>
            </ul>

            {/* FAQ Accordion */}
            <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index
                return (
                  <div key={faq.question} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-sm font-semibold text-white transition hover:text-cyan-accent"
                    >
                      <span>{faq.question}</span>
                      <span className="text-lg font-bold leading-none text-cyan-accent">
                        {isOpen ? '×' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 pr-6 text-sm leading-relaxed text-slate-400">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Light right contact form panel */}
        <div className="bg-surface px-6 py-16 sm:px-12 lg:px-16 lg:py-20">
          <div className="mx-auto max-w-lg lg:ml-6 lg:mr-auto">
            <h3 className="text-2xl font-extrabold tracking-tight text-navy-900">
              Send a message
            </h3>

            {contactSent ? (
              <div className="mt-8 rounded-3xl border border-emerald-200 bg-white p-8 shadow-xs">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h4 className="mt-4 text-lg font-bold text-navy-900">Message preview sent</h4>
                <p className="mt-2 text-sm text-slate-500">
                  Thanks for reaching out about <span className="font-semibold text-navy-900">{topic}</span>.
                  Live email delivery will be enabled once the backend is connected.
                </p>
                <button
                  type="button"
                  onClick={() => setContactSent(false)}
                  className="mt-6 cursor-pointer rounded-full bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-navy-900"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(event) =>
                      setContactForm((prev) => ({ ...prev, name: event.target.value }))
                    }
                    placeholder="Emily Johnson"
                    className="w-full rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-navy-900"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(event) =>
                      setContactForm((prev) => ({ ...prev, email: event.target.value }))
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15"
                  />
                </div>

                <div>
                  <span className="mb-2 block text-xs font-semibold text-navy-900">
                    This is about
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {['A booking', 'My account', 'Joining as a pro'].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                          topic === item
                            ? 'bg-navy-900 text-white'
                            : 'bg-white text-slate-600 ring-1 ring-slate-200/80 hover:text-navy-900'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold text-navy-900"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={contactForm.message}
                    onChange={(event) =>
                      setContactForm((prev) => ({ ...prev, message: event.target.value }))
                    }
                    placeholder="How can we help?"
                    className="w-full resize-y rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-brand-glow inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-500 px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
                >
                  Send message
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 10h12m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <BookingPreviewModal
        service={activeBookingService}
        onClose={() => setActiveBookingService(null)}
      />
    </div>
  )
}
