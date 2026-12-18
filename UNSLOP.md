# Unslop pass: Chibethpee landing page

**Context applied.** Product: Chibethpee Integrated Resources, a facility maintenance, construction and CCTV contractor in Lagos and Abuja. Audience: procurement and facility managers at embassies, NGOs, government and companies. The one action: **request a quotation** (email, with phone as the fallback). Stack: Astro 5 + plain CSS + about 150 lines of vanilla TS, no animation library.
The prompt targets AI products. Here, "show the product" means **show the work**: real site photos and video.

---

## 1. Slop audit (previous v1)

### Visual
| Item | Verdict | Why |
|---|---|---|
| Red offset block-shadow behind the hero photo | CUT | Decoration with no meaning. |
| Floating stats card with a large drop shadow over the hero edge | REPLACE | The template "stats strip". Now a hairline-ruled facts row inside the hero. |
| Six identical service cards with circle icons | REPLACE | The textbook 3-up feature grid. Now a numbered index with no icons. |
| Hand-drawn icons (hammer, wrench, bolt, shield) | CUT | A mismatched set that said nothing the words didn't. |
| Heavy box-shadows, 6px radius everywhere | REPLACE | Now 1px borders and a 2px radius. |
| Red rule plus uppercase eyebrow on every section | REPLACE | A repeated template tic. Now numbered drawing-sheet labels (`02 Featured work`). |
| Full navy hero block | REPLACE | Navy is now used once, for the contact section. The page is paper-neutral. |
| Libre Baskerville + Source Sans | REPLACE | A safe "corporate serif" pairing. Now Archivo (condensed, heavy) + IBM Plex Sans/Mono. |
| Paper-green tint | CUT | A second accent nobody needed. |
| Redrawn SVG logo | KEEP | It's the brand. |
| Real project photos and video | KEEP | The strongest asset on the page. Now the backbone of the page. |

### Copy
| Item | Verdict | Why |
|---|---|---|
| "Professional services that stand the test of time." | REPLACE | A cliché that doesn't say what they do. Now "Facility maintenance, construction and CCTV in Lagos and Abuja." |
| "Facility services, under one roof" | REPLACE | Stock phrase. Now "What we take on". |
| "Why clients choose us" | CUT | A template heading. The facts now stand on their own. |
| "Need a facility partner you can trust?" | CUT | Generic CTA band. |
| Service blurbs ("Keeping offices… clean, safe and ready for use") | CUT | Filler that restated the list. |
| "14 specialist services under one roof" stat | CUT | Counting your own services isn't proof. |
| "Trusted on projects for…" text strip | REPLACE | Unspecific. Now a dated ledger saying what was done, where and when. |
| Long About paragraphs | REPLACE | Cut to one pull fact plus two sentences. |
| Word count | — | **757 → 455 visible words (−40%)**. |

### Layout
| Item | Verdict | Why |
|---|---|---|
| Hero → stats → logos → about → 6 cards → project → clients → CTA band → contact | REPLACE | The template sequence, every section the same rhythm. |
| Everything centred or evenly split | REPLACE | Now asymmetric 7/5 and 4/8 grids, a sticky side-by-side story, and an editorial ledger. |
| Five competing CTAs ("Request a quote", "Our services", "Call Abuja", "Call Lagos", "Contact us") | REPLACE | Now one action everywhere: **Request a quote/quotation**, with phone as plain text links. |
| Photo gallery grid at the bottom of the project | REPLACE | Photos now carry the scroll story, one per step. |

### Motion
| Item | Verdict | Why |
|---|---|---|
| None, apart from smooth scroll | REPLACE | Nothing guided the eye. A small, purposeful system was added (see section 4). |

---

## 2. Design direction: "Site file"

The page reads like a contractor's handover file, not a brochure. Off-white paper, ink-navy text and **one** accent, the brick red from the CB banner, used only for the action, step numbers and markers. Headlines are set in condensed, heavy Archivo. Every section is numbered and labelled in IBM Plex Mono like a drawing sheet, and records sit in ruled ledgers. Real site photography carries the argument. Motion is mechanical and brief, like equipment switching on, never decorative.

### Tokens (single source: `src/styles/tokens.css`)
| Token | Value | Use | Contrast |
|---|---|---|---|
| `--bg` | `#F6F4EF` | paper | — |
| `--surface` | `#FFFFFF` | photo frames, row hover | — |
| `--border` | `#E2DDD2` | 1px hairlines | — |
| `--text` | `#14202D` | ink | 14.99:1 on bg |
| `--text-muted` | `#5A6270` | secondary text | 5.59:1 on bg |
| `--accent` | `#A33A2E` | action, numbers, markers | 5.97:1 on bg |
| `--accent-contrast` | `#FFFFFF` | text on accent | 6.56:1 |
| `--ink-bg` / `--ink-text` / `--ink-muted` / `--ink-accent` | `#1F3349` / `#F3EFE6` / `#AEB8C6` / `#EE9A8E` | contact section only | 11.24 / 6.43 / 5.93 |

