import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'

const ACCENT = '#0f6b4f'
const GLASS = '#dff0e8'
const MINT = '#cfe6dc'

/* One hero form, a few satellites kept clear of its silhouette, a dust field
   only in the outer space. Fewer objects, more air. */
const SATELLITES = [
  { kind: 'sphere', position: [0.9, 1.95, -1.0], scale: 0.29, color: MINT, opacity: 1, wire: false, speed: 0.34 },
  { kind: 'octa', position: [3.55, -1.3, -0.35], scale: 0.18, color: ACCENT, opacity: 0.4, wire: true, speed: 0.52 },
  { kind: 'sphere', position: [1.15, -1.75, -2.2], scale: 0.13, color: MINT, opacity: 1, wire: false, speed: 0.46 },
] as const

type Satellite = (typeof SATELLITES)[number]

function Satellite({ spec }: { spec: Satellite }) {
  const ref = useRef<THREE.Mesh>(null)
  const { position, scale, speed, color, opacity, wire, kind } = spec

  useFrame((state, delta) => {
    const mesh = ref.current
    if (!mesh) return
    mesh.rotation.y += delta * speed * 0.6
    mesh.rotation.x += delta * speed * 0.3
    mesh.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed * 0.7 + position[0]) * 0.14
  })

  return (
    <mesh ref={ref} position={position as unknown as [number, number, number]} scale={scale}>
      {kind === 'octa' ? (
        <octahedronGeometry args={[1, 0]} />
      ) : (
        <sphereGeometry args={[1, 24, 18]} />
      )}
      {wire ? (
        <meshBasicMaterial color={color} wireframe transparent opacity={opacity} depthWrite={false} />
      ) : (
        <meshStandardMaterial color={color} roughness={0.45} metalness={0.05} flatShading={kind !== 'sphere'} />
      )}
    </mesh>
  )
}

/** A pale crystal: faceted glass body, crisp accent edges, a faint halo. */
function Crystal() {
  const group = useRef<THREE.Group>(null)

  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.15, 0)), [])
  const outerEdges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.15 * 1.45, 0)),
    [],
  )

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return
    g.rotation.y += delta * 0.1
    g.rotation.x = Math.sin(state.clock.elapsedTime * 0.16) * 0.1
    g.position.y = 0.5 + Math.sin(state.clock.elapsedTime * 0.4) * 0.08
  })

  return (
    <group ref={group} position={[2.45, 0.5, -0.3]}>
      <mesh>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshPhysicalMaterial
          color={GLASS}
          emissive="#ffffff"
          emissiveIntensity={0.07}
          roughness={0.3}
          metalness={0.03}
          clearcoat={1}
          clearcoatRoughness={0.28}
          flatShading
          transparent
          opacity={0.98}
        />
      </mesh>

      <lineSegments geometry={edges}>
        <lineBasicMaterial color={ACCENT} transparent opacity={0.5} />
      </lineSegments>

      <lineSegments geometry={outerEdges}>
        <lineBasicMaterial color={ACCENT} transparent opacity={0.14} depthWrite={false} />
      </lineSegments>
    </group>
  )
}

/** A single tilted orbit ring behind the crystal. */
function Orbit() {
  const ref = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * 0.03
  })

  return (
    <mesh ref={ref} position={[2.45, 0.5, -1.7]} rotation={[1.15, 0.18, 0]}>
      <torusGeometry args={[1.78, 0.011, 4, 110]} />
      <meshBasicMaterial color={ACCENT} transparent opacity={0.28} depthWrite={false} />
    </mesh>
  )
}

function Dust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      // keep the field outside the crystal so nothing speckles its face
      const radius = 3.2 + Math.random() * 5.4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta) + 2.2
      arr[i * 3 + 1] = radius * Math.cos(phi) * 0.66
      arr[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 0.6
    }
    return arr
  }, [count])

  useFrame((state, delta) => {
    const points = ref.current
    if (!points) return
    points.rotation.y += delta * 0.018
    points.rotation.z = Math.sin(state.clock.elapsedTime * 0.06) * 0.025
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.032} sizeAttenuation color="#a3aca5" transparent opacity={0.34} depthWrite={false} />
    </points>
  )
}

function Rig({ compact }: { compact: boolean }) {
  const { camera } = useThree()
  const drift = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    const ease = 1 - Math.pow(0.0015, Math.min(delta, 0.1))
    camera.position.x += (state.pointer.x * 0.38 - camera.position.x) * ease
    camera.position.y += (state.pointer.y * 0.24 - camera.position.y) * ease
    camera.lookAt(compact ? 0.1 : 0.55, compact ? 0.6 : 0.12, 0)
    if (drift.current) {
      drift.current.position.x += (state.pointer.x * 0.12 - drift.current.position.x) * ease * 0.6
    }
  })

  return <group ref={drift} />
}

function Scene({ compact }: { compact: boolean }) {
  const size = useThree((s) => s.size)
  const portrait = size.width / size.height < 1

  const transform = useMemo<{ position: [number, number, number]; scale: number }>(() => {
    if (portrait) return { position: [-0.3, 2.5, 0], scale: 0.5 }
    if (size.width < 1100) return { position: [0.35, 0.35, 0], scale: 0.78 }
    return { position: [0.95, 0.12, 0], scale: 0.95 }
  }, [portrait, size.width])

  return (
    <group position={transform.position} scale={transform.scale}>
      <Crystal />
      <Orbit />
      <Dust count={compact ? 650 : 1400} />
      {SATELLITES.map((spec) => (
        <Satellite key={spec.kind + spec.position.join('-')} spec={spec} />
      ))}
    </group>
  )
}

type Props = {
  /** false when the hero is scrolled away: no frames are rendered */
  animate: boolean
  compact: boolean
}

export default function HeroScene({ animate, compact }: Props) {
  return (
    <Canvas
      frameloop={animate ? 'always' : 'demand'}
      dpr={compact ? [1, 1.3] : [1, 1.7]}
      camera={{ position: [0, 0, 7.6], fov: 48 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        {/* soft studio light: no neon, no black background */}
        <hemisphereLight args={['#ffffff', '#e8e2d6', 1.85]} />
        <directionalLight position={[4.5, 6.5, 6]} intensity={1.25} color="#ffffff" />
        <directionalLight position={[-5.5, 2.2, -2.5]} intensity={1.45} color="#c8e6d9" />
        <directionalLight position={[1, -4.5, 3.5]} intensity={0.6} color="#ffeed8" />
        <Scene compact={compact} />
        {animate && <Rig compact={compact} />}
      </Suspense>
    </Canvas>
  )
}
