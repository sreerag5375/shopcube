"use client";

import * as THREE from "three";
import { ACCENT } from "@/components/theme/accent";
import { C } from "./palette";
import { Box, Cyl, Ball, Floor, Plant, Tree, Person, Chair } from "./primitives";
import { Bush } from "./Foliage";
import { OFFICE } from "./layout";

/** Lounge that replaces the in-café office in the extended world. */
export function Lounge() {
  return (
    <group>
      <Floor size={[4.6, 4.2]} position={[7.5, 0.012, -4.7]} color="#b9c7b2" surface="rug" metres={4.6} roughness={1} />
      {/* sofas: plump cushions with a softer radius, on a low plinth */}
      <Box size={[2.4, 0.5, 0.9]} position={[7.4, 0.25, -5.9]} color={C.teal} surface="fabric" metres={0.6} radius={0.08} roughness={1} />
      <Box size={[2.4, 0.5, 0.25]} position={[7.4, 0.62, -6.25]} color={C.tealDark} surface="fabric" metres={0.6} radius={0.08} roughness={1} />
      {[-0.6, 0.6].map((x) => (
        <Box key={x} size={[1.1, 0.12, 0.8]} position={[7.4 + x, 0.54, -5.85]} color={C.teal} surface="fabric" metres={0.6} radius={0.05} roughness={1} />
      ))}
      <Box size={[0.9, 0.5, 2.0]} position={[9.2, 0.25, -4.4]} color={C.terracotta} surface="fabric" metres={0.6} radius={0.08} roughness={1} />
      <Box size={[0.25, 0.5, 2.0]} position={[9.55, 0.62, -4.4]} color={C.brick} surface="fabric" metres={0.6} radius={0.08} roughness={1} />
      {/* low table + cups */}
      <Cyl r={0.55} h={0.06} position={[7.4, 0.42, -4.4]} color={C.woodDark} roughness={0.5} surface="planks" />
      <Cyl r={0.06} h={0.4} position={[7.4, 0.2, -4.4]} color={C.ink} />
      <Cyl r={0.06} h={0.1} position={[7.2, 0.5, -4.5]} color={C.cream} />
      <Cyl r={0.06} h={0.1} position={[7.65, 0.5, -4.3]} color={C.cream} />
      {/* guests */}
      <Person position={[7.0, 0.22, -5.8]} rotation={0} seated shirt={C.shirt[3]} skin={2} hair={3} />
      <Person position={[7.9, 0.22, -5.8]} rotation={0} seated shirt={C.shirt[5]} skin={0} hair={0} />
      {/* bookshelf + plants */}
      <Box size={[0.4, 2.0, 1.6]} position={[9.7, 1.0, -6.2]} color={C.woodDark} roughness={0.6} surface="planks" metres={1.2} />
      {[0.5, 1.0, 1.5].map((y) => (
        <Box key={y} size={[0.36, 0.04, 1.5]} position={[9.7, y, -6.2]} color={C.woodLight} roughness={0.5} />
      ))}
      {/* books on the shelves */}
      {[0.52, 1.02, 1.52].flatMap((y, row) =>
        [-0.55, -0.3, -0.08, 0.2, 0.45].map((dz, i) => (
          <Box
            key={`${row}${i}`}
            size={[0.26, 0.2 + ((i + row) % 3) * 0.04, 0.05 + (i % 2) * 0.03]}
            position={[9.72, y + 0.12 + ((i + row) % 3) * 0.02, -6.2 + dz]}
            color={[C.terracotta, C.navy, C.mustard, C.teal, C.cream][(i + row) % 5]}
            roughness={0.7}
            radius={0.004}
          />
        )),
      )}
      <Plant position={[5.7, 0, -6.4]} scale={1.1} pot={C.navy} />
      {/* framed picture on the back wall */}
      <Box size={[1.2, 0.8, 0.05]} position={[7.4, 2.0, -6.95]} color={C.ink} />
      <Box size={[1.05, 0.65, 0.01]} position={[7.4, 2.0, -6.92]} color={C.mustard} castShadow={false} />
    </group>
  );
}

