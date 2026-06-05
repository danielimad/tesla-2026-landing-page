import { useEffect, useState } from 'react'
import TeslaWordmark from './TeslaWordmark.jsx'

const LINKS = ['Vehicles', 'Energy', 'Autonomy', 'Charging', 'Discover']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#top" className="flex items-center gap-2" aria-label="Tesla home">
          <TeslaWordmark className="h-3.5 w-auto text-white" />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <li key={link}>
              <a
                href="#features"
                className="text-sm font-medium tracking-wide text-white/80 transition-colors hover:text-white"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href="#signup"
            className="rounded-full bg-tesla-red px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-tesla-red/20 transition-all hover:bg-tesla-red-dark hover:shadow-tesla-red/40"
          >
            Notify Me
          </a>
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-6">
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-white transition-all ${
                open ? 'top-1.5 rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 top-2.5 block h-0.5 w-6 bg-white transition-all ${
                open ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-6 bg-white transition-all ${
                open ? 'top-1.5 -rotate-45' : 'top-[1.25rem]'
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-all duration-500 md:hidden ${
          open ? 'max-h-96 border-b border-white/5' : 'max-h-0'
        }`}
      >
        <ul className="glass space-y-1 px-6 py-4">
          {LINKS.map((link) => (
            <li key={link}>
              <a
                href="#features"
                onClick={() => setOpen(false)}
                className="block py-2 text-base font-medium text-white/80 hover:text-white"
              >
                {link}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#signup"
              onClick={() => setOpen(false)}
              className="block rounded-full bg-tesla-red px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Notify Me
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
