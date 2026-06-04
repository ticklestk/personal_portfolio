"use client";

import { useTexture } from "@react-three/drei";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

interface LogoMeshProps {
  logoSrc: string;
}

export function LogoMesh({ logoSrc }: LogoMeshProps) {
  const texture = useTexture(logoSrc);

  return (
    <>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        autoRotate={false}
      />
      <mesh>
        <planeGeometry args={[1.6, 1.6]} />
        <meshBasicMaterial
          map={texture}
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>
    </>
  );
}
