import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import BookingModal from '../components/BookingModal'
import ElectricOrb from '../components/ui/ElectricOrb'
import StarRating from '../components/ui/StarRating'
import TradeIconTile from '../components/ui/TradeIconTile'
import {
  CATEGORIES,
  FAQS,
  heroElectrician,
  PLATFORM_STATS,
  PROVIDERS,
  SERVICES,
  WORKFLOW_STEPS,
} from '../data/mockData'

const TRUST_POINTS = [
  'Background-checked pros',
  'Upfront starting prices',
  'Live status updates',
  'Double-booking protection',
]

export default function Home({ selectedCategory, onSelectCategory }) {
  const [query, setQuery] = useState('')
  const [openFaq, setOpenFaq] = useState(0)
  const [topic, setTopic] = useState('A booking')
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })
  const [contactSent, setContactSent] = useState(false)
  const [activeBookingService, setActiveBookingService] = useState(null)
  const heroPhotoRef = useRef(null)

  useEffect(() => {
    const node = heroPhotoRef.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let rafId = 0

    const update = () => {
      rafId = 0
      const range = Math.max(560, window.innerHeight * 0.95)
      const progress = Math.min(Math.max(window.scrollY / range, 0), 1)
      node.style.setProperty('--photo-scroll-y', `${(progress * 72).toFixed(2)}px`)
      node.style.setProperty('--photo-scroll-tilt', `${(progress * -4).toFixed(2)}deg`)
      node.style.setProperty('--photo-scroll-scale', `${(1 - progress * 0.05).toFixed(4)}`)
      node.style.setProperty('--photo-image-shift', `${(progress * -52).toFixed(2)}px`)
      node.style.setProperty('--photo-backdrop-y', `${(progress * 118).toFixed(2)}px`)
    }

    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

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
      <section className="relative overflow-hidden bg-surface pb-16 pt-28 lg:pb-24 lg:pt-36">
        <div className="pointer-events-none absolute -right-20 top-16 hidden h-[24rem] w-[24rem] animate-drift-slow border border-brand-500/25 lg:block" />
        <div className="pointer-events-none absolute -left-14 bottom-28 hidden h-36 w-36 animate-drift-reverse border border-ink-900/10 bg-sun/60 lg:block" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
          {/* Left hero copy */}
          <div className="lg:col-span-7">
            <span className="animate-rise inline-flex items-center gap-2 rounded-md border border-ink-900/15 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.17em] text-ink-900">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              Local pros, zero guesswork
            </span>

            <h1 className="animate-rise [animation-delay:90ms] isolate mt-7 font-display text-[clamp(3.2rem,8vw,6.4rem)] font-bold leading-[0.92] tracking-[-0.045em] text-ink-950">
              Home help,
              <span className="relative block w-fit text-brand-500">
                beautifully
                <span className="absolute inset-x-0 bottom-1.5 -z-10 h-3 bg-sun sm:bottom-2.5 sm:h-4.5" />
              </span>
              booked.
            </h1>

            <p className="animate-rise [animation-delay:180ms] mt-7 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              From a dripping tap to a full rewiring, find trusted neighbourhood
              professionals and follow every visit from request to done.
            </p>

            <div className="animate-rise [animation-delay:260ms] mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#services"
                className="btn-brand-glow inline-flex items-center gap-2 rounded-md bg-brand-500 px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-brand-600"
              >
                Browse services
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 10h12m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="#become-provider"
                className="inline-flex items-center justify-center rounded-md border border-ink-900/20 bg-white px-7 py-3.5 text-sm font-bold text-ink-950 transition-colors hover:border-brand-500 hover:text-brand-500"
              >
                Become a provider
              </a>
            </div>

            <div className="animate-rise [animation-delay:340ms] mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-ink-900/15 pt-6">
              <div>
                <p className="font-display text-2xl font-semibold text-ink-950">4.9/5</p>
                <p className="text-xs font-medium text-slate-500">Average verified rating</p>
              </div>
              <div className="hidden h-9 w-px bg-ink-900/15 sm:block" />
              <div>
                <p className="font-display text-2xl font-semibold text-ink-950">1,240+</p>
                <p className="text-xs font-medium text-slate-500">Visits completed</p>
              </div>
              <div className="hidden h-9 w-px bg-ink-900/15 sm:block" />
              <div>
                <p className="font-display text-2xl font-semibold text-ink-950">6 trades</p>
                <p className="text-xs font-medium text-slate-500">One trusted place</p>
              </div>
            </div>
          </div>

          {/* Right photo composition */}
          <div className="animate-rise [animation-delay:200ms] lg:col-span-5">
            <div
              ref={heroPhotoRef}
              className="hero-photo-scene relative mx-auto max-w-md pb-10 pl-4 sm:pl-6"
            >
              <div className="hero-photo-backdrop absolute -left-1 top-5 h-full w-full">
                <div className="h-full w-full rounded-xl border border-ink-950 bg-sun animate-float-frame" />
              </div>
              <div className="animate-photo-float relative overflow-hidden rounded-xl border border-ink-900/15 bg-white p-3 shadow-[0_30px_70px_-45px_rgba(8,9,12,0.65)]">
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={heroElectrician}
                    alt="Electrician inspecting a modern electrical distribution panel"
                    className="hero-photo-image h-[380px] w-full object-cover object-[72%_center] sm:h-[430px]"
                  />
                </div>
                <div className="absolute right-6 top-6 rotate-2 rounded-lg border border-white/15 bg-ink-950 px-4 py-3 text-white shadow-lg">
                  <p className="font-display text-3xl font-semibold leading-none">4.9</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.15em] text-sun">
                    Rated by locals
                  </p>
                </div>
              </div>

              <div className="animate-float-visual absolute bottom-0 right-0 z-10 h-24 w-24 overflow-hidden rounded-2xl border-4 border-white bg-ink-950 shadow-[0_24px_40px_-24px_rgba(8,9,12,0.7)] sm:h-28 sm:w-28">
                <ElectricOrb className="h-full w-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Trust strip */}
        <div className="relative mx-auto mt-20 max-w-7xl px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-y border-ink-900/12 py-4">
            {TRUST_POINTS.map((point) => (
              <span key={point} className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.12em] text-ink-900/70">
                <svg className="h-3.5 w-3.5 text-brand-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M10 1.5l2 5.6 5.9.3-4.6 3.7 1.6 5.7L10 13.6l-4.9 3.2 1.6-5.7L2.1 7.4l5.9-.3L10 1.5z" />
                </svg>
                {point}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* BROWSE SERVICES SECTION */}
      <section id="services" className="scroll-mt-20 border-y border-ink-900/10 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-500">
                01 — Service catalogue
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink-950 sm:text-5xl">
                Find the right pair of hands.
              </h2>
              <p className="mt-3 text-slate-500">
                Compare upfront starting prices, pick a trade and request a time slot that suits you.
              </p>
            </div>
            <p className="text-sm text-slate-500">
              Showing <span className="font-bold text-ink-950">{filteredServices.length}</span>{' '}
              {filteredServices.length === 1 ? 'service' : 'services'}
            </p>
          </div>

          {/* Search & category panel */}
          <div className="mt-8 rounded-lg border border-ink-900/12 bg-surface/70 p-4 sm:p-5">
            <div className="relative">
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
                className="w-full rounded-lg border border-ink-900/15 bg-white py-3.5 pl-11 pr-20 text-sm text-ink-950 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-md px-3 py-1 text-xs font-bold text-slate-500 transition hover:bg-slate-200/60 hover:text-ink-950"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className={`cursor-pointer rounded-md px-4 py-2 text-sm font-semibold transition-all ${
                      active
                        ? 'bg-ink-950 text-white'
                        : 'border border-ink-900/12 bg-white text-slate-600 hover:border-ink-900/30 hover:text-ink-950'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Services grid */}
          {filteredServices.length === 0 ? (
            <div className="mt-7 rounded-lg border border-ink-900/12 bg-surface/60 px-6 py-16 text-center">
              <p className="font-display text-2xl font-semibold text-ink-950">No services found</p>
              <p className="mt-1 text-sm text-slate-500">
                Try another search term or switch back to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  onSelectCategory('All')
                }}
                className="mt-4 cursor-pointer rounded-md bg-ink-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-800"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {filteredServices.map((service) => (
                <article
                  key={service.id}
                  className="group flex flex-col rounded-lg border border-ink-900/12 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-ink-900/30 hover:shadow-[0_20px_40px_-32px_rgba(8,9,12,0.6)] sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-ink-900/10 bg-surface sm:h-18 sm:w-18">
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

                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-500">
                        {service.category}
                      </span>
                      <h3 className="mt-1 text-lg font-semibold leading-snug text-ink-950">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                        <span>{service.provider}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.duration}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-ink-950">
                          <span className="text-amber-500">★</span>
                          {service.rating}
                        </span>
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-500">
                    {service.description}
                  </p>

                  <div className="mt-5 flex items-end justify-between gap-4 border-t border-ink-900/10 pt-4">
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                        From
                      </span>
                      <span className="font-display text-2xl font-semibold text-ink-950">
                        ${service.price}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveBookingService(service)}
                      className="cursor-pointer rounded-md bg-ink-950 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-brand-500"
                    >
                      Book
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FEATURED PROFESSIONALS SECTION */}
      <section id="providers" className="scroll-mt-20 bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-500">
                02 — The people behind the work
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink-950 sm:text-5xl">
                Trusted local professionals.
              </h2>
              <p className="mt-3 text-slate-500">
                Reviewed for quality, punctuality, and clear communication before listing.
              </p>
            </div>
            <a
              href="#services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-500 transition hover:text-brand-600"
            >
              View all services
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 10h12m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROVIDERS.map((provider, index) => (
              <article
                key={provider.id}
                onClick={() => {
                  onSelectCategory(provider.category)
                  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="group cursor-pointer rounded-lg border border-ink-900/12 bg-white p-3 transition-all hover:-translate-y-1 hover:border-ink-900/30 hover:shadow-[0_24px_44px_-34px_rgba(8,9,12,0.6)]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-slate-100">
                  <img
                    src={provider.image}
                    alt={`${provider.name}, ${provider.specialty}`}
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${provider.imagePosition}`}
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-ink-950">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="px-1.5 pb-1.5 pt-4">
                  <h3 className="text-lg font-semibold text-ink-950 transition-colors group-hover:text-brand-500">
                    {provider.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-500">{provider.specialty}</p>
                  <div className="mt-3 flex items-center gap-2 border-t border-ink-900/10 pt-3">
                    <StarRating rating={provider.rating} />
                    <span className="text-xs font-bold text-ink-950">
                      {provider.rating}
                    </span>
                    <span className="text-xs text-slate-400">({provider.reviews} reviews)</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STATS & HOW IT WORKS SECTION */}
      <section id="about" className="scroll-mt-20 border-y border-ink-900/10 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* KPI strip */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLATFORM_STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={`relative overflow-hidden rounded-lg border p-6 ${
                  stat.dark
                    ? 'border-ink-950 bg-ink-950 text-white'
                    : 'border-ink-900/12 bg-surface/50 text-ink-950'
                }`}
              >
                {stat.dark && (
                  <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-sun/80" />
                )}
                <div className="relative flex items-start justify-between gap-3">
                  <p
                    className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                      stat.dark ? 'text-white/60' : 'text-slate-500'
                    }`}
                  >
                    {stat.label}
                  </p>
                  <span className={`font-display text-xs ${stat.dark ? 'text-sun' : 'text-brand-500'}`}>
                    0{index + 1}
                  </span>
                </div>
                <p className="relative mt-5 font-display text-4xl font-semibold leading-none tracking-tight">
                  {stat.value}
                </p>
                <p
                  className={`relative mt-2 text-xs font-medium ${
                    stat.dark ? 'text-sun' : 'text-slate-500'
                  }`}
                >
                  {stat.note}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-500">
              03 — How it works
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-ink-950 sm:text-5xl">
              Clear status tracking at every step.
            </h2>
            <p className="mt-3 text-slate-500">
              Every ServeEase booking follows a transparent lifecycle designed to
              keep customers and professionals aligned — and prevent overlapping time slots.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.status}
                className="relative flex flex-col rounded-lg border border-ink-900/12 bg-surface/45 p-6 transition hover:-translate-y-0.5 hover:border-ink-900/30 hover:bg-surface"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-5xl font-semibold leading-none text-brand-500">
                    {item.step}
                  </span>
                  <span className="rounded-md border border-ink-900/12 bg-white px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-slate-600">
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold leading-snug text-ink-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Become a Provider Banner */}
          <div
            id="become-provider"
            className="relative mt-16 scroll-mt-24 overflow-hidden rounded-lg border border-ink-950 bg-brand-500 px-7 py-12 text-white shadow-[0_28px_54px_-38px_rgba(8,9,12,0.8)] sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10"
          >
            <svg
              className="pointer-events-none absolute -right-12 -top-16 h-72 w-72 animate-spin-slow text-ink-950/15"
              viewBox="0 0 200 200"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M100 10v180M10 100h180M36 36l128 128M164 36 36 164"
                stroke="currentColor"
                strokeWidth="16"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-ink-950/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                For service providers
              </span>
              <h3 className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl">
                Grow your local business with steady, organized bookings.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                Set your own services, starting prices, and weekly availability.
                Accept or decline requests in one place with built-in protection against double bookings.
              </p>
            </div>

            <div className="relative mt-7 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
              <Link
                to="/login?mode=register&role=PROVIDER"
                className="inline-flex items-center gap-2 rounded-md bg-white px-7 py-3.5 text-sm font-bold text-ink-950 transition hover:bg-sun"
              >
                Join as a provider
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 10h12m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center rounded-md border border-white/40 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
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
        <div className="bg-ink-950 px-6 py-16 text-white sm:px-12 lg:px-16 lg:py-20">
          <div className="mx-auto max-w-lg lg:ml-auto lg:mr-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sun">
              04 — Questions & answers
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl">
              Talk to a person.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400 sm:text-base">
              Questions about a visit, your account, or joining ServeEase as a professional.
            </p>

            <ul className="mt-8 space-y-4 text-sm text-slate-200">
              <li className="flex items-center gap-3.5">
                <svg className="h-5 w-5 text-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>hello@serveease.example</span>
              </li>
              <li className="flex items-center gap-3.5">
                <svg className="h-5 w-5 text-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path
                    d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>+1 (555) 010-2400</span>
              </li>
              <li className="flex items-center gap-3.5">
                <svg className="h-5 w-5 text-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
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
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-sm font-semibold text-white transition hover:text-sun"
                    >
                      <span>{faq.question}</span>
                      <span className="font-display text-xl leading-none text-sun">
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
            <h3 className="font-display text-3xl font-semibold tracking-tight text-ink-950">
              Send a message
            </h3>

            {contactSent ? (
              <div className="mt-8 rounded-lg border border-emerald-300/70 bg-white p-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-emerald-600 text-white">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h4 className="mt-4 text-xl font-semibold text-ink-950">Message preview sent</h4>
                <p className="mt-2 text-sm text-slate-500">
                  Thanks for reaching out about <span className="font-semibold text-ink-950">{topic}</span>.
                  Live email delivery will be enabled once the backend is connected.
                </p>
                <button
                  type="button"
                  onClick={() => setContactSent(false)}
                  className="mt-6 cursor-pointer rounded-md bg-ink-950 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-800"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleContactSubmit}
                className="mt-7 space-y-5 rounded-lg border border-ink-900/12 bg-white p-6 sm:p-7"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-bold text-ink-950"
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
                    className="w-full rounded-md border border-ink-900/15 bg-slate-50 px-4 py-3 text-sm text-ink-950 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-bold text-ink-950"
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
                    className="w-full rounded-md border border-ink-900/15 bg-slate-50 px-4 py-3 text-sm text-ink-950 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/15"
                  />
                </div>

                <div>
                  <span className="mb-2 block text-xs font-bold text-ink-950">
                    This is about
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {['A booking', 'My account', 'Joining as a pro'].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`cursor-pointer rounded-md px-4 py-2 text-xs font-semibold transition ${
                          topic === item
                            ? 'bg-ink-950 text-white'
                            : 'border border-ink-900/12 bg-slate-50 text-slate-600 hover:border-ink-900/30 hover:text-ink-950'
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
                    className="mb-1.5 block text-xs font-bold text-ink-950"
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
                    className="w-full resize-y rounded-md border border-ink-900/15 bg-slate-50 px-4 py-3 text-sm text-ink-950 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/15"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-brand-glow inline-flex cursor-pointer items-center gap-2 rounded-md bg-brand-500 px-7 py-3 text-sm font-bold text-white transition hover:bg-brand-600"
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

      <BookingModal
        service={activeBookingService}
        onClose={() => setActiveBookingService(null)}
      />
    </div>
  )
}
