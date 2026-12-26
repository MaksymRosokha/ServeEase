const STATUS_STYLES = {
  REQUESTED: {
    label: 'Requested',
    badge: 'bg-amber-50 text-amber-800 border-amber-300/70',
    dot: 'bg-amber-500',
  },
  ACCEPTED: {
    label: 'Accepted',
    badge: 'bg-orange-50 text-brand-600 border-brand-400/60',
    dot: 'bg-brand-500',
  },
  IN_PROGRESS: {
    label: 'In progress',
    badge: 'bg-yellow-50 text-yellow-800 border-yellow-400/70',
    dot: 'bg-yellow-600',
    pulse: true,
  },
  COMPLETED: {
    label: 'Completed',
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-300/70',
    dot: 'bg-emerald-600',
  },
  CANCELLED: {
    label: 'Cancelled',
    badge: 'bg-stone-100 text-stone-600 border-stone-300/80',
    dot: 'bg-stone-400',
  },
  REJECTED: {
    label: 'Rejected',
    badge: 'bg-rose-50 text-rose-700 border-rose-300/70',
    dot: 'bg-rose-500',
  },
  APPROVED: {
    label: 'Approved',
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-300/70',
    dot: 'bg-emerald-600',
  },
  PENDING: {
    label: 'Pending',
    badge: 'bg-amber-50 text-amber-800 border-amber-300/70',
    dot: 'bg-amber-500',
  },
  ACTIVE: {
    label: 'Active',
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-300/70',
    dot: 'bg-emerald-600',
  },
  PAUSED: {
    label: 'Paused',
    badge: 'bg-stone-100 text-stone-600 border-stone-300/80',
    dot: 'bg-stone-400',
  },
  HIDDEN: {
    label: 'Hidden',
    badge: 'bg-stone-100 text-stone-600 border-stone-300/80',
    dot: 'bg-stone-400',
  },
  SUSPENDED: {
    label: 'Suspended',
    badge: 'bg-rose-50 text-rose-700 border-rose-300/70',
    dot: 'bg-rose-500',
  },
  OPEN: {
    label: 'Open',
    badge: 'bg-rose-50 text-rose-700 border-rose-300/70',
    dot: 'bg-rose-500',
    pulse: true,
  },
  INVESTIGATING: {
    label: 'Investigating',
    badge: 'bg-amber-50 text-amber-800 border-amber-300/70',
    dot: 'bg-amber-500',
  },
  RESOLVED: {
    label: 'Resolved',
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-300/70',
    dot: 'bg-emerald-600',
  },
  HIGH: {
    label: 'High',
    badge: 'bg-rose-50 text-rose-700 border-rose-300/70',
    dot: 'bg-rose-500',
  },
  MEDIUM: {
    label: 'Medium',
    badge: 'bg-amber-50 text-amber-800 border-amber-300/70',
    dot: 'bg-amber-500',
  },
  LOW: {
    label: 'Low',
    badge: 'bg-stone-100 text-stone-600 border-stone-300/80',
    dot: 'bg-stone-400',
  },
}

export default function StatusBadge({ status, dark = false }) {
  const config = STATUS_STYLES[status] || {
    label: status,
    badge: 'bg-stone-100 text-stone-700 border-stone-300/80',
    dot: 'bg-stone-400',
  }

  const dotClass = `h-1.5 w-1.5 rounded-full ${config.dot}${
    config.pulse ? ' animate-pulse-dot' : ''
  }`

  if (dark) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
        <span className={dotClass} />
        {config.label}
      </span>
    )
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] ${config.badge}`}
    >
      <span className={dotClass} />
      {config.label}
    </span>
  )
}
