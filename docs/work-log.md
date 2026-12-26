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
