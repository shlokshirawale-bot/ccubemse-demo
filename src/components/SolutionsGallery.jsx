import { useState } from 'react'
import CircularGallery from './CircularGallery'
import SplitText from './SplitText'

const BASE = import.meta.env.BASE_URL

const GALLERY_ITEMS = [
  {
    image: `${BASE}gallery-images/cctv-surveillance.jpg`,
    text: 'CCTV Surveillance',
    status: 'Existing FTTX Solution',
    description:
      'Active FTTX-based CCTV surveillance replacing conventional UTP/STP & coaxial wiring with long-distance optical clarity.',
    alt: 'Dome CCTV surveillance camera unit',
  },
  {
    image: `${BASE}gallery-images/optical-fibre.jpg`,
    text: 'Optical Fibre',
    status: 'Existing Core Backbone',
    description:
      'High-bandwidth optical fibre backbone delivering interference-free transmission and Copper Optimization.',
    alt: 'Illuminated optical fibre strands',
  },
  {
    image: `${BASE}gallery-images/faceplate-concept.jpg`,
    text: 'Faceplate Concept (Proposed)',
    status: 'Conceptual Illustration · Proposed',
    description:
      'Reference wall terminal illustrating the proposed CCUBEMSE FTTX Faceplate concept: One Fibre Infrastructure – Multiple Services.',
    alt: 'Conceptual wall faceplate showing optical fibre and ethernet ports',
  },
  {
    image: `${BASE}gallery-images/smart-buildings.jpg`,
    text: 'Smart Buildings (Proposed)',
    status: 'Conceptual Visualization · Proposed',
    description:
      'Conceptual isometric multi-floor building view showing unified CCTV, Internet, Voice, Wi-Fi, Data, and IoT connectivity.',
    alt: 'Conceptual smart building cutaway illustration',
  },
  {
    image: `${BASE}gallery-images/commercial-infrastructure.jpg`,
    text: 'Commercial Infrastructure',
    status: 'FTT-X Application',
    description:
      'Scalable optical distribution for commercial complexes, corporate offices, and institutional campuses.',
    alt: 'Modern glass commercial office building',
  },
  {
    image: `${BASE}gallery-images/industrial-connectivity.jpg`,
    text: 'Industrial Connectivity (Proposed)',
    status: 'Conceptual Application · Proposed',
    description:
      'Conceptual automated industrial facility illustrating interference-resistant optical fibre across plants and warehouses.',
    alt: 'Conceptual automated industrial facility',
  },
]

export default function SolutionsGallery() {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = GALLERY_ITEMS[activeIndex] || GALLERY_ITEMS[0]

  return (
    <section id="solutions" className="bg-[#FCFDFE] py-20 lg:py-28 hairline-t">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-8">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#009D91] font-semibold block">
              Solutions &amp; Applications
            </span>
            <SplitText
              tag="h2"
              text="From CCTV Surveillance to Converged Infrastructure."
              splitType="words"
              effect="rise"
              trigger="view"
              delay={55}
              duration={0.9}
              mask={true}
              accentColor="#00C9B7"
              textAlign="left"
              rootMargin="-60px"
              className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.03] text-[#152E38]"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#152E38]/75 leading-relaxed">
              Drag, scroll, or tap any panel in the curved gallery to inspect CCUBEMSE LLP&apos;s
              deployed FTTX solutions and proposed next-phase concepts.
            </p>
          </div>
        </div>
      </div>

      {/* Curved Interactive WebGL Circular Gallery */}
      <div className="w-full h-[460px] sm:h-[540px] lg:h-[600px] relative">
        <CircularGallery
          items={GALLERY_ITEMS}
          bend={2.4}
          textColor="#152E38"
          font="bold 28px Plus Jakarta Sans"
          fontUrl="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&display=swap"
          borderRadius={0.05}
          itemSize={0.94}
          itemAspect={0.86}
          gap={0.28}
          fadeEdges={0.1}
          shadow={0.18}
          scrollEase={0.05}
          autoScroll={0.3}
          openOnClick={true}
          onActiveChange={(idx) => setActiveIndex(idx)}
        />
      </div>

      {/* Clean Active Category Readout */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mt-4">
        <div className="hairline-t pt-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-display font-bold text-lg text-[#152E38]">
                {current.text}
              </span>
              <span
                className={`font-mono text-[11px] uppercase tracking-wider font-semibold ${
                  current.status.includes('Proposed') || current.status.includes('Conceptual')
                    ? 'text-[#E51B23]'
                    : 'text-[#009D91]'
                }`}
              >
                {current.status}
              </span>
            </div>
            <p className="text-sm text-[#152E38]/75 max-w-3xl">{current.description}</p>
          </div>

          <span className="font-mono text-xs text-[#009D91] shrink-0">
            Drag · Scroll · Click card to expand
          </span>
        </div>
      </div>
    </section>
  )
}
