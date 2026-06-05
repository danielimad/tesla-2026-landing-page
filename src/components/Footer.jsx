import TeslaWordmark from './TeslaWordmark.jsx'

const COLUMNS = [
  {
    heading: 'Vehicles',
    links: ['Model S', 'Model 3', 'Model X', 'Model Y', 'Cybertruck', '2026 Platform'],
  },
  {
    heading: 'Energy',
    links: ['Solar Roof', 'Solar Panels', 'Powerwall', 'Megapack', 'Commercial'],
  },
  {
    heading: 'Company',
    links: ['About', 'Careers', 'Investor Relations', 'News', 'Sustainability'],
  },
  {
    heading: 'Support',
    links: ['Find Us', 'Charging', 'Order Status', 'Roadside Assistance', 'Contact'],
  },
]

const LEGAL = ['Privacy', 'Legal', 'Cookie Settings', 'Recalls', 'Accessibility']

const SOCIALS = [
  {
    name: 'X',
    path: 'M18.9 1.2h3.5l-7.6 8.7L23.7 23h-7l-5.5-7.2L4.9 23H1.4l8.1-9.3L.8 1.2h7.2l5 6.6 5.9-6.6zm-1.2 19.7h1.9L6.4 3.2H4.3l13.4 17.7z',
  },
  {
    name: 'YouTube',
    path: 'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z',
  },
  {
    name: 'Instagram',
    path: 'M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.1.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.1-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4a3.8 3.8 0 0 1-1.4-.9 3.8 3.8 0 0 1-.9-1.4c-.1-.4-.3-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.1 1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 3.2A6.6 6.6 0 1 0 18.6 12 6.6 6.6 0 0 0 12 5.4zm0 10.9A4.3 4.3 0 1 1 16.3 12 4.3 4.3 0 0 1 12 16.3zm6.8-11.2a1.5 1.5 0 1 0 1.5 1.5 1.5 1.5 0 0 0-1.5-1.5z',
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-tesla-black px-6 pt-16 pb-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                {col.heading}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      className="text-sm text-white/70 transition-colors hover:text-tesla-red"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row">
          <div className="flex items-center gap-4">
            <TeslaWordmark className="h-3 w-auto text-white/80" />
          </div>

          <div className="flex items-center gap-5">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href="#top"
                aria-label={s.name}
                className="text-white/50 transition-colors hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Tesla, Inc. — Concept landing page.</p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {LEGAL.map((item) => (
              <li key={item}>
                <a href="#top" className="transition-colors hover:text-white">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
