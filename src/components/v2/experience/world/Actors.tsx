"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Person, Handheld, Box, Cyl, PersonRole } from "./primitives";
import { Screen } from "./Screen";
import { CampaignTV } from "./CampaignTV";
import { RoleLabel } from "./RoleLabel";
import { story, weightOf, within, finale } from "./storyState";
import { C } from "./palette";
import { smoothstep } from "../progressStore";
import { useDerivedProgress } from "../progressStore";
import { stageFromT } from "../stages";
import type { WorldLayout } from "./layout";

type V3 = [number, number, number];
type Key = { t: number; p: V3; face?: number };

const tmp = new THREE.Vector3();

function sampleKeys(keys: Key[], t: number, out: THREE.Vector3) {
  if (t <= keys[0].t) return { face: keys[0].face, moving: false, p: out.set(...keys[0].p) };
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (t >= a.t && t <= b.t) {
      const f = smoothstep(0, 1, (t - a.t) / (b.t - a.t));
      out.set(
        a.p[0] + (b.p[0] - a.p[0]) * f,
        a.p[1] + (b.p[1] - a.p[1]) * f,
        a.p[2] + (b.p[2] - a.p[2]) * f,
      );
      const hold = a.p[0] === b.p[0] && a.p[2] === b.p[2];
      return { face: hold ? a.face : b.face, moving: !hold, p: out, dir: hold ? null : b };
    }
  }
  const last = keys[keys.length - 1];
  return { face: last.face, moving: false, p: out.set(...last.p) };
}

function dampAngle(current: number, target: number, lambda: number, dt: number) {
  let d = target - current;
  d = Math.atan2(Math.sin(d), Math.cos(d));
  return current + d * (1 - Math.exp(-lambda * dt));
}

/** A person who walks between timeline keyframes and faces where they go. */
function Walker({
  keys,
  role,
  shirt,
  skin,
  hair,
  children,
  label,
  showLabel,
}: {
  keys: Key[];
  role: PersonRole;
  shirt?: string;
  skin?: number;
  hair?: number;
  children?: React.ReactNode;
  label?: string;
  showLabel?: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const rot = useRef(keys[0].face ?? 0);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const prevX = g.position.x;
    const prevZ = g.position.z;
    const s = sampleKeys(keys, story.t, tmp);
    g.position.copy(s.p);
    const dx = g.position.x - prevX;
    const dz = g.position.z - prevZ;
    const moved = Math.hypot(dx, dz) > 0.0015;
    let target = rot.current;
    if (moved) target = Math.atan2(dx, dz);
    else if (s.face !== undefined) target = s.face;
    rot.current = story.reducedMotion ? target : dampAngle(rot.current, target, 9, Math.min(dt, 0.05));
    g.rotation.y = rot.current;
    if (inner.current) {
      const bob = moved && !story.reducedMotion ? Math.abs(Math.sin(story.time * 11)) * 0.035 : 0;
      inner.current.position.y = bob;
    }
  });

  return (
    <group ref={group} position={keys[0].p}>
      <group ref={inner}>
        <Person position={[0, 0, 0]} role={role} shirt={shirt} skin={skin} hair={hair}>
          {children}
        </Person>
        {label && <RoleLabel text={label} show={!!showLabel} />}
      </group>
    </group>
  );
}

/** Animated glow for handhelds, driven per frame. */
function LivePhone({ getGlow, ...props }: { getGlow: () => number } & React.ComponentProps<typeof Handheld>) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const glow = getGlow();
    const plane = g.children[0]?.children[1] as THREE.Mesh | undefined;
    const mat = plane?.material as THREE.MeshStandardMaterial | undefined;
    if (mat) mat.emissiveIntensity = glow * 0.9;
  });
  return (
    <group ref={ref}>
      <Handheld {...props} />
    </group>
  );
}

/** A green confirmation dot that pops in. */
function Confirm({ position, getScale }: { position: V3; getScale: () => number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const s = getScale();
    const pop = s < 1 ? s * (1 + 0.3 * Math.sin(s * Math.PI)) : 1;
    g.scale.setScalar(Math.max(pop, 0.001));
    g.position.y = position[1] + s * 0.18;
  });
  return (
    <group ref={ref} position={position}>
      <mesh>
        <sphereGeometry args={[0.13, 16, 12]} />
        <meshBasicMaterial color="#2fbf71" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.1]} rotation={[0, 0, -0.75]}>
        <boxGeometry args={[0.12, 0.03, 0.03]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      <mesh position={[-0.03, -0.02, 0.1]} rotation={[0, 0, 0.75]}>
        <boxGeometry args={[0.06, 0.03, 0.03]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
    </group>
  );
}

