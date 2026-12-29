# Chibethpee Integrated Resources: website (v1)

Single landing page built with Astro 5. Direction: "Site file" (see [UNSLOP.md](UNSLOP.md) for the audit, tokens, motion system and changelog).
Brand notes and sources: [brand.md](brand.md).

## Commands (run inside this `code` folder)
| Command | What it does |
|---|---|
| `npm run dev` | Local preview at http://localhost:4321 |
| `npm run build` | Builds the static site into `dist/` |
| `npm run deploy:check` | Tests the FTPS login and lists the server folder (uploads nothing) |
| `npm run deploy` | Builds, then uploads `dist/` to the server over FTPS |
| `npm run logo` | Regenerates the SVG logos (needs `npm install` in `tools/logo` first) |

### First deploy
1. Copy `.env.deploy.example` to `.env.deploy` and fill in host, username, password and remote folder. This file is git-ignored.
2. Run `npm run deploy:check`. It should list your server's web folder.
3. Run `npm run deploy`.

> Astro is pinned to v5. Astro 7 needs the Microsoft Visual C++ Redistributable, which isn't installed on this PC.

## Layout
- `src/pages/index.astro`: assembles the page from `src/components/*` in the company profile's order: Hero, About, Services, Clients, Record (timeline), Reach (beyond Nigeria), People (safety), Contact. Every section is full width.
- `src/scripts/motion.ts`: nav, mobile menu, reveals, count-ups, sticky story, cursor highlight
- `src/data/site.ts`: all company facts (contacts, services, clients). Edit copy here.
- `src/styles/tokens.css` / `global.css`: brand colours and styles
- `public/assets/img`: SVG logos + favicon. `public/assets/media`: optimised photos and video.
- `source-assets/`: working copies of the originals (not deployed)
- `directions/`: the three Step 2 mockups. `tools/logo/`: logo build script.

## Done (v1)
- Brand palette sampled from the letterhead, with WCAG AA contrast checks
- Logo redrawn as vector SVG (full, simple, reversed and monogram versions, plus favicon)
- One responsive landing page: hero, stats, trust strip, about, services (all 14), featured CCTV project (video + 4 photos + installation standards), track record, call-to-action band, contact, footer
- Accessible: skip link, one H1 and logical headings, alt text, keyboard-friendly mobile menu (Esc closes it), visible focus, reduced-motion respected
- Fast: self-hosted fonts, WebP photos, lazy loading, video loads only on play
- FTPS deploy script

## TODO
- [ ] **Deploy**: fill in `.env.deploy` and run `npm run deploy`
- [ ] Set `site` in `astro.config.mjs` to the live domain, then add canonical URL + social share image (og:image)
- [ ] Confirm permission to name clients publicly (US Embassy, USAID, ICRC, CHAI/Clinton Foundation, CDC, NIAF)
- [ ] Confirm consent from the people shown in the project photos
- [ ] Featured project: client name, location, camera count (if publishable)
- [ ] Is the USAID facility-management contract (26 Agadez St) still current? The site presents it as current, as the profile does.
- [ ] Contact form (needs a form handler on the host, e.g. PHP mail or Formspree) and an office map
- [ ] Business email on the domain to replace the Yahoo address
- [ ] Original logo artwork from the designer, if available
- [ ] Unused media: two short crew videos (heavy filter, low resolution) and a posed hi-vis photo were left out

## Client logo captions

In [client data](src/data/site.ts), only DoD Walter Reed uses `showName: true`. The [carousel](src/components/Clients.astro) uses the other names as image alt text and keeps the introduction visible while omitting location labels.

## Security doors

The first entry in [doors](src/data/site.ts) supplies the homepage card and centre photo in the [gallery](src/pages/doors.astro) header. The next two flank it on desktop. Each entry needs matching `-600.webp` and `-1200.webp` files in `public/assets/media/doors/`. Check the first card, style filters and full-screen viewer after reordering.
