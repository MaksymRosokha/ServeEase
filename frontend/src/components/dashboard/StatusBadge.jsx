const STATUS_STYLES = {
  REQUESTED: {
    label: 'Requested',
    badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/70',
    dot: 'bg-amber-500',
  },
  ACCEPTED: {
    label: 'Accepted',
    badge: 'bg-blue-50 text-brand-600 ring-1 ring-blue-200/70',
    dot: 'bg-brand-500',
  },
  IN_PROGRESS: {
    label: 'In progress',
    badge: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200/70',
    dot: 'bg-indigo-500',
  },
  COMPLETED: {
    label: 'Completed',
    badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70',
    dot: 'bg-emerald-500',
  },
  CANCELLED: {
    label: 'Cancelled',
    badge: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200',
    dot: 'bg-slate-400',
  },
  REJECTED: {
    label: 'Rejected',
    badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/70',
    dot: 'bg-rose-500',
  },
  APPROVED: {
    label: 'Approved',
    badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70',
    dot: 'bg-emerald-500',
  },
  PENDING: {
    label: 'Pending',
    badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/70',
    dot: 'bg-amber-500',
  },
  ACTIVE: {
    label: 'Active',
    badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70',
    dot: 'bg-emerald-500',
  },
  PAUSED: {
    label: 'Paused',
    badge: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200',
    dot: 'bg-slate-400',
  },
  HIDDEN: {
    label: 'Hidden',
    badge: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200',
    dot: 'bg-slate-400',
  },
  SUSPENDED: {
    label: 'Suspended',
    badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/70',
    dot: 'bg-rose-500',
  },
  OPEN: {
    label: 'Open',
    badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/70',
    dot: 'bg-rose-500',
  },
  INVESTIGATING: {
    label: 'Investigating',
    badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/70',
    dot: 'bg-amber-500',
  },
  RESOLVED: {
    label: 'Resolved',
    badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70',
    dot: 'bg-emerald-500',
  },
  HIGH: {
    label: 'High',
    badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/70',
    dot: 'bg-rose-500',
  },
  MEDIUM: {
    label: 'Medium',
    badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/70',
    dot: 'bg-amber-500',
  },
  LOW: {
    label: 'Low',
    badge: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200',
    dot: 'bg-slate-400',
  },
}

export default function StatusBadge({ status, dark = false }) {
  const config = STATUS_STYLES[status] || {
    label: status,
    badge: 'bg-slate-100 text-slate-700',
    dot: 'bg-slate-400',
  }

  if (dark) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy-900 shadow-xs">
        <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
        {config.label}
      </span>
    )
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${config.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  )
}
