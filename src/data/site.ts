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

// Profile: "We offer virtually all and specialized aspects of consultancy and Facility Management services"
export const services = [
  { name: 'Turnkey projects', detail: 'Design, build and manage' },
  { name: 'Facility management', detail: 'Maintenance and make-ready of offices and residences' },
  { name: 'Janitorial cleaning', detail: 'Cleaning and housekeeping services' },
  { name: 'Fumigation', detail: 'Pesticide and pest control' },
  { name: 'Security upgrades', detail: 'CCTV, access controls, burglary and fire alarm systems' },
  { name: 'Metal works', detail: '' },
  { name: 'Construction works', detail: 'Remodelling, renovation and alteration' },
  { name: 'Mechanical and plumbing', detail: 'Installation and maintenance' },
  { name: 'Electrical', detail: 'Installation and maintenance' },
  { name: 'HVAC', detail: 'Air-conditioning installation and maintenance' },
  { name: 'Joinery', detail: 'Installation and maintenance' },
  { name: 'Generators', detail: 'Installation and maintenance' },
  { name: 'Appliances', detail: 'Installation and maintenance' },
  { name: 'Swimming pools', detail: 'Maintenance and supply of chemical purifiers' },
];

// Profile: "we have undertaken Maintenance and Make-Ready, Security Upgrading and some
// construction projects in the following Establishments"
export const clients = [
  { name: 'United States Embassy', where: 'Abuja and Lagos' },
  { name: 'USAID', where: 'Abuja' },
  { name: 'Clinton Health Access', where: 'Abuja' },
  { name: 'Clinton Foundation', where: 'Kano and Port Harcourt' },
  { name: 'International Committee of the Red Cross', where: 'Abuja' },
  { name: 'Nigeria Infrastructure Advisory Facility', where: 'UKAID consultants' },
  { name: 'Centre for Disease Control', where: 'Abuja main office' },
];

// Track record, oldest first. `legacy` = delivered under the founder at Ambinab Nig Ltd.
export const timeline = [
  { when: '1999–2007', legacy: true, client: 'US Embassy, Lagos and Abuja', work: 'Maintenance and servicing of residential locations.' },
  { when: '2003–2007', legacy: true, client: 'USAID, Abuja', work: 'Maintenance and services of residential locations.' },
  { when: '2003–2016', legacy: true, client: 'US Embassy, Lagos and Abuja', work: 'Installation of security bollards, vehicle barriers and related works.' },
  { when: 'To March 2020', client: 'US Embassy, Abuja', work: 'Blanket Purchase Agreement: painting of offices and residences, replacement and servicing of heavy security doors, and maintenance at all USG official residences and offices.' },
  { when: 'Utako, Abuja', client: 'US Embassy facility, Suite Emmanuel Plaza', work: 'Built FM200 and upgraded the security facilities.' },
  { when: 'Wuse 2, Abuja', client: 'USAID office, 26 Agadez Street', work: 'Facility managers of the office.' },
];

// Profile: work outside Nigeria and working relationships at home
export const reach = [
  { place: 'Cotonou, Benin Republic', detail: 'US Embassy facilities upgrade' },
  { place: 'Accra, Ghana', detail: 'US Embassy facilities upgrade' },
  { place: 'Federal and State Government', detail: 'Working relationships with parastatals, including the Abuja Environmental Protection Agency (AEPA) and the Water Board' },
];
