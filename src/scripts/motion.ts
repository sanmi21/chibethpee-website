// One small motion + interaction layer. No libraries.
// Everything degrades: without JS the page is fully visible and usable;
// with prefers-reduced-motion, reveals and count-ups are skipped and video never autoplays.

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

/* ── Header: solid-on-scroll ─────────────────────────────── */
const header = $<HTMLElement>('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ── Mobile menu ─────────────────────────────────────────── */
const menuBtn = $<HTMLButtonElement>('[data-menu-btn]');
const nav = $<HTMLElement>('[data-nav]');
if (menuBtn && nav) {
  const set = (open: boolean) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    const t = menuBtn.querySelector('.menu-text');
    if (t) t.textContent = open ? 'Close' : 'Menu';
  };
  menuBtn.addEventListener('click', () => set(menuBtn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) set(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { set(false); menuBtn.focus(); } });
}

/* ── Nav: animated active-section indicator ──────────────── */
const links = $$<HTMLAnchorElement>('[data-nav-link]');
const indicator = $<HTMLElement>('[data-indicator]');
const moveIndicator = (link?: HTMLAnchorElement) => {
  links.forEach((l) => l.removeAttribute('aria-current'));
  if (!indicator) return;
  if (!link) { indicator.style.setProperty('--io', '0'); return; }
  link.setAttribute('aria-current', 'true');
  const navBox = indicator.parentElement!.getBoundingClientRect();
  const box = link.getBoundingClientRect();
  indicator.style.setProperty('--ix', `${box.left - navBox.left}px`);
  indicator.style.setProperty('--iw', `${box.width / 100}`);
  indicator.style.setProperty('--io', '1');
};
const sections = links.map((l) => $<HTMLElement>(l.hash)).filter(Boolean) as HTMLElement[];
let current: HTMLAnchorElement | undefined;
const sectionObserver = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const link = links.find((l) => l.hash === `#${e.target.id}`);
    if (e.isIntersecting) current = link;
    else if (current === link) current = undefined;
  }
  moveIndicator(current);
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach((s) => sectionObserver.observe(s));
addEventListener('resize', () => moveIndicator(current));

/* ── Section reveals (only [data-reveal]) ────────────────── */
if (!reduced) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal]').forEach((el) => io.observe(el));
} else {
  $$('[data-reveal]').forEach((el) => el.classList.add('is-in'));
}

/* ── Count-up: real numbers only ─────────────────────────── */
const counters = $$<HTMLElement>('[data-count]');
if (!reduced) {
  const ease = (t: number) => 1 - Math.pow(1 - t, 3);
  const run = (el: HTMLElement) => {
    const to = Number(el.dataset.count), suffix = el.dataset.suffix ?? '';
    const t0 = performance.now(), dur = 600 + to * 12;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = `${Math.round(to * ease(p))}${p === 1 ? suffix : ''}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { run(e.target as HTMLElement); io.unobserve(e.target); }
  }, { threshold: 0.6 });
  counters.forEach((el) => { el.textContent = '0'; io.observe(el); });
}

/* ── Hero photo: link numbered spots and legend rows ─────── */
const spotRoot = $('[data-spots]');
if (spotRoot) {
  const hot = (i: string | null) => $$('[data-spot]', spotRoot).forEach((el) => el.classList.toggle('is-hot', (el as HTMLElement).dataset.spot === i));
  spotRoot.addEventListener('pointerover', (e) => hot((e.target as HTMLElement).closest<HTMLElement>('[data-spot]')?.dataset.spot ?? null));
  spotRoot.addEventListener('pointerleave', () => hot(null));
}

/* ── Cursor-aware highlight ──────────────────────────────── */
if (matchMedia('(hover: hover)').matches) {
  document.addEventListener('pointermove', (e) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-glow]');
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
}

/* ── Sticky install story: swap the frame as steps scroll past ── */
const story = $('[data-story]');
if (story) {
  const steps = $$<HTMLElement>('[data-step]', story);
  const media = $$<HTMLElement>('[data-media]', story);
  const counter = $<HTMLElement>('[data-counter]', story);
  const video = $<HTMLVideoElement>('[data-story-video]', story);
  const toggle = $<HTMLButtonElement>('[data-vid-toggle]', story);
  let userPaused = false;
  const desktop = matchMedia('(min-width: 960px)');

  const syncVideo = (active: boolean) => {
    if (!video || !toggle) return;
    toggle.hidden = !active;
    if (active && !reduced && !userPaused && desktop.matches) video.play().catch(() => {});
    else video.pause();
    toggle.textContent = video.paused ? 'Play video' : 'Pause video';
  };
  toggle?.addEventListener('click', () => {
    if (!video) return;
    if (video.paused) { userPaused = false; video.play().catch(() => {}); } else { userPaused = true; video.pause(); }
    toggle.textContent = video.paused ? 'Play video' : 'Pause video';
  });
  video?.addEventListener('play', () => toggle && (toggle.textContent = 'Pause video'));
  video?.addEventListener('pause', () => toggle && (toggle.textContent = 'Play video'));

  const activate = (i: number) => {
    steps.forEach((s, j) => s.classList.toggle('is-active', i === j));
    media.forEach((m, j) => m.classList.toggle('is-active', i === j));
    if (counter) counter.textContent = String(i + 1).padStart(2, '0');
    const m = media[i];
    syncVideo(!!m?.querySelector('video'));
  };
  const stepObserver = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) activate(steps.indexOf(e.target as HTMLElement));
  }, { rootMargin: '-48% 0px -48% 0px' });
  steps.forEach((s) => stepObserver.observe(s));
}