/** A bank card that travels from the customer's hand to the terminal. */
function Card() {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const f = within(3, 0.22, 0.42);
    const show = weightOf(3);
    g.position.set(-2.0 + 0.4 * f, 1.15 + 0.2 * Math.sin(f * Math.PI), 2.0 - 0.5 * f);
    g.rotation.set(-0.3 - 0.9 * f, 0, 0.1);
    g.scale.setScalar(Math.max(show, 0.001));
  });
  return (
    <group ref={ref}>
      <mesh castShadow>
        <boxGeometry args={[0.24, 0.16, 0.012]} />
        <meshStandardMaterial color={C.navy} roughness={0.5} />
      </mesh>
      <mesh position={[-0.06, 0.03, 0.007]}>
        <planeGeometry args={[0.07, 0.05]} />
        <meshBasicMaterial color={C.yellow} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Subtle "working" sway for stationary staff when their stage is active. */
function Busy({
  position,
  rotation,
  getActivity,
  children,
}: {
  position: V3;
  rotation: number;
  getActivity: () => number;
  children: React.ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const a = story.reducedMotion ? 0 : getActivity();
    g.rotation.z = Math.sin(story.time * 4.2 + position[0]) * 0.04 * a;
    g.position.y = position[1] + Math.abs(Math.sin(story.time * 4.2 + position[2])) * 0.03 * a;
  });
  return (
    <group ref={ref} position={position} rotation={[0, rotation, 0]}>
      {children}
    </group>
  );
}

