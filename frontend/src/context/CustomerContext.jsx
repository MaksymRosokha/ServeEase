import { createContext, useContext, useMemo, useState } from 'react'
import {
  INITIAL_CUSTOMER_BOOKINGS,
  INITIAL_CUSTOMER_NOTIFICATIONS,
  INITIAL_CUSTOMER_REVIEWS,
  INITIAL_CUSTOMER_USER,
} from '../data/mockData'

const CustomerContext = createContext(null)

export function CustomerProvider({ children }) {
  const [user, setUser] = useState(INITIAL_CUSTOMER_USER)
  const [bookings, setBookings] = useState(INITIAL_CUSTOMER_BOOKINGS)
  const [reviews, setReviews] = useState(INITIAL_CUSTOMER_REVIEWS)
  const [notifications, setNotifications] = useState(INITIAL_CUSTOMER_NOTIFICATIONS)
  const [complaints, setComplaints] = useState([])
  const [savedProviderIds, setSavedProviderIds] = useState([
    'james-miller',
    'daniel-carter',
    'michael-bennett',
  ])

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.is_read).length,
    [notifications]
  )

  const createBooking = ({ service, slotTime, address, notes }) => {
    const nextNumber = 2482 + bookings.length
    const newId = `SE-${nextNumber}`
    const nowLabel = '22 Dec 2026, 12:45'

    const newBooking = {
      id: newId,
      serviceId: service.id,
      serviceTitle: service.title,
      category: service.category,
      provider: service.provider,
      providerSpecialty: service.category,
      date: '28 Dec 2026',
      time: slotTime,
      amount: service.price,
      status: 'REQUESTED',
      address,
      notes,
      image: service.image,
      statusHistory: [
        { to_status: 'REQUESTED', changed_by: user.name, changed_at: nowLabel },
      ],
    }

    setBookings((prev) => [newBooking, ...prev])
    setNotifications((prev) => [
      {
        id: Date.now(),
        bookingId: newId,
        title: 'Booking request sent',
        message: `${service.title} with ${service.provider} on 28 Dec at ${slotTime}.`,
        timeAgo: 'Just now',
        is_read: false,
      },
      ...prev,
    ])
    return newBooking
  }

  const cancelBooking = (bookingId) => {
    setBookings((prev) =>
      prev.map((booking) => {
        if (booking.id !== bookingId) return booking
        if (booking.status !== 'REQUESTED' && booking.status !== 'ACCEPTED') return booking
        return {
          ...booking,
          status: 'CANCELLED',
          statusHistory: [
            ...booking.statusHistory,
            {
              to_status: 'CANCELLED',
              changed_by: user.name,
              changed_at: '22 Dec 2026, 12:50',
            },
          ],
        }
      })
    )
    setNotifications((prev) => [
      {
        id: Date.now(),
        bookingId,
        title: 'Booking cancelled',
        message: `Booking ${bookingId} was cancelled and the time slot has been released.`,
        timeAgo: 'Just now',
        is_read: false,
      },
      ...prev,
    ])
  }

  const addReview = ({ booking, rating, comment }) => {
    const newReview = {
      id: Date.now(),
      bookingId: booking.id,
      provider: booking.provider,
      serviceTitle: booking.serviceTitle,
      rating,
      comment,
      created_at: '22 Dec 2026',
    }
    setReviews((prev) => [newReview, ...prev])
  }

  const deleteReview = (reviewId) => {
    setReviews((prev) => prev.filter((item) => item.id !== reviewId))
  }

  const fileComplaint = ({ bookingId, description }) => {
    const newComplaint = {
      id: `C-${109 + complaints.length}`,
      booking_id: bookingId,
      customer_id: user.id,
      description,
      status: 'OPEN',
      created_at: '22 Dec 2026',
    }
    setComplaints((prev) => [newComplaint, ...prev])
    return newComplaint
  }

  const markNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, is_read: true } : item))
    )
  }

  const dismissNotification = (id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id))
  }

  const toggleSavedProvider = (providerId) => {
    setSavedProviderIds((prev) =>
      prev.includes(providerId)
        ? prev.filter((id) => id !== providerId)
        : [...prev, providerId]
    )
  }

  const updateProfile = (updates) => {
    setUser((prev) => ({ ...prev, ...updates }))
  }

  const updatePreferences = (key) => {
    setUser((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [key]: !prev.preferences[key],
      },
    }))
  }

  const value = {
    user,
    bookings,
    reviews,
    notifications,
    complaints,
    savedProviderIds,
    unreadCount,
    createBooking,
    cancelBooking,
    addReview,
    deleteReview,
    fileComplaint,
    markNotificationRead,
    dismissNotification,
    toggleSavedProvider,
    updateProfile,
    updatePreferences,
  }

  return <CustomerContext.Provider value={value}>{children}</CustomerContext.Provider>
}

export function useCustomer() {
  const ctx = useContext(CustomerContext)
  if (!ctx) {
    throw new Error('useCustomer must be used inside CustomerProvider')
  }
  return ctx
}
