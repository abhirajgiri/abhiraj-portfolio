
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function Sculpture() {
  const sculptureRef = useRef()

  useFrame((state) => {
    if (!sculptureRef.current) return

    const { pointer } = state

    sculptureRef.current.rotation.y += 0.003
    sculptureRef.current.rotation.x = THREE.MathUtils.lerp(
      sculptureRef.current.rotation.x,
      pointer.y * 0.25,
      0.04
    )
    sculptureRef.current.rotation.z = THREE.MathUtils.lerp(
      sculptureRef.current.rotation.z,
      -pointer.x * 0.25,
      0.04
    )
  })

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={sculptureRef}>
        <mesh>
          <torusKnotGeometry args={[1, 0.32, 220, 32, 2, 3]} />
          <meshPhysicalMaterial
            color="#bdeaff"
            metalness={0.15}
            roughness={0.08}
            transmission={0.95}
            thickness={1.5}
            ior={1.45}
            clearcoat={1}
            clearcoatRoughness={0.05}
            transparent
            opacity={0.95}
          />
        </mesh>

        <mesh scale={0.35}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial
            color="#38bdf8"
            metalness={0.8}
            roughness={0.2}
            emissive="#075985"
            emissiveIntensity={0.5}
          />
        </mesh>
      </group>
    </Float>
  )
}

export default function GlassSculpture() {
  return (
    <div className="glass-scene">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 5, 5]} intensity={3} color="#ffffff" />
        <pointLight position={[-4, -2, 3]} intensity={15} color="#38bdf8" />
        <pointLight position={[3, 2, -3]} intensity={10} color="#ffffff" />

        <Sculpture />
      </Canvas>
    </div>
  )
}
