import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Logo from './Logo'

const SERVICE_CATEGORIES = [
  'Electrical',
  'Plumbing',
  'Home cleaning',
  'Appliance repair',
  'Painting',
  'Garden care',
]

export default function Navbar({ onSelectCategory }) {
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  const [scrolled, setScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const solidLight = !isHome || scrolled

  const handleSectionLink = (sectionId, category) => {
    setServicesOpen(false)
    setMobileOpen(false)
    if (category) onSelectCategory?.(category)

    if (!isHome) {
      navigate(`/#${sectionId}`)
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
      return
    }

    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidLight
          ? 'border-b border-slate-200/80 bg-white/95 text-navy-900 shadow-sm backdrop-blur-md'
          : 'bg-transparent text-white'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2.5"
        >
          <Logo className="h-7 w-7" />
          <span className="text-lg font-bold tracking-tight">ServeEase</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          <button
            type="button"
            onClick={() => {
              onSelectCategory?.('All')
              handleSectionLink('top')
            }}
            className={`relative cursor-pointer py-1 text-sm font-medium transition-colors ${
              isHome
                ? solidLight
                  ? 'text-navy-900'
                  : 'text-white'
                : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            Home
            {isHome && (
              <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-cyan-accent" />
            )}
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`inline-flex cursor-pointer items-center gap-1 py-1 text-sm font-medium transition-colors ${
                solidLight
                  ? 'text-slate-600 hover:text-navy-900'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              Services
              <svg
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path d="M5.5 7.5L10 12l4.5-4.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full mt-3 w-52 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2 text-navy-900 shadow-xl">
                <button
                  type="button"
                  onClick={() => handleSectionLink('services', 'All')}
                  className="flex w-full cursor-pointer items-center rounded-xl px-3 py-2 text-left text-sm font-semibold text-brand-500 transition-colors hover:bg-slate-50"
                >
                  All services
                </button>
                <div className="my-1 border-t border-slate-100" />
                {SERVICE_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleSectionLink('services', category)}
                    className="flex w-full cursor-pointer items-center rounded-xl px-3 py-2 text-left text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-navy-900"
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleSectionLink('about')}
            className={`cursor-pointer py-1 text-sm font-medium transition-colors ${
              solidLight
                ? 'text-slate-600 hover:text-navy-900'
                : 'text-slate-200 hover:text-white'
            }`}
          >
            About
          </button>

          <button
            type="button"
            onClick={() => handleSectionLink('contact')}
            className={`cursor-pointer py-1 text-sm font-medium transition-colors ${
              solidLight
                ? 'text-slate-600 hover:text-navy-900'
                : 'text-slate-200 hover:text-white'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Right actions */}
        <div className="hidden items-center gap-5 md:flex">
          <Link
            to="/login"
            className={`text-sm font-medium transition-colors ${
              solidLight
                ? 'text-slate-700 hover:text-navy-900'
                : 'text-slate-200 hover:text-white'
            }`}
          >
            Log in
          </Link>
          <Link
            to="/login?mode=register"
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
              solidLight
                ? 'bg-navy-900 text-white hover:bg-navy-800'
                : 'bg-white text-navy-900 hover:bg-slate-100'
            }`}
          >
            Create account
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl md:hidden ${
            solidLight ? 'text-navy-900 hover:bg-slate-100' : 'text-white hover:bg-white/10'
          }`}
        >
          {mobileOpen ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-6 pb-6 pt-4 text-navy-900 shadow-lg md:hidden">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleSectionLink('top')}
              className="rounded-xl px-3 py-2.5 text-left text-sm font-medium hover:bg-slate-50"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('services', 'All')}
              className="rounded-xl px-3 py-2.5 text-left text-sm font-medium hover:bg-slate-50"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('about')}
              className="rounded-xl px-3 py-2.5 text-left text-sm font-medium hover:bg-slate-50"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('contact')}
              className="rounded-xl px-3 py-2.5 text-left text-sm font-medium hover:bg-slate-50"
            >
              Contact
            </button>
          </div>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="rounded-full border border-slate-200 px-4 py-2.5 text-center text-sm font-semibold text-navy-900"
            >
              Log in
            </Link>
            <Link
              to="/login?mode=register"
              onClick={() => setMobileOpen(false)}
              className="rounded-full bg-navy-900 px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Create account
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
