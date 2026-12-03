export interface SocialLink {
  label: string;
  href: string;
}

export interface AchievementStat {
  id: string;
  target: number;
  suffix: string;
  label: string;
  context: string;
}

export interface PhilosophyPillar {
  id: string;
  title: string;
  summary: string;
}

export const BRAND = {
  name: 'HUM Developers',
  shortName: 'HUM',
  website: 'https://humdeveloper.in/',
  city: 'Mumbai, Maharashtra, India',
  regionSummary: 'Mumbai Western Suburbs',
  phoneDisplay: '+91 9372090514',
  phoneHref: 'tel:+919372090514',
  whatsappNumber: '919372090514',
  email: 'info@mumbai-sales-office.com',
  emailHref: 'mailto:info@mumbai-sales-office.com',
  tagline: 'Building More Than Homes.',
  heroSupport:
    'Creating thoughtfully designed spaces and communities across Mumbai for generations to come.',
  footerSummary:
    'A Mumbai real estate development group dedicated to thoughtful residential architecture, structural integrity, and lasting community trust across the Western Suburbs.',
  // Add verified official social URLs here when available; empty entries are omitted automatically.
  socialLinks: [] as SocialLink[],
  // Add verified customer testimonials only when real, attributed homeowner quotes are supplied.
  verifiedTestimonials: [] as Array<{
    quote: string;
    residentName: string;
    development: string;
  }>,
};

export const ACHIEVEMENTS: AchievementStat[] = [
  {
    id: 'experience',
    target: 20,
    suffix: '+',
    label: 'Years of Experience',
    context: 'Two decades of disciplined residential development in Mumbai.',
  },
  {
    id: 'projects',
    target: 4,
    suffix: '',
    label: 'Residential Projects',
    context: 'Focused portfolio across Kandivali West and Borivali West.',
  },
  {
    id: 'families',
    target: 500,
    suffix: '+',
    label: 'Happy Families',
    context: 'Homeowners entrusting HUM Developers with generational addresses.',
  },
];

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    id: 'experience',
    title: 'Experience & Reliability',
    summary:
      'Over twenty years of navigating Mumbai residential development with steady execution and accountability.',
  },
  {
    id: 'architecture',
    title: 'Thoughtful Architecture',
    summary:
      'Floor plates, daylight orientation, and facade proportions shaped around daily family comfort rather than surface ornament.',
  },
  {
    id: 'quality',
    title: 'Construction Quality',
    summary:
      'Material honesty from structural foundation to finished threshold so residences age with dignity.',
  },
  {
    id: 'transparency',
    title: 'Clear Transparency',
    summary:
      'Direct communication on configurations, official project records, and verified documentation without speculative claims.',
  },
  {
    id: 'locations',
    title: 'Strategic Neighbourhoods',
    summary:
      'Rooted in established residential pockets of Kandivali West and Borivali West where civic life already thrives.',
  },
  {
    id: 'customer-first',
    title: 'Customer-First Stewardship',
    summary:
      'Relationships that begin at first enquiry and endure long after families move into their homes.',
  },
];
