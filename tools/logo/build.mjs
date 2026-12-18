// Builds the Chibethpee logo as pure-path SVGs (no font dependency).
// Usage: node build.mjs   → writes to ../../public/assets/img/
import opentype from 'opentype.js';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '../../public/assets/img');
mkdirSync(out, { recursive: true });
const load = (pkg, file) => {
  const buf = readFileSync(join(here, 'node_modules/@fontsource', pkg, 'files', file));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};
const serif = load('playfair-display', 'playfair-display-latin-900-normal.woff');
const sans = load('archivo', 'archivo-latin-700-normal.woff');

const C = { red: '#A33A2E', redDark: '#7A2A21', navy: '#1F3349', cream: '#F7F0DC' };

// Glyph path for text, placed so its bbox top-left lands at (x, y), with optional horizontal scale.
function textPath(font, text, size, x, y, { sx = 1, spacing = 0 } = {}) {
  const p = font.getPath(text, 0, 0, size, { letterSpacing: spacing });
  const b = p.getBoundingBox();
  const d = p.toPathData(2);
  const w = (b.x2 - b.x1) * sx, h = b.y2 - b.y1;
  return { d, w, h, transform: `translate(${(x - b.x1 * sx).toFixed(2)} ${(y - b.y1).toFixed(2)}) scale(${sx} 1)` };
}
// Same text sized to an exact width.
function fitWidth(font, text, width, x, y, opts = {}) {
  const probe = textPath(font, text, 100, 0, 0, opts);
  return textPath(font, text, 100 * width / probe.w, x, y, opts);
}

// "Inline" engraving: fat outer body, thin contrasting rule, then the glyph itself on top.
let SIMPLE = false; // small-size variants: flat fills, no inline, no shadows
function engraved(g, body, rule, { outer = 7, line = 1.6 } = {}) {
  const t = `transform="${g.transform}"`;
  if (SIMPLE) return `<path ${t} d="${g.d}" fill="${body}"/>`;
  return `
    <path ${t} d="${g.d}" fill="${body}" stroke="${body}" stroke-width="${outer}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
    <path ${t} d="${g.d}" fill="none" stroke="${rule}" stroke-width="${line * 2}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
    <path ${t} d="${g.d}" fill="${body}"/>`;
}

// ---- Mark: chamfered red banner + overlapping CB monogram ----
const BW = 200, BH = 132, CH = 34; // block size, chamfer
const blockPts = `0,0 ${BW},0 ${BW},${BH - CH} ${BW - CH},${BH} 0,${BH}`;
function fitHeight(font, text, height, x, y, opts = {}) {
  const probe = textPath(font, text, 100, 0, 0, opts);
  return textPath(font, text, 100 * height / probe.h, x, y, opts);
}
// C on the left filling the block height; B nests into the C's opening, a touch lower (as on the letterhead).
const gC = fitHeight(serif, 'C', 104, 14, 12);
const gB = fitHeight(serif, 'B', 96, 14 + gC.w * 0.7, 26);

function mark({ shadow = true } = {}) {
  return `
  <g class="mark">
    ${shadow && !SIMPLE ? `<polygon points="${blockPts}" transform="translate(5 5)" fill="${C.navy}"/>` : ''}
    <polygon points="${blockPts}" fill="${C.red}"/>
    <g ${SIMPLE ? '' : 'filter="url(#lift)"'}>
      ${engraved(gC, C.cream, C.red)}
      ${engraved(gB, C.cream, C.red)}
    </g>
  </g>`;
}

// ---- Wordmark ----
const WX = BW + 22;
const word = textPath(serif, 'CHIBETHPEE', 104, WX, 4, { sx: 0.86, spacing: 0.02 });
const sub = fitWidth(sans, 'INTEGRATED RESOURCES (NIG.) LIMITED', word.w, WX + 2, word.h + 16, { spacing: 0.02 });
const totalW = Math.ceil(WX + word.w + 10), totalH = Math.ceil(Math.max(BH + 6, word.h + 16 + sub.h + 4));

const defs = (wordFill) => `
  <defs>
    <linearGradient id="wordGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${wordFill[0]}"/><stop offset="1" stop-color="${wordFill[1]}"/>
    </linearGradient>
    <filter id="lift" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="1.5" dy="2" stdDeviation="1.2" flood-color="#3a0d08" flood-opacity=".45"/>
    </filter>
  </defs>`;

function full({ reversed = false } = {}) {
  const wordFill = reversed ? [C.cream, '#E9DDBA'] : [C.red, C.redDark];
  const subFill = reversed ? C.cream : C.navy;
  const shadowCol = reversed ? '#0d1826' : C.navy;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 ${totalW + 8} ${totalH + 8}" role="img" aria-labelledby="t">
  <title id="t">Chibethpee Integrated Resources (Nig.) Limited</title>${defs(wordFill)}
  ${mark({ shadow: !reversed })}
  <g class="word">
    ${SIMPLE ? '' : `<path transform="translate(2.5 2.5) ${word.transform}" d="${word.d}" fill="${shadowCol}" opacity="${reversed ? .6 : .9}"/>`}
    ${engraved(word, 'url(#wordGrad)', reversed ? C.navy : C.cream, { outer: 4, line: 0.9 })}
  </g>
  <path transform="${sub.transform}" d="${sub.d}" fill="${subFill}"/>
</svg>\n`;
}

const markOnly = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 ${BW + 13} ${BH + 13}" role="img" aria-labelledby="t">
  <title id="t">Chibethpee CB monogram</title>${defs([C.red, C.redDark])}
  ${mark()}
</svg>\n`;

writeFileSync(join(out, 'logo.svg'), full());
writeFileSync(join(out, 'logo-reversed.svg'), full({ reversed: true }));
writeFileSync(join(out, 'logo-mark.svg'), markOnly());
SIMPLE = true;
writeFileSync(join(out, 'logo-simple.svg'), full());
writeFileSync(join(out, 'logo-simple-reversed.svg'), full({ reversed: true }));
writeFileSync(join(out, 'favicon.svg'), markOnly());
console.log('wrote logo, logo-reversed, logo-mark, logo-simple, logo-simple-reversed, favicon (.svg)', { totalW, totalH });
