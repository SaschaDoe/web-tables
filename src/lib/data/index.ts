// Zentraler Export aller Daten-Tabellen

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

// Metadata für die Tabellen-Übersicht
export const tableInfos: TableInfo[] = [
  {
    id: 'animals',
    name: 'Tiere',
    description: 'Tierarten mit typischen Eigenschaften',
    emoji: '🦊'
  },
  {
    id: 'personalities',
    name: 'Eigenschaften',
    description: 'Charaktereigenschaften und Persönlichkeitsmerkmale',
    emoji: '💫'
  },
  {
    id: 'abilities',
    name: 'Fähigkeiten',
    description: 'Besondere und magische Fähigkeiten',
    emoji: '✨'
  },
  {
    id: 'secrets',
    name: 'Geheimnisse',
    description: 'Verborgene Wahrheiten und Mysterien',
    emoji: '🤫'
  },
  {
    id: 'motivations',
    name: 'Motivationen',
    description: 'Antriebe, Träume und Ziele',
    emoji: '🎯'
  },
  {
    id: 'roles',
    name: 'Rollen',
    description: 'Berufe und gesellschaftliche Rollen',
    emoji: '🎭'
  },
  {
    id: 'biomes',
    name: 'Biome',
    description: 'Landschaften und Lebensräume',
    emoji: '🌲'
  },
  {
    id: 'placeTypes',
    name: 'Ort-Typen',
    description: 'Arten von Orten und Plätzen',
    emoji: '🏚️'
  },
  {
    id: 'placeSecrets',
    name: 'Ort-Geheimnisse',
    description: 'Verborgene Eigenheiten von Orten',
    emoji: '🔮'
  },
  {
    id: 'atmospheres',
    name: 'Atmosphären',
    description: 'Stimmungen und Atmosphären',
    emoji: '🌙'
  },
  {
    id: 'conflicts',
    name: 'Konflikte',
    description: 'Probleme und Herausforderungen',
    emoji: '⚔️'
  },
  {
    id: 'complications',
    name: 'Komplikationen',
    description: 'Wendungen und Erschwerungen',
    emoji: '😰'
  }
];
