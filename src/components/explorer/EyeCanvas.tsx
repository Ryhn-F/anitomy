"use client";
import { Suspense, useState, useRef, useCallback } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import EyeModel from "./EyeModel";
import EyeLighting from "./EyeLighting";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
interface EyeCanvasProps {
  selectedStructure: string | null;
  onStructureSelect: (id: string | null) => void;
  onStructureHover: (id: string | null) => void;
}
const DEFAULT_CAMERA_POSITION = new THREE.Vector3(0, 0.5, 4);
const DEFAULT_CAMERA_TARGET = new THREE.Vector3(0, 0, 0);
function LoadingFallback() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <div className="text-[10px] tracking-[0.3em] text-white/40 uppercase mb-4">
        Loading Anatomy
      </div>
      <div className="w-32 h-px bg-white/10 relative overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-white/40"
          animate={{ width: ["0%", "100%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
function ErrorFallback() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <div className="text-[10px] tracking-[0.3em] text-white/50 uppercase mb-2">
        Anatomy Model Unavailable
      </div>
      <p className="text-xs text-white/30 text-center max-w-[200px]">
        Unable to load the 3D model. Please try again.
      </p>
    </div>
  );
}
export default function EyeCanvas({
  selectedStructure,
  onStructureSelect,
  onStructureHover,
}: EyeCanvasProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const handleResetView = useCallback(() => {
    if (controlsRef.current) {
      const controls = controlsRef.current;
      controls.target.copy(DEFAULT_CAMERA_TARGET);
      controls.object.position.copy(DEFAULT_CAMERA_POSITION);
      controls.update();
    }
  }, []);
  const handleInteractionStart = useCallback(() => {
    if (!hasInteracted) setHasInteracted(true);
  }, [hasInteracted]);
  if (hasError) {
    return <ErrorFallback />;
  }
  return (
    <div className="relative w-full h-full">
      <Suspense fallback={<LoadingFallback />}>
        <Canvas
          camera={{
            position: [DEFAULT_CAMERA_POSITION.x, DEFAULT_CAMERA_POSITION.y, DEFAULT_CAMERA_POSITION.z],
            fov: 40,
            near: 0.1,
            far: 100,
          }}
          gl={{
            alpha: true,
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.0,
          }}
          dpr={[1, 2]}
          style={{ background: "transparent" }}
          onPointerDown={handleInteractionStart}
          onWheel={handleInteractionStart}
          onError={() => setHasError(true)}
        >
          <EyeLighting />
          <EyeModel
            selectedStructure={selectedStructure}
            onStructureSelect={onStructureSelect}
            onStructureHover={onStructureHover}
          />
          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            minDistance={2}
            maxDistance={8}
            minPolarAngle={Math.PI * 0.2}
            maxPolarAngle={Math.PI * 0.8}
            enableDamping
            dampingFactor={0.05}
          />
        </Canvas>
      </Suspense>
      {}
      <AnimatePresence>
        {!hasInteracted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.2em] text-white/30 uppercase pointer-events-none"
          >
            Drag to rotate · Scroll to zoom
          </motion.div>
        )}
      </AnimatePresence>
      {}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: hasInteracted ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        onClick={handleResetView}
        className="absolute bottom-8 right-4 text-[10px] tracking-[0.2em] text-white/30 uppercase hover:text-white/60 transition-colors duration-300 cursor-pointer"
      >
        Reset View
      </motion.button>
    </div>
  );
}
