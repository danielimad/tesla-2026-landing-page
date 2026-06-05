import { useEffect, useState } from 'react'

// Target unveiling moment for the "Coming 2026" teaser.
const TARGET = new Date('2026-12-31T00:00:00Z').getTime()

function diff() {
  const total = Math.max(0, TARGET - Date.now())
  return {
    days: Math.floor(total / 86_400_000),
    hours: Math.floor((total / 3_600_000) % 24),
    minutes: Math.floor((total / 60_000) % 60),
    seconds: Math.floor((total / 1000) % 60),
  }
}

function Unit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="glass flex min-w-[68px] items-center justify-center rounded-xl border border-white/10 px-3 py-3 sm:min-w-[88px] sm:px-5 sm:py-4">
        <span className="font-mono text-2xl font-bold tabular-nums tracking-tight sm:text-4xl">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="mt-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white/50 sm:text-xs">
        {label}
      </span>
    </div>
  )
}

export default function Countdown() {
  const [t, setT] = useState(diff)

  useEffect(() => {
    const id = setInterval(() => setT(diff()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="flex items-center gap-2 sm:gap-4">
      <Unit value={t.days} label="Days" />
      <span className="pb-5 text-2xl font-light text-tesla-red sm:text-4xl">:</span>
      <Unit value={t.hours} label="Hours" />
      <span className="pb-5 text-2xl font-light text-tesla-red sm:text-4xl">:</span>
      <Unit value={t.minutes} label="Minutes" />
      <span className="pb-5 text-2xl font-light text-tesla-red sm:text-4xl">:</span>
      <Unit value={t.seconds} label="Seconds" />
    </div>
  )
}
