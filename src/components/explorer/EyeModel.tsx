"use client";
import { useRef, useState, useMemo, useCallback, useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
interface EyeModelProps {
  selectedStructure: string | null;
  onStructureSelect: (id: string | null) => void;
  onStructureHover: (id: string | null) => void;
}
function identifyStructure(meshName: string): string | null {
  const lower = meshName.toLowerCase();
  if (lower.includes("iris")) return "iris";
  if (lower.includes("pupil")) return "pupil";
  if (lower.includes("lens") || lower.includes("lensa")) return "lens";
  if (lower.includes("cornea") || lower.includes("kornea")) return "kornea";
  if (lower.includes("retina")) return "retina";
  if (lower.includes("vitreous")) return "vitreous";
  if (lower.includes("sclera") || lower.includes("sklera")) return "sclera";
  if (lower.includes("optic") || lower.includes("nerve")) return "optic_nerve";
  return null;
}
export default function EyeModel({
  selectedStructure,
  onStructureSelect,
  onStructureHover,
}: EyeModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/eyeball.glb");
  const [hoveredMesh, setHoveredMesh] = useState<string | null>(null);
  const clonedScene = useMemo(() => scene.clone(true), [scene]);
  const originalMaterials = useRef<
    Map<string, THREE.Material | THREE.Material[]>
  >(new Map());
  const structureMap = useMemo(() => {
    const map = new Map<string, THREE.Mesh[]>();
    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const structureId = identifyStructure(mesh.name);
        if (structureId) {
          if (!map.has(structureId)) map.set(structureId, []);
          map.get(structureId)!.push(mesh);
        }
        if (mesh.material) {
          originalMaterials.current.set(mesh.uuid, mesh.material);
        }
      }
    });
    return map;
  }, [clonedScene]);
  useEffect(() => {
    const activeId = hoveredMesh || selectedStructure;
    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const structureId = identifyStructure(mesh.name);
        const material = mesh.material as THREE.MeshStandardMaterial;
        if (!material || !material.emissive) return;
        if (structureId && structureId === activeId) {
          material.emissive = new THREE.Color("#4488ff");
          material.emissiveIntensity = hoveredMesh === activeId ? 0.25 : 0.15;
        } else {
          material.emissive = new THREE.Color("#000000");
          material.emissiveIntensity = 0;
        }
      }
    });
  }, [hoveredMesh, selectedStructure, clonedScene]);
  const handlePointerOver = useCallback(
    (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      const mesh = e.object as THREE.Mesh;
      const structureId = identifyStructure(mesh.name);
      if (structureId) {
        setHoveredMesh(structureId);
        onStructureHover(structureId);
        document.body.style.cursor = "pointer";
      }
    },
    [onStructureHover],
  );
  const handlePointerOut = useCallback(
    (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      setHoveredMesh(null);
      onStructureHover(null);
      document.body.style.cursor = "auto";
    },
    [onStructureHover],
  );
  const handleClick = useCallback(
    (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      const mesh = e.object as THREE.Mesh;
      const structureId = identifyStructure(mesh.name);
      if (structureId) {
        onStructureSelect(
          structureId === selectedStructure ? null : structureId,
        );
      }
    },
    [onStructureSelect, selectedStructure],
  );
  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 0.4) * 0.03;
    }
  });
  return (
    <group ref={groupRef} dispose={null}>
      <primitive
        object={clonedScene}
        scale={1}
        position={[0, 0, 0]}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      />
    </group>
  );
}
useGLTF.preload("/eyeball.glb");
