"use client"

export function Keyboard({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 50" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Keyboard body */}
      <rect x="4" y="6" width="132" height="38" rx="4" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      {/* Key rows */}
      {/* Row 1 */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
        <rect key={`r1-${i}`} x={12 + i * 10} y={12} width="8" height="6" rx="1" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.5" />
      ))}
      {/* Row 2 */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
        <rect key={`r2-${i}`} x={16 + i * 10} y={20} width="8" height="6" rx="1" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.5" />
      ))}
      {/* Row 3 */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
        <rect key={`r3-${i}`} x={20 + i * 10} y={28} width="8" height="6" rx="1" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.5" />
      ))}
      {/* Spacebar */}
      <rect x="40" y="36" width="60" height="5" rx="1.5" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.5" />
    </svg>
  )
}
