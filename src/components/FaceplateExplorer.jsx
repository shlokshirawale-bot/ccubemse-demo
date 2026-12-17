import { useState } from 'react'
import SplitText from './SplitText'

const HOTSPOTS = [
  {
    id: 'optical-in',
    num: '01',
    title: 'SC/APC Optical Fibre Input',
    role: 'Backbone Termination',
    x: 150,
    y: 120,
    trace: 'M 150 120 L 290 120 L 290 225',
    detail: 'Receives the single optical fibre drop from the ONU / MDU riser inside a protected internal tray.',
  },
  {
    id: 'cctv',
    num: '02',
    title: 'FTTX CCTV Camera Port',
    role: 'Surveillance & VMS',
    x: 420,
    y: 120,
    trace: 'M 290 225 L 290 120 L 420 120',
    detail: 'Dedicated low-latency optical-to-camera handoff connecting seamlessly to VMS and camera registration software.',
  },
  {
    id: 'internet',
    num: '03',
    title: 'High-Speed Internet Port',
    role: 'Broadband Delivery',
    x: 150,
    y: 225,
    trace: 'M 290 225 L 150 225',
    detail: 'Eliminates separate ISP copper pulls by delivering symmetrical optical broadband at the room wall.',
  },
  {
    id: 'wifi',
    num: '04',
    title: 'Wi-Fi Access Handoff',
    role: 'Wireless Extension',
    x: 420,
    y: 225,
    trace: 'M 290 225 L 420 225',
    detail: 'Cleanly feeds wall-mounted or ceiling wireless access points across offices, classrooms, and residences.',
  },
  {
    id: 'voice',
    num: '05',
    title: 'Voice & Intercom Terminal',
    role: 'Unified Telephony',
    x: 150,
    y: 330,
    trace: 'M 290 225 L 290 330 L 150 330',
    detail: 'Unifies building intercom and IP voice lines on the exact same optical infrastructure.',
  },
  {
    id: 'iot',
    num: '06',
    title: 'Data & Smart Building IoT Bus',
    role: 'Future-Ready Expansion',
    x: 420,
    y: 330,
    trace: 'M 290 225 L 290 330 L 420 330',
    detail: 'Prepared for workstation data, access control, smart metering, and next-generation building sensors.',
  },
]

export default function FaceplateExplorer() {
  const [selectedId, setSelectedId] = useState('cctv')
  const active = HOTSPOTS.find((h) => h.id === selectedId) || HOTSPOTS[1]

  return (
    <section id="faceplate" className="bg-[#FCFDFE] py-24 lg:py-36">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Precision Conceptual Hardware SVG */}
          <div className="lg:col-span-7 parallax-media">
            <div className="bg-[#E7F6F4]/60 hairline-all p-6 sm:p-10 relative shadow-[0_20px_50px_-24px_rgba(21,46,56,0.08)]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#E51B23] uppercase">
                  CONCEPTUAL ILLUSTRATION · PROPOSED HARDWARE
                </span>
                <span className="font-mono text-[11px] text-[#152E38]/60">
                  CLICK HOTSPOTS 01–06
                </span>
              </div>

              <svg
                viewBox="0 0 570 440"
                className="w-full h-auto"
                role="img"
                aria-label="Conceptual CCUBEMSE FTTX Faceplate Architecture Illustration"
              >
                <rect x="65" y="40" width="440" height="360" rx="8" fill="#FCFDFE" stroke="#152E38" strokeOpacity="0.25" strokeWidth="1.5" />
                <rect x="85" y="60" width="400" height="320" rx="4" fill="#F2FAF9" stroke="#009D91" strokeOpacity="0.2" />

                {/* Central Teal Optical Splice Hub */}
                <rect x="255" y="195" width="70" height="60" rx="8" fill="#009D91" />
                <text
                  x="290"
                  y="222"
                  textAnchor="middle"
                  fill="#E7F6F4"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                >
                  C³MSE
                </text>
                <text
                  x="290"
                  y="238"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  OPTIC HUB
                </text>

                {HOTSPOTS.map((spot) => {
                  const isSelected = spot.id === selectedId
                  return (
                    <g
                      key={spot.id}
                      onClick={() => setSelectedId(spot.id)}
                      className="cursor-pointer"
                    >
                      <path
                        d={spot.trace}
                        fill="none"
                        stroke={isSelected ? '#00C9B7' : '#152E38'}
                        strokeOpacity={isSelected ? 1 : 0.14}
                        strokeWidth={isSelected ? 3 : 1.5}
                        className={isSelected ? 'fibre-flow' : ''}
                      />

                      <rect
                        x={spot.x - 42}
                        y={spot.y - 26}
                        width="84"
                        height="52"
                        rx="8"
                        fill={isSelected ? '#009D91' : '#FCFDFE'}
                        stroke={isSelected ? '#00C9B7' : '#152E38'}
                        strokeOpacity={isSelected ? 1 : 0.22}
                        strokeWidth="1.5"
                      />

                      {isSelected && (
                        <circle
                          cx={spot.x}
                          cy={spot.y}
                          r="22"
                          fill="none"
                          stroke="#00C9B7"
                          strokeWidth="1.5"
                          className="hotspot-ring"
                        />
                      )}

                      <text
                        x={spot.x}
                        y={spot.y - 3}
                        textAnchor="middle"
                        fill={isSelected ? '#E7F6F4' : '#009D91'}
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="700"
                      >
                        {spot.num}
                      </text>
                      <text
                        x={spot.x}
                        y={spot.y + 14}
                        textAnchor="middle"
                        fill={isSelected ? '#FFFFFF' : '#152E38'}
                        fontSize="10"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontWeight="700"
                      >
                        {spot.role.split(' ')[0].toUpperCase()}
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>
          </div>

          {/* Right Editorial Specification Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#009D91] font-semibold block">
                05 / Proposed Faceplate Concept
              </span>
              <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.03] text-[#152E38]">
                <SplitText
                  tag="span"
                  text="One Fibre Infrastructure –"
                  splitType="words"
                  effect="rise"
                  trigger="view"
                  delay={60}
                  duration={0.9}
                  mask={true}
                  accentColor="#00C9B7"
                  textAlign="left"
                  rootMargin="-60px"
                />{' '}
                <SplitText
                  tag="span"
                  text="Multiple Services."
                  splitType="words"
                  effect="rise"
                  trigger="view"
                  delay={60}
                  duration={0.95}
                  mask={true}
                  color="#009D91"
                  textAlign="left"
                  rootMargin="-60px"
                />
              </h2>
              <p className="text-base text-[#152E38]/75 leading-relaxed">
                This conceptual diagram illustrates CCUBEMSE LLP&apos;s proposed FTTX-compatible
                wall faceplate — designed to unify room-level services without separate copper
                conduits.
              </p>
            </div>

            <div className="hairline-t hairline-b py-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#009D91]">
                  PORT {active.num} · {active.role}
                </span>
                <span className="font-mono text-[10px] uppercase text-[#E51B23] font-semibold">
                  Proposed Concept
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl text-[#152E38]">{active.title}</h3>
              <p className="text-sm text-[#152E38]/75 leading-relaxed">{active.detail}</p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedId(spot.id)}
                  className={`text-left py-2.5 px-3.5 rounded-full hairline-all font-mono text-xs transition-colors ${
                    spot.id === selectedId
                      ? 'bg-[#009D91] text-white border-[#009D91]'
                      : 'bg-[#FCFDFE] text-[#152E38]/80 hover:border-[#00C9B7] hover:text-[#009D91]'
                  }`}
                >
                  {spot.num} · {spot.role}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
