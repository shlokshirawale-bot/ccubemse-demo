import { BRAND } from '../data/siteContent'
import { ASSETS } from '../lib/assets'
import SplitText from './SplitText'
import ScrollReveal from './ScrollReveal'
import ScrollStack, { ScrollStackItem } from './ScrollStack'

const STACK_PANELS = [
  {
    step: '01',
    title: 'FTTX-Based CCTV',
    status: 'Proven Foundation',
    bgClass: 'bg-[#FCFDFE]',
    summary:
      'CCUBEMSE LLP replaced conventional UTP/STP and coaxial surveillance wiring with optical fibre FTTX links — overcoming distance limits, electromagnetic noise, and recurring maintenance bottlenecks.',
    highlights: ['Optical Fibre CCTV Links', 'Centralized OLT & VMS Integration', 'Camera-as-a-Service Delivery'],
    visual: 'cctv',
  },
  {
    step: '02',
    title: 'Optical Fibre & Faceplate',
    status: 'Proposed Next Step',
    bgClass: 'bg-[#E7F6F4]',
    summary:
      'Building on proven optical CCTV deployments, the proposed FTTX-compatible Faceplate terminates fibre cleanly at the wall — delivering CCTV, Internet, Voice, Wi-Fi, Data, and IoT from one point.',
    highlights: ['One Fibre Infrastructure – Multiple Services', 'Compact Architectural Wall Terminal', 'Eliminates Redundant Copper Drops'],
    visual: 'faceplate',
  },
  {
    step: '03',
    title: 'FTT-X Everywhere',
    status: 'Expansion Vision',
    bgClass: 'bg-[#FCFDFE]',
    summary:
      'Extending converged optical fibre across residential complexes, commercial buildings, corporate offices, schools, and industrial facilities — replacing copper dependency at building scale.',
    highlights: ['Copper Optimization USP', 'Long-Distance Campus Reach', 'Scalable Multi-Tenant Backbone'],
    visual: 'everywhere',
  },
  {
    step: '04',
    title: 'Smart Building Infrastructure',
    status: 'Integrated Ecosystem',
    bgClass: 'bg-[#E7F6F4]',
    summary:
      'A single vertical optical riser spine connects every floor from ground OLT intake to rooftop perimeter vigilance, supporting automated building telemetry and high-speed enterprise access.',
    highlights: ['Infrastructure Once. Services Many Times.', 'Unified Riser & Floor Distribution', 'Future-Ready IoT & Access Control'],
    visual: 'building',
  },
  {
    step: '05',
    title: 'Smart City Vision',
    status: 'Long-Term Horizon',
    bgClass: 'bg-[#FCFDFE]',
    summary:
      'Connecting individual smart buildings, campuses, and industrial zones into cohesive city-scale optical vigilance and high-bandwidth digital infrastructure.',
    highlights: ['Interconnected Urban Optical Mesh', 'Unified Security & Civic Telemetry', 'High-Capacity Future Infrastructure'],
    visual: 'city',
  },
]

