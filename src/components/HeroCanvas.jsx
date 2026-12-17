import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { ASSETS } from '../lib/assets'
import { BRAND } from '../data/siteContent'
import MagneticButton from './MagneticButton'
import SplitText from './SplitText'
import ScrollReveal from './ScrollReveal'

gsap.registerPlugin(ScrollTrigger)

export default function HeroCanvas() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const videoWrapRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (video) {
      video.muted = true
      video.defaultMuted = true
      if (!reduced) {
        const playPromise = video.play()
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {})
        }
      }
    }

    if (reduced) return

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current.querySelectorAll('.hero-line'),
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: 'power3.out' }
        )
      }

      if (videoWrapRef.current) {
        gsap.fromTo(
          videoWrapRef.current,
          { scale: 1 },
          {
            scale: 1.03,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="hero" ref={sectionRef} className="bg-[#FCFDFE] pt-16 overflow-hidden">
      {/* Minimal DJI-Inspired Editorial Opening */}
      <div
        ref={headingRef}
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 pb-10 sm:pt-20 sm:pb-14 text-center"
      >
        <p className="hero-line font-mono text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#009D91] font-semibold">
          {BRAND.name} · {BRAND.tagline}
        </p>

        <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-[4.25rem] leading-[1.03] text-[#152E38] max-w-4xl mx-auto mt-4">
          <SplitText
            tag="span"
            text="CCTV Was the Beginning."
            splitType="words"
            effect="rise"
            trigger="load"
            delay={70}
            duration={0.95}
            mask={true}
            accentColor="#00C9B7"
            textAlign="center"
            className="block"
          />
          <SplitText
            tag="span"
            text="FTT-X Everywhere Is the Vision."
            splitType="words"
            effect="rise"
            trigger="load"
            delay={70}
            duration={1.0}
            mask={true}
            color="#009D91"
            textAlign="center"
            className="block"
          />
        </h1>

        <p className="hero-line text-sm sm:text-base text-[#152E38]/70 max-w-2xl mx-auto mt-5 leading-relaxed">
          Optical fibre vigilance today. Unified building connectivity for tomorrow.
        </p>

        <div className="hero-line mt-8 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            as="a"
            href="#solutions"
            className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#009D91] text-white text-xs sm:text-sm font-semibold tracking-wide hover:bg-[#00C9B7] shadow-[0_12px_28px_-8px_rgba(0,157,145,0.45)] transition-colors duration-300"
          >
            <span>Explore Solutions</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </MagneticButton>

          <MagneticButton
            as="a"
            href="#contact"
            padding={50}
            magnetStrength={4.2}
            maxOffset={8}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[#152E38]/20 text-[#152E38] text-xs sm:text-sm font-semibold tracking-wide hover:border-[#009D91] hover:text-[#009D91] transition-colors duration-300"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </MagneticButton>
        </div>
      </div>

      {/* Full-Width Unobstructed Cinematic Autoplaying CCTV Video */}
      <div className="w-full overflow-hidden bg-[#FCFDFE]">
        <div ref={videoWrapRef} className="w-full aspect-video max-h-[82vh] overflow-hidden">
          <video
            ref={videoRef}
            src={ASSETS.heroVideo}
            poster={ASSETS.heroPoster}
            autoPlay
            muted
            loop
            playsInline
            disablePictureInPicture
            preload="auto"
            aria-label="CCUBEMSE FTTX CCTV product showcase video"
            className="w-full h-full object-cover block"
          />
        </div>
      </div>

      {/* Company Introduction — Scroll-Synchronized Editorial Reveal */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 pt-2">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#009D91] font-semibold block">
              01 / Company Introduction
            </span>
          </div>
          <div className="lg:col-span-9">
            <ScrollReveal
              mode="scrub"
              splitBy="words"
              effect="fade"
              highlightColor="#00C9B7"
              baseOpacity={0.14}
              baseRotation={0}
              enableBlur={true}
              blurStrength={4}
              stagger={0.04}
              wordAnimationEnd="bottom 58%"
              textClassName="font-display text-[#152E38]"
            >
              CCUBEMSE LLP began by transforming conventional CCTV networks through optical fibre FTTX architecture — overcoming copper distance limits, bandwidth bottlenecks, and maintenance overhead across real-world vigilance deployments.
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
