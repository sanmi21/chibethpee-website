## 2026-12-26 — Client logo captions

- Objective and checkpoint 1 — The [carousel](../src/components/Clients.astro) showed all nine names. Keep only DoD Walter Reed visible and preserve locations and accessible names.
- Checkpoint 2 — Added the caption flag in [client data](../src/data/site.ts) and documented it in the [README](../README.md).
- Checkpoint 3 — Data assertions passed. An isolated Edge preview showed one name per carousel copy and zero horizontal overflow at 1845, 1280, 1024, 768 and 375 px.
- Outcome — Caption change complete. Full Astro build unverified because the offline npm cache lacked zod-to-ts.
