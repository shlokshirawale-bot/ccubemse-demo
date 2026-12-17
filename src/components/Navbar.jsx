import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { ASSETS } from '../lib/assets'
import { BRAND } from '../data/siteContent'
import MagneticButton from './MagneticButton'

const LINKS = [
  { id: 'hero', label: 'Overview', href: '#hero' },
  { id: 'solutions', label: 'Solutions', href: '#solutions' },
  { id: 'copper-to-fibre', label: 'Copper to Fibre', href: '#copper-to-fibre' },
  { id: 'architecture', label: 'Architecture', href: '#architecture' },
  { id: 'smart-building', label: 'Smart Building', href: '#smart-building' },
  { id: 'faceplate', label: 'Faceplate', href: '#faceplate' },
  { id: 'industries', label: 'Industries', href: '#industries' },
  { id: 'roadmap', label: 'Roadmap', href: '#roadmap' },
]

export default function Navbar({ scrollProgress }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState('hero')

  // Sticky transparent-to-frosted transition + active section tracking
  useEffect(() => {
    const updateActive = () => {
      const y = window.scrollY
      setScrolled(y > 24)

      const probeY = y + 140
      let current = 'hero'
      for (const item of LINKS) {
        const el = document.getElementById(item.id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + y
        if (probeY >= top) current = item.id
      }
      setActiveId(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  const scrollToSection = (e, href) => {
    e.preventDefault()
    setOpen(false)
    const id = href.replace('#', '')
    const target = document.getElementById(id)
    if (!target) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const navOffset = 64
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - navOffset)
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out ${
        scrolled || open
          ? 'nav-frosted'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-6">
        {/* Original CCUBEMSE Logo */}
        <a
          href="#hero"
          onClick={(e) => scrollToSection(e, '#hero')}
          className="flex items-center gap-3 group shrink-0"
          aria-label={BRAND.name}
        >
          <img
            src={ASSETS.companyLogo}
            alt={`${BRAND.name} Logo`}
            className="h-10 w-auto object-contain rounded-sm transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </a>

        {/* Desktop Links with Animated Teal Underline & Active Highlight */}
        <nav className="hidden xl:flex items-center gap-6" aria-label="Primary Navigation">
          {LINKS.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative text-[13px] font-medium py-1.5 transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#00C9B7] after:transition-all after:duration-300 ${
                  isActive
                    ? 'text-[#009D91] font-semibold after:w-full'
                    : 'text-[#152E38]/80 hover:text-[#009D91] after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Right Magnetic CTA + Animated Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticButton
            as="a"
            href="#contact"
            onClick={(e) => scrollToSection(e, '#contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#009D91] text-white text-xs font-semibold tracking-wide hover:bg-[#00C9B7] shadow-[0_8px_20px_-6px_rgba(0,157,145,0.45)] transition-colors duration-300"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>

          <button
            type="button"
            onClick={() => setOpen((p) => !p)}
            className="xl:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-full hover:bg-[#E7F6F4] transition-colors"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
          >
            <span
              className={`block w-5 h-[1.8px] bg-[#152E38] transition-all duration-300 origin-center ${
                open ? 'translate-y-[4.8px] rotate-45 bg-[#009D91]' : ''
              }`}
            />
            <span
              className={`block w-5 h-[1.8px] bg-[#152E38] transition-all duration-200 ${
                open ? 'opacity-0 scale-x-0' : 'opacity-100'
              }`}
            />
            <span
              className={`block w-5 h-[1.8px] bg-[#152E38] transition-all duration-300 origin-center ${
                open ? '-translate-y-[4.8px] -rotate-45 bg-[#009D91]' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <div
        className={`h-[2px] w-full transition-opacity duration-300 ${
          scrolled ? 'bg-[#152E38]/6 opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="h-full bg-[#00C9B7] transition-[width] duration-75"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Animated Mobile Hamburger Drawer */}
      <div
        className={`xl:hidden overflow-hidden transition-all duration-300 ease-out bg-[#FCFDFE]/96 backdrop-blur-xl ${
          open ? 'max-h-[480px] opacity-100 border-t border-[#152E38]/8' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav className="px-5 py-5 flex flex-col gap-1" aria-label="Mobile Navigation">
          {LINKS.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className={`py-2.5 px-3 rounded-lg text-base font-display font-semibold flex items-center justify-between transition-colors ${
                  isActive
                    ? 'bg-[#E7F6F4] text-[#009D91]'
                    : 'text-[#152E38] hover:bg-[#E7F6F4]/60 hover:text-[#009D91]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#00C9B7]" />}
              </a>
            )
          })}
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, '#contact')}
            className="mt-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#009D91] hover:bg-[#00C9B7] text-white text-xs font-semibold tracking-wider uppercase transition-colors"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </nav>
      </div>
    </header>
  )
}
