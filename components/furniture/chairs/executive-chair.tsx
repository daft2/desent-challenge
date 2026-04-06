"use client"

export function ExecutiveChair({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* High backrest */}
      <path d="M28 10 Q60 4 92 10 L90 80 Q60 85 30 80 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
      {/* Cushion lines */}
      <path d="M34 25 Q60 21 86 25" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" fill="none" />
      <path d="M33 40 Q60 36 87 40" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" fill="none" />
      <path d="M32 55 Q60 51 88 55" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" fill="none" />
      {/* Headrest */}
      <rect x="38" y="12" width="44" height="12" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1" />
      {/* Seat */}
      <rect x="24" y="82" width="72" height="16" rx="5" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
      {/* Left armrest */}
      <rect x="16" y="62" width="10" height="30" rx="3" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      <rect x="14" y="60" width="14" height="6" rx="3" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1" />
      {/* Right armrest */}
      <rect x="94" y="62" width="10" height="30" rx="3" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      <rect x="92" y="60" width="14" height="6" rx="3" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1" />
      {/* Center post */}
      <rect x="56" y="98" width="8" height="24" rx="2" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
      {/* Base star */}
      <line x1="60" y1="122" x2="18" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <line x1="60" y1="122" x2="102" y2="140" stroke="currentColor" strokeWidth="1.5" />
      <line x1="60" y1="122" x2="38" y2="146" stroke="currentColor" strokeWidth="1.5" />
      <line x1="60" y1="122" x2="82" y2="146" stroke="currentColor" strokeWidth="1.5" />
      <line x1="60" y1="122" x2="60" y2="150" stroke="currentColor" strokeWidth="1.5" />
      {/* Casters */}
      <circle cx="18" cy="142" r="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
      <circle cx="102" cy="142" r="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
      <circle cx="38" cy="148" r="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
      <circle cx="82" cy="148" r="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
      <circle cx="60" cy="152" r="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
