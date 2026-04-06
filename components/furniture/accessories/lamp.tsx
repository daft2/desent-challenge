"use client"

export function Lamp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 110" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Lamp shade */}
      <path d="M20 8 L60 8 L54 28 L26 28 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
      {/* Light glow */}
      <path d="M28 28 L52 28 L50 36 L30 36 Z" fill="currentColor" fillOpacity="0.04" />
      {/* Upper arm */}
      <line x1="40" y1="28" x2="24" y2="58" stroke="currentColor" strokeWidth="1.5" />
      {/* Joint */}
      <circle cx="24" cy="58" r="3" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5" />
      {/* Lower arm */}
      <line x1="24" y1="58" x2="40" y2="88" stroke="currentColor" strokeWidth="1.5" />
      {/* Clamp joint */}
      <circle cx="40" cy="88" r="3" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5" />
      {/* Base */}
      <ellipse cx="40" cy="100" rx="18" ry="5" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      {/* Base post */}
      <line x1="40" y1="91" x2="40" y2="96" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}