/** Extra café detail, the street, and the owner's office across the road. */
export function ExtendedWorld() {
  return (
    <group>
      <CafeDetails />
      <Street />
      <Office />
    </group>
  );
}

function CafeDetails() {
  const accent = ACCENT;
  return (
    <group>
      {/* pendant lights over the dining tables */}
      {[
        [3.0, 4.4],
        [6.6, 4.4],
        [3.0, 0.8],
        [6.6, 0.8],
      ].map(([x, z]) => (
        <group key={`${x}${z}`} position={[x, 0, z]}>
          <Cyl r={0.012} h={0.9} position={[0, 2.75, 0]} color={C.ink} castShadow={false} />
          <mesh position={[0, 2.25, 0]} castShadow>
            <coneGeometry args={[0.22, 0.22, 24, 1, true]} />
            <meshStandardMaterial color={C.ink} side={THREE.DoubleSide} roughness={0.4} metalness={0.3} />
          </mesh>
          <mesh position={[0, 3.18, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.03, 12]} />
            <meshStandardMaterial color={C.ink} roughness={0.5} />
          </mesh>
          <mesh position={[0, 2.2, 0]}>
            <sphereGeometry args={[0.07, 10, 8]} />
            <meshStandardMaterial color={C.yellow} emissive={C.yellow} emissiveIntensity={0.9} toneMapped={false} />
          </mesh>
        </group>
      ))}
      {/* chalkboard menu behind the counter */}
      <Box size={[0.06, 1.3, 2.4]} position={[-9.95, 2.1, -2.2]} color={C.ink} />
      {[-0.3, 0, 0.3].map((dy, i) => (
        <Box key={i} size={[0.01, 0.06, 1.2 - i * 0.3]} position={[-9.91, 2.25 + dy, -2.2]} color={C.cream} castShadow={false} />
      ))}
      {/* cake stand + napkins on the counter */}
      <Cyl r={0.22} h={0.03} position={[-5.4, 1.2, 1.3]} color={C.white} />
      <Cyl r={0.04} h={0.12} position={[-5.4, 1.14, 1.3]} color={C.white} />
      <Cyl r={0.16} h={0.1} position={[-5.4, 1.27, 1.3]} color="#d98a6b" />
      <Box size={[0.3, 0.12, 0.2]} position={[-4.6, 1.16, 1.4]} color={C.cream} />
      {/* bins and a mop bucket in the kitchen corner */}
      <Cyl r={0.25} h={0.7} position={[-9.3, 0.35, -3.0]} color={C.steelDark} />
      <Cyl r={0.2} h={0.4} position={[-8.6, 0.2, -3.0]} color={C.yellow} />
      {/* planter boxes along the front glass */}
      {[1.5, 4.5, 7.5].map((x) => (
        <group key={x} position={[x, 0, 7.75]}>
          <Box size={[1.8, 0.45, 0.5]} position={[0, 0.22, 0]} color={C.woodDark} />
          <Bush position={[-0.5, 0.35, 0]} r={0.24} color={C.green} />
          <Bush position={[0.1, 0.35, 0.02]} r={0.22} color={C.olive} />
          <Bush position={[0.6, 0.35, -0.02]} r={0.2} color="#6f9e52" />
        </group>
      ))}
      {/* bench + bin on the pavement, a lamp post by the door */}
      <Box size={[1.6, 0.08, 0.45]} position={[-2.0, 0.48, 12.2]} color={C.woodLight} />
      <Box size={[0.08, 0.48, 0.4]} position={[-2.7, 0.24, 12.2]} color={C.ink} />
      <Box size={[0.08, 0.48, 0.4]} position={[-1.3, 0.24, 12.2]} color={C.ink} />
      <Cyl r={0.22} h={0.8} position={[0.4, 0.4, 12.2]} color={C.greenDark} />
      <LampPost position={[-9.6, 0, 12.2]} />
      {/* a hanging shop sign */}
      <Box size={[0.08, 0.5, 0.9]} position={[-4.4, 2.1, 7.6]} color={C.navy} />
      <Box size={[0.1, 0.1, 0.1]} position={[-4.4, 2.05, 7.6]} color={accent.path} castShadow={false} />
      {/* customers waiting outside with a dog */}
      <Person position={[1.0, 0, 11.0]} rotation={Math.PI * 0.8} shirt={C.shirt[2]} skin={4} hair={2} />
      <Ball r={0.18} position={[1.7, 0.25, 11.2]} color="#8b6a4f" />
      <Ball r={0.13} position={[1.95, 0.42, 11.3]} color="#8b6a4f" />
    </group>
  );
}

