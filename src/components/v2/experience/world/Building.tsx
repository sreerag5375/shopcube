"use client";

import * as THREE from "three";
import { ACCENT } from "@/components/theme/accent";
import { C } from "./palette";
import { Box, Cyl, Ball, Floor, Table, Chair, Plant, Tree, Umbrella, Person } from "./primitives";
import { ExtendedWorld, Lounge } from "./Extended";
import { Batch } from "./Batch";

/** Static environment: ground, building shell, furniture and seated guests. Nothing in here moves, so it is merged into a handful of draw calls. */
export function Building() {
  const accent = ACCENT;
  return (
    <Batch>
      {/* ---------- Ground ---------- */}
      {/* far wider than the fog reaches, so the ground has no visible edge */}
      <Floor size={[700, 700]} position={[0, 0, 0]} color={C.sand} surface="gravel" metres={6} />
      {/* lawn patches */}
      {[
        [-17, 2, 14, 18],
        [17, 0, 14, 20],
        [0, -14, 44, 12],
        [6, 15.5, 30, 7],
      ].map(([x, z, w, h], i) => (
        <Floor key={i} size={[w, h]} position={[x, 0.004, z]} color={i % 2 ? C.green : "#86b363"} surface="grass" metres={4} />
      ))}
      {/* pavement / terrace in front */}
      <Floor size={[24, 5.4]} position={[0, 0.006, 9.9]} color={C.pavement} surface="slabs" metres={2.4} roughness={0.95} />
      {/* path from the street to the entrance */}
      <Floor size={[2.6, 3]} position={[-6.2, 0.008, 13.2]} color={C.pavement} surface="slabs" metres={2.4} roughness={0.95} />
      {/* interior floor: oak boards running the length of the room */}
      <Floor size={[20.2, 14.2]} position={[0, 0.01, 0]} rotation={Math.PI / 2} color={C.wood} surface="planks" metres={1.2} roughness={0.55} bump={0.8} />
      {/* kitchen floor tiles */}
      <Floor size={[9, 4.6]} position={[-5.5, 0.012, -4.8]} color="#d9d6cf" surface="tiles" metres={2.4} roughness={0.5} />
      {/* ---------- Shell ---------- */}
      {/* back wall: painted plaster inside, rendered terracotta outside, a coping stone on top */}
      <Box size={[20.6, 3.2, 0.3]} position={[0, 1.6, -7.15]} color={C.cream} surface="plaster" />
      <Box size={[20.6, 3.2, 0.12]} position={[0, 1.6, -7.36]} color={C.terracotta} surface="plaster" />
      <Box size={[20.7, 0.07, 0.48]} position={[0, 3.23, -7.21]} color="#efe7d9" roughness={0.7} />
      <Box size={[20.0, 0.12, 0.04]} position={[0, 0.07, -6.98]} color={C.navy} roughness={0.5} />
      {/* west wall */}
      <Box size={[0.3, 3.2, 14.6]} position={[-10.15, 1.6, 0]} color={C.cream} surface="plaster" />
      <Box size={[0.12, 3.2, 14.6]} position={[-10.36, 1.6, 0]} color={C.terracotta} surface="plaster" />
      <Box size={[0.48, 0.07, 14.7]} position={[-10.21, 3.23, 0]} color="#efe7d9" roughness={0.7} />
      <Box size={[0.04, 0.12, 14.4]} position={[-9.98, 0.07, 0]} color={C.navy} roughness={0.5} />
      {/* front low wall + glass, with the entrance opening */}
      <Box size={[2.4, 0.9, 0.3]} position={[-8.9, 0.45, 7.15]} color={C.cream} surface="plaster" />
      <Box size={[14.6, 0.9, 0.3]} position={[2.7, 0.45, 7.15]} color={C.cream} surface="plaster" />
      <Box size={[2.4, 0.06, 0.34]} position={[-8.9, 0.93, 7.15]} color={C.navy} roughness={0.5} />
      <Box size={[14.6, 0.06, 0.34]} position={[2.7, 0.93, 7.15]} color={C.navy} roughness={0.5} />
      <Box
        size={[14.6, 1.3, 0.06]}
        position={[2.7, 1.6, 7.15]}
        color={C.glass}
        opacity={0.28}
        roughness={0.05}
        envMapIntensity={1.4}
        castShadow={false}
      />
      {/* top rail of the glazing */}
      <Box size={[14.6, 0.06, 0.1]} position={[2.7, 2.27, 7.15]} color={C.navy} roughness={0.5} />
      {/* east low wall + glass */}
      <Box size={[0.3, 0.9, 14.6]} position={[10.15, 0.45, 0]} color={C.cream} surface="plaster" />
      <Box size={[0.34, 0.06, 14.6]} position={[10.15, 0.93, 0]} color={C.navy} roughness={0.5} />
      <Box
        size={[0.06, 1.3, 14.6]}
        position={[10.15, 1.6, 0]}
        color={C.glass}
        opacity={0.28}
        roughness={0.05}
        envMapIntensity={1.4}
        castShadow={false}
      />
      <Box size={[0.1, 0.06, 14.6]} position={[10.15, 2.27, 0]} color={C.navy} roughness={0.5} />
      {/* window mullions */}
      {[-4, -1, 2, 5, 8].map((x) => (
        <Box key={x} size={[0.08, 1.3, 0.1]} position={[x, 1.6, 7.15]} color={C.navy} roughness={0.5} />
      ))}
      {[-5, -2, 1, 4].map((z) => (
        <Box key={z} size={[0.1, 1.3, 0.08]} position={[10.15, 1.6, z]} color={C.navy} roughness={0.5} />
      ))}

      {/* entrance: posts, lintel, awning, sign */}
      <Box size={[0.22, 2.6, 0.3]} position={[-7.6, 1.3, 7.15]} color={C.navy} roughness={0.5} />
      <Box size={[0.22, 2.6, 0.3]} position={[-4.6, 1.3, 7.15]} color={C.navy} roughness={0.5} />
      <Box size={[3.2, 0.3, 0.34]} position={[-6.1, 2.75, 7.15]} color={C.navy} roughness={0.5} />
      {/* door step */}
      <Box size={[3.0, 0.05, 0.6]} position={[-6.1, 0.025, 7.4]} color="#cfc9bd" roughness={0.9} />
      <Box size={[0.6, 0.6, 0.12]} position={[-6.1, 2.75, 7.4]} color={accent.path} />
      <Box
        size={[3.8, 0.08, 1.7]}
        position={[-6.1, 2.35, 8.1]}
        rotation={[0.22, 0, 0]}
        color={C.teal}
        surface="fabric"
        metres={0.5}
      />
      {/* awning arms */}
      {[-1.7, 1.7].map((x) => (
        <Box key={x} size={[0.04, 0.04, 1.6]} position={[-6.1 + x, 2.55, 7.9]} rotation={[-0.3, 0, 0]} color={C.ink} roughness={0.5} />
      ))}
      {/* awning stripes */}
      {[-1.3, -0.65, 0, 0.65, 1.3].map((x) => (
        <Box
          key={x}
          size={[0.3, 0.09, 1.7]}
          position={[-6.1 + x, 2.355, 8.1]}
          rotation={[0.22, 0, 0]}
          color={C.cream}
          surface="fabric"
          metres={0.5}
          castShadow={false}
        />
      ))}
      {/* interior columns with a plinth and cap */}
      {[-2.2, 3.6].map((z) => (
        <group key={z}>
          <Cyl r={0.18} h={3.2} position={[0, 1.6, z]} color={C.cream} surface="plaster" />
          <Cyl r={0.23} h={0.12} position={[0, 0.06, z]} color="#e4dccd" roughness={0.7} />
          <Cyl r={0.22} h={0.08} position={[0, 3.16, z]} color="#e4dccd" roughness={0.7} />
        </group>
      ))}

      {/* kitchen half wall (east side) */}
      <Box size={[0.2, 2.1, 4.4]} position={[-1, 1.05, -4.9]} color={C.cream} surface="plaster" />
      <Box size={[0.26, 0.05, 4.44]} position={[-1, 2.12, -4.9]} color="#efe7d9" roughness={0.7} />
      {/* ---------- Counter & ordering ---------- */}
      {/* front panel with a recessed kickboard, and an oak worktop */}
      <Box size={[7, 0.9, 0.9]} position={[-4.5, 0.57, 1.2]} color={C.navy} roughness={0.6} />
      <Box size={[6.9, 0.14, 0.8]} position={[-4.5, 0.07, 1.2]} color="#121a2e" roughness={0.7} />
      <Box size={[7.2, 0.08, 1.05]} position={[-4.5, 1.06, 1.2]} color={C.woodLight} roughness={0.45} surface="planks" metres={1.2} />
      {/* pastry display case */}
      <Box size={[1.6, 0.5, 0.7]} position={[-6.9, 1.36, 1.2]} color={C.glass} opacity={0.35} roughness={0.05} envMapIntensity={1.4} castShadow={false} />
      <Box size={[1.62, 0.03, 0.72]} position={[-6.9, 1.62, 1.2]} color={C.steel} roughness={0.35} metalness={0.7} surface="steel" />
      {[-7.4, -7.0, -6.6].map((x, i) => (
        <Ball key={x} r={0.09} position={[x, 1.22, 1.1 + (i % 2) * 0.2]} color={i === 1 ? "#c98a4b" : C.yellow} />
      ))}
      {/* cash drawer / till block */}
      <Box size={[0.6, 0.12, 0.5]} position={[-3.9, 1.16, 1.0]} color={C.steel} roughness={0.4} metalness={0.5} surface="steel" />
      {/* back bar on the west wall */}
      <Box size={[0.8, 1.0, 4.4]} position={[-9.6, 0.5, 1.2]} color={C.woodDark} roughness={0.6} surface="planks" metres={1.2} />
      <Box size={[0.8, 0.06, 4.4]} position={[-9.6, 1.03, 1.2]} color={C.woodLight} roughness={0.45} surface="planks" metres={1.2} />
      {/* espresso machine with group heads and a steam wand */}
      <Box size={[0.8, 0.9, 0.8]} position={[-9.5, 1.5, 1.8]} color={C.steel} roughness={0.3} metalness={0.7} surface="steel" />
      <Box size={[0.3, 0.12, 0.82]} position={[-9.3, 1.3, 1.8]} color={C.ink} roughness={0.5} />
      <Cyl r={0.015} h={0.4} position={[-9.1, 1.25, 2.3]} rotation={[0.6, 0, 0]} color={C.steel} roughness={0.3} metalness={0.8} />
      <Box size={[0.3, 1.8, 3.6]} position={[-9.85, 2.1, 0.8]} color={C.cream} surface="plaster" />
      {[0, 0.5, 1.0, 1.5, 2.0, 2.5].map((z) => (
        <Cyl key={z} r={0.06} h={0.28} position={[-9.6, 1.6, -0.6 + z]} color={[C.blue, C.yellow, C.terracotta][Math.round(z * 2) % 3]} />
      ))}
      {/* self-service kiosk near the entrance */}
      <Box size={[0.6, 0.12, 0.6]} position={[-7.6, 0.06, 4.4]} color={C.ink} />
      <Box size={[0.5, 1.55, 0.3]} position={[-7.6, 0.85, 4.4]} color={C.navy} />
      {/* menu board (A-frame) on the pavement */}
      <group position={[-8.3, 0, 8.8]} rotation={[0, 0.3, 0]}>
        <Box size={[0.7, 1.0, 0.05]} position={[0, 0.5, 0.18]} rotation={[0.28, 0, 0]} color={C.ink} />
        <Box size={[0.7, 1.0, 0.05]} position={[0, 0.5, -0.18]} rotation={[-0.28, 0, 0]} color={C.ink} />
        <Box size={[0.52, 0.7, 0.01]} position={[0, 0.55, 0.23]} rotation={[0.28, 0, 0]} color={C.cream} castShadow={false} />
      </group>

      {/* ---------- Dining ---------- */}
      {[
        [3.0, 4.4],
        [6.6, 4.4],
        [3.0, 0.8],
        [6.6, 0.8],
        [8.6, 2.6],
      ].map(([x, z], i) => (
        <group key={i}>
          <Table position={[x, 0, z]} color={i % 2 ? C.woodLight : "#e9dcc3"} />
          <Chair position={[x, 0, z + 0.9]} rotation={Math.PI} />
          <Chair position={[x, 0, z - 0.9]} rotation={0} />
          {i !== 4 && <Chair position={[x - 0.9, 0, z]} rotation={Math.PI / 2} />}
          {i !== 4 && <Chair position={[x + 0.9, 0, z]} rotation={-Math.PI / 2} />}
        </group>
      ))}
      {/* seated guests */}
      <Person position={[3.0, 0.22, 5.3]} rotation={Math.PI} seated shirt={C.shirt[1]} skin={2} hair={0} />
      <Person position={[3.0, 0.22, 3.5]} rotation={0} seated shirt={C.shirt[3]} skin={0} hair={1} />
      <Person position={[6.6, 0.22, 1.7]} rotation={Math.PI} seated shirt={C.shirt[4]} skin={3} hair={2} />
      <Person position={[5.7, 0.22, 0.8]} rotation={Math.PI / 2} seated shirt={C.shirt[2]} skin={1} hair={3} />
      <Person position={[6.6, 0.22, 5.3]} rotation={Math.PI} seated shirt={C.shirt[6]} skin={4} hair={4} />
      {/* plates / cups */}
      {[
        [3.0, 4.4],
        [6.6, 0.8],
        [6.6, 4.4],
      ].map(([x, z]) => (
        <group key={`${x}${z}`}>
          <Cyl r={0.16} h={0.02} position={[x - 0.15, 0.77, z + 0.1]} color={C.white} />
          <Cyl r={0.06} h={0.1} position={[x + 0.22, 0.81, z - 0.15]} color={C.cream} />
        </group>
      ))}
      <Plant position={[9.4, 0, 6.2]} scale={1.3} />
      <Plant position={[0.9, 0, 6.3]} scale={1.1} pot={C.navy} />
      <Plant position={[9.3, 0, -1.6]} scale={1.2} leaf={C.olive} />

      {/* ---------- Terrace ---------- */}
      {[
        [-1.6, 9.8],
        [2.6, 9.8],
      ].map(([x, z], i) => (
        <group key={i}>
          <Table position={[x, 0, z]} color={C.cream} r={0.5} />
          <Chair position={[x - 0.8, 0, z]} rotation={Math.PI / 2} color={C.teal} />
          <Chair position={[x + 0.8, 0, z]} rotation={-Math.PI / 2} color={C.teal} />
          <Umbrella position={[x, 0, z]} color={i ? C.yellow : C.terracotta} />
        </group>
      ))}
      <Person position={[-2.4, 0.22, 9.8]} rotation={Math.PI / 2} seated shirt={C.shirt[5]} skin={1} hair={1} />
      <Person position={[3.4, 0.22, 9.8]} rotation={-Math.PI / 2} seated shirt={C.shirt[0]} skin={3} hair={0} />
      <Plant position={[-9.2, 0, 7.9]} scale={1.4} />
      <Plant position={[-4.1, 0, 8.0]} scale={1.1} pot={C.navy} />
      <Plant position={[8.6, 0, 8.3]} scale={1.3} leaf={C.olive} />
      {/* delivery scooter (takeaway & online orders) */}
      <group position={[-10.2, 0, 10.6]} rotation={[0, 0.9, 0]}>
        <Box size={[1.4, 0.3, 0.4]} position={[0, 0.5, 0]} color={C.teal} />
        <Box size={[0.5, 0.5, 0.5]} position={[-0.55, 0.95, 0]} color={accent.path} />
        <Cyl r={0.22} h={0.12} position={[0.5, 0.22, 0]} color={C.ink} />
        <Cyl r={0.22} h={0.12} position={[-0.5, 0.22, 0]} color={C.ink} />
        <Box size={[0.08, 0.5, 0.08]} position={[0.6, 0.9, 0]} color={C.ink} />
        <Box size={[0.5, 0.06, 0.06]} position={[0.6, 1.15, 0]} color={C.ink} />
      </group>

      {/* ---------- Kitchen ---------- */}
      {/* pass counter */}
      <Box size={[8.2, 1.1, 0.7]} position={[-5.1, 0.55, -2.6]} color={C.steel} roughness={0.4} metalness={0.6} surface="steel" />
      <Box size={[8.2, 0.1, 0.9]} position={[-5.1, 1.15, -2.6]} color={C.steel} roughness={0.3} metalness={0.7} surface="steel" />
      {/* heat lamps above the pass */}
      <Box size={[6, 0.1, 0.3]} position={[-5.1, 2.3, -2.6]} color={C.ink} />
      {[-7.4, -5.9, -4.4, -2.9].map((x) => (
        <Cyl key={x} r={0.03} h={0.6} position={[x, 2.0, -2.6]} color={C.ink} />
      ))}
      {[-7.4, -5.9, -4.4, -2.9].map((x) => (
        <mesh key={`l${x}`} position={[x, 1.72, -2.6]}>
          <coneGeometry args={[0.18, 0.2, 14, 1, true]} />
          <meshStandardMaterial color={C.mustard} emissive={C.yellow} emissiveIntensity={0.35} side={THREE.DoubleSide} />
        </mesh>
      ))}
      {/* plates on the pass */}
      {[-7.6, -7.1, -3.1].map((x) => (
        <Cyl key={x} r={0.17} h={0.03} position={[x, 1.22, -2.6]} color={C.white} />
      ))}
      {/* prep island */}
      <Box size={[3.4, 1.0, 1.1]} position={[-5, 0.5, -4.6]} color={C.steel} roughness={0.4} metalness={0.6} surface="steel" />
      <Box size={[3.5, 0.08, 1.2]} position={[-5, 1.04, -4.6]} color={C.steelDark} roughness={0.3} metalness={0.7} surface="steel" />
      <Box size={[0.5, 0.04, 0.35]} position={[-4.3, 1.1, -4.5]} color={C.woodLight} />
      <Ball r={0.07} position={[-5.6, 1.15, -4.5]} color="#d64545" />
      <Ball r={0.07} position={[-5.4, 1.15, -4.7]} color={C.green} />
      {/* range against the back wall + hood */}
      <Box size={[5.2, 1.0, 1.0]} position={[-6, 0.5, -6.5]} color={C.steel} roughness={0.4} metalness={0.6} surface="steel" />
      <Box size={[5.2, 0.06, 1.0]} position={[-6, 1.03, -6.5]} color={C.ink} />
      {[-7.8, -7.0, -6.2, -5.4, -4.6].map((x) => (
        <Cyl key={x} r={0.16} h={0.04} position={[x, 1.08, -6.4]} color="#3a3f47" />
      ))}
      <Cyl r={0.3} h={0.22} position={[-7.0, 1.2, -6.4]} color={C.steelDark} />
      <Cyl r={0.26} h={0.3} position={[-5.4, 1.24, -6.4]} color="#5a5f66" />
      <Box size={[5.4, 0.6, 1.2]} position={[-6, 2.6, -6.5]} color={C.steelDark} roughness={0.35} metalness={0.6} surface="steel" />
      {/* fridge with a door seam and handle, and shelving */}
      <Box size={[1.1, 2.2, 1.0]} position={[-9.4, 1.1, -5.6]} color={C.steel} roughness={0.35} metalness={0.6} surface="steel" />
      <Box size={[0.02, 2.0, 0.02]} position={[-9.4, 1.1, -5.09]} color="#6e757c" roughness={0.5} />
      <Box size={[0.04, 0.6, 0.04]} position={[-9.15, 1.3, -5.06]} color="#6e757c" roughness={0.3} metalness={0.7} />
      <Box size={[1.4, 0.06, 0.5]} position={[-2.0, 1.9, -6.6]} color={C.woodLight} />
      <Box size={[1.4, 0.06, 0.5]} position={[-2.0, 2.5, -6.6]} color={C.woodLight} />
      {[-2.4, -2.0, -1.6].map((x) => (
        <Cyl key={x} r={0.1} h={0.2} position={[x, 2.04, -6.6]} color={C.white} />
      ))}

      {/* ---------- Manager station ---------- */}
      <Box size={[1.3, 1.08, 0.6]} position={[2.8, 0.54, -3.6]} color={C.woodDark} />
      <Box size={[1.4, 0.06, 0.7]} position={[2.8, 1.1, -3.6]} color={C.woodLight} />
      <Cyl r={0.08} h={1.9} position={[3.5, 0.95, -5.2]} color={C.ink} />
      <Plant position={[1.4, 0, -6.3]} scale={1.2} />

      {/* ---------- Lounge ---------- */}
      <Lounge />

      {/* ---------- Surroundings ---------- */}
      <Tree position={[-14.5, 0, 3.5]} scale={1.2} />
      <Tree position={[-13.5, 0, -4]} scale={0.9} leaf={C.olive} />
      <Tree position={[-15.5, 0, 10.5]} scale={1.0} />
      <Tree position={[-6, 0, -11.5]} scale={1.1} leaf={C.olive} />
      <Tree position={[4, 0, -12]} scale={1.2} />
      <Tree position={[11, 0, 13.5]} scale={1.0} />
      {/* hedges */}
      <Box size={[0.7, 0.6, 5]} position={[-11.4, 0.3, 2]} color={C.greenDark} surface="grass" metres={1} radius={0.12} />
      <Box size={[6, 0.6, 0.7]} position={[6, 0.3, 12.6]} color={C.greenDark} surface="grass" metres={1} radius={0.12} />
      {/* bicycle rack posts */}
      {[11.4, 12.0, 12.6].map((x) => (
        <Box key={x} size={[0.06, 0.7, 0.5]} position={[x, 0.35, 10]} color={C.steelDark} />
      ))}
      <ExtendedWorld />
    </Batch>
  );
}
