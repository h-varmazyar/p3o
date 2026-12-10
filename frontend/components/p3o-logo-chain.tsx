export function P3OLogo({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className={className}>
      {/* Background */}
      <rect width="24" height="24" rx="4" fill="hsl(var(--primary))" />

      {/* P3O Text */}
      <path
        d="M6 8C6 7.44772 6.44772 7 7 7H8.5C9.05228 7 9.5 7.44772 9.5 8V8.5C9.5 9.05228 9.05228 9.5 8.5 9.5H7.5"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />

      <path
        d="M12 7H13.5C14.0523 7 14.5 7.44772 14.5 8V8.5C14.5 9.05228 14.0523 9.5 13.5 9.5H12.5M12.5 9.5H13.5C14.0523 9.5 14.5 9.94772 14.5 10.5V11C14.5 11.5523 14.0523 12 13.5 12H12"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      <circle cx="17" cy="9.5" r="2" stroke="white" strokeWidth="1.5" fill="none" />

      {/* Chain Links */}
      <g>
        {/* First Chain Link */}
        <path
          d="M7 14C7 13.4477 7.44772 13 8 13H10C10.5523 13 11 13.4477 11 14V16C11 16.5523 10.5523 17 10 17H8C7.44772 17 7 16.5523 7 16V14Z"
          stroke="white"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Second Chain Link (Connected) */}
        <path
          d="M10 14C10 13.4477 10.4477 13 11 13H13C13.5523 13 14 13.4477 14 14V16C14 16.5523 13.5523 17 13 17H11C10.4477 17 10 16.5523 10 16V14Z"
          stroke="white"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Third Chain Link (Connected) */}
        <path
          d="M13 14C13 13.4477 13.4477 13 14 13H16C16.5523 13 17 13.4477 17 14V16C17 16.5523 16.5523 17 16 17H14C13.4477 17 13 16.5523 13 16V14Z"
          stroke="white"
          strokeWidth="1.5"
          fill="none"
        />
      </g>
    </svg>
  )
}
