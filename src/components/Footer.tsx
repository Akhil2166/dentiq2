'use client'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-8 lg:py-6">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 text-sm text-muted">
          <div className="flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 30 40" className="h-4 w-auto text-primary">
              <path d="M2.62.13C-1.16.7-.03 4.33 1.01 6.07 2.62 8.43 3.3 17.14 3.89 19.8c.58 2.66 3.12 9.02 4.5 13.83 1.12 3.85 3.78 5.23 4.97 5.43.62-.58 1.9-1.9 2.08-2.56.23-.82.35-6.25.7-8.6.27-1.9.6-5.32 1.5-6.26.89-.93 2.88 7.48 2.88 10.46 0 2.97 1.85 5.32 3.93 5.22 1.66-.08 2.62-1.74 2.89-2.56l1.85-8.3c.27-2.77.64-8.83 0-10.96-.81-2.67.92-5.64.8-8-.11-2.35-2.77-6.14-4.5-6.76-1.73-.61-7.5.62-10.62.92C11.75 1.97 7.36-.59 2.62.13" />
            </svg>
            <span>&copy; {new Date().getFullYear()} Elite Dental Studio. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-light transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-light transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-light transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
