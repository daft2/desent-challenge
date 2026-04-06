"use client"

export function Plant({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Pot */}
      <path d="M16 50 L20 72 L40 72 L44 50 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
      {/* Pot rim */}
      <rect x="14" y="47" width="32" height="5" rx="2" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5" />
      {/* Soil */}
      <ellipse cx="30" cy="50" rx="14" ry="3" fill="currentColor" fillOpacity="0.08" />
      {/* Main stem */}
      <line x1="30" y1="48" x2="30" y2="30" stroke="currentColor" strokeWidth="1.5" />
      {/* Left leaf */}
      <path d="M30 38 Q18 28 14 16 Q22 22 30 38" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1" />
      {/* Right leaf */}
      <path d="M30 32 Q42 22 46 10 Q38 18 30 32" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1" />
      {/* Center leaf */}
      <path d="M30 30 Q28 16 30 4 Q32 16 30 30" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1" />
      {/* Small leaf left */}
      <path d="M30 42 Q22 36 18 30 Q24 34 30 42" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
