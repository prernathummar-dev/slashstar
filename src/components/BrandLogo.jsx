import React from 'react'

/**
 * Preserves the original Slash Star `/*` geometric mark faithfully
 * paired with clean Space Grotesk wordmark typography.
 */
export function BrandLogo({ variant = 'dark', size = 'md', showWordmark = true, className = '' }) {
  const isDarkSurface = variant === 'dark'
  const markPrimary = isDarkSurface ? '#FFFFFF' : '#17243D'
  const starAccent = isDarkSurface ? '#FFFFFF' : '#17243D'
  const textColor = isDarkSurface ? 'text-white' : 'text-[#17243D]'

  const dimensions = {
    sm: { icon: 'w-8 h-8', text: 'text-lg' },
    md: { icon: 'w-9 h-9', text: 'text-xl' },
    lg: { icon: 'w-12 h-12', text: 'text-2xl' },
  }[size] || { icon: 'w-9 h-9', text: 'text-xl' }

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={dimensions.icon}
        aria-hidden="true"
      >
        {/* Original slanted bold forward slash */}
        <path d="M18.4 10H24.6L14.2 38H8L18.4 10Z" fill={markPrimary} />
        {/* Original 5-arm geometric asterisk/star positioned at upper right */}
        <path
          d="M32.2 10L33.95 15.65L39.6 13.95L35.25 18.15L38.85 22.8L33.3 20.45L29.65 24.85L30.35 18.95L24.9 16.8L30.65 15.55L32.2 10Z"
          fill={starAccent}
        />
      </svg>
      {showWordmark && (
        <span className={`font-display font-bold tracking-tight ${dimensions.text} ${textColor}`}>
          Slash Star
        </span>
      )}
    </span>
  )
}
