import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import Logo from '../Logo'
import ThemeToggle from '../ui/ThemeToggle'
import { useAuth } from '../../context/AuthContext'

export default function DashboardLayout({
  navItems,
  user,
  unreadCount = 0,
  notificationsPath = '/customer/notifications',
  roleLabel = 'Customer',
  roleKey = 'customer',
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { logout } = useAuth()

  const handleLogout = async () => {
    setSidebarOpen(false)
    await logout()
    navigate('/login')
  }

  const activeNav =
    navItems.find((item) =>
      item.end
        ? location.pathname === item.to
        : location.pathname === item.to || location.pathname.startsWith(`${item.to}/`)
    ) || navItems[0]

  const initials = user.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const SidebarContent = (
    <div className="relative flex h-full flex-col overflow-hidden border-r border-white/10 bg-ink-950 text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-sidebar-glow absolute -right-24 top-8 h-60 w-60 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="animate-sidebar-glow-reverse absolute -left-20 bottom-14 h-52 w-52 rounded-full bg-sun/10 blur-3xl" />
      </div>

      <div className="relative flex h-20 items-center justify-between px-5">
        <Link to="/" className="inline-flex items-center gap-2.5 text-white">
          <Logo className="h-8 w-8" />
          <span className="font-display text-xl font-semibold tracking-tight">ServeEase</span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-white/55 hover:bg-white/10 hover:text-white lg:hidden"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className="relative px-5 pb-2">
        <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
          <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-sun" />
          {roleLabel} workspace
        </p>
      </div>

      <nav className="relative flex-1 space-y-1 overflow-y-auto px-3 py-3" aria-label="Dashboard">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center justify-between rounded-md px-3.5 py-2.5 text-sm font-semibold transition-all ${
                isActive
                  ? 'bg-brand-500 text-white shadow-[inset_4px_0_0_0_#c9f24d]'
                  : 'text-white/60 hover:bg-white/[0.06] hover:text-white'
              }`
            }
          >
            <span className="flex items-center gap-3">
              {item.icon}
              <span>{item.label}</span>
            </span>
            {item.badge > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-md bg-sun px-1.5 text-[11px] font-bold text-ink-950">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="relative border-t border-white/10 p-4">
        <div className="grid grid-cols-2 gap-1.5">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-2 text-xs font-semibold text-white/65 transition hover:bg-white/10 hover:text-white"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M14 5h5v5M10 14L19 5M19 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Public site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-2 text-xs font-semibold text-white/65 transition hover:bg-white/10 hover:text-white"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Log out
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-surface text-ink-900">
      {/* Desktop sidebar */}
      <aside className="hidden w-68 shrink-0 lg:block">
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {/* Mobile sidebar drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-ink-950/55 backdrop-blur-xs animate-fade-in"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative z-10 w-68 max-w-[82vw] animate-drawer-in">
            {SidebarContent}
          </div>
        </div>
      )}

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-3 border-b border-ink-900/10 bg-surface/90 px-5 backdrop-blur-md lg:px-9">
          <span
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden"
            aria-hidden="true"
          >
            <span className="animate-header-beam block h-full w-1/3 bg-gradient-to-r from-transparent via-brand-500/70 to-transparent" />
          </span>
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-ink-900/15 bg-white text-ink-950 hover:bg-white/70 lg:hidden"
            >
              <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </button>
            <div className="leading-tight">
              <p className="hidden items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-900/45 sm:flex">
                <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {roleLabel} workspace
              </p>
              <p className="font-display text-lg font-semibold text-ink-950">
                {activeNav?.label || 'Dashboard'}
              </p>
            </div>
          </div>

          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
            <label className="hidden items-center gap-2 rounded-md border border-ink-900/15 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 sm:inline-flex">
              <span className="hidden text-[10px] font-bold uppercase tracking-wider text-slate-400 md:inline">
                View as
              </span>
              <select
                value={roleKey}
                onChange={(event) => navigate(`/${event.target.value}`)}
                aria-label="Switch demo role"
                className="cursor-pointer bg-transparent text-xs font-bold text-ink-950 outline-none"
              >
                <option value="customer">Customer</option>
                <option value="provider">Provider</option>
                <option value="admin">Admin</option>
              </select>
            </label>

            <ThemeToggle />

            <Link
              to={notificationsPath}
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-md border border-ink-900/15 bg-white text-ink-900/70 transition hover:border-ink-900/30 hover:text-ink-950"
            >
              <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path
                  d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5m6 0a3 3 0 1 1-6 0"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {unreadCount > 0 && (
                <span className="animate-badge-pulse absolute -right-1.5 -top-1.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-md bg-brand-500 px-1 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </Link>

            <div className="flex min-w-0 items-center gap-2.5 border-l border-ink-900/10 pl-3.5">
              {user.photo ? (
                <img
                  src={user.photo}
                  alt={user.name}
                  className="h-9 w-9 shrink-0 rounded-md object-cover"
                />
              ) : (
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand-500 text-xs font-bold text-white">
                  {initials}
                </div>
              )}
              <div className="hidden min-w-0 max-w-[10rem] leading-tight sm:block lg:max-w-[14rem]">
                <p className="truncate text-xs font-bold text-ink-950" title={user.name}>
                  {user.name}
                </p>
                <p className="truncate text-[11px] text-slate-500">{roleLabel}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-7 lg:p-9">
          <div key={location.pathname} className="dashboard-page mx-auto max-w-6xl animate-page-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
