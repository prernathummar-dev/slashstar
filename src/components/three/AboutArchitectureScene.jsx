import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls } from '@react-three/drei'

function ArchitectureLayers() {
  const stackRef = useRef()
  const pulseRef = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (stackRef.current) {
      stackRef.current.rotation.y = Math.sin(t * 0.25) * 0.22 + 0.55
    }
    if (pulseRef.current) {
      pulseRef.current.position.y = Math.sin(t * 1.8) * 1.15
    }
  })

  const layers = [
    { y: 1.05, color: '#21C6D8', opacity: 0.28, wire: '#21C6D8' },
    { y: 0.0, color: '#5146E5', opacity: 0.26, wire: '#5146E5' },
    { y: -1.05, color: '#17243D', opacity: 0.35, wire: '#21C6D8' },
  ]

  const pillars = [
    [-1.05, 0, -1.05],
    [1.05, 0, -1.05],
    [-1.05, 0, 1.05],
    [1.05, 0, 1.05],
  ]

  return (
    <group ref={stackRef} rotation={[0.35, 0.55, 0]}>
      <Float speed={1.4} floatIntensity={0.2} rotationIntensity={0.05}>
        {layers.map((layer, idx) => (
          <group key={idx} position={[0, layer.y, 0]}>
            {/* Translucent Architecture Plane */}
            <mesh>
              <boxGeometry args={[2.6, 0.14, 2.6]} />
              <meshPhysicalMaterial
                color={layer.color}
                transparent
                opacity={layer.opacity}
                roughness={0.15}
                metalness={0.35}
                clearcoat={1}
              />
            </mesh>
            {/* Precision Wireframe Border */}
            <mesh>
              <boxGeometry args={[2.64, 0.16, 2.64]} />
              <meshBasicMaterial color={layer.wire} wireframe transparent opacity={0.45} />
            </mesh>
          </group>
        ))}

        {/* Vertical Bus Pillars */}
        {pillars.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <cylinderGeometry args={[0.03, 0.03, 2.35, 12]} />
            <meshBasicMaterial color={idx % 2 === 0 ? '#5146E5' : '#21C6D8'} transparent opacity={0.65} />
          </mesh>
        ))}

        {/* Central AI Compute Core */}
        <mesh>
          <octahedronGeometry args={[0.48, 0]} />
          <meshPhysicalMaterial
            color="#21C6D8"
            metalness={0.7}
            roughness={0.12}
            emissive="#5146E5"
            emissiveIntensity={0.55}
          />
        </mesh>

        {/* Moving Telemetry Pulse */}
        <mesh ref={pulseRef} position={[0, 0, 0]}>
          <torusGeometry args={[0.78, 0.025, 12, 64]} />
          <meshBasicMaterial color="#21C6D8" transparent opacity={0.75} />
        </mesh>
      </Float>
    </group>
  )
}

export function AboutArchitectureFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6">
      {['Experience Layer • UI/UX & Client Apps', 'Intelligence Layer • AI & Orchestration', 'Core Infrastructure • Cloud & Security'].map(
        (label, idx) => (
          <div
            key={label}
            className="w-full max-w-xs rounded-2xl border border-[#17243D]/12 bg-white/85 px-5 py-4 shadow-md backdrop-blur-md flex items-center justify-between"
            style={{ transform: `translateX(${(idx - 1) * 10}px)` }}
          >
            <span className="text-xs font-semibold text-[#17243D]">{label}</span>
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#5146E5] to-[#21C6D8]" />
          </div>
        )
      )}
    </div>
  )
}

export default function AboutArchitectureScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.3, 5.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full cursor-grab active:cursor-grabbing"
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 4]} intensity={2} color="#FFFFFF" />
      <pointLight position={[-3, 2, 3]} intensity={6} color="#5146E5" />
      <pointLight position={[3, -1, 3]} intensity={6} color="#21C6D8" />
      <ArchitectureLayers />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
    </Canvas>
  )
}
