// Single source of truth for company facts and copy.
// Every fact here comes from the company profile (Expression of Interest) or the
// letterhead. Nothing is invented. Gaps are marked TODO in /README.md, not on the page.

export const company = {
  name: 'Chibethpee Integrated Resources (Nig.) Limited',
  short: 'Chibethpee',
  email: 'chibethpee@yahoo.com',
  md: { name: 'Bethel Onyema', title: 'MD/CEO' },
};

export const quoteHref = `mailto:${company.email}?subject=${encodeURIComponent('Quotation request')}`;

export const offices = [
  { city: 'Abuja', lines: ['Air Waves Hotel, Durban Street', 'Off Adetokunbo Ademola Crescent', 'Wuse II, Abuja'], phone: '0809 455 4514', tel: '+2348094554514' },
  { city: 'Lagos', lines: ['KM 3 Lagos–Badagry Expressway', 'Opp. General Filling Station', 'Alafia Bus Stop, Lagos'], phone: '0803 330 3535', tel: '+2348033303535' },
];

// Door gallery (/doors/). Names describe what is visible in each photo; no specs or prices are claimed.
export type DoorStyle = 'Contemporary' | 'Wood grain' | 'Classic' | 'Glazed';
export const doors: { file: string; name: string; note: string; style: DoorStyle }[] = [
  { file: '16-copper-diamond', name: 'Copper diamond', note: 'Copper-tone double doors with diamond details along the frame', style: 'Classic' },
  { file: '15-medallion-double', name: 'Medallion double', note: 'Dark metal double doors with twin medallions and a scrolled crown', style: 'Classic' },
  { file: '4-bronze-classical-double', name: 'Bronze classic, double leaf', note: 'Raised mouldings, side leaf and steel pull bar', style: 'Classic' },
  { file: '14-charcoal-raised-panels', name: 'Charcoal panelled', note: 'Charcoal with two raised panels, shown in its frame', style: 'Classic' },
  { file: '17-gold-scroll', name: 'Gold scroll', note: 'Dark double doors with gold scrollwork and a fluted column', style: 'Classic' },
  { file: '13-copper-ornate-double', name: 'Copper ornate, double leaf', note: 'Embossed copper-tone scrollwork, with a side leaf', style: 'Classic' },
  { file: '18-cube', name: 'Graphite cube', note: 'Geometric panels with alternating smooth and textured faces', style: 'Contemporary' },
  { file: '19-slate', name: 'Mottled slate', note: 'Charcoal finish with a silver handle and narrow side panel', style: 'Contemporary' },
  { file: '20-silver-band', name: 'Black with silver band', note: 'Glossy black face with a broad silver band', style: 'Contemporary' },
  { file: '21-walnut-edge', name: 'Walnut with dark trim', note: 'Wood-grain face with a dark ribbed edge, shown open', style: 'Wood grain' },
  { file: '1-black-fluted', name: 'Black fluted', note: 'Matt black with fine vertical fluting', style: 'Contemporary' },
  { file: '2-white-steel-inlay', name: 'White with steel inlays', note: 'Gloss white, four brushed-steel inlay lines', style: 'Contemporary' },
  { file: '3-grey-brushed-grooved', name: 'Brushed grey', note: 'Brushed grey texture with black grooves', style: 'Contemporary' },
  { file: '5-charcoal-grooved', name: 'Charcoal grooved', note: 'Charcoal with horizontal grooves, shown fitted', style: 'Contemporary' },
  { file: '6-rosewood-grain', name: 'Rosewood grain', note: 'Rosewood-grain finish, shown fitted', style: 'Wood grain' },
  { file: '7-walnut-grain', name: 'Walnut grain', note: 'Walnut-grain finish, flush face', style: 'Wood grain' },
  { file: '8-graphite-ribbed-stripe', name: 'Graphite stripe', note: 'Graphite with a ribbed vertical stripe', style: 'Contemporary' },
  { file: '9-white-glazed-grid', name: 'White glazed', note: 'White frame, full-length glass with a grid', style: 'Glazed' },
  { file: '10-grey-half-glazed', name: 'Grey half-glazed', note: 'Grey, glass upper panel with a grid', style: 'Glazed' },
  { file: '11-brown-half-glazed', name: 'Brown half-glazed', note: 'Dark brown, glass upper panel with a grid', style: 'Glazed' },
  { file: '12-black-glazed-grid', name: 'Black glazed', note: 'Black frame, full-length glass with a grid', style: 'Glazed' },
];
// Lead services: shown first as large photo cards.
// Doors: added by the company (Dec 2026). CCTV and construction: from the profile's service list.
export const featuredServices = [
  {
    key: 'doors', name: 'Security doors',
    detail: 'Security doors supplied and fitted, in contemporary, wood-grain, classic and glazed designs.',
    href: '/doors/', cta: 'See the door gallery',
    img: `/assets/media/doors/${doors[0].file}-600.webp`, img2x: `/assets/media/doors/${doors[0].file}-1200.webp`, pos: '50% 40%',
    alt: doors[0].note,
  },
  {
    key: 'cctv', name: 'CCTV and security systems',
    detail: 'CCTV, access controls, burglary and fire alarm systems.',
    href: `mailto:chibethpee@yahoo.com?subject=${encodeURIComponent('Quotation request: CCTV and security systems')}`, cta: 'Request a quotation',
    img: '/assets/media/hero-cctv-1000.webp', img2x: '/assets/media/hero-cctv.webp', pos: '86% 50%',
    alt: 'A steel CCTV cross-arm with two bullet cameras and a copper lightning arrestor.',
  },
  {
    key: 'construction', name: 'Construction works',
    detail: 'Remodelling, renovation and alteration.',
    href: `mailto:chibethpee@yahoo.com?subject=${encodeURIComponent('Quotation request: construction works')}`, cta: 'Request a quotation',
    img: '/assets/media/headline/3-concrete-floor-pour-1000.webp', img2x: '/assets/media/headline/3-concrete-floor-pour-1600.webp', pos: '38% 60%',
    alt: 'A crew pouring a reinforced concrete floor inside a large steel-roofed building, with a mixer truck at the side.',
  },
];

