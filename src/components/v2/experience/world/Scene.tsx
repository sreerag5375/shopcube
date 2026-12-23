"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor, SoftShadows } from "@react-three/drei";
import { EffectComposer, N8AO, Bloom, Vignette, SMAA } from "@react-three/postprocessing";
import * as THREE from "three";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Building } from "./Building";
import { Actors } from "./Actors";
import { Pathway } from "./Pathway";
import { Highlights } from "./Highlights";
import { WORLD, type CameraKey, type V3 } from "./layout";
import { story, updateStory } from "./storyState";
import { progressStore, smoothstep } from "../progressStore";
import { TOTAL_UNITS } from "../stages";

export type Mood = "day" | "dusk";

/**
 * Rendering quality tiers. The scene starts in the middle; the performance
 * monitor steps it up once on a high-refresh display with headroom, and down as often
 * as needed, so the hero stays smooth on laptops with small GPUs without
 * losing detail on machines that can afford it. Tiers 1 and 2 share the same
 * shadow filter so moving between them never recompiles the materials.
 */
export type Tier = 0 | 1 | 2;
const TIERS = {
  2: { dpr: 1.5, ao: "medium", pcss: 8 },
  1: { dpr: 1.25, ao: "performance", pcss: 8 },
  0: { dpr: 1, ao: null, pcss: 0 },
} as const;

export type SceneConfig = {
  mood?: Mood;
};

const _pos = new THREE.Vector3();
const _target = new THREE.Vector3();
const _look = new THREE.Vector3();

