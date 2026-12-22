"use client";

import { Suspense } from "react";
import { Billboard, RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { ACCENT } from "@/components/theme/accent";

const MARK = "/images/shopcube-mark.png";

/** The ShopCube icon on one side of the cube. */
function Mark({ size, angle }: { size: number; angle: number }) {
  const map = useTexture(MARK, (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
  });
  const d = size / 2 + 0.004;
  return (
    <group rotation-y={angle}>
      <mesh position={[0, 0, d]}>
        <planeGeometry args={[size * 0.74, size * 0.74]} />
        <meshBasicMaterial map={map} transparent alphaTest={0.02} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** The purple hub cube, with the ShopCube icon on each of its four sides. */
export function LogoCube({ size = 1.1 }: { size?: number }) {
  return (
    <group>
      <RoundedBox args={[size, size, size]} radius={size * 0.145} smoothness={4} castShadow>
        <meshStandardMaterial color={ACCENT.hub} emissive={ACCENT.hub} emissiveIntensity={0.35} roughness={0.35} />
      </RoundedBox>
      <Suspense fallback={null}>
        {[0, 1, 2, 3].map((i) => (
          <Mark key={i} size={size} angle={(i * Math.PI) / 2} />
        ))}
      </Suspense>
    </group>
  );
}

function FlatIcon({ size }: { size: number }) {
  const map = useTexture(MARK, (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
  });
  return (
    <Billboard>
      <mesh>
        <planeGeometry args={[size, size]} />
        <meshBasicMaterial map={map} transparent alphaTest={0.02} toneMapped={false} />
      </mesh>
    </Billboard>
  );
}

/** The ShopCube icon on its own, always turned to the camera. */
export function LogoIcon({ size = 2.6 }: { size?: number }) {
  return (
    <Suspense fallback={null}>
      <FlatIcon size={size} />
    </Suspense>
  );
}
