import { useRef, useState } from 'react'

const MAX_FILE_SIZE = 2 * 1024 * 1024
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export default function ImageUploadField({
  id,
  label = 'Image',
  value = '',
  onChange,
  disabled = false,
  hint = 'JPG, PNG or WebP, up to 2 MB.',
  previewClassName = 'aspect-[4/3] w-36',
  returnFile = false,
}) {
  const inputRef = useRef(null)
  const [error, setError] = useState('')

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError('Please choose a JPG, PNG or WebP image.')
      return
    }

    if (file.size > MAX_FILE_SIZE) {
      setError('Image must be 2 MB or smaller.')
      return
    }

    setError('')
    if (returnFile) {
      onChange?.(file)
      return
    }

    const reader = new FileReader()
    reader.onload = () => onChange?.(String(reader.result || ''))
    reader.onerror = () => setError('Could not read the image. Please try another file.')
    reader.readAsDataURL(file)
  }

  return (
    <div>
      {label && (
        <p className="mb-1.5 text-xs font-medium text-slate-500">{label}</p>
      )}

      <div className="flex flex-wrap items-start gap-3">
        <div
          className={`${previewClassName} shrink-0 overflow-hidden rounded-lg border border-ink-900/12 bg-slate-100`}
        >
          {value ? (
            <img src={value} alt={label} className="h-full w-full object-cover animate-fade-in" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-slate-400">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <circle cx="8.5" cy="9.5" r="1.5" />
                <path d="M21 15l-5-5L5 20" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          )}
        </div>

        {!disabled && (
          <div className="flex flex-col gap-2">
            <input
              ref={inputRef}
              id={id}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={handleFileChange}
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="cursor-pointer rounded-md border border-ink-900/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-900 transition hover:bg-slate-50"
            >
              {value ? 'Change image' : 'Upload image'}
            </button>
            {value && (
              <button
                type="button"
                onClick={() => {
                  setError('')
                  onChange?.(returnFile ? null : '')
                }}
                className="cursor-pointer rounded-md border border-rose-200 px-3.5 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
              >
                Remove image
              </button>
            )}
          </div>
        )}
      </div>

      {hint && <p className="mt-1.5 text-[11px] text-slate-400">{hint}</p>}
      {error && <p className="mt-1 text-[11px] font-medium text-rose-600">{error}</p>}
    </div>
  )
}
