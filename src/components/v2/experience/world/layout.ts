import * as THREE from "three";

export type V3 = [number, number, number];

export type Zone = { center: V3; r: number };
export type CameraKey = { pos: V3; target: V3; fov: number };

/** The world: a café, a street, and the owner's office across the road. */
export type WorldLayout = {
  zones: Record<"entrance" | "counter" | "dining" | "kitchen" | "payments" | "manager" | "office", Zone>;
  hub: V3;
  /** Pathway corner points in story order, tagged by the stage that reveals them. */
  path: { p: V3; stage: number }[];
  /** Camera keyframes: index 0 is the hero, 1..7 the stages, 8 the finale. */
  cameras: CameraKey[];
  /** Owner's desk position and facing, and the wall dashboard. */
  owner: { seat: V3; desk: V3; laptop: V3; dashboard: V3 };
};

const SHARED_ZONES = {
  entrance: { center: [-6, 0, 7.2] as V3, r: 2.6 },
  counter: { center: [-3.5, 0, 1.2] as V3, r: 3.2 },
  dining: { center: [4.5, 0, 3] as V3, r: 3.6 },
  kitchen: { center: [-5, 0, -4.4] as V3, r: 3.4 },
  payments: { center: [-1.2, 0, 1.6] as V3, r: 2 },
  manager: { center: [2.8, 0, -3.2] as V3, r: 2.2 },
};

const STAGE_CAMERAS: CameraKey[] = [
  { pos: [21, 22.4, 41], target: [-7, 0.4, 7], fov: 30 }, // hero overview (building sits right of the copy)
  { pos: [7.7, 12.2, 25.3], target: [-7.2, 0.4, 7.4], fov: 30 }, // 01 customer
  { pos: [10.8, 12.5, 19.8], target: [-2.2, 0.6, 3.4], fov: 30 }, // 02 front of house
  { pos: [6.3, 13.3, 13.9], target: [-6.8, 0.6, -1.8], fov: 30 }, // 03 kitchen
  { pos: [10.5, 12.4, 22.2], target: [-0.8, 0.7, 4.4], fov: 30 }, // 04 payments
  { pos: [15.8, 13.7, 19.6], target: [-1, 0.6, 1.6], fov: 32 }, // 05 team
];

/** Owner's office across the street. */
export const OFFICE = { x: 27, z: 0 };

export const WORLD: WorldLayout = {
  zones: { ...SHARED_ZONES, office: { center: [OFFICE.x, 0, OFFICE.z], r: 3.4 } },
  hub: [13, 7.4, -1],
  path: [
    // 01 customer: street → entrance → kiosk → counter (orthogonal legs)
    { p: [-6.2, 0.3, 12.5], stage: 0 },
    { p: [-6.2, 0.3, 4.8], stage: 0 },
    { p: [-3.2, 0.3, 4.8], stage: 0 },
    { p: [-3.2, 0.3, 2.4], stage: 0 },
    // 02 front of house: POS → cashier → waiter at the pass end
    { p: [-3.0, 1.4, 1.0], stage: 1 },
    { p: [-3.0, 1.4, -0.4], stage: 1 },
    { p: [-1.6, 1.4, -0.4], stage: 1 },
    { p: [-1.6, 1.4, -1.8], stage: 1 },
    // 03 kitchen: pass → display → chef → plating → pass end
    { p: [-1.6, 1.5, -2.6], stage: 2 },
    { p: [-4.6, 1.8, -2.6], stage: 2 },
    { p: [-7.0, 1.5, -2.6], stage: 2 },
    { p: [-7.0, 1.5, -5.0], stage: 2 },
    { p: [-4.0, 1.5, -5.0], stage: 2 },
    { p: [-4.0, 1.5, -3.6], stage: 2 },
    { p: [-1.4, 1.5, -3.6], stage: 2 },
    { p: [-1.4, 1.5, -2.6], stage: 2 },
    // 04 payments: card terminal → table phone
    { p: [-1.4, 1.4, 1.3], stage: 3 },
    { p: [-1.4, 1.4, 3.5], stage: 3 },
    { p: [3.0, 1.4, 3.5], stage: 3 },
    // 05 team: manager station
    { p: [3.0, 1.4, -3.2], stage: 4 },
    // 06 owner: out of the café, across the street, into the office
    { p: [10.6, 1.4, -3.2], stage: 5 },
    { p: [12.5, 0.3, -3.2], stage: 5 },
    { p: [12.5, 0.3, 0.6], stage: 5 },
    { p: [OFFICE.x - 1, 0.3, 0.6], stage: 5 },
    { p: [OFFICE.x - 1, 1.4, 0.6], stage: 5 },
    { p: [OFFICE.x, 1.4, 0.0], stage: 5 },
    // 07 marketing: from the owner's desk to the wall screen's lower corner, clear of its picture
    { p: [OFFICE.x - 0.92, 1.4, 0.0], stage: 6 },
    { p: [OFFICE.x - 0.78, 1.5, -3.36], stage: 6 },
    // finale: one straight line from the screen to the hub
    { p: [13, 7.4, -1], stage: 7 },
  ],
  cameras: [
    // Hero pulled back ~12% and shifted right so the copy has clear space on the left.
    { pos: [22.5, 25, 46.7], target: [-8.9, 0.4, 8.6], fov: 30 },
    ...STAGE_CAMERAS.slice(1),
    { pos: [36, 13.5, 14], target: [OFFICE.x - 2, 1.0, 0.2], fov: 30 }, // 06 owner across the street
    { pos: [28.7, 2.7, 1.4], target: [26.2, 1.85, -3.3], fov: 30 }, // 07 marketing: close on the wall screen
    { pos: [38, 28, 44], target: [10, 1.8, 0], fov: 32 }, // finale (both buildings)
  ],
  owner: {
    seat: [OFFICE.x, 0.22, 0.9],
    desk: [OFFICE.x, 0.78, 0.0],
    laptop: [OFFICE.x, 1.02, -0.2],
    dashboard: [OFFICE.x, 2.05, -3.4],
  },
};

