'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import ToothScene from './ToothScene'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollProgressRef = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      if (!containerRef.current) return
      const { top, height } = containerRef.current.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, (-top) / (height * 0.5)))
      scrollProgressRef.current = progress
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[120vh] flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-dark-2 via-dark to-dark-2" />

      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />
      </div>

      <div className="absolute inset-0 z-10">
        <ToothScene scrollProgress={scrollProgressRef.current} />
      </div>

      <div className="relative z-20 mx-auto max-w-[1400px] px-6 pt-32 pb-20 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            >
              <span className="inline-block px-4 py-2 text-xs tracking-[0.2em] uppercase text-primary border border-primary/20 rounded-full glass">
                Premium Dental Care
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light leading-[0.95] tracking-tight"
            >
              Your Smile,{' '}
              <span className="gradient-text">Our Masterpiece</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
              className="text-lg text-muted max-w-lg leading-relaxed"
            >
              Where cutting-edge technology meets compassionate care. 
              Experience dentistry reimagined — precision, artistry, and 
              well-being in perfect harmony.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1.0 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                className="group relative px-8 py-4 bg-primary text-dark font-medium rounded-full overflow-hidden transition-all duration-300 hover:scale-105"
              >
                <span className="relative z-10">Schedule Consultation</span>
                <div className="absolute inset-0 bg-primary-dark opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="#services"
                className="px-8 py-4 border border-white/10 text-light font-medium rounded-full hover:bg-white/5 transition-all duration-300"
              >
                Explore Services
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.4 }}
              className="flex items-center gap-8 pt-4"
            >
              {['Award Winning', '20+ Years', '5K+ Smiles'].map((stat) => (
                <div key={stat} className="text-center">
                  <div className="text-xs text-muted tracking-wider uppercase">{stat}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="hidden lg:block" />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-xs tracking-widest text-muted uppercase"
        >
          <span>Scroll</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-primary">
            <path d="M8 3v10m0 0l-4-4m4 4l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
