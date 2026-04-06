"use client"

export function LShapedDesk({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Main surface */}
      <rect x="8" y="38" width="140" height="12" rx="3" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
      {/* Extension surface (right wing) */}
      <rect x="120" y="38" width="72" height="12" rx="3" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
      {/* Extension deeper part */}
      <rect x="148" y="50" width="44" height="40" rx="2" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeWidth="1.5" />
      {/* Front edges */}
      <rect x="8" y="44" width="140" height="6" fill="currentColor" fillOpacity="0.04" />
      {/* Left leg */}
      <rect x="16" y="50" width="5" height="82" rx="1" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      {/* Center leg */}
      <rect x="118" y="50" width="5" height="82" rx="1" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      {/* Right leg */}
      <rect x="186" y="50" width="5" height="82" rx="1" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      {/* Extension right leg */}
      <rect x="186" y="88" width="5" height="44" rx="1" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      {/* Shelf under extension */}
      <rect x="150" y="72" width="40" height="6" rx="1" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
