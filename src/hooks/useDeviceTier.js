import { useEffect, useState } from 'react'

export function useDeviceTier() {
  const [tier, setTier] = useState(() => {
    if (typeof window === 'undefined') return { isMobile: false, canRenderWebGL: true }
    const isMobile = window.innerWidth < 768
    let canRenderWebGL = true
    try {
      const canvas = document.createElement('canvas')
      canRenderWebGL = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      )
    } catch {
      canRenderWebGL = false
    }
    return { isMobile, canRenderWebGL }
  })

  useEffect(() => {
    const handleResize = () => {
      setTier((prev) => ({
        ...prev,
        isMobile: window.innerWidth < 768,
      }))
    }
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return tier
}
