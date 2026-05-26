'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const features = [
  {
    title: 'Digital Scanning',
    desc: 'Intraoral 3D scanners capture precise digital impressions for perfect-fit restorations.',
    image: '/assets/modern technology.png',
  },
  {
    title: 'Advanced Diagnostics',
    desc: 'AI-powered imaging and CBCT technology for accurate diagnosis and treatment planning.',
    image: '/assets/modern tools.png',
  },
  {
    title: 'Laser Dentistry',
    desc: 'Minimally invasive laser treatments for faster healing and superior patient comfort.',
    image: '/assets/treatment.png',
  },
  {
    title: 'CAD/CAM Technology',
    desc: 'Same-day ceramic restorations milled in-house for precision and efficiency.',
    image: '/assets/cleaning.png',
  },
]

export default function Technology() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative py-32 lg:py-48 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-2 via-dark-3 to-dark" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 lg:mb-32"
        >
          <span className="text-xs tracking-[0.3em] text-primary uppercase">Technology</span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.1]">
            Where Innovation Meets <span className="gradient-text">Precision</span>
          </h2>
          <p className="mt-4 text-muted max-w-lg">
            We invest in the latest dental technology to deliver faster, more accurate, and more comfortable care.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
              className="flex items-start gap-6 p-6 lg:p-8 rounded-2xl glass-hover gradient-border"
            >
              <div className="w-20 h-20 rounded-xl bg-primary/10 flex-shrink-0 flex items-center justify-center overflow-hidden">
                <img src={item.image} alt={item.title} className="w-12 h-12 object-contain opacity-80" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-medium">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
