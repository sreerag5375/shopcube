"use client";

import { useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/**
 * Merges every static mesh beneath it that shares a material into one mesh,
 * so the building's hundreds of boxes, cylinders and spheres cost a few draw
 * calls instead of one each. The original meshes stay in the tree, hidden,
 * so React still owns them; the merged copies sit alongside.
 *
 * Only put static content inside: anything moved or restyled after mount
 * would keep its merged copy where it was.
 */
export function Batch({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);

  useLayoutEffect(() => {
    const root = group.current;
    if (!root) return;
    root.updateMatrixWorld(true);
    const toLocal = new THREE.Matrix4().copy(root.matrixWorld).invert();
    const relative = new THREE.Matrix4();

    type Bucket = { material: THREE.Material; cast: boolean; receive: boolean; meshes: THREE.Mesh[] };
    const buckets = new Map<string, Bucket>();
    root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh || (m as THREE.InstancedMesh).isInstancedMesh || Array.isArray(m.material)) return;
      if (!m.geometry.attributes.position || !m.geometry.attributes.normal) return;
      const key = `${m.material.uuid}|${m.castShadow ? 1 : 0}|${m.receiveShadow ? 1 : 0}`;
      let b = buckets.get(key);
      if (!b) {
        b = { material: m.material, cast: m.castShadow, receive: m.receiveShadow, meshes: [] };
        buckets.set(key, b);
      }
      b.meshes.push(m);
    });

    const added: THREE.Mesh[] = [];
    const hidden: THREE.Mesh[] = [];
    buckets.forEach((b) => {
      if (b.meshes.length < 2) return;
      const parts = b.meshes.map((m) => {
        const g = m.geometry.clone();
        relative.multiplyMatrices(toLocal, m.matrixWorld);
        g.applyMatrix4(relative);
        for (const name of Object.keys(g.attributes)) {
          if (name !== "position" && name !== "normal" && name !== "uv" && name !== "color") g.deleteAttribute(name);
        }
        return g;
      });
      // Every part must be indexed or none of them; polyhedra come non-indexed.
      const mixed = parts.some((g) => g.index === null) && parts.some((g) => g.index !== null);
      const merged = mergeGeometries(mixed ? parts.map((g) => (g.index ? g.toNonIndexed() : g)) : parts);
      parts.forEach((g) => g.dispose());
      if (!merged) return;
      const mesh = new THREE.Mesh(merged, b.material);
      mesh.castShadow = b.cast;
      mesh.receiveShadow = b.receive;
      mesh.frustumCulled = false;
      root.add(mesh);
      added.push(mesh);
      b.meshes.forEach((m) => {
        m.visible = false;
        hidden.push(m);
      });
    });

    return () => {
      added.forEach((m) => {
        root.remove(m);
        m.geometry.dispose();
      });
      hidden.forEach((m) => {
        m.visible = true;
      });
    };
  }, []);

  return <group ref={group}>{children}</group>;
}
