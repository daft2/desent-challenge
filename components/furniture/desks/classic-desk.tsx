"use client"

export function ClassicDesk({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Desktop surface */}
      <rect x="8" y="38" width="184" height="14" rx="3" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" />
      <rect x="8" y="46" width="184" height="6" rx="0" fill="currentColor" fillOpacity="0.05" />
      {/* Left legs */}
      <rect x="16" y="52" width="5" height="80" rx="1" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      {/* Drawer pedestal right */}
      <rect x="140" y="52" width="44" height="80" rx="2" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      {/* Drawer 1 */}
      <rect x="144" y="58" width="36" height="22" rx="1" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeWidth="1" />
      <rect x="156" y="67" width="12" height="4" rx="2" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1" />
      {/* Drawer 2 */}
      <rect x="144" y="84" width="36" height="22" rx="1" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeWidth="1" />
      <rect x="156" y="93" width="12" height="4" rx="2" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1" />
      {/* Drawer 3 */}
      <rect x="144" y="110" width="36" height="18" rx="1" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeWidth="1" />
      <rect x="156" y="117" width="12" height="4" rx="2" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1" />
      {/* Back panel */}
      <rect x="16" y="52" width="124" height="3" rx="0" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
