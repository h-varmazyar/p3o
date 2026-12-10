export function P3OLogo({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className={className}>
      {/* Background */}
      <rect width="24" height="24" rx="4" fill="hsl(var(--primary))" />

      {/* Chain Link for P */}
      <path
        d="M6 8.5C6 7.67157 6.67157 7 7.5 7H9C9.82843 7 10.5 7.67157 10.5 8.5V9C10.5 9.82843 9.82843 10.5 9 10.5H7.5V12"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Chain Link for 3 */}
      <path
        d="M13.5 7H16C16.8284 7 17.5 7.67157 17.5 8.5V9C17.5 9.82843 16.8284 10.5 16 10.5H14.5M14.5 10.5H16C16.8284 10.5 17.5 11.1716 17.5 12V12.5C17.5 13.3284 16.8284 14 16 14H13.5"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Chain Link for O */}
      <circle cx="12" cy="17.5" r="2.5" stroke="white" strokeWidth="1.5" fill="none" />

      {/* Chain Links */}
      <path d="M7 15.5L9 17.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M15 17.5L17 15.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
