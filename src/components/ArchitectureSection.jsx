import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ARCHITECTURE_NODES, FACEPLATE_SERVICES } from '../data/siteContent'
import SplitText from './SplitText'
import AnimatedContent from './AnimatedContent'

gsap.registerPlugin(ScrollTrigger)

const CHAIN_COORDS = [
  { id: 'isp', x: 75, y: 185, label: 'ISP' },
  { id: 'olt', x: 220, y: 185, label: 'OLT' },
  { id: 'fibre', x: 375, y: 185, label: 'Optical Fibre' },
  { id: 'splitter', x: 535, y: 185, label: 'Splitter' },
  { id: 'onu', x: 695, y: 185, label: 'ONU / MDU' },
  { id: 'faceplate', x: 855, y: 185, label: 'Faceplate' },
]

const ENDPOINTS = [
  { id: 'cctv', y: 48, label: 'CCTV' },
  { id: 'internet', y: 103, label: 'Internet' },
  { id: 'voice', y: 158, label: 'Voice' },
  { id: 'wifi', y: 213, label: 'Wi-Fi' },
  { id: 'data', y: 268, label: 'Data' },
  { id: 'iot', y: 323, label: 'IoT' },
]

export default function ArchitectureSection() {
  const sectionRef = useRef(null)
  const [scrollStage, setScrollStage] = useState(5)
  const [pinnedId, setPinnedId] = useState(null)
  const [hoveredId, setHoveredId] = useState(null)
  const [selectedServiceId, setSelectedServiceId] = useState(null)

  // Gradual activation of network nodes while scrolling
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setScrollStage(6)
      return
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 72%',
        end: 'center 42%',
        scrub: true,
        onUpdate: (self) => {
          const nextStage = Math.min(6, Math.floor(self.progress * 7))
          setScrollStage(nextStage)
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const activeNodeId =
    hoveredId ||
    pinnedId ||
    ARCHITECTURE_NODES[Math.min(scrollStage, ARCHITECTURE_NODES.length - 1)]?.id ||
    'faceplate'

  const activeNode =
    ARCHITECTURE_NODES.find((n) => n.id === activeNodeId) || ARCHITECTURE_NODES[5]
  const activeService = FACEPLATE_SERVICES.find((s) => s.id === selectedServiceId)

  const activeBackboneIdx = CHAIN_COORDS.findIndex((c) => c.id === activeNodeId)
  const effectiveIdx =
    selectedServiceId !== null || activeNodeId === 'devices'
      ? CHAIN_COORDS.length - 1
      : activeBackboneIdx >= 0
        ? activeBackboneIdx
        : Math.min(scrollStage, CHAIN_COORDS.length - 1)

  const litEndX = CHAIN_COORDS[Math.max(0, effectiveIdx)].x

  const inspectNode = (id) => {
    setSelectedServiceId(null)
    setPinnedId(id)
  }

  const inspectService = (id) => {
    setPinnedId('devices')
    setSelectedServiceId(id)
  }

  return (
    <section id="architecture" ref={sectionRef} className="bg-[#FCFDFE] py-24 lg:py-36">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#009D91] font-semibold block">
              03 / Interactive Optical Signal Path
            </span>
            <SplitText
              tag="h2"
              text="From Core Network to Every End Device."
              splitType="words"
              effect="rise"
              trigger="view"
              delay={60}
              duration={0.9}
              mask={true}
              accentColor="#00C9B7"
              textAlign="left"
              rootMargin="-60px"
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.03] text-[#152E38]"
            />
          </div>

          <AnimatedContent distance={30} duration={0.7} blur={3} className="lg:col-span-5">
            <p className="text-base text-[#152E38]/75 leading-relaxed">
              Watch each optical node activate as you scroll, or hover and tap any component to
              trace live electric turquoise signals from ISP uplink to end devices.
            </p>
          </AnimatedContent>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-start">
          {/* Interactive SVG Network Diagram */}
          <AnimatedContent
            distance={40}
            duration={0.85}
            blur={4}
            className="xl:col-span-8 bg-[#E7F6F4]/55 hairline-all p-5 sm:p-8 shadow-[0_24px_60px_-24px_rgba(21,46,56,0.08)]"
          >
            {/* Desktop Horizontal Optical Topology SVG */}
            <svg
              viewBox="0 0 1120 370"
              className="hidden md:block w-full h-auto"
              role="img"
              aria-label="Interactive CCUBEMSE FTTX Optical Fibre Architecture"
            >
              {/* Base Optical Track */}
              <line
                x1="75"
                y1="185"
                x2="855"
                y2="185"
                stroke="#152E38"
                strokeOpacity="0.12"
                strokeWidth="3"
              />

              {/* Scroll & Selection Activated Optical Trunk */}
              <line
                x1="75"
                y1="185"
                x2={litEndX}
                y2="185"
                stroke="#009D91"
                strokeWidth="4"
              />
              <line
                x1="75"
                y1="185"
                x2={litEndX}
                y2="185"
                stroke="#00C9B7"
                strokeWidth="2.5"
                className="fibre-flow"
              />

              {/* Continuous Electric Turquoise Light Pulses along trunk */}
              <circle r="5" fill="#00C9B7">
                <animateMotion dur="2.6s" repeatCount="indefinite" path="M 75 185 L 855 185" />
              </circle>
              <circle r="4" fill="#009D91">
                <animateMotion dur="2.6s" begin="1.3s" repeatCount="indefinite" path="M 75 185 L 855 185" />
              </circle>

              {/* Downstream Multi-Service Branches */}
              {ENDPOINTS.map((ep, idx) => {
                const pathD = `M 855 185 C 930 185, 935 ${ep.y}, 1005 ${ep.y}`
                const branchesLit = scrollStage >= 5 || effectiveIdx >= 5
                const isSelected = selectedServiceId === ep.id
                const isLit = isSelected || (selectedServiceId === null && branchesLit)

                return (
                  <g
                    key={ep.id}
                    onMouseEnter={() => inspectService(ep.id)}
                    onClick={() => inspectService(ep.id)}
                    className="cursor-pointer"
                  >
                    <path
                      d={pathD}
                      fill="none"
                      stroke={isLit ? '#00C9B7' : '#152E38'}
                      strokeOpacity={isLit ? 0.9 : 0.14}
                      strokeWidth={isSelected ? 3.2 : isLit ? 2.4 : 1.5}
                    />
                    {isLit && (
                      <circle r="3.5" fill="#00C9B7">
                        <animateMotion
                          dur={`${1.8 + idx * 0.22}s`}
                          repeatCount="indefinite"
                          path={pathD}
                        />
                      </circle>
                    )}

                    <rect
                      x="1005"
                      y={ep.y - 16}
                      width="98"
                      height="32"
                      rx="16"
                      fill={isSelected ? '#009D91' : '#FCFDFE'}
                      stroke={isLit ? '#00C9B7' : '#152E38'}
                      strokeOpacity={isLit ? 1 : 0.2}
                      strokeWidth="1.5"
                    />
                    <text
                      x="1054"
                      y={ep.y + 4}
                      textAnchor="middle"
                      fill={isSelected ? '#FFFFFF' : '#152E38'}
                      fontSize="12"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontWeight="700"
                    >
                      {ep.label}
                    </text>
                  </g>
                )
              })}

              {/* Backbone Nodes (Gradually Activated via Scroll + Hover/Click) */}
              {CHAIN_COORDS.map((node, idx) => {
                const isActivated = idx <= Math.max(scrollStage, effectiveIdx)
                const isFocused = activeNodeId === node.id && !selectedServiceId
                const isProposed = node.id === 'faceplate'

                return (
                  <g
                    key={node.id}
                    onMouseEnter={() => {
                      setSelectedServiceId(null)
                      setHoveredId(node.id)
                    }}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => inspectNode(node.id)}
                    className="cursor-pointer"
                  >
                    {isFocused && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="34"
                        fill="none"
                        stroke="#00C9B7"
                        strokeWidth="1.6"
                        strokeDasharray="4 4"
                      />
                    )}
                    <rect
                      x={node.x - 46}
                      y={node.y - 26}
                      width="92"
                      height="52"
                      rx="10"
                      fill={isFocused ? '#009D91' : isActivated ? '#FCFDFE' : '#F3F8F8'}
                      stroke={isProposed ? '#E51B23' : isActivated ? '#00C9B7' : '#152E38'}
                      strokeOpacity={isActivated || isProposed ? 1 : 0.2}
                      strokeWidth={isFocused ? '2' : '1.5'}
                    />
                    <text
                      x={node.x}
                      y={node.y - 4}
                      textAnchor="middle"
                      fill={isFocused ? '#E7F6F4' : isActivated ? '#009D91' : '#152E38'}
                      fillOpacity={isActivated ? 1 : 0.45}
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="600"
                    >
                      0{idx + 1}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 13}
                      textAnchor="middle"
                      fill={isFocused ? '#FFFFFF' : '#152E38'}
                      fillOpacity={isActivated ? 1 : 0.5}
                      fontSize="12"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontWeight="700"
                    >
                      {node.label}
                    </text>
                    {isProposed && (
                      <text
                        x={node.x}
                        y={node.y + 42}
                        textAnchor="middle"
                        fill="#E51B23"
                        fontSize="9"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="600"
                      >
                        PROPOSED
                      </text>
                    )}
                  </g>
                )
              })}
            </svg>

            {/* Mobile Vertical Optical Topology SVG */}
            <svg
              viewBox="0 0 360 560"
              className="md:hidden w-full h-auto"
              role="img"
              aria-label="Mobile CCUBEMSE FTTX Optical Fibre Architecture"
            >
              <line x1="180" y1="36" x2="180" y2="395" stroke="#009D91" strokeWidth="3.5" />
              <line
                x1="180"
                y1="36"
                x2="180"
                y2="395"
                stroke="#00C9B7"
                strokeWidth="2.5"
                className="fibre-flow"
              />
              <circle r="4.5" fill="#00C9B7">
                <animateMotion dur="2.5s" repeatCount="indefinite" path="M 180 36 L 180 395" />
              </circle>

              {CHAIN_COORDS.map((node, idx) => {
                const y = 36 + idx * 68
                const isFocused = activeNodeId === node.id && !selectedServiceId
                const isProposed = node.id === 'faceplate'
                return (
                  <g
                    key={node.id}
                    onClick={() => inspectNode(node.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x="92"
                      y={y - 21}
                      width="176"
                      height="42"
                      rx="10"
                      fill={isFocused ? '#009D91' : '#FCFDFE'}
                      stroke={isProposed ? '#E51B23' : '#00C9B7'}
                      strokeWidth="1.5"
                    />
                    <text
                      x="180"
                      y={y + 5}
                      textAnchor="middle"
                      fill={isFocused ? '#FFFFFF' : '#152E38'}
                      fontSize="12"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontWeight="700"
                    >
                      0{idx + 1} · {node.label}
                    </text>
                  </g>
                )
              })}

              {/* 2x3 End Device Grid */}
              {ENDPOINTS.map((ep, idx) => {
                const col = idx % 3
                const row = Math.floor(idx / 3)
                const cx = 66 + col * 114
                const cy = 468 + row * 48
                const isSelected = selectedServiceId === ep.id
                return (
                  <g
                    key={ep.id}
                    onClick={() => inspectService(ep.id)}
                    className="cursor-pointer"
                  >
                    <path
                      d={`M 180 395 L ${cx} ${cy - 16}`}
                      fill="none"
                      stroke="#00C9B7"
                      strokeOpacity="0.65"
                      strokeWidth="1.8"
                      className="fibre-flow"
                    />
                    <rect
                      x={cx - 46}
                      y={cy - 16}
                      width="92"
                      height="32"
                      rx="16"
                      fill={isSelected ? '#009D91' : '#FCFDFE'}
                      stroke="#00C9B7"
                      strokeWidth="1.5"
                    />
                    <text
                      x={cx}
                      y={cy + 4}
                      textAnchor="middle"
                      fill={isSelected ? '#FFFFFF' : '#152E38'}
                      fontSize="11"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontWeight="700"
                    >
                      {ep.label}
                    </text>
                  </g>
                )
              })}
            </svg>
          </AnimatedContent>

          {/* Editorial Inspector Column with React Bits AnimatedContent */}
          <AnimatedContent
            distance={32}
            direction="vertical"
            duration={0.75}
            stagger={0.08}
            blur={3}
            className="xl:col-span-4 space-y-6 lg:pl-4"
          >
            <div className="hairline-t pt-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#009D91]">
                  {activeService ? 'DOWNSTREAM ENDPOINT' : `STAGE ${activeNode.step}`}
                </span>
                <span
                  className={`font-mono text-[11px] font-semibold uppercase ${
                    (activeService?.status || activeNode.status).includes('Proposed')
                      ? 'text-[#E51B23]'
                      : 'text-[#009D91]'
                  }`}
                >
                  {activeService ? activeService.status : activeNode.status}
                </span>
              </div>

              <h3 className="font-display font-extrabold text-3xl text-[#152E38]">
                {activeService ? activeService.name : activeNode.title}
              </h3>

              <p className="text-sm sm:text-base text-[#152E38]/75 leading-relaxed">
                {activeService ? activeService.description : activeNode.summary}
              </p>
            </div>

            {!activeService && (
              <div className="hairline-t pt-5 space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#152E38]/55">
                  Architectural Role
                </p>
                {activeNode.specs.map((spec) => (
                  <div key={spec} className="flex items-center gap-3 text-sm text-[#152E38]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00C9B7] shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="hairline-t pt-5 flex flex-wrap gap-2">
              {ARCHITECTURE_NODES.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onMouseEnter={() => {
                    setSelectedServiceId(null)
                    setHoveredId(n.id)
                  }}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => inspectNode(n.id)}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] hairline-all transition-colors ${
                    activeNodeId === n.id && !selectedServiceId
                      ? 'bg-[#009D91] text-white border-[#009D91]'
                      : 'bg-[#FCFDFE] text-[#152E38]/80 hover:border-[#00C9B7] hover:text-[#009D91]'
                  }`}
                >
                  {n.step} {n.short}
                </button>
              ))}
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  )
}
