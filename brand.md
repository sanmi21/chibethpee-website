# Chibethpee Integrated Resources: Brand Notes (Step 1)

## Sources
- `public/assets/source/letterhead-photo-1.jpg`: phone photo of printed letterhead (CCTV quotation, 18 Dec 2025). Used for sampling.
- `public/assets/source/letterhead-photo-2.jpg`: same letterhead, rotated. Used to confirm details.
- `public/assets/source/company-profile.docx`: "Expression of Interest for CHAI Services Solicitation" (the copy source).
- **No standalone logo file was provided.** The logo exists only inside the letterhead photo.

## Palette
Sampled from the pixels of photo 1 (JPEG, 960×1280). I filtered the pixels by hue and ignored the outline and anti-alias pixels. The paper is light green and the lighting is warm, so all samples have a green/yellow cast. Corrected values are given and the raw samples are kept for reference. **Replace these with values from a vector logo when one is available.**

| Role | Hex | Raw sample | Where |
|---|---|---|---|
| Primary (brick red) | `#A33A2E` | `#A44E42` (avg of 6,226 px) | "CB" block, "CHIBETHPEE" wordmark, office headings |
| Primary dark | `#7A2A21` | `#7E452D` (darkest 40% of wordmark) | hover, small text |
| Secondary (navy) | `#1F3349` | `#293D31` (darkest 30%, thin text, heavy green cast) | "INTEGRATED RESOURCES (NIG.) LIMITED", tagline |
| Accent (cream) | `#F7F0DC` | `#F0E4B4`–`#FCF0C0` | "CB" monogram letters |
| Soft bg (paper green) | `#E6F0C8` | n/a (paper stock) | optional section tint |
| Text | `#1C1C1C` | n/a | body |
| Muted text | `#5E5A55` | n/a | captions |
| Background | `#FFFFFF` / `#F7F0DC` | n/a | page / alt sections |

## Contrast (WCAG 2.x, AA = 4.5 normal / 3.0 large)
| Pair | Ratio | Result |
|---|---|---|
| Red `#A33A2E` on white | 6.56 | ✅ AA |
| Red on cream | 5.76 | ✅ AA |
| White / cream on red (buttons) | 6.56 / 5.76 | ✅ AA |
| Navy on white | 12.90 | ✅ AAA |
| Cream on navy | 11.33 | ✅ AAA |
| **Red on navy** | **1.97** | ❌ fails. Use `#E8897F` (5.11) for red text on navy |
| Muted `#5E5A55` on white / cream | 6.84 / 6.01 | ✅ AA |
| Text on paper green | 14.33 | ✅ AAA |

## Company facts (from profile + letterhead only)
- **Name:** Chibethpee Integrated Resources (Nig.) Limited. The profile spells it "INTERGRATED" and the sign-off spells it "CHIBUTHPELE". These look like typos; the letterhead form is used.
- **Letterhead tagline:** "Supplier Building Materials, Plumbing & Electrical Materials and General Contractors."
- **Positioning (profile):** a firm of professionals delivering Facility Management across construction works, security/surveillance installation and maintenance, and machinery/infrastructure maintenance.
- **Audience:** corporate, government and non-government organisations, and individuals. Strongest with embassies and international NGOs.
- **Origin:** founded by the MD after 17+ years running projects for embassies as General Manager of Ambinab Nig Ltd.
- **Services (14):** Turnkey projects (design, build, manage); facility management; janitorial and housekeeping; fumigation and pest control; security upgrades (CCTV, access control, burglary and fire alarms); metal works; remodelling, renovation and construction; mechanical and plumbing; electrical; HVAC; joinery; generators; appliances; swimming pool maintenance and chemicals.
- **Clients / proof:** US Embassy Abuja & Lagos; USAID Abuja; Clinton Health Access Initiative, Abuja; Clinton Foundation (Kano, Port Harcourt); ICRC Abuja (+ Jos per letterhead); Nigeria Infrastructure Advisory Facility (UKAID); CDC Abuja. Track record via Ambinab: US Embassy maintenance 1999–2007, USAID 2003–2007, security bollards/barriers 2003–2016.
- **Other proof:** 10+ trained staff later joined the US Embassy Facility Maintenance section. BPA with US Embassy Abuja (painting, security doors, maintenance) "through March 2020". Built FM200 and upgraded security at the US Embassy facility, Suite Emmanuel Plaza, Utako. Facility managers of the USAID office, 26 Agadez St, Wuse 2. Cross-border work: US Embassy upgrades in Cotonou (Benin) and Accra (Ghana).
- **People:** Bethel Onyema, MD/CEO. (Letter signatory: Adewumi Christopher, Snr IT Engineer.)
- **Contact:**
  - Lagos: KM 3 Lagos–Badagry Expressway, opp. General Filling Station, Alafia Bus Stop, Lagos. Tel 0803 330 3535
  - Abuja: Air Waves Hotel, Durban Street, off Adetokunbo Ademola Crescent, Wuse II, Abuja. Tel 0809 455 4514
  - Email: chibethpee@yahoo.com
- **Tone:** formal, respectful, proud of long-standing relationships; emphasises safety, professionalism and "services that stand the test of time".

## Decisions (18 Dec 2026)
- Lead message: **facility management** (from the profile). The letterhead's supplier tagline is not used as the lead.
- Logo: **redrawn as vector SVG** from the letterhead (`tools/logo/build.mjs`, run `node build.mjs` in that folder). Fonts are Playfair Display Black (CB + wordmark, squeezed to 86% width) and Archivo Bold (sub-line), both SIL Open Font License. All text is converted to paths, so no font is needed to display them. Files in `public/assets/img/`:
  - `logo.svg` (full, engraved inline + shadows, for sizes ≥ ~80px tall) and `logo-reversed.svg` (for navy)
  - `logo-simple.svg` / `logo-simple-reversed.svg` (flat, for headers and small sizes)
  - `logo-mark.svg` (CB monogram) and `favicon.svg` (flat monogram)
  - `logo-letterhead.png` is the original photo crop, kept for reference only.
  - This is a faithful re-interpretation, not the designer's master file. Replace it if the original artwork turns up.
- Stack: **Astro 5** (Astro 7 needs the MSVC runtime, which is missing on this PC). Deploy: **FTPS** to the existing hosting and domain.
- Scope v1: **single landing page** (not four pages). Direction **A + B's stats panel**.
- Media: CCTV project photos and the control-room video from the user's folder, optimised into `public/assets/media/`. A phone screenshot with payment details was found in the folder and deliberately not used.
- Visual direction mockups: `directions/index.html` (A corporate, B bold, C warm).

## Open questions (do not invent)
1. ~~Lead message~~: decided, facility management.
2. The US Embassy BPA ran "through March 2020". Is it still current, or should it be shown as past work?
3. Do we have permission to name the clients publicly (US Embassy, USAID, ICRC, CHAI, CDC)? Can logos be used?
4. Founding / registration year (RC number)? Staff headcount?
5. Is there a vector or high-res logo file? A domain name and a non-Yahoo email?
6. Team page: anyone besides the MD/CEO?
