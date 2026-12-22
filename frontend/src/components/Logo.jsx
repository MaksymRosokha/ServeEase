export default function Logo({ className = 'h-7 w-7' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="seLogoLeft" x1="6" y1="6" x2="20" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5BE2FF" />
          <stop offset="100%" stopColor="#2F6DF6" />
        </linearGradient>
        <linearGradient id="seLogoRight" x1="18" y1="5" x2="30" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <path
        d="M6 17C6 10.3726 11.3726 5 18 5C20 5 22 5.5 23.6 6.4L18.5 32H9C7.34315 32 6 30.6569 6 29V17Z"
        fill="url(#seLogoLeft)"
      />
      <path
        d="M18 5C24.6274 5 30 10.3726 30 17V29C30 30.6569 28.6569 32 27 32H18V5Z"
        fill="url(#seLogoRight)"
        fillOpacity="0.92"
      />
    </svg>
  )
}