/** Straight legs with rounded corners. */
function orthoCurve(points: THREE.Vector3[], radius = 0.7) {
  const path = new THREE.CurvePath<THREE.Vector3>();
  let cursor = points[0].clone();
  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1];
    const corner = points[i];
    const next = points[i + 1];
    const inDir = corner.clone().sub(prev);
    const outDir = next.clone().sub(corner);
    const r = Math.min(radius, inDir.length() / 2, outDir.length() / 2);
    const a = corner.clone().sub(inDir.clone().normalize().multiplyScalar(r));
    const b = corner.clone().add(outDir.clone().normalize().multiplyScalar(r));
    if (a.distanceTo(cursor) > 1e-4) path.add(new THREE.LineCurve3(cursor, a));
    path.add(new THREE.QuadraticBezierCurve3(a, corner.clone(), b));
    cursor = b;
  }
  path.add(new THREE.LineCurve3(cursor, points[points.length - 1].clone()));
  return path;
}

export function buildPath(world: WorldLayout) {
  const pts = world.path.map(({ p }) => new THREE.Vector3(...p));
  const curve: THREE.Curve<THREE.Vector3> = orthoCurve(pts);
  // Arc-length fraction at the last corner of each stage (straight-leg estimate).
  let acc = 0;
  const cum: number[] = [0];
  for (let i = 1; i < pts.length; i++) {
    acc += pts[i].distanceTo(pts[i - 1]);
    cum.push(acc);
  }
  const stageEnd: number[] = [];
  for (let s = 0; s < 8; s++) {
    let last = 0;
    world.path.forEach((w, i) => {
      if (w.stage === s) last = i;
    });
    stageEnd[s] = cum[last] / acc;
  }
  stageEnd[7] = 1;
  // The last stage is a short hop to the wall screen, where the straight-leg estimate
  // falls noticeably short of the rounded curve; find its end point on the curve itself.
  const screenEnd = new THREE.Vector3(...world.path.filter((w) => w.stage === 6).at(-1)!.p);
  const N = 4000;
  let best = 0;
  let bestD = Infinity;
  for (let i = 0; i <= N; i++) {
    const d = curve.getPointAt(i / N).distanceToSquared(screenEnd);
    if (d < bestD) {
      bestD = d;
      best = i / N;
    }
  }
  stageEnd[6] = best;
  return { curve, stageEnd };
}
