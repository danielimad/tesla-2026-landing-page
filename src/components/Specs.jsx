const SPECS = [
  { value: '1.8', unit: 's', label: '0–60 mph' },
  { value: '600', unit: 'mi', label: 'EPA Range' },
  { value: '200', unit: 'mph', label: 'Top Speed' },
  { value: '1,020', unit: 'hp', label: 'Peak Power' },
]

export default function Specs() {
  return (
    <section className="relative overflow-hidden px-6 py-24 lg:py-32">
      {/* dual side glows */}
      <div className="pointer-events-none absolute left-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-tesla-red/10 blur-[100px]" />
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-tesla-red/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="reveal text-xs font-semibold uppercase tracking-[0.3em] text-tesla-red">
            Performance
          </span>
          <h2 className="reveal mt-4 text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">
            The numbers speak
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
          {SPECS.map((spec, i) => (
            <div
              key={spec.label}
              className="reveal group flex flex-col items-center justify-center bg-tesla-black px-6 py-12 transition-colors hover:bg-tesla-gray"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-baseline gap-1">
                <span className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl">
                  {spec.value}
                </span>
                <span className="text-xl font-semibold text-tesla-red">{spec.unit}</span>
              </div>
              <span className="mt-3 text-xs font-medium uppercase tracking-[0.2em] text-white/50">
                {spec.label}
              </span>
            </div>
          ))}
        </div>

        <p className="reveal mt-6 text-center text-xs text-white/40">
          Preliminary specifications. Final figures subject to homologation. *With rollout.
        </p>
      </div>
    </section>
  )
}
