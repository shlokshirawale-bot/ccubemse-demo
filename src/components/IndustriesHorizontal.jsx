import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { INDUSTRIES } from '../data/siteContent'
import { ASSETS } from '../lib/assets'
import SplitText from './SplitText'
import ScrollReveal from './ScrollReveal'

gsap.registerPlugin(ScrollTrigger)

function SectorBlueprint({ id }) {
  if (id === 'residential') {
    return (
      <img
        src={ASSETS.cctvCameraPhoto}
        alt="Deployed CCUBEMSE FTTX CCTV surveillance installation"
        className="w-full h-full object-cover"
        loading="lazy"
      />
    )
  }

  return (
    <svg viewBox="0 0 600 380" className="w-full h-full bg-[#FCFDFE]" aria-hidden="true">
      <g stroke="#152E38" strokeOpacity="0.1" strokeWidth="1">
        <line x1="0" y1="95" x2="600" y2="95" />
        <line x1="0" y1="190" x2="600" y2="190" />
        <line x1="0" y1="285" x2="600" y2="285" />
        <line x1="150" y1="0" x2="150" y2="380" />
        <line x1="300" y1="0" x2="300" y2="380" />
        <line x1="450" y1="0" x2="450" y2="380" />
      </g>

      {id === 'commercial' && (
        <g fill="none" stroke="#152E38" strokeOpacity="0.7" strokeWidth="2">
          <rect x="130" y="70" width="150" height="250" fill="#E7F6F4" />
          <rect x="280" y="120" width="180" height="200" fill="#FCFDFE" />
          <path d="M 90 320 L 510 320" stroke="#009D91" strokeWidth="3" />
          <path d="M 205 320 L 205 90 M 370 320 L 370 140" stroke="#00C9B7" strokeWidth="2.5" className="fibre-flow" />
        </g>
      )}

      {id === 'offices' && (
        <g fill="none" stroke="#152E38" strokeOpacity="0.7" strokeWidth="2">
          <rect x="90" y="100" width="420" height="190" fill="#E7F6F4" />
          <line x1="90" y1="195" x2="510" y2="195" stroke="#00C9B7" strokeWidth="2.5" className="fibre-flow" />
          {[160, 260, 360, 440].map((x) => (
            <circle key={x} cx={x} cy={195} r="7" fill="#009D91" stroke="#FCFDFE" strokeWidth="2" />
          ))}
        </g>
      )}

      {id === 'schools' && (
        <g fill="none" stroke="#152E38" strokeOpacity="0.7" strokeWidth="2">
          <rect x="100" y="130" width="170" height="160" fill="#E7F6F4" />
          <rect x="330" y="110" width="170" height="180" fill="#FCFDFE" />
          <path d="M 185 290 L 185 320 L 415 320 L 415 290" stroke="#00C9B7" strokeWidth="3" className="fibre-flow" />
          <circle cx="300" cy={320} r="8" fill="#E51B23" stroke="none" />
        </g>
      )}

      {id === 'industrial' && (
        <g fill="none" stroke="#152E38" strokeOpacity="0.7" strokeWidth="2">
          <polygon points="90,290 90,150 190,110 190,150 290,110 290,150 390,110 390,290" fill="#E7F6F4" />
          <rect x="420" y="160" width="95" height="130" fill="#FCFDFE" />
          <path d="M 70 290 L 530 290" stroke="#00C9B7" strokeWidth="3.5" className="fibre-flow" />
        </g>
      )}
    </svg>
  )
}

export default function IndustriesHorizontal() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 768px)', () => {
        const track = trackRef.current
        if (!track) return
        const getScrollAmount = () => -(track.scrollWidth - window.innerWidth)

        gsap.to(track, {
          x: getScrollAmount,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${Math.max(900, track.scrollWidth - window.innerWidth)}`,
            pin: true,
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="industries"
      ref={sectionRef}
      className="bg-[#E7F6F4] hairline-t overflow-hidden relative"
    >
      {/* Desktop Horizontal Scroll Track */}
      <div className="hidden md:flex h-screen min-h-[640px] items-center">
        <div ref={trackRef} className="flex items-stretch gap-14 px-12 will-change-transform">
          <div className="w-[38vw] min-w-[400px] shrink-0 flex flex-col justify-center pr-8">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#009D91] font-semibold mb-4">
              06 / FTT-X Everywhere
            </span>
            <SplitText
              tag="h2"
              text="Built for Every Environment."
              splitType="words"
              effect="rise"
              trigger="view"
              delay={60}
              duration={0.9}
              mask={true}
              accentColor="#00C9B7"
              textAlign="left"
              rootMargin="-60px"
              className="font-display font-extrabold text-5xl lg:text-6xl leading-[0.98] text-[#152E38]"
            />
            <ScrollReveal
              mode="enter"
              splitBy="words"
              effect="rise"
              highlightColor="#00C9B7"
              baseOpacity={0.16}
              baseRotation={0}
              enableBlur={false}
              stagger={0.035}
              duration={0.65}
              containerClassName="mt-5 max-w-md"
              textClassName="!text-base !font-normal !leading-relaxed text-[#152E38]/80"
            >
              Where conventional UTP/STP and coaxial copper fail on distance, bandwidth, or scale, CCUBEMSE LLP deploys unified optical infrastructure.
            </ScrollReveal>
            <div className="mt-8 flex items-center gap-3 font-mono text-xs text-[#152E38]/60 uppercase tracking-widest">
              <span className="h-[1px] w-10 bg-[#00C9B7]" />
              <span>Scroll horizontally through 05 sectors</span>
            </div>
          </div>

          {INDUSTRIES.map((sector, idx) => (
            <article
              key={sector.id}
              className="w-[62vw] max-w-[780px] shrink-0 flex flex-col justify-center py-8"
            >
              <div className="grid grid-cols-12 gap-8 items-center">
                <div className="col-span-7 aspect-[16/10] hairline-all overflow-hidden bg-[#FCFDFE] shadow-[0_20px_50px_-24px_rgba(21,46,56,0.12)]">
                  <SectorBlueprint id={sector.id} />
                </div>
                <div className="col-span-5 space-y-4">
                  <span className="font-display font-extrabold text-6xl text-[#009D91]/25 block leading-none">
                    0{idx + 1}
                  </span>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#009D91] font-semibold">
                    {sector.subtitle}
                  </p>
                  <h3 className="font-display font-extrabold text-3xl text-[#152E38] leading-tight">
                    {sector.title}
                  </h3>
                  <p className="text-sm text-[#152E38]/75 leading-relaxed">
                    {sector.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Mobile Horizontal Snap Rail */}
      <div className="md:hidden py-16 px-5 space-y-6">
        <div className="space-y-3">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#009D91] font-semibold">
            06 / FTT-X Everywhere
          </span>
          <h2 className="font-display font-extrabold text-3xl text-[#152E38]">
            Built for Every Environment.
          </h2>
        </div>

        <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4">
          {INDUSTRIES.map((sector, idx) => (
            <article
              key={sector.id}
              className="w-[84vw] shrink-0 snap-center bg-[#FCFDFE] hairline-all p-5 space-y-4"
            >
              <div className="aspect-video overflow-hidden hairline-all bg-[#FCFDFE]">
                <SectorBlueprint id={sector.id} />
              </div>
              <span className="font-mono text-xs font-semibold text-[#009D91]">
                0{idx + 1} · {sector.subtitle}
              </span>
              <h3 className="font-display font-bold text-2xl text-[#152E38]">{sector.title}</h3>
              <p className="text-sm text-[#152E38]/75 leading-relaxed">{sector.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
