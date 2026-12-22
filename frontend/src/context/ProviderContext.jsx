import { createContext, useContext, useMemo, useState } from 'react'
import {
  INITIAL_PROVIDER_NOTIFICATIONS,
  INITIAL_PROVIDER_REQUESTS,
  INITIAL_PROVIDER_REVIEWS,
  INITIAL_PROVIDER_SERVICES,
  INITIAL_PROVIDER_SLOTS,
  INITIAL_PROVIDER_USER,
} from '../data/mockData'

const ProviderContext = createContext(null)

export function ProviderProvider({ children }) {
  const [user, setUser] = useState(INITIAL_PROVIDER_USER)
  const [services, setServices] = useState(INITIAL_PROVIDER_SERVICES)
  const [requests, setRequests] = useState(INITIAL_PROVIDER_REQUESTS)
  const [reviews, setReviews] = useState(INITIAL_PROVIDER_REVIEWS)
  const [notifications, setNotifications] = useState(INITIAL_PROVIDER_NOTIFICATIONS)
  const [openSlots, setOpenSlots] = useState(INITIAL_PROVIDER_SLOTS)
  const [awayMode, setAwayMode] = useState(false)

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.is_read).length,
    [notifications]
  )

  const acceptRequest = (bookingId) => {
    const target = requests.find((r) => r.id === bookingId)
    if (!target || target.status !== 'REQUESTED') return

    let autoRejectedCount = 0
    setRequests((prev) =>
      prev.map((item) => {
        if (item.id === bookingId) {
          return { ...item, status: 'ACCEPTED' }
        }
        if (item.status === 'REQUESTED' && item.slotKey === target.slotKey) {
          autoRejectedCount += 1
          return { ...item, status: 'REJECTED' }
        }
        return item
      })
    )

    setNotifications((prev) => [
      {
        id: Date.now(),
        title: `Accepted ${bookingId}`,
        message:
          autoRejectedCount > 0
            ? `Confirmed ${target.customer}'s visit. ${autoRejectedCount} competing pending request(s) for the same slot were auto-rejected.`
            : `Confirmed ${target.customer}'s visit for ${target.date} at ${target.time}.`,
        timeAgo: 'Just now',
        is_read: false,
      },
      ...prev,
    ])
  }

  const declineRequest = (bookingId) => {
    setRequests((prev) =>
      prev.map((item) =>
        item.id === bookingId && item.status === 'REQUESTED'
          ? { ...item, status: 'REJECTED' }
          : item
      )
    )
  }

  const startWork = (bookingId) => {
    setRequests((prev) =>
      prev.map((item) =>
        item.id === bookingId && item.status === 'ACCEPTED'
          ? { ...item, status: 'IN_PROGRESS' }
          : item
      )
    )
  }

  const completeWork = (bookingId) => {
    setRequests((prev) =>
      prev.map((item) =>
        item.id === bookingId && item.status === 'IN_PROGRESS'
          ? { ...item, status: 'COMPLETED' }
          : item
      )
    )
  }

  const cancelAccepted = (bookingId, reason) => {
    setRequests((prev) =>
      prev.map((item) =>
        item.id === bookingId && item.status === 'ACCEPTED'
          ? { ...item, status: 'CANCELLED', cancelReason: reason }
          : item
      )
    )
  }

  const addService = (data) => {
    setServices((prev) => [
      {
        id: Date.now(),
        ...data,
        price: Number(data.price),
        duration_min: Number(data.duration_min),
        is_active: true,
        iconType: data.category === 'Plumbing' ? 'plumbing' : 'painting',
      },
      ...prev,
    ])
  }

  const updateService = (id, data) => {
    setServices((prev) =>
      prev.map((svc) =>
        svc.id === id
          ? {
              ...svc,
              ...data,
              price: Number(data.price),
              duration_min: Number(data.duration_min),
            }
          : svc
      )
    )
  }

  const toggleServiceActive = (id) => {
    setServices((prev) =>
      prev.map((svc) => (svc.id === id ? { ...svc, is_active: !svc.is_active } : svc))
    )
  }

  const deleteService = (id) => {
    setServices((prev) => prev.filter((svc) => svc.id !== id))
  }

  const toggleSlot = (slotKey) => {
    setOpenSlots((prev) =>
      prev.includes(slotKey) ? prev.filter((s) => s !== slotKey) : [...prev, slotKey]
    )
  }

  const replyToReview = (reviewId, reply) => {
    setReviews((prev) =>
      prev.map((rev) => (rev.id === reviewId ? { ...rev, reply } : rev))
    )
  }

  const markNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, is_read: true } : item))
    )
  }

  const dismissNotification = (id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id))
  }

  const updateProfile = (updates) => {
    setUser((prev) => ({ ...prev, ...updates }))
  }

  const updatePreferences = (key) => {
    setUser((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, [key]: !prev.preferences[key] },
    }))
  }

  const value = {
    user,
    services,
    requests,
    reviews,
    notifications,
    openSlots,
    awayMode,
    unreadCount,
    setAwayMode,
    acceptRequest,
    declineRequest,
    startWork,
    completeWork,
    cancelAccepted,
    addService,
    updateService,
    toggleServiceActive,
    deleteService,
    toggleSlot,
    replyToReview,
    markNotificationRead,
    dismissNotification,
    updateProfile,
    updatePreferences,
  }

  return <ProviderContext.Provider value={value}>{children}</ProviderContext.Provider>
}

export function useProvider() {
  const ctx = useContext(ProviderContext)
  if (!ctx) throw new Error('useProvider must be used inside ProviderProvider')
  return ctx
}