- **Type:** Archivo Variable (width axis at 82%, weight 760, tracking −0.022em) for display. IBM Plex Sans 400/500/600 for text. IBM Plex Mono 500 for labels and figures. Major-third (1.25) scale on a 17px base, with fluid top steps. Text measure capped at about 64ch.
- **Space:** 8px grid (`--s1`…`--s8`). Section padding clamps from 64 to 128px.
- **Details:** 1px borders, 2px radius, no drop shadows except the hero spot markers' white halo for legibility on photos. No icons apart from one arrow and the menu bars. No dark mode: the brand is paper-and-ink, and a half-done dark mode would be worse than none.

---

## 3. Show the work, not vibes
- **Hero:** a real site photo with numbered callouts: steel cross-arm, bullet camera, lightning arrestor. The legend under the photo links to the markers on hover.
- **02 Featured work:** a sticky, scroll-linked story of how a CCTV system goes up, built from the company's own installation method in the quotation. On desktop the frame swaps photo by photo and ends on the real control-room video. On mobile each step gets its own image, by design.
- **03 Track record:** a ledger of what was done, where and when. No logo wall.

---

## 4. Motion system
- **Durations:** 150ms micro · 250ms UI · 550ms reveals. **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` everywhere. No bounce.

| Moment | What moves | Why it's there |
|---|---|---|
| Hero headline | Lines rise from a clip, staggered 90ms (desktop). A single fade on mobile, where the lines reflow. | Sets reading order |
| Hero photo | Scale 1.04→1 and blur 10px→0, after the headline | The work "comes into focus" |
| Hero markers | Pop in after the photo settles | Points at what matters |
| Facts | 17+, 10+, 3 count up once when visible | Real numbers only |
| Nav | Header goes frosted/solid after 8px of scroll. A red indicator slides to the section in view. | Orientation |
| Install story | Frame crossfades with a slight scale, an accent bar grows on the active step, the counter updates, the video plays only while its step is active | The scroll-linked story |
| Buttons | Lift 1px on hover, press to 0.98, arrow nudges | Tactile feedback |
| Services index | Cursor-following soft highlight (transform + opacity on a pseudo-element) | Shows the row is "live" under the pointer |
| Section heads, rows | One 16px rise and fade on first view | Pacing, not decoration |

- Only `transform` and `opacity` animate, plus `filter` once in the hero and colour on two text states.
- **Reduced motion:** no reveals, no count-ups, no headline/photo animation, no autoplay. The content is simply there.
- **Left out on purpose:** magnetic CTA (it added nothing), accordion (there's no FAQ, and making one up would be inventing content), parallax, scroll-jacking.

---

## 5. Changelog
- **Cut:**
  - The red hero shadow, the floating stats card and the CTA band.
  - Six icon cards and every icon.
  - "Why clients choose us", the "14 services" stat, the bottom gallery and the paper-green colour.
  - Three of five CTAs and 40% of the words.
- **Replaced:**
  - Hero → plain headline, numbered photo callouts and a facts row.
  - Logo strip → dated ledger.
  - Cards → numbered index.
  - Project block → sticky install story.
  - Section eyebrows → drawing-sheet labels.
  - Serif pairing → Archivo + Plex.
  - Navy-heavy palette → paper-neutral with one accent.
- **Kept:** the logo, every real photo and the video, all facts (unchanged in substance), the contact details and the one action.
- **Structure:** the page is now components (`Header`, `Hero`, `InstallStory`, `Record`, `Services`, `Origin`, `Contact`), with all copy and facts in `src/data/site.ts` and all tokens in `tokens.css`.
- **Facts check:** nothing new was claimed. Install steps paraphrase the company's own quotation. Photo callouts describe what's visible.
- **Superseded:** `directions/*.html` (Step 2 mockups) used the old token names and no longer render their colours. They're kept only for reference.

## 6. "Could this appear on any other site unchanged?"
| Section | Test |
|---|---|
| Hero | No: their photo, their cities, their clients. |
| 02 Install story | No: their method and their site photos. |
| 03 Record | No: named clients, places and years. |
| 04 Services | Mostly no. The grouping and items are theirs. It's the most generic section, which is fine for an index. |
| 05 About | No: the staff-to-Embassy fact is unique to them. |
| 06 Contact | Their offices and numbers. The headline "Send us the site and the scope. We'll quote." is specific to contracting. |
