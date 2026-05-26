'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const responses: Record<string, string> = {
  appointment: 'You can book an appointment by calling us at +1 (555) 123-4567 or using the contact form on this page. We typically have availability within 48 hours.',
  pricing: 'Our prices start from $150 for a standard consultation. We offer payment plans and accept most major insurance providers. Contact us for a personalized quote.',
  whitening: 'Our professional teeth whitening treatment costs $399 and takes about 60 minutes. Results last 6-12 months depending on your lifestyle habits.',
  implant: 'Dental implants start at $3,000 per tooth. The process takes 3-6 months including healing time. We use premium German implant systems for optimal results.',
  hours: 'We are open Monday-Thursday 9AM-6PM, Friday 9AM-4PM, and Saturday by appointment. We are closed on Sunday.',
  emergency: 'For dental emergencies during office hours, call us immediately at +1 (555) 123-4567. After hours, please visit your nearest emergency dental clinic.',
  default: 'Thank you for your question! Please call us at +1 (555) 123-4567 or email hello@elitedental.studio for a personalized response. Our team typically responds within 2 hours during business hours.',
}

function getResponse(input: string): string {
  const lower = input.toLowerCase()
  if (lower.includes('appointment') || lower.includes('book') || lower.includes('schedule')) return responses.appointment
  if (lower.includes('price') || lower.includes('cost') || lower.includes('fee') || lower.includes('insurance')) return responses.pricing
  if (lower.includes('whiten') || lower.includes('bright')) return responses.whitening
  if (lower.includes('implant')) return responses.implant
  if (lower.includes('hour') || lower.includes('open') || lower.includes('time')) return responses.hours
  if (lower.includes('emergency') || lower.includes('urgent') || lower.includes('pain')) return responses.emergency
  return responses.default
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<{ role: 'bot' | 'user'; text: string }[]>([
    { role: 'bot', text: '👋 Hi! I\'m your dental AI assistant. Ask me about our services, pricing, appointments, or anything else!' },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleSend = () => {
    if (!input.trim()) return
    const userMsg = input.trim()
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const response = getResponse(userMsg)
      setMessages((prev) => [...prev, { role: 'bot', text: response }])
      setIsTyping(false)
    }, 800 + Math.random() * 400)
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-48px)] h-[520px] rounded-2xl bg-dark-3 border border-white/10 shadow-2xl shadow-black/50 flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/5 bg-dark-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 30 40" className="w-3 h-auto text-primary">
                    <path d="M2.62.13C-1.16.7-.03 4.33 1.01 6.07 2.62 8.43 3.3 17.14 3.89 19.8c.58 2.66 3.12 9.02 4.5 13.83 1.12 3.85 3.78 5.23 4.97 5.43.62-.58 1.9-1.9 2.08-2.56.23-.82.35-6.25.7-8.6.27-1.9.6-5.32 1.5-6.26.89-.93 2.88 7.48 2.88 10.46 0 2.97 1.85 5.32 3.93 5.22 1.66-.08 2.62-1.74 2.89-2.56l1.85-8.3c.27-2.77.64-8.83 0-10.96-.81-2.67.92-5.64.8-8-.11-2.35-2.77-6.14-4.5-6.76-1.73-.61-7.5.62-10.62.92C11.75 1.97 7.36-.59 2.62.13" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium">Dental AI Assistant</p>
                  <p className="text-xs text-muted">Online • Typically replies instantly</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-muted hover:text-light transition-colors" aria-label="Close chat">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-primary text-dark rounded-br-md'
                        : 'bg-dark-2 border border-white/5 text-light rounded-bl-md'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="px-4 py-3 rounded-2xl bg-dark-2 border border-white/5 text-sm rounded-bl-md">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-muted animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 rounded-full bg-muted animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 rounded-full bg-muted animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-white/5">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about our services..."
                  className="flex-1 px-4 py-3 bg-dark-2 border border-white/5 rounded-xl text-sm text-light placeholder:text-muted focus:outline-none focus:border-primary/30 transition-colors"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="px-4 py-3 bg-primary text-dark rounded-xl font-medium text-sm hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
                </button>
              </div>
              <p className="mt-2 text-[10px] text-muted/60 text-center">
                AI assistant may not always be accurate. For emergencies, please call us directly.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-dark shadow-xl shadow-primary/20 flex items-center justify-center hover:bg-primary-dark transition-colors"
        aria-label="Chat with us"
      >
        {open ? (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
          </svg>
        )}
      </motion.button>
    </>
  )
}
