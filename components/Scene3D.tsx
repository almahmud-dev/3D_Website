'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { MeshDistortMaterial, Float, Stars } from '@react-three/drei'
import * as THREE from 'three'

function CoreSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  const materialRef = useRef<any>(null)
  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.08
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.12
    if (materialRef.current)
      materialRef.current.distort = 0.25 + Math.sin(state.clock.elapsedTime * 0.5) * 0.12
  })
  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={meshRef} scale={2.0}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          ref={materialRef}
          color="#ff6b00"
          emissive="#c8440a"
          emissiveIntensity={0.5}
          roughness={0.15}
          metalness={0.7}
          distort={0.25}
          speed={2}
          transparent
          opacity={0.8}
        />
      </mesh>
    </Float>
  )
}

function OrbitalRings() {
  const group = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.x = state.clock.elapsedTime * 0.15
    group.current.rotation.y = state.clock.elapsedTime * 0.25
  })
  return (
    <group ref={group}>
      {[
        { radius: 3.2, tube: 0.014, color: '#ff6b00', rotX: 0.3, rotZ: 0 },
        { radius: 3.9, tube: 0.010, color: '#ffb347', rotX: 1.1, rotZ: 0.5 },
        { radius: 4.7, tube: 0.007, color: '#c8440a', rotX: 0.7, rotZ: 1.2 },
      ].map((ring, i) => (
        <mesh key={i} rotation={[ring.rotX, 0, ring.rotZ]}>
          <torusGeometry args={[ring.radius, ring.tube, 16, 200]} />
          <meshBasicMaterial color={ring.color} transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  )
}

function EmberParticles() {
  const count = 400
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 28
      pos[i * 3 + 1] = (Math.random() - 0.5) * 28
      pos[i * 3 + 2] = (Math.random() - 0.5) * 28
    }
    return pos
  }, [])
  const ref = useRef<THREE.Points>(null)
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.025
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.05
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.055} color="#ff8c00" transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

function CameraRig() {
  const { camera, mouse } = useThree()
  useFrame(() => {
    camera.position.x += (mouse.x * 1.2 - camera.position.x) * 0.04
    camera.position.y += (mouse.y * 0.8 - camera.position.y) * 0.04
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 60 }}
      style={{ background: 'transparent' }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.15} />
      <pointLight position={[10, 10, 10]} color="#ff6b00" intensity={2.5} />
      <pointLight position={[-10, -10, -10]} color="#c8440a" intensity={1.5} />
      <pointLight position={[0, 8, -5]} color="#ffb347" intensity={1} />
      <Stars radius={55} depth={50} count={2500} factor={2.5} saturation={0.8} fade speed={0.4} />
      <CoreSphere />
      <OrbitalRings />
      <EmberParticles />
      <CameraRig />
    </Canvas>
  )
}
