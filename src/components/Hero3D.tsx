"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function TechCore() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.45 + t * 0.18,
        0.06
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.35,
        0.06
      );
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.35;
      ring1Ref.current.rotation.x = Math.PI / 3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.25;
      ring2Ref.current.rotation.y = Math.PI / 4;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.6}>
        {/* Inner glowing icosahedron core */}
        <mesh>
          <icosahedronGeometry args={[1.15, 1]} />
          <MeshDistortMaterial
            color="#6d4aec"
            emissive="#4c2bc9"
            emissiveIntensity={0.45}
            roughness={0.22}
            metalness={0.75}
            distort={0.22}
            speed={2}
          />
        </mesh>

        {/* Outer wireframe shell */}
        <mesh scale={1.38}>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshStandardMaterial
            color="#a994ff"
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>

        {/* Orbiting rings */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[2.05, 0.025, 16, 80]} />
          <meshStandardMaterial color="#8b6dff" emissive="#6d4aec" emissiveIntensity={0.5} />
        </mesh>

        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.4, 0.018, 16, 80]} />
          <meshStandardMaterial color="#c4b5fd" transparent opacity={0.55} />
        </mesh>

        {/* Orbiting satellite nodes */}
        {[
          [2.05, 0.3, 0],
          [-1.8, -0.7, 0.8],
          [0.5, 1.9, -1.0],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]}>
            <octahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial
              color={idx === 0 ? "#2f8a5b" : idx === 1 ? "#f59e0b" : "#6d4aec"}
              emissive={idx === 0 ? "#2f8a5b" : "#6d4aec"}
              emissiveIntensity={0.6}
            />
          </mesh>
        ))}
      </Float>
    </group>
  );
}

export function Hero3D() {
  return (
    <div className="relative h-[300px] w-full sm:h-[380px] lg:h-[430px]">
      <Canvas camera={{ position: [0, 0, 5.6], fov: 44 }} dpr={[1, 1.75]}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 5, 5]} intensity={1.6} color="#ffffff" />
        <pointLight position={[-4, -3, 2]} intensity={1.2} color="#8b6dff" />
        <TechCore />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-line bg-surface/80 px-3 py-1 text-[0.7rem] font-semibold text-muted backdrop-blur-md">
        Interactive 3D · Drag or move cursor
      </div>
    </div>
  );
}
