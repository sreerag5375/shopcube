import * as THREE from "three";

export type V3 = [number, number, number];

export type Zone = { center: V3; r: number };
export type CameraKey = { pos: V3; target: V3; fov: number };

/**
 * Two world layouts share the same café:
 *  - compact  (variant 01): the owner's office is a room inside the café.
 *  - extended (variant 02): the owner works from a separate office across the
 *    street, so the story travels out of the café and the final view shows both.
 */
export type WorldLayout = {
  extended: boolean;
  zones: Record<"entrance" | "counter" | "dining" | "kitchen" | "payments" | "manager" | "office", Zone>;
  hub: V3;
  /** Pathway corner points in story order, tagged by the stage that reveals them. */
  path: { p: V3; stage: number }[];
  /** Camera keyframes: index 0 is the hero, 1..7 the stages, 8 the final hold. */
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

export const COMPACT: WorldLayout = {
  extended: false,
  zones: { ...SHARED_ZONES, office: { center: [7.4, 0, -4.6], r: 2.6 } },
  hub: [0.5, 6.2, -1],
  path: [
    { p: [-6.2, 0.35, 11.5], stage: 0 },
    { p: [-6.2, 0.35, 8.6], stage: 0 },
    { p: [-6.5, 0.35, 6.3], stage: 0 },
    { p: [-7.0, 0.35, 4.8], stage: 0 },
    { p: [-5.0, 0.35, 3.2], stage: 0 },
    { p: [-3.2, 0.35, 2.4], stage: 0 },
    { p: [-3.0, 1.45, 1.0], stage: 1 },
    { p: [-2.7, 1.4, -0.4], stage: 1 },
    { p: [-1.8, 1.4, -1.6], stage: 1 },
    { p: [-3.2, 1.6, -2.5], stage: 2 },
    { p: [-4.6, 1.9, -2.7], stage: 2 },
    { p: [-6.4, 1.6, -4.6], stage: 2 },
    { p: [-4.0, 1.6, -5.0], stage: 2 },
    { p: [-1.4, 1.5, -2.6], stage: 2 },
    { p: [-0.8, 1.5, -0.6], stage: 3 },
    { p: [-1.4, 1.45, 1.2], stage: 3 },
    { p: [0.8, 1.45, 3.4], stage: 3 },
    { p: [3.0, 1.45, 3.6], stage: 3 },
    { p: [3.6, 1.45, 0.6], stage: 4 },
    { p: [2.8, 1.6, -3.2], stage: 4 },
    { p: [5.2, 1.6, -4.2], stage: 5 },
    { p: [7.4, 1.6, -4.6], stage: 5 },
    { p: [7.6, 2.2, -6.3], stage: 5 },
    { p: [6.2, 3.8, -5.2], stage: 6 },
    { p: [3.0, 5.6, -3.0], stage: 6 },
    { p: [0.5, 6.2, -1], stage: 6 },
  ],
  cameras: [
    ...STAGE_CAMERAS,
    { pos: [16.4, 12.7, 11.8], target: [4.8, 0.9, -2.6], fov: 30 }, // 06 owner (in-café office)
    { pos: [23, 18.5, 26.5], target: [0.5, 1.6, 0], fov: 30 }, // 07 ecosystem
    { pos: [25, 20.5, 29], target: [0.5, 2, 0], fov: 30 }, // final hold
  ],
  owner: { seat: [7.4, 0.22, -4.0], desk: [7.4, 0.78, -4.8], laptop: [7.4, 1.02, -5.0], dashboard: [7.4, 2.05, -6.95] },
};

/** Owner's office across the street (extended world). */
export const OFFICE = { x: 27, z: 0 };

export const EXTENDED: WorldLayout = {
  extended: true,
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
    { p: [OFFICE.x, 2.0, -2.8], stage: 5 },
    // 07 ecosystem: rises to the hub over the street
    { p: [OFFICE.x - 4, 4.2, -2.8], stage: 6 },
    { p: [18, 6.4, -1.5], stage: 6 },
    { p: [13, 7.4, -1], stage: 6 },
  ],
  cameras: [
    // Hero pulled back ~12% and shifted right so the copy has clear space on the left.
    { pos: [22.5, 25, 46.7], target: [-8.9, 0.4, 8.6], fov: 30 },
    ...STAGE_CAMERAS.slice(1),
    { pos: [36, 13.5, 14], target: [OFFICE.x - 2, 1.0, 0.2], fov: 30 }, // 06 owner across the street
    { pos: [38, 28, 44], target: [10, 1.8, 0], fov: 32 }, // 07 ecosystem (both buildings)
    { pos: [41, 31, 47], target: [10, 2.2, 0], fov: 32 }, // final hold
  ],
  owner: {
    seat: [OFFICE.x, 0.22, 0.9],
    desk: [OFFICE.x, 0.78, 0.0],
    laptop: [OFFICE.x, 1.02, -0.2],
    dashboard: [OFFICE.x, 2.05, -3.4],
  },
};

export function getWorld(extended: boolean) {
  return extended ? EXTENDED : COMPACT;
}

/** Smooth catmull-rom path (compact world, variant 01). */
function smoothCurve(points: THREE.Vector3[]) {
  return new THREE.CatmullRomCurve3(points, false, "centripetal", 0.6);
}

/** Straight legs with rounded corners (extended world, variant 02). */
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
  const curve: THREE.Curve<THREE.Vector3> = world.extended ? orthoCurve(pts) : smoothCurve(pts);
  const total = curve.getLength();
  // Arc-length fraction at the last corner of each stage (straight-leg estimate for
  // the orthogonal path, sampled lengths for the smooth one).
  const stageEnd: number[] = [];
  if (world.extended) {
    let acc = 0;
    const cum: number[] = [0];
    for (let i = 1; i < pts.length; i++) {
      acc += pts[i].distanceTo(pts[i - 1]);
      cum.push(acc);
    }
    for (let s = 0; s < 7; s++) {
      let last = 0;
      world.path.forEach((w, i) => {
        if (w.stage === s) last = i;
      });
      stageEnd[s] = cum[last] / acc;
    }
  } else {
    const divisions = 800;
    const lengths = curve.getLengths(divisions);
    const n = pts.length - 1;
    for (let s = 0; s < 7; s++) {
      let last = 0;
      world.path.forEach((w, i) => {
        if (w.stage === s) last = i;
      });
      stageEnd[s] = lengths[Math.round((last / n) * divisions)] / total;
    }
  }
  stageEnd[6] = 1;
  return { curve, stageEnd };
}
