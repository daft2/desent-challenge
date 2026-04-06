"use client"

export function ErgonomicChair({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Mesh backrest */}
      <path d="M30 20 Q60 10 90 20 L88 75 Q60 80 32 75 Z" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      {/* Mesh lines */}
      <line x1="40" y1="28" x2="38" y2="70" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
      <line x1="60" y1="24" x2="60" y2="74" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
      <line x1="80" y1="28" x2="82" y2="70" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
      {/* Lumbar support */}
      <path d="M35 55 Q60 62 85 55" stroke="currentColor" strokeWidth="1.5" fill="none" />
      {/* Seat */}
      <rect x="25" y="78" width="70" height="14" rx="4" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
      {/* Left armrest */}
      <rect x="18" y="60" width="8" height="28" rx="3" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      <rect x="16" y="58" width="12" height="5" rx="2" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1" />
      {/* Right armrest */}
      <rect x="94" y="60" width="8" height="28" rx="3" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      <rect x="92" y="58" width="12" height="5" rx="2" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1" />
      {/* Center post */}
      <rect x="56" y="92" width="8" height="28" rx="2" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
      {/* Base star */}
      <line x1="60" y1="120" x2="20" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <line x1="60" y1="120" x2="100" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <line x1="60" y1="120" x2="40" y2="145" stroke="currentColor" strokeWidth="1.5" />
      <line x1="60" y1="120" x2="80" y2="145" stroke="currentColor" strokeWidth="1.5" />
      <line x1="60" y1="120" x2="60" y2="148" stroke="currentColor" strokeWidth="1.5" />
      {/* Casters */}
      <circle cx="20" cy="142" r="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
      <circle cx="100" cy="142" r="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
      <circle cx="40" cy="147" r="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
      <circle cx="80" cy="147" r="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
      <circle cx="60" cy="150" r="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
