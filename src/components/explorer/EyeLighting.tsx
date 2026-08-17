"use client";
export default function EyeLighting() {
  return (
    <>
      {}
      <ambientLight intensity={0.4} color="#e8e4e0" />
      {}
      <directionalLight
        position={[4, 5, 3]}
        intensity={1.2}
        color="#fff5eb"
        castShadow={false}
      />
      {}
      <directionalLight
        position={[-3, -1, 4]}
        intensity={0.4}
        color="#c8d4e0"
      />
      {}
      <directionalLight
        position={[0, 2, -5]}
        intensity={0.3}
        color="#d0d0d8"
      />
    </>
  );
}
