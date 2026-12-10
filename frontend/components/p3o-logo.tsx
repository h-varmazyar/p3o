export function P3OLogo({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" className={className} aria-label="P3O Logo">
      {/* Chain Link Symbol */}
      <path
        d="M14 18C14 16.8954 14.8954 16 16 16H20C21.1046 16 22 16.8954 22 18V22C22 23.1046 21.1046 24 20 24H16C14.8954 24 14 23.1046 14 22V18Z"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
      />

      {/* Connected Chain Link */}
      <path
        d="M20 18C20 16.8954 20.8954 16 22 16H26C27.1046 16 28 16.8954 28 18V22C28 23.1046 27.1046 24 26 24H22C20.8954 24 20 23.1046 20 22V18Z"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
      />

      {/* Third Chain Link */}
      <path
        d="M26 18C26 16.8954 26.8954 16 28 16H32C33.1046 16 34 16.8954 34 18V22C34 23.1046 33.1046 24 32 24H28C26.8954 24 26 23.1046 26 22V18Z"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
      />

      {/* Speed/Growth Arrow */}
      <path
        d="M24 8L32 16M32 16H26M32 16V10"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Web/Network Nodes */}
      <circle cx="16" cy="34" r="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
      <circle cx="32" cy="34" r="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
      <circle cx="24" cy="30" r="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
      <circle cx="24" cy="38" r="3" stroke="currentColor" strokeWidth="2.5" fill="none" />

      {/* Web/Network Connections */}
      <path d="M18.5 32.5L22 30.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M26 30.5L29.5 32.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M24 33L24 35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M18.5 35.5L22 37.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M26 37.5L29.5 35.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
