"use client";

import dynamic from "next/dynamic";

const LogoCanvas = dynamic(
  () => import("@/components/three/LogoCanvas").then((m) => m.LogoCanvas),
  { ssr: false }
);

interface LogoViewer3DProps {
  logoSrc: string;
  altText: string;
}

export function LogoViewer3D({ logoSrc, altText }: LogoViewer3DProps) {
  return (
    <div
      className="w-full aspect-square max-w-[140px]"
      aria-label={altText}
      title="Drag to rotate"
    >
      <LogoCanvas logoSrc={logoSrc} />
    </div>
  );
}
