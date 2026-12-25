import { useMemo, useState } from 'react'
import {
  ADMIN_USER,
  INITIAL_ADMIN_APPROVALS,
  INITIAL_ADMIN_BOOKINGS,
  INITIAL_ADMIN_CATEGORIES,
  INITIAL_ADMIN_COMPLAINTS,
  INITIAL_ADMIN_CUSTOMERS,
  INITIAL_ADMIN_NOTIFICATIONS,
  INITIAL_ADMIN_PROVIDERS,
} from '../data/mockData'
import { AdminContext } from './AdminContext'

export function AdminProvider({ children }) {
  const [user, setUser] = useState(ADMIN_USER)
  const [customers, setCustomers] = useState(INITIAL_ADMIN_CUSTOMERS)
  const [providers, setProviders] = useState(INITIAL_ADMIN_PROVIDERS)
  const [approvals, setApprovals] = useState(INITIAL_ADMIN_APPROVALS)
  const [categories, setCategories] = useState(INITIAL_ADMIN_CATEGORIES)
  const [bookings] = useState(INITIAL_ADMIN_BOOKINGS)
  const [complaints, setComplaints] = useState(INITIAL_ADMIN_COMPLAINTS)
  const [notifications, setNotifications] = useState(INITIAL_ADMIN_NOTIFICATIONS)

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.is_read).length,
    [notifications]
  )

  const pushNotification = (title, message) => {
    setNotifications((prev) => [
      {
        id: Date.now(),
        title,
        message,
        timeAgo: 'Just now',
        is_read: false,
      },
      ...prev,
    ])
  }

  const toggleCustomerActive = (customerId) => {
    setCustomers((prev) =>
      prev.map((customer) =>
        customer.id === customerId
          ? { ...customer, is_active: !customer.is_active }
          : customer
      )
    )
  }

  const toggleProviderActive = (providerId) => {
    setProviders((prev) =>
      prev.map((provider) =>
        provider.id === providerId
          ? { ...provider, is_active: !provider.is_active }
          : provider
      )
    )
  }

  const submitProviderApplication = (data) => {
    const id = `application-${Date.now()}`
    const area = data.serviceArea || 'Not specified'
    const application = {
      id,
      name: data.name,
      trade: 'Service provider',
      area,
      experience: 'New applicant',
      bio: data.bio || 'No bio provided.',
      documents: {
        identity: data.identityDocument || '',
        certificate: data.certificate || '',
      },
    }

    setApprovals((prev) => [application, ...prev])
    setProviders((prev) => [
      ...prev,
      {
        id,
        name: data.name,
        specialty: 'Service provider',
        area,
        rating: 0,
        jobs: 0,
        approval_status: 'PENDING',
        is_active: true,
      },
    ])
    pushNotification(
      'New provider application',
      `${data.name} applied to offer services in ${area}.`
    )

    return id
  }

  const approveProvider = (approvalId) => {
    const target = approvals.find((item) => item.id === approvalId)
    if (!target) return

    setApprovals((prev) => prev.filter((item) => item.id !== approvalId))
    setProviders((prev) => {
      const exists = prev.some((provider) => provider.id === approvalId)
      if (!exists) {
        return [
          ...prev,
          {
            id: approvalId,
            name: target.name,
            specialty: target.trade,
            area: target.area,
            rating: 0,
            jobs: 0,
            approval_status: 'APPROVED',
            is_active: true,
          },
        ]
      }
      return prev.map((provider) =>
        provider.id === approvalId
          ? { ...provider, approval_status: 'APPROVED', is_active: true }
          : provider
      )
    })
    pushNotification(
      'Provider approved',
      `${target.name} (${target.trade}) can now appear in search and receive bookings.`
    )
  }

  const rejectProvider = (approvalId) => {
    const target = approvals.find((item) => item.id === approvalId)
    if (!target) return

    setApprovals((prev) => prev.filter((item) => item.id !== approvalId))
    setProviders((prev) => prev.filter((provider) => provider.id !== approvalId))
    pushNotification(
      'Provider application rejected',
      `${target.name}'s application was rejected and removed from the platform.`
    )
  }

  const addCategory = (data) => {
    const name = data.name.trim()
    setCategories((prev) => [
      {
        id: Date.now(),
        name,
        description: data.description.trim(),
        serviceCount: 0,
        is_active: true,
        image: data.image || '',
        imagePosition: data.imagePosition || 'object-center',
        iconType: /plumb/i.test(name) ? 'plumbing' : 'painting',
      },
      ...prev,
    ])
  }

  const updateCategory = (categoryId, data) => {
    setCategories((prev) =>
      prev.map((category) =>
        category.id === categoryId
          ? {
              ...category,
              name: data.name.trim(),
              description: data.description.trim(),
              image: data.image || '',
              imagePosition: data.imagePosition || 'object-center',
            }
          : category
      )
    )
  }

  const toggleCategoryActive = (categoryId) => {
    setCategories((prev) =>
      prev.map((category) =>
        category.id === categoryId
          ? { ...category, is_active: !category.is_active }
          : category
      )
    )
  }

  const updateComplaint = (complaintId, updates) => {
    const target = complaints.find((item) => item.id === complaintId)
    if (!target) return

    setComplaints((prev) =>
      prev.map((item) =>
        item.id === complaintId ? { ...item, ...updates } : item
      )
    )

    if (updates.status && updates.status !== target.status) {
      const labels = {
        OPEN: 'Complaint reopened',
        INVESTIGATING: 'Complaint under investigation',
        RESOLVED: 'Complaint resolved',
      }
      pushNotification(
        labels[updates.status] || 'Complaint updated',
        `${target.id} (${target.customer}): ${target.title}`
      )
    }
  }

  const updateProfile = (updates) => {
    setUser((prev) => ({ ...prev, ...updates }))
  }

  const markNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, is_read: true } : item))
    )
  }

  const dismissNotification = (id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id))
  }

  const value = {
    user,
    customers,
    providers,
    approvals,
    categories,
    bookings,
    complaints,
    notifications,
    unreadCount,
    toggleCustomerActive,
    toggleProviderActive,
    submitProviderApplication,
    approveProvider,
    rejectProvider,
    addCategory,
    updateCategory,
    toggleCategoryActive,
    updateComplaint,
    updateProfile,
    markNotificationRead,
    dismissNotification,
  }

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
}
