// Central export of all data tables
export { animals } from './animals';
export { personalities } from './personalities';
export { abilities } from './abilities';
export { secrets } from './secrets';
export { motivations } from './motivations';
export { roles } from './roles';
export { biomes } from './biomes';
export { placeTypes } from './placeTypes';
export { placeSecrets } from './placeSecrets';
export { atmospheres } from './atmospheres';
export { conflicts } from './conflicts';
export { complications } from './complications';

import type { TableInfo } from '../types';

// Metadata for table overview
export const tableInfos: TableInfo[] = [
  // Character tables
  {
    id: 'animals',
    nameKey: 'tableNames.animals',
    descriptionKey: 'tableDescriptions.animals',
    emoji: '🦊',
    category: 'character'
  },
  {
    id: 'personalities',
    nameKey: 'tableNames.personalities',
    descriptionKey: 'tableDescriptions.personalities',
    emoji: '💭',
    category: 'character'
  },
  {
    id: 'abilities',
    nameKey: 'tableNames.abilities',
    descriptionKey: 'tableDescriptions.abilities',
    emoji: '✨',
    category: 'character'
  },
  {
    id: 'secrets',
    nameKey: 'tableNames.secrets',
    descriptionKey: 'tableDescriptions.secrets',
    emoji: '🤫',
    category: 'character'
  },
  {
    id: 'motivations',
    nameKey: 'tableNames.motivations',
    descriptionKey: 'tableDescriptions.motivations',
    emoji: '🎯',
    category: 'character'
  },
  {
    id: 'roles',
    nameKey: 'tableNames.roles',
    descriptionKey: 'tableDescriptions.roles',
    emoji: '🎭',
    category: 'character'
  },
  // Place tables
  {
    id: 'biomes',
    nameKey: 'tableNames.biomes',
    descriptionKey: 'tableDescriptions.biomes',
    emoji: '🌲',
    category: 'place'
  },
  {
    id: 'placeTypes',
    nameKey: 'tableNames.placeTypes',
    descriptionKey: 'tableDescriptions.placeTypes',
    emoji: '🏠',
    category: 'place'
  },
  {
    id: 'placeSecrets',
    nameKey: 'tableNames.placeSecrets',
    descriptionKey: 'tableDescriptions.placeSecrets',
    emoji: '🔮',
    category: 'place'
  },
  {
    id: 'atmospheres',
    nameKey: 'tableNames.atmospheres',
    descriptionKey: 'tableDescriptions.atmospheres',
    emoji: '🌈',
    category: 'place'
  },
  // Plot tables
  {
    id: 'conflicts',
    nameKey: 'tableNames.conflicts',
    descriptionKey: 'tableDescriptions.conflicts',
    emoji: '⚔️',
    category: 'plot'
  },
  {
    id: 'complications',
    nameKey: 'tableNames.complications',
    descriptionKey: 'tableDescriptions.complications',
    emoji: '🌀',
    category: 'plot'
  }
];
