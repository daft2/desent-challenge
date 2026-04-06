"use client"

export function MinimalStool({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Saddle seat */}
      <ellipse cx="50" cy="30" rx="35" ry="12" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
      {/* Seat contour */}
      <path d="M30 28 Q50 36 70 28" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" fill="none" />
      {/* Center post */}
      <rect x="46" y="42" width="8" height="40" rx="3" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      {/* Adjustment lever */}
      <rect x="54" y="55" width="14" height="3" rx="1.5" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1" />
      {/* Footrest ring */}
      <ellipse cx="50" cy="90" rx="24" ry="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      {/* Legs */}
      <line x1="50" y1="82" x2="22" y2="120" stroke="currentColor" strokeWidth="1.5" />
      <line x1="50" y1="82" x2="78" y2="120" stroke="currentColor" strokeWidth="1.5" />
      <line x1="50" y1="82" x2="36" y2="124" stroke="currentColor" strokeWidth="1.5" />
      <line x1="50" y1="82" x2="64" y2="124" stroke="currentColor" strokeWidth="1.5" />
      {/* Feet */}
      <circle cx="22" cy="122" r="3" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
      <circle cx="78" cy="122" r="3" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
      <circle cx="36" cy="126" r="3" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
      <circle cx="64" cy="126" r="3" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
