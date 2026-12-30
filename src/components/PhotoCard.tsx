import { useFrame, useLoader } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import photoUrl from '../assets/photo-card.jpg'

const ACCENT = '#0f6b4f'

/* One card, a real edge and a small stack behind it. Sized in scene units so a
   parent group can scale it per breakpoint. */
export const CARD_W = 2.15
const W = CARD_W
const H = 2.69
const DEPTH = 0.1
const RADIUS = 0.15
const FACE_Z = DEPTH / 2 + 0.016
const INSET = 0.085
const PHOTO_RADIUS = 0.1

/** Rounded rectangle as a shape, starting at the bottom-left corner. */
function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

/** Flat rounded panel whose UVs run 0..1 across the shape, so a texture maps flat. */
function faceGeometry(w: number, h: number, r: number) {
  const g = new THREE.ShapeGeometry(roundedRect(w, h, r), 18)
  const pos = g.attributes.position
  const uv = g.attributes.uv as THREE.BufferAttribute
  for (let i = 0; i < pos.count; i += 1) {
    uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h)
  }
  uv.needsUpdate = true
  return g
}

/** Soft contact shadow: one radial gradient drawn once, stretched behind the card. */
function useShadowTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 128
    canvas.height = 128
    const ctx = canvas.getContext('2d')
    if (ctx) {
      const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
      g.addColorStop(0, 'rgba(22, 20, 15, 0.62)')
      g.addColorStop(0.42, 'rgba(22, 20, 15, 0.3)')
      g.addColorStop(0.72, 'rgba(22, 20, 15, 0.09)')
      g.addColorStop(1, 'rgba(22, 20, 15, 0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, 128, 128)
    }
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])
}

const BASE = { x: -0.06, y: -0.34, z: -0.075 }

/** The photo as a tilted, floating card. Tilt follows the pointer when animate is on. */
export default function PhotoCard({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null)
  const loaded = useLoader(THREE.TextureLoader, photoUrl)
  const shadow = useShadowTexture()

  const texture = useMemo(() => {
    loaded.colorSpace = THREE.SRGBColorSpace
    loaded.anisotropy = 4
    return loaded
  }, [loaded])

  const body = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(roundedRect(W, H, RADIUS), {
      depth: DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.014,
      bevelSegments: 2,
      curveSegments: 18,
    })
    g.translate(0, 0, -DEPTH / 2)
    g.computeVertexNormals()
    return g
  }, [])

  const panel = useMemo(() => faceGeometry(W, H, RADIUS), [])
  const photoFace = useMemo(() => faceGeometry(W - INSET * 2, H - INSET * 2, PHOTO_RADIUS), [])
  const outline = useMemo(
    () =>
      new THREE.BufferGeometry().setFromPoints(
        roundedRect(W, H, RADIUS)
          .getPoints(64)
          .map((p) => new THREE.Vector3(p.x, p.y, FACE_Z + 0.002)),
      ),
    [],
  )

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    const dt = Math.min(delta, 0.1)
    if (animate) {
      const tx = BASE.x - state.pointer.y * 0.16
      const ty = BASE.y + state.pointer.x * 0.24
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, tx, 4, dt)
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, ty, 4, dt)
      g.rotation.z = BASE.z + Math.sin(t * 0.42) * 0.012
      g.position.y = Math.sin(t * 0.55) * 0.045
    }
  })

  return (
    <group ref={group} rotation={[BASE.x, BASE.y, BASE.z]}>
      {/* contact shadow, behind everything and dropped a little */}
      <mesh position={[0.03, -0.17, -0.2]} scale={[1.5, 1.34, 1]}>
        <planeGeometry args={[W, H]} />
        <meshBasicMaterial map={shadow} transparent opacity={0.45} depthWrite={false} toneMapped={false} />
      </mesh>

      {/* the stack behind the card: two slim panels, tinted toward the accent */}
      <mesh geometry={panel} position={[0.045, -0.05, -0.085]}>
        <meshStandardMaterial color="#e4efe9" roughness={0.7} metalness={0} />
      </mesh>
      <mesh geometry={panel} position={[0.085, -0.1, -0.16]}>
        <meshStandardMaterial color="#d3e6dc" roughness={0.75} metalness={0} />
      </mesh>

      {/* card body with a real extruded edge */}
      <mesh geometry={body}>
        <meshStandardMaterial color="#fdfcfa" roughness={0.42} metalness={0.02} />
      </mesh>

      {/* the photo itself, inset so the white frame shows */}
      <mesh geometry={photoFace} position={[0, 0, FACE_Z]}>
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>

      {/* accent rim on the card edge */}
      <lineLoop geometry={outline}>
        <lineBasicMaterial color={ACCENT} transparent opacity={0.55} />
      </lineLoop>
    </group>
  )
}
