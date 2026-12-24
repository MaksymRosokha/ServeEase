export default function Logo({ className = 'h-7 w-7' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="32" height="32" rx="8" fill="#6D4AFF" />
      <path d="M20.5 7 10 21h6.2L15.5 29 26 15h-6.2l.7-8Z" fill="#C9F24D" />
    </svg>
  )
}
