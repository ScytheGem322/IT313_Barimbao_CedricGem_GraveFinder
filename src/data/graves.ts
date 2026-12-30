import type { ImageSourcePropType } from 'react-native';

export type GraveRecord = {
  id: string;
  name: string;
  aliases?: string[];
  graveId: string;
  section: string;
  birthDate: string;
  deathDate: string;
  cemetery: string;
  graveType: string;
  status: string;
  latitude: number | null;
  longitude: number | null;
  block?: string;
  column?: number;
  row?: number;
  isDemo: boolean;
  source: 'demo' | 'user';
  photoUri?: string;
  photoAsset?: ImageSourcePropType;
};

// The cemetery pin and grave coordinates below are for interface demonstration only.
// Confirm the cemetery entrance and survey every grave before using them for directions.
export const SAN_MARTIN_CANDIDATE_CENTER = {
  latitude: 8.562,
  longitude: 124.7631,
};

export const DEMO_GRAVES: GraveRecord[] = [
  {
    id: 'sanmartin-roque-zaluaga',
    name: 'Roque Signapan Zaluaga',
    photoAsset: require('@/assets/graves/roque-signapan-zaluaga.png'),
    graveId: 'B-B-C4-R2',
    section: 'B',
    block: 'B-B',
    column: 4,
    row: 2,
    birthDate: '',
    deathDate: '',
    cemetery: 'San Martin Public Cemetery, Villanueva, Misamis Oriental',
    graveType: 'Marked grave',
    status: 'Occupied',
    latitude: null,
    longitude: null,
    isDemo: false,
    source: 'user',
  },
  {
    id: 'sanmartin-marten-ihong',
    name: 'Marten Ihong',
    aliases: ['Marten A. Ihong'],
    photoAsset: require('@/assets/graves/marten-ihong.png'),
    graveId: 'B-F-C46-R2',
    section: 'F',
    block: 'B-F',
    column: 46,
    row: 2,
    birthDate: '',
    deathDate: '',
    cemetery: 'San Martin Public Cemetery, Villanueva, Misamis Oriental',
    graveType: 'Marked grave',
    status: 'Occupied',
    latitude: null,
    longitude: null,
    isDemo: false,
    source: 'user',
  },
  {
    id: 'sanmartin-remedios-daya',
    name: 'Remedios Burias Daya',
    aliases: ['Remedies Burias Daya'],
    photoAsset: require('@/assets/graves/remedies-burias-daya.png'),
    graveId: 'B-J-C11-R4',
    section: 'J',
    block: 'B-J',
    column: 11,
    row: 4,
    birthDate: '',
    deathDate: '',
    cemetery: 'San Martin Public Cemetery, Villanueva, Misamis Oriental',
    graveType: 'Marked grave',
    status: 'Occupied',
    latitude: null,
    longitude: null,
    isDemo: false,
    source: 'user',
  },
  {
    id: 'sanmartin-melgred-lacuna',
    name: 'Melgred Ihong Lacuna Jr.',
    photoAsset: require('@/assets/graves/melgred-ihong-lacuna.png'),
    graveId: 'B-G-C1-R1',
    section: 'G',
    block: 'B-G',
    column: 1,
    row: 1,
    birthDate: '',
    deathDate: '',
    cemetery: 'San Martin Public Cemetery, Villanueva, Misamis Oriental',
    graveType: 'Marked grave',
    status: 'Occupied',
    latitude: null,
    longitude: null,
    isDemo: false,
    source: 'user',
  },
  {
    id: 'sanmartin-chona-ehong',
    name: 'Chona P. Ehong',
    aliases: ['China P. Ehong'],
    photoAsset: require('@/assets/graves/china-p-ehong.png'),
    graveId: 'B-M-C6-R6',
    section: 'M',
    block: 'B-M',
    column: 6,
    row: 6,
    birthDate: '',
    deathDate: '',
    cemetery: 'San Martin Public Cemetery, Villanueva, Misamis Oriental',
    graveType: 'Marked grave',
    status: 'Occupied',
    latitude: null,
    longitude: null,
    isDemo: false,
    source: 'user',
  },
  {
    id: 'demo-juan',
    name: 'Juan D. Garcia',
    graveId: 'A-012',
    section: 'A',
    birthDate: 'June 15, 1990',
    deathDate: 'March 12, 2020',
    cemetery: 'San Martin Cemetery',
    graveType: 'Mausoleum',
    status: 'Occupied',
    latitude: 8.56212,
    longitude: 124.76320,
    isDemo: true,
    source: 'demo',
  },
  {
    id: 'demo-maria',
    name: 'Maria L. Garcia',
    graveId: 'A-013',
    section: 'A',
    birthDate: 'April 3, 1965',
    deathDate: 'August 7, 2018',
    cemetery: 'San Martin Cemetery',
    graveType: 'Ground burial',
    status: 'Occupied',
    latitude: 8.56220,
    longitude: 124.76331,
    isDemo: true,
    source: 'demo',
  },
  {
    id: 'demo-pedro',
    name: 'Pedro M. Garcia',
    graveId: 'B-021',
    section: 'B',
    birthDate: 'January 20, 1970',
    deathDate: 'October 2, 2022',
    cemetery: 'San Martin Cemetery',
    graveType: 'Ground burial',
    status: 'Occupied',
    latitude: 8.56195,
    longitude: 124.76338,
    isDemo: true,
    source: 'demo',
  },
  {
    id: 'demo-ana',
    name: 'Ana R. Garcia',
    graveId: 'C-005',
    section: 'C',
    birthDate: 'February 8, 1980',
    deathDate: 'May 16, 2021',
    cemetery: 'San Martin Cemetery',
    graveType: 'Mausoleum',
    status: 'Occupied',
    latitude: 8.56185,
    longitude: 124.76300,
    isDemo: true,
    source: 'demo',
  },
  {
    id: 'demo-family',
    name: 'Garcia Family',
    graveId: 'D-010',
    section: 'D',
    birthDate: '',
    deathDate: '',
    cemetery: 'San Martin Cemetery',
    graveType: 'Family plot',
    status: 'Occupied',
    latitude: 8.56172,
    longitude: 124.76320,
    isDemo: true,
    source: 'demo',
  },
];

export const CEMETERY_SECTIONS = [
  { id: 'A', graveCount: 120 },
  { id: 'B', graveCount: 98 },
  { id: 'C', graveCount: 150 },
  { id: 'D', graveCount: 87 },
];
