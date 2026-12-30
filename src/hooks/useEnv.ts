import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(QUERY).matches : false,
  )

  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

export type SceneSupport = 'pending' | 'full' | 'compact' | 'off'

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * How much 3D this device should get.
 * pending - the capability check has not run yet: nothing but the backdrop.
 * off     - no WebGL, single core, or the user asked for reduced data: the hero
 *           keeps a CSS backdrop and a flat photo card, nothing else loads.
 * compact - a modest phone or laptop: fewer particles and a tighter dpr cap.
 * full    - everything.
 */
export function useSceneSupport() {
  const [support, setSupport] = useState<SceneSupport>('pending')

  useEffect(() => {
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean }
      deviceMemory?: number
    }
    if (nav.connection?.saveData) return
    const cores = nav.hardwareConcurrency ?? 4
    if (cores <= 1) return
    if (!hasWebGL()) return
    const memory = nav.deviceMemory ?? 4
    setSupport(cores <= 4 || memory <= 4 ? 'compact' : 'full')
  }, [])

  return support
}

/** Fires when the element scrolls out of view, so the render loop can pause. */
export function useInView<T extends HTMLElement>(ref: React.RefObject<T | null>) {
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])

  return inView
}
