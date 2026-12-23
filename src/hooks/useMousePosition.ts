import { useEffect } from 'react'
import { useMotionValue, useSpring } from 'framer-motion'

export function useMousePosition() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const smoothX = useSpring(x, { stiffness: 80, damping: 20, mass: 0.4 })
  const smoothY = useSpring(y, { stiffness: 80, damping: 20, mass: 0.4 })

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('mousemove', handle, { passive: true })
    return () => window.removeEventListener('mousemove', handle)
  }, [x, y])

  return { x, y, smoothX, smoothY }
}

export function useNormalizedMouse() {
  const nx = useMotionValue(0)
  const ny = useMotionValue(0)
  const smoothX = useSpring(nx, { stiffness: 60, damping: 20, mass: 0.5 })
  const smoothY = useSpring(ny, { stiffness: 60, damping: 20, mass: 0.5 })

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = (e.clientY / window.innerHeight) * 2 - 1
      nx.set(x)
      ny.set(y)
    }
    window.addEventListener('mousemove', handle, { passive: true })
    return () => window.removeEventListener('mousemove', handle)
  }, [nx, ny])

  return { x: smoothX, y: smoothY, rawX: nx, rawY: ny }
}
