// Fabel-Rollenspiel-Generator - TypeScript Types
import type { Language } from './i18n';

// ============================================
// Bilingual content type
// ============================================

export interface Bilingual {
  de: string;
  en: string;
}

// ============================================
// Basis-Datentypen für Tabellen
// ============================================

export interface Animal {
  name: Bilingual;
  emoji: string;
  traits: Bilingual[];
}

export interface Biome {
  name: Bilingual;
  emoji: string;
  features: Bilingual[];
  atmosphere: Bilingual;
}

// ============================================
// Generierte Objekte
// ============================================

export interface Character {
  id: string;
  animals: Animal[];
  isHybrid: boolean;
  personalities: Bilingual[];
  ability: Bilingual;
  secret: Bilingual;
  motivation: Bilingual;
  role: Bilingual;
}

export interface Place {
  id: string;
  biome: Biome;
  type: Bilingual;
  feature: Bilingual;
  atmosphere: Bilingual;
  secret: Bilingual;
}

export interface PlotHook {
  id: string;
  protagonist: Character;
  location: Place;
  involvedNPC: Character;
  conflict: Bilingual;
  complication: Bilingual;
}

// ============================================
// UI Types
// ============================================

export type TabId = 'tables' | 'characters' | 'places' | 'plotHooks';

export type TableType =
  | 'animals'
  | 'personalities'
  | 'abilities'
  | 'secrets'
  | 'motivations'
  | 'roles'
  | 'biomes'
  | 'placeTypes'
  | 'placeSecrets'
  | 'atmospheres'
  | 'conflicts'
  | 'complications';

export interface Tab {
  id: TabId;
  nameKey: string;
  emoji: string;
}

export interface TableInfo {
  id: TableType;
  nameKey: string;
  descriptionKey: string;
  emoji: string;
  category: 'character' | 'place' | 'plot';
}

// Helper to get text in current language
export function getText(bilingual: Bilingual, lang: Language): string {
  return bilingual[lang];
}
