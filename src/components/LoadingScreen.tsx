'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 900)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark"
        >
          <div className="relative flex flex-col items-center gap-8">
            <div className="relative flex aspect-square w-[180px] items-center justify-center">
              <motion.svg
                viewBox="0 0 240 240"
                className="absolute inset-0 h-full w-full"
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="120" cy="120" r="110"
                  fill="none"
                  stroke="rgba(200,169,126,0.15)"
                  strokeWidth="1"
                />
                <circle
                  cx="120" cy="120" r="110"
                  fill="none"
                  stroke="#c8a97e"
                  strokeWidth="1.5"
                  strokeDasharray="691.15"
                  strokeDashoffset="691.15"
                  strokeLinecap="round"
                  style={{
                    strokeDashoffset: isLoading ? '200' : '691.15',
                    transition: 'stroke-dashoffset 3s linear',
                  }}
                />
              </motion.svg>

              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 30 40"
                className="w-[30px] text-primary"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <path d="M2.62.13C-1.16.7-.03 4.33 1.01 6.07 2.62 8.43 3.3 17.14 3.89 19.8c.58 2.66 3.12 9.02 4.5 13.83 1.12 3.85 3.78 5.23 4.97 5.43.62-.58 1.9-1.9 2.08-2.56.23-.82.35-6.25.7-8.6.27-1.9.6-5.32 1.5-6.26.89-.93 2.88 7.48 2.88 10.46 0 2.97 1.85 5.32 3.93 5.22 1.66-.08 2.62-1.74 2.89-2.56l1.85-8.3c.27-2.77.64-8.83 0-10.96-.81-2.67.92-5.64.8-8-.11-2.35-2.77-6.14-4.5-6.76-1.73-.61-7.5.62-10.62.92C11.75 1.97 7.36-.59 2.62.13" />
              </motion.svg>
            </div>

            <div className="overflow-hidden">
              <motion.div
                className="flex gap-2 text-sm tracking-[0.3em] text-muted uppercase"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <span>E</span><span>L</span><span>I</span><span>T</span><span>E</span>
                <span className="mx-2">✦</span>
                <span>D</span><span>E</span><span>N</span><span>T</span><span>A</span><span>L</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
