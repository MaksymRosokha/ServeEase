export default function StatGrid({ stats }) {
  return (
    <div className="grid overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-slate-100">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`p-6 ${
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
          <p className="mt-2.5 text-3xl font-extrabold tracking-tight">{stat.value}</p>
          {stat.note && (
            <p
              className={`mt-1 text-xs ${
                stat.dark ? 'text-cyan-accent' : 'text-slate-400'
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
