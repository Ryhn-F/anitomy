"use client";
import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import HumanModel from "./HumanModel";
import OrbitalDecoration from "./OrbitalDecoration";
export default function AnatomyScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 2]}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.5} />
      {}
      <directionalLight position={[5, 5, 5]} intensity={2} color="#ffffff" />
      <directionalLight position={[-5, 5, -5]} intensity={3} color="#a1c4fd" />
      <directionalLight position={[0, -5, -5]} intensity={1} color="#c2e9fb" />
      {}
      <Environment preset="city" />
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <Suspense fallback={null}>
          <HumanModel />
          <OrbitalDecoration />
        </Suspense>
      </Float>
    </Canvas>
  );
}
