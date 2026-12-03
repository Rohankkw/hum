export interface ProjectEntry {
  slug: string;
  indexNumber: string;
  name: string;
  location: 'Kandivali West' | 'Borivali West';
  city: string;
  configurations: string[];
  configurationsLabel: string;
  image: string;
  imageAlt: string;
  overview: string;
  // Editable verified fields — leave undefined when unverified so no fabricated claims appear.
  officialMicrositeUrl?: string;
  reraNumber?: string;
  possessionStatus?: string;
  amenities?: string[];
  connectivityNotes?: string[];
}

export const PROJECTS: ProjectEntry[] = [
  {
    slug: 'hm-gs-heights',
    indexNumber: '01',
    name: 'HM GS Heights',
    location: 'Kandivali West',
    city: 'Mumbai',
    configurations: ['1 BHK', '2 BHK', '3 BHK'],
    configurationsLabel: '1, 2 & 3 BHK Residences',
    image: '/images/plates/tower-bay-1.png',
    imageAlt: 'HM GS Heights contemporary dusk residential tower elevation in Kandivali West',
    overview:
      'A residential development in Kandivali West offering thoughtfully proportioned 1, 2 & 3 BHK homes designed for contemporary Mumbai family living.',
  },
  {
    slug: 'hm-emerald-heights',
    indexNumber: '02',
    name: 'HM Emerald Heights',
    location: 'Kandivali West',
    city: 'Mumbai',
    configurations: ['1 BHK', '2 BHK', '2.5 BHK', '3 BHK'],
    configurationsLabel: '1, 2, 2.5 & 3 BHK Residences',
    image: '/images/plates/tower-bay-2.png',
    imageAlt: 'HM Emerald Heights contemporary stone and glass tower elevation in Kandivali West',
    overview:
      'Positioned in Kandivali West with flexible 1, 2, 2.5 & 3 BHK apartment layouts tailored to growing households seeking enduring urban calm.',
    officialMicrositeUrl: 'https://humemerald-heights.in/',
  },
  {
    slug: 'hm-gagansagar',
    indexNumber: '03',
    name: 'HM Gagansagar',
    location: 'Borivali West',
    city: 'Mumbai',
    configurations: ['1 BHK', '2 BHK', '3 BHK'],
    configurationsLabel: '1, 2 & 3 BHK Residences',
    image: '/images/plates/tower-bay-3.png',
    imageAlt: 'HM Gagansagar golden-hour residential high-rise visualization in Borivali West',
    overview:
      'An established residential address in Borivali West bringing together 1, 2 & 3 BHK configurations within a well-settled neighbourhood fabric.',
  },
  {
    slug: 'hm-sapphire',
    indexNumber: '04',
    name: 'HM Sapphire',
    location: 'Borivali West',
    city: 'Mumbai',
    configurations: ['2 BHK', '3 BHK'],
    configurationsLabel: '2 & 3 BHK Residences',
    image: '/images/plates/presence-strip-preview.png',
    imageAlt: 'HM Sapphire warm stone architectural crown and facade fins in Borivali West',
    overview:
      'Crafted exclusively around spacious 2 & 3 BHK residences in Borivali West for families prioritizing generous living volumes.',
  },
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
