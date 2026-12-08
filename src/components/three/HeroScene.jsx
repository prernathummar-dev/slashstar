import React, { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, Trail } from '@react-three/drei'
import * as THREE from 'three'

function createSlashGeometry() {
  const shape = new THREE.Shape()
  // Bold angled forward slash matching Slash Star geometric proportions
  shape.moveTo(-0.72, -1.65)
  shape.lineTo(-0.14, -1.65)
  shape.lineTo(0.88, 1.45)
  shape.lineTo(0.3, 1.45)
  shape.closePath()

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 4,
  })
}

function createStarGeometry(outerR = 0.72, innerR = 0.27, points = 5) {
  const shape = new THREE.Shape()
  const step = Math.PI / points
  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outerR : innerR
    const angle = i * step - Math.PI / 2
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.26,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.05,
    bevelSegments: 4,
  })
}

function NeuralNetworkField() {
  const groupRef = useRef()

  const { nodePositions, lineGeometry } = useMemo(() => {
    const count = 26
    const nodes = []
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const r = 2.6 + (i % 3) * 0.45
      nodes.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta) * 0.78,
          r * Math.cos(phi)
        )
      )
    }

    const linePoints = []
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 2.25) {
          linePoints.push(nodes[i].x, nodes[i].y, nodes[i].z)
          linePoints.push(nodes[j].x, nodes[j].y, nodes[j].z)
        }
      }
    }

    const geom = new THREE.BufferGeometry()
    geom.setAttribute('position', new THREE.Float32BufferAttribute(linePoints, 3))

    return { nodePositions: nodes, lineGeometry: geom }
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    groupRef.current.rotation.y = t * 0.06
    groupRef.current.rotation.x = Math.sin(t * 0.15) * 0.08
  })

  return (
    <group ref={groupRef}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#21C6D8" transparent opacity={0.18} />
      </lineSegments>
      {nodePositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[idx % 4 === 0 ? 0.055 : 0.032, 12, 12]} />
          <meshBasicMaterial color={idx % 2 === 0 ? '#21C6D8' : '#5146E5'} />
        </mesh>
      ))}
    </group>
  )
}

function DataStreamOrbiter({ radius = 2.35, speed = 0.75, phase = 0, color = '#21C6D8', tilt = [0.4, 0.2, 0] }) {
  const orbRef = useRef()

  useFrame((state) => {
    if (!orbRef.current) return
    const t = state.clock.getElapsedTime() * speed + phase
    orbRef.current.position.set(
      Math.cos(t) * radius,
      Math.sin(t * 1.4) * 0.35,
      Math.sin(t) * radius
    )
  })

  return (
    <group rotation={tilt}>
      <Trail width={0.28} length={7} color={color} attenuation={(t) => t * t}>
        <mesh ref={orbRef}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color={color} />
        </mesh>
      </Trail>
    </group>
  )
}

