// Single source of truth for company facts and copy.
// Every fact here comes from the company profile (Expression of Interest), the
// letterhead, or the CCTV quotation. Nothing is invented. Gaps are marked TODO
// in /README.md, not on the page.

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

// Real numbers only; these count up.
export const facts = [
  { n: 17, suffix: '+', label: 'years of embassy facility work' },
  { n: 10, suffix: '+', label: 'staff hired onto the US Embassy’s own team' },
  { n: 3, suffix: '', label: 'countries: Nigeria, Benin, Ghana' },
];

// Hotspots on the hero photo (positions are % of the uncropped 768×1024 image).
export const heroSpots = [
  { x: 59, y: 56, label: 'Steel cross-arm' },
  { x: 88, y: 57, label: 'Bullet camera, fitted on the ground' },
  { x: 81, y: 74, label: 'Lightning arrestor, one per pole' },
];

export const record = [
  { client: 'US Embassy', work: 'Residential maintenance', where: 'Lagos, Abuja', when: '1999–2007', legacy: true },
  { client: 'USAID', work: 'Residential maintenance', where: 'Abuja', when: '2003–2007', legacy: true },
  { client: 'US Embassy', work: 'Security bollards, vehicle barriers', where: 'Lagos, Abuja', when: '2003–2016', legacy: true },
  { client: 'US Embassy', work: 'Blanket purchase agreement: painting, security doors, maintenance', where: 'Abuja', when: 'to Mar 2020' },
  { client: 'US Embassy', work: 'FM200 build and security upgrade, Utako', where: 'Abuja', when: '' },
  { client: 'US Embassy', work: 'Facility upgrades', where: 'Cotonou, Accra', when: '' },
  { client: 'USAID', work: 'Facility management, Wuse 2 office', where: 'Abuja', when: '' },
  { client: 'ICRC · CHAI · Clinton Foundation · CDC · NIAF (UKAID)', work: 'Maintenance, security, construction', where: 'Abuja, Kano, Port Harcourt', when: '' },
];

// The CCTV method, from the company's own quotation. Media are real site photos.
export const installSteps = [
  {
    title: 'Assemble on the ground',
    body: 'Cameras are fitted to steel cross-arms on the ground, before the pole goes up.',
    media: { kind: 'img', src: '/assets/media/technician-wiring.webp', w: 768, h: 1024, alt: 'A technician connects a camera on a steel cross-arm laid on the grass while a supervisor holds it steady.' },
  },
  {
    title: 'Earth every pole',
    body: 'The system is properly earthed, and every pole carries its own lightning arrestor.',
    media: { kind: 'img', src: '/assets/media/lightning-arrestor.webp', w: 768, h: 1024, alt: 'A camera cross-arm with a copper lightning arrestor attached, ready to be raised.' },
  },
  {
    title: 'Cable and terminate',
    body: 'CAT6 with passive baluns to cut power loss, terminated through a patch panel.',
    media: { kind: 'img', src: '/assets/media/camera-mounting-closeup.webp', w: 768, h: 1024, alt: 'Close-up of a technician tightening a bullet camera onto its bracket, with a cable crimping tool on the grass.' },
  },
  {
    title: 'Rack, protect, hand over',
    body: 'DVR and UPS racked, surge-protected, separate power past 100 m. Then live feeds on the wall.',
    media: { kind: 'video', src: '/assets/media/control-room-walkthrough.mp4', poster: '/assets/media/control-room-walkthrough-poster.webp', w: 352, h: 624, alt: 'Walkthrough of a finished control room: two monitors showing grids of live camera feeds.' },
  },
];

export const services = [
  { group: 'Turnkey projects', items: ['Design, build and manage'] },
  { group: 'Facility management', items: ['Maintenance and make-ready', 'Janitorial and housekeeping', 'Fumigation and pest control'] },
  { group: 'Security', items: ['CCTV', 'Access control', 'Burglary and fire alarms'] },
  { group: 'Building works', items: ['Renovation and alteration', 'Construction', 'Metal works', 'Joinery'] },
  { group: 'MEP and power', items: ['Plumbing', 'Electrical', 'Air-conditioning', 'Generators'] },
  { group: 'Specialist', items: ['Appliances', 'Swimming pools and purifier chemicals'] },
];