function CameraRig({ reducedMotion, cameras }: { reducedMotion: boolean; cameras: CameraKey[] }) {
  const size = useThree((s) => s.size);
  const look = useRef(new THREE.Vector3(...cameras[0].target));
  const initialised = useRef(false);

  useFrame((state, delta) => {
    const camera = state.camera;
    const dt = Math.min(delta, 0.05);
    const t = progressStore.get().t;
    story.reducedMotion = reducedMotion;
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

/**
 * The sky behind the world, drawn inside the canvas so post-processing has an
 * opaque frame to work on. Matches the page's backdrop: a cool blue overhead
 * fading to warm cream at the horizon and the page's near-white below it.
 */
function SkyDome({ mood }: { mood: Mood }) {
  const dusk = mood === "dusk";
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        toneMapped: false,
        uniforms: {
          top: { value: new THREE.Color(dusk ? "#c9c6e4" : "#cfe0f1") },
          horizon: { value: new THREE.Color(dusk ? "#efe3d8" : "#f4f1ec") },
          ground: { value: new THREE.Color("#fafafa") },
        },
        vertexShader: `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: `
          uniform vec3 top; uniform vec3 horizon; uniform vec3 ground;
          varying vec3 vDir;
          void main() {
            float y = vDir.y;
            vec3 c = y > 0.0
              ? mix(horizon, top, pow(smoothstep(0.0, 0.55, y), 0.8))
              : mix(horizon, ground, smoothstep(0.0, 0.25, -y));
            gl_FragColor = vec4(c, 1.0);
          }`,
      }),
    [dusk],
  );
  return (
    <mesh material={material} renderOrder={-100} frustumCulled={false}>
      <sphereGeometry args={[200, 32, 16]} />
    </mesh>
  );
}

/**
 * Image-based lighting from a few soft light panels: a wide sky, a warm sun in
 * the direction of the shadow light, a cool fill and a warm bounce from below.
 * It gives every material real reflections and soft ambient shading.
 */
function Studio({ mood }: { mood: Mood }) {
  const dusk = mood === "dusk";
  return (
    <Environment frames={1} resolution={256} environmentIntensity={dusk ? 0.55 : 0.7}>
      <Lightformer form="rect" intensity={1.6} color={dusk ? "#d8d4f0" : "#dde9f6"} position={[0, 18, 0]} rotation-x={Math.PI / 2} scale={[40, 40, 1]} />
      <Lightformer form="circle" intensity={dusk ? 5 : 4} color={dusk ? "#ffc58a" : "#fff0d0"} position={[14, 20, 12]} target={[0, 0, 0]} scale={5} />
      <Lightformer form="rect" intensity={0.8} color="#bcd4ff" position={[-16, 8, -10]} target={[0, 0, 0]} scale={[14, 10, 1]} />
      <Lightformer form="rect" intensity={0.5} color={dusk ? "#c9a07a" : "#d9c5a8"} position={[0, -6, 0]} rotation-x={-Math.PI / 2} scale={[40, 40, 1]} />
    </Environment>
  );
}

/** Ambient occlusion, a gentle glow on screens and lamps, a soft vignette and anti-aliasing. */
function AO({ quality }: { quality: "medium" | "performance" }) {
  const ref = useRef<{ configuration: { transparencyAware: boolean } } | null>(null);
  useEffect(() => {
    // Glass and the path's glowing dots are transparent. Letting N8AO treat them as
    // opaque skips two extra scene renders a frame, and the shading is still right:
    // window frames shade their glass, and the dots are too small to notice.
    if (ref.current) ref.current.configuration.transparencyAware = false;
  }, []);
  return <N8AO ref={ref as never} aoRadius={0.9} distanceFalloff={0.55} intensity={2.6} quality={quality} halfRes depthAwareUpsampling />;
}

function Post({ tier }: { tier: Tier }) {
  const ao = TIERS[tier].ao;
  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      {ao ? <AO quality={ao} /> : <></>}
      <Bloom luminanceThreshold={0.86} luminanceSmoothing={0.2} intensity={0.32} mipmapBlur radius={0.6} />
      <Vignette offset={0.32} darkness={0.42} />
      <SMAA />
    </EffectComposer>
  );
}

function Lights({ mood, tier }: { mood: Mood; tier: Tier }) {
  const dusk = mood === "dusk";
  const ext = 44;
  const pcss = TIERS[tier].pcss;
  return (
    <>
      {pcss > 0 && <SoftShadows size={18} samples={pcss} focus={0.6} />}
      <ambientLight intensity={dusk ? 0.18 : 0.2} color={dusk ? "#e4e6ff" : "#fff3e2"} />
      <hemisphereLight args={dusk ? ["#c9d2f2", "#e0b98f", 0.35] : ["#dfe9f3", "#d6c3a2", 0.3]} />
      <directionalLight
        position={dusk ? [22, 12, 6] : [14, 24, 12]}
        intensity={dusk ? 2.6 : 2.4}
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
        intensity={dusk ? 0.5 : 0.3}
        color={dusk ? "#9fb4ff" : "#bcd4ff"}
      />
    </>
  );
}

export function Scene({
  active,
  reducedMotion,
  mood = "day",
}: {
  active: boolean;
  reducedMotion: boolean;
} & SceneConfig) {
  const dusk = mood === "dusk";
  const world = WORLD;
  const cameras = world.cameras;
  const [tier, setTier] = useState<Tier>(1);
  // One climb at most, and none after a drop, so the tier settles instead of flapping.
  const settled = useRef(false);
  const stepDown = useCallback(() => {
    settled.current = true;
    setTier((t) => Math.max(0, t - 1) as Tier);
  }, []);
  const stepUp = useCallback(() => {
    if (settled.current) return;
    settled.current = true;
    setTier((t) => Math.min(2, t + 1) as Tier);
  }, []);
  return (
    <Canvas
      shadows
      dpr={[1, TIERS[tier].dpr]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: false, alpha: false, powerPreference: "high-performance", stencil: false }}
      camera={{ fov: 30, near: 1, far: 260, position: cameras[0].pos }}
      onCreated={({ gl, scene }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.0;
        scene.background = new THREE.Color(dusk ? "#efe3d8" : "#f4f1ec");
      }}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden
    >
      <fog attach="fog" args={[dusk ? "#efe3d8" : "#f4f1ec", 60, 125]} />
      <SkyDome mood={mood} />
      <Studio mood={mood} />
      <CameraRig reducedMotion={reducedMotion} cameras={cameras} />
      <Lights mood={mood} tier={tier} />
      <Building />
      <Highlights world={world} />
      <Actors world={world} />
      <Pathway world={world} />
      <Post tier={tier} />
      {active && (
        <PerformanceMonitor
          ms={200}
          iterations={5}
          threshold={0.7}
          // A 60 Hz display cannot show whether there is headroom beyond 60 fps,
          // so only high-refresh machines are allowed to climb.
          bounds={(hz) => (hz > 100 ? [55, 100] : [42, Infinity])}
          onDecline={stepDown}
          onIncline={stepUp}
        />
      )}
    </Canvas>
  );
}
// Exported for the loading UI to size the scroll track consistently.
export const SCENE_UNITS = TOTAL_UNITS;
