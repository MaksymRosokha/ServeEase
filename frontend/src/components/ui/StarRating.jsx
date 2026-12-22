export default function StarRating({ rating, size = 'sm', interactive = false, onChange }) {
  const sizeClass = size === 'lg' ? 'h-6 w-6' : size === 'md' ? 'h-4.5 w-4.5' : 'h-3.5 w-3.5'

  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`Rated ${rating} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(rating)
        if (interactive) {
          return (
            <button
              key={star}
              type="button"
              onClick={() => onChange?.(star)}
              aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
              className="cursor-pointer p-0.5 transition-transform hover:scale-110"
            >
              <svg
                className={`${sizeClass} ${star <= rating ? 'fill-amber-400' : 'fill-slate-200'}`}
                viewBox="0 0 20 20"
              >
                <path d="M10 1.6l2.52 5.1 5.63.82-4.08 3.97.96 5.61L10 14.45 4.97 17.1l.96-5.61L1.85 7.52l5.63-.82L10 1.6z" />
              </svg>
            </button>
          )
        }

        return (
          <svg
            key={star}
            className={`${sizeClass} ${filled ? 'fill-amber-400' : 'fill-slate-200'}`}
            viewBox="0 0 20 20"
          >
            <path d="M10 1.6l2.52 5.1 5.63.82-4.08 3.97.96 5.61L10 14.45 4.97 17.1l.96-5.61L1.85 7.52l5.63-.82L10 1.6z" />
          </svg>
        )
      })}
    </div>
  )
}
