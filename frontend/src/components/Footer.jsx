import { Link } from 'react-router-dom'
import Logo from './Logo'

const CURRENT_YEAR = new Date().getFullYear()

const QUICK_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Professionals', href: '#providers' },
  { label: 'How it works', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const TRADE_LINKS = [
  'Electrical',
  'Plumbing',
  'Home cleaning',
  'Appliance repair',
  'Painting',
  'Garden care',
]

export default function Footer({ onSelectCategory }) {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5 text-white">
              <Logo className="h-7 w-7" />
              <span className="text-lg font-bold tracking-tight">ServeEase</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Trusted local professionals for electrical work, plumbing, cleaning,
              and home repairs. Simple booking with clear status tracking from
              request to completion.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {TRADE_LINKS.map((category) => (
                <li key={category}>
                  <a
                    href="#services"
                    onClick={() => onSelectCategory?.(category)}
                    className="transition-colors hover:text-white"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Account
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/login" className="transition-colors hover:text-white">
                  Log in
                </Link>
              </li>
              <li>
                <Link
                  to="/login?mode=register"
                  className="transition-colors hover:text-white"
                >
                  Create account
                </Link>
              </li>
              <li>
                <Link
                  to="/login?mode=register&role=PROVIDER"
                  className="transition-colors hover:text-white"
                >
                  Become a provider
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} ServeEase. All rights reserved.</p>
          <p>Demo frontend with sample data.</p>
        </div>
      </div>
    </footer>
  )
}
