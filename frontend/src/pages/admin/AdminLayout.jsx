import { Outlet } from 'react-router-dom'
import DashboardLayout from '../../components/dashboard/DashboardLayout'
import { useAdmin } from '../../context/AdminContext'

export default function AdminLayout() {
  const { user, approvals, unreadCount } = useAdmin()

  const navItems = [
    {
      to: '/admin',
      end: true,
      label: 'Overview',
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      ),
    },
    {
      to: '/admin/customers',
      label: 'Customers',
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3 20a6 6 0 0 1 12 0" strokeLinecap="round" />
          <path d="M16 5.5a3 3 0 0 1 0 5.5M17 14.5a5 5 0 0 1 4 5.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      to: '/admin/providers',
      label: 'Providers',
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      to: '/admin/approvals',
      label: 'Provider approvals',
      badge: approvals.length,
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20a6.5 6.5 0 0 1 11.2-4.5" strokeLinecap="round" />
          <path d="M15.5 17.5l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      to: '/admin/categories',
      label: 'Service categories',
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 3l4 4-4 4-4-4 4-4zM5 13l3 3-3 3-3-3 3-3zM19 13l3 3-3 3-3-3 3-3z" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      to: '/admin/complaints',
      label: 'Complaints',
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9l-5 4V6a1 1 0 0 1 1-1z" strokeLinejoin="round" />
          <path d="M8 9h8M8 12.5h5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      to: '/admin/notifications',
      label: 'Notifications',
      badge: unreadCount,
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path
            d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5m6 0a3 3 0 1 1-6 0"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      to: '/admin/profile',
      label: 'Profile settings',
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20a8 8 0 0 1 16 0" strokeLinecap="round" />
        </svg>
      ),
    },
  ]

  return (
    <DashboardLayout
      navItems={navItems}
      user={user}
      unreadCount={unreadCount}
      notificationsPath="/admin/notifications"
      roleLabel="Platform admin"
      roleKey="admin"
    >
      <Outlet />
    </DashboardLayout>
  )
}
