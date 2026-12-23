import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { Environment, Lightformer, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { personalInfo } from '../data/personalInfo'

const BULB_COUNT = 16
const BULB_COLORS = ['#ff3b2f', '#ffd23f', '#3fa7ff', '#4cff7a']

const CARD_W = 2.15
const CARD_H = 3.22
const CARD_D = 0.085

function drawFrontTexture(photoImg: HTMLImageElement | null): HTMLCanvasElement {
  const w = 640
  const h = 960
  const cv = document.createElement('canvas')
  cv.width = w
  cv.height = h
  const ctx = cv.getContext('2d')
  if (!ctx) return cv

  // Base dark gradient
  const bg = ctx.createLinearGradient(0, 0, w * 0.45, h)
  bg.addColorStop(0, '#220b0e')
  bg.addColorStop(1, '#0b0405')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  // Subtle top crimson glow
  const glow = ctx.createRadialGradient(w * 0.5, 80, 10, w * 0.5, 80, 340)
  glow.addColorStop(0, 'rgba(212, 17, 31, 0.22)')
  glow.addColorStop(1, 'rgba(212, 17, 31, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, w, h)

  // Card border frame
  ctx.strokeStyle = '#6e0d14'
  ctx.lineWidth = 6
  ctx.strokeRect(10, 10, w - 20, h - 20)

  // Lanyard slot recess
  ctx.fillStyle = '#040102'
  ctx.strokeStyle = '#6e0d14'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.roundRect(w / 2 - 68, 28, 136, 26, 13)
  ctx.fill()
  ctx.stroke()

  // Photo box
  const px = 46
  const py = 86
  const pw = w - 92
  const ph = 510

  ctx.save()
  ctx.beginPath()
  ctx.roundRect(px, py, pw, ph, 14)
  ctx.clip()

  ctx.fillStyle = '#241416'
  ctx.fillRect(px, py, pw, ph)

  if (photoImg && photoImg.naturalWidth > 0) {
    // Cover crop anchored near upper face
    const imgRatio = photoImg.naturalWidth / photoImg.naturalHeight
    const boxRatio = pw / ph
    let sx = 0
    let sy = 0
    let sw = photoImg.naturalWidth
    let sh = photoImg.naturalHeight
    if (imgRatio > boxRatio) {
      sw = photoImg.naturalHeight * boxRatio
      sx = (photoImg.naturalWidth - sw) / 2
    } else {
      sh = photoImg.naturalWidth / boxRatio
      sy = (photoImg.naturalHeight - sh) * 0.2
    }
    ctx.filter = 'grayscale(100%) contrast(1.18) brightness(0.96)'
    ctx.drawImage(photoImg, sx, sy, sw, sh, px, py, pw, ph)
    ctx.filter = 'none'
  } else {
    // Subtle silhouette fallback before image loads
    ctx.fillStyle = '#5a4343'
    ctx.beginPath()
    ctx.arc(w / 2, py + ph * 0.38, 86, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(w / 2, py + ph * 1.05, 195, Math.PI, 0)
    ctx.fill()
  }

  // Red/void multiply mood tint
  ctx.globalCompositeOperation = 'multiply'
  const tint = ctx.createLinearGradient(0, py, 0, py + ph)
  tint.addColorStop(0, 'rgba(212, 17, 31, 0.38)')
  tint.addColorStop(1, 'rgba(10, 4, 5, 0.52)')
  ctx.fillStyle = tint
  ctx.fillRect(px, py, pw, ph)
  ctx.restore()

  // Photo border
  ctx.strokeStyle = 'rgba(110, 13, 20, 0.85)'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.roundRect(px, py, pw, ph, 14)
  ctx.stroke()

  // Name & Title
  ctx.fillStyle = '#d4111f'
  ctx.font = '400 78px Anton, Impact, sans-serif'
  ctx.textBaseline = 'top'
  ctx.fillText(personalInfo.name.toUpperCase(), 46, 628)

  ctx.fillStyle = '#d9c3a0'
  ctx.font = '400 32px "Special Elite", "Courier New", monospace'
  ctx.fillText(personalInfo.title.toUpperCase(), 48, 728)

  // Decorative barcode (pure visual pattern, no fake ID numbers)
  const bx = 46
  const by = 824
  const bw = w - 92
  const bh = 74
  const pattern = [4, 3, 2, 5, 6, 3, 2, 2, 5, 4, 3, 7, 2, 4, 3, 2, 6, 4, 2, 5, 3, 3, 6, 2, 4, 4]
  ctx.fillStyle = 'rgba(217, 195, 160, 0.84)'
  let cursor = bx
  let idx = 0
  while (cursor < bx + bw) {
    const barW = pattern[idx % pattern.length] * 2.6
    const gapW = pattern[(idx + 3) % pattern.length] * 2.2
    if (cursor + barW > bx + bw) break
    ctx.fillRect(cursor, by, barW, bh)
    cursor += barW + gapW
    idx++
  }

  return cv
}

function drawBackTexture(): HTMLCanvasElement {
  const w = 640
  const h = 960
  const cv = document.createElement('canvas')
  cv.width = w
  cv.height = h
  const ctx = cv.getContext('2d')
  if (!ctx) return cv

  const bg = ctx.createLinearGradient(0, 0, w * 0.4, h)
  bg.addColorStop(0, '#2c0b0f')
  bg.addColorStop(1, '#090304')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  // Subtle diagonal dark lines
  ctx.strokeStyle = 'rgba(212, 17, 31, 0.08)'
  ctx.lineWidth = 2
  for (let i = -h; i < w + h; i += 36) {
    ctx.beginPath()
    ctx.moveTo(i, 0)
    ctx.lineTo(i - h * 0.5, h)
    ctx.stroke()
  }

  // Border
  ctx.strokeStyle = '#6e0d14'
  ctx.lineWidth = 6
  ctx.strokeRect(10, 10, w - 20, h - 20)

  // Slot recess on back too
  ctx.fillStyle = '#040102'
  ctx.strokeStyle = '#6e0d14'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.roundRect(w / 2 - 68, 28, 136, 26, 13)
  ctx.fill()
  ctx.stroke()

  // Stack header
  ctx.fillStyle = '#d4111f'
  ctx.font = '400 58px Anton, Impact, sans-serif'
  ctx.textBaseline = 'top'
  ctx.fillText('STACK', 68, 224)

  ctx.fillStyle = 'rgba(212, 17, 31, 0.55)'
  ctx.fillRect(68, 300, w - 136, 3)

  // Stack items
  ctx.fillStyle = '#d9c3a0'
  ctx.font = '400 76px Anton, Impact, sans-serif'
  personalInfo.idCardStack.forEach((item, i) => {
    ctx.fillText(item.toUpperCase(), 68, 344 + i * 96)
  })

  return cv
}

type SceneProps = {
  skipSignal: number
  onHintChange: (text: string) => void
  onRevealHero: () => void
  onComplete: () => void
}

function CardRig({ skipSignal, onHintChange, onRevealHero, onComplete }: SceneProps) {
  const { viewport, pointer } = useThree()
  const cardGroupRef = useRef<THREE.Group | null>(null)
  const cordMeshRef = useRef<THREE.Mesh | null>(null)
  const bulbMeshRefs = useRef<(THREE.Mesh | null)[]>([])
  const bulbMatRefs = useRef<(THREE.MeshStandardMaterial | null)[]>([])
  const rimLightRef = useRef<THREE.PointLight | null>(null)
  const clockTimeRef = useRef(0)

  const callbacksRef = useRef({ onHintChange, onRevealHero, onComplete })
  callbacksRef.current = { onHintChange, onRevealHero, onComplete }

  const isNarrow = viewport.width < 6.4
  const getDock = () =>
    isNarrow
      ? { x: viewport.width * 0.24, y: 0.72, sc: 0.58 }
      : { x: Math.min(3.15, viewport.width * 0.25), y: 0.2, sc: 0.92 }

  const stateRef = useRef({
    x: 0,
    y: 7.2,
    vx: 0,
    vy: 0,
    rotZ: 0,
    rotX: 0,
    rotY: 0,
    sc: 1,
    mode: 'drop' as 'drop' | 'idle' | 'drag' | 'float' | 'spin',
    floated: false,
    docked: false,
    revealed: false,
    completed: false,
    spin: null as null | { t0: number; ry0: number; x0: number; y0: number; sc0: number; rz0: number },
    dragStart: null as null | { x: number; y: number; sx: number; sy: number; moved: boolean },
    hovered: false,
  })

  // Procedural front & back textures (updated once photo & fonts are ready)
  const frontTex = useMemo(() => {
    const tex = new THREE.CanvasTexture(drawFrontTexture(null))
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [])

  const backTex = useMemo(() => {
    const tex = new THREE.CanvasTexture(drawBackTexture())
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [])

  useEffect(() => {
    let active = true
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = personalInfo.photo

    const redraw = async (loadedImg: HTMLImageElement | null) => {
      if (!active) return
      try {
        await document.fonts.ready
      } catch {
        // Proceed with fallback fonts if FontFaceSet rejects
      }
      if (!active) return
      frontTex.image = drawFrontTexture(loadedImg)
      frontTex.needsUpdate = true
      backTex.image = drawBackTexture()
      backTex.needsUpdate = true
    }

    img.onload = () => redraw(img)
    img.onerror = () => redraw(null)
    redraw(null)

    return () => {
      active = false
      frontTex.dispose()
      backTex.dispose()
    }
  }, [frontTex, backTex])

  // Reusable math objects for zero-GC per-frame curve updates
  const curveRef = useRef(
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 5, 0),
      new THREE.Vector3(0, 2.5, 0),
      new THREE.Vector3(0, 1.5, 0),
    ])
  )
  const bulbPoint = useMemo(() => new THREE.Vector3(), [])
  const cordTop = useMemo(() => new THREE.Vector3(0, 5.2, -0.1), [])
  const cordMid = useMemo(() => new THREE.Vector3(), [])
  const cordEnd = useMemo(() => new THREE.Vector3(), [])

  // Handle skip intro
  useEffect(() => {
    if (skipSignal === 0) return
    const s = stateRef.current
    const d = getDock()
    s.x = d.x
    s.y = d.y
    s.sc = d.sc
    s.rotZ = 0
    s.rotY = 0
    s.spin = null
    s.docked = true
    s.mode = 'idle'
    if (!s.revealed) {
      s.revealed = true
      callbacksRef.current.onRevealHero()
    }
    if (!s.completed) {
      s.completed = true
      callbacksRef.current.onComplete()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skipSignal])

  const easeInOutCubic = (p: number) =>
    p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.04) * 60
    const t = state.clock.elapsedTime
    clockTimeRef.current = t
    const s = stateRef.current
    const d = getDock()

    const baseCardScale = isNarrow ? 0.72 : 0.96
    let tx = 0
    let ty = isNarrow ? 0.7 : 0.22
    let k = 0.015
    let dm = 0.9
    let rzT = 0
    let rxT = 0
    let ryT = 0
    let scT = baseCardScale

    if (s.docked) {
      tx = d.x
      ty = d.y
      scT = d.sc
    }

    if (s.mode === 'drop') {
      k = 0.016
      dm = 0.935
      if (Math.abs(s.y - ty) < 0.025 && Math.abs(s.vy) < 0.015) {
        s.mode = 'idle'
      }
    }

    if (s.mode === 'idle' || s.mode === 'drop') {
      ryT = pointer.x * 0.42
      rxT = -pointer.y * 0.24
      rzT = Math.sin(t * 0.95) * 0.028
    } else if (s.mode === 'float') {
      tx = Math.sin(t * 1.15) * Math.min(2.1, viewport.width * 0.22)
      ty = 0.52 + Math.sin(t * 2.1) * 0.22
      k = 0.01
      dm = 0.92
      ryT = Math.sin(t * 1.45) * 0.46 + pointer.x * 0.34
      rxT = -pointer.y * 0.2
      rzT = Math.sin(t * 1.8) * 0.08
      scT = baseCardScale * 1.07
    }

    if (s.mode === 'spin' && s.spin) {
      const p = Math.min(1, (t - s.spin.t0) / 1.45)
      const e = easeInOutCubic(p)
      s.rotY = s.spin.ry0 + Math.PI * 4 * e // 720 degrees: front -> back -> front
      s.x = s.spin.x0 + (d.x - s.spin.x0) * e
      s.y = s.spin.y0 + (d.y - s.spin.y0) * e
      s.sc = s.spin.sc0 + (d.sc - s.spin.sc0) * e + 0.14 * Math.sin(p * Math.PI)
      s.rotZ = s.spin.rz0 * (1 - e)
      s.rotX *= 0.92

      if (p > 0.42 && !s.revealed) {
        s.revealed = true
        callbacksRef.current.onRevealHero()
      }
      if (p >= 1) {
        s.rotY = 0
        s.spin = null
        s.docked = true
        s.mode = 'idle'
        if (!s.completed) {
          s.completed = true
          callbacksRef.current.onComplete()
        }
      }
    } else {
      if (s.mode !== 'drag') {
        s.vx += (tx - s.x) * k * dt
        s.vy += (ty - s.y) * k * dt
        s.vx *= Math.pow(dm, dt)
        s.vy *= Math.pow(dm, dt)
        s.x += s.vx * dt
        s.y += s.vy * dt
      } else {
        s.vx *= 0.8
        s.vy *= 0.8
      }
      const swingTarget = Math.max(-0.55, Math.min(0.55, rzT - s.vx * 1.6))
      s.rotZ += (swingTarget - s.rotZ) * 0.1 * dt
      s.rotY += (ryT - s.rotY) * 0.08 * dt
      s.rotX += (rxT - s.rotX) * 0.08 * dt
      s.sc += (scT - s.sc) * 0.09 * dt
    }

    // Apply transform to card group
    const group = cardGroupRef.current
    if (group) {
      group.position.set(s.x, s.y, s.mode === 'float' ? 0.55 : 0)
      group.rotation.set(s.rotX, s.rotY, s.rotZ)
      group.scale.setScalar(s.sc)
    }

    // Rim red glow pulses gently when floating/spinning
    if (rimLightRef.current) {
      const targetIntensity = s.mode === 'float' || s.mode === 'spin' ? 3.8 : 1.6
      rimLightRef.current.intensity += (targetIntensity - rimLightRef.current.intensity) * 0.1
      rimLightRef.current.position.set(s.x, s.y - 0.6, 1.8)
    }

    // Update top anchor point of card (offset for slot height)
    const slotLocalY = (CARD_H / 2 - 0.08) * s.sc
    const sinZ = Math.sin(s.rotZ)
    const cosZ = Math.cos(s.rotZ)
    cordTop.set(s.x * 0.12, viewport.height / 2 + 0.9, -0.08)
    cordEnd.set(s.x - sinZ * slotLocalY, s.y + cosZ * slotLocalY, s.mode === 'float' ? 0.55 : 0)
    cordMid.set(
      (cordTop.x + cordEnd.x) * 0.5 - s.vx * 2.2,
      (cordTop.y + cordEnd.y) * 0.5 - 0.25 + Math.sin(t * 2.1) * 0.04,
      (cordTop.z + cordEnd.z) * 0.5 + 0.08
    )

    curveRef.current.points[0].copy(cordTop)
    curveRef.current.points[1].copy(cordMid)
    curveRef.current.points[2].copy(cordEnd)

    // Rebuild lightweight tube geometry for smooth swinging wire
    if (cordMeshRef.current) {
      const prevGeo = cordMeshRef.current.geometry
      cordMeshRef.current.geometry = new THREE.TubeGeometry(curveRef.current, 20, 0.022, 6, false)
      prevGeo.dispose()
    }

    // Position and blink Christmas bulbs along the curve
    for (let i = 0; i < BULB_COUNT; i++) {
      const bulb = bulbMeshRefs.current[i]
      const mat = bulbMatRefs.current[i]
      if (!bulb || !mat) continue
      const u = (i + 0.5) / (BULB_COUNT + 0.35)
      curveRef.current.getPoint(u, bulbPoint)
      const sideOffset = (i % 2 === 0 ? 1 : -1) * 0.042
      bulb.position.set(bulbPoint.x + sideOffset, bulbPoint.y - 0.015, bulbPoint.z + 0.03)
      const pulse = 0.55 + 0.45 * Math.sin(t * 3.4 + i * 1.65)
      mat.emissiveIntensity = 0.7 + pulse * 1.9
    }
  })

  const triggerTap = (elapsedTime: number) => {
    const s = stateRef.current
    if (s.spin || s.docked) return
    if (s.floated) {
      s.spin = {
        t0: elapsedTime,
        ry0: s.rotY,
        x0: s.x,
        y0: s.y,
        sc0: s.sc,
        rz0: s.rotZ,
      }
      s.mode = 'spin'
      callbacksRef.current.onHintChange('')
      return
    }
    s.floated = true
    s.mode = 'float'
    callbacksRef.current.onHintChange('TAP AGAIN TO ENTER')
  }

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    const s = stateRef.current
    if (s.spin || s.docked) return
    e.stopPropagation()
    ;(e.target as HTMLElement | null)?.setPointerCapture?.(e.pointerId)
    s.dragStart = {
      x: e.pointer.x,
      y: e.pointer.y,
      sx: s.x,
      sy: s.y,
      moved: false,
    }
    s.mode = 'drag'
    document.body.style.cursor = 'grabbing'
  }

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    const s = stateRef.current
    if (!s.dragStart) return
    const dx = (e.pointer.x - s.dragStart.x) * (viewport.width / 2)
    const dy = (e.pointer.y - s.dragStart.y) * (viewport.height / 2)
    if (Math.hypot(dx, dy) > 0.14) s.dragStart.moved = true
    if (s.dragStart.moved) {
      const nx = s.dragStart.sx + dx
      const ny = s.dragStart.sy + dy
      s.vx = (nx - s.x) * 0.45
      s.vy = (ny - s.y) * 0.45
      s.x = nx
      s.y = ny
    }
  }

  const handlePointerUp = () => {
    const s = stateRef.current
    if (!s.dragStart) return
    const wasMoved = s.dragStart.moved
    s.dragStart = null
    document.body.style.cursor = s.hovered && !s.docked ? 'grab' : 'default'
    if (wasMoved) {
      s.floated = true
      s.mode = 'float'
      callbacksRef.current.onHintChange('TAP AGAIN TO ENTER')
    } else {
      triggerTap(clockTimeRef.current)
    }
  }

  return (
    <>
      <ambientLight intensity={0.45} color="#ffd8cf" />
      <directionalLight position={[3.5, 5, 5]} intensity={1.3} color="#ffe9d6" />
      <directionalLight position={[-4, 2, 2]} intensity={0.65} color="#d4111f" />
      <pointLight ref={rimLightRef} position={[0, -0.5, 1.8]} intensity={1.6} distance={8} color="#ff3b2f" />

      <Environment resolution={128} frames={1}>
        <Lightformer intensity={1.4} position={[0, 4, 4]} scale={[8, 2, 1]} color="#fff0df" />
        <Lightformer intensity={1.6} position={[-5, 0, 2]} scale={[3, 6, 1]} color="#d4111f" />
      </Environment>

      {/* Christmas-light lanyard cable */}
      <mesh ref={cordMeshRef}>
        <tubeGeometry args={[curveRef.current, 20, 0.022, 6, false]} />
        <meshStandardMaterial color="#1a090b" roughness={0.85} metalness={0.15} />
      </mesh>

      {/* Blinking Christmas light bulbs along the lanyard */}
      {Array.from({ length: BULB_COUNT }).map((_, i) => {
        const col = BULB_COLORS[i % BULB_COLORS.length]
        return (
          <mesh
            key={i}
            ref={(el) => {
              bulbMeshRefs.current[i] = el
            }}
          >
            <sphereGeometry args={[0.056, 12, 12]} />
            <meshStandardMaterial
              ref={(el) => {
                bulbMatRefs.current[i] = el
              }}
              color={col}
              emissive={col}
              emissiveIntensity={1.6}
              toneMapped={false}
              roughness={0.2}
            />
          </mesh>
        )
      })}

      {/* Hanging ID card group */}
      <group
        ref={cardGroupRef}
        onPointerOver={() => {
          stateRef.current.hovered = true
          if (!stateRef.current.docked) document.body.style.cursor = 'grab'
        }}
        onPointerOut={() => {
          stateRef.current.hovered = false
          if (!stateRef.current.dragStart) document.body.style.cursor = 'default'
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        {/* Metallic lanyard clip ring */}
        <mesh position={[0, CARD_H / 2 - 0.03, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.13, 0.024, 12, 24]} />
          <meshStandardMaterial color="#b59d84" metalness={0.85} roughness={0.28} />
        </mesh>

        {/* Rounded dark metallic card body */}
        <RoundedBox args={[CARD_W, CARD_H, CARD_D]} radius={0.12} smoothness={4}>
          <meshStandardMaterial color="#1f080b" metalness={0.35} roughness={0.45} />
        </RoundedBox>

        {/* Front face texture */}
        <mesh position={[0, 0, CARD_D / 2 + 0.002]}>
          <planeGeometry args={[CARD_W - 0.06, CARD_H - 0.06]} />
          <meshStandardMaterial map={frontTex} roughness={0.38} metalness={0.08} />
        </mesh>

        {/* Back face texture */}
        <mesh position={[0, 0, -CARD_D / 2 - 0.002]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[CARD_W - 0.06, CARD_H - 0.06]} />
          <meshStandardMaterial map={backTex} roughness={0.42} metalness={0.12} />
        </mesh>
      </group>
    </>
  )
}

export function IdCard3D({
  skipSignal,
  onHintChange,
  onRevealHero,
  onComplete,
  onWebglError,
}: SceneProps & { onWebglError: () => void }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 7.6], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement
        const handleLost = (e: Event) => {
          e.preventDefault()
          onWebglError()
        }
        canvas.addEventListener('webglcontextlost', handleLost, false)
      }}
      style={{ width: '100%', height: '100%' }}
    >
      <CardRig
        skipSignal={skipSignal}
        onHintChange={onHintChange}
        onRevealHero={onRevealHero}
        onComplete={onComplete}
      />
    </Canvas>
  )
}
