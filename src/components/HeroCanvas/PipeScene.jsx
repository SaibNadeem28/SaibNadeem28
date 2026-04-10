import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function WaterParticles() {
  const meshRef = useRef()
  const count = 280

  const { positions, speeds, phases } = useMemo(() => {
    const positions = []
    const speeds = []
    const phases = []
    for (let i = 0; i < count; i++) {
      positions.push(
        (Math.random() - 0.5) * 7,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 4
      )
      speeds.push(0.4 + Math.random() * 0.8)
      phases.push(Math.random() * Math.PI * 2)
    }
    return { positions, speeds, phases }
  }, [])

  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime()
    for (let i = 0; i < count; i++) {
      const baseX = positions[i * 3]
      const baseY = positions[i * 3 + 1]
      const baseZ = positions[i * 3 + 2]
      const speed = speeds[i]
      const phase = phases[i]

      const y = ((baseY + t * speed + 4) % 8) - 4
      const x = baseX + Math.sin(t * 0.5 + phase) * 0.15
      const scale = 0.4 + Math.sin(t * 1.5 + phase) * 0.25

      dummy.position.set(x, y, baseZ)
      dummy.scale.setScalar(Math.max(0.1, scale))
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[0.04, 6, 6]} />
      <meshStandardMaterial
        color="#44bbff"
        emissive="#0077cc"
        emissiveIntensity={0.6}
        transparent
        opacity={0.75}
      />
    </instancedMesh>
  )
}

function PipeGroup() {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    groupRef.current.rotation.y += 0.0025
    groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.08
  })

  return (
    <group ref={groupRef}>
      {/* Main vertical pipe */}
      <mesh>
        <cylinderGeometry args={[0.28, 0.28, 2.2, 32]} />
        <meshStandardMaterial color="#3a6ea5" metalness={0.85} roughness={0.15} />
      </mesh>

      {/* Top joint */}
      <mesh position={[0, 1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.34, 0.09, 16, 32]} />
        <meshStandardMaterial color="#2a4f7a" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Bottom joint */}
      <mesh position={[0, -1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.34, 0.09, 16, 32]} />
        <meshStandardMaterial color="#2a4f7a" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Side pipe branch */}
      <mesh position={[0.7, 0.2, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.14, 0.14, 0.9, 24]} />
        <meshStandardMaterial color="#3a6ea5" metalness={0.85} roughness={0.15} />
      </mesh>
      <mesh position={[1.18, 0.2, 0]} rotation={[Math.PI / 2, 0, Math.PI / 2]}>
        <torusGeometry args={[0.18, 0.06, 12, 24]} />
        <meshStandardMaterial color="#2a4f7a" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Wrench handle */}
      <mesh position={[-0.55, -0.1, 0.2]} rotation={[0.3, 0.2, Math.PI / 3.5]}>
        <boxGeometry args={[0.1, 1.0, 0.07]} />
        <meshStandardMaterial color="#c8c8c8" metalness={0.95} roughness={0.08} />
      </mesh>
      {/* Wrench head */}
      <mesh position={[-0.85, 0.42, 0.2]} rotation={[0.3, 0.2, Math.PI / 3.5]}>
        <torusGeometry args={[0.15, 0.055, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#aaaaaa" metalness={0.95} roughness={0.08} />
      </mesh>

      {/* Small decorative bolts */}
      {[-0.5, 0.5].map((y, i) => (
        <mesh key={i} position={[0.3, y, 0.3]}>
          <cylinderGeometry args={[0.06, 0.06, 0.12, 8]} />
          <meshStandardMaterial color="#e8a020" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
    </group>
  )
}

export default function PipeScene() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 4, 3]} color="#e85d26" intensity={3} />
      <pointLight position={[-4, -2, 2]} color="#4488ff" intensity={2} />
      <pointLight position={[0, 0, 5]} color="#ffffff" intensity={0.6} />

      <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.35}>
        <PipeGroup />
      </Float>

      <WaterParticles />
    </>
  )
}
