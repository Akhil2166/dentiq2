'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function BeforeAfter() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative py-32 lg:py-48 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-2 to-dark-3" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 lg:mb-32 text-center"
        >
          <span className="text-xs tracking-[0.3em] text-primary uppercase">Real Results</span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.1]">
            Transformations That <span className="gradient-text">Speak</span>
          </h2>
          <p className="mt-4 text-muted max-w-lg mx-auto">
            Every smile tells a story. Here are some of our favorite transformations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative rounded-2xl overflow-hidden border border-white/5">
            <img
              src="/assets/before after image.png"
              alt="Before and After dental transformation"
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 flex justify-between text-xs tracking-widest uppercase text-white/80">
              <span>Before</span>
              <span>After</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
