"use client";
import React, { useRef, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Group } from "three";
export default function HumanModel() {
  const group = useRef<Group>(null);
  const { scene } = useGLTF("/skull.glb");
  const clonedScene = useMemo(() => scene.clone(), [scene]);
  useMemo(() => {
    const darkMetallicMaterial = new THREE.MeshStandardMaterial({
      color: "#0a0a0c", 
      metalness: 0.8, 
      roughness: 0.3, 
      envMapIntensity: 1.5, 
    });
    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.material = darkMetallicMaterial;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
  }, [clonedScene]);
  useFrame((state) => {
    if (group.current) {
      const t = state.clock.getElapsedTime();
      group.current.position.y = Math.sin(t * 0.5) * 0.1;
      group.current.rotation.y = t * 0.07;
      group.current.rotation.z = Math.sin(t * 0.3) * 0.02;
    }
  });
  return (
    <group ref={group} dispose={null}>
      <primitive object={clonedScene} scale={0.2} position={[0, 0, 0]} />
    </group>
  );
}
useGLTF.preload("/skull.glb");
