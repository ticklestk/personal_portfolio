"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { LogoMesh } from "./LogoMesh";

interface LogoCanvasProps {
  logoSrc: string;
}

export function LogoCanvas({ logoSrc }: LogoCanvasProps) {
  return (
    <Canvas
      frameloop="demand"
      camera={{ position: [0, 0, 2.5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
      style={{ width: "100%", height: "100%" }}
    >
      <Suspense fallback={null}>
        <LogoMesh logoSrc={logoSrc} />
      </Suspense>
    </Canvas>
  );
}
