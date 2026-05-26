'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#team', label: 'Team' },
  { href: '#technology', label: 'Technology' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? 'bg-dark/80 backdrop-blur-xl border-b border-white/5' : ''
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 lg:px-10">
        <a href="#" className="flex items-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 30 40" className="h-6 w-auto text-primary">
            <path d="M2.62.13C-1.16.7-.03 4.33 1.01 6.07 2.62 8.43 3.3 17.14 3.89 19.8c.58 2.66 3.12 9.02 4.5 13.83 1.12 3.85 3.78 5.23 4.97 5.43.62-.58 1.9-1.9 2.08-2.56.23-.82.35-6.25.7-8.6.27-1.9.6-5.32 1.5-6.26.89-.93 2.88 7.48 2.88 10.46 0 2.97 1.85 5.32 3.93 5.22 1.66-.08 2.62-1.74 2.89-2.56l1.85-8.3c.27-2.77.64-8.83 0-10.96-.81-2.67.92-5.64.8-8-.11-2.35-2.77-6.14-4.5-6.76-1.73-.61-7.5.62-10.62.92C11.75 1.97 7.36-.59 2.62.13" />
          </svg>
          <span className="text-sm tracking-widest uppercase hidden sm:block">
            Elite <span className="text-primary">Dental</span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-5 py-2 text-sm text-muted hover:text-light transition-colors rounded-lg hover:bg-white/5"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-4 px-6 py-2.5 text-sm bg-primary text-dark rounded-full font-medium hover:bg-primary-dark transition-colors"
          >
            Book Now
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menu"
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block h-[1.5px] w-6 bg-light"
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block h-[1.5px] w-6 bg-light"
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block h-[1.5px] w-6 bg-light"
          />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-dark/95 backdrop-blur-xl border-t border-white/5"
          >
            <div className="flex flex-col px-6 py-6 gap-2">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-muted hover:text-light transition-colors rounded-lg hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 px-6 py-3 text-center bg-primary text-dark rounded-full font-medium"
              >
                Book Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
