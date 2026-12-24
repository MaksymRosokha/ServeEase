import { useState } from 'react'
import { useAdmin } from '../../context/AdminContext'

export default function AdminNotifications() {
  const { notifications, markNotificationRead, dismissNotification } = useAdmin()
  const [filter, setFilter] = useState('ALL')

  const visible =
    filter === 'UNREAD' ? notifications.filter((item) => !item.is_read) : notifications

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Provider applications, complaints and account alerts.
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-lg border border-ink-900/10 bg-white p-1 shadow-xs">
          {[
            { value: 'ALL', label: 'All' },
            { value: 'UNREAD', label: 'Unread' },
          ].map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setFilter(tab.value)}
              className={`cursor-pointer rounded-md px-4 py-1.5 text-xs font-semibold transition ${
                filter === tab.value
                  ? 'bg-ink-900 text-white'
                  : 'text-slate-600 hover:text-ink-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden surface-card">
        {visible.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm font-semibold text-ink-900">You&apos;re all caught up</p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {visible.map((item) => (
              <li
                key={item.id}
                className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center sm:px-6"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                      item.is_read ? 'bg-slate-200' : 'bg-brand-500'
                    }`}
                  />
                  <div>
                    <p className="text-sm font-bold text-ink-900">{item.title}</p>
                    <p className="mt-0.5 text-sm text-slate-600">{item.message}</p>
                    <p className="mt-1 text-xs text-slate-400">{item.timeAgo}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 pl-5 sm:pl-0">
                  {!item.is_read && (
                    <button
                      type="button"
                      onClick={() => markNotificationRead(item.id)}
                      className="cursor-pointer text-xs font-semibold text-brand-500 hover:underline"
                    >
                      Mark read
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => dismissNotification(item.id)}
                    className="cursor-pointer text-xs font-semibold text-slate-500 hover:text-ink-900"
                  >
                    Dismiss
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