function LampPost({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <Cyl r={0.06} h={3.2} position={[0, 1.6, 0]} color={C.ink} />
      <Box size={[0.3, 0.25, 0.3]} position={[0, 3.3, 0]} color={C.ink} />
      <mesh position={[0, 3.2, 0]}>
        <sphereGeometry args={[0.1, 10, 8]} />
        <meshStandardMaterial color={C.yellow} emissive={C.yellow} emissiveIntensity={0.6} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Car({ position, color, rotation = 0 }: { position: [number, number, number]; color: string; rotation?: number }) {
  const trim = "#2a2d33";
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* body: lower shell, bonnet, boot */}
      <Box size={[1.8, 0.42, 3.9]} position={[0, 0.5, 0]} color={color} roughness={0.25} metalness={0.4} envMapIntensity={1.6} radius={0.06} />
      <Box size={[1.7, 0.12, 1.0]} position={[0, 0.74, 1.35]} color={color} roughness={0.25} metalness={0.4} envMapIntensity={1.6} radius={0.04} />
      <Box size={[1.7, 0.12, 0.7]} position={[0, 0.74, -1.55]} color={color} roughness={0.25} metalness={0.4} envMapIntensity={1.6} radius={0.04} />
      {/* cabin pillars and roof */}
      <Box size={[1.56, 0.06, 1.85]} position={[0, 1.24, -0.2]} color={color} roughness={0.25} metalness={0.4} envMapIntensity={1.6} />
      {[
        [-0.74, 0.62],
        [0.74, 0.62],
        [-0.74, -1.08],
        [0.74, -1.08],
      ].map(([x, z], i) => (
        <Box key={i} size={[0.07, 0.5, 0.08]} position={[x, 0.98, z]} color={trim} />
      ))}
      {/* tinted glass with the interior visible */}
      <Box size={[1.5, 0.46, 0.04]} position={[0, 0.98, 0.64]} rotation={[-0.35, 0, 0]} color="#9fc3dc" opacity={0.45} roughness={0.05} envMapIntensity={1.4} castShadow={false} />
      <Box size={[1.5, 0.44, 0.04]} position={[0, 0.98, -1.1]} rotation={[0.3, 0, 0]} color="#9fc3dc" opacity={0.45} roughness={0.05} envMapIntensity={1.4} castShadow={false} />
      <Box size={[0.03, 0.42, 1.6]} position={[-0.77, 0.98, -0.22]} color="#9fc3dc" opacity={0.4} roughness={0.05} envMapIntensity={1.4} castShadow={false} />
      <Box size={[0.03, 0.42, 1.6]} position={[0.77, 0.98, -0.22]} color="#9fc3dc" opacity={0.4} roughness={0.05} envMapIntensity={1.4} castShadow={false} />
      {/* seats, dashboard, steering wheel */}
      {[-0.4, 0.4].map((x) => (
        <group key={x} position={[x, 0, 0.05]}>
          <Box size={[0.5, 0.12, 0.5]} position={[0, 0.76, 0]} color={trim} />
          <Box size={[0.5, 0.5, 0.12]} position={[0, 1.0, -0.25]} rotation={[-0.15, 0, 0]} color={trim} />
          <Box size={[0.28, 0.12, 0.08]} position={[0, 1.3, -0.3]} color={trim} />
        </group>
      ))}
      <Box size={[1.4, 0.36, 0.38]} position={[0, 0.88, -0.75]} color={trim} />
      <Box size={[1.5, 0.16, 0.3]} position={[0, 0.86, 0.5]} color={trim} />
      <mesh position={[-0.4, 1.0, 0.36]} rotation={[0.9, 0, 0]}>
        <torusGeometry args={[0.13, 0.025, 8, 18]} />
        <meshStandardMaterial color={C.ink} />
      </mesh>
      {/* lights, grille, bumpers, plates, mirrors */}
      {[-0.62, 0.62].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.6, 1.96]}>
            <boxGeometry args={[0.36, 0.14, 0.04]} />
            <meshStandardMaterial color="#fff6d6" emissive="#fff1c2" emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[x, 0.62, -1.96]}>
            <boxGeometry args={[0.36, 0.12, 0.04]} />
            <meshStandardMaterial color="#d8342b" emissive="#c41f17" emissiveIntensity={0.5} />
          </mesh>
          <Box size={[0.1, 0.14, 0.22]} position={[x * 1.38, 1.0, 0.55]} color={color} />
          <Box size={[0.02, 0.1, 0.16]} position={[x * 1.46, 1.0, 0.55]} color="#cfd8df" castShadow={false} />
        </group>
      ))}
      <Box size={[0.7, 0.14, 0.04]} position={[0, 0.58, 1.96]} color={trim} />
      <Box size={[1.86, 0.14, 0.18]} position={[0, 0.32, 1.96]} color={trim} />
      <Box size={[1.86, 0.14, 0.18]} position={[0, 0.32, -1.96]} color={trim} />
      <Box size={[0.5, 0.12, 0.02]} position={[0, 0.34, 2.06]} color="#f4f1e6" castShadow={false} />
      <Box size={[0.5, 0.12, 0.02]} position={[0, 0.34, -2.06]} color="#f2c14e" castShadow={false} />
      {/* door seams + handles */}
      {[-0.91, 0.91].map((x) => (
        <group key={x}>
          <Box size={[0.01, 0.36, 0.02]} position={[x, 0.55, -0.3]} color={trim} castShadow={false} />
          <Box size={[0.03, 0.04, 0.16]} position={[x, 0.66, 0.15]} color="#cfd8df" castShadow={false} />
          <Box size={[0.03, 0.04, 0.16]} position={[x, 0.66, -0.75]} color="#cfd8df" castShadow={false} />
        </group>
      ))}
      {/* wheels with hubcaps */}
      {[
        [-0.82, 1.25],
        [0.82, 1.25],
        [-0.82, -1.25],
        [0.82, -1.25],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0.32, z]} rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.32, 0.32, 0.24, 20]} />
            <meshStandardMaterial color={C.ink} roughness={0.9} />
          </mesh>
          <mesh position={[0, x > 0 ? 0.125 : -0.125, 0]}>
            <cylinderGeometry args={[0.18, 0.18, 0.02, 14]} />
            <meshStandardMaterial color="#c9ced3" metalness={0.6} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Van({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <Box size={[1.9, 1.6, 3.2]} position={[0, 1.1, -0.5]} color={C.white} roughness={0.3} metalness={0.2} envMapIntensity={1.3} radius={0.08} />
      <Box size={[1.9, 0.95, 1.3]} position={[0, 0.78, 1.7]} color={C.white} roughness={0.3} metalness={0.2} envMapIntensity={1.3} radius={0.06} />
      <Box size={[1.7, 0.5, 0.04]} position={[0, 1.18, 2.1]} rotation={[-0.45, 0, 0]} color="#9fc3dc" opacity={0.5} roughness={0.05} envMapIntensity={1.4} castShadow={false} />
      <Box size={[0.03, 0.42, 0.9]} position={[0.96, 1.12, 1.6]} color="#9fc3dc" opacity={0.5} roughness={0.05} envMapIntensity={1.4} castShadow={false} />
      <Box size={[0.03, 0.42, 0.9]} position={[-0.96, 1.12, 1.6]} color="#9fc3dc" opacity={0.5} roughness={0.05} envMapIntensity={1.4} castShadow={false} />
      {/* side stripe + logo panel */}
      <Box size={[0.02, 0.22, 3.0]} position={[0.96, 0.9, -0.5]} color={C.teal} castShadow={false} />
      <Box size={[0.02, 0.5, 1.0]} position={[0.96, 1.4, -0.6]} color={C.mustard} castShadow={false} />
      <Box size={[0.02, 0.22, 3.0]} position={[-0.96, 0.9, -0.5]} color={C.teal} castShadow={false} />
      {/* rear doors */}
      <Box size={[0.02, 1.4, 0.02]} position={[0, 1.05, -2.11]} color="#c7c7c7" castShadow={false} />
      {[-0.6, 0.6].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.68, 2.36]}>
            <boxGeometry args={[0.34, 0.14, 0.04]} />
            <meshStandardMaterial color="#fff6d6" emissive="#fff1c2" emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[x * 1.2, 0.7, -2.12]}>
            <boxGeometry args={[0.16, 0.3, 0.04]} />
            <meshStandardMaterial color="#d8342b" emissive="#c41f17" emissiveIntensity={0.4} />
          </mesh>
        </group>
      ))}
      <Box size={[1.96, 0.16, 0.16]} position={[0, 0.34, 2.4]} color="#2a2d33" />
      {[
        [-0.85, 1.5],
        [0.85, 1.5],
        [-0.85, -1.4],
        [0.85, -1.4],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0.34, z]} rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.34, 0.34, 0.26, 20]} />
            <meshStandardMaterial color={C.ink} roughness={0.9} />
          </mesh>
          <mesh position={[0, x > 0 ? 0.135 : -0.135, 0]}>
            <cylinderGeometry args={[0.18, 0.18, 0.02, 14]} />
            <meshStandardMaterial color="#c9ced3" metalness={0.6} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** A two-lane street east of the café with pavements, a crossing and parked cars. */
