"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Float, Environment, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

function ToothModel({ scrollProgress }: { scrollProgress: number }) {
  const group = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/models/tooth.gltf");

  const material = useMemo(() => {
    return {
      transmission: 0.6,
      thickness: 1.5,
      roughness: 0.1,
      metalness: 0.05,
      ior: 1.5,
      chromaticAberration: 0.06,
      backside: true,
    };
  }, []);

  useFrame((_, delta) => {
    if (!group.current) return;

    const rotY = scrollProgress * Math.PI * 3;
    const rotX = Math.sin(scrollProgress * Math.PI * 2) * 0.3;
    const scale = 1 + Math.sin(scrollProgress * Math.PI * 2) * 0.15;

    group.current.rotation.y += (rotY - group.current.rotation.y) * delta * 2;
    group.current.rotation.x += (rotX - group.current.rotation.x) * delta * 2;
    group.current.scale.setScalar(scale);
  });

  return (
    <group ref={group} dispose={null}>
      <Float speed={0.5} rotationIntensity={0.05} floatIntensity={0.3}>
        <primitive
          object={scene}
          scale={0.8}
          position={[0, 0.2, 0]}
        />
      </Float>
    </group>
  );
}

function Scene({ scrollProgress }: { scrollProgress: number }) {
  const color = useMemo(() => {
    const hue = 0.15 - scrollProgress * 0.1;
    return new THREE.Color().setHSL(hue, 0.6, 0.6);
  }, [scrollProgress]);

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={2} color="#fff" />
      <directionalLight position={[-5, -3, -5]} intensity={0.8} color="#4fd1c5" />
      <pointLight position={[0, 3, 2]} intensity={1.5} color="#14b8a6" />
      <spotLight position={[0, 5, 5]} angle={0.3} intensity={2} penumbra={1} />
      <ToothModel scrollProgress={scrollProgress} />
      <Environment preset="city" />
    </>
  );
}

export default function Tooth3D({ scrollProgress = 0 }: { scrollProgress?: number }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Scene scrollProgress={scrollProgress} />
    </Canvas>
  );
}