export function Actors({ world }: { world: WorldLayout }) {
  const own = world.owner;
  const showRoles = useDerivedProgress((t) => stageFromT(t) === 4);

  return (
    <group>
      {/* ---- Customer A: arrives, browses, orders, pays, sits ---- */}
      <Walker
        role="customer"
        shirt={C.shirt[1]}
        skin={2}
        hair={1}
        label="Customer"
        showLabel={showRoles}
        keys={[
          { t: 0, p: [-6.2, 0, 12.4], face: Math.PI },
          { t: 1.02, p: [-6.2, 0, 12.4], face: Math.PI },
          { t: 1.26, p: [-6.2, 0, 8.4] },
          { t: 1.4, p: [-6.5, 0, 6.3] },
          { t: 1.52, p: [-7.1, 0, 5.1], face: Math.PI },
          { t: 1.7, p: [-7.1, 0, 5.1], face: Math.PI },
          { t: 1.9, p: [-3.2, 0, 2.5], face: Math.PI },
          { t: 4.05, p: [-3.2, 0, 2.5], face: Math.PI },
          { t: 4.2, p: [-1.8, 0, 2.4], face: Math.PI },
          { t: 5.2, p: [-1.8, 0, 2.4], face: Math.PI },
          { t: 5.6, p: [1.2, 0, 5.6], face: Math.PI / 2 },
        ]}
      />
      <Card />
      {/* ---- Customer B: orders at the kiosk ---- */}
      <Busy position={[-7.6, 0, 5.2]} rotation={Math.PI} getActivity={() => within(0, 0.45, 0.6) * (1 - within(0, 0.85, 1))}>
        <Person position={[0, 0, 0]} role="customer" shirt={C.shirt[4]} skin={0} hair={3} />
      </Busy>
      {/* ---- Customer C (seated at a table) orders & pays on a phone ---- */}
      <group position={[3.0, 0.22, 3.5]}>
        <LivePhone
          position={[0.3, 1.0, 0.3]}
          getGlow={() =>
            Math.max(
              within(0, 0.3, 0.42) * (1 - within(0, 0.8, 0.95)),
              within(3, 0.5, 0.62) * (1 - within(3, 0.95, 1)),
              finale() * 0.5,
            )
          }
        />
      </group>
      <Confirm position={[3.3, 1.45, 3.9]} getScale={() => within(3, 0.68, 0.8) * (1 - within(4, 0.2, 0.4))} />

      {/* ---- Cashier at the POS ---- */}
      <Busy position={[-3.0, 0, -0.1]} rotation={0} getActivity={() => Math.max(within(0, 0.78, 0.9), weightOf(1), weightOf(3) * 0.6)}>
        <Person position={[0, 0, 0]} role="cashier" skin={1} hair={0}>
          <RoleLabel text="Cashier" show={showRoles} />
        </Person>
      </Busy>
      {/* POS terminal: cashier-facing and customer-facing screens */}
      <Box size={[0.26, 0.06, 0.22]} position={[-3.0, 1.13, 0.95]} color={C.ink} />
      <Cyl r={0.04} h={0.3} position={[-3.0, 1.3, 0.95]} color={C.ink} />
      <Screen
        position={[-3.0, 1.52, 0.9]}
        rotation={[0.3, Math.PI, 0]}
        w={0.56}
        h={0.38}
        bars={4}
        getActive={() => Math.max(within(0, 0.8, 0.95), weightOf(1), weightOf(3), weightOf(4) * 0.8, finale())}
      />
      <Screen
        position={[-3.0, 1.5, 1.0]}
        rotation={[-0.3, 0, 0]}
        w={0.42}
        h={0.3}
        bars={3}
        getActive={() => Math.max(within(0, 0.8, 0.95), weightOf(1) * 0.8, weightOf(3), finale())}
      />
      {/* card terminal on the counter */}
      <group position={[-1.6, 1.1, 1.45]} rotation={[0, 0.2, 0]}>
        <Box size={[0.2, 0.08, 0.3]} position={[0, 0.04, 0]} color={C.ink} />
        <Screen
          position={[0, 0.14, -0.03]}
          rotation={[-0.55, 0, 0]}
          w={0.15}
          h={0.12}
          bars={2}
          getActive={() => Math.max(weightOf(3), finale())}
        />
      </group>
      <Confirm position={[-1.6, 1.5, 1.5]} getScale={() => within(3, 0.45, 0.55) * (1 - within(4, 0.2, 0.4))} />
      {/* kiosk screen */}
      <Screen
        position={[-7.6, 1.15, 4.56]}
        w={0.38}
        h={0.6}
        bars={4}
        getActive={() => Math.max(within(0, 0.5, 0.65), finale())}
      />

      {/* ---- Waiter with a handheld ---- */}
      <Walker
        role="waiter"
        skin={3}
        hair={2}
        label="Waiter"
        showLabel={showRoles}
        keys={[
          { t: 0, p: [-1.0, 0, -1.2], face: -Math.PI / 2 },
          { t: 2.45, p: [-1.0, 0, -1.2], face: -Math.PI / 2 },
          { t: 2.75, p: [3.7, 0, 2.7], face: -0.35 },
          { t: 3.65, p: [3.7, 0, 2.7], face: -0.35 },
          { t: 3.95, p: [-1.4, 0, -1.7], face: Math.PI },
          { t: 4.15, p: [-1.4, 0, -1.7], face: Math.PI },
          { t: 4.5, p: [3.7, 0, 2.7], face: -0.35 },
        ]}
      >
        <LivePhone
          position={[0.3, 1.02, 0.3]}
          getGlow={() => Math.max(within(1, 0.45, 0.6), weightOf(4) * 0.7, finale() * 0.6)}
        />
        <Plate />
      </Walker>

      {/* ---- Kitchen team ---- */}
      <Busy position={[-6.3, 0, -5.5]} rotation={Math.PI} getActivity={() => Math.max(weightOf(2), weightOf(4) * 0.5, finale() * 0.4)}>
        <Person position={[0, 0, 0]} role="chef" skin={1} hair={0}>
          <RoleLabel text="Chef" show={showRoles} y={2.1} />
        </Person>
      </Busy>
      <Busy position={[-4.0, 0, -3.6]} rotation={Math.PI} getActivity={() => Math.max(within(2, 0.5, 0.7), weightOf(4) * 0.5, finale() * 0.4)}>
        <Person position={[0, 0, 0]} role="chef" skin={4} hair={1}>
          <RoleLabel text="Kitchen staff" show={showRoles} y={2.1} />
        </Person>
      </Busy>
      <Busy position={[-8.2, 0, -3.6]} rotation={Math.PI} getActivity={() => Math.max(weightOf(2) * 0.6, finale() * 0.4)}>
        <Person position={[0, 0, 0]} role="chef" skin={2} hair={2} />
      </Busy>
      {/* kitchen display on the pass */}
      <Cyl r={0.035} h={0.5} position={[-4.6, 1.45, -2.45]} color={C.ink} />
      <Screen
        position={[-4.6, 1.92, -2.45]}
        rotation={[-0.12, 0, 0]}
        w={0.9}
        h={0.5}
        bars={4}
        dark
        getActive={() => Math.max(within(1, 0.85, 1) * 0.5, weightOf(2), weightOf(4) * 0.7, finale())}
      />
      {/* plated dish appears on the pass as the kitchen finishes */}
      <Dish />

      {/* ---- Manager ---- */}
      <Walker
        role="manager"
        skin={0}
        hair={4}
        label="Manager"
        showLabel={showRoles}
        keys={[
          { t: 0, p: [2.8, 0, -2.8], face: Math.PI },
          { t: 5.3, p: [2.8, 0, -2.8], face: Math.PI },
          { t: 5.6, p: [0.6, 0, -0.9], face: -Math.PI / 2 },
          { t: 5.85, p: [0.6, 0, -0.9], face: -Math.PI / 2 },
          { t: 6.2, p: [2.8, 0, -2.8], face: Math.PI },
        ]}
      >
        <LivePhone
          position={[0.28, 1.0, 0.3]}
          size={[0.2, 0.26, 0.02]}
          getGlow={() => Math.max(weightOf(4), finale() * 0.6)}
        />
      </Walker>
      {/* manager tablet + staff board */}
      <Screen
        position={[2.8, 1.3, -3.4]}
        rotation={[-0.5, 0, 0]}
        w={0.46}
        h={0.32}
        bars={3}
        getActive={() => Math.max(weightOf(4), finale())}
      />
      <Screen
        position={[3.5, 1.95, -5.1]}
        w={1.0}
        h={0.62}
        bars={5}
        getActive={() => Math.max(weightOf(4), finale())}
      />

      {/* ---- Owner at the desk ---- */}
      <group position={own.seat}>
        <Person position={[0, 0, 0]} role="owner" rotation={Math.PI} seated skin={3} hair={3}>
          <RoleLabel text="Owner" show={showRoles} />
        </Person>
      </group>
      {/* laptop */}
      <Box size={[0.5, 0.025, 0.34]} position={[own.laptop[0], own.desk[1] + 0.06, own.laptop[2] + 0.15]} color={C.steelDark} roughness={0.4} metalness={0.4} />
      <Screen
        position={own.laptop}
        rotation={[-0.25, 0, 0]}
        w={0.48}
        h={0.3}
        chart
        getActive={() => Math.max(weightOf(5), finale())}
      />
      {/* wall TV: the marketing screen, where step 07 sets up an offer */}
      <CampaignTV
        position={own.dashboard}
        getActive={() => Math.max(within(5, 0.7, 0.95) * 0.45, weightOf(6), finale())}
        getStep={() => {
          const a = within(6, 0.34, 0.92);
          return a <= 0 ? 0 : a < 0.28 ? 1 : a < 0.52 ? 2 : a < 0.8 ? 3 : 4;
        }}
      />
    </group>
  );
}

