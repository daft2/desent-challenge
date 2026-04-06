"use client"

export function Monitor({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Screen bezel */}
      <rect x="6" y="4" width="108" height="68" rx="4" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      {/* Screen */}
      <rect x="12" y="10" width="96" height="54" rx="2" fill="currentColor" fillOpacity="0.03" stroke="currentColor" strokeWidth="1" />
      {/* Screen glare */}
      <path d="M16 14 L30 14 L16 30 Z" fill="currentColor" fillOpacity="0.04" />
      {/* Chin */}
      <rect x="48" y="72" width="24" height="3" rx="1" fill="currentColor" fillOpacity="0.08" />
      {/* Neck */}
      <rect x="52" y="74" width="16" height="12" rx="2" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
      {/* Base */}
      <ellipse cx="60" cy="92" rx="26" ry="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}
