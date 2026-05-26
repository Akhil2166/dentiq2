'use client'

import { useEffect, useRef, useMemo } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { OrbitControls, Center } from '@react-three/drei'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import * as THREE from 'three'

function ToothModel({ scrollProgress }: { scrollProgress: number }) {
  const gltf = useLoader(GLTFLoader, '/scene.gltf')
  const meshRef = useRef<THREE.Group>(null)
  const targetRot = useRef({ x: 0, y: 0, z: 0 })
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  useFrame((_, delta) => {
    if (!meshRef.current) return

    const rotY = scrollProgress * Math.PI * 4 + mouse.current.x * 0.3
    const rotX = Math.sin(scrollProgress * Math.PI * 2) * 0.3 + mouse.current.y * -0.2

    targetRot.current.x += (rotX - targetRot.current.x) * delta * 4
    targetRot.current.y += (rotY - targetRot.current.y) * delta * 4

    meshRef.current.rotation.x = targetRot.current.x
    meshRef.current.rotation.y = targetRot.current.y

    const scale = 0.8 + Math.sin(scrollProgress * Math.PI * 2) * 0.1
    meshRef.current.scale.setScalar(scale)

    const yOffset = Math.sin(scrollProgress * Math.PI * 3) * 0.2
    meshRef.current.position.y = yOffset
  })

  const scene = useMemo(() => {
    if (!gltf?.scene) return null
    const cloned = gltf.scene.clone(true)
    cloned.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material = child.material.clone()
        child.material.metalness = 0.1
        child.material.roughness = 0.3
        child.material.envMapIntensity = 1.5
      }
    })
    return cloned
  }, [gltf])

  if (!scene) return null

  return (
    <Center>
      <primitive ref={meshRef} object={scene} />
    </Center>
  )
}

export default function ToothScene({ scrollProgress }: { scrollProgress: number }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 3.5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} />
      <directionalLight position={[-5, -3, -5]} intensity={0.4} color="#c8a97e" />
      <hemisphereLight args={['#f8f9fa', '#0a0a0f', 0.6]} />
      <ToothModel scrollProgress={scrollProgress} />
    </Canvas>
  )
}
