import CarGraphic from './CarGraphic.jsx'
import Countdown from './Countdown.jsx'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-16"
    >
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 75%)',
        }}
      />

      {/* Red ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-tesla-red/20 blur-[120px] animate-pulse-glow" />

      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center">
        <span className="reveal mb-6 inline-flex items-center gap-2 rounded-full border border-tesla-red/40 bg-tesla-red/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-tesla-red">
          <span className="h-1.5 w-1.5 rounded-full bg-tesla-red" />
          Coming 2026
        </span>

        <h1 className="reveal text-balance text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
          The Future
          <br />
          <span className="bg-gradient-to-r from-white via-white to-tesla-red bg-clip-text text-transparent">
            Accelerates
          </span>
        </h1>

        <p
          className="reveal mt-7 max-w-xl text-balance text-base font-light leading-relaxed text-white/70 sm:text-lg"
          style={{ transitionDelay: '120ms' }}
        >
          A new generation of electric performance, full autonomy, and sustainable
          energy. Engineered without compromise. Unveiling 2026.
        </p>

        {/* Car graphic */}
        <div
          className="reveal relative mt-4 w-full max-w-3xl animate-float"
          style={{ transitionDelay: '200ms' }}
        >
          <CarGraphic className="w-full" />
        </div>

        <div className="reveal mt-2" style={{ transitionDelay: '280ms' }}>
          <Countdown />
        </div>

        <div
          className="reveal mt-12 flex flex-col gap-4 sm:flex-row"
          style={{ transitionDelay: '360ms' }}
        >
          <a
            href="#signup"
            className="group rounded-full bg-tesla-red px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white shadow-xl shadow-tesla-red/25 transition-all hover:bg-tesla-red-dark hover:shadow-tesla-red/50"
          >
            Reserve Now
          </a>
          <a
            href="#features"
            className="rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:border-white/50 hover:bg-white/5"
          >
            Explore
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
          <div className="h-2 w-1 animate-bounce rounded-full bg-white/60" />
        </div>
      </div>
    </section>
  )
}