/** Plate carried by the waiter after collecting from the pass. */
function Plate() {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const show = story.t > 4.08 && story.t < 4.62 ? 1 : 0;
    g.scale.setScalar(Math.max(show, 0.001));
  });
  return (
    <group ref={ref} position={[-0.3, 1.05, 0.3]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.17, 0.17, 0.03, 18]} />
        <meshStandardMaterial color={C.white} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <sphereGeometry args={[0.08, 12, 10]} />
        <meshStandardMaterial color="#d9803f" roughness={0.9} />
      </mesh>
    </group>
  );
}

/** A finished dish that appears on the pass at the end of the kitchen stage. */
function Dish() {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const s = within(2, 0.7, 0.85) * (story.t > 4.1 ? 0 : 1);
    g.scale.setScalar(Math.max(s, 0.001));
  });
  return (
    <group ref={ref} position={[-1.6, 1.22, -2.6]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.2, 0.2, 0.03, 18]} />
        <meshStandardMaterial color={C.white} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <sphereGeometry args={[0.1, 12, 10]} />
        <meshStandardMaterial color="#d9803f" roughness={0.9} />
      </mesh>
      <mesh position={[0.08, 0.04, 0.06]}>
        <sphereGeometry args={[0.05, 10, 8]} />
        <meshStandardMaterial color={C.green} roughness={0.9} />
      </mesh>
    </group>
  );
}
