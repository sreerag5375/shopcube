"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";
import { Building } from "./Building";
import { Actors } from "./Actors";
import { Pathway } from "./Pathway";
import { Highlights } from "./Highlights";
import { DetailContext } from "./detail";
import { getWorld, type CameraKey, type V3 } from "./layout";
import { story, updateStory } from "./storyState";
import { progressStore, smoothstep } from "../progressStore";
import { TOTAL_UNITS } from "../stages";

export type Mood = "day" | "dusk";

export type SceneConfig = {
  /** Larger world: street, parked cars and the owner's office across the road. */
  extended?: boolean;
  /** Narrow dotted connector instead of the solid tube. */
  dotted?: boolean;
  /** Orange floor rings under the active zone. */
  rings?: boolean;
  /** Pulses travel along the revealed path while the story plays. */
  flow?: boolean;
  mood?: Mood;
};

const _pos = new THREE.Vector3();
const _target = new THREE.Vector3();
const _look = new THREE.Vector3();

function CameraRig({
  reducedMotion,
  flow,
  cameras,
}: {
  reducedMotion: boolean;
  flow: boolean;
  cameras: CameraKey[];
}) {
  const size = useThree((s) => s.size);
  const look = useRef(new THREE.Vector3(...cameras[0].target));
  const initialised = useRef(false);

  useFrame((state, delta) => {
    const camera = state.camera;
    const dt = Math.min(delta, 0.05);
    const t = progressStore.get().t;
    story.reducedMotion = reducedMotion;
    story.flow = flow;
    updateStory(t, state.clock.elapsedTime);

    // Unit k (hero = 0, stage i = i + 1) opens by travelling from key k-1 to key k,
    // then holds that framing for the rest of the unit.
    const maxKey = cameras.length - 1;
    const k = Math.max(0, Math.min(maxKey, Math.floor(t)));
    const ff = smoothstep(0, 1, Math.min(1, Math.max(0, (t - k) / 0.6)));
    const aspect = size.width / size.height;
    const narrow = aspect < 0.9;
    const keyAt = (i: number) => {
      if (i !== 0) return cameras[i];
      // Narrow screens: hero copy sits above the world, so centre the building and look
      // slightly above it to push it into the lower half of the viewport.
      if (narrow) return { pos: [23, 19, 26] as V3, target: [0.5, 4.2, 1] as V3, fov: 34 };
      return cameras[0];
    };
    const a = keyAt(Math.max(0, k - 1));
    const b = keyAt(k);

    _target.set(
      a.target[0] + (b.target[0] - a.target[0]) * ff,
      a.target[1] + (b.target[1] - a.target[1]) * ff,
      a.target[2] + (b.target[2] - a.target[2]) * ff,
    );
    _pos.set(
      a.pos[0] + (b.pos[0] - a.pos[0]) * ff,
      a.pos[1] + (b.pos[1] - a.pos[1]) * ff,
      a.pos[2] + (b.pos[2] - a.pos[2]) * ff,
    );
    // Pull the camera back on narrow viewports so the scene still fits.
    const zoomOut = aspect < 0.75 ? 1.5 : aspect < 1.1 ? 1.3 : aspect < 1.5 ? 1.1 : 1;
    _pos.sub(_target).multiplyScalar(zoomOut).add(_target);

    if (!reducedMotion) {
      // Gentle cinematic drift
      const tm = state.clock.elapsedTime;
      _pos.x += Math.sin(tm * 0.35) * 0.12;
      _pos.y += Math.sin(tm * 0.27) * 0.08;
    }

    const fov = a.fov + (b.fov - a.fov) * ff;
    const cam = camera as THREE.PerspectiveCamera;

    if (!initialised.current || reducedMotion) {
      camera.position.copy(_pos);
      look.current.copy(_target);
      initialised.current = true;
    } else {
      const lambda = 3.2;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, _pos.x, lambda, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _pos.y, lambda, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _pos.z, lambda, dt);
      look.current.x = THREE.MathUtils.damp(look.current.x, _target.x, lambda, dt);
      look.current.y = THREE.MathUtils.damp(look.current.y, _target.y, lambda, dt);
      look.current.z = THREE.MathUtils.damp(look.current.z, _target.z, lambda, dt);
    }
    _look.copy(look.current);
    camera.lookAt(_look);
    if (Math.abs(cam.fov - fov) > 0.01) {
      cam.fov = THREE.MathUtils.damp(cam.fov, fov, 3, dt);
      cam.updateProjectionMatrix();
    }
  }, -10);

  return null;
}

function Lights({ mood, wide }: { mood: Mood; wide: boolean }) {
  const dusk = mood === "dusk";
  const ext = wide ? 44 : 26;
  return (
    <>
      <ambientLight intensity={dusk ? 0.42 : 0.5} color={dusk ? "#e4e6ff" : "#fff3e2"} />
      <hemisphereLight args={dusk ? ["#c9d2f2", "#e0b98f", 0.7] : ["#dfe9f3", "#d6c3a2", 0.65]} />
      <directionalLight
        position={dusk ? [22, 12, 6] : [14, 24, 12]}
        intensity={dusk ? 2.4 : 2.1}
        color={dusk ? "#ffcf9a" : "#fff1da"}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-ext}
        shadow-camera-right={ext}
        shadow-camera-top={ext}
        shadow-camera-bottom={-ext}
        shadow-camera-near={1}
        shadow-camera-far={110}
        shadow-bias={-0.0003}
        shadow-normalBias={0.04}
      />
      <directionalLight
        position={[-12, 10, -8]}
        intensity={dusk ? 0.7 : 0.45}
        color={dusk ? "#9fb4ff" : "#bcd4ff"}
      />
    </>
  );
}

export function Scene({
  active,
  reducedMotion,
  extended = false,
  dotted = false,
  rings = true,
  flow = false,
  mood = "day",
}: {
  active: boolean;
  reducedMotion: boolean;
} & SceneConfig) {
  const dusk = mood === "dusk";
  const world = getWorld(extended);
  const cameras = world.cameras;
  return (
    <Canvas
      shadows
      dpr={[1, 1.6]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: 30, near: 1, far: extended ? 260 : 220, position: cameras[0].pos }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
      }}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden
    >
      <fog attach="fog" args={[dusk ? "#efe3d8" : "#f4f1ec", extended ? 60 : 44, extended ? 125 : 92]} />
      <CameraRig reducedMotion={reducedMotion} flow={flow} cameras={cameras} />
      <Lights mood={mood} wide={extended} />
      <DetailContext.Provider value={extended}>
        <Building extended={extended} />
      <Highlights world={world} rings={rings} />
        <Actors world={world} />
      </DetailContext.Provider>
      <Pathway world={world} dotted={dotted} />
    </Canvas>
  );
}
// Exported for the loading UI to size the scroll track consistently.
export const SCENE_UNITS = TOTAL_UNITS;
