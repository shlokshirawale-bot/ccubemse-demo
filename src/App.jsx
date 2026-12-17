import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import HeroCanvas from './components/HeroCanvas'

gsap.registerPlugin(ScrollTrigger)

const SolutionsGallery = lazy(() => import('./components/SolutionsGallery'))
const CopperToFibre = lazy(() => import('./components/CopperToFibre'))
const ArchitectureSection = lazy(() => import('./components/ArchitectureSection'))
const SmartBuildingSection = lazy(() => import('./components/SmartBuildingSection'))
const FaceplateExplorer = lazy(() => import('./components/FaceplateExplorer'))
const IndustriesHorizontal = lazy(() => import('./components/IndustriesHorizontal'))
const RoadmapTimeline = lazy(() => import('./components/RoadmapTimeline'))
const ContactFooter = lazy(() => import('./components/ContactFooter'))

function SectionFallback({ minHeight = 'min-h-[420px]', bg = 'bg-[#FCFDFE]', onMount }) {
  useEffect(() => () => onMount?.(), [onMount])
  return <div className={`${bg} ${minHeight} w-full`} aria-hidden="true" />
}

export default function App() {
  const rootRef = useRef(null)
  const refreshTimerRef = useRef(0)
  const [scrollProgress, setScrollProgress] = useState(0)

  const scheduleRefresh = useCallback(() => {
    window.clearTimeout(refreshTimerRef.current)
    refreshTimerRef.current = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 80)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(refreshTimerRef.current)
    }
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.parallax-media').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 18 },
          {
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className="min-h-screen bg-[#FCFDFE] text-[#152E38]">
      <Navbar scrollProgress={scrollProgress} />
      <main>
        <HeroCanvas />
        <Suspense fallback={<SectionFallback minHeight="min-h-[680px]" onMount={scheduleRefresh} />}>
          <SolutionsGallery />
        </Suspense>
        <Suspense fallback={<SectionFallback minHeight="min-h-[720px]" bg="bg-[#E7F6F4]" onMount={scheduleRefresh} />}>
          <CopperToFibre />
        </Suspense>
        <Suspense fallback={<SectionFallback minHeight="min-h-[640px]" onMount={scheduleRefresh} />}>
          <ArchitectureSection />
        </Suspense>
        <Suspense fallback={<SectionFallback minHeight="min-h-[680px]" bg="bg-[#E7F6F4]" onMount={scheduleRefresh} />}>
          <SmartBuildingSection />
        </Suspense>
        <Suspense fallback={<SectionFallback minHeight="min-h-[640px]" onMount={scheduleRefresh} />}>
          <FaceplateExplorer />
        </Suspense>
        <Suspense fallback={<SectionFallback minHeight="min-h-[700px]" bg="bg-[#E7F6F4]" onMount={scheduleRefresh} />}>
          <IndustriesHorizontal />
        </Suspense>
        <Suspense fallback={<SectionFallback minHeight="min-h-[760px]" onMount={scheduleRefresh} />}>
          <RoadmapTimeline />
        </Suspense>
        <Suspense fallback={<SectionFallback minHeight="min-h-[540px]" bg="bg-[#E7F6F4]" onMount={scheduleRefresh} />}>
          <ContactFooter />
        </Suspense>
      </main>
    </div>
  )
}
