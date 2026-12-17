import { useRef, useState } from 'react'
import { MoveHorizontal } from 'lucide-react'
import { COMPARISON_ROWS } from '../data/siteContent'
import SplitText from './SplitText'

export default function CopperToFibre() {
  const [split, setSplit] = useState(52)
  const containerRef = useRef(null)
  const draggingRef = useRef(false)

  const updateFromClientX = (clientX) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setSplit(Math.max(8, Math.min(92, pct)))
  }

  return (
    <section id="copper-to-fibre" className="bg-[#E7F6F4] py-24 lg:py-36 hairline-t hairline-b">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#009D91] font-semibold block">
              02 / Copper Optimization USP
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.02] text-[#152E38]">
              <SplitText
                tag="span"
                text="Less Copper. More Fibre."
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
                text="Better Infrastructure."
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
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-base text-[#152E38]/75 leading-relaxed">
              Drag across the schematic to see conventional UTP/STP and coaxial bundles transform
              into a single converged optical fibre spine — built once, serving every system.
            </p>
          </div>
        </div>

        {/* Full-Width Interactive SVG Transformation Canvas */}
        <div
          ref={containerRef}
          onPointerDown={(e) => {
            draggingRef.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            updateFromClientX(e.clientX)
          }}
          onPointerMove={(e) => {
            if (draggingRef.current) updateFromClientX(e.clientX)
          }}
          onPointerUp={() => {
            draggingRef.current = false
          }}
          onPointerCancel={() => {
            draggingRef.current = false
          }}
          className="relative h-[360px] sm:h-[430px] w-full bg-[#FCFDFE] hairline-all shadow-[0_24px_60px_-24px_rgba(21,46,56,0.12)] overflow-hidden select-none cursor-ew-resize"
        >
          {/* RIGHT SIDE (FULL): Clean Converged Optical Fibre */}
          <div className="absolute inset-0 bg-[#FCFDFE]">
            <svg
              viewBox="0 0 1200 420"
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-full"
              aria-hidden="true"
            >
              <g stroke="#152E38" strokeOpacity="0.05" strokeWidth="1">
                <line x1="0" y1="105" x2="1200" y2="105" />
                <line x1="0" y1="210" x2="1200" y2="210" />
                <line x1="0" y1="315" x2="1200" y2="315" />
                <line x1="300" y1="0" x2="300" y2="420" />
                <line x1="600" y1="0" x2="600" y2="420" />
                <line x1="900" y1="0" x2="900" y2="420" />
              </g>

              {/* Optical Fibre Spine + Precision Fan-out */}
              <path
                d="M 40 210 L 660 210 C 760 210, 790 105, 920 105 L 1140 105"
                fill="none"
                stroke="#009D91"
                strokeWidth="3.5"
              />
              <path
                d="M 40 210 L 1140 210"
                fill="none"
                stroke="#009D91"
                strokeWidth="4"
              />
              <path
                d="M 660 210 C 760 210, 790 315, 920 315 L 1140 315"
                fill="none"
                stroke="#009D91"
                strokeWidth="3.5"
              />

              {/* Electric turquoise laser pulses */}
              <path
                d="M 40 210 L 1140 210"
                fill="none"
                stroke="#00C9B7"
                strokeWidth="2.8"
                className="fibre-flow"
              />

              {/* Optical Nodes */}
              {[
                { x: 660, y: 210, label: 'SPLITTER' },
                { x: 920, y: 105, label: 'CCTV / VMS' },
                { x: 920, y: 210, label: 'ONU / MDU' },
                { x: 920, y: 315, label: 'FACEPLATE' },
              ].map((n) => (
                <g key={n.label}>
                  <circle cx={n.x} cy={n.y} r="9" fill="#FCFDFE" stroke="#009D91" strokeWidth="3" />
                  <circle cx={n.x} cy={n.y} r="3.5" fill="#00C9B7" />
                  <text
                    x={n.x + 16}
                    y={n.y + 4}
                    fill="#152E38"
                    fontSize="12"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    {n.label}
                  </text>
                </g>
              ))}
            </svg>

            <div className="absolute top-6 right-6 sm:top-8 sm:right-8 text-right max-w-xs pointer-events-none">
              <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#009D91] uppercase">
                CCUBEMSE FTTX Topology
              </span>
              <p className="font-display font-bold text-xl sm:text-2xl text-[#152E38] mt-1">
                One Optical Backbone
              </p>
              <p className="text-xs sm:text-sm text-[#152E38]/70 mt-1">
                Long-distance clarity, zero EMI, converged services.
              </p>
            </div>
          </div>

          {/* LEFT SIDE (CLIPPED): Conventional Tangled Copper */}
          <div
            className="absolute inset-0 bg-[#F4F8F8] border-r border-[#009D91]"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          >
            <svg
              viewBox="0 0 1200 420"
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-full"
              aria-hidden="true"
            >
              <g fill="none" strokeLinecap="round">
                <path d="M 30 85 C 180 140, 260 55, 430 120 C 590 180, 740 70, 960 110" stroke="#E51B23" strokeWidth="4" strokeOpacity="0.85" />
                <path d="M 30 125 C 200 70, 310 190, 480 145 C 660 100, 770 215, 960 165" stroke="#E51B23" strokeWidth="2.8" strokeOpacity="0.6" />
                <path d="M 30 175 C 170 240, 280 120, 460 220 C 640 310, 760 165, 960 220" stroke="#152E38" strokeWidth="3" strokeOpacity="0.4" />
                <path d="M 30 235 C 210 170, 330 295, 510 245 C 680 195, 810 305, 960 265" stroke="#E51B23" strokeWidth="4" strokeOpacity="0.7" />
                <path d="M 30 290 C 190 340, 350 210, 540 310 C 710 380, 820 260, 960 320" stroke="#152E38" strokeWidth="2.5" strokeOpacity="0.35" />
              </g>

              {[135, 225, 315].map((y, idx) => (
                <g key={y}>
                  <rect x="440" y={y - 16} width="110" height="32" fill="#FCFDFE" stroke="#E51B23" strokeWidth="1.5" />
                  <text
                    x="495"
                    y={y + 4}
                    textAnchor="middle"
                    fill="#152E38"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    COPPER SW-0{idx + 1}
                  </text>
                </g>
              ))}
            </svg>

            <div className="absolute top-6 left-6 sm:top-8 sm:left-8 max-w-xs pointer-events-none">
              <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#E51B23] uppercase">
                Conventional Cabling
              </span>
              <p className="font-display font-bold text-xl sm:text-2xl text-[#152E38] mt-1">
                UTP/STP &amp; Coaxial Silos
              </p>
              <p className="text-xs sm:text-sm text-[#152E38]/70 mt-1">
                Multiple copper runs, distance limits, higher maintenance.
              </p>
            </div>
          </div>

          {/* Drag Handle */}
          <div
            className="pointer-events-none absolute inset-y-0 z-20 flex items-center"
            style={{ left: `${split}%`, transform: 'translateX(-50%)' }}
          >
            <div className="w-11 h-11 rounded-full bg-[#009D91] text-white flex items-center justify-center shadow-[0_10px_25px_rgba(0,157,145,0.45)] border-2 border-white">
              <MoveHorizontal className="w-5 h-5" />
            </div>
          </div>

          <input
            type="range"
            min={8}
            max={92}
            value={Math.round(split)}
            onChange={(e) => setSplit(Number(e.target.value))}
            aria-label="Drag to compare Conventional Copper vs Optical Fibre"
            className="editorial-range absolute inset-0 w-full h-full opacity-0 z-30 cursor-ew-resize"
          />
        </div>

        {/* Editorial Comparison Ledger */}
        <div className="mt-10 hairline-t">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.dimension}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 py-5 hairline-b items-center hover:bg-[#FCFDFE]/80 transition-colors px-2"
            >
              <div className="md:col-span-3 font-display font-bold text-base text-[#152E38]">
                {row.dimension}
              </div>
              <div className="md:col-span-3 text-sm text-[#E51B23] font-medium">
                {row.conventional}
              </div>
              <div className="md:col-span-3 text-sm text-[#009D91] font-semibold">
                {row.fttx}
              </div>
              <div className="md:col-span-3 text-xs text-[#152E38]/70">
                {row.advantage}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
