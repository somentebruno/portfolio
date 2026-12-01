"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, TorusKnot } from "@react-three/drei";
import * as THREE from "three";

function Knot() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.12;
    ref.current.rotation.y += delta * 0.18;
    // Leve escala "respirando"
    const s = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.03;
    ref.current.scale.setScalar(s);
  });

  return (
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.6}>
      <TorusKnot ref={ref} args={[1, 0.32, 160, 20]}>
        <meshStandardMaterial
          color="#6366F1"
          emissive="#7000FF"
          emissiveIntensity={0.35}
          metalness={0.6}
          roughness={0.25}
          wireframe
        />
      </TorusKnot>
    </Float>
  );
}

export default function AboutScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-label="Nó toroidal 3D interativo — arraste para girar"
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 4, 4]} intensity={40} color="#00E5FF" />
      <pointLight position={[-4, -3, -2]} intensity={30} color="#7000FF" />
      <Knot />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
