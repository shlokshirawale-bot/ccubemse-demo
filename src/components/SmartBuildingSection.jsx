import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { RotateCw } from 'lucide-react'
import SplitText from './SplitText'
import AnimatedContent from './AnimatedContent'

gsap.registerPlugin(ScrollTrigger)

const HOTSPOTS = [
  {
    id: 'cctv',
    label: 'CCTV',
    title: 'FTTX CCTV Surveillance',
    status: 'Existing Deployed Solution',
    floors: [0, 1, 3],
    pos3D: [1.55, 2.98, 1.05],
    desc: 'Optical fibre links carry perimeter, lobby, and rooftop camera feeds directly to centralized VMS & registration software without copper distance limits.',
  },
  {
    id: 'internet',
    label: 'Internet',
    title: 'High-Speed Optical Internet',
    status: 'Proposed FTT-X Expansion',
    floors: [0, 1, 2, 3],
    pos3D: [-1.55, 2.02, 0.92],
    desc: 'Symmetrical broadband distributed from the central OLT through the building riser to every workspace and residential suite.',
  },
  {
    id: 'wifi',
    label: 'Wi-Fi',
    title: 'Managed Wi-Fi Access',
    status: 'Proposed FTT-X Expansion',
    floors: [2, 3],
    pos3D: [1.3, 2.98, -0.82],
    desc: 'Clean wall-level optical handoff for wireless access points across offices, classrooms, and residences without parallel copper runs.',
  },
  {
    id: 'faceplate',
    label: 'Faceplate',
    title: 'CCUBEMSE Faceplate Concept',
    status: 'Conceptual Illustration · Proposed',
    floors: [0, 1, 2, 3],
    pos3D: [1.62, 1.08, 0.45],
    desc: 'Proposed wall-mounted optical faceplate delivering One Fibre Infrastructure – Multiple Services cleanly inside each room.',
  },
  {
    id: 'voice',
    label: 'Voice',
    title: 'Voice & Building Intercom',
    status: 'Proposed FTT-X Expansion',
    floors: [0, 1, 2],
    pos3D: [-1.45, 1.08, -0.78],
    desc: 'Unifies digital telephony and multi-floor intercom systems onto the same optical backbone used by surveillance.',
  },
  {
    id: 'iot',
    label: 'IoT',
    title: 'Smart Building IoT & Telemetry',
    status: 'Future-Ready Concept',
    floors: [0, 1, 2, 3],
    pos3D: [-1.22, 2.98, 0.85],
    desc: 'Future-ready optical capacity prepared for access control, environmental sensors, and automated building infrastructure.',
  },
]

const FLOOR_LABELS = [
  'Level 00 · OLT Intake & Ground Lobby',
  'Level 01 · Security Hub & Offices',
  'Level 02 · Workspaces & Classrooms',
  'Level 03 · Suites & Perimeter CCTV',
]

