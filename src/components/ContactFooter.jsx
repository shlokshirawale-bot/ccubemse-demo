import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { ASSETS } from '../lib/assets'
import { BRAND } from '../data/siteContent'
import MagneticButton from './MagneticButton'
import SplitText from './SplitText'

export default function ContactFooter() {
  const [form, setForm] = useState({
    name: '',
    organization: '',
    sector: 'Residential Complex',
    scope: 'FTTX CCTV Deployment (Existing Service)',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <section id="contact" className="bg-[#E7F6F4] py-24 lg:py-36">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            {/* Left Editorial Brand Lockup */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#009D91] font-semibold block">
                  08 / Project Enquiry
                </span>
                <SplitText
                  tag="h2"
                  text="Bring Optical Convergence to Your Site."
                  splitType="words"
                  effect="rise"
                  trigger="view"
                  delay={60}
                  duration={0.9}
                  mask={true}
                  accentColor="#00C9B7"
                  textAlign="left"
                  rootMargin="-60px"
                  className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.03] text-[#152E38]"
                />
                <p className="text-base text-[#152E38]/75 leading-relaxed">
                  Initiate an assessment for active FTTX CCTV infrastructure, Camera-as-a-Service,
                  or pilot discussions around the proposed CCUBEMSE Faceplate &amp; FTT-X Everywhere
                  roadmap.
                </p>
              </div>

              <div className="hairline-t pt-7 flex items-center gap-5">
                <img
                  src={ASSETS.companyLogo}
                  alt={`${BRAND.name} official logo`}
                  className="w-20 h-20 object-contain hairline-all bg-white p-1.5 shrink-0"
                  loading="lazy"
                />
                <div className="space-y-1">
                  <p className="font-display font-bold text-xl text-[#152E38]">{BRAND.name}</p>
                  <p className="text-xs font-medium text-[#009D91]">{BRAND.tagline}</p>
                  <p className="font-mono text-xs text-[#152E38]/65 pt-1">{BRAND.domain}</p>
                </div>
              </div>
            </div>

            {/* Right Minimal Animated Underline Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="hairline-all bg-[#FCFDFE] p-10 sm:p-14 space-y-5 shadow-[0_20px_50px_-24px_rgba(21,46,56,0.1)]">
                  <div className="w-11 h-11 rounded-full bg-[#009D91] text-white flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-3xl text-[#152E38]">
                    Enquiry Summary Prepared
                  </h3>
                  <p className="text-base text-[#152E38]/75 max-w-lg">
                    Thank you, <span className="font-semibold text-[#152E38]">{form.name}</span>.
                    Your specification for <span className="font-semibold">{form.scope}</span> ({form.sector})
                    has been structured for {BRAND.name} ({BRAND.domain}).
                  </p>
                  <MagneticButton
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#009D91] text-white text-xs font-mono uppercase tracking-wider hover:bg-[#00C9B7] transition-colors"
                  >
                    <span>Edit Specification</span>
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                </div>
              ) : (
                <form
                  onSubmit={onSubmit}
                  className="bg-[#FCFDFE] hairline-all p-8 sm:p-12 space-y-8 shadow-[0_20px_50px_-24px_rgba(21,46,56,0.08)]"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="group">
                      <label
                        htmlFor="c-name"
                        className="block font-mono text-[11px] uppercase tracking-wider text-[#152E38]/65 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full bg-transparent border-b border-[#152E38]/20 focus:border-[#00C9B7] py-3 text-base text-[#152E38] placeholder:text-[#152E38]/35 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="group">
                      <label
                        htmlFor="c-org"
                        className="block font-mono text-[11px] uppercase tracking-wider text-[#152E38]/65 mb-2"
                      >
                        Organization / Site *
                      </label>
                      <input
                        id="c-org"
                        type="text"
                        required
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        placeholder="Complex, office, school, or plant"
                        className="w-full bg-transparent border-b border-[#152E38]/20 focus:border-[#00C9B7] py-3 text-base text-[#152E38] placeholder:text-[#152E38]/35 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <label
                        htmlFor="c-sector"
                        className="block font-mono text-[11px] uppercase tracking-wider text-[#152E38]/65 mb-2"
                      >
                        Facility Type
                      </label>
                      <select
                        id="c-sector"
                        value={form.sector}
                        onChange={(e) => setForm({ ...form, sector: e.target.value })}
                        className="w-full bg-transparent border-b border-[#152E38]/20 focus:border-[#00C9B7] py-3 text-base text-[#152E38] focus:outline-none transition-colors"
                      >
                        <option>Residential Complex</option>
                        <option>Commercial Building</option>
                        <option>Corporate Office</option>
                        <option>School / Campus</option>
                        <option>Industrial Facility</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="c-scope"
                        className="block font-mono text-[11px] uppercase tracking-wider text-[#152E38]/65 mb-2"
                      >
                        Solution Scope
                      </label>
                      <select
                        id="c-scope"
                        value={form.scope}
                        onChange={(e) => setForm({ ...form, scope: e.target.value })}
                        className="w-full bg-transparent border-b border-[#152E38]/20 focus:border-[#00C9B7] py-3 text-base text-[#152E38] focus:outline-none transition-colors"
                      >
                        <option>FTTX CCTV Deployment (Existing Service)</option>
                        <option>Camera-as-a-Service &amp; VMS (Existing Service)</option>
                        <option>FTTX + Faceplate Concept (Proposed)</option>
                        <option>FTT-X Everywhere Building Pilot (Proposed)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="c-msg"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#152E38]/65 mb-2"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="c-msg"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Outline your surveillance coverage, building blocks, or optical backbone objectives..."
                      className="w-full bg-transparent border-b border-[#152E38]/20 focus:border-[#00C9B7] py-3 text-base text-[#152E38] placeholder:text-[#152E38]/35 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <MagneticButton
                      type="submit"
                      className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[#009D91] text-white text-xs font-mono font-semibold uppercase tracking-[0.18em] hover:bg-[#00C9B7] shadow-[0_12px_28px_-8px_rgba(0,157,145,0.45)] transition-colors"
                    >
                      <span>Submit Project Brief</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#FCFDFE] hairline-t py-12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 hairline-b">
            <div className="flex items-center gap-3.5">
              <img
                src={ASSETS.shortLogo}
                alt={BRAND.shortMark}
                className="h-9 w-9 object-contain mix-blend-multiply"
                loading="lazy"
              />
              <div>
                <p className="font-display font-bold text-base text-[#152E38]">{BRAND.name}</p>
                <p className="text-xs text-[#009D91] font-medium">{BRAND.tagline}</p>
              </div>
            </div>

            <nav className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Footer Navigation">
              {[
                { label: 'Overview', href: '#hero' },
                { label: 'Solutions', href: '#solutions' },
                { label: 'Copper vs Fibre', href: '#copper-to-fibre' },
                { label: 'Architecture', href: '#architecture' },
                { label: 'Smart Building', href: '#smart-building' },
                { label: 'Faceplate', href: '#faceplate' },
                { label: 'Industries', href: '#industries' },
                { label: 'Roadmap', href: '#roadmap' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    const el = document.getElementById(link.href.slice(1))
                    if (!el) return
                    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
                    window.scrollTo({
                      top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 64),
                      behavior: reduced ? 'auto' : 'smooth',
                    })
                  }}
                  className="text-xs font-medium text-[#152E38]/70 hover:text-[#009D91] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <p className="text-xs text-[#152E38]/65 max-w-2xl leading-relaxed">
              FTTX-based CCTV, OLT/ONU optical backbones, VMS integration, and Camera-as-a-Service
              are active offerings. The CCUBEMSE Faceplate, Smart Building visualization, and
              FTT-X Everywhere roadmap depict proposed next-phase concepts.
            </p>

            <p className="font-mono text-xs text-[#152E38]/75 shrink-0">
              {BRAND.domain} · © {new Date().getFullYear()} {BRAND.name}
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
