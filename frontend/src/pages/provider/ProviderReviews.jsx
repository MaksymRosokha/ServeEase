import { useState } from 'react'
import StarRating from '../../components/ui/StarRating'
import { useProvider } from '../../context/ProviderContext'

export default function ProviderReviews() {
  const { reviews, replyToReview } = useProvider()
  const [drafts, setDrafts] = useState({})

  const avg =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '0.0'

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
        Customer reviews
      </h1>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Rating summary */}
        <div className="h-fit rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-4">
          <p className="text-5xl font-extrabold tracking-tight text-navy-900">{avg}</p>
          <div className="mt-2">
            <StarRating rating={Number(avg)} size="md" />
          </div>
          <p className="mt-1.5 text-xs text-slate-500">{reviews.length} reviews</p>

          <ul className="mt-6 space-y-2.5">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = reviews.filter((r) => r.rating === star).length
              const pct = reviews.length > 0 ? (count / reviews.length) * 100 : 0
              return (
                <li key={star} className="flex items-center gap-3 text-xs">
                  <span className="w-3 font-semibold text-navy-900">{star}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <div
                      style={{ width: `${pct}%` }}
                      className="h-full rounded-full bg-brand-500"
                    />
                  </div>
                  <span className="w-4 text-right text-slate-500">{count}</span>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Review list */}
        <div className="space-y-4 lg:col-span-8">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-sm font-bold text-navy-900">{review.customer}</span>
                <StarRating rating={review.rating} />
                <span className="text-xs text-slate-400">{review.date}</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{review.comment}</p>

              {review.reply ? (
                <div className="mt-4 rounded-2xl bg-surface px-4 py-3 text-xs text-slate-700">
                  <span className="font-semibold text-navy-900">Your reply: </span>
                  {review.reply}
                </div>
              ) : (
                <form
                  onSubmit={(event) => {
                    event.preventDefault()
                    const text = (drafts[review.id] || '').trim()
                    if (!text) return
                    replyToReview(review.id, text)
                  }}
                  className="mt-4 flex gap-2.5"
                >
                  <input
                    type="text"
                    value={drafts[review.id] || ''}
                    onChange={(event) =>
                      setDrafts((prev) => ({ ...prev, [review.id]: event.target.value }))
                    }
                    placeholder="Write a reply"
                    className="flex-1 rounded-xl border border-slate-200 bg-surface px-3.5 py-2 text-sm outline-none focus:border-brand-500 focus:bg-white"
                  />
                  <button
                    type="submit"
                    className="btn-brand-glow cursor-pointer rounded-full bg-brand-500 px-5 py-2 text-xs font-semibold text-white transition hover:bg-brand-600"
                  >
                    Reply
                  </button>
                </form>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
