import { useState } from 'react'
import StarRating from '../../components/ui/StarRating'
import { useCustomer } from '../../context/CustomerContext'

export default function CustomerReviews() {
  const { bookings, reviews, addReview, deleteReview } = useCustomer()
  const [reviewingBooking, setReviewingBooking] = useState(null)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')

  const reviewedBookingIds = new Set(reviews.map((r) => r.bookingId))
  const awaitingReview = bookings.filter(
    (b) => b.status === 'COMPLETED' && !reviewedBookingIds.has(b.id)
  )

  const handleReviewSubmit = (event) => {
    event.preventDefault()
    if (!reviewingBooking || !comment.trim()) return
    addReview({ booking: reviewingBooking, rating, comment: comment.trim() })
    setReviewingBooking(null)
    setRating(5)
    setComment('')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          Reviews
        </h1>
        <p className="mt-1 text-sm text-slate-500">Your feedback on completed visits.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Existing reviews */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-7">
          <h2 className="text-base font-bold text-navy-900">Your reviews</h2>

          {reviews.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">You haven&apos;t posted any reviews yet.</p>
          ) : (
            <ul className="mt-5 divide-y divide-slate-100">
              {reviews.map((review) => (
                <li key={review.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-sm font-bold text-navy-900">{review.provider}</span>
                    <StarRating rating={review.rating} />
                    <span className="text-xs text-slate-400">{review.created_at}</span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-400">
                    {review.serviceTitle} · {review.bookingId}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{review.comment}</p>
                  <button
                    type="button"
                    onClick={() => deleteReview(review.id)}
                    className="mt-2.5 cursor-pointer text-xs font-semibold text-rose-600 hover:underline"
                  >
                    Delete review
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Waiting for review */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-5">
          <h2 className="text-base font-bold text-navy-900">Waiting for your review</h2>

          {awaitingReview.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">
              All completed visits have been reviewed.
            </p>
          ) : (
            <ul className="mt-5 space-y-4">
              {awaitingReview.map((booking) => (
                <li
                  key={booking.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-surface/60 p-4"
                >
                  <div>
                    <p className="text-sm font-bold text-navy-900">{booking.serviceTitle}</p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {booking.provider} · {booking.date}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setReviewingBooking(booking)
                      setRating(5)
                      setComment('')
                    }}
                    className="btn-brand-glow cursor-pointer rounded-full bg-brand-500 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-600"
                  >
                    Review
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Write review modal */}
      {reviewingBooking && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setReviewingBooking(null)}
        >
          <form
            onSubmit={handleReviewSubmit}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
          >
            <h3 className="text-lg font-bold text-navy-900">
              Review {reviewingBooking.provider}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {reviewingBooking.serviceTitle} · {reviewingBooking.date}
            </p>

            <div className="mt-5">
              <span className="mb-1.5 block text-xs font-semibold text-navy-900">Rating</span>
              <StarRating rating={rating} size="lg" interactive onChange={setRating} />
            </div>

            <div className="mt-4">
              <label
                htmlFor="review-comment"
                className="mb-1.5 block text-xs font-semibold text-navy-900"
              >
                Comment
              </label>
              <textarea
                id="review-comment"
                rows={3}
                required
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder="Share how the visit went..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 focus:bg-white"
              />
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setReviewingBooking(null)}
                className="flex-1 cursor-pointer rounded-full border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-brand-glow flex-1 cursor-pointer rounded-full bg-brand-500 px-4 py-2.5 text-xs font-semibold text-white"
              >
                Publish review
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
