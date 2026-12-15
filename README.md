# ShopCube website

Premium marketing site for ShopCube: a hero that opens onto a continuous, scroll-driven 3D hospitality business (seven numbered stages, Vectr-style), followed by an editorial white-and-orange landing page in the HumbleOps visual language.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Lint and type-check:

```bash
npm run lint
npx tsc --noEmit
```

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- Three.js via React Three Fiber + drei for the 3D world
- Fonts: Bricolage Grotesque (display) and Geist (UI) via `next/font`

## Where things live

| Path | What |
| --- | --- |
| `src/app/page.tsx` | Page composition, section order |
| `src/app/globals.css` | Colour tokens, type, buttons, reveal/animation utilities |
| `src/components/nav/Navbar.tsx` | Sticky navigation + logo mark |
| `src/components/experience/Experience.tsx` | Pinned hero + 7-stage story: scroll timeline, DOM overlays |
| `src/components/experience/stages.ts` | Stage copy (numbers, titles, descriptions) and timeline units |
| `src/components/experience/world/layout.ts` | Two world layouts (`COMPACT` for Variant 01, `EXTENDED` for Variant 02): zone centres, **pathway corner points**, **camera keyframes** and the owner's desk |
| `src/components/experience/world/Building.tsx` | The static café/restaurant environment |
| `src/components/experience/world/Extended.tsx` | Variant 02 extras: café lounge and details, the street, and the owner's office across the road |
| `src/components/variant/*` | Variant store (`?variant=a\|b`, persisted in localStorage) and the bottom-left switch |
| `src/components/sections/b/*` | Variant 02 versions of the lower-page sections (animated) |
| `src/components/experience/world/Actors.tsx` | Animated people, devices, screens and payment confirmations |
| `src/components/experience/world/Pathway.tsx` | The orange connector, head pulse, hub cube and rays |
| `src/components/experience/world/Highlights.tsx` | Per-zone floor rings and warm lights |
| `src/components/experience/world/Scene.tsx` | Canvas, lights, camera rig |
| `src/components/sections/*` | Lower-page sections (challenges → footer) |
| `src/lib/images.ts` | **All placeholder photography in one map** |

## Replacing placeholder imagery

Every photo on the page is referenced by key from `src/lib/images.ts` (currently Unsplash URLs). Swap a URL for a local file under `public/` or your CDN and the section updates. If you move to a different remote host, add it to `images.remotePatterns` in `next.config.ts`.

## Tuning the 3D story

- **Two worlds**: Variant 01 renders `COMPACT` (owner's office inside the café, solid orange tube, floor rings). Variant 02 renders `EXTENDED` (street, parked cars, owner's office across the road at `OFFICE`, narrow dotted connector with orthogonal legs, no floor rings). `Scene` takes `extended`, `dotted`, `rings`, `flow` and `mood`.
- **Camera per stage**: edit `cameras` on the world in `layout.ts` (index 0 = hero, 1–7 = stages, 8 = final hold). The rig travels to key `k` during the first 60% of scroll unit `k`, then holds.
- **Pathway route**: edit `path` on the world; each point is tagged with the stage that reveals it. The extended world rounds its corners with `orthoCurve`.
- **Stage length**: each stage is one viewport height of scroll (`TOTAL_UNITS` in `stages.ts`).
- **Reduced motion**: idle drift, bobbing and pulses are disabled; the camera snaps instead of easing.
- Rendering pauses when the story section is off screen.

## Content notes

- No testimonials, statistics, customer logos or partner integrations are invented. The proof section states that real stories are coming.
- Payments copy names Stripe for online payments and ShopCube-supplied card terminals only.
