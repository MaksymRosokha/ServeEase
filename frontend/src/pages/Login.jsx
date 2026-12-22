import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'

const INITIAL_FORM = {
  name: '',
  email: '',
  password: '',
  phone: '',
  service_area: '',
  bio: '',
}

export default function Login() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const isRegister = searchParams.get('mode') === 'register'
  const initialRole = searchParams.get('role') === 'PROVIDER' ? 'PROVIDER' : 'CUSTOMER'

  const [role, setRole] = useState(initialRole)
  const [form, setForm] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  const handleModeSwitch = () => {
    setSubmitted(false)
    setForm(INITIAL_FORM)
  }

  return (
    <section className="flex min-h-[calc(100vh-5rem)] items-center justify-center px-6 pb-16 pt-28">
      <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold tracking-tight text-navy-900">
          {isRegister ? 'Create your account' : 'Welcome back'}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          {isRegister
            ? 'Fields match the ServeEase users and provider_profiles schema. Submission will connect to the Spring Boot API.'
            : 'Sign in will connect to the Spring Boot JWT authentication endpoint.'}
        </p>

        {submitted ? (
          <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <h2 className="text-sm font-bold text-navy-900">
              {isRegister ? 'Registration payload ready' : 'Login preview submitted'}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {isRegister ? (
                <>
                  Account for <span className="font-semibold">{form.name}</span> ({form.email}) as{' '}
                  <span className="rounded bg-white px-1.5 py-0.5 font-semibold text-navy-900">
                    {role}
                  </span>
                  {role === 'PROVIDER' && (
                    <>
                      {' '}
                      with profile status{' '}
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 font-semibold text-amber-800">
                        PENDING
                      </span>
                    </>
                  )}
                  .
                </>
              ) : (
                <>Backend authentication for {form.email} is not connected yet.</>
              )}
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-4 w-full cursor-pointer rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              Back to form
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {isRegister && (
              <div>
                <span className="mb-1.5 block text-sm font-medium text-navy-900">
                  Account role
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: 'CUSTOMER', label: 'Customer' },
                    { value: 'PROVIDER', label: 'Service Provider' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setRole(option.value)}
                      className={`cursor-pointer rounded-full px-3 py-2 text-xs font-semibold transition ${
                        role === option.value
                          ? 'bg-navy-900 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-navy-900'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isRegister && (
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-navy-900"
                >
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="Emily Johnson"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-navy-900"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange('email')}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
              />
            </div>

            {isRegister && (
              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-sm font-medium text-navy-900"
                >
                  Phone <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange('phone')}
                  placeholder="+1 (555) 010-2400"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-navy-900"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={isRegister ? 8 : undefined}
                value={form.password}
                onChange={handleChange('password')}
                placeholder={isRegister ? 'At least 8 characters' : 'Enter your password'}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
              />
            </div>

            {isRegister && role === 'PROVIDER' && (
              <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-surface p-4">
                <p className="text-xs leading-relaxed text-slate-600">
                  Provider accounts start with{' '}
                  <span className="font-semibold text-amber-700">PENDING</span> approval
                  status and require admin review before appearing in search.
                </p>

                <div>
                  <label
                    htmlFor="service_area"
                    className="mb-1.5 block text-sm font-medium text-navy-900"
                  >
                    Service area
                  </label>
                  <input
                    id="service_area"
                    name="service_area"
                    type="text"
                    required
                    value={form.service_area}
                    onChange={handleChange('service_area')}
                    placeholder="Downtown, Westside..."
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bio"
                    className="mb-1.5 block text-sm font-medium text-navy-900"
                  >
                    Short bio <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <textarea
                    id="bio"
                    name="bio"
                    rows={2}
                    value={form.bio}
                    onChange={handleChange('bio')}
                    placeholder="Briefly describe your experience and services..."
                    className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn-brand-glow mt-2 w-full cursor-pointer rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              {isRegister ? 'Create account (preview)' : 'Log in (preview)'}
            </button>

            <div className="grid grid-cols-3 gap-2">
              {[
                { role: 'customer', label: 'Customer' },
                { role: 'provider', label: 'Provider' },
                { role: 'admin', label: 'Admin' },
              ].map((item) => (
                <button
                  key={item.role}
                  type="button"
                  onClick={() => navigate(`/${item.role}`)}
                  className="cursor-pointer rounded-full border border-slate-200 px-3 py-2.5 text-xs font-semibold text-navy-900 transition hover:bg-slate-50"
                >
                  {item.label} demo
                </button>
              ))}
            </div>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-slate-500">
          {isRegister ? 'Already have an account? ' : 'New to ServeEase? '}
          <Link
            to={isRegister ? '/login' : '/login?mode=register'}
            onClick={handleModeSwitch}
            className="font-semibold text-brand-500 hover:underline"
          >
            {isRegister ? 'Log in' : 'Create account'}
          </Link>
        </p>
      </div>
    </section>
  )
}