function SlashStarCore({ scrollProgress = 0 }) {
  const masterRef = useRef()
  const starRef = useRef()
  const ringOneRef = useRef()
  const ringTwoRef = useRef()
  const ringThreeRef = useRef()
  const pointerLightRef = useRef()

  const slashGeom = useMemo(() => {
    const geom = createSlashGeometry()
    geom.center()
    return geom
  }, [])

  const starGeom = useMemo(() => {
    const geom = createStarGeometry(0.68, 0.27, 5)
    geom.center()
    return geom
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    const targetRotY = state.pointer.x * 0.38 + Math.sin(t * 0.35) * 0.14
    const targetRotX = -state.pointer.y * 0.25 + Math.cos(t * 0.28) * 0.08

    if (masterRef.current) {
      masterRef.current.rotation.y = THREE.MathUtils.lerp(masterRef.current.rotation.y, targetRotY, 0.05)
      masterRef.current.rotation.x = THREE.MathUtils.lerp(masterRef.current.rotation.x, targetRotX, 0.05)
      masterRef.current.position.y = THREE.MathUtils.lerp(
        masterRef.current.position.y,
        Math.sin(t * 0.9) * 0.12 - scrollProgress * 0.6,
        0.06
      )
    }

    if (starRef.current) {
      starRef.current.rotation.z = t * 0.28
      starRef.current.rotation.y = Math.sin(t * 0.6) * 0.25
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z = t * 0.22
      ringOneRef.current.rotation.x = 1.15 + Math.sin(t * 0.3) * 0.08
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z = -t * 0.18
      ringTwoRef.current.rotation.y = 0.65 + Math.cos(t * 0.25) * 0.1
    }

    if (ringThreeRef.current) {
      ringThreeRef.current.rotation.x = 0.45
      ringThreeRef.current.rotation.z = t * 0.12
    }

    if (pointerLightRef.current) {
      pointerLightRef.current.position.x = THREE.MathUtils.lerp(
        pointerLightRef.current.position.x,
        state.pointer.x * 4.5,
        0.08
      )
      pointerLightRef.current.position.y = THREE.MathUtils.lerp(
        pointerLightRef.current.position.y,
        state.pointer.y * 3.5,
        0.08
      )
    }
  })

  return (
    <>
      <pointLight ref={pointerLightRef} position={[2, 2, 4]} intensity={14} distance={10} color="#21C6D8" />
      <group ref={masterRef} position={[0.15, 0, 0]}>
        <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.28}>
          {/* Sculpted Metallic Forward Slash */}
          <mesh geometry={slashGeom} position={[-0.48, -0.08, 0]}>
            <meshPhysicalMaterial
              color="#1A2C4E"
              metalness={0.86}
              roughness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.1}
              emissive="#5146E5"
              emissiveIntensity={0.22}
            />
          </mesh>

          {/* Translucent Glass Edge Accent Parallel to Slash */}
          <mesh geometry={slashGeom} position={[-0.42, -0.05, -0.18]} scale={[1.06, 1.04, 0.5]}>
            <meshPhysicalMaterial
              color="#21C6D8"
              transparent
              opacity={0.25}
              metalness={0.2}
              roughness={0.08}
              emissive="#21C6D8"
              emissiveIntensity={0.35}
            />
          </mesh>

          {/* Glowing 3D Star Core */}
          <group ref={starRef} position={[0.78, 0.78, 0.18]}>
            <mesh geometry={starGeom}>
              <meshPhysicalMaterial
                color="#21C6D8"
                metalness={0.65}
                roughness={0.14}
                clearcoat={1}
                emissive="#21C6D8"
                emissiveIntensity={0.65}
              />
            </mesh>
            <mesh scale={0.42}>
              <octahedronGeometry args={[0.75, 0]} />
              <meshBasicMaterial color="#FFFFFF" transparent opacity={0.85} />
            </mesh>
          </group>
        </Float>

        {/* Glowing Energy Rings */}
        <mesh ref={ringOneRef} rotation={[1.15, 0.25, 0]}>
          <torusGeometry args={[2.05, 0.024, 16, 120]} />
          <meshBasicMaterial color="#21C6D8" transparent opacity={0.78} />
        </mesh>

        <mesh ref={ringTwoRef} rotation={[0.55, 0.65, 0.3]}>
          <torusGeometry args={[2.38, 0.022, 16, 120]} />
          <meshBasicMaterial color="#5146E5" transparent opacity={0.85} />
        </mesh>

        <mesh ref={ringThreeRef} rotation={[0.45, -0.45, 0]}>
          <torusGeometry args={[2.75, 0.012, 12, 120]} />
          <meshBasicMaterial color="#91A0B8" transparent opacity={0.32} />
        </mesh>

        {/* Glass Polyhedral Shards */}
        <Float speed={2.2} floatIntensity={0.7} rotationIntensity={0.8}>
          <mesh position={[-1.95, 1.15, -0.5]}>
            <octahedronGeometry args={[0.28, 0]} />
            <meshPhysicalMaterial
              color="#5146E5"
              transparent
              opacity={0.55}
              roughness={0.1}
              metalness={0.3}
              emissive="#5146E5"
              emissiveIntensity={0.4}
            />
          </mesh>
        </Float>

        <Float speed={1.8} floatIntensity={0.6} rotationIntensity={0.6}>
          <mesh position={[2.1, -1.05, 0.45]}>
            <icosahedronGeometry args={[0.24, 0]} />
            <meshPhysicalMaterial
              color="#21C6D8"
              transparent
              opacity={0.58}
              roughness={0.08}
              metalness={0.25}
              emissive="#21C6D8"
              emissiveIntensity={0.45}
            />
          </mesh>
        </Float>

        <Float speed={2.4} floatIntensity={0.5} rotationIntensity={0.9}>
          <mesh position={[-1.4, -1.45, 0.65]}>
            <tetrahedronGeometry args={[0.22, 0]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              transparent
              opacity={0.38}
              roughness={0.12}
              metalness={0.6}
            />
          </mesh>
        </Float>

        {/* Data Stream Orbiters */}
        <DataStreamOrbiter radius={2.05} speed={0.85} phase={0} color="#21C6D8" tilt={[1.15, 0.25, 0]} />
        <DataStreamOrbiter radius={2.38} speed={-0.68} phase={2.1} color="#5146E5" tilt={[0.55, 0.65, 0.3]} />

        {/* Neural Network Nodes & Connections */}
        <NeuralNetworkField />
      </group>

      {/* Ambient Particle Cloud */}
      <Sparkles count={90} scale={[8.5, 6.5, 5]} size={2.2} speed={0.35} opacity={0.6} color="#21C6D8" />
      <Sparkles count={55} scale={[7, 5.5, 4]} size={2.6} speed={0.25} opacity={0.5} color="#5146E5" />
    </>
  )
}

export function HeroSceneFallback() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-[#5146E5]/35 via-[#21C6D8]/25 to-transparent blur-3xl animate-pulse" />
      <div className="relative w-64 h-64 rounded-full border border-[#21C6D8]/30 flex items-center justify-center">
        <div className="w-48 h-48 rounded-full border border-[#5146E5]/45 flex items-center justify-center bg-[#17243D]/70 backdrop-blur-xl shadow-[0_0_50px_rgba(81,70,229,0.35)]">
          <svg viewBox="0 0 64 64" className="w-24 h-24" fill="none" aria-hidden="true">
            <path d="M25 14H33L19 50H11L25 14Z" fill="#FFFFFF" />
            <path
              d="M42.5 14L44.8 21.4L52.2 19.2L46.5 24.7L51.2 30.8L43.9 27.7L39.1 33.4L40 25.7L32.9 22.9L40.4 21.2L42.5 14Z"
              fill="#21C6D8"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default function HeroScene({ scrollProgress = 0 }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.4], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 6, 5]} intensity={2.2} color="#FFFFFF" />
      <directionalLight position={[-5, -4, 3]} intensity={1.8} color="#5146E5" />
      <pointLight position={[0, 3, 2]} intensity={8} color="#21C6D8" />
      <SlashStarCore scrollProgress={scrollProgress} />
    </Canvas>
  )
}
