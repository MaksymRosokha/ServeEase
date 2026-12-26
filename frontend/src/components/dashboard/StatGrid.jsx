export default function StatGrid({ stats }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`relative overflow-hidden rounded-lg border p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_32px_-22px_rgba(8,9,12,0.45)] ${
            stat.dark
              ? 'border-ink-950 bg-ink-950 text-white'
              : 'border-ink-900/12 bg-white text-ink-950'
          }`}
        >
          {stat.dark && (
            <span className="stat-orb pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-sun/80" />
          )}
          <div className="relative flex items-start justify-between gap-3">
            <p
              className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                stat.dark ? 'text-white/60' : 'text-slate-500'
              }`}
            >
              {stat.label}
            </p>
            <span
              className={`font-display text-xs ${
                stat.dark ? 'text-sun' : 'text-brand-500'
              }`}
            >
              0{index + 1}
            </span>
          </div>
          <p className="relative mt-4 font-display text-4xl font-semibold leading-none tracking-tight">
            {stat.value}
          </p>
          {stat.note && (
            <p
              className={`relative mt-2.5 text-xs font-medium ${
                stat.dark ? 'text-sun' : 'text-slate-500'
              }`}
            >
              {stat.note}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}