function StageVisual({ visual }) {
  if (visual === 'cctv') {
    return (
      <div className="relative h-56 sm:h-full min-h-[220px] hairline-all overflow-hidden bg-[#E7F6F4]">
        <img
          src={ASSETS.cctvCameraPhoto}
          alt="Deployed CCUBEMSE FTTX CCTV installation"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <svg viewBox="0 0 400 40" className="absolute bottom-0 inset-x-0 w-full h-8 bg-[#FCFDFE]/90" aria-hidden="true">
          <line x1="20" y1="20" x2="380" y2="20" stroke="#009D91" strokeWidth="2.5" />
          <line x1="20" y1="20" x2="380" y2="20" stroke="#00C9B7" strokeWidth="2.5" className="fibre-flow" />
          <circle r="4.5" fill="#00C9B7">
            <animateMotion dur="2.2s" repeatCount="indefinite" path="M 20 20 L 380 20" />
          </circle>
        </svg>
      </div>
    )
  }

  return (
    <div className="h-56 sm:h-full min-h-[220px] hairline-all bg-[#FCFDFE] p-4 flex items-center justify-center">
      <svg viewBox="0 0 420 250" className="w-full h-full" aria-hidden="true">
        {visual === 'faceplate' && (
          <g>
            <rect x="130" y="35" width="160" height="180" rx="10" fill="#E7F6F4" stroke="#009D91" strokeWidth="1.5" />
            <rect x="180" y="95" width="60" height="50" rx="6" fill="#009D91" />
            <path d="M 20 120 L 180 120" stroke="#009D91" strokeWidth="3" />
            <path d="M 20 120 L 180 120" stroke="#00C9B7" strokeWidth="2.5" className="fibre-flow" />
            {[65, 120, 175].map((y) => (
              <g key={y}>
                <path d={`M 240 120 C 290 120, 310 ${y}, 390 ${y}`} fill="none" stroke="#00C9B7" strokeWidth="2.5" className="fibre-flow" />
                <circle cx="390" cy={y} r="6" fill="#009D91" />
              </g>
            ))}
          </g>
        )}

        {visual === 'everywhere' && (
          <g>
            <circle cx="70" cy="125" r="24" fill="#009D91" />
            <text x="70" y="129" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
              FTTX
            </text>
            {[40, 82, 125, 168, 210].map((y, idx) => {
              const labels = ['RESIDENTIAL', 'COMMERCIAL', 'OFFICES', 'SCHOOLS', 'INDUSTRIAL']
              return (
                <g key={y}>
                  <path d={`M 94 125 C 165 125, 185 ${y}, 265 ${y}`} fill="none" stroke="#00C9B7" strokeWidth="2.5" className="fibre-flow" />
                  <rect x="265" y={y - 13} width="128" height="26" rx="13" fill="#E7F6F4" stroke="#009D91" strokeWidth="1.2" />
                  <text x="329" y={y + 4} textAnchor="middle" fill="#152E38" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">
                    {labels[idx]}
                  </text>
                </g>
              )
            })}
          </g>
        )}

        {visual === 'building' && (
          <g>
            <rect x="135" y="25" width="150" height="200" rx="6" fill="#E7F6F4" stroke="#152E38" strokeOpacity="0.25" />
            <line x1="210" y1="215" x2="210" y2="35" stroke="#009D91" strokeWidth="4" />
            <line x1="210" y1="215" x2="210" y2="35" stroke="#00C9B7" strokeWidth="3" className="fibre-flow" />
            {[60, 105, 150, 195].map((y) => (
              <g key={y}>
                <line x1="150" y1={y} x2="270" y2={y} stroke="#00C9B7" strokeWidth="2" className="fibre-flow" />
                <circle cx="155" cy={y} r="4.5" fill="#009D91" />
                <circle cx="265" cy={y} r="4.5" fill="#00C9B7" />
              </g>
            ))}
          </g>
        )}

        {visual === 'city' && (
          <g>
            {[
              { x: 80, y: 175 },
              { x: 160, y: 80 },
              { x: 255, y: 155 },
              { x: 340, y: 75 },
            ].map((node, idx, arr) => (
              <g key={idx}>
                {idx < arr.length - 1 && (
                  <line
                    x1={node.x}
                    y1={node.y}
                    x2={arr[idx + 1].x}
                    y2={arr[idx + 1].y}
                    stroke="#00C9B7"
                    strokeWidth="2.8"
                    className="fibre-flow"
                  />
                )}
                <circle cx={node.x} cy={node.y} r="14" fill="#E7F6F4" stroke="#009D91" strokeWidth="2" />
                <circle cx={node.x} cy={node.y} r="5" fill="#00C9B7" />
              </g>
            ))}
            <path d="M 80 175 Q 210 230 340 75" fill="none" stroke="#009D91" strokeOpacity="0.45" strokeWidth="2" className="fibre-flow" />
          </g>
        )}
      </svg>
    </div>
  )
}

export default function RoadmapTimeline() {
  return (
    <section
      id="roadmap"
      className="bg-[#FCFDFE] py-24 lg:py-36 hairline-t hairline-b"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#009D91] font-semibold block">
              07 / Technology Roadmap
            </span>
            <SplitText
              tag="h2"
              text="From Camera Connectivity to Complete Fibre Connectivity."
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
            <p className="text-sm font-medium text-[#009D91] mb-2">{BRAND.marathiVision}</p>
            <p className="text-sm text-[#152E38]/75 leading-relaxed">
              Scroll through the five evolutionary milestones connecting deployed FTTX CCTV
              architecture to smart buildings and city-scale optical networks.
            </p>
          </div>
        </div>

        {/* 5 Immersive Stacked Roadmap Panels */}
        <ScrollStack
          useWindowScroll={true}
          smoothScroll={false}
          stackPosition="12%"
          itemDistance={85}
          itemStackDistance={22}
          itemScale={0.03}
          baseScale={0.88}
          dimAmount={0.06}
          blurAmount={0}
          holdDistance={140}
        >
          {STACK_PANELS.map((panel, idx) => (
            <ScrollStackItem
              key={panel.step}
              itemClassName={`${panel.bgClass} p-6 sm:p-10 lg:p-12`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
                {/* Alternating Asymmetric Composition */}
                <div
                  className={`lg:col-span-7 space-y-5 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="font-display font-extrabold text-4xl sm:text-5xl text-[#009D91] leading-none">
                      {panel.step}
                    </span>
                    <span className="h-[1px] w-10 bg-[#00C9B7]" />
                    <span
                      className={`font-mono text-xs uppercase tracking-[0.18em] font-semibold ${
                        panel.step === '01' ? 'text-[#009D91]' : 'text-[#E51B23]'
                      }`}
                    >
                      {panel.status}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-[#152E38] leading-tight">
                    {panel.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#152E38]/78 leading-relaxed max-w-2xl">
                    {panel.summary}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 hairline-t">
                    {panel.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-2 pt-3 font-mono text-xs text-[#152E38]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00C9B7]" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={`lg:col-span-5 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <StageVisual visual={panel.visual} />
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>

        {/* FTT-X Everywhere Vision — Scroll-Scrubbed Statement */}
        <div className="mt-12 pt-14 hairline-t grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 pt-2">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#009D91] font-semibold block">
              FTT-X Everywhere Vision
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
              wordAnimationEnd="bottom 62%"
              textClassName="font-display text-[#152E38]"
            >
              Wherever conventional copper infrastructure stands today, CCUBEMSE LLP envisions unified optical fibre — extending from proven FTTX CCTV across residential complexes, offices, schools, and industrial facilities into future smart cities.
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
