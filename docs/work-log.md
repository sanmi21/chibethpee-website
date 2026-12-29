## 2026-12-26 — Client logo captions

- Objective and checkpoint 1 — The [carousel](../src/components/Clients.astro) showed all nine names. Keep only DoD Walter Reed visible and preserve locations and accessible names.
- Checkpoint 2 — Added the caption flag in [client data](../src/data/site.ts) and documented it in the [README](../README.md).
- Checkpoint 3 — Data assertions passed. An isolated Edge preview showed one name per carousel copy and zero horizontal overflow at 1845, 1280, 1024, 768 and 375 px.
- Outcome — Caption change complete. Full Astro build unverified because the offline npm cache lacked zod-to-ts.

## 2026-12-26 — Simplify the client carousel

- Checkpoint 1 — Location labels and an introductory sentence remained. Remove both while keeping the heading and DoD Walter Reed caption.
- Checkpoint 2 — Removed the intro, locations and unused styles from [Clients](../src/components/Clients.astro). Updated the [README](../README.md).
- Outcome — Isolated Edge checks at 1845, 1280, 1024, 768 and 375 px showed all nine logos with only DoD Walter Reed captioned and zero horizontal overflow. Astro remains unavailable locally. Changes are local on dev.
- Checkpoint 3 — Restored the original introduction and styling as requested. Verified the component diff only removes location markup and styling apart from a comment. Updated the README. Whitespace checks passed.

## 2026-12-29 — Feature metal and security doors

- Checkpoint 1 — Replace the black fluted cover with the ornate double door. The homepage and gallery intro used separate image references. Two uploads match existing entries and three show the same glossy door.
- Checkpoint 2 — Added seven WebP pairs, moved matching designs forward and linked both covers to the first [gallery entry](../src/data/site.ts). Kept the original photos intact.
- Checkpoint 3 — Verified 21 distinct entries and 42 readable images. Isolated Edge previews of the grid and service cards loaded all images with 0 px overflow at 375, 768, 1024, 1280 and 1845 px. Updated the [README](../README.md).
- Outcome — Local preview ready. Astro is unavailable locally, so the complete page and viewer remain untested.
- Checkpoint 4 — The replacement matched the existing Copper diamond photo byte for byte. Moved it to first place in [site.ts](../src/data/site.ts), with Medallion double second. Edge verified the homepage card, gallery header and first tile on localhost. Both pages had 0 px overflow at 1845, 1280, 1024, 768 and 375 px. All 21 entries remain.
- Checkpoint 5 — Production build passed for both pages with npm run build. Whitespace checks passed.