export default function SmartBuildingSection() {
  const sectionRef = useRef(null)
  const mountRef = useRef(null)
  const hotspotRefs = useRef({})
  const activeIdRef = useRef('faceplate')
  const hoveringHotspotRef = useRef(false)

  const [selectedId, setSelectedId] = useState('faceplate')
  const [hoveredId, setHoveredId] = useState(null)
  const [isMobileOrFallback, setIsMobileOrFallback] = useState(false)

  const effectiveId = hoveredId || selectedId
  activeIdRef.current = effectiveId
  const activeHotspot = HOTSPOTS.find((h) => h.id === effectiveId) || HOTSPOTS[3]

  // Detect mobile viewport for lightweight fallback
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const sync = () => setIsMobileOrFallback(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  // Procedural Three.js 3D Isometric Building (Desktop >= 768px)
  useEffect(() => {
    if (isMobileOrFallback) return undefined
    const container = mountRef.current
    if (!container) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      setIsMobileOrFallback(true)
      return undefined
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const width = Math.max(1, container.clientWidth)
    const height = Math.max(1, container.clientHeight)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setSize(width, height)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.outputColorSpace = THREE.SRGBColorSpace
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100)
    camera.position.set(5.9, 4.35, 6.4)
    camera.lookAt(0, 1.35, 0)

    // Realistic bright studio lighting
    const hemi = new THREE.HemisphereLight(0xfcfdfe, 0xd8efec, 1.35)
    scene.add(hemi)

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45)
    keyLight.position.set(6, 10, 6)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(1024, 1024)
    keyLight.shadow.camera.near = 1
    keyLight.shadow.camera.far = 25
    keyLight.shadow.camera.left = -4.5
    keyLight.shadow.camera.right = 4.5
    keyLight.shadow.camera.top = 4.5
    keyLight.shadow.camera.bottom = -4.5
    keyLight.shadow.bias = -0.0005
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0x00c9b7, 0.55)
    rimLight.position.set(-6, 4, -5)
    scene.add(rimLight)

    const disposables = []
    const track = (obj) => {
      disposables.push(obj)
      return obj
    }

    const buildingGroup = new THREE.Group()
    scene.add(buildingGroup)

    // Soft shadow ground plane
    const groundGeo = track(new THREE.PlaneGeometry(14, 14))
    const groundMat = track(new THREE.ShadowMaterial({ opacity: 0.09 }))
    const ground = new THREE.Mesh(groundGeo, groundMat)
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -0.18
    ground.receiveShadow = true
    buildingGroup.add(ground)

    // Ground architectural plinth
    const plinthGeo = track(new THREE.BoxGeometry(4.4, 0.14, 3.2))
    const plinthMat = track(new THREE.MeshStandardMaterial({ color: 0xe7f6f4, roughness: 0.55, metalness: 0.05 }))
    const plinth = new THREE.Mesh(plinthGeo, plinthMat)
    plinth.position.y = -0.1
    plinth.receiveShadow = true
    plinth.castShadow = true
    buildingGroup.add(plinth)

    // OLT Intake Cabinet at base
    const oltGeo = track(new THREE.BoxGeometry(0.54, 0.44, 0.54))
    const oltMat = track(new THREE.MeshStandardMaterial({ color: 0x009d91, roughness: 0.35, metalness: 0.15 }))
    const oltMesh = new THREE.Mesh(oltGeo, oltMat)
    oltMesh.position.set(0, 0.22, 0)
    oltMesh.castShadow = true
    buildingGroup.add(oltMesh)

    // 4 Interior Floor Slabs + Columns + Interior Workstations + Translucent Glass Walls
    const floorYPositions = [0.02, 0.98, 1.94, 2.9]
    const floorMeshes = []
    const slabGeo = track(new THREE.BoxGeometry(3.8, 0.1, 2.6))
    const edgeGeo = track(new THREE.EdgesGeometry(slabGeo))
    const edgeMat = track(new THREE.LineBasicMaterial({ color: 0x152e38, transparent: true, opacity: 0.2 }))
    const pillarGeo = track(new THREE.BoxGeometry(0.1, 0.86, 0.1))
    const pillarMat = track(new THREE.MeshStandardMaterial({ color: 0xd3ece9, roughness: 0.5 }))
    const deskGeo = track(new THREE.BoxGeometry(0.65, 0.18, 0.35))
    const deskMat = track(new THREE.MeshStandardMaterial({ color: 0xe2f2f0, roughness: 0.6 }))

    const glassWallMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xdcf4f1,
        transparent: true,
        opacity: 0.22,
        roughness: 0.12,
        metalness: 0.05,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    )
    const backGlassGeo = track(new THREE.PlaneGeometry(3.78, 0.86))
    const sideGlassGeo = track(new THREE.PlaneGeometry(2.58, 0.86))

    floorYPositions.forEach((y, floorIdx) => {
      const floorGroup = new THREE.Group()
      floorGroup.position.y = y

      const slabMat = track(
        new THREE.MeshStandardMaterial({
          color: 0xfcfdfe,
          emissive: 0x00c9b7,
          emissiveIntensity: 0,
          roughness: 0.45,
          metalness: 0.06,
        })
      )
      const slab = new THREE.Mesh(slabGeo, slabMat)
      slab.castShadow = true
      slab.receiveShadow = true
      floorGroup.add(slab)
      floorMeshes.push(slab)

      const edges = new THREE.LineSegments(edgeGeo, edgeMat)
      floorGroup.add(edges)

      if (floorIdx < 3) {
        // Corner pillars
        ;[
          [-1.82, -1.22],
          [1.82, -1.22],
          [-1.82, 1.22],
          [1.82, 1.22],
        ].forEach(([px, pz]) => {
          const pillar = new THREE.Mesh(pillarGeo, pillarMat)
          pillar.position.set(px, 0.48, pz)
          pillar.castShadow = true
          floorGroup.add(pillar)
        })

        // Interior desk silhouettes for visible cutaway depth
        ;[
          [-1.05, 0.22, -0.45],
          [1.05, 0.22, 0.35],
        ].forEach(([dx, dy, dz]) => {
          const desk = new THREE.Mesh(deskGeo, deskMat)
          desk.position.set(dx, dy, dz)
          desk.castShadow = true
          floorGroup.add(desk)
        })

        // Back & Left translucent glass curtain walls (leaving front-right isometric cutaway open)
        const backGlass = new THREE.Mesh(backGlassGeo, glassWallMat)
        backGlass.position.set(0, 0.48, -1.29)
        floorGroup.add(backGlass)

        const leftGlass = new THREE.Mesh(sideGlassGeo, glassWallMat)
        leftGlass.rotation.y = Math.PI / 2
        leftGlass.position.set(-1.89, 0.48, 0)
        floorGroup.add(leftGlass)
      }

      buildingGroup.add(floorGroup)
    })

    // Central Vertical Optical Fibre Riser
    const riserCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.12, 0),
      new THREE.Vector3(0, 1.08, 0),
      new THREE.Vector3(0, 2.04, 0),
      new THREE.Vector3(0, 3.0, 0),
    ])
    const riserGeo = track(new THREE.TubeGeometry(riserCurve, 32, 0.045, 10, false))
    const riserMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x009d91,
        emissive: 0x00c9b7,
        emissiveIntensity: 0.45,
        roughness: 0.25,
      })
    )
    buildingGroup.add(new THREE.Mesh(riserGeo, riserMat))

    // Optical Fibre Branches & Travelling Light Pulses per Hotspot
    const branchEntries = []
    const pulseGeo = track(new THREE.SphereGeometry(0.055, 12, 12))

    HOTSPOTS.forEach((spot, idx) => {
      const targetVec = new THREE.Vector3(...spot.pos3D)
      const branchCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.15, 0),
        new THREE.Vector3(0, targetVec.y, 0),
        new THREE.Vector3(targetVec.x * 0.55, targetVec.y, targetVec.z * 0.55),
        targetVec,
      ])

      const tubeGeo = track(new THREE.TubeGeometry(branchCurve, 36, 0.022, 8, false))
      const tubeMat = track(
        new THREE.MeshStandardMaterial({
          color: spot.id === 'cctv' ? 0x009d91 : 0x00c9b7,
          emissive: 0x00c9b7,
          emissiveIntensity: 0.35,
          transparent: true,
          opacity: 0.85,
        })
      )
      const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat)
      buildingGroup.add(tubeMesh)

      const pulses = [0, 0.5].map((offset) => {
        const pulseMat = track(
          new THREE.MeshBasicMaterial({
            color: spot.id === 'cctv' ? 0x00c9b7 : 0x00fff0,
          })
        )
        const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat)
        buildingGroup.add(pulseMesh)
        return { mesh: pulseMesh, offset }
      })

      // Glowing terminal node sphere at hotspot endpoint
      const nodeGeo = track(new THREE.SphereGeometry(0.075, 16, 16))
      const nodeMat = track(
        new THREE.MeshStandardMaterial({
          color: spot.id === 'faceplate' ? 0xe51b23 : 0x009d91,
          emissive: 0x00c9b7,
          emissiveIntensity: 0.5,
        })
      )
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat)
      nodeMesh.position.copy(targetVec)
      buildingGroup.add(nodeMesh)

      branchEntries.push({
        id: spot.id,
        curve: branchCurve,
        tubeMat,
        nodeMesh,
        pulses,
        speed: 0.28 + idx * 0.025,
        targetVec,
      })
    })

    // Smooth scroll-triggered building entrance
    let scrollTriggerInstance = null
    if (!reducedMotion) {
      buildingGroup.position.y = -0.45
      const tl = gsap.to(buildingGroup.position, {
        y: 0,
        duration: 1.1,
        ease: 'power3.out',
        paused: true,
      })
      scrollTriggerInstance = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 76%',
        once: true,
        onEnter: () => tl.play(),
      })
    }

    // Smooth mouse-controlled rotation + idle auto-rotation
    let targetRotY = -0.35
    let targetRotX = 0.04
    let currentRotY = -0.35
    let currentRotX = 0.04
    let dragging = false
    let prevX = 0
    let prevY = 0

    const onPointerDown = (e) => {
      if (e.target.closest('[data-hotspot-btn]')) return
      dragging = true
      prevX = e.clientX
      prevY = e.clientY
      container.setPointerCapture?.(e.pointerId)
    }

    const onPointerMove = (e) => {
      if (dragging) {
        const dx = e.clientX - prevX
        const dy = e.clientY - prevY
        prevX = e.clientX
        prevY = e.clientY
        targetRotY += dx * 0.0085
        targetRotX = Math.max(-0.22, Math.min(0.28, targetRotX + dy * 0.005))
      }
    }

    const onPointerUp = (e) => {
      dragging = false
      if (container.hasPointerCapture?.(e.pointerId)) {
        container.releasePointerCapture(e.pointerId)
      }
    }

    container.addEventListener('pointerdown', onPointerDown)
    container.addEventListener('pointermove', onPointerMove)
    container.addEventListener('pointerup', onPointerUp)
    container.addEventListener('pointercancel', onPointerUp)

    const onResize = () => {
      if (!container) return
      const w = Math.max(1, container.clientWidth)
      const h = Math.max(1, container.clientHeight)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    const ro = new ResizeObserver(onResize)
    ro.observe(container)

    const projVec = new THREE.Vector3()
    let raf = 0
    let isVisible = true
    const clock = new THREE.Clock()

    const animate = () => {
      if (!isVisible || document.hidden) {
        raf = 0
        return
      }
      raf = requestAnimationFrame(animate)
      const dt = Math.min(0.05, clock.getDelta())
      const elapsed = clock.elapsedTime

      if (!dragging && !hoveringHotspotRef.current && !reducedMotion) {
        targetRotY += dt * 0.16
      }

      currentRotY += (targetRotY - currentRotY) * 0.08
      currentRotX += (targetRotX - currentRotX) * 0.08
      buildingGroup.rotation.y = currentRotY
      buildingGroup.rotation.x = currentRotX

      // Highlight connected floors & boost active branch
      const activeSpot = HOTSPOTS.find((h) => h.id === activeIdRef.current) || HOTSPOTS[3]
      floorMeshes.forEach((slab, idx) => {
        const isLit = activeSpot.floors.includes(idx)
        const targetIntensity = isLit ? 0.22 : 0.0
        slab.material.emissiveIntensity += (targetIntensity - slab.material.emissiveIntensity) * 0.1
      })

      branchEntries.forEach((entry) => {
        const isActive = entry.id === activeIdRef.current
        entry.tubeMat.emissiveIntensity = isActive ? 1.1 : 0.25
        entry.tubeMat.opacity = isActive ? 1 : 0.45
        entry.nodeMesh.scale.setScalar(isActive ? 1.35 : 0.95)

        entry.pulses.forEach((p) => {
          const t = reducedMotion ? 0.5 : (elapsed * entry.speed + p.offset) % 1
          const pos = entry.curve.getPointAt(t)
          p.mesh.position.copy(pos)
          p.mesh.scale.setScalar(isActive ? 1.3 : 0.75)
        })
      })

      renderer.render(scene, camera)

      // Project 3D hotspot anchors into crisp 2D HTML coordinates
      const w = container.clientWidth
      const h = container.clientHeight
      buildingGroup.updateMatrixWorld()

      branchEntries.forEach((entry) => {
        const el = hotspotRefs.current[entry.id]
        if (!el) return
        projVec.copy(entry.targetVec).applyMatrix4(buildingGroup.matrixWorld).project(camera)
        const x = (projVec.x * 0.5 + 0.5) * w
        const y = (-projVec.y * 0.5 + 0.5) * h
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`
      })
    }

    const wake = () => {
      if (!raf && isVisible && !document.hidden) {
        clock.getDelta()
        raf = requestAnimationFrame(animate)
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting)
        if (isVisible) wake()
      },
      { rootMargin: '200px' }
    )
    io.observe(container)

    const onVisibility = () => {
      if (!document.hidden && isVisible) wake()
    }
    document.addEventListener('visibilitychange', onVisibility)

    animate()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      ro.disconnect()
      scrollTriggerInstance?.kill()
      container.removeEventListener('pointerdown', onPointerDown)
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerup', onPointerUp)
      container.removeEventListener('pointercancel', onPointerUp)
      disposables.forEach((d) => d.dispose?.())
      renderer.dispose()
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [isMobileOrFallback])

  return (
    <section
      id="smart-building"
      ref={sectionRef}
      className="bg-[#E7F6F4] py-24 lg:py-36 hairline-t hairline-b"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Controls & Information Panel */}
          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#009D91] font-semibold block">
                04 / Conceptual Technology Visualization
              </span>
              <h2 className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.03] text-[#152E38]">
                <SplitText
                  tag="span"
                  text="Infrastructure Once."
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
                  text="Services Many Times."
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
                Drag to rotate the 3D building or hover and tap any hotspot to highlight connected
                floors and animated turquoise optical fibre paths.
              </p>
            </div>

            {/* Interactive Hotspot Pills */}
            <div className="flex flex-wrap gap-2">
              {HOTSPOTS.map((spot) => {
                const isActive = spot.id === effectiveId
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onMouseEnter={() => setHoveredId(spot.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => setSelectedId(spot.id)}
                    className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider hairline-all transition-all ${
                      isActive
                        ? 'bg-[#009D91] text-white border-[#009D91] shadow-[0_8px_18px_-6px_rgba(0,157,145,0.45)]'
                        : 'bg-[#FCFDFE] text-[#152E38]/80 hover:border-[#00C9B7] hover:text-[#009D91]'
                    }`}
                  >
                    {spot.label}
                  </button>
                )
              })}
            </div>

            {/* Active Technology Explanation Panel */}
            <AnimatedContent
              distance={20}
              duration={0.6}
              blur={2}
              className="bg-[#FCFDFE] hairline-all p-6 space-y-4 shadow-[0_18px_45px_-24px_rgba(21,46,56,0.12)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display font-bold text-2xl text-[#152E38]">
                  {activeHotspot.title}
                </h3>
                <span
                  className={`font-mono text-[10px] uppercase tracking-wider font-semibold ${
                    activeHotspot.status.includes('Proposed') ||
                    activeHotspot.status.includes('Conceptual') ||
                    activeHotspot.status.includes('Future')
                      ? 'text-[#E51B23]'
                      : 'text-[#009D91]'
                  }`}
                >
                  {activeHotspot.status}
                </span>
              </div>

              <p className="text-sm text-[#152E38]/75 leading-relaxed">{activeHotspot.desc}</p>

              <div className="hairline-t pt-4 space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#152E38]/55">
                  Connected Building Floors
                </p>
                {FLOOR_LABELS.map((name, idx) => {
                  const connected = activeHotspot.floors.includes(idx)
                  return (
                    <div
                      key={name}
                      className={`flex items-center justify-between text-xs py-1 transition-opacity ${
                        connected ? 'opacity-100 font-semibold text-[#152E38]' : 'opacity-40 text-[#152E38]'
                      }`}
                    >
                      <span className="font-mono">{name}</span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          connected ? 'bg-[#00C9B7]' : 'bg-[#152E38]/20'
                        }`}
                      />
                    </div>
                  )
                })}
              </div>
            </AnimatedContent>
          </div>

          {/* Right 3D Interactive Stage (Desktop Three.js + Mobile SVG Fallback) */}
          <div className="lg:col-span-7">
            <div className="bg-[#FCFDFE] hairline-all relative overflow-hidden shadow-[0_28px_70px_-28px_rgba(21,46,56,0.14)]">
              <div className="px-5 py-3.5 hairline-b flex flex-wrap items-center justify-between gap-2 bg-[#FCFDFE]">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#009D91] font-semibold">
                  Conceptual Technology Visualization · FTT-X Building
                </span>
                {!isMobileOrFallback && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#152E38]/60">
                    <RotateCw className="w-3.5 h-3.5 text-[#009D91]" />
                    <span>Drag to rotate · Hover hotspots</span>
                  </span>
                )}
              </div>

              {isMobileOrFallback ? (
                /* Lightweight Mobile Architectural SVG Fallback */
                <div className="p-4">
                  <svg
                    viewBox="0 0 760 520"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Mobile Conceptual Smart Building FTT-X Visualization"
                  >
                    <polygon
                      points="380,475 685,365 380,255 75,365"
                      fill="#E7F6F4"
                      stroke="#152E38"
                      strokeOpacity="0.1"
                    />
                    {[0, 1, 2, 3].map((idx) => {
                      const yOffset = 345 - idx * 80
                      const isLit = activeHotspot.floors.includes(idx)
                      return (
                        <g key={idx}>
                          <polygon
                            points={`380,${yOffset + 85} 625,${yOffset + 8} 380,${yOffset - 68} 135,${yOffset + 8}`}
                            fill={isLit ? '#FCFDFE' : '#F3F9F8'}
                            stroke={isLit ? '#00C9B7' : '#152E38'}
                            strokeOpacity={isLit ? 1 : 0.16}
                            strokeWidth={isLit ? '2' : '1.2'}
                          />
                          <path
                            d={`M 380 ${yOffset + 8} L 535 ${yOffset + 8} M 380 ${yOffset + 8} L 225 ${yOffset + 8}`}
                            fill="none"
                            stroke="#00C9B7"
                            strokeOpacity={isLit ? 0.95 : 0.15}
                            strokeWidth={isLit ? 2.5 : 1.2}
                            className={isLit ? 'fibre-flow' : ''}
                          />
                        </g>
                      )
                    })}
                    <line x1="380" y1="425" x2="380" y2="112" stroke="#009D91" strokeWidth="4.5" />
                    <circle r="5" fill="#00C9B7">
                      <animateMotion dur="2.4s" repeatCount="indefinite" path="M 380 425 L 380 112" />
                    </circle>
                    <rect x="336" y="424" width="88" height="30" rx="6" fill="#009D91" />
                    <text x="380" y="443" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">
                      OLT INTAKE
                    </text>
                  </svg>
                </div>
              ) : (
                /* Desktop Three.js Procedural 3D Viewport + Projected Hotspots */
                <div className="relative h-[500px] lg:h-[560px] w-full cursor-grab active:cursor-grabbing">
                  <div ref={mountRef} className="w-full h-full" />

                  {/* Projected Interactive 3D Hotspots */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    {HOTSPOTS.map((spot) => {
                      const isActive = spot.id === effectiveId
                      return (
                        <button
                          key={spot.id}
                          type="button"
                          data-hotspot-btn=""
                          ref={(el) => {
                            hotspotRefs.current[spot.id] = el
                          }}
                          onMouseEnter={() => {
                            hoveringHotspotRef.current = true
                            setHoveredId(spot.id)
                          }}
                          onMouseLeave={() => {
                            hoveringHotspotRef.current = false
                            setHoveredId(null)
                          }}
                          onClick={() => setSelectedId(spot.id)}
                          style={{ left: 0, top: 0 }}
                          className={`pointer-events-auto absolute px-3 py-1 rounded-full font-mono text-[11px] font-semibold tracking-wide transition-colors duration-200 shadow-md border ${
                            isActive
                              ? 'bg-[#009D91] text-white border-[#00C9B7] scale-110 z-20'
                              : 'bg-[#FCFDFE]/95 text-[#152E38] border-[#009D91]/40 hover:border-[#00C9B7] z-10'
                          }`}
                        >
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#00C9B7] mr-1.5 align-middle" />
                          {spot.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
