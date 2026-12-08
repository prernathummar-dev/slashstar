import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BrandLogo } from './BrandLogo'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Preloader({ onComplete }) {
  const reducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(() => !reducedMotion)

  useEffect(() => {
    if (reducedMotion) {
      onComplete?.()
      return
    }
    const timer = setTimeout(() => {
      setVisible(false)
      onComplete?.()
    }, 1050)
    return () => clearTimeout(timer)
  }, [reducedMotion, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="slash-star-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B1221]"
          aria-label="Loading Slash Star"
        >
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[#5146E5]/30 to-[#21C6D8]/25 blur-2xl" />
              <BrandLogo variant="dark" size="lg" />
            </motion.div>

            <div className="w-48 h-1 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#5146E5] via-[#21C6D8] to-[#5146E5]"
              />
            </div>

            <span className="text-xs uppercase tracking-[0.28em] text-[#91A0B8]">
              Initializing Experience
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