// Profile: "We offer virtually all and specialized aspects of consultancy and Facility Management services"
// (Security upgrades and Construction works now lead, above). icon: a key in components/Icon.astro
export const services = [
  { name: 'Turnkey projects', detail: 'Design, build and manage', icon: 'key' },
  { name: 'Facility management', detail: 'Maintenance and make-ready of offices and residences', icon: 'building' },
  { name: 'Janitorial cleaning', detail: 'Cleaning and housekeeping services', icon: 'sparkle' },
  { name: 'Metal works', detail: '', icon: 'hammer' },
  { name: 'Mechanical and plumbing', detail: 'Installation and maintenance', icon: 'wrench' },
  { name: 'Electrical', detail: 'Installation and maintenance', icon: 'bolt' },
  { name: 'HVAC', detail: 'Air-conditioning installation and maintenance', icon: 'snowflake' },
  { name: 'Generators', detail: 'Installation and maintenance', icon: 'plug' },
  { name: 'Appliances', detail: 'Installation and maintenance', icon: 'appliance' },
];
export const serviceCount = featuredServices.length + services.length;

export const doorQuoteHref = `mailto:chibethpee@yahoo.com?subject=${encodeURIComponent('Quotation request: security doors')}`;

// Profile: "we have undertaken Maintenance and Make-Ready, Security Upgrading and some
// construction projects in the following Establishments"
// logo: official marks (Wikimedia Commons / English Wikipedia / the organisation's own site), Dec 2026.
// NIAF has no surviving logo of its own; it shows the UK DFID mark (the department that funded and ran it).
export const clients = [
  { name: 'United States Embassy', where: 'Abuja and Lagos', logo: '/assets/img/clients/us-embassy.svg' },
  { name: 'USAID', where: 'Abuja', logo: '/assets/img/clients/usaid.svg' },
  { name: 'Clinton Health Access', where: 'Abuja', logo: '/assets/img/clients/chai.svg' },
  { name: 'Clinton Foundation', where: 'Kano and Port Harcourt', logo: '/assets/img/clients/clinton-foundation.png' },
  { name: 'International Committee of the Red Cross', where: 'Abuja', logo: '/assets/img/clients/icrc.svg' },
  { name: 'Nigeria Infrastructure Advisory Facility', where: 'UKAID consultants', logo: '/assets/img/clients/niaf-dfid.svg' },
  { name: 'Centre for Disease Control', where: 'Abuja main office', logo: '/assets/img/clients/cdc.svg' },
  // Added Dec 2026 at the company's request (no location given yet)
  { name: 'DoD Walter Reed', showName: true, where: '', logo: '/assets/img/clients/wrair.png' },
  { name: 'Chevron', where: '', logo: '/assets/img/clients/chevron.svg' },
];

// Track record, oldest first. `legacy` = delivered under the founder at Ambinab Nig Ltd.
// Not shown on the site at the moment (section removed Dec 2026); kept here so the facts are not lost.
export const timeline = [
  { when: '1999–2007', legacy: true, client: 'US Embassy, Lagos and Abuja', work: 'Maintenance and servicing of residential locations.' },
  { when: '2003–2007', legacy: true, client: 'USAID, Abuja', work: 'Maintenance and services of residential locations.' },
  { when: '2003–2016', legacy: true, client: 'US Embassy, Lagos and Abuja', work: 'Installation of security bollards, vehicle barriers and related works.' },
  { when: 'To March 2020', client: 'US Embassy, Abuja', work: 'Blanket Purchase Agreement: painting of offices and residences, replacement and servicing of heavy security doors, and maintenance at all USG official residences and offices.' },
  { when: 'Utako, Abuja', client: 'US Embassy facility, Suite Emmanuel Plaza', work: 'Built FM200 and upgraded the security facilities.' },
  { when: 'Wuse 2, Abuja', client: 'USAID office, 26 Agadez Street', work: 'Facility managers of the office.' },
];

// Profile: work outside Nigeria and working relationships at home
// Not shown on the site at the moment (Beyond Nigeria section removed Dec 2026); kept so the facts are not lost.
export const reach = [
  { place: 'Cotonou, Benin Republic', detail: 'US Embassy facilities upgrade' },
  { place: 'Accra, Ghana', detail: 'US Embassy facilities upgrade' },
  { place: 'Federal and State Government', detail: 'Working relationships with parastatals, including the Abuja Environmental Protection Agency (AEPA) and the Water Board' },
];
