import React, { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function createCtaStarGeometry() {
  const shape = new THREE.Shape()
  const outer = 1.28
  const inner = 0.52
  const points = 5
  const step = Math.PI / points
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner
    const a = i * step - Math.PI / 2
    const x = Math.cos(a) * r
    const y = Math.sin(a) * r
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()
  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.36,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.07,
    bevelSegments: 4,
  })
}

function GlowingCtaStar() {
  const starRef = useRef()
  const ringRef = useRef()

  const starGeo = useMemo(() => {
    const g = createCtaStarGeometry()
    g.center()
    return g
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (starRef.current) {
      starRef.current.rotation.y = t * 0.35 + state.pointer.x * 0.45
      starRef.current.rotation.x = Math.sin(t * 0.5) * 0.18 - state.pointer.y * 0.25
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.24
    }
  })

  return (
    <group>
      <Float speed={1.8} floatIntensity={0.45} rotationIntensity={0.2}>
        <mesh ref={starRef} geometry={starGeo}>
          <meshPhysicalMaterial
            color="#5146E5"
            metalness={0.78}
            roughness={0.14}
            clearcoat={1}
            emissive="#21C6D8"
            emissiveIntensity={0.45}
          />
        </mesh>
      </Float>
      <mesh ref={ringRef} rotation={[1.25, 0.2, 0]}>
        <torusGeometry args={[2.1, 0.025, 16, 96]} />
        <meshBasicMaterial color="#21C6D8" transparent opacity={0.75} />
      </mesh>
      <mesh rotation={[0.6, -0.5, 0.3]}>
        <torusGeometry args={[2.45, 0.018, 16, 96]} />
        <meshBasicMaterial color="#5146E5" transparent opacity={0.65} />
      </mesh>
      <Sparkles count={60} scale={6} size={2.2} speed={0.4} opacity={0.65} color="#21C6D8" />
    </group>
  )
}

export function CtaStarFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-44 h-44 rounded-full bg-gradient-to-tr from-[#5146E5]/35 to-[#21C6D8]/30 blur-2xl animate-pulse" />
    </div>
  )
}

export default function CtaStarScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 4]} intensity={2} color="#FFFFFF" />
      <pointLight position={[-3, 2, 3]} intensity={10} color="#5146E5" />
      <pointLight position={[3, -2, 3]} intensity={10} color="#21C6D8" />
      <GlowingCtaStar />
    </Canvas>
  )
}