function Street() {
  return (
    <group>
      <Floor size={[6.4, 52]} position={[16, 0.005, 0]} color="#8f8a81" surface="asphalt" metres={4} />
      {/* pavements either side, with kerb stones along the road */}
      <Floor size={[1.6, 52]} position={[12.0, 0.009, 0]} color={C.pavement} surface="slabs" metres={2.4} roughness={0.95} />
      <Floor size={[1.6, 52]} position={[20.0, 0.009, 0]} color={C.pavement} surface="slabs" metres={2.4} roughness={0.95} />
      <Box size={[0.16, 0.1, 52]} position={[12.88, 0.05, 0]} color="#c4bfb3" roughness={0.9} radius={0.02} />
      <Box size={[0.16, 0.1, 52]} position={[19.12, 0.05, 0]} color="#c4bfb3" roughness={0.9} radius={0.02} />
      {/* drain covers */}
      {[-16, -4, 7, 18].map((z) => (
        <Box key={z} size={[0.4, 0.015, 0.3]} position={[13.1, 0.012, z]} color="#5e5b55" roughness={0.6} metalness={0.5} radius={0} />
      ))}
      {/* centre line dashes */}
      {Array.from({ length: 14 }, (_, i) => -24 + i * 3.6).map((z) => (
        <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[16, 0.012, z]}>
          <planeGeometry args={[0.16, 1.6]} />
          <meshStandardMaterial color="#e9e4d8" roughness={1} />
        </mesh>
      ))}
      {/* zebra crossing in front of the office */}
      {[-1.5, -0.9, -0.3, 0.3, 0.9, 1.5].map((dz) => (
        <mesh key={dz} rotation={[-Math.PI / 2, 0, 0]} position={[16, 0.014, 0.6 + dz]}>
          <planeGeometry args={[6.2, 0.36]} />
          <meshStandardMaterial color="#f1ede4" roughness={1} />
        </mesh>
      ))}
      {/* parked cars and a van */}
      <Car position={[14.3, 0, 9.5]} color={C.blue} />
      <Car position={[17.7, 0, -9]} color={C.terracotta} rotation={Math.PI} />
      <Van position={[14.3, 0, -13]} />
      {/* lamp posts and trees along the street */}
      {[-14, -6, 8, 16].map((z) => (
        <LampPost key={`l${z}`} position={[12.0, 0, z]} />
      ))}
      {[-10, 4, 12].map((z) => (
        <LampPost key={`r${z}`} position={[20.0, 0, z]} />
      ))}
      {[-18, -3, 6, 15].map((z) => (
        <Tree key={`t${z}`} position={[21.6, 0, z]} scale={1.1} leaf={z % 2 ? C.olive : C.green} />
      ))}
      {/* a cyclist crossing */}
      <group position={[16.5, 0, 4.5]} rotation={[0, Math.PI / 2, 0]}>
        <Cyl r={0.3} h={0.08} position={[0.5, 0.3, 0]} color={C.ink} />
        <Cyl r={0.3} h={0.08} position={[-0.5, 0.3, 0]} color={C.ink} />
        <Box size={[1.0, 0.05, 0.05]} position={[0, 0.6, 0]} color={C.teal} />
        <Person position={[0, 0.3, 0]} rotation={-Math.PI / 2} seated scale={0.95} shirt={C.shirt[4]} skin={1} hair={1} />
      </group>
    </group>
  );
}

