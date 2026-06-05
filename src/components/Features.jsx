const FEATURES = [
  {
    title: 'Tri-Motor Plaid+',
    desc: 'A reimagined powertrain delivering instantaneous torque and a sub-1.8s 0–60. Performance that rewrites physics.',
    icon: (
      <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: 'Full Self-Driving',
    desc: 'Next-gen neural net and pure-vision autonomy. Your car perceives, predicts, and drives — coast to coast, hands free.',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: '600+ Mile Range',
    desc: 'A new 4690 cell architecture and structural pack push efficiency to the edge — a full week of driving on a single charge.',
    icon: (
      <>
        <rect x="2" y="7" width="16" height="10" rx="2" />
        <path d="M20 10v4M6 12h4M11 10v4" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: 'Adaptive Air Suspension',
    desc: 'Magnetic ride control reads the road 1,000 times a second, gliding over imperfections while staying flat through corners.',
    icon: (
      <>
        <path d="M3 17c3 0 3-10 6-10s3 10 6 10 3-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
]

function FeatureCard({ feature, index }) {
  return (
    <div
      className="reveal group relative overflow-hidden rounded-2xl border border-white/10 bg-tesla-gray/60 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-tesla-red/50"
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      {/* hover glow */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-tesla-red/0 blur-2xl transition-all duration-500 group-hover:bg-tesla-red/30" />

      <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black/40 text-tesla-red transition-colors group-hover:border-tesla-red/40">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
          {feature.icon}
        </svg>
      </div>

      <h3 className="relative mt-6 text-xl font-semibold tracking-tight">{feature.title}</h3>
      <p className="relative mt-3 text-sm leading-relaxed text-white/60">{feature.desc}</p>
    </div>
  )
}

export default function Features() {
  return (
    <section id="features" className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="reveal text-xs font-semibold uppercase tracking-[0.3em] text-tesla-red">
            Innovation
          </span>
          <h2 className="reveal mt-4 text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">
            Engineered for what's next
          </h2>
          <p className="reveal mt-5 text-base text-white/60">
            Every system rebuilt from first principles. Four breakthroughs that define
            the 2026 platform.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
