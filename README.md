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

## Two design variants

The page ships as two complete, independent designs. They start out identical; edit one
and the other is untouched.

| Variant | Lives in | Composed by |
| --- | --- | --- |
| 01 | `src/components/{nav,experience,sections}` | `src/components/SiteV1.tsx` |
| 02 | `src/components/v2/**` | `src/components/v2/SiteV2.tsx` |

`src/components/Site.tsx` picks between them. Switch with the bottom-left control, or with
`?variant=a` / `?variant=b`; the choice is kept in localStorage. Shared by both: `globals.css`,
`src/components/ui/*` and `src/lib/images.ts`, so a change there affects both variants.

## Where things live

Paths below are for Variant 01; Variant 02 mirrors them under `src/components/v2/`.

| Path | What |
| --- | --- |
| `src/app/page.tsx` | Renders the selected variant plus the switch |
| `src/app/globals.css` | Colour tokens, type, buttons, reveal/animation utilities (shared) |
| `src/components/nav/Navbar.tsx` | Sticky navigation + logo mark |
| `src/components/experience/Experience.tsx` | Pinned hero + 7-stage story: scroll timeline, DOM overlays |
| `src/components/experience/stages.ts` | Stage copy (numbers, titles, descriptions) and timeline units |
| `src/components/experience/world/layout.ts` | Zone centres, **pathway corner points**, **camera keyframes** and the owner's desk |
| `src/components/experience/world/Building.tsx` | The café/restaurant environment |
| `src/components/experience/world/Extended.tsx` | Café lounge and details, the street, and the owner's office across the road |
| `src/components/experience/world/Foliage.tsx` | Pine trees (three sizes), leafy potted plants and bushes |
| `src/components/experience/world/Actors.tsx` | Animated people, devices, screens and payment confirmations |
| `src/components/experience/world/Pathway.tsx` | The dotted orange connector, head pulse, hub cube and rays |
| `src/components/experience/world/Highlights.tsx` | Warm light over the active zone |
| `src/components/experience/world/Scene.tsx` | Canvas, lights, camera rig |
| `src/components/sections/*` | Lower-page sections (challenges → footer) |
| `src/components/variant/*` | Variant store and the bottom-left switch (shared) |
| `src/lib/images.ts` | **All placeholder photography in one map** (shared) |

## Replacing placeholder imagery

Every photo on the page is referenced by key from `src/lib/images.ts` (currently Unsplash URLs). Swap a URL for a local file under `public/` or your CDN and the section updates. If you move to a different remote host, add it to `images.remotePatterns` in `next.config.ts`.

## Tuning the 3D story

- **Camera per stage**: edit `cameras` in `layout.ts` (index 0 = hero, 1–7 = stages, 8 = final hold). The rig travels to key `k` during the first 60% of scroll unit `k`, then holds.
- **Pathway route**: edit `path` in `layout.ts`; each point is tagged with the stage that reveals it. Corners are rounded by `orthoCurve`.
- **Stage length**: each stage is one viewport height of scroll (`TOTAL_UNITS` in `stages.ts`).
- **Reduced motion**: idle drift, bobbing and pulses are disabled; the camera snaps instead of easing.
- Rendering pauses when the story section is off screen.

## Content notes

- No testimonials, statistics, customer logos or partner integrations are invented. The proof section states that real stories are coming.
- Payments copy names Stripe for online payments and ShopCube-supplied card terminals only.