/** The owner's small office across the street, open-topped like the café. */
function Office() {
  const accent = ACCENT;
  const x = OFFICE.x;
  const z = OFFICE.z;
  return (
    <group position={[x, 0, z]}>
      {/* plot: lawn, path from the pavement, hedge */}
      <Floor size={[16, 14]} position={[0, 0.006, 0]} color="#86b363" surface="grass" metres={4} />
      <Floor size={[4.6, 1.6]} position={[-5.2, 0.009, 0.6]} color={C.pavement} surface="slabs" metres={2.4} roughness={0.95} />
      <Box size={[0.6, 0.6, 5]} position={[-7.4, 0.3, -3.5]} color={C.greenDark} surface="grass" metres={1} radius={0.12} />
      <Box size={[0.6, 0.6, 5]} position={[-7.4, 0.3, 4.6]} color={C.greenDark} surface="grass" metres={1} radius={0.12} />
      {/* floor, walls (open top), navy exterior with a coping stone */}
      <Floor size={[6.2, 7.2]} position={[0, 0.012, 0]} color={C.woodLight} surface="planks" metres={1.2} roughness={0.55} bump={0.8} />
      <Box size={[6.6, 2.9, 0.3]} position={[0, 1.45, -3.65]} color={C.cream} surface="plaster" />
      <Box size={[6.6, 2.9, 0.12]} position={[0, 1.45, -3.85]} color={C.navy} surface="plaster" />
      <Box size={[6.7, 0.07, 0.48]} position={[0, 2.93, -3.71]} color="#efe7d9" roughness={0.7} />
      <Box size={[0.3, 2.9, 7.4]} position={[3.25, 1.45, 0]} color={C.cream} surface="plaster" />
      <Box size={[0.12, 2.9, 7.4]} position={[3.45, 1.45, 0]} color={C.navy} surface="plaster" />
      <Box size={[0.48, 0.07, 7.5]} position={[3.31, 2.93, 0]} color="#efe7d9" roughness={0.7} />
      {/* front (west) side: low wall + glass with a door opening */}
      <Box size={[0.3, 0.8, 2.6]} position={[-3.25, 0.4, -2.3]} color={C.cream} surface="plaster" />
      <Box size={[0.3, 0.8, 2.6]} position={[-3.25, 0.4, 2.3]} color={C.cream} surface="plaster" />
      <Box size={[0.06, 1.4, 2.6]} position={[-3.25, 1.5, -2.3]} color={C.glass} opacity={0.3} roughness={0.05} envMapIntensity={1.4} castShadow={false} />
      <Box size={[0.06, 1.4, 2.6]} position={[-3.25, 1.5, 2.3]} color={C.glass} opacity={0.3} roughness={0.05} envMapIntensity={1.4} castShadow={false} />
      <Box size={[0.3, 2.4, 0.18]} position={[-3.25, 1.2, -1.0]} color={C.navy} roughness={0.5} />
      <Box size={[0.3, 2.4, 0.18]} position={[-3.25, 1.2, 1.0]} color={C.navy} roughness={0.5} />
      <Box size={[0.3, 0.2, 2.2]} position={[-3.25, 2.3, 0]} color={C.navy} roughness={0.5} />
      {/* south low wall + glass */}
      <Box size={[6.6, 0.8, 0.3]} position={[0, 0.4, 3.65]} color={C.cream} surface="plaster" />
      <Box size={[6.6, 1.4, 0.06]} position={[0, 1.5, 3.65]} color={C.glass} opacity={0.3} roughness={0.05} envMapIntensity={1.4} castShadow={false} />
      <Box size={[6.6, 0.06, 0.1]} position={[0, 2.22, 3.65]} color={C.navy} roughness={0.5} />
      {/* small sign over the door */}
      <Box size={[0.12, 0.5, 1.6]} position={[-3.4, 2.75, 0]} color={accent.path} />
      {/* desk, chair, lamp, laptop stand, pin board */}
      <Box size={[2.2, 0.08, 1.0]} position={[0, 0.78, 0]} color={C.woodLight} roughness={0.45} surface="planks" metres={1.2} />
      <Box size={[0.08, 0.76, 0.9]} position={[-1.0, 0.38, 0]} color={C.ink} roughness={0.4} metalness={0.5} />
      <Box size={[0.08, 0.76, 0.9]} position={[1.0, 0.38, 0]} color={C.ink} roughness={0.4} metalness={0.5} />
      <Chair position={[0, 0, 0.9]} rotation={Math.PI} color={C.ink} />
      <Cyl r={0.05} h={0.5} position={[0.85, 1.05, -0.3]} color={C.ink} />
      <mesh position={[0.85, 1.32, -0.3]} castShadow>
        <coneGeometry args={[0.18, 0.2, 14, 1, true]} />
        <meshStandardMaterial color={C.mustard} side={THREE.DoubleSide} />
      </mesh>
      <Cyl r={0.06} h={0.12} position={[-0.8, 0.88, 0.2]} color={C.terracotta} />
      <Box size={[1.4, 0.9, 0.05]} position={[2.2, 1.9, -3.45]} color={C.woodLight} />
      {[-0.4, -0.1, 0.25].map((dx, i) => (
        <Box key={i} size={[0.22, 0.28, 0.01]} position={[2.2 + dx, 1.95 - (i % 2) * 0.15, -3.41]} color={[C.white, C.yellow, C.skyBlue][i]} castShadow={false} />
      ))}
      {/* shelving, plants, rug */}
      <Box size={[0.4, 1.8, 1.4]} position={[2.9, 0.9, 2.4]} color={C.woodDark} roughness={0.6} surface="planks" metres={1.2} />
      {[0.45, 0.9, 1.35].map((y) => (
        <Box key={y} size={[0.36, 0.04, 1.3]} position={[2.9, y, 2.4]} color={C.woodLight} roughness={0.5} />
      ))}
      {[0.47, 0.92].flatMap((y, row) =>
        [-0.45, -0.2, 0.05, 0.32].map((dz, i) => (
          <Box
            key={`${row}${i}`}
            size={[0.24, 0.2 + ((i + row) % 3) * 0.04, 0.05 + (i % 2) * 0.03]}
            position={[2.92, y + 0.12 + ((i + row) % 3) * 0.02, 2.4 + dz]}
            color={[C.teal, C.mustard, C.navy, C.terracotta][(i + row) % 4]}
            roughness={0.7}
            radius={0.004}
          />
        )),
      )}
      <Plant position={[2.4, 0, -2.9]} scale={1.2} />
      <Plant position={[-2.4, 0, 2.9]} scale={1.0} pot={C.navy} leaf={C.olive} />
      <Floor size={[3.2, 2.2]} position={[0, 0.014, 1.4]} color={C.teal} surface="rug" metres={3.2} roughness={1} />
      {/* a tree and a bike by the office */}
      <Tree position={[5.5, 0, 5.5]} scale={1.3} />
      <Tree position={[5.0, 0, -5.5]} scale={1.0} leaf={C.olive} />
    </group>
  );
}
