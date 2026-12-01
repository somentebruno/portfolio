"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { Float, Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

import {
  constellationTechs,
  projectTagFor,
  usageOf,
  type Tech,
} from "@/data/portfolio";
import { filterProjects } from "@/lib/events";

const RADIUS = 1.6;
const PHI = (1 + Math.sqrt(5)) / 2;

/** Os 12 vértices do icosaedro (mesma ordem/escala do IcosahedronGeometry). */
const VERTICES = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(([x, y, z]) => new THREE.Vector3(x, y, z).normalize().multiplyScalar(RADIUS));

// Vetor temporário reutilizado no loop de render (evita alocação por frame)
const tmp = new THREE.Vector3();

/** PRNG determinístico (mulberry32) — mantém o render puro. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function TechCard({ tech }: { tech: Tech }) {
  const usage = usageOf(tech.name);
  const tag = projectTagFor(tech.name);
  const Icon = tech.icon;

  return (
    <div className="pointer-events-none w-60 rounded-2xl border border-white/15 bg-[#05021a]/90 p-4 text-left shadow-[0_0_40px_-10px_rgba(0,229,255,0.4)] backdrop-blur-xl">
      <div className="flex items-center gap-2">
        <Icon className="size-4" style={{ color: tech.color }} aria-hidden />
        <span className="font-heading text-sm font-semibold text-[#F1F5F9]">{tech.name}</span>
      </div>

      {usage.projects.length > 0 && (
        <div className="mt-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#00E5FF]">projetos</p>
          <p className="mt-1 text-xs leading-relaxed text-[#E2E8F0]">{usage.projects.join(" · ")}</p>
        </div>
      )}

      {usage.experiences.length > 0 && (
        <div className="mt-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#6366F1]">experiência</p>
          <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
            {usage.experiences.join(" · ")}
          </p>
        </div>
      )}

      {usage.projects.length === 0 && usage.experiences.length === 0 && (
        <p className="mt-3 text-xs text-[#94A3B8]">Parte do meu dia a dia de estudos e protótipos.</p>
      )}

      <p className="mt-3 border-t border-white/10 pt-2 font-mono text-[10px] text-[#94A3B8]">
        {tag ? "clique para ver os projetos →" : "sem projeto público ainda"}
      </p>
    </div>
  );
}

function TechNode({
  tech,
  position,
  active,
  onEnter,
  onLeave,
}: {
  tech: Tech;
  position: THREE.Vector3;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const group = useRef<THREE.Group>(null);
  const dot = useRef<THREE.Mesh>(null);
  const label = useRef<HTMLDivElement>(null);
  const tag = useMemo(() => projectTagFor(tech.name), [tech.name]);
  const Icon = tech.icon;
  const labelPos = useMemo(() => position.clone().multiplyScalar(1.2), [position]);

  useFrame(() => {
    if (!group.current) return;
    // Nós "atrás" da forma ficam mais apagados
    group.current.getWorldPosition(tmp);
    const depth = THREE.MathUtils.clamp((tmp.z + RADIUS) / (2 * RADIUS), 0, 1);
    if (label.current) label.current.style.opacity = String(active ? 1 : 0.15 + depth * 0.85);
    if (dot.current) {
      const target = active ? 2.2 : 1;
      dot.current.scale.lerp(tmp.set(target, target, target), 0.2);
    }
  });

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = tag ? "pointer" : "help";
    onEnter();
  };

  const handleOut = () => {
    document.body.style.cursor = "";
    onLeave();
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (!tag) return;
    filterProjects(tag);
    document.getElementById("projetos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <group ref={group} position={position}>
      {/* Área de hit maior que o ponto visível */}
      <mesh onPointerOver={handleOver} onPointerOut={handleOut} onClick={handleClick}>
        <sphereGeometry args={[0.2, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh ref={dot}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshBasicMaterial color={active ? tech.color : "#00E5FF"} />
      </mesh>

      <Html position={labelPos.clone().sub(position)} center zIndexRange={[10, 0]}>
        <div
          ref={label}
          className="pointer-events-none flex select-none items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[10px] transition-colors"
          style={{
            borderColor: active ? `${tech.color}80` : "rgba(255,255,255,0.1)",
            background: active ? "rgba(5,2,26,0.9)" : "rgba(3,0,20,0.55)",
            color: active ? "#F1F5F9" : "#94A3B8",
          }}
        >
          <Icon className="size-3" style={{ color: tech.color }} aria-hidden />
          {tech.name}
        </div>
      </Html>

    </group>
  );
}

function Constellation({
  hovered,
  setHovered,
}: {
  hovered: number | null;
  setHovered: (i: number | null) => void;
}) {
  const shape = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const card = useRef<HTMLDivElement>(null);
  const cardTech = hovered !== null ? constellationTechs[hovered] : null;

  useFrame((_, delta) => {
    // Pausa a rotação enquanto um nó está em foco
    const speed = hovered === null ? 1 : 0;
    if (shape.current) {
      shape.current.rotation.x += delta * 0.08 * speed;
      shape.current.rotation.y += delta * 0.12 * speed;
    }
    if (inner.current) {
      inner.current.rotation.x -= delta * 0.25;
      inner.current.rotation.y -= delta * 0.1;
    }
    // Cartão abre para o lado com espaço livre (esquerda se o nó está à direita)
    if (hovered !== null && shape.current && card.current) {
      tmp.copy(VERTICES[hovered]);
      shape.current.localToWorld(tmp);
      card.current.style.transform =
        tmp.x > 0 ? "translate(calc(-100% - 20px), -50%)" : "translate(20px, -50%)";
    }
  });

  return (
    <Float speed={hovered === null ? 1.4 : 0} rotationIntensity={0.3} floatIntensity={0.6}>
      <group ref={shape}>
        <mesh>
          <icosahedronGeometry args={[RADIUS, 0]} />
          <meshBasicMaterial color="#00E5FF" wireframe transparent opacity={0.35} />
        </mesh>
        {constellationTechs.map((tech, i) => (
          <TechNode
            key={tech.name}
            tech={tech}
            position={VERTICES[i]}
            active={hovered === i}
            onEnter={() => setHovered(i)}
            onLeave={() => setHovered(null)}
          />
        ))}
        {/* Cartão único, sempre montado (evita montar/desmontar raízes do <Html>) */}
        <Html
          position={VERTICES[hovered ?? 0]}
          zIndexRange={[30, 20]}
          style={{ pointerEvents: "none" }}
        >
          <div
            ref={card}
            className="transition-opacity duration-200"
            style={{ opacity: cardTech ? 1 : 0 }}
          >
            {cardTech && <TechCard tech={cardTech} />}
          </div>
        </Html>
      </group>
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.8, 0]} />
        <meshBasicMaterial color="#7000FF" wireframe transparent opacity={0.8} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshBasicMaterial color="#6366F1" transparent opacity={0.35} />
      </mesh>
    </Float>
  );
}

function Particles({ count = 400 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const rand = mulberry32(42);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Distribuição esférica uniforme em uma casca
      const r = 2.6 + rand() * 1.2;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#38BDF8"
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function HeroScene() {
  const [hovered, setHovered] = useState<number | null>(null);

  // Garante que o cursor volte ao normal se a cena desmontar com hover ativo
  useEffect(() => () => {
    document.body.style.cursor = "";
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-label="Constelação 3D das tecnologias — passe o mouse nos nós e clique para filtrar projetos"
    >
      <Constellation hovered={hovered} setHovered={setHovered} />
      <Particles />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={hovered === null}
        autoRotateSpeed={0.5}
      />
    </Canvas>
  );
}
