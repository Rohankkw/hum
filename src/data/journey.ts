export interface JourneyChapter {
  id: string;
  chapterCode: string;
  title: string;
  summary: string;
  // Optional verified year/date label — leave undefined unless explicitly verified.
  verifiedDate?: string;
}

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 'foundation',
    chapterCode: 'Phase I',
    title: 'Foundation of Craft & Integrity',
    summary:
      'HUM Developers began with a straightforward commitment: build residential structures in Mumbai that families can depend on for decades.',
  },
  {
    id: 'kandivali-roots',
    chapterCode: 'Phase II',
    title: 'Deepening Roots in Kandivali West',
    summary:
      'Establishing enduring residential landmarks in Kandivali West through HUM GS Heights and HUM Emerald Heights across diverse 1 to 3 BHK needs.',
  },
  {
    id: 'borivali-expansion',
    chapterCode: 'Phase III',
    title: 'Expanding Across Borivali West',
    summary:
      'Extending the group portfolio into Borivali West with HUM Gagansagar and HUM Sapphire, serving upgrading households across the Western Suburbs.',
  },
  {
    id: 'community-stewardship',
    chapterCode: 'Today',
    title: '500+ Families & Forward Momentum',
    summary:
      'With 20+ years of experience and four signature residential developments, every new chapter builds on the trust of our existing community.',
  },
];
