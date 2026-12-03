export interface LocationZone {
  id: 'kandivali-west' | 'borivali-west';
  name: 'Kandivali West' | 'Borivali West';
  subregion: string;
  character: string;
  coordinatesLabel: string;
}

export const LOCATIONS: LocationZone[] = [
  {
    id: 'kandivali-west',
    name: 'Kandivali West',
    subregion: 'Mumbai Western Suburbs',
    character:
      'An established residential corridor balancing quiet neighbourhood lanes, educational institutions, healthcare, and everyday urban access.',
    coordinatesLabel: 'Western Corridor · Kandivali West',
  },
  {
    id: 'borivali-west',
    name: 'Borivali West',
    subregion: 'Mumbai Western Suburbs',
    character:
      'A green, family-oriented suburban precinct valued for settled social infrastructure, parks, and multi-generational residential communities.',
    coordinatesLabel: 'Western Corridor · Borivali West',
  },
];
