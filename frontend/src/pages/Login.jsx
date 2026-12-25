import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Logo from '../components/Logo'
import ImageUploadField from '../components/ui/ImageUploadField'
import { useAdmin } from '../context/AdminContext'

const INITIAL_FORM = {
  name: '',
  email: '',
  password: '',
  phone: '',
  service_area: '',
  bio: '',
  identityDocument: '',
  certificate: '',
}

const INPUT_CLASS =
  'w-full rounded-md border border-ink-900/15 bg-slate-50 px-4 py-2.5 text-sm text-ink-950 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/15'

const LABEL_CLASS = 'mb-1.5 block text-sm font-semibold text-ink-950'

export default function Login() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { submitProviderApplication } = useAdmin()
  const isRegister = searchParams.get('mode') === 'register'
  const initialRole = searchParams.get('role') === 'PROVIDER' ? 'PROVIDER' : 'CUSTOMER'

  const [role, setRole] = useState(initialRole)
  const [form, setForm] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)
  const [formError, setFormError] = useState('')

  const handleChange = (field) => (event) => {
    setFormError('')
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (isRegister && role === 'PROVIDER') {
      if (!form.identityDocument || !form.certificate) {
        setFormError('Upload both your identity document and trade certificate to register.')
        return
      }

      submitProviderApplication({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        serviceArea: form.service_area.trim(),
        bio: form.bio.trim(),
        identityDocument: form.identityDocument,
        certificate: form.certificate,
      })
    }

    setFormError('')
    setSubmitted(true)
  }

  const handleModeSwitch = () => {
    setSubmitted(false)
    setFormError('')
    setForm(INITIAL_FORM)
  }

  return (
    <section className="bg-surface px-5 pb-16 pt-28 sm:px-6">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-xl border border-ink-900/12 bg-white shadow-[0_32px_70px_-48px_rgba(8,9,12,0.65)] lg:grid-cols-12">
        {/* Editorial side panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-ink-950 p-10 text-white lg:col-span-5 lg:flex">
          <svg
            className="pointer-events-none absolute -bottom-20 -right-16 h-80 w-80 text-brand-500/35"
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

          <Link to="/" className="relative inline-flex items-center gap-2.5 text-white">
            <Logo className="h-8 w-8" />
            <span className="font-display text-xl font-semibold tracking-tight">ServeEase</span>
          </Link>

          <div className="relative py-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sun">
              Home services, sorted
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.02] tracking-tight xl:text-5xl">
              Good help is closer than you think.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              One account to book trusted local pros, follow every visit and leave
              a review when the job is done.
            </p>
          </div>

          <ul className="relative space-y-3 border-t border-white/10 pt-6 text-sm text-slate-200">
            {[
              'Upfront starting prices',
              'Live booking status updates',
              'Vetted local professionals',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Form panel */}
        <div className="p-7 sm:p-10 lg:col-span-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-500">
            {isRegister ? 'Join ServeEase' : 'Welcome back'}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl">
            {isRegister ? 'Create your account' : 'Sign in to your account'}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-500">
            {isRegister
              ? 'Fields match the ServeEase users and provider_profiles schema. Submission will connect to the Spring Boot API.'
              : 'Sign in will connect to the Spring Boot JWT authentication endpoint.'}
          </p>

          {submitted ? (
            <div className="mt-6 rounded-lg border border-emerald-300/70 bg-emerald-50 p-5">
              <h2 className="text-lg font-semibold text-ink-950">
                {isRegister ? 'Registration payload ready' : 'Login preview submitted'}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {isRegister ? (
                  <>
                    Account for <span className="font-semibold">{form.name}</span> ({form.email}) as{' '}
                    <span className="rounded bg-white px-1.5 py-0.5 font-semibold text-ink-950">
                      {role}
                    </span>
                    {role === 'PROVIDER' && (
                      <>
                        {' '}
                        with profile status{' '}
                        <span className="rounded bg-amber-100 px-1.5 py-0.5 font-semibold text-amber-800">
                          PENDING
                        </span>{' '}
                        and identity/trade documents attached for admin review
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
                className="mt-4 w-full cursor-pointer rounded-md bg-ink-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-800"
              >
                Back to form
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              {isRegister && (
                <div>
                  <span className={LABEL_CLASS}>Account role</span>
                  <div className="grid grid-cols-2 gap-1.5 rounded-md border border-ink-900/10 bg-surface/70 p-1.5">
                    {[
                      { value: 'CUSTOMER', label: 'Customer' },
                      { value: 'PROVIDER', label: 'Service Provider' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setRole(option.value)}
                        className={`cursor-pointer rounded-md px-3 py-2 text-xs font-semibold transition ${
                          role === option.value
                            ? 'bg-ink-950 text-white'
                            : 'text-slate-600 hover:bg-white hover:text-ink-950'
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
                  <label htmlFor="name" className={LABEL_CLASS}>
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
                    className={INPUT_CLASS}
                  />
                </div>
              )}

              <div>
                <label htmlFor="email" className={LABEL_CLASS}>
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
                  className={INPUT_CLASS}
                />
              </div>

              {isRegister && (
                <div>
                  <label htmlFor="phone" className={LABEL_CLASS}>
                    Phone <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange('phone')}
                    placeholder="+1 (555) 010-2400"
                    className={INPUT_CLASS}
                  />
                </div>
              )}

              <div>
                <label htmlFor="password" className={LABEL_CLASS}>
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
                  className={INPUT_CLASS}
                />
              </div>

              {isRegister && role === 'PROVIDER' && (
                <div className="space-y-4 rounded-lg border border-ink-900/12 bg-surface/70 p-4">
                  <p className="text-xs leading-relaxed text-slate-600">
                    Provider accounts start with{' '}
                    <span className="font-semibold text-amber-700">PENDING</span> approval
                    status and require admin review before appearing in search.
                  </p>

                  <div>
                    <label htmlFor="service_area" className={LABEL_CLASS}>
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
                      className="w-full rounded-md border border-ink-900/15 bg-white px-4 py-2.5 text-sm text-ink-950 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15"
                    />
                  </div>

                  <div>
                    <label htmlFor="bio" className={LABEL_CLASS}>
                      Short bio <span className="font-normal text-slate-400">(optional)</span>
                    </label>
                    <textarea
                      id="bio"
                      name="bio"
                      rows={2}
                      value={form.bio}
                      onChange={handleChange('bio')}
                      placeholder="Briefly describe your experience and services..."
                      className="w-full resize-none rounded-md border border-ink-900/15 bg-white px-4 py-2.5 text-sm text-ink-950 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <ImageUploadField
                      id="identity-document"
                      label="Identity document *"
                      value={form.identityDocument}
                      onChange={(identityDocument) =>
                        setForm((prev) => ({ ...prev, identityDocument }))
                      }
                      hint="Passport or ID. JPG, PNG or WebP, up to 2 MB."
                      previewClassName="aspect-[4/3] w-full"
                    />
                    <ImageUploadField
                      id="trade-certificate"
                      label="Trade certificate *"
                      value={form.certificate}
                      onChange={(certificate) =>
                        setForm((prev) => ({ ...prev, certificate }))
                      }
                      hint="Certificate or licence. JPG, PNG or WebP, up to 2 MB."
                      previewClassName="aspect-[4/3] w-full"
                    />
                  </div>
                </div>
              )}

              {formError && (
                <p className="rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="btn-brand-glow mt-2 w-full cursor-pointer rounded-md bg-brand-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-600"
              >
                {isRegister ? 'Create account' : 'Log in'}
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
                    className="cursor-pointer rounded-md border border-ink-900/15 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-ink-950 transition hover:border-ink-900/30 hover:bg-surface"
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
              className="font-bold text-brand-500 hover:underline"
            >
              {isRegister ? 'Log in' : 'Create account'}
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
