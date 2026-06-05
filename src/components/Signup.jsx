import { useState } from 'react'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Signup() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | error | success

  function handleSubmit(e) {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setStatus('error')
      return
    }
    // No backend in this landing page — simulate a successful reservation.
    setStatus('success')
    setEmail('')
  }

  return (
    <section id="signup" className="relative px-6 py-24 lg:py-32">
      <div className="reveal relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-tesla-gray to-tesla-black px-6 py-16 text-center sm:px-12">
        {/* animated scan line */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-40">
          <div className="absolute inset-x-0 top-0 h-px animate-scan bg-gradient-to-r from-transparent via-tesla-red to-transparent" />
        </div>
        <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-tesla-red/20 blur-[90px]" />

        <div className="relative">
          <h2 className="text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">
            Be first in line
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base text-white/60">
            Join the priority list for the 2026 reveal. Early access to
            reservations, configurator, and launch events.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row"
            noValidate
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (status !== 'idle') setStatus('idle')
              }}
              placeholder="Enter your email"
              aria-label="Email address"
              className={`w-full flex-1 rounded-full border bg-black/50 px-6 py-3.5 text-sm text-white placeholder-white/40 outline-none transition-all focus:border-tesla-red focus:ring-2 focus:ring-tesla-red/30 ${
                status === 'error' ? 'border-tesla-red' : 'border-white/15'
              }`}
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-tesla-red px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-tesla-red/25 transition-all hover:bg-tesla-red-dark hover:shadow-tesla-red/50"
            >
              Notify Me
            </button>
          </form>

          <div className="mt-4 h-5 text-sm">
            {status === 'error' && (
              <p className="text-tesla-red">Please enter a valid email address.</p>
            )}
            {status === 'success' && (
              <p className="text-green-400">
                You're on the list. We'll be in touch before the reveal.
              </p>
            )}
          </div>

          <p className="mt-2 text-xs text-white/40">
            By signing up you agree to receive updates from Tesla. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  )
}
