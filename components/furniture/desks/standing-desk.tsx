"use client"

export function StandingDesk({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Desktop surface */}
      <rect x="10" y="38" width="180" height="12" rx="3" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
      {/* Front edge */}
      <rect x="10" y="44" width="180" height="6" rx="0" fill="currentColor" fillOpacity="0.05" />
      {/* Left leg */}
      <rect x="20" y="50" width="6" height="80" rx="1" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      {/* Right leg */}
      <rect x="174" y="50" width="6" height="80" rx="1" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      {/* Left adjustment mechanism */}
      <rect x="22" y="60" width="2" height="20" rx="1" fill="currentColor" fillOpacity="0.2" />
      <rect x="22" y="62" width="2" height="4" rx="0.5" fill="currentColor" fillOpacity="0.3" />
      <rect x="22" y="70" width="2" height="4" rx="0.5" fill="currentColor" fillOpacity="0.3" />
      {/* Right adjustment mechanism */}
      <rect x="176" y="60" width="2" height="20" rx="1" fill="currentColor" fillOpacity="0.2" />
      <rect x="176" y="62" width="2" height="4" rx="0.5" fill="currentColor" fillOpacity="0.3" />
      <rect x="176" y="70" width="2" height="4" rx="0.5" fill="currentColor" fillOpacity="0.3" />
      {/* Left foot */}
      <rect x="14" y="128" width="18" height="4" rx="2" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5" />
      {/* Right foot */}
      <rect x="168" y="128" width="18" height="4" rx="2" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5" />
      {/* Control panel */}
      <rect x="160" y="52" width="12" height="6" rx="2" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1" />
      <circle cx="164" cy="55" r="1" fill="currentColor" fillOpacity="0.3" />
      <circle cx="168" cy="55" r="1" fill="currentColor" fillOpacity="0.3" />
    </svg>
  )
}
