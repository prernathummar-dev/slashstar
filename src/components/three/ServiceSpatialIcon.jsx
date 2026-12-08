import React from 'react'

/**
 * Custom 3D-inspired isometric geometric emblems for each service card.
 * Keeps 60fps across all devices without spawning 6 extra WebGL contexts.
 */
export function ServiceSpatialIcon({ iconKey, accent = '#21C6D8' }) {
  const isCyan = accent === '#21C6D8'

  return (
    <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
      {/* Ambient 3D Glow */}
      <div
        className="absolute inset-1 rounded-2xl blur-md opacity-45 group-hover:opacity-80 transition-opacity duration-500"
        style={{
          background: isCyan
            ? 'linear-gradient(135deg, #21C6D8, #5146E5)'
            : 'linear-gradient(135deg, #5146E5, #21C6D8)',
        }}
      />
      {/* Isometric Glass Base */}
      <div className="relative w-14 h-14 rounded-2xl bg-[#17243D]/90 border border-white/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_12px_24px_rgba(5,10,24,0.6)] flex items-center justify-center transform transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-3">
        {iconKey === 'design' && (
          <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none">
            <path d="M18 5L30 12V24L18 31L6 24V12L18 5Z" stroke="#21C6D8" strokeWidth="1.8" fill="#5146E5" fillOpacity="0.22" />
            <circle cx="18" cy="18" r="4.5" stroke="#FFFFFF" strokeWidth="1.8" fill="#21C6D8" fillOpacity="0.35" />
          </svg>
        )}
        {iconKey === 'mobile' && (
          <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none">
            <rect x="10" y="5" width="16" height="26" rx="4" stroke="#5146E5" strokeWidth="1.8" fill="#5146E5" fillOpacity="0.2" />
            <rect x="13" y="9" width="10" height="15" rx="1.5" stroke="#21C6D8" strokeWidth="1.4" />
            <circle cx="18" cy="27.5" r="1.3" fill="#FFFFFF" />
          </svg>
        )}
        {iconKey === 'web' && (
          <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none">
            <rect x="5" y="7" width="26" height="22" rx="3.5" stroke="#21C6D8" strokeWidth="1.8" fill="#21C6D8" fillOpacity="0.16" />
            <path d="M5 13H31" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.5" />
            <path d="M14 19L11 22L14 25M22 19L25 22L22 25M19 18L17 26" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        {iconKey === 'backend' && (
          <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none">
            <ellipse cx="18" cy="10" rx="10" ry="4" stroke="#5146E5" strokeWidth="1.8" fill="#5146E5" fillOpacity="0.25" />
            <path d="M8 10V18C8 20.2 12.5 22 18 22C23.5 22 28 20.2 28 18V10" stroke="#21C6D8" strokeWidth="1.8" />
            <path d="M8 18V26C8 28.2 12.5 30 18 30C23.5 30 28 28.2 28 26V18" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.8" />
          </svg>
        )}
        {iconKey === 'blockchain' && (
          <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none">
            <path d="M18 4L27 9V19L18 24L9 19V9L18 4Z" stroke="#21C6D8" strokeWidth="1.8" fill="#21C6D8" fillOpacity="0.18" />
            <path d="M18 14L27 19V27L18 32L9 27V19L18 14Z" stroke="#5146E5" strokeWidth="1.8" fill="#5146E5" fillOpacity="0.22" />
            <path d="M18 14V24" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
        )}
        {iconKey === 'ai' && (
          <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none">
            <circle cx="18" cy="18" r="5" stroke="#FFFFFF" strokeWidth="1.8" fill="#5146E5" fillOpacity="0.4" />
            <circle cx="8" cy="10" r="2.2" fill="#21C6D8" />
            <circle cx="28" cy="10" r="2.2" fill="#21C6D8" />
            <circle cx="8" cy="26" r="2.2" fill="#5146E5" />
            <circle cx="28" cy="26" r="2.2" fill="#5146E5" />
            <path d="M10 11.5L14 14.5M26 11.5L22 14.5M10 24.5L14 21.5M26 24.5L22 21.5" stroke="#21C6D8" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        )}
      </div>
    </div>
  )
}
