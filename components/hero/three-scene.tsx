"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function ParticleField() {
  const ref = useRef<THREE.Points>(null!);
  const { mouse } = useThree();

  const [positions, colors] = useMemo(() => {
    const count = 2500;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const r = 8 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi) * 0.5 + (Math.random() - 0.5) * 4;
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const brightness = 0.6 + Math.random() * 0.4;
      col[i * 3] = 0.788 * brightness;
      col[i * 3 + 1] = 0.659 * brightness;
      col[i * 3 + 2] = 0.298 * brightness;
    }
    return [pos, col];
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.0008;
    ref.current.rotation.x += 0.0002;
    ref.current.position.x += (mouse.x * 0.5 - ref.current.position.x) * 0.02;
    ref.current.position.y += (mouse.y * 0.3 - ref.current.position.y) * 0.02;
    const time = state.clock.elapsedTime;
    ref.current.rotation.z = Math.sin(time * 0.1) * 0.05;
  });

  return (
    <Points ref={ref} positions={positions} colors={colors} stride={3}>
      <PointMaterial
        transparent
        vertexColors
        size={0.03}
        sizeAttenuation
        depthWrite={false}
        opacity={0.85}
      />
    </Points>
  );
}

function GeoShape() {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.08;
    ref.current.rotation.y = state.clock.elapsedTime * 0.12;
  });

  return (
    <mesh ref={ref} position={[2, 0, -4]}>
      <icosahedronGeometry args={[2.2, 1]} />
      <meshBasicMaterial
        color="#C9A84C"
        wireframe
        transparent
        opacity={0.06}
      />
    </mesh>
  );
}

function TorusShape() {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.06;
    ref.current.rotation.z = state.clock.elapsedTime * 0.04;
  });

  return (
    <mesh ref={ref} position={[-3, -1, -5]}>
      <torusGeometry args={[2.5, 0.4, 8, 32]} />
      <meshBasicMaterial
        color="#C9A84C"
        wireframe
        transparent
        opacity={0.05}
      />
    </mesh>
  );
}

export default function ThreeScene() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        backgroundColor: "#0A0A0A",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: false, alpha: false }}
        dpr={[1, 1.5]}
      >
        <color attach="background" args={["#0A0A0A"]} />
        <pointLight position={[0, 0, 2]} intensity={0.8} color="#C9A84C" />
        <ambientLight intensity={0.05} />
        <ParticleField />
        <GeoShape />
        <TorusShape />
      </Canvas>
    </div>
  );
}
