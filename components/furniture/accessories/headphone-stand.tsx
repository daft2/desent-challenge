"use client"

export function HeadphoneStand({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 50 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Hook top */}
      <path d="M25 8 Q38 8 38 20 L38 30" stroke="currentColor" strokeWidth="1.5" fill="none" />
      {/* Vertical post */}
      <rect x="22" y="18" width="6" height="48" rx="3" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      {/* Hook curve */}
      <path d="M38 26 Q38 34 32 34" stroke="currentColor" strokeWidth="1.5" fill="none" />
      {/* Base */}
      <ellipse cx="25" cy="70" rx="16" ry="5" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      {/* Base connection */}
      <line x1="25" y1="66" x2="25" y2="68" stroke="currentColor" strokeWidth="1.5" />
      {/* Cable clip */}
      <circle cx="22" cy="52" r="2" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
