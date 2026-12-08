import React from 'react'

export function HeroSceneFallback() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-[#5146E5]/35 via-[#21C6D8]/25 to-transparent blur-3xl animate-pulse" />
      <div className="relative w-64 h-64 rounded-full border border-[#21C6D8]/30 flex items-center justify-center">
        <div className="w-48 h-48 rounded-full border border-[#5146E5]/45 flex items-center justify-center bg-[#17243D]/70 backdrop-blur-xl shadow-[0_0_50px_rgba(81,70,229,0.35)]">
          <svg viewBox="0 0 64 64" className="w-24 h-24" fill="none" aria-hidden="true">
            <path d="M25 14H33L19 50H11L25 14Z" fill="#FFFFFF" />
            <path
              d="M42.5 14L44.8 21.4L52.2 19.2L46.5 24.7L51.2 30.8L43.9 27.7L39.1 33.4L40 25.7L32.9 22.9L40.4 21.2L42.5 14Z"
              fill="#21C6D8"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

export function AboutArchitectureFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6">
      {[
        'Experience Layer • UI/UX & Client Apps',
        'Intelligence Layer • AI & Orchestration',
        'Core Infrastructure • Cloud & Security',
      ].map((label, idx) => (
        <div
          key={label}
          className="w-full max-w-xs rounded-2xl border border-[#17243D]/12 bg-white/85 px-5 py-4 shadow-md backdrop-blur-md flex items-center justify-between"
          style={{ transform: `translateX(${(idx - 1) * 10}px)` }}
        >
          <span className="text-xs font-semibold text-[#17243D]">{label}</span>
          <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#5146E5] to-[#21C6D8]" />
        </div>
      ))}
    </div>
  )
}

export function CtaStarFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-44 h-44 rounded-full bg-gradient-to-tr from-[#5146E5]/35 to-[#21C6D8]/30 blur-2xl animate-pulse" />
    </div>
  )
}
