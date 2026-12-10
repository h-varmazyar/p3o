export function P3OLogo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 40"
      fill="none"
      className={className}
      aria-label="P3O Logo"
    >
      {/* Bold, modern logo shape */}
      <path
        d="M20 10H30C33.3137 10 36 12.6863 36 16V24C36 27.3137 33.3137 30 30 30H20C16.6863 30 14 27.3137 14 24V16C14 12.6863 16.6863 10 20 10Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <path
        d="M20 10H30C33.3137 10 36 12.6863 36 16V24C36 27.3137 33.3137 30 30 30H20C16.6863 30 14 27.3137 14 24V16C14 12.6863 16.6863 10 20 10Z"
        stroke="currentColor"
        strokeWidth="3"
      />

      {/* P3O Text */}
      <path
        d="M46 15H50C51.6569 15 53 16.3431 53 18V18C53 19.6569 51.6569 21 50 21H46V25"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M58 15H64M61 15V25M70 15H76M70 20H76M70 25H76"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="85" cy="20" r="5" stroke="currentColor" strokeWidth="3" />

      {/* Link chain element */}
      <path
        d="M100 15L106 21M106 21H102M106 21V17"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
