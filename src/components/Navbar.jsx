import { useState } from 'react'
import SDALogo from './SDALogo'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Beliefs', href: '#beliefs' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy h-[70px] flex items-center justify-between px-6 md:px-8 shadow-lg">
      <a href="#hero" className="flex items-center gap-3 no-underline">
        <SDALogo className="w-11 h-11 flex-shrink-0" />
        <div className="leading-tight">
          <span className="block text-white font-playfair text-sm md:text-base font-semibold">
            Effiekuma SDA Church
          </span>
          <span className="block text-[#b0b8e0] text-[0.68rem] font-inter font-light tracking-widest">
            Seventh-day Adventist
          </span>
        </div>
      </a>

      {/* Desktop links */}
      <ul className="hidden md:flex gap-8 list-none">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="text-[#c9cfe8] hover:text-white text-sm font-medium tracking-wide transition-colors duration-200 no-underline"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Hamburger */}
      <button
        className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-1"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span className="block w-6 h-[2px] bg-white rounded" />
        <span className="block w-6 h-[2px] bg-white rounded" />
        <span className="block w-6 h-[2px] bg-white rounded" />
      </button>

      {/* Mobile menu */}
      {open && (
        <ul className="md:hidden fixed top-[70px] left-0 right-0 bg-[#0d0e3f] flex flex-col gap-5 px-8 py-6 list-none z-40 shadow-xl">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-[#c9cfe8] hover:text-white text-base font-medium no-underline"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
