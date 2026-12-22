export default function TradeIconTile({ type, className = '' }) {
  if (type === 'plumbing') {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-brand-600 text-cyan-accent ${className}`}
      >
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
    <div
      className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 via-navy-800 to-brand-500 text-white ${className}`}
    >
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="4" width="13" height="6" rx="1.5" />
        <path d="M17 7h2a1 1 0 0 1 1 1v2.5a1.5 1.5 0 0 1-1.5 1.5H12v3" strokeLinecap="round" />
        <rect x="10.25" y="15" width="3.5" height="5.5" rx="1" />
      </svg>
    </div>
  )
}
